"""Controlli sul catalogo, sui PDF e sul modulo Beamer. Nessun accesso di rete."""
from pathlib import Path
import json
import re
import sys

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
        if n == 1:
            check(key in tests and len(tests[key]) == 2 and all(tests[key]), f"verifica di {key}")
    check(page == m["pagine"] + 1, m["titolo"])
    path = local(m["pdf"])
    if "titoli" in m:
        check(len(m["titoli"]) == m["pagine"], f"indice delle pagine M{n}")
    for c in m.get("parti", []):
        check(c["inizio"] in [l["da"] for l in m["lezioni"]], c["titolo"])
    if n == 1:
        src = path.with_suffix(".tex").read_text(encoding="utf-8")
        check(src.count(r"\begin{frame}") == m["pagine"], "numero di frame")
        check(not re.search(r"\\(?:pause|only|uncover|onslide|visible|alt)\b", src), "overlay")
        check(not re.search(r"quantum\s*lab|\\qrcode", src, re.I), "rimando nelle slide")
    if fitz:
        with fitz.open(path) as doc:
            check(len(doc) == m["pagine"], f"pagine PDF di M{n}")
            if n == 1:
                check(not doc.get_ocgs(), "livelli opzionali nel PDF")
                check([x[2] for x in doc.get_toc()] == list(range(1, len(doc)+1)), "segnalibri PDF")
                check([x[1] for x in doc.get_toc()] == m["titoli"], "titoli da aggiornare nel sito")
                for i, p in enumerate(doc, 1):
                    text = p.get_text()
                    links = p.get_links()
                    check("ARS COMPUTANDI QUANTICA" in text, f"testata a pagina {i}")
                    check(not re.search(r"quantum\s*lab|laboratorio|qrcode", text + str(links), re.I),
                          f"rimando a pagina {i}")
                    for link in links:
                        if link["kind"] in (1, 4):
                            check(0 <= link.get("page", -1) < len(doc), f"destinazione a pagina {i}")
    return len(m["lezioni"])


def main():
    check(sys.version_info >= (3, 9), "richiesto Python 3.9 o successivo")
    data = load("catalogo.js", "CORSO")
    tests = load("verifiche.js", "VERIFICHE")
    for x in re.findall(r'(?:src|href)="([^"]+)"', local("index.html").read_text(encoding="utf-8")):
        if not x.startswith(("#", "https:", "http:")):
            local(x)
    for x in re.findall(r"url\(([^)]+)\)", local("sito/stile.css").read_text(encoding="utf-8")):
        local("sito/" + x.strip("'\""))
    for ref, r in data["letture"].items():
        a, b = r["stampa"]
        check(r["libro"] in data["libri"] and 0 < a <= b, ref)
    ids = set()
    for n, m in enumerate(data["moduli"], 1):
        check(m["numero"] == n, "ordine dei moduli")
        check_module(m, ids, data["letture"], tests)
    check(set(tests).issubset(ids), "verifiche senza argomento")
    for q in data["esercizi"]:
        local(q["testo"])
        local(q["soluzione"])
    for q in data["guide"]:
        local(q["pdf"])
    print(f'{len(data["moduli"])} moduli, {len(ids)} argomenti, {len(tests)} verifiche, '
          f'{len(data["esercizi"])} esercizi, {len(data["letture"])} riferimenti.')
    print("PDF verificati." if fitz else "Per controllare anche il contenuto dei PDF installare PyMuPDF.")


if __name__ == "__main__":
    main()
