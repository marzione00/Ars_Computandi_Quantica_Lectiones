# E22_bell_x.py
# Dalla cartella Guida_Qiskit: python esempi/E22_bell_x.py

"""Misura dello stato Phi+ nella base X su entrambi i qubit.

Le H finali cambiano la base di lettura. Il valore classico 0
identifica l'esito + e il valore 1 identifica l'esito -.
"""
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

qc = QuantumCircuit(2, 2)
qc.h(0)
qc.cx(0, 1)
# Una H prima della misura Z realizza la lettura nella base X.
qc.h(0)
qc.h(1)
qc.measure([0, 1], [0, 1])

sim = AerSimulator(max_parallel_threads=1)
compiled = transpile(qc, sim, seed_transpiler=23)
counts = sim.run(compiled, shots=64, seed_simulator=23)
counts = counts.result().get_counts()
print("Base X, 64 esecuzioni:", dict(sorted(counts.items())))
print("0 identifica +; 1 identifica -")
assert set(counts) <= {"00", "11"}
assert sum(counts.values()) == 64
