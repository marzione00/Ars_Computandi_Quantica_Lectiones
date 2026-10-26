# E14_fase_relativa.py
# Dalla cartella Guida_Qiskit: python esempi/E14_fase_relativa.py

"""Una fase relativa cambia l’uscita

Dopo la prima H lo stato è più. Z lo trasforma nello stato meno, che ha le stesse
probabilità nella base computazionale ma un diverso segno relativo. La H finale
trasforma meno in uno. La fase globale, comune a tutte le ampiezze, non avrebbe
questo effetto.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

# Z cambia la fase relativa; la seconda H la rende leggibile.
qc = QuantumCircuit(1, 1)
qc.h(0)
qc.z(0)
qc.h(0)
qc.measure(0, 0)

# Esecuzione: il simulatore riceve il circuito compilato.
sim = AerSimulator(max_parallel_threads=1)
compiled = transpile(qc, sim, seed_transpiler=23)
result = sim.run(
    compiled, shots=64, seed_simulator=23
).result()
counts = result.get_counts()
print("Conteggi:", dict(sorted(counts.items())))
assert counts == {"1": 64}
