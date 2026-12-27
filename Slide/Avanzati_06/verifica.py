"""Verifica le due edizioni del quaderno avanzato 06 e i PDF presenti."""
import ast
import hashlib
import json
from pathlib import Path
import re
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
ORIGINAL = (ROOT / "Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati"
            / "Laboratori_Qiskit_revisionati/notebook/06_qkd_requisiti_operativi.ipynb")
DIGEST = "47c9c89691435fe494b8dbd0d5436ff286c9b8c75a9d780683dce4310f20f230"
ENGLISH = "06_qkd_operational_requirements.ipynb"
EN_DIGEST = "f99c53557176e46b42000742a3e9909c8699f2ddc0535f799365a096cff2d211"


def check(ok, msg):
    if not ok:
        raise SystemExit("Errore — " + msg)


TRANSLATIONS = {
    "Case": "Caso",
    "Verification": "Verifica",
    "Original message": "Messaggio originale",
    "Changed bases, original tag": "Basi sostituite, tag originale",
    "Data, bits/s": "Dati, bit/s",
    "New keys, bits/s": "Nuove chiavi, bit/s",
    "Reserve, bits": "Riserva, bit",
    "Deficit, bits/s": "Disavanzo, bit/s",
    "Time to depletion, s": "Esaurimento, s",
    "Distance, km": "Distanza, km",
    "Transmittance": "Trasmissività",
    "Mean received": "Ricevuti medi",
    "Mean sifted": "Selezionati medi",
    "Mean sifted signals": "Segnali selezionati medi",
    "Illustrative model with one million signals sent": "Modello illustrativo: un milione di segnali inviati",
    "Participant": "Partecipante",
    "Available session key": "Chiave di sessione disponibile",
    "Relay T": "Nodo T",
    "Second": "Secondo",
    "Link active": "Collegamento attivo",
    "Produced": "Prodotti",
    "Consumed": "Consumati",
    "Ending reserve": "Riserva finale",
}


def structure(cell):
    """Confronta anche i letterali, tranne diciture e messaggi tradotti."""
    tree = ast.parse("".join(cell["source"]))
    for node in ast.walk(tree):
        if isinstance(node, ast.Constant) and isinstance(node.value, str):
            node.value = TRANSLATIONS.get(node.value, node.value)
    return ast.dump(tree)


def notebooks():
    with zipfile.ZipFile(HERE / "Avanzati_06_Notebook.zip") as z:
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
        check(len(it) == len(en) == len(set(c["id"] for c in it)) == 21, "Celle")
        check(sum(c["cell_type"] == "code" for c in it) == 6, "Celle Python")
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
    name = "Avanzati_06" + suffix
    tex = (ROOT / "Sorgenti" / (name + ".tex")).read_text(encoding="utf-8")
    ids = re.findall(r"\\begin\{frame\}\[label=([^\]]+)\]", tex)
    check(len(set(ids)) == len(ids) == 22, name)
    check(ids == re.findall(r"^% SLIDE \[(.+?)\]", tex, re.M), name + " identificativi")
    keys = re.findall(r"\\(?:LabFigLarge\{|Grafico\{av06:)([^#}]+)\}", tex)
    check(len(keys) == len(set(keys)) == 7, name + " figure")
    for k in keys:
        check(graphics.count("grafico@av06:" + k + r"\endcsname") == 1, k)
    links = []
    pdf = HERE / (name + ".pdf")
    if pdf.exists():
        import pymupdf
        with pymupdf.open(pdf) as doc:
            check(len(doc) == len(ids), name)
            check([p[2] for p in doc.get_toc()] == list(range(1, 23)), name + " segnalibri")
            for i, page in enumerate(doc):
                check("ARS COMPUTANDI QUANTICA" in page.get_text(), f"{name} p. {i+1}")
                goals = set()
                for item in page.get_links():
                    if item["kind"] in (1, 4):
                        dest = item.get("page", -1)
                        check(0 <= dest < 22 and item.get("nameddest", ids[dest]) == ids[dest], name)
                        goals.add(dest + 1)
                        links.append((i, dest))
                    else:
                        check(item.get("uri", "").startswith("https://"), name)
                required = {2}
                if i:
                    required.update([i, i + 2 if i < 21 else 2])
                if i == 1:
                    required.update([3, 6, 8, 10, 12, 14, 16, 17, 18, 19, 20, 21])
                if i == 15:
                    required.update([17, 18])
                if i in (16, 17):
                    required.add(16)
                check(required <= goals, f"{name} p. {i+1} {required - goals}")
        print(f"{name} · 22 pagine, 22 segnalibri, {len(links)} collegamenti interni")
    else:
        print(name + ".pdf assente. Controllo dei sorgenti e dei notebook.")
    return ids, keys, sorted(links)


if __name__ == "__main__":
    notebooks()
    archive = (ROOT / "Sorgenti/comune/grafici.tex").read_text(encoding="utf-8")
    check(slides("", archive) == slides("_en", archive), "Corrispondenza IT/EN")
    print("Avanzati 06 · verifiche completate.")

