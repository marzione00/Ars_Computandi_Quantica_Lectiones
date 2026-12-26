"""Compila un modulo con XeLaTeX e sostituisce il PDF a verifiche concluse."""
import argparse
from pathlib import Path
import os
import re
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
SLIDE = ROOT / "Slide"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--modulo", type=int, choices=(1, 2, 3, 4, 5, 6, 7, 8), default=1,
                        help="Numero del modulo da compilare (predefinito 1)")
    args = parser.parse_args()
    nome = f"Modulo_{args.modulo:02d}"
    if not shutil.which("xelatex"):
        raise SystemExit("Installare XeLaTeX con Beamer, TikZ, adjustbox e unicode-math.")
    target = SLIDE / nome
    tex = (target / (nome + ".tex")).read_text(encoding="utf-8")
    archivio = (SLIDE / "grafici.tex").read_text(encoding="utf-8")
    for chiave in set(re.findall(r"\\Grafico\{([^}]+)\}", tex)):
        if archivio.count("grafico@" + chiave + r"\endcsname") != 1:
            raise SystemExit(f"Grafico assente o duplicato in grafici.tex — {chiave}")
    with tempfile.TemporaryDirectory(prefix=".compila-", dir=SLIDE) as tmp:
        base = Path(tmp)
        stage = base / nome
        stage.mkdir()
        shutil.copy2(SLIDE / "grafici.tex", base)
        for f in [nome + ".tex", "marchio.pdf"]:
            shutil.copy2(target / f, stage)
        shutil.copytree(target / "fonts", stage / "fonts")
        cmd = ["xelatex", "-no-shell-escape", "-interaction=nonstopmode",
               "-halt-on-error", "-file-line-error", "-recorder", nome + ".tex"]
        for n in range(1, 4):
            print(f"Passaggio {n}/3", flush=True)
            result = subprocess.run(cmd, cwd=stage, stdout=subprocess.PIPE,
                                    stderr=subprocess.STDOUT, text=True, errors="replace")
            if result.returncode:
                raise SystemExit(result.stdout[-3500:])
        log = (stage / (nome + ".log")).read_text(errors="replace")
        issues = [line for line in log.splitlines() if re.search(
            r"Overfull|Missing character|undefined references?|multiply defined|"
            r"duplicate destination|Label\(s\) may have changed|Rerun to get|^!", line, re.I)]
        if issues:
            raise SystemExit("\n".join(issues[:20]))
        count = tex.count(r"\begin{frame}")
        pages = re.search(r"Output written on .*? \((\d+) pages?", log)
        if not pages or int(pages[1]) != count:
            raise SystemExit(f"Verificare il numero di pagine atteso ({count}).")
        os.replace(stage / (nome + ".pdf"), target / (nome + ".pdf"))
        print(f"{nome}.pdf pronto, {count} pagine.")


if __name__ == "__main__":
    main()
