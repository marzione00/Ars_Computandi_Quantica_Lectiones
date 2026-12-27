"""Verifica le due edizioni del quaderno avanzato 00 e i PDF presenti."""
import ast
import hashlib
import json
from pathlib import Path
import re
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
ORIGINAL = (ROOT / "Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati"
            / "Laboratori_Qiskit_revisionati/notebook/00_stati_porte_misure.ipynb")
DIGEST = "1047e706f7b274762dfec5e5927a02f98406392967e3e71bb4b138146f7a854f"


def check(ok, msg):
    if not ok:
        raise SystemExit("Errore — " + msg)


TRANSLATIONS = {
    "Outcome convention: |q[n-1] ... q[0]>.": "Convenzione dei risultati: |q[n-1] ... q[0]>.",
    "Installed Qiskit version:": "Versione Qiskit installata:",
    "The probabilities sum to": "La somma delle probabilità è",
    "Outcome": "Esito",
    "Amplitude": "Ampiezza",
    "Probability": "Probabilità",
    "Display small tables with headings and uniform numerical precision.": "Mostra dati piccoli con intestazioni e precisione numerica uniforme.",
    "List only components whose probability exceeds the threshold.": "Elenca soltanto le componenti con probabilità superiore alla soglia.",
    "Order wires like state labels, with the highest index at the top.": "Ordina i fili come le etichette degli stati: indice maggiore in alto.",
    "Draw one bar per outcome and retain all leading zeros in the labels.": "Una barra per esito; le etichette conservano tutti gli zeri iniziali.",
    "Basis state": "Stato di base",
    "Exact probabilities for the prepared state": "Probabilità esatte della preparazione",
    "Count": "Conteggio",
    "Frequency": "Frequenza",
    "Exact probability": "Probabilità esatta",
    "After the first Hadamard gate": "Dopo la prima Hadamard",
    "After the second Hadamard gate": "Dopo la seconda Hadamard",
    "State": "Stato",
    "P(0), computational basis": "P(0), base 1",
    "P(1), computational basis": "P(1), base 1",
    "P(0), H basis": "P(0), base H",
    "P(1), H basis": "P(1), base H",
    "minus": "meno",
    "plus": "più",
    "Flipped qubit": "Qubit invertito",
    "Bit string": "Stringa",
    "Integer value": "Valore intero",
    "Outcome ab": "Esito ab",
    "Classical outcome": "Esito classico",
}


def structure(cell):
    """Confronta anche i letterali, tranne diciture e messaggi tradotti."""
    tree = ast.parse("".join(cell["source"]))
    for node in ast.walk(tree):
        if isinstance(node, ast.Constant) and isinstance(node.value, str):
            node.value = TRANSLATIONS.get(node.value, node.value)
    return ast.dump(tree)


def notebooks():
    with zipfile.ZipFile(HERE / "Avanzati_00_Notebook.zip") as z:
        check(z.testzip() is None, "Archivio notebook")
        data = z.read(ORIGINAL.name)
        check(hashlib.sha256(data).hexdigest() == DIGEST, "Quaderno italiano")
        if ORIGINAL.exists():
            check(data == ORIGINAL.read_bytes(), "Copia diversa dall’originale")
        it = json.loads(data)["cells"]
        en = json.loads(z.read("00_states_gates_measurements.ipynb"))["cells"]
        check(len(it) == len(en) == len(set(c["id"] for c in it)) == 28, "Celle")
        check(sum(c["cell_type"] == "code" for c in it) == 10, "Celle Python")
        for i, (a, b) in enumerate(zip(it, en), 1):
            check(all(a.get(k) == b.get(k) for k in ("cell_type", "id", "attachments")), f"Cella {i}")
            if a["cell_type"] == "code":
                check(structure(a) == structure(b), f"Codice cella {i}")
                check(not a["outputs"] and not b["outputs"], f"Output cella {i}")
            else:
                check(b["source"] and a["source"] != b["source"], f"Traduzione cella {i}")
        check("".join(en[26]["source"]).count("<details>") == 2, "Svolgimenti")
        check(it[21]["attachments"]["00_bell.png"]["image/png"], "Figura di Bell")


def slides(suffix, graphics):
    name = "Avanzati_00" + suffix
    tex = (ROOT / "Sorgenti" / (name + ".tex")).read_text(encoding="utf-8")
    ids = re.findall(r"\\begin\{frame\}\[label=([^\]]+)\]", tex)
    check(len(set(ids)) == len(ids) == 30, name)
    check(ids == re.findall(r"^% SLIDE \[(.+?)\]", tex, re.M), name + " identificativi")
    keys = re.findall(r"\\(?:LabFigLarge\{|Grafico\{av00:)([^#}]+)\}", tex)
    check(len(keys) == len(set(keys)) == 10, name + " figure")
    for k in keys:
        check(graphics.count("grafico@av00:" + k + r"\endcsname") == 1, k)
    links = []
    pdf = HERE / (name + ".pdf")
    if pdf.exists():
        import pymupdf
        with pymupdf.open(pdf) as doc:
            check(len(doc) == len(ids), name)
            check([p[2] for p in doc.get_toc()] == list(range(1, 31)), name + " segnalibri")
            for i, page in enumerate(doc):
                check("ARS COMPUTANDI QUANTICA" in page.get_text(), f"{name} p. {i+1}")
                goals = set()
                for item in page.get_links():
                    if item["kind"] in (1, 4):
                        dest = item.get("page", -1)
                        check(0 <= dest < 30 and item.get("nameddest", ids[dest]) == ids[dest], name)
                        goals.add(dest + 1)
                        links.append((i, dest))
                    else:
                        check(item.get("uri", "").startswith("https://"), name)
                required = {2}
                if i:
                    required.update([i, i + 2 if i < 29 else 2])
                if i == 1:
                    required.update([3, 6, 8, 10, 12, 14, 16, 19, 21, 24, 25, 26, 27, 28, 29, 30])
                if i == 23:
                    required.update([25, 26])
                if i in (24, 25):
                    required.add(24)
                check(required <= goals, f"{name} p. {i+1} {required - goals}")
        print(f"{name} · 30 pagine, 30 segnalibri, {len(links)} collegamenti interni")
    else:
        print(name + ".pdf assente. Controllo dei sorgenti e dei notebook.")
    return ids, keys, sorted(links)


if __name__ == "__main__":
    notebooks()
    archive = (ROOT / "Sorgenti/comune/grafici.tex").read_text(encoding="utf-8")
    check(slides("", archive) == slides("_en", archive), "Corrispondenza IT/EN")
    print("Avanzati 00 · verifiche completate.")

