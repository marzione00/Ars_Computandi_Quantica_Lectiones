# E10_due_misure.py
# Dalla cartella Guida_Qiskit: python esempi/E10_due_misure.py

"""Due misure senza trasformazioni intermedie

La prima misura proietta lo stato nella base Z. Ripetere subito la misura nella
stessa base restituisce lo stesso esito nel modello ideale. Due bit classici
servono a conservare i due risultati, mentre il circuito usa un solo qubit. Qui
l’uguaglianza dei bit rende irrilevante l’inversione visiva dell’ordine, che sarà
studiata con esiti asimmetrici.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

# Due misure dello stesso qubit, senza porte fra le due.
qc = QuantumCircuit(1, 2)
qc.h(0)
qc.measure(0, 0)  # Prima misura, conservata in c0.
qc.measure(0, 1)  # Seconda misura, conservata in c1.

# Esecuzione: il simulatore riceve il circuito compilato.
sim = AerSimulator(max_parallel_threads=1)
compiled = transpile(qc, sim, seed_transpiler=23)
result = sim.run(
    compiled, shots=64, seed_simulator=23
).result()
counts = result.get_counts()
print("Conteggi:", dict(sorted(counts.items())))

# Nei conteggi la stringa è c1 c0: seconda, poi prima misura.
assert set(counts) <= {"00", "11"}
assert sum(counts.values()) == 64
