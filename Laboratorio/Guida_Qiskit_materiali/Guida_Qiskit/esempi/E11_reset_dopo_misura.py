# E11_reset_dopo_misura.py
# Dalla cartella Guida_Qiskit: python esempi/E11_reset_dopo_misura.py

"""Il reset fra due misure

Reset prepara il qubit nello stato zero e in generale non possiede un’inversa
unitaria. La porta X, invece, scambia zero e uno senza eliminare informazione.
Questo confronto evita di presentare il reset come una porta che annulla qualsiasi
trasformazione precedente.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

# Il reset prepara zero anche dopo una misura casuale.
qc = QuantumCircuit(1, 2)
qc.h(0)
qc.measure(0, 0)  # Conserviamo l'esito precedente al reset.
qc.reset(0)
qc.measure(0, 1)  # Qui leggiamo lo stato dopo il reset.

# Esecuzione: il simulatore riceve il circuito compilato.
sim = AerSimulator(max_parallel_threads=1)
compiled = transpile(qc, sim, seed_transpiler=23)
result = sim.run(
    compiled, shots=64, seed_simulator=23
).result()
counts = result.get_counts()
print("Conteggi:", dict(sorted(counts.items())))

# c1, a sinistra, registra la misura dopo il reset.
assert set(counts) <= {"00", "01"}
assert sum(counts.values()) == 64
