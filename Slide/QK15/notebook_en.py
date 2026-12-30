"""Verifica e, con --build, ricrea gli archivi dei notebook inglesi QK15."""

import argparse
import json
import re
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
SOURCE = HERE / "Notebooks_EN"
STEPS = [5] * 5 + [4, 4, 4, 4, 5, 4, 5, 4, 4, 5]


def check(ok, message):
    if not ok:
        raise ValueError(message)


def validate(item, index, solved):
    key = item["id"]
    filename = key + ("_solution_en.ipynb" if solved else "_en.ipynb")
    field = "solutionNotebook" if solved else "problemNotebook"
    check(item[field] == f"Slide/QK15/Notebooks_EN/{filename}", filename)
    raw = (SOURCE / filename).read_bytes()
    nb = json.loads(raw)
    meta = nb["metadata"]
    check(
        nb["nbformat"] == 4
        and meta["edition"] == "en"
        and meta["solution"] is solved
        and meta["activity_id"] == key,
        filename,
    )
    cells = nb["cells"]
    ids = {c["id"] for c in cells}
    check(len(ids) == len(cells), f"{filename} — ID duplicato")
    prefix = key.lower() + "-"
    check(all(i.startswith(prefix) for i in ids), filename)
    sources = ["".join(c["source"]) for c in cells]
    contents = "\n".join(sources)
    check(
        item["problemPDF"] in sources[0]
        and f"QK15_Problemi_en.pdf#page={item['paginaProblema']})" in sources[0],
        filename,
    )
    if solved:
        check(
            item["solutionPDF"] in sources[0]
            and f"QK15_Soluzioni_en.pdf#page={item['paginaSoluzione']})" in sources[0]
            and f"QK15_Soluzioni_en.pdf#page={55 + index})" in sources[0],
            filename,
        )
        check(
            prefix + "answers" in ids and "**1.**" in sources[-1] and "**2.**" in sources[-1],
            f"{filename} — discussione",
        )
    else:
        check(
            prefix + "answers" not in ids
            and item["solutionPDF"] not in contents
            and "QK15_Soluzioni" not in contents
            and "_solution_en.ipynb" not in contents,
            f"{filename} — rinvio alla soluzione",
        )
        for step in range(1, STEPS[index] + 1):
            check(prefix + f"step-{step}" in ids and prefix + f"work-{step}" in ids, filename)
    count = 0
    for cell, text in zip(cells, sources):
        if cell["cell_type"] == "code":
            compile(text, filename, "exec")
            check(cell["execution_count"] is None and not cell["outputs"], filename)
            if not solved and count:
                check(
                    all(not s.strip() or s.strip().startswith("#") for s in text.splitlines()),
                    f"{filename} — cella studente già svolta",
                )
            count += 1
        else:
            check(cell["cell_type"] == "markdown" and text.count("$") % 2 == 0, filename)
    if not solved:
        check(count == STEPS[index] + 1, filename)
    return filename, raw, count


def package(tasks, guide, build):
    volume = guide["raccolta"]
    solved = volume == "Soluzioni"
    name = f"QK15_{volume}_Notebook_en.zip"
    check(guide["programmiEN"] == f"Slide/QK15/{name}", name)
    files = {}
    total = 0
    for index, item in enumerate(tasks):
        filename, raw, count = validate(item, index, solved)
        files[filename] = raw
        total += count
    check(len(files) == 15 and total == (60 if solved else 83), name)
    files["requirements.txt"] = (SOURCE / "requirements.txt").read_bytes()
    label = "Worked solutions" if solved else "Student worksheets"
    instructions = (
        "Run each solution from the top. Compare the derivation with the printed data and the two discussion answers."
        if solved
        else "Record your prediction before sampling. Run the setup cell and complete the numbered tasks. "
        "Write your answers to the two final questions in the notebook."
    )
    files["README.md"] = (
        f"# QK15 · {label}\n\n"
        "Choose a notebook by its worksheet code, G01–G05 or L01–L10. "
        "Each notebook opens with links to the matching A4 material and slides.\n\n"
        "Use a fresh Python environment. Install the dependencies with "
        "`python -m pip install -r requirements.txt` and start `jupyter lab`. "
        "Open a fresh kernel for each activity. The circuits run locally on an ideal simulator. "
        "No cloud account is required.\n\n" + instructions + "\n\n"
        "Marzio De Corato and Danilo Bruschi · University of Milan · CC BY-NC-SA 4.0\n"
    ).encode()
    archive = HERE / name
    if build:
        with zipfile.ZipFile(archive, "w") as z:
            for path, raw in files.items():
                z.writestr(zipfile.ZipInfo(path), raw, compress_type=zipfile.ZIP_DEFLATED)
    with zipfile.ZipFile(archive) as z:
        check(sorted(z.namelist()) == sorted(files), name)
        for path, raw in files.items():
            check(z.read(path) == raw, f"{name} — {path}")
    print(f"{name} — 15 notebook, {total} celle di codice")


def compare_tasks(key):
    """Le tracce negli svolgimenti seguono la stessa numerazione delle schede."""

    def markdown(suffix):
        nb = json.loads((SOURCE / f"{key}{suffix}_en.ipynb").read_bytes())
        return {
            c["id"][4:]: "".join(c["source"]) for c in nb["cells"] if c["cell_type"] == "markdown"
        }

    student, solution = markdown(""), markdown("_solution")
    questions = re.findall(r"^[12]\. (.+)$", student["submission"], re.MULTILINE)
    answers = re.findall(r"^\*\*[12]\.\*\* (.+)$", solution["answers"], re.MULTILINE)
    check(len(questions) == 2 and questions == answers, f"{key} — domande di discussione")
    for tag, text in student.items():
        if tag.startswith("step-"):
            step = tag.removeprefix("step-")
            prompt = text.split("\n\n", 1)[1]
            check(f"{step}. {prompt}" in solution["brief"], f"{key} — passaggio {step}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--build", action="store_true", help="ricrea entrambi gli ZIP")
    args = parser.parse_args()
    catalog = (HERE.parents[1] / "sito/catalogo.js").read_text(encoding="utf-8")
    data = json.loads(catalog.split("window.CORSO = ", 1)[1].strip().removesuffix(";"))
    tasks = data["esercizi"]
    expected = [f"G{i:02}" for i in range(1, 6)] + [f"L{i:02}" for i in range(1, 11)]
    check([item["id"] for item in tasks] == expected, "Codici QK15")
    guides = [g for g in data["guide"] if g.get("raccolta") and g["lingua"] == "it"]
    check(sorted(g["raccolta"] for g in guides) == ["Problemi", "Soluzioni"], "Archivi QK15")
    for key in expected:
        compare_tasks(key)
    for guide in guides:
        package(tasks, guide, args.build)


if __name__ == "__main__":
    main()
