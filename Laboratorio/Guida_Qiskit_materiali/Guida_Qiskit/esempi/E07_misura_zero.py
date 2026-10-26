# E07_misura_zero.py
# Dalla cartella Guida_Qiskit: python esempi/E07_misura_zero.py

"""La misura dello stato iniziale

La misura impiegata è nella base computazionale, detta anche base Z. La chiamata
measure(0, 0) collega q0 a c0. Il circuito include l’istruzione di misura prima
della compilazione; il risultato compare solo dopo la simulazione.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

# Il qubit parte da zero e lo misuriamo senza altre porte.
qc = QuantumCircuit(1, 1)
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
