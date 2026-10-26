# E09_hadamard_conteggi.py
# Dalla cartella Guida_Qiskit: python esempi/E09_hadamard_conteggi.py

"""Probabilità e frequenze dopo Hadamard

Ogni shot riparte dalla preparazione iniziale prevista dal circuito. Ripetere il
circuito sessantaquattro volte non equivale a misurare sessantaquattro volte lo
stesso qubit senza prepararlo di nuovo. Il programma non impone conteggi uguali e
controlla soltanto il totale e gli esiti ammessi.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

# H prepara una sovrapposizione con probabilità uguali.
qc = QuantumCircuit(1, 1)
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

# get usa zero se una chiave manca in un campione finito.
frequenza = counts.get("1", 0) / 64
print(f"Frequenza di uno: {frequenza:.3f}")
assert sum(counts.values()) == 64
assert set(counts) <= {"0", "1"}
