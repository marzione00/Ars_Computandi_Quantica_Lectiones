"""Verifica le due edizioni del quaderno avanzato 03 e i PDF presenti."""
import ast
import hashlib
import json
from pathlib import Path
import re
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
ORIGINAL = (ROOT / "Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati"
            / "Laboratori_Qiskit_revisionati/notebook/03_fourier_periodi_fasi.ipynb")
DIGEST = "5ad0328bb0ba78ba92767d9259620a2a7b0a322bee6f223e2abc72f9e377f67d"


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
    "Transform with phase exp(2*pi*i*x*y/2**n), including final SWAP gates.": "Trasformata con fase exp(2*pi*i*x*y/2**n), inclusi gli SWAP finali.",
    "The register must contain at least one qubit.": "Il registro deve contenere almeno un qubit.",
    "Amplitudes before the Fourier transform": "Ampiezze prima di Fourier",
    "Amplitudes after the Fourier transform": "Ampiezze dopo Fourier",
    "Period 2, outcomes 0 and 4": "Periodo 2: esiti 0 e 4",
    "Reading": "Lettura",
    "Phase 1/3 with three bits of precision": "Fase 1/3 con tre bit di precisione",
    "Estimated phase": "Fase stimata",
    "Absolute error": "Errore assoluto",
}


def structure(cell):
    """Confronta anche i letterali, tranne diciture e messaggi tradotti."""
    tree = ast.parse("".join(cell["source"]))
    for node in ast.walk(tree):
        if isinstance(node, ast.Constant) and isinstance(node.value, str):
            node.value = TRANSLATIONS.get(node.value, node.value)
    return ast.dump(tree)


def notebooks():
    with zipfile.ZipFile(HERE / "Avanzati_03_Notebook.zip") as z:
        check(z.testzip() is None, "Archivio notebook")
        data = z.read("Originale/" + ORIGINAL.name)
        check(hashlib.sha256(data).hexdigest() == DIGEST, "Quaderno italiano")
        if ORIGINAL.exists():
            check(data == ORIGINAL.read_bytes(), "Copia diversa dall’originale")
        original = json.loads(data)["cells"]
        it = json.loads(z.read(ORIGINAL.name))["cells"]
        check(len(original) == len(it) == 22, "Numero celle")
        for i, (src, dest) in enumerate(zip(original, it)):
            if i in (12, 16):
                text = "".join(src["source"])
                code = "".join(dest["source"])
                check(code.startswith(text + "\n"), "Contenuto originale")
                check(code.count("assert ") > text.count("assert "), "Controlli aggiuntivi")
                check(src["id"] == dest["id"], "Identificativo del codice")
            else:
                check(src == dest, f"Originale, cella {i+1}")
        en = json.loads(z.read("03_fourier_periods_phases.ipynb"))["cells"]
        check(len(it) == len(en) == len(set(c["id"] for c in it)) == 22, "Celle")
        check(sum(c["cell_type"] == "code" for c in it) == 7, "Celle Python")
        for i, (a, b) in enumerate(zip(it, en), 1):
            check(all(a.get(k) == b.get(k) for k in ("cell_type", "id", "attachments")), f"Cella {i}")
            if a["cell_type"] == "code":
                check(structure(a) == structure(b), f"Codice cella {i}")
                check(not a["outputs"] and not b["outputs"], f"Output cella {i}")
            else:
                check(b["source"] and a["source"] != b["source"], f"Traduzione cella {i}")
        check("".join(en[20]["source"]).count("<details>") == 2, "Svolgimenti")
        check(it[18]["attachments"]["03_fourier.png"]["image/png"], "Figura della stima di fase")


def slides(suffix, graphics):
    name = "Avanzati_03" + suffix
    tex = (ROOT / "Sorgenti" / (name + ".tex")).read_text(encoding="utf-8")
    ids = re.findall(r"\\begin\{frame\}\[label=([^\]]+)\]", tex)
    check(len(set(ids)) == len(ids) == 36, name)
    check(ids == re.findall(r"^% SLIDE \[(.+?)\]", tex, re.M), name + " identificativi")
    keys = re.findall(r"\\(?:LabFigLarge\{|Grafico\{av03:)([^#}]+)\}", tex)
    check(len(keys) == len(set(keys)) == 16, name + " figure")
    for k in keys:
        check(graphics.count("grafico@av03:" + k + r"\endcsname") == 1, k)
    links = []
    pdf = HERE / (name + ".pdf")
    if pdf.exists():
        import pymupdf
        with pymupdf.open(pdf) as doc:
            check(len(doc) == len(ids), name)
            check([p[2] for p in doc.get_toc()] == list(range(1, 37)), name + " segnalibri")
            for i, page in enumerate(doc):
                check("ARS COMPUTANDI QUANTICA" in page.get_text(), f"{name} p. {i+1}")
                goals = set()
                for item in page.get_links():
                    if item["kind"] in (1, 4):
                        dest = item.get("page", -1)
                        check(0 <= dest < 36 and item.get("nameddest", ids[dest]) == ids[dest], name)
                        goals.add(dest + 1)
                        links.append((i, dest))
                    else:
                        check(item.get("uri", "").startswith("https://"), name)
                required = {2}
                if i:
                    required.update([i, i + 2 if i < 35 else 2])
                if i == 1:
                    required.update([3, 4, 7, 10, 13, 15, 17, 20, 22, 26, 29, 30, 31, 32, 33, 34, 35])
                if i == 29:
                    required.update([31, 32])
                if i in (30, 31):
                    required.add(30)
                check(required <= goals, f"{name} p. {i+1} {required - goals}")
        print(f"{name} · 36 pagine, 36 segnalibri, {len(links)} collegamenti interni")
    else:
        print(name + ".pdf assente. Controllo dei sorgenti e dei notebook.")
    return ids, keys, sorted(links)


if __name__ == "__main__":
    notebooks()
    archive = (ROOT / "Sorgenti/comune/grafici.tex").read_text(encoding="utf-8")
    check(slides("", archive) == slides("_en", archive), "Corrispondenza IT/EN")
    print("Avanzati 03 · verifiche completate.")

