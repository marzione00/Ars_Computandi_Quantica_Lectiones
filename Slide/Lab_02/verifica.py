"""Verify the bilingual LAB 02 listings against QA14 and run the local simulators.

Run from the repository root with Python 3.12 and the packages in requirements.txt.
No credentials, hardware connection, or external Q# project are required.
"""
from pathlib import Path
from importlib.metadata import version
import hashlib
import re
import sys
import os

os.environ.setdefault("OMP_NUM_THREADS", "2")
os.environ.setdefault("QISKIT_PARALLEL", "FALSE")
import numpy as np
from qdk import qsharp
from qiskit import QuantumCircuit
from qiskit.quantum_info import Operator, Statevector

if not __debug__:
    sys.exit("Run with assertions enabled (without -O).")
root = Path(__file__).resolve().parents[2]
src = [(root / "Sorgenti" / f"Lab_02{s}.tex").read_text(encoding="utf-8")
       for s in ("", "_en")]
labels = [re.findall(r"\\begin\{frame\}\[(?:fragile,)?label=([^\]]+)\]", s) for s in src]
assert labels[0] == labels[1] == [f"lab02-p{k:03}" for k in range(1, 35)]
all_blocks = [re.findall(r"\\begin\{lstlisting\}.*?\\end\{lstlisting\}", s, re.S) for s in src]
assert all_blocks[0] == all_blocks[1] and len(all_blocks[0]) == 19
# Only run the exact code that was reviewed in the archived QA14 source.
expected = "522f9326a10f1ac5c88e6d357ab478615d4d9e6fc3798c8510039b04f010f12c"
if hashlib.sha256("\n".join(all_blocks[0]).encode()).hexdigest() != expected:
    sys.exit("Listings differ from QA14. Stopping before execution.")
blocks = ["\n".join(b.splitlines()[1:-1]) for b in all_blocks[0]]
assert sum(bool(s.strip()) for b in blocks for s in b.splitlines()) == 100
print(sys.version.split()[0], *(f"{p} {version(p)}" for p in ["numpy", "qiskit", "qiskit-aer", "qdk"]))
print("34 slides per language, 19 unchanged QA14 blocks and 100 nonblank lines.")
ns = {"np": np, "programma_qsharp": blocks[10]}

def run_block(i):
    exec(compile(blocks[i], f"<QA14 block {i}>", "exec"), ns)

run_block(0)
assert np.allclose(Statevector(ns["qc"]).data, [0, 1])
run_block(2)
assert ns["esito"].get_counts() == {"1": 4096}
run_block(4)
run_block(6)
assert np.allclose(ns["M"], [[0, 1], [1, 0]])
run_block(8)
states = [QuantumCircuit(1) for _ in range(4)]
states[1].h(0)
states[2].ry(np.pi / 3, 0)
states[3].h(0)
states[3].s(0)
vectors = np.array([ns["bloch"](c) for c in states])
assert np.allclose(vectors, [[0,0,1],[1,0,0],[np.sqrt(3)/2,0,.5],[0,1,0]])
assert np.allclose(np.linalg.norm(vectors, axis=1), 1)
print("Bloch vectors:", vectors.round(4))
aer_table = np.array([[float(v) for v in row.split()] for row in blocks[5].splitlines()[1:]])
angles = np.linspace(0, np.pi, 6)
measured = np.array([ns["interferometro"](v) for v in angles])
assert np.allclose(np.round(angles, 3), aer_table[:, 0])
assert np.allclose(np.round(np.cos(angles / 2)**2, 4), aer_table[:, 2])
print("Aer frequencies reproduce the table to four decimal places:",
      np.allclose(np.round(measured, 4), aer_table[:, 1]))
for phi, freq in zip(angles, measured):
    circ = QuantumCircuit(1)
    circ.h(0); circ.rz(phi, 0); circ.h(0)
    assert np.allclose(Statevector(circ).data, [np.cos(phi/2), -1j*np.sin(phi/2)])
    p = np.cos(phi / 2)**2
    assert abs(p - freq) <= 6*np.sqrt(p*(1-p)/4096) + 1e-12
assert np.isclose(np.sqrt(.25/4096), 1/128)
# The original Python call uses one angle. The following loop checks the whole scan.
run_block(11)
assert len(ns["esiti"]) == 2000
q_table = np.array([[float(v) for v in row.split()] for row in blocks[12].splitlines()[1:]])
assert np.all(q_table[:,1] + q_table[:,2] == 2000)
for angle, row in zip(np.linspace(0, np.pi, 5), q_table):
    p = np.cos(angle/2)**2
    assert np.isclose(round(float(angle), 3), row[0])
    assert np.isclose(round(float(p), 4), row[3])
    out = qsharp.run(f"Interferometro({float(angle)})", shots=2000)
    zeros = sum(str(x) == "Zero" for x in out)
    assert len(out) == 2000 and zeros + sum(str(x)=="One" for x in out) == 2000
    print(f"Q# phi={angle:.3f} Zero={zeros}, One={2000-zeros}, theory={p:.4f}")
    for n0 in (zeros, row[1]):
        assert abs(n0/2000-p) <= 6*np.sqrt(p*(1-p)/2000) + 1e-12
qsharp.eval(blocks[13])
qsharp.eval("MostraStato()")
qsharp.eval("Std.Diagnostics.DumpMachine()")
qsharp.eval(blocks[15])
assert all(str(v) == "Zero" for v in qsharp.run("VerificaInverso()", shots=500))
print("Adjoint: 500/500 Zero")
qsharp.eval("""
operation ProvaControllo(attivo : Bool) : Result {
    use c = Qubit();
    use q = Qubit();
    if attivo { X(c); }
    Controlled Preparazione([c], q);
    if attivo { Adjoint Preparazione(q); }
    Reset(c);
    return MResetZ(q);
}
""")
for arg in ("true", "false"):
    assert all(str(v) == "Zero" for v in qsharp.run(f"ProvaControllo({arg})", shots=500))
print("Controlled: both control values checked")
qsharp.eval(blocks[17])
try:
    qsharp.eval("QubitNonRestituito()")
except Exception as error:
    if "ReleasedQubitNotZero" not in str(error) and "released while not in" not in str(error):
        raise
    print("Expected failure: ReleasedQubitNotZero")
else:
    raise AssertionError("The invalid release did not raise the expected exception.")
qsharp.eval(blocks[17].replace('QubitNonRestituito', 'QubitRestituito').replace('// manca Reset(q)', 'Reset(q);'))
qsharp.eval("QubitRestituito()")
print("Corrected release passed.")

