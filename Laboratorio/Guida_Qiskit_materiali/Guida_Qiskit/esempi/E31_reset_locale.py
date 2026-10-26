# E31_reset_locale.py
# Dalla cartella Guida_Qiskit: python esempi/E31_reset_locale.py

"""Azzerare q0 non prepara nuovamente l'intero registro.

Il circuito prepara una coppia di Bell e poi reimposta soltanto q0.
Le stringhe seguono l'ordine c1 c0, con q0 misurato in c0 e q1 in c1.
Il qubit q1 mantiene una distribuzione equiprobabile, mentre q0 vale 0.
"""
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

qc = QuantumCircuit(2, 2)
qc.h(0)
qc.cx(0, 1)
# Il reset riguarda q0; q1 resta parte dello stato congiunto.
qc.reset(0)
qc.measure([0, 1], [0, 1])

sim = AerSimulator(max_parallel_threads=1)
circuito = transpile(qc, sim, seed_transpiler=23)
counts = sim.run(circuito, shots=64,
                 seed_simulator=23).result().get_counts()
print("Stringhe: c1 c0 (misure di q1 e q0)")
print(dict(sorted(counts.items())))
assert sum(counts.values()) == 64
assert set(counts) <= {"00", "10"}
print("Verifica: q0 = 0; q1 può dare 0 oppure 1")
