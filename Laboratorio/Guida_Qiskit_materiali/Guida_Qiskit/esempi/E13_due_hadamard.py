# E13_due_hadamard.py
# Dalla cartella Guida_Qiskit: python esempi/E13_due_hadamard.py

"""Due Hadamard consecutive

Per la porta Hadamard vale H al quadrato uguale all’identità. Non possiamo
spiegare il primo passaggio come un lancio di moneta già risolto, perché una
miscela classica dei due esiti non riprodurrebbe questo comportamento. La misura
avviene soltanto dopo entrambe le porte.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

# La seconda H agisce sullo stato, prima di ogni misura.
qc = QuantumCircuit(1, 1)
qc.h(0)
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
assert counts == {"0": 64}
