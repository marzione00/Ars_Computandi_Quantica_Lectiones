"""Verifica identificativi, indice, collegamenti e notebook di QK15."""
import json
from pathlib import Path
import re
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
ORIGINAL = (ROOT / "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO"
            / "QK15_Pacchetto_Problemi_e_Soluzioni")
CODES = [f"G{i:02}" for i in range(1, 6)] + [f"L{i:02}" for i in range(1, 11)]
STEPS = [5]*5 + [4, 4, 4, 4, 5, 4, 5, 4, 4, 5]


def check(ok, msg):
    if not ok:
        raise SystemExit("Errore — " + msg)


def check_notebooks(volume):
    solved = volume == "Soluzioni"
    original = ORIGINAL / volume / ("Notebook_commentati" if solved else "Notebook_tracce")
    total = 0
    with zipfile.ZipFile(HERE / f"QK15_{volume}_Notebook.zip") as z:
        check(z.testzip() is None, volume)
        names = sorted(p for p in z.namelist() if p.endswith(".ipynb"))
        check([s[:3] for s in names] == CODES, "Elenco notebook")
        for path in names:
            doc = json.loads(z.read(path))
            check(doc["metadata"]["solution"] == solved, path)
            cells = doc["cells"]
            check(len(set(c["id"] for c in cells)) == len(cells), path)
            if original.is_dir():
                source = json.loads((original / path).read_text(encoding="utf-8"))
                check([c for c in cells if not c["id"].startswith("qk15-")] == source["cells"], path)
            for cell in cells:
                if cell["cell_type"] == "code":
                    compile("".join(cell["source"]), path, "exec")
                    check(not cell["outputs"], path)
                    total += 1
            if not solved:
                count = sum(c["id"].startswith("qk15-step") for c in cells)
                check(count == STEPS[CODES.index(path[:3])], path)
                check(all(c["id"] != "qk15-answers" for c in cells), path)
    check(total == (60 if solved else 83), "Numero celle di codice")


def check_edition(volume, suffix, archive):
    name = "QK15_" + volume + suffix
    tex = (ROOT / "Sorgenti" / (name + ".tex")).read_text(encoding="utf-8")
    solved = volume == "Soluzioni"
    prefix = "qk15-s-" if solved else "qk15-p-"
    ids = re.findall(r"\\begin\{frame\}\[label=([^\]]+)\]", tex)
    check(len(set(ids)) == len(ids) == (69 if solved else 48), name)
    check(ids == re.findall(r"^% SLIDE \[(.+?)\]", tex, re.M), name + " etichette")
    check(ids[:3] == [prefix + k for k in ("cover", "index", "guide")], name + " apertura")
    check([k for k in ids if k.endswith("-start")] == [prefix + c + "-start" for c in CODES], name)
    check(all(k.startswith(prefix) for k in ids), name)
    if solved:
        check(ids[-15:] == [prefix + k + "-answers" for k in CODES], name + " appendice")
        check(tex.count(r"\begin{tabular}") == 19, name + " tabelle")
    else:
        check("-answers" not in tex and "QK15_Soluzioni" not in tex, name)
        for k, count in zip(CODES, STEPS):
            body = tex.split(f"[label={prefix}{k}-steps]", 1)[1].split(r"\end{frame}")[0]
            check(body.count(r"\hangindent") == count, k)
    keys = re.findall(r"\\(?:LabFigLarge\{|Grafico\{qk15:)([^#}]+)\}", tex)
    for k in keys:
        check(archive.count("grafico@qk15:" + k + r"\endcsname") == 1, k)
    links = []
    pdf = HERE / (name + ".pdf")
    if pdf.exists():
        import pymupdf
        with pymupdf.open(pdf) as doc:
            check(len(doc) == len(ids), name)
            check([p[2] for p in doc.get_toc()] == list(range(1, len(ids)+1)), name + " segnalibri")
            for i, page in enumerate(doc):
                check("ARS COMPUTANDI QUANTICA" in page.get_text(), f"{name} p. {i+1}")
                goals = set()
                for item in page.get_links():
                    if item["kind"] in (1, 4):
                        dest = item.get("page", -1)
                        check(0 <= dest < len(ids) and item.get("nameddest", ids[dest]) == ids[dest], name)
                        goals.add(ids[dest])
                        links.append((i, dest))
                    else:
                        check(item.get("uri", "").startswith("https://"), name)
                required = {prefix + "index"}
                if i:
                    required.update([ids[i-1], ids[i+1] if i+1 < len(ids) else ids[1]])
                if i == 1:
                    required.update(prefix+c+"-start" for c in CODES)
                if i > 2:
                    k = ids[i].removeprefix(prefix)[:3]
                    target = "start" if ids[i].endswith(("-answers", "-tasks")) else ("answers" if solved else "tasks")
                    required.add(prefix + k + "-" + target)
                check(required <= goals, f"{name} p. {i+1} {required - goals}")
        check(len(links) == (305 if solved else 221), name + " collegamenti")
    else:
        print(name + ".pdf assente. Controllo dei sorgenti e dei notebook.")
    return ids, keys, links


def main():
    archive = (ROOT / "Sorgenti/comune/grafici.tex").read_text(encoding="utf-8")
    for volume in ("Problemi", "Soluzioni"):
        check_notebooks(volume)
        check(check_edition(volume, "", archive) == check_edition(volume, "_en", archive), volume)
        print(volume + " IT/EN e 15 notebook verificati.")


if __name__ == "__main__":
    main()
