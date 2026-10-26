# E01_primo_circuito.py
# Dalla cartella Guida_Qiskit: python esempi/E01_primo_circuito.py

"""Un primo esperimento completo

QuantumCircuit(1, 1) descrive un qubit e un bit classico. I metodi x e measure
inseriscono istruzioni. transpile adatta il circuito all’esecutore, mentre run
avvia la simulazione. result attende il completamento e get_counts raccoglie gli
esiti. Lo stato iniziale dei qubit nei nostri esperimenti locali è zero.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

# Costruzione: X prepara uno, la misura scrive in c0.
qc = QuantumCircuit(1, 1)
qc.x(0)
qc.measure(0, 0)

# Solo run avvia l'esperimento sul simulatore.
sim = AerSimulator(max_parallel_threads=1)
compiled = transpile(qc, sim, seed_transpiler=23)
result = sim.run(
    compiled, shots=8, seed_simulator=23
).result()
counts = result.get_counts()
print("Conteggi:", dict(sorted(counts.items())))
assert counts == {"1": 8}
