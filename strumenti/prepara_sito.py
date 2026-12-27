"""Raccoglie in una cartella i file che la pagina di studio pubblica su GitHub Pages.

Sorgenti TeX e notebook restano su GitHub, dove la pagina rimanda quando è consultata online.
"""
from pathlib import Path
import json
import shutil
import sys

ROOT = Path(__file__).resolve().parents[1]
CARTELLE = ("Slide/", "Laboratorio/", "Sorgenti/")


def percorsi(valore):
    """Percorsi di file contenuti nel catalogo, a qualunque livello."""
    if isinstance(valore, dict):
        valore = list(valore.values())
    if isinstance(valore, list):
        return {p for v in valore for p in percorsi(v)}
    if isinstance(valore, str) and valore.startswith(CARTELLE):
        return {valore.partition("#")[0]}
    return set()


def main():
    destinazione = ROOT / (sys.argv[1] if len(sys.argv) > 1 else "_sito")
    if destinazione.exists():
        raise SystemExit(f"Rimuovere prima {destinazione.name}.")
    testo = (ROOT / "sito" / "catalogo.js").read_text(encoding="utf-8")
    catalogo = json.loads(testo.split("window.CORSO = ", 1)[1].strip().removesuffix(";"))
    file = {p for p in percorsi(catalogo) if p.endswith((".pdf", ".zip"))}
    file |= {"index.html", "LICENSE", "Sorgenti/comune/marchio.pdf"}
    file |= {f"sito/{p.name}" for p in (ROOT / "sito").iterdir() if p.is_file() and p.suffix != ".md"}
    peso = 0
    for nome in sorted(file):
        arrivo = destinazione / nome
        arrivo.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(ROOT / nome, arrivo)
        peso += arrivo.stat().st_size
    print(f"{len(file)} file, {peso / 1e6:.0f} MB in {destinazione.name}.")


if __name__ == "__main__":
    main()
