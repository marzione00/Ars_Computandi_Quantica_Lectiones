"""Verifica la guida bilingue e il contenuto del pacchetto di esempi."""
from pathlib import Path
import re
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
SRC = ROOT / "Sorgenti"
ORIGINAL = ROOT / "Laboratorio/Guida_QSharp_materiali/Guida_QSharp"


def check(ok, msg):
    if not ok:
        raise SystemExit("Errore — " + msg)


def structure(suffix):
    name = "Guida_QSharp" + suffix
    tex = (SRC / (name + ".tex")).read_text(encoding="utf-8")
    ids = re.findall(r"\\begin\{frame\}\[label=(qsharp-p\d+)\]", tex)
    check(ids == [f"qsharp-p{i:03}" for i in range(1, 145)], name + " pagine")
    check(ids == re.findall(r"^% SLIDE \[(.+?)\]", tex, re.M), name + " etichette")
    code = re.findall(r"\\QCodeLine\{[^}]+\}\{(.*)\}\};$", tex, re.M)
    terminal = re.findall(r"\\QOutLine\{[^}]+\}\{(.*)\}\};$", tex, re.M)
    notes = re.findall(r"\\note\{(.*?)\}\n\\end\{frame\}", tex, re.S)
    check((len(code), len(terminal), len(notes)) == (654, 106, 142), name + " contenuti")
    refs = [re.findall(r"https://\S+", n) for n in notes]
    check(len(set(sum(refs, []))) == 24, name + " fonti")
    keys = re.findall(r"\\(?:LabFigLarge\{|Grafico\{qsharp:)(f\d+)\}", tex)
    archive = (SRC / "comune/grafici.tex").read_text(encoding="utf-8")
    check(keys == [f"f{i:03}" for i in range(1, 143)], name + " figure")
    for key in keys:
        check(archive.count("grafico@qsharp:" + key + r"\endcsname") == 1, key)
    if not suffix and (ORIGINAL / "Guida_QSharp_sezioni.tex").is_file():
        source = (ORIGINAL / "Guida_QSharp_sezioni.tex").read_text(encoding="utf-8")
        old_notes = re.findall(r"\\note\{(.*?)\}\s*\\end\{frame\}", source, re.S)
        # A pagina 13 la nota aggiunta spiega i colori del tema attuale.
        original_notes = notes.copy()
        original_notes[12] = original_notes[12].split("\n\nNel tema Ars")[0]
        check(original_notes == [note.strip() for note in old_notes], "note italiane originali")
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
            check([p[2] for p in doc.get_toc()] == list(range(1, 145)), name + " segnalibri")
            for i, page in enumerate(doc):
                check("ARS COMPUTANDI QUANTICA" in page.get_text(), f"{name} p. {i+1}")
                for a in page.get_links():
                    if a["kind"] in (1, 4):
                        dest = a.get("page", -1)
                        check(0 <= dest < 144 and a.get("nameddest", ids[dest]) == ids[dest],
                              f"{name} p. {i+1} rinvio interno")
                        internal.append((i, dest))
                    else:
                        check(a.get("uri", "").startswith("https://"), name + " collegamento esterno")
            check(len(internal) == 667, name + " rinvii")
    else:
        print(name + ".pdf assente. Controllo dei soli sorgenti.")
    return ids, code, terminal, refs, keys, internal


def main():
    check(structure("") == structure("_en"), "corrispondenza tra le due lingue")
    with zipfile.ZipFile(HERE / "Guida_QSharp_Esempi.zip") as z:
        check(z.testzip() is None, "integrità ZIP")
        files = z.namelist()
        examples = [p for p in files if p.startswith("esempi/") and p.endswith(".qs")]
        errors = [p for p in files if p.startswith("errori/") and p.endswith(".qs")]
        check((len(examples), len(errors)) == (56, 2), "numero di programmi Q#")
        check(sorted(Path(p).name[:3] for p in errors) == ["F01", "F02"], "diagnostiche")
        check(len(set(files)) == len(files) == 64, "contenuto ZIP")
        for path in ["Note_didattiche_en.md", "verifica_esempi.py"]:
            check(z.read(path) == (HERE / path).read_bytes(), path)
        for path in examples + errors + ["confronto.cpp", "Note_didattiche.txt", "Output_commentati.txt"]:
            check(path in files, path)
            if ORIGINAL.is_dir():
                check(z.read(path) == (ORIGINAL / path).read_bytes(), path)
    print("Sorgenti IT/EN, riferimenti, programmi Q# e confronto C++ verificati.")


if __name__ == "__main__":
    main()
