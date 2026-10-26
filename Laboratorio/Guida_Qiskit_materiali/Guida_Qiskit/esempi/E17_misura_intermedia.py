# E17_misura_intermedia.py
# Dalla cartella Guida_Qiskit: python esempi/E17_misura_intermedia.py

"""Una misura fra le due Hadamard

Dopo la misura intermedia, se non condizioniamo la descrizione del qubit all’esito
ottenuto, lo stato è la miscela equiprobabile dei due stati della base Z. Nel
circuito completo registriamo anche quel risultato, così possiamo osservare le
quattro coppie possibili. Il simulatore Aer gestisce questa misura intermedia; un
campionatore limitato alle sole misure finali non sarebbe adatto.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

# Inseriamo una misura Z fra le due porte Hadamard.
qc = QuantumCircuit(1, 2)
qc.h(0)
qc.measure(0, 0)  # Leggiamo Z prima della seconda H.
qc.h(0)
qc.measure(0, 1)

# Esecuzione: il simulatore riceve il circuito compilato.
sim = AerSimulator(max_parallel_threads=1)
compiled = transpile(qc, sim, seed_transpiler=23)
result = sim.run(
    compiled, shots=64, seed_simulator=23
).result()
counts = result.get_counts()
print("Conteggi:", dict(sorted(counts.items())))

# Ogni stringa conserva c1 c0, cioè ultima e prima misura.
assert sum(counts.values()) == 64
assert set(counts) <= {"00", "01", "10", "11"}
# La specifica comprende due misure, in punti diversi del circuito.
assert qc.count_ops()["measure"] == 2
