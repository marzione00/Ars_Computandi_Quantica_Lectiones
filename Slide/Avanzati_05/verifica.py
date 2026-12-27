"""Verifica le due edizioni del quaderno avanzato 05 e i PDF presenti."""
import ast
import hashlib
import json
from pathlib import Path
import re
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
ORIGINAL = (ROOT / "Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati"
            / "Laboratori_Qiskit_revisionati/notebook/05_bb84_basi_campione_intercettazione.ipynb")
DIGEST = "84bc87a72d7c6fc797962e3c2ae68499431728ae9611fad99445c09cbdd4be15"
ENGLISH = "05_bb84_bases_and_sampling.ipynb"
EN_DIGEST = "aa6a73a3815c5d11108220a769797cab4934ac4db7f9188f62015f0deb559cc7"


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
    "Alice’s bit": "Bit Alice",
    "Alice’s basis": "Base Alice",
    "Bob’s basis": "Base Bob",
    "Bit and basis must be either 0 or 1.": "Bit e base devono valere 0 oppure 1.",
    "Alice prepares 1 in the H basis. Bob measures in that same basis.": "Alice prepara 1 nella base H; Bob misura nella base H.",
    "Outcome without Eve:": "Esito senza Eve:",
    "Sifted bits:": "Bit selezionati:",
    "of": "su",
    "Expected positive n and a fraction between 0 and 1.": "Richiesti n positivo e frazione compresa fra 0 e 1.",
    "Public comparisons:": "Confronti pubblici:",
    "Disagreements:": "Disaccordi:",
    "Remaining candidate bits:": "Bit candidati rimasti:",
    "Exact disagreement rate after sifting:": "Tasso esatto sui bit selezionati:",
    "Shared basis": "Base comune",
    "Eve’s basis": "Base Eve",
    "P of disagreement": "P disaccordo",
    "Intercepted fraction": "Frazione intercettata",
    "Sifted bits": "Bit selezionati",
    "Errors": "Errori",
    "Observed q": "q osservato",
    "Predicted q": "q teorico",
}


def structure(cell):
    """Confronta anche i letterali, tranne diciture e messaggi tradotti."""
    tree = ast.parse("".join(cell["source"]))
    for node in ast.walk(tree):
        if isinstance(node, ast.Constant) and isinstance(node.value, str):
            node.value = TRANSLATIONS.get(node.value, node.value)
    return ast.dump(tree)


def notebooks():
    with zipfile.ZipFile(HERE / "Avanzati_05_Notebook.zip") as z:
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
        check(len(it) == len(en) == len(set(c["id"] for c in it)) == 26, "Celle")
        check(sum(c["cell_type"] == "code" for c in it) == 9, "Celle Python")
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
    name = "Avanzati_05" + suffix
    tex = (ROOT / "Sorgenti" / (name + ".tex")).read_text(encoding="utf-8")
    ids = re.findall(r"\\begin\{frame\}\[label=([^\]]+)\]", tex)
    check(len(set(ids)) == len(ids) == 24, name)
    check(ids == re.findall(r"^% SLIDE \[(.+?)\]", tex, re.M), name + " identificativi")
    keys = re.findall(r"\\(?:LabFigLarge\{|Grafico\{av05:)([^#}]+)\}", tex)
    check(len(keys) == len(set(keys)) == 8, name + " figure")
    for k in keys:
        check(graphics.count("grafico@av05:" + k + r"\endcsname") == 1, k)
    links = []
    pdf = HERE / (name + ".pdf")
    if pdf.exists():
        import pymupdf
        with pymupdf.open(pdf) as doc:
            check(len(doc) == len(ids), name)
            check([p[2] for p in doc.get_toc()] == list(range(1, 25)), name + " segnalibri")
            for i, page in enumerate(doc):
                check("ARS COMPUTANDI QUANTICA" in page.get_text(), f"{name} p. {i+1}")
                goals = set()
                for item in page.get_links():
                    if item["kind"] in (1, 4):
                        dest = item.get("page", -1)
                        check(0 <= dest < 24 and item.get("nameddest", ids[dest]) == ids[dest], name)
                        goals.add(dest + 1)
                        links.append((i, dest))
                    else:
                        check(item.get("uri", "").startswith("https://"), name)
                required = {2}
                if i:
                    required.update([i, i + 2 if i < 23 else 2])
                if i == 1:
                    required.update([3, 6, 8, 9, 10, 12, 14, 16, 18, 19, 20, 21, 22, 23])
                if i == 17:
                    required.update([19, 20])
                if i in (18, 19):
                    required.add(18)
                check(required <= goals, f"{name} p. {i+1} {required - goals}")
        print(f"{name} · 24 pagine, 24 segnalibri, {len(links)} collegamenti interni")
    else:
        print(name + ".pdf assente. Controllo dei sorgenti e dei notebook.")
    return ids, keys, sorted(links)


if __name__ == "__main__":
    notebooks()
    archive = (ROOT / "Sorgenti/comune/grafici.tex").read_text(encoding="utf-8")
    check(slides("", archive) == slides("_en", archive), "Corrispondenza IT/EN")
    print("Avanzati 05 · verifiche completate.")

