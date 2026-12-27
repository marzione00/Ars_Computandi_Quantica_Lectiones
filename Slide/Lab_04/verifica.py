"""LAB 04. Controllo dei sorgenti e delle cinque attività indipendenti."""
from pathlib import Path
import contextlib
import hashlib
import io
import json
import re
import sys

import numpy as np

HERE = Path(__file__).resolve().parent
NOTEBOOK = HERE / "lab01_21_primitive_algoritmi_espliciti.ipynb"
QA14 = "14605807f6806d63a7ceac390081960e751f000bed96257ff1dc8543a85423bb"
CELLS = "718395604003c6a05a702bb802b34e091e47f3cfae7b4a1f038d96d4d55b1fc0"


def check_hash(items, expected):
    digest = hashlib.sha256("\n".join(items).encode()).hexdigest()
    if digest != expected:
        sys.exit(f"Codice diverso dalla versione verificata ({digest}). Esecuzione annullata.")


def listings(suffix):
    src = HERE.parents[1] / "Sorgenti" / f"Lab_04{suffix}.tex"
    tex = src.read_text(encoding="utf-8")
    labels = re.findall(r"\\begin\{frame\}\[(?:fragile,)?label=([^\]]+)\]", tex)
    assert labels == [f"lab04-p{n:03}" for n in range(1, 27)]
    pieces = re.findall(r"% QA14-BLOCK (\d+)\n\\begin\{lstlisting\}.*?\n(.*?)\n\\end\{lstlisting\}", tex, re.S)
    assert [int(n) for n, _ in pieces] == [0, 1, 2, 1, 3]
    blocks = ["\n".join(t for n, t in pieces if int(n) == k) for k in range(4)]
    check_hash(blocks, QA14)
    return blocks


def run_blocks(blocks):
    # Il quarto listato usa le porte X e Z del capitolo 1.
    ns = dict(X=np.array([[0, 1], [1, 0]], dtype=complex), Z=np.diag([1, -1]))
    for i, block in enumerate(blocks):
        exec(compile(block, f"QA14-{i}", "exec"), ns)
    assert np.allclose(ns["prob_first"], [0, 1])
    U = ns["oracle_deutsch"]
    expected = [[0, 1, 2, 3], [0, 1, 3, 2], [1, 0, 2, 3], [1, 0, 3, 2]]
    for i, indices in enumerate(expected):
        assert np.allclose(U(i // 2, i % 2), np.eye(4)[:, indices])
    print("26 pagine per edizione, quattro listati QA14 e quattro permutazioni verificati.")


def run_notebook(blocks):
    cells = json.loads(NOTEBOOK.read_text(encoding="utf-8"))["cells"]
    code = ["".join(cell["source"]) for cell in cells if cell["cell_type"] == "code"]
    assert len(code) == 5
    check_hash(code, CELLS)
    assert all(any(block in cell for cell in code) for block in blocks)
    for i, cell in enumerate(code, 1):
        ns = {}
        with contextlib.redirect_stdout(io.StringIO()):
            exec(compile(cell, f"notebook-{i}", "exec"), ns)
        print(f"Attività {i} eseguita in ambiente indipendente.")
    # Controllo supplementare su sei stati degli assi di Bloch e 32 stati complessi.
    rng = np.random.default_rng(2026)
    states = [[1, 0], [0, 1], [1, 1], [1, -1], [1, 1j], [1, -1j]]
    states.extend(rng.normal(size=(32, 2)) + 1j * rng.normal(size=(32, 2)))
    I, X, Z, H, CX = [ns[k] for k in ("I", "X", "Z", "H", "CX")]
    transform = np.kron(H, np.eye(4)) @ np.kron(CX, I)
    for v in states:
        psi = np.asarray(v) / np.linalg.norm(v)
        rows = (transform @ np.kron(psi, ns["pair"])).reshape(4, 2)
        for row, corr in zip(rows, (I, X, Z, Z @ X)):
            weight = np.vdot(row, row).real
            assert np.isclose(weight, 0.25)
            assert np.allclose(corr @ row / np.sqrt(weight), psi)
        assert np.allclose(2 * X @ Z @ rows[3], -psi)
    print(f"Teletrasporto: {len(states)} stati, {4*len(states)} correzioni verificate.")


if __name__ == "__main__":
    if not __debug__:
        sys.exit("Eseguire senza -O per abilitare i controlli.")
    print("Python", sys.version.split()[0], "NumPy", np.__version__)
    blocks = listings("")
    assert blocks == listings("_en")
    run_blocks(blocks)
    run_notebook(blocks)
