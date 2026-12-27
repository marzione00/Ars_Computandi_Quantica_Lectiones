"""Verifica la guida bilingue e il contenuto del pacchetto di esempi."""
from pathlib import Path
import json
import re
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
SRC = ROOT / "Sorgenti"
ORIGINAL = ROOT / "Laboratorio/Guida_Qiskit_materiali/Guida_Qiskit"


def check(ok, msg):
    if not ok:
        raise SystemExit("Errore — " + msg)


def structure(suffix):
    name = "Guida_Qiskit" + suffix
    tex = (SRC / (name + ".tex")).read_text(encoding="utf-8")
    ids = re.findall(r"\\begin\{frame\}\[label=(qiskit-p\d+)\]", tex)
    check(ids == [f"qiskit-p{i:03}" for i in range(1, 155)], name + " pagine")
    check(ids == re.findall(r"^% SLIDE \[(.+?)\]", tex, re.M), name + " etichette")
    code = re.findall(r"^\\QCodeLine\{(.*)\}$", tex, re.M)
    terminal = re.findall(r"^\\QOutLine\{(.*)\}$", tex, re.M)
    notes = re.findall(r"\\note\{(.*?)\}\n\\end\{frame\}", tex, re.S)
    check((len(code), len(terminal), len(notes)) == (544, 240, 152), name + " contenuti")
    refs = [re.findall(r"https://\S+", n) for n in notes]
    check(len(set(sum(refs, []))) == 32, name + " fonti")
    keys = re.findall(r"\\LabFigLarge\{(f\d+)\}", tex) + ["f001"]
    archive = (SRC / "comune/grafici.tex").read_text(encoding="utf-8")
    check(len(set(keys)) == len(keys) == 40, name + " figure")
    for key in keys:
        check(archive.count("grafico@qiskit:" + key + r"\endcsname") == 1, key)
    if not suffix and (ORIGINAL / "Guida_Qiskit.tex").is_file():
        source = (ORIGINAL / "Guida_Qiskit.tex").read_text(encoding="utf-8")
        old_notes = re.findall(r"\\note\{(.*?)\}\s*\\end\{frame\}", source, re.S)
        check(notes == [note.strip() for note in old_notes], "note italiane originali")
        lines = (s for s in source.splitlines() if s.startswith(r"\node") and "anchor=base west" in s)
        old_code, old_terminal = [], []
        for s in lines:
            target = old_terminal if "Term" in s.split("] at ")[0] else old_code
            target.append(s.split(") {", 1)[1][:-2])
        check((code, terminal) == (old_code, old_terminal), "codice e terminali originali")
    internal = []
    pdf = HERE / (name + ".pdf")
    if pdf.exists():
        import pymupdf
        with pymupdf.open(pdf) as doc:
            check(len(doc) == len(ids), name + " PDF")
            check([p[2] for p in doc.get_toc()] == list(range(1, 155)), name + " segnalibri")
            for i, page in enumerate(doc):
                check("ARS COMPUTANDI QUANTICA" in page.get_text(), f"{name} p. {i+1}")
                for a in page.get_links():
                    if a["kind"] in (1, 4):
                        dest = a.get("page", -1)
                        check(0 <= dest < 154 and a.get("nameddest", ids[dest]) == ids[dest],
                              f"{name} p. {i+1} rinvio interno")
                        internal.append((i, dest))
                    else:
                        check(a.get("uri", "").startswith("https://"), name + " collegamento esterno")
            check(len(internal) == 860, name + " rinvii")
    else:
        print(name + ".pdf assente. Controllo dei soli sorgenti.")
    return ids, code, terminal, refs, keys, internal


def main():
    check(structure("") == structure("_en"), "corrispondenza tra le due lingue")
    with zipfile.ZipFile(HERE / "Guida_Qiskit_Esempi.zip") as z:
        check(z.testzip() is None, "integrità ZIP")
        tests = json.loads(z.read("controlli.json"))
        check([t["id"] for t in tests] == [f"E{i:02}" for i in range(1, 59)], "E01–E58")
        check(sorted(t["file"] for t in tests) == sorted(p for p in z.namelist()
              if p.startswith("esempi/") and p.endswith(".py")), "elenco programmi")
        for t in tests:
            path = t["file"]
            if ORIGINAL.is_dir():
                check(z.read(path) == (ORIGINAL / path).read_bytes(), path)
            compile(z.read(path), path, "exec")
    print("Sorgenti IT/EN, riferimenti e pacchetto E01–E58 verificati.")


if __name__ == "__main__":
    main()
