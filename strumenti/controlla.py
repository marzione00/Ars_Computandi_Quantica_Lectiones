"""Controlli sul catalogo, sui PDF e sui moduli Beamer. Nessun accesso di rete."""
from pathlib import Path
import json
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
from functools import lru_cache
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
try:
    import pymupdf as fitz
except ImportError:
    fitz = None


def check(ok, message):
    if not ok:
        raise SystemExit(f"Errore — {message}")


def load(filename, name):
    s = (ROOT / "sito" / filename).read_text(encoding="utf-8")
    return json.loads(s.split("window." + name + " = ", 1)[1].strip().removesuffix(";"))


def local(name):
    p = (ROOT / name).resolve()
    check(ROOT in p.parents and p.is_file(), f"percorso non valido {name}")
    return p


@lru_cache(maxsize=None)
def pdf_index(name):
    with fitz.open(local(name)) as doc:
        return len(doc), set(doc.resolve_names())


def check_target(link):
    prefix = "https://github.com/marzione00/Ars_Computandi_Quantica_Lectiones/blob/main/"
    url = link.get("uri", "")
    if not url.startswith(prefix):
        return
    filename, _, anchor = url[len(prefix):].partition("#")
    filename = unquote(filename)
    if not filename.endswith(".pdf"):
        return
    pages, names = pdf_index(filename)
    if anchor.startswith("nameddest="):
        check(unquote(anchor[10:]) in names, url)
    elif anchor.startswith("page="):
        check(anchor[5:].isdigit() and 1 <= int(anchor[5:]) <= pages, url)


def check_qml(m):
    """Controlla i rimandi della guida QML prima della pubblicazione."""
    n = m["numero"]
    qml = m.get("qml", {})
    check(qml.get("it") and qml.get("en"), f"presentazione bilingue M{n}")
    lessons = {l["id"] for l in m["lezioni"]}
    en = m["inglese"]
    check(len(en.get("titoli", [])) == m["pagine"] and all(en["titoli"]), f"pagine web inglesi M{n}")
    for key, entry in en["lezioni"].items():
        pair = entry.get("verifica", [])
        check(entry.get("titolo") and isinstance(pair, list) and len(pair) == 2
              and all(isinstance(t, str) and t.strip() for t in pair), f"testo, domanda e soluzione in inglese {key}")
    activities = qml.get("esperimenti", [])
    check(activities and len({a["id"] for a in activities}) == len(activities),
          f"esperimenti QML M{n}")
    for a in activities:
        check(a["id"] in lessons and a["it"] and a["en"], f"simulatore M{n}")
    pairs = qml.get("esercizi", [])
    check(len(pairs) == len(m["capitoli"]), f"esercizi QML M{n}")
    for i, item in enumerate(pairs, 1):
        p = item["pagina"]
        check(1 <= p < m["pagine"] and m["titoli"][p-1].startswith(f"Esercizio {i}.")
              and m["titoli"][p].startswith(f"Soluzione {i}.")
              and item["en"].startswith(f"Exercise {i}."), f"coppia esercizio e soluzione M{n}, p. {p}")
    for suffix in ("", "_en"):
        local(f"Slide/Modulo_{n}/Modulo_{n}{suffix}.ipynb")
    local(f"Slide/Modulo_{n}/verifica.py")
    local("strumenti/verifica_qml.py")


def check_english(m):
    """L’edizione inglese segue pagina per pagina quella italiana."""
    n = m["numero"]
    check(m.get("inglese", {}).get("titolo"), f"titolo inglese del Modulo {n:02}")
    path = local(m["inglese"]["pdf"])
    check(path.stem == Path(m["pdf"]).stem + "_en", f"nome del PDF inglese del Modulo {n:02}")
    src = local(f"Sorgenti/{path.stem}.tex").read_text(encoding="utf-8")
    original = local(f"Sorgenti/Modulo_{n:02}.tex").read_text(encoding="utf-8")
    check(r"\newcommand{\Lingua}[2]{#2}" in src and r"\input{comune/grafici.tex}" in src,
          f"lingua dei disegni nel sorgente inglese M{n}")
    for schema, what in ((r"\\begin\{frame\}(\[[^\]]*\])?", "slide"), (r"% SLIDE \[([^\]]+)\]", "identificativi"),
                         (r"\\Grafico\{([^{}]+)\}", "disegni"), (r"\\hypertarget\s*\{([^{}]+)\}", "destinazioni")):
        check(re.findall(schema, src) == re.findall(schema, original), f"{what} dell’edizione inglese M{n}")
    if not fitz:
        return
    with fitz.open(path) as doc:
        check(len(doc) == m["pagine"], f"pagine del PDF inglese M{n}")
        check([x[2] for x in doc.get_toc()] == list(range(1, len(doc) + 1)), f"segnalibri inglesi M{n}")
        if "qml" in m:
            titles = [entry[1] for entry in doc.get_toc()]
            check(titles == m["inglese"]["titoli"], f"indice inglese da aggiornare M{n}")
            for i, item in enumerate(m["qml"]["esercizi"], 1):
                page = item["pagina"]
                check(titles[page-1] == item["en"] and titles[page].startswith(f"Solution {i}."),
                      f"esercizio e soluzione inglesi M{n}, p. {page}")
        for i, p in enumerate(doc, 1):
            text = p.get_text()
            check("ARS COMPUTANDI QUANTICA" in text and "MODULO" not in text, f"testata inglese M{n}, p. {i}")
            for link in p.get_links():
                check_target(link)
                check(link["kind"] != fitz.LINK_LAUNCH, f"avvio di un file, M{n} inglese p. {i}")
                if link["kind"] in (1, 4):
                    check(0 <= link.get("page", -1) < len(doc), f"destinazione inglese M{n}, p. {i}")


def check_module(m, ids, readings, tests):
    n = m["numero"]
    page = 1
    for l in m["lezioni"]:
        key = l["id"]
        check(key.startswith(f"M{n}.") and key not in ids, key)
        ids.add(key)
        check(l["da"] == page and l["a"] >= page, f"intervallo di {key}")
        page = l["a"] + 1
        for ref in l["letture"] + l["approfondimenti"]:
            check(ref in readings, f"riferimento {ref} di {key}")
        if n in (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24):
            check(key in tests and len(tests[key]) == 2 and all(tests[key]), f"verifica di {key}")
    check(page == m["pagine"] + 1, m["titolo"])
    path = local(m["pdf"])
    if "titoli" in m:
        check(len(m["titoli"]) == m["pagine"], f"indice delle pagine M{n}")
    for c in m.get("parti", []):
        check(c["inizio"] in [l["da"] for l in m["lezioni"]], c["titolo"])
    if n == 2:
        check(len(m.get("capitoli", [])) == 31, "31 capitoli del Modulo 02")
    if n == 3:
        check(len(m.get("capitoli", [])) == 12, "9 capitoli e 3 appendici del Modulo 03")
    if n == 4:
        check(len(m.get("capitoli", [])) == 14, "13 sezioni e appendice del Modulo 04")
    if n == 5:
        check(len(m.get("capitoli", [])) == 12, "11 capitoli e appendice del Modulo 05")
    if n == 6:
        check(len(m.get("capitoli", [])) == 12, "12 capitoli del Modulo 06")
    if n == 7:
        check(len(m.get("capitoli", [])) == 4, "4 capitoli del Modulo 07")
    if n == 9:
        check(len(m.get("capitoli", [])) == 8, "8 capitoli del Modulo 09")
        check(len(m["lezioni"]) == 26 and m["pagine"] == 148, "26 argomenti e 148 pagine del Modulo 09")
    if n == 10:
        check(len(m.get("capitoli", [])) == 8, "8 capitoli del Modulo 10")
        check(len(m["lezioni"]) == 24 and m["pagine"] == 144, "24 argomenti e 144 pagine del Modulo 10")
    if n == 11:
        check(len(m.get("capitoli", [])) == 8, "8 capitoli del Modulo 11")
        check(len(m["lezioni"]) == 24 and m["pagine"] == 176, "24 argomenti e 176 pagine del Modulo 11")
    if n == 12:
        check(len(m.get("capitoli", [])) == 8, "8 capitoli del Modulo 12")
        check(len(m["lezioni"]) == 24 and m["pagine"] == 146, "24 argomenti e 146 pagine del Modulo 12")
    if n == 13:
        check(len(m.get("capitoli", [])) == 8, "8 capitoli del Modulo 13")
        check(len(m["lezioni"]) == 24 and m["pagine"] == 136, "24 argomenti e 136 pagine del Modulo 13")
    if n == 14:
        check(len(m.get("capitoli", [])) == 8, "8 capitoli del Modulo 14")
        check(len(m["lezioni"]) == 24 and m["pagine"] == 154, "24 argomenti e 154 pagine del Modulo 14")
    if n == 15:
        check(len(m.get("capitoli", [])) == 8, "8 capitoli del Modulo 15")
        check(len(m["lezioni"]) == 24 and m["pagine"] == 174, "24 argomenti e 174 pagine del Modulo 15")
    if n in (17, 18, 19, 20, 21, 22, 23, 24):
        check_qml(m)
        check(len(m.get("capitoli", [])) == 8, f"8 capitoli del Modulo {n}")
        check(len(m["lezioni"]) == 24 and m["pagine"] == 120, f"24 argomenti e 120 pagine del Modulo {n}")
    if n == 16:
        check(len(m.get("capitoli", [])) == 8, "8 capitoli del Modulo 16")
        check(len(m["lezioni"]) == 24 and m["pagine"] == 128, "24 argomenti e 128 pagine del Modulo 16")
    if n == 8:
        check(len(m.get("capitoli", [])) == 5, "5 capitoli del Modulo 08")
        check([l["id"] for l in m["lezioni"]] == [f"M8.{k:02d}" for k in range(1, 31)],
              "corrispondenza con i 30 argomenti L8")
    starts = [c["inizio"] for c in m.get("capitoli", [])]
    check(starts == sorted(set(starts)), f"ordine dei capitoli M{n}")
    for chapter in m.get("capitoli", []):
        start = chapter["inizio"]
        check(1 <= start <= m["pagine"] and chapter["titolo"] and (n in (3, 4) or m["titoli"][start-1] == chapter["titolo"]),
              f"indice dei capitoli M{n}, p. {start}")
    if n in (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24):
        src = local(f"Sorgenti/{path.stem}.tex").read_text(encoding="utf-8")
        check(r"\input{comune/grafici.tex}" in src, f"percorso dei disegni nel sorgente M{n}")
        check(src.count(r"\begin{frame}") == m["pagine"], "numero di frame")
        check(not re.search(r"\\(?:pause|only|uncover|onslide|visible|alt)\b", src), "overlay")
        check(not re.search(r"quantum\s*lab|\\qrcode", src, re.I), "rimando nelle slide")
    if fitz:
        with fitz.open(path) as doc:
            check(len(doc) == m["pagine"], f"pagine PDF di M{n}")
            if n in (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24):
                check(not doc.get_ocgs(), "livelli opzionali nel PDF")
                check([x[2] for x in doc.get_toc()] == list(range(1, len(doc)+1)), "segnalibri PDF")
                check([x[1] for x in doc.get_toc()] == m["titoli"], "titoli da aggiornare nel sito")
                if n in (3, 4, 5, 6, 7, 8):
                    openings = [pg for level, _, pg in doc.get_toc() if level == 1]
                    expected = ([1, 2, 3] if n in (5, 6) else [1, 2]) + starts + ([len(doc)] if n in (3, 7, 8) else [207] if n == 5 else [])
                    check(openings == expected, f"aperture e appendici del Modulo {n:02}")
                if n == 9:
                    openings = [pg for level, _, pg in doc.get_toc() if level == 1]
                    check(openings == [1, *starts, 146], "capitoli e guida del Modulo 09")
                if n == 10:
                    openings = [pg for level, _, pg in doc.get_toc() if level == 1]
                    check(openings == [1, *starts, 142], "capitoli e guida del Modulo 10")
                if n == 11:
                    openings = [pg for level, _, pg in doc.get_toc() if level == 1]
                    check(openings == [1, *starts, 174], "capitoli e guida del Modulo 11")
                if n == 12:
                    openings = [pg for level, _, pg in doc.get_toc() if level == 1]
                    check(openings == [1, *starts, 144], "capitoli e guida del Modulo 12")
                if n == 13:
                    openings = [pg for level, _, pg in doc.get_toc() if level == 1]
                    check(openings == [1, *starts, 134], "capitoli e guida del Modulo 13")
                if n == 14:
                    openings = [pg for level, _, pg in doc.get_toc() if level == 1]
                    check(openings == [1, *starts, 152], "capitoli e guida del Modulo 14")
                if n == 15:
                    openings = [pg for level, _, pg in doc.get_toc() if level == 1]
                    check(openings == [1, *starts, 172], "capitoli e guida del Modulo 15")
                if n in (17, 18, 19, 20, 21, 22, 23, 24):
                    openings = [pg for level, _, pg in doc.get_toc() if level == 1]
                    check(openings == [1, *starts, 118], f"capitoli e guida del Modulo {n}")
                if n == 16:
                    openings = [pg for level, _, pg in doc.get_toc() if level == 1]
                    check(openings == [1, *starts, 126], "capitoli e guida del Modulo 16")
                for i, p in enumerate(doc, 1):
                    text = p.get_text()
                    links = p.get_links()
                    check("ARS COMPUTANDI QUANTICA" in text, f"testata a pagina {i}")
                    check(not re.search(r"quantum\s*lab|laboratorio|qrcode", text + str(links), re.I),
                          f"rimando a pagina {i}")
                    for link in links:
                        check_target(link)
                        check(link["kind"] != fitz.LINK_LAUNCH, f"avvio di un file a pagina {i}")
                        if link["kind"] in (1, 4):
                            check(0 <= link.get("page", -1) < len(doc), f"destinazione a pagina {i}")
    return len(m["lezioni"])


def check_navigation(data):
    """I due indici devono coprire le stesse sezioni, lezioni e dispense."""
    def label(value):
        return isinstance(value, str) and bool(value.strip())

    for module in data["moduli"]:
        n, en = module["numero"], module["inglese"]
        if not module.get("qml"):
            check(label(en.get("introduzione")), f"presentazione inglese M{n}")
        parts = en.get("parti", [])
        check(len(parts) == len(module["parti"]) and all(map(label, parts)),
              f"capitoli web inglesi M{n}")
        lessons = en.get("lezioni", {})
        check(set(lessons) == {item["id"] for item in module["lezioni"]},
              f"lezioni web inglesi M{n}")
        for key, entry in lessons.items():
            check(label(entry.get("titolo")), f"titolo inglese {key}")
            if key not in {"M5.05", "M5.07", "M5.08", "M5.09"} or "verifica" in entry:
                pair = entry.get("verifica")
                check(isinstance(pair, list) and len(pair) == 2 and all(map(label, pair)),
                      f"domanda e soluzione inglesi {key}")

    for task in data["esercizi"]:
        check(label(task.get("en")), f"titolo inglese {task['id']}")
    pairs = {"it": [], "en": []}
    for item in data["guide"]:
        if item.get("formato") == "A4":
            check(label(item.get("en")), f"scheda A4 {item['pdf']}")
            continue
        lang = item.get("lingua")
        check(lang in pairs and label(item.get("titolo")), f"edizione {item['pdf']}")
        pairs[lang].append(item["pdf"])
        for asset, field in (("programmi", "programTitle"), ("notebook", "activity")):
            if item.get(asset):
                check(label(item.get(field)), f"nome inglese {item[asset]}")
    expected = [name.removesuffix(".pdf") + "_en.pdf" for name in pairs["it"]]
    check(sorted(expected) == sorted(pairs["en"]) and len(set(expected)) == len(expected),
          "corrispondenza fra dispense italiane e inglesi")


def check_lab_notebooks(data):
    """Confronta le consegne LAB 03–04 con i quaderni svolti senza eseguire il codice."""
    pages = {"03": ([85] * 3 + [86] * 3, [87, 88, 89, 90, 91, 92]),
             "04": ([25] * 5, [3, 6, 8, 12, 17])}
    labs = [g for g in data["guide"] if g.get("lab") in pages and g.get("notebook")]
    check(sorted(g["lab"] for g in labs) == sorted(pages), "notebook dei LAB 03 e 04")
    for lab in labs:
        number = lab["lab"]
        tasks, notes = pages[number]
        pdf = lab["pdf"].removesuffix(".pdf") + "_en.pdf"
        check(len({lab["notebook"], lab["starterEN"], lab["notebookEN"]}) == 3,
              f"edizioni notebook LAB {number}")
        prompts = []
        for field in ("starterEN", "notebookEN"):
            solved = field == "notebookEN"
            name = lab[field]
            nb = json.loads(local(name).read_text(encoding="utf-8"))
            meta = nb["metadata"]
            check(meta.get("lab") == number and meta.get("solution") is solved and
                  meta.get("edition") == "en" and nb["nbformat"] == 4, name)
            cells = nb["cells"]
            by_id = {c["id"]: c for c in cells}
            check(len(by_id) == len(cells), f"ID duplicati in {name}")
            for cell in cells:
                src = "".join(cell["source"])
                if cell["cell_type"] == "code":
                    compile(src, name, "exec")
                    check(all(out["output_type"] != "error" for out in cell["outputs"]), name)
                    if not solved:
                        check(cell["execution_count"] is None and not cell["outputs"], name)
                else:
                    check(cell["cell_type"] == "markdown" and src.count("$") % 2 == 0, name)

            def source(tag):
                return "".join(by_id[f"lab{number}-{tag}"]["source"])

            current = []
            for i, (start, result) in enumerate(zip(tasks, notes), 1):
                prompt = source(f"task-{i}")
                check(f"{pdf}#page={start})" in prompt, f"esercizio {i} in {name}")
                current.append(prompt)
                if solved:
                    check(f"{pdf}#page={result})" in source(f"notes-{i}"), name)
                    check("assert " in source(f"run-{i}"), name)
                else:
                    check(source(f"work-{i}") and source(f"report-{i}") and
                          f"lab{number}-notes-{i}" not in by_id, name)
            prompts.append(current)
        check(prompts[0] == prompts[1], f"consegne inglesi del LAB {number}")


def check_print_edition(data):
    """Confronta ogni scheda con la pagina corrispondente della raccolta inglese."""
    local("Sorgenti/QK15_A4/QK15_A4_en.tex")
    collections = [g["pdfEN"] for g in data["guide"] if g.get("formato") == "A4"]
    check(len(collections) == 3, "raccolte A4 inglesi")
    tasks = data["esercizi"]

    def read(name, pages):
        path = local(name)
        if not fitz:
            return []
        with fitz.open(path) as doc:
            check(len(doc) == pages, f"numero di pagine {name}")
            check(all(abs(p.rect.width - 595.28) < 1 and abs(p.rect.height - 841.89) < 1
                      for p in doc), f"formato A4 {name}")
            return [p.get_text().strip() for p in doc]

    problems, solutions, discussion = [read(name, n) for name, n in zip(collections, (16, 20, 3))]
    for i, task in enumerate(tasks):
        for field, pages, offset in (("problemPDF", problems, 1), ("solutionPDF", solutions, 2)):
            text = read(task[field], 1)
            if text:
                check(task["id"] in text[0] and text[0] == pages[i + offset],
                      f"scheda A4 {task[field]}")
        if discussion:
            check(task["id"] in discussion[i // 5], f"domande A4 {task['id']}")
    if discussion:
        check(solutions[-3:] == discussion, "appendice delle soluzioni A4")


def check_site_art():
    """Le illustrazioni caricate da corso.js devono funzionare anche offline."""
    local("Sorgenti/Sito/Percorsi.tex")
    for name in ("bloch", "qc", "qi", "qml"):
        svg = ET.parse(local(f"sito/{name}.svg")).getroot()
        check(svg.tag == "{http://www.w3.org/2000/svg}svg" and svg.get("viewBox"),
              f"tavola vettoriale {name}")
        for element in svg.iter():
            ref = element.get("{http://www.w3.org/1999/xlink}href") or element.get("href")
            if ref:
                check(ref.startswith("#"), f"risorsa esterna nella tavola {name}")


def main():
    check(sys.version_info >= (3, 9), "richiesto Python 3.9 o successivo")
    data = load("catalogo.js", "CORSO")
    check_navigation(data)
    check_site_art()
    check_lab_notebooks(data)
    check_print_edition(data)
    subprocess.run([sys.executable, str(local("Slide/QK15/notebook_en.py"))], check=True)
    tests = load("verifiche.js", "VERIFICHE")
    for x in re.findall(r'(?:src|href)="([^"]+)"', local("index.html").read_text(encoding="utf-8")):
        if not x.startswith(("#", "https:", "http:")):
            local(x)
    for x in re.findall(r"url\(([^)]+)\)", local("sito/stile.css").read_text(encoding="utf-8")):
        local("sito/" + x.strip("'\""))
    for name in ("README.md", "latexmkrc", "comune/grafici.tex", "comune/marchio.pdf"):
        local("Sorgenti/" + name)
    for ref, r in data["letture"].items():
        a, b = r["stampa"]
        check(r["libro"] in data["libri"] and 0 < a <= b, ref)
    ids = set()
    for n, m in enumerate(data["moduli"], 1):
        check(m["numero"] == n, "ordine dei moduli")
        check_module(m, ids, data["letture"], tests)
        check_english(m)
    check(set(tests).issubset(ids), "verifiche senza argomento")
    for q in data["esercizi"]:
        local(q["testo"])
        local(q["soluzione"])
    for q in data["guide"]:
        local(q["pdf"])
        if q.get("tex"):
            local(q["tex"])
        if q.get("programmi"):
            local(q["programmi"])
        if q.get("notebook"):
            local(q["notebook"])
    dispense = {"Lab_01": 98, "Lab_02": 34, "Lab_03": 94, "Lab_04": 26, "Guida_Qiskit": 154,
                "Guida_QSharp": 144, "QK15_Problemi": 48, "QK15_Soluzioni": 69, "Avanzati_00": 30,
                "Avanzati_01": 34, "Avanzati_02": 34, "Avanzati_03": 36,
                "Avanzati_04": 21, "Avanzati_05": 24, "Avanzati_06": 22, "Avanzati_07": 29,
                "Avanzati_08": 23, "Avanzati_09": 31, "Avanzati_10": 31, "Avanzati_11": 34}
    prefissi_avanzati = tuple(f"av{i:02d}-" for i in range(12))
    for modulo, pagine in dispense.items():
        sorgenti = []
        for suffisso in ("", "_en"):
            nome = modulo + suffisso
            tex = local(f"Sorgenti/{nome}.tex").read_text(encoding="utf-8")
            labels = re.findall(r"\\begin\{frame\}\[(?:fragile,)?label=([^\]]+)\]", tex)
            check(len(set(labels)) == len(labels) == pagine, f"{nome}: identificativi")
            blocchi = re.findall(r"\\begin\{lstlisting\}.*?\\end\{lstlisting\}", tex, re.S)
            if modulo == "Guida_Qiskit":
                blocchi = re.findall(r"^\\Q(?:Code|Out)Line\{.*\}$", tex, re.M)
                check(len(blocchi) == 784, f"{nome}: righe degli estratti e dei terminali")
            if modulo == "Guida_QSharp":
                blocchi = re.findall(r"\\Q(?:Code|Out)Line\{[^}]+\}\{(.*)\}\};$", tex, re.M)
                check(len(blocchi) == 760, f"{nome}: righe di codice e dei terminali")
            figure = re.findall(r"\\LabFig(?:Large)?\{([^}]+)\}", tex)
            if modulo == "Guida_QSharp":
                figure = re.findall(r"\\(?:LabFigLarge\{|Grafico\{qsharp:)(f\d+)\}", tex)
                check(figure == [f"f{i:03}" for i in range(1, 143)], f"{nome}: grafici")
            sorgenti.append((labels, blocchi, figure))
            cartella = "QK15" if modulo.startswith("QK15_") else modulo
            if cartella == "QK15":
                p = modulo == "QK15_Problemi"
                prefisso = "qk15-p-" if p else "qk15-s-"
                for esercizio in data["esercizi"]:
                    pagina = esercizio["paginaProblema" if p else "paginaSoluzione"]
                    check(1 <= pagina <= pagine and labels[pagina-1] == prefisso + esercizio["id"] + "-start",
                          f"{nome}: pagina {pagina}")
            pdf = local(f"Slide/{cartella}/{nome}.pdf")
            if fitz:
                with fitz.open(pdf) as doc:
                    check(len(doc) == pagine, f"{nome}: {pagine} pagine")
                    check([v[2] for v in doc.get_toc()] == list(range(1, pagine + 1)), f"{nome}: segnalibri")
                    for i, pagina in enumerate(doc, 1):
                        for link in pagina.get_links():
                            if link["kind"] in (1, 4):
                                dest = link.get("page", -1)
                                check(0 <= dest < pagine, f"{nome}: destinazione pagina {i}")
                                if link.get("nameddest", "").startswith(("lab", "qiskit-", "qsharp-", "qk15-", *prefissi_avanzati)):
                                    check(link["nameddest"] == labels[dest], f"{nome}: rinvio pagina {i}")
        check(sorgenti[0] == sorgenti[1], f"{modulo}: identificativi, listati e figure IT/EN")
    print(f'{len(data["moduli"])} moduli, {len(ids)} argomenti, {len(tests)} verifiche, '
          f'{len(data["esercizi"])} esercizi, {len(data["letture"])} riferimenti.')
    print("PDF verificati." if fitz else "Per controllare anche il contenuto dei PDF installare PyMuPDF.")


if __name__ == "__main__":
    main()
