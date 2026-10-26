# E18_ordine_bit.py
# Dalla cartella Guida_Qiskit: python esempi/E18_ordine_bit.py

"""La lista segue q0, q1, q2; la stringa segue c2, c1, c0.

Il programma prepara uno stato deterministico, così un eventuale
scambio di convenzioni non può confondersi con la casualità.
"""
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

# La posizione nella lista coincide con l'indice del qubit.
bits = [1, 1, 0]
qc = QuantumCircuit(3, 3)
for i, bit in enumerate(bits):
    if bit == 1:
        qc.x(i)
# Il risultato di qi viene scritto in ci, senza permutazioni.
qc.measure([0, 1, 2], [0, 1, 2])

sim = AerSimulator(max_parallel_threads=1)
compiled = transpile(qc, sim, seed_transpiler=23)
counts = sim.run(compiled, shots=64, seed_simulator=23)
counts = counts.result().get_counts()
print("Lista [q0, q1, q2]:", bits)
print("Conteggi c2c1c0:", dict(sorted(counts.items())))
assert counts == {"011": 64}
