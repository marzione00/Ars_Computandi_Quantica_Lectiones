# E21_bell_z.py
# Dalla cartella Guida_Qiskit: python esempi/E21_bell_z.py

"""Preparazione di Phi+ e misura di entrambi i qubit nella base Z.

I conteggi sono un campione del simulatore ideale. La proprietà
certa riguarda l'uguaglianza dei due bit, non il loro valore.
"""
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

qc = QuantumCircuit(2, 2)
qc.h(0)
# La CNOT crea una correlazione coerente fra i due qubit.
qc.cx(0, 1)
qc.measure([0, 1], [0, 1])

sim = AerSimulator(max_parallel_threads=1)
compiled = transpile(qc, sim, seed_transpiler=23)
counts = sim.run(compiled, shots=64, seed_simulator=23)
counts = counts.result().get_counts()
uguali = sum(n for s, n in counts.items() if s[0] == s[1])
print("Base Z, 64 esecuzioni:", dict(sorted(counts.items())))
print(f"Bit uguali: {uguali}/64")
assert set(counts) <= {"00", "11"}
assert uguali == 64
