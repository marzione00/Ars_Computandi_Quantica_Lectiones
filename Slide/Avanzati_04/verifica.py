"""Verifica le due edizioni del quaderno avanzato 04 e i PDF presenti."""
import ast
import hashlib
import json
from pathlib import Path
import re
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
ORIGINAL = (ROOT / "Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati"
            / "Laboratori_Qiskit_revisionati/notebook/04_shor_fattorizzazione_15.ipynb")
DIGEST = "a9976e577fe164a1ef6c4927d9aacf2c3179845f80f5662858afed2e9689fef2"
ENGLISH = "04_shor_15.ipynb"
EN_DIGEST = "28685286bd00872c7ca3c2322ced9e65d9925d9d77a88fd76eaabaada09f9d77"


def check(ok, msg):
    if not ok:
        raise SystemExit("Errore — " + msg)


TRANSLATIONS = {
    "Outcome convention: |q[n-1] ... q[0]>.": "Convenzione dei risultati: |q[n-1] ... q[0]>.",
    "Installed Qiskit version:": "Versione Qiskit installata:",
    "Display small tables with headings and uniform numerical precision.": "Mostra dati piccoli con intestazioni e precisione numerica uniforme.",
    "List only components whose probability exceeds the threshold.": "Elenca soltanto le componenti con probabilità superiore alla soglia.",
    "Order wires like state labels, with the highest index at the top.": "Ordina i fili come le etichette degli stati: indice maggiore in alto.",
    "Draw one bar per outcome and retain all leading zeros in the labels.": "Una barra per esito; le etichette conservano tutti gli zeri iniziali.",
    "Basis state": "Stato di base",
    "Amplitude": "Ampiezza",
    "Probability": "Probabilità",
    "Outcome": "Esito",
    "The base and N must be coprime for order finding.": "La base deve essere coprima con N per la ricerca dell'ordine.",
    "Input residue": "Residuo in ingresso",
    "Output residue": "Residuo in uscita",
    "This example uses modulus 15 and coprime multipliers.": "Questo laboratorio usa modulo 15 e moltiplicatori coprimi.",
    "Binary exponent": "Esponente binario",
    "Binary residue": "Residuo binario",
    "Modular powers": "Potenze modulari",
    "Transform with phase exp(2*pi*i*x*y/2**n), including final SWAP gates.": "Trasformata con fase exp(2*pi*i*x*y/2**n), inclusi gli SWAP finali.",
    "Shor for 15 after the Fourier transform": "Shor per 15: distribuzione dopo Fourier",
    "Reading x2 x1 x0": "Lettura x2 x1 x0",
    "The register must contain at least one qubit.": "Il registro deve contenere almeno un qubit.",
    "Interpret y/8 and return the denominator, verified exponent, and factors.": "Interpreta y/8 e restituisce denominatore, esponente verificato e fattori.",
    "Reading": "Lettura",
    "Fraction": "Frazione",
    "Denominator": "Denominatore",
    "r with direct check": "r: prova diretta",
    "r with doubling": "r: anche il doppio",
    "Factors with extended check": "Fattori con prova estesa",
    "Reading must be an integer from 0 to 7.": "La lettura deve essere un intero fra 0 e 7.",
    "Repeat": "Ripetere",
    "Trial": "Tentativo",
    "Verified exponent": "Esponente verificato",
    "Result": "Risultato",
}


def structure(cell):
    """Confronta anche i letterali, tranne diciture e messaggi tradotti."""
    tree = ast.parse("".join(cell["source"]))
    for node in ast.walk(tree):
        if isinstance(node, ast.Constant) and isinstance(node.value, str):
            node.value = TRANSLATIONS.get(node.value, node.value)
    return ast.dump(tree)


def notebooks():
    with zipfile.ZipFile(HERE / "Avanzati_04_Notebook.zip") as z:
        check(z.testzip() is None, "Archivio notebook")
        data = z.read("Originale/" + ORIGINAL.name)
        check(hashlib.sha256(data).hexdigest() == DIGEST, "Quaderno italiano")
        if ORIGINAL.exists():
            check(data == ORIGINAL.read_bytes(), "Copia diversa dall’originale")
        check(len(z.namelist()) == 5 and set(z.namelist()) == {
            ORIGINAL.name, "Originale/" + ORIGINAL.name, ENGLISH,
            "LEGGIMI.md", "requirements.txt"
        }, "Contenuto dell’archivio")
        original = json.loads(data)
        for cell in original["cells"]:
            if cell["cell_type"] == "code":
                cell.update(outputs=[], execution_count=None)
        it = json.loads(z.read(ORIGINAL.name))
        check(original == it, "Originale e copia italiana")
        check(hashlib.sha256(z.read(ENGLISH)).hexdigest() == EN_DIGEST, "Copia inglese")
        en = json.loads(z.read(ENGLISH))["cells"]
        it = it["cells"]
        check(len(it) == len(en) == len(set(c["id"] for c in it)) == 24, "Celle")
        check(sum(c["cell_type"] == "code" for c in it) == 8, "Celle Python")
        for i, (a, b) in enumerate(zip(it, en), 1):
            check(all(a.get(k) == b.get(k) for k in ("cell_type", "id", "attachments")), f"Cella {i}")
            if a["cell_type"] == "code":
                check(ast.dump(ast.parse("".join(a["source"]))) == structure(b), f"Codice cella {i}")
                check(not b["outputs"] and b["execution_count"] is None, f"Output cella {i}")
            else:
                check(b["source"] and a["source"] != b["source"], f"Traduzione cella {i}")
                links = [re.findall(r"https?://[^)]+", "".join(c["source"])) for c in (a, b)]
                check(links[0] == links[1], f"Fonti cella {i}")
        for cells in (it, en):
            check("".join(cells[-2]["source"]).count("<details>") == 2, "Svolgimenti")


def slides(suffix, graphics):
    name = "Avanzati_04" + suffix
    tex = (ROOT / "Sorgenti" / (name + ".tex")).read_text(encoding="utf-8")
    ids = re.findall(r"\\begin\{frame\}\[label=([^\]]+)\]", tex)
    check(len(set(ids)) == len(ids) == 21, name)
    check(ids == re.findall(r"^% SLIDE \[(.+?)\]", tex, re.M), name + " identificativi")
    keys = re.findall(r"\\(?:LabFigLarge\{|Grafico\{av04:)([^#}]+)\}", tex)
    check(len(keys) == len(set(keys)) == 8, name + " figure")
    for k in keys:
        check(graphics.count("grafico@av04:" + k + r"\endcsname") == 1, k)
    links = []
    pdf = HERE / (name + ".pdf")
    if pdf.exists():
        import pymupdf
        with pymupdf.open(pdf) as doc:
            check(len(doc) == len(ids), name)
            check([p[2] for p in doc.get_toc()] == list(range(1, 22)), name + " segnalibri")
            for i, page in enumerate(doc):
                check("ARS COMPUTANDI QUANTICA" in page.get_text(), f"{name} p. {i+1}")
                goals = set()
                for item in page.get_links():
                    if item["kind"] in (1, 4):
                        dest = item.get("page", -1)
                        check(0 <= dest < 21 and item.get("nameddest", ids[dest]) == ids[dest], name)
                        goals.add(dest + 1)
                        links.append((i, dest))
                    else:
                        check(item.get("uri", "").startswith("https://"), name)
                required = {2}
                if i:
                    required.update([i, i + 2 if i < 20 else 2])
                if i == 1:
                    required.update([3, 6, 7, 8, 10, 12, 14, 15, 16, 17, 18, 19, 20])
                if i == 14:
                    required.update([16, 17])
                if i in (15, 16):
                    required.add(15)
                check(required <= goals, f"{name} p. {i+1} {required - goals}")
        print(f"{name} · 21 pagine, 21 segnalibri, {len(links)} collegamenti interni")
    else:
        print(name + ".pdf assente. Controllo dei sorgenti e dei notebook.")
    return ids, keys, sorted(links)


if __name__ == "__main__":
    notebooks()
    archive = (ROOT / "Sorgenti/comune/grafici.tex").read_text(encoding="utf-8")
    check(slides("", archive) == slides("_en", archive), "Corrispondenza IT/EN")
    print("Avanzati 04 · verifiche completate.")

