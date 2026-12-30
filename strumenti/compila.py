"""Compila i moduli dalla cartella Sorgenti e sostituisce i PDF pubblicati a verifiche concluse."""
import argparse
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
SORGENTI = ROOT / "Sorgenti"
SLIDE = ROOT / "Slide"
# Il Modulo 01, con l’archivio dei disegni, supera la memoria predefinita di TeX Live.
AMBIENTE = {**os.environ, "extra_mem_top": "12000000"}


def compila(numero, lingua="it", lab=False, guida=None, qk15=None, avanzato=None):
    if avanzato is not None:
        modulo = f"Avanzati_{avanzato:02d}"
    elif qk15:
        modulo = "QK15_" + qk15.capitalize()
    elif guida:
        modulo = {"qiskit": "Guida_Qiskit", "qsharp": "Guida_QSharp"}[guida]
    else:
        modulo = f"Lab_{numero:02d}" if lab else f"Modulo_{numero:02d}"
    nome = modulo if lingua == "it" else f"{modulo}_{lingua}"
    tex = (SORGENTI / (nome + ".tex")).read_text(encoding="utf-8")
    archivio = (SORGENTI / "comune" / "grafici.tex").read_text(encoding="utf-8")
    chiavi = {k for k in re.findall(r"\\Grafico\{([^}]+)\}", tex) if '#' not in k}
    if lab or guida or qk15 or avanzato is not None:
        prefisso = f"av{avanzato:02d}" if avanzato is not None else (
            "qk15" if qk15 else (guida or f"lab{numero:02d}"))
        chiavi.update(prefisso+":"+k for k in re.findall(r"\\LabFig(?:Large)?\{([^}]+)\}",tex) if '#' not in k)
    for chiave in chiavi:
        if archivio.count("grafico@" + chiave + r"\endcsname") != 1:
            raise SystemExit(f"Grafico assente o duplicato in grafici.tex — {chiave}")
    target = SLIDE / ("QK15" if qk15 else modulo) / (nome + ".pdf")
    with tempfile.TemporaryDirectory(prefix="compila-") as tmp:
        stage = Path(tmp)
        shutil.copy2(SORGENTI / (nome + ".tex"), stage)
        shutil.copytree(SORGENTI / "comune", stage / "comune")
        cmd = ["xelatex", "-no-shell-escape", "-interaction=nonstopmode",
               "-halt-on-error", "-file-line-error", "-recorder", nome + ".tex"]
        for n in range(1, 4):
            print(f"{nome}, passaggio {n}/3", flush=True)
            result = subprocess.run(cmd, cwd=stage, env=AMBIENTE, stdout=subprocess.PIPE,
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
        target.parent.mkdir(exist_ok=True, parents=True)
        shutil.copyfile(stage / (nome + ".pdf"), target)
        print(f"{target.relative_to(ROOT)} pronto, {count} pagine.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    scelta = parser.add_mutually_exclusive_group()
    scelta.add_argument("--modulo", type=int, choices=range(1, 25), default=1,
                        help="Numero del modulo da compilare (predefinito 1)")
    scelta.add_argument("--lab", type=int, choices=(1, 2, 3, 4), help="Compila il laboratorio 01, 02, 03 o 04")
    scelta.add_argument("--guida", choices=("qiskit", "qsharp"), help="Compila la guida a Qiskit o a Q#")
    scelta.add_argument("--avanzato", type=int, choices=range(12), help="Compila un quaderno avanzato da 00 a 11")
    scelta.add_argument("--qk15", choices=("problemi", "soluzioni", "tutto"), help="Compila le tracce QK15, il soluzionario o entrambi")
    scelta.add_argument("--tutti", action="store_true", help="Compila i ventiquattro moduli")
    parser.add_argument("--lingua", choices=("it", "en", "tutte"), default="it",
                        help="Edizione da compilare: italiana (predefinita), inglese o entrambe")
    args = parser.parse_args()
    if not shutil.which("xelatex"):
        raise SystemExit("Installare XeLaTeX con Beamer, TikZ, adjustbox e unicode-math.")
    lingue = ("it", "en") if args.lingua == "tutte" else (args.lingua,)
    if args.avanzato is not None:
        for lingua in lingue:
            compila(None, lingua, avanzato=args.avanzato)
        return
    if args.qk15:
        for volume in (("problemi", "soluzioni") if args.qk15 == "tutto" else (args.qk15,)):
            for lingua in lingue:
                compila(None, lingua, qk15=volume)
        return
    if args.guida:
        for lingua in lingue:
            compila(None, lingua, guida=args.guida)
        return
    if args.lab:
        for lingua in lingue:
            compila(args.lab, lingua, lab=True)
        return
    for numero in range(1, 25) if args.tutti else (args.modulo,):
        for lingua in lingue:
            compila(numero, lingua)


if __name__ == "__main__":
    main()
