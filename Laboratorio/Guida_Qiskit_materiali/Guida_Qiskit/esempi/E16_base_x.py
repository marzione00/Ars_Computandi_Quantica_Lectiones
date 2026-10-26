# E16_base_x.py
# Dalla cartella Guida_Qiskit: python esempi/E16_base_x.py

"""La misura degli stati più e meno

Misurare X equivale qui ad applicare H e poi misurare Z. La prima H del programma
prepara più, l’eventuale Z prepara meno e l’ultima H cambia la base di lettura.
L’autovalore corrispondente è +1 per il bit zero e -1 per il bit uno.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

sim = AerSimulator(max_parallel_threads=1)

# La H finale permette di misurare nella base X.
esiti = {}
for segno in ("+", "-"):
    qc = QuantumCircuit(1, 1)
    qc.h(0)
    if segno == "-":
        qc.z(0)
    qc.h(0)
    qc.measure(0, 0)
    compiled = transpile(qc, sim, seed_transpiler=23)
    counts = sim.run(compiled, shots=64).result().get_counts()
    esiti[segno] = counts
    print(f"Stato {segno}, misura X: {dict(counts)}")

assert esiti == {"+": {"0": 64}, "-": {"1": 64}}
