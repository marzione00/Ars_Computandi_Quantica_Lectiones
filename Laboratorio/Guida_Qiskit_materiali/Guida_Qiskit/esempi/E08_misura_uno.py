# E08_misura_uno.py
# Dalla cartella Guida_Qiskit: python esempi/E08_misura_uno.py

"""La porta X prima della misura

La porta X è unitaria e reversibile. Scambia i due stati della base
computazionale. Su uno stato generale scambia le ampiezze, quindi l’analogia con
una negazione booleana va limitata agli ingressi della base e non estesa alla
descrizione completa di un qubit.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

# X scambia gli stati zero e uno prima della misura.
qc = QuantumCircuit(1, 1)
qc.x(0)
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
