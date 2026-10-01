"""Compila il volume completo o le otto edizioni di capitolo.

Esempi:
  python compila.py --chapters 1
  python compila.py --full
  python compila.py --chapters 1 2 3 --passes 2
"""
from pathlib import Path
import argparse, os, shutil, subprocess

ROOT = Path(__file__).resolve().parent
BUILD = ROOT / "compilazione"
BUILD.mkdir(exist_ok=True)


def environment():
    env = os.environ.copy()
    vendor = ROOT / "vendor"

    def prepend(variable, directories):
        env[variable] = os.pathsep.join(str(p) + "//" for p in directories) + os.pathsep + env.get(variable, "")

    prepend("TEXINPUTS", [ROOT, vendor / "classicthesis", vendor / "italian", vendor / "eulervm/tex", vendor / "iwona/tex"])
    for variable, folder in [("TFMFONTS", "tfm"), ("VFFONTS", "vf"), ("T1FONTS", "type1"), ("ENCFONTS", "enc"), ("TEXFONTMAPS", "map")]:
        prepend(variable, [vendor / "eulervm/fonts" / folder, vendor / "iwona/fonts" / folder])
    return env


def compile_tex(name, passes=3):
    texfile = ROOT / f"{name}.tex"
    for _ in range(passes):
        run = subprocess.run(
            ["pdflatex", "-interaction=nonstopmode", "-halt-on-error", "-file-line-error", f"-output-directory={BUILD}", str(texfile)],
            cwd=ROOT, env=environment(), stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True
        )
        (BUILD / f"{name}.stdout").write_text(run.stdout)
        if run.returncode:
            raise RuntimeError(f"{name} failed:\n{run.stdout[-7000:]}")
    return BUILD / f"{name}.pdf"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--chapters", type=int, nargs="+", choices=range(1, 9))
    parser.add_argument("--full", action="store_true")
    parser.add_argument("--progressive", action="store_true", help="Compila il volume completo progressivo dei capitoli 1--8")
    parser.add_argument("--output-dir", type=Path, default=ROOT / "pdf")
    parser.add_argument("--passes", type=int, default=3, choices=[1, 2, 3])
    args = parser.parse_args()

    if not shutil.which("pdflatex"):
        raise SystemExit("Installare pdfLaTeX (TeX Live completo o MiKTeX).")

    args.output_dir.mkdir(parents=True, exist_ok=True)
    if args.full:
        names = ["MQ_corso"]
    elif args.progressive:
        names = ["MQ_capitoli_1_2_3_4_5_6_7_8"]
    elif args.chapters:
        names = [f"MQ_capitolo_{c}" for c in args.chapters]
    else:
        names = ["MQ_corso", "MQ_capitolo_1"]

    for name in names:
        pdf = compile_tex(name, args.passes)
        shutil.copy2(pdf, args.output_dir / f"{name}.pdf")
        print(f"Creato {args.output_dir / (name + '.pdf')}")


if __name__ == "__main__":
    main()
