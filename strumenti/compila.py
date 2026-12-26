"""Compila il Modulo 01 con XeLaTeX e sostituisce il PDF a verifiche concluse."""
from pathlib import Path
import os
import re
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
SLIDE = ROOT / "Slide"
NOME = "Modulo_01"


def main():
    if not shutil.which("xelatex"):
        raise SystemExit("Installare XeLaTeX con Beamer, TikZ, adjustbox e unicode-math.")
    target = SLIDE / NOME
    with tempfile.TemporaryDirectory(prefix=".compila-", dir=SLIDE) as tmp:
        base = Path(tmp)
        stage = base / NOME
        stage.mkdir()
        shutil.copy2(SLIDE / "grafici.tex", base)
        for f in [NOME + ".tex", "marchio.pdf"]:
            shutil.copy2(target / f, stage)
        shutil.copytree(target / "fonts", stage / "fonts")
        cmd = ["xelatex", "-no-shell-escape", "-interaction=nonstopmode",
               "-halt-on-error", "-file-line-error", "-recorder", NOME + ".tex"]
        for n in range(1, 4):
            print(f"Passaggio {n}/3", flush=True)
            result = subprocess.run(cmd, cwd=stage, stdout=subprocess.PIPE,
                                    stderr=subprocess.STDOUT, text=True, errors="replace")
            if result.returncode:
                raise SystemExit(result.stdout[-3500:])
        log = (stage / (NOME + ".log")).read_text(errors="replace")
        issues = [line for line in log.splitlines() if re.search(
            r"Overfull|Missing character|undefined references?|multiply defined|"
            r"duplicate destination|Label\(s\) may have changed|Rerun to get|^!", line, re.I)]
        if issues:
            raise SystemExit("\n".join(issues[:20]))
        tex = (stage / (NOME + ".tex")).read_text(encoding="utf-8")
        count = tex.count(r"\begin{frame}")
        pages = re.search(r"Output written on .*? \((\d+) pages?", log)
        if not pages or int(pages[1]) != count:
            raise SystemExit(f"Verificare il numero di pagine atteso ({count}).")
        os.replace(stage / (NOME + ".pdf"), target / (NOME + ".pdf"))
        print(f"{NOME}.pdf pronto, {count} pagine.")


if __name__ == "__main__":
    main()
