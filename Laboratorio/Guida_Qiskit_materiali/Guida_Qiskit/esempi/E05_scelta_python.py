# E05_scelta_python.py
# Dalla cartella Guida_Qiskit: python esempi/E05_scelta_python.py

"""Una scelta nota prima dell’esecuzione

Un if Python può dipendere da dati già disponibili al programma ospite. Il
controllo classico durante un’esecuzione quantistica richiede invece un costrutto
del circuito, introdotto nella sezione dedicata. La variabile booleana di questo
esempio non è un qubit.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

# Il valore è noto prima di eseguire il circuito.
prepara_uno = True
qc = QuantumCircuit(1, 1)
if prepara_uno:
    qc.x(0)
qc.measure(0, 0)
print("Scelta Python:", prepara_uno)

# Esecuzione: il simulatore riceve il circuito compilato.
sim = AerSimulator(max_parallel_threads=1)
compiled = transpile(qc, sim, seed_transpiler=23)
result = sim.run(
    compiled, shots=64, seed_simulator=23
).result()
counts = result.get_counts()
print("Conteggi:", dict(sorted(counts.items())))
assert counts == {"1": 64}
