# E04_ciclo_costruzione.py
# Dalla cartella Guida_Qiskit: python esempi/E04_ciclo_costruzione.py

"""Un ciclo durante la costruzione

Il conteggio delle porte riguarda qc, prima della compilazione. Questo esempio
distingue l’iterazione del programma ospite dalle istruzioni del circuito che esso
costruisce. La parità del numero di porte X determina l’uscita per lo stato
iniziale zero.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

# Il for Python inserisce tre porte nello stesso circuito.
qc = QuantumCircuit(1, 1)
for _ in range(3):
    qc.x(0)
qc.measure(0, 0)
print("Porte X inserite:", qc.count_ops()["x"])

# Esecuzione: il simulatore riceve il circuito compilato.
sim = AerSimulator(max_parallel_threads=1)
compiled = transpile(qc, sim, seed_transpiler=23)
result = sim.run(
    compiled, shots=64, seed_simulator=23
).result()
counts = result.get_counts()
print("Conteggi:", dict(sorted(counts.items())))
assert counts == {"1": 64}
