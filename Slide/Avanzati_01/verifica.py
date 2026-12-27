"""Verifica le due edizioni del quaderno avanzato 01 e i PDF presenti."""
import ast
import hashlib
import json
from pathlib import Path
import re
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
ORIGINAL = (ROOT / "Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati"
            / "Laboratori_Qiskit_revisionati/notebook/01_grover_due_e_tre_qubit.ipynb")
DIGEST = "ad84d9d2645c046195ff6991e8e04dc16a622bfb242283946518387cadceb13c"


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
    "Use a binary string with at least two bits.": "Usare una stringa binaria di almeno due bit.",
    "Oracle": "Oracolo",
    "This circuit requires at least two qubits.": "Questo circuito richiede almeno due qubit.",
    "Grover with target 11 after one iteration": "Grover: bersaglio 11, una iterazione",
    "Candidate": "Candidato",
    "Before": "Prima",
    "After oracle": "Dopo oracolo",
    "After diffuser": "Dopo diffusore",
    "Final P": "P finale",
    "Iterations": "Iterazioni",
    "Simulator": "Simulatore",
    "Iterations k": "Iterazioni k",
    "Probability of 101": "Probabilità di 101",
    "The number of iterations must be nonnegative.": "Il numero di iterazioni deve essere non negativo.",
    "Count": "Conteggio",
    "Exact P": "P esatta",
    "Predicate check": "Verifica del predicato",
}


def structure(cell):
    """Confronta anche i letterali, tranne diciture e messaggi tradotti."""
    tree = ast.parse("".join(cell["source"]))
    for node in ast.walk(tree):
        if isinstance(node, ast.Constant) and isinstance(node.value, str):
            node.value = TRANSLATIONS.get(node.value, node.value)
    return ast.dump(tree)


def notebooks():
    with zipfile.ZipFile(HERE / "Avanzati_01_Notebook.zip") as z:
        check(z.testzip() is None, "Archivio notebook")
        data = z.read("Originale/" + ORIGINAL.name)
        check(hashlib.sha256(data).hexdigest() == DIGEST, "Quaderno italiano")
        if ORIGINAL.exists():
            check(data == ORIGINAL.read_bytes(), "Copia diversa dall’originale")
        original = json.loads(data)["cells"]
        it = json.loads(z.read(ORIGINAL.name))["cells"]
        check(len(original) == len(it) == 23, "Numero celle")
        for i, (src, dest) in enumerate(zip(original, it)):
            if i in (10, 12):
                check("".join(dest["source"]).startswith("".join(src["source"])), "Testo originale")
            elif i == 11:
                expected = "".join(src["source"]).replace(
                    "s2 = s1.evolve(D2)",
                    "s2 = s1.copy().evolve(D2)\nassert np.allclose(s1.data, [0.5, 0.5, 0.5, -0.5])")
                check("".join(dest["source"]) == expected, "Controllo dei segni")
            else:
                check(src == dest, f"Originale, cella {i+1}")
        en = json.loads(z.read("01_grover_two_and_three_qubits.ipynb"))["cells"]
        check(len(it) == len(en) == len(set(c["id"] for c in it)) == 23, "Celle")
        check(sum(c["cell_type"] == "code" for c in it) == 8, "Celle Python")
        for i, (a, b) in enumerate(zip(it, en), 1):
            check(all(a.get(k) == b.get(k) for k in ("cell_type", "id", "attachments")), f"Cella {i}")
            if a["cell_type"] == "code":
                check(structure(a) == structure(b), f"Codice cella {i}")
                check(not a["outputs"] and not b["outputs"], f"Output cella {i}")
            else:
                check(b["source"] and a["source"] != b["source"], f"Traduzione cella {i}")
        check("".join(en[21]["source"]).count("<details>") == 2, "Svolgimenti")
        check(it[12]["attachments"]["01_grover.png"]["image/png"], "Figura di Grover")


def slides(suffix, graphics):
    name = "Avanzati_01" + suffix
    tex = (ROOT / "Sorgenti" / (name + ".tex")).read_text(encoding="utf-8")
    ids = re.findall(r"\\begin\{frame\}\[label=([^\]]+)\]", tex)
    check(len(set(ids)) == len(ids) == 34, name)
    check(ids == re.findall(r"^% SLIDE \[(.+?)\]", tex, re.M), name + " identificativi")
    keys = re.findall(r"\\(?:LabFigLarge\{|Grafico\{av01:)([^#}]+)\}", tex)
    check(len(keys) == len(set(keys)) == 13, name + " figure")
    for k in keys:
        check(graphics.count("grafico@av01:" + k + r"\endcsname") == 1, k)
    links = []
    pdf = HERE / (name + ".pdf")
    if pdf.exists():
        import pymupdf
        with pymupdf.open(pdf) as doc:
            check(len(doc) == len(ids), name)
            check([p[2] for p in doc.get_toc()] == list(range(1, 35)), name + " segnalibri")
            for i, page in enumerate(doc):
                check("ARS COMPUTANDI QUANTICA" in page.get_text(), f"{name} p. {i+1}")
                goals = set()
                for item in page.get_links():
                    if item["kind"] in (1, 4):
                        dest = item.get("page", -1)
                        check(0 <= dest < 34 and item.get("nameddest", ids[dest]) == ids[dest], name)
                        goals.add(dest + 1)
                        links.append((i, dest))
                    else:
                        check(item.get("uri", "").startswith("https://"), name)
                required = {2}
                if i:
                    required.update([i, i + 2 if i < 33 else 2])
                if i == 1:
                    required.update([3, 5, 9, 12, 15, 18, 21, 23, 27, 28, 29, 30, 31, 32, 33, 34])
                if i == 27:
                    required.update([29, 30])
                if i in (28, 29):
                    required.add(28)
                check(required <= goals, f"{name} p. {i+1} {required - goals}")
        print(f"{name} · 34 pagine, 34 segnalibri, {len(links)} collegamenti interni")
    else:
        print(name + ".pdf assente. Controllo dei sorgenti e dei notebook.")
    return ids, keys, sorted(links)


if __name__ == "__main__":
    notebooks()
    archive = (ROOT / "Sorgenti/comune/grafici.tex").read_text(encoding="utf-8")
    check(slides("", archive) == slides("_en", archive), "Corrispondenza IT/EN")
    print("Avanzati 01 · verifiche completate.")

