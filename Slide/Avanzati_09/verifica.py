"""Verifica le due edizioni del quaderno avanzato 09 e i PDF presenti."""
import ast
import hashlib
import json
from pathlib import Path
import re
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
ORIGINAL = (ROOT / "Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati"
            / "Laboratori_Qiskit_revisionati/notebook/09_codice_cinque_qubit.ipynb")
DIGEST = "90ed49f086b4209cd94a864fa0e58707cc95ba782939db8d42ee54287cb27cad"
ENGLISH = "09_five_qubit_code.ipynb"
EN_DIGEST = "a2b73b977dc195806cd12e297c78e4c28005b93e9cc865d1b93dbb45f2a5f336"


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
    "(00+11)/sqrt(2)": "(00+11)/radice(2)",
    "Initial data": "Dati iniziali",
    "P ancilla=0": "P ausiliario=0",
    "P ancilla=1": "P ausiliario=1",
    "Reading": "Lettura",
    "Data fidelity": "Fedeltà dei dati",
    "The fattori dictionary uses physical indices. Pauli strings run from q[n-1] to q[0].": "fattori usa indici fisici; la stringa di Pauli va da q[n-1] a q[0].",
    "ZX applies X first and Z second, as in the slides.": "ZX significa prima X e poi Z, come nella convenzione delle slide.",
    "Qubit index outside the register.": "Indice del qubit fuori dal registro.",
    "Allowed types are I, X, Z, and ZX.": "Tipi ammessi: I, X, Z, ZX.",
    "Check": "Controllo",
    "Qiskit string": "Stringa Qiskit",
    "Predicted eigenvalue": "Autovalore previsto",
    "Syndrome bit": "Bit di sindrome",
    "Measure a product of X and Z coherently using ancilla q[n].": "Misura coerente di un prodotto di X e Z usando l'ausiliario q[n].",
    "The checks in this notebook use X and Z.": "I controlli di questo laboratorio usano X e Z.",
    "Prepare an ancilla, read the check, and retain the normalized branch.": "Prepara un ausiliario, legge il controllo, conserva il ramo normalizzato.",
    "The state spans several syndromes. Measure the checks.": "Lo stato contiene più sindromi: usare la misura dei controlli.",
    "Error": "Errore",
    "Measured syndrome:": "Sindrome misurata:",
    "Selected recovery:": "Recupero selezionato:",
    "Fidelity:": "Fedeltà:",
    "Syndrome": "Sindrome",
    "Fidelity": "Fedeltà",
    "Repetition": "Ripetizione",
    "Fidelity after recovery": "Fedeltà dopo recupero",
}


def structure(cell):
    """Confronta anche i letterali, tranne diciture e messaggi tradotti."""
    tree = ast.parse("".join(cell["source"]))
    for node in ast.walk(tree):
        if isinstance(node, ast.Constant) and isinstance(node.value, str):
            node.value = TRANSLATIONS.get(node.value, node.value)
    return ast.dump(tree)


def notebooks():
    with zipfile.ZipFile(HERE / "Avanzati_09_Notebook.zip") as z:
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
        check(len(it) == len(en) == len(set(c["id"] for c in it)) == 36, "Celle")
        check(sum(c["cell_type"] == "code" for c in it) == 14, "Celle Python")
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
    name = "Avanzati_09" + suffix
    tex = (ROOT / "Sorgenti" / (name + ".tex")).read_text(encoding="utf-8")
    ids = re.findall(r"\\begin\{frame\}\[label=([^\]]+)\]", tex)
    check(len(set(ids)) == len(ids) == 31, name)
    check(ids == re.findall(r"^% SLIDE \[(.+?)\]", tex, re.M), name + " identificativi")
    keys = re.findall(r"\\(?:LabFigLarge\{|Grafico\{av09:)([^#}]+)\}", tex)
    check(len(keys) == len(set(keys)) == 9, name + " figure")
    for k in keys:
        check(graphics.count("grafico@av09:" + k + r"\endcsname") == 1, k)
    links = []
    pdf = HERE / (name + ".pdf")
    if pdf.exists():
        import pymupdf
        with pymupdf.open(pdf) as doc:
            check(len(doc) == len(ids), name)
            check([p[2] for p in doc.get_toc()] == list(range(1, 32)), name + " segnalibri")
            for i, page in enumerate(doc):
                check("ARS COMPUTANDI QUANTICA" in page.get_text(), f"{name} p. {i+1}")
                goals = set()
                for item in page.get_links():
                    if item["kind"] in (1, 4):
                        dest = item.get("page", -1)
                        check(0 <= dest < 31 and item.get("nameddest", ids[dest]) == ids[dest], name)
                        goals.add(dest + 1)
                        links.append((i, dest))
                    else:
                        check(item.get("uri", "").startswith("https://"), name)
                required = {2}
                if i:
                    required.update([i, i + 2 if i < 30 else 2])
                if i == 1:
                    required.update([3, 6, 8, 11, 12, 13, 17, 18, 19, 22, 25, 26, 27, 28, 29, 30])
                if i == 24:
                    required.update([26, 27])
                if i in (25, 26):
                    required.add(25)
                check(required <= goals, f"{name} p. {i+1} {required - goals}")
        print(f"{name} · 31 pagine, 31 segnalibri, {len(links)} collegamenti interni")
    else:
        print(name + ".pdf assente. Controllo dei sorgenti e dei notebook.")
    return ids, keys, sorted(links)


if __name__ == "__main__":
    notebooks()
    archive = (ROOT / "Sorgenti/comune/grafici.tex").read_text(encoding="utf-8")
    check(slides("", archive) == slides("_en", archive), "Corrispondenza IT/EN")
    print("Avanzati 09 · verifiche completate.")

