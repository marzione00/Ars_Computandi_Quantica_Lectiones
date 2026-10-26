# E19_mappa_misure.py
# Dalla cartella Guida_Qiskit: python esempi/E19_mappa_misure.py

"""La mappatura di misura è distinta dall'ordine dei caratteri.

Due circuiti preparano q0=1 e q1=0. Nel secondo, il risultato di q0
va in c1 e quello di q1 in c0. Il circuito dichiara questo scambio.
"""
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

sim = AerSimulator(max_parallel_threads=1)
risultati = {}
for nome, destinazioni in [("diretta", [0, 1]),
                           ("scambiata", [1, 0])]:
    qc = QuantumCircuit(2, 2)
    qc.x(0)
    # L'elemento i della seconda lista riceve la misura di qi.
    qc.measure([0, 1], destinazioni)
    compiled = transpile(qc, sim, seed_transpiler=23)
    job = sim.run(compiled, shots=64, seed_simulator=23)
    counts = job.result().get_counts()
    risultati[nome] = counts
    print(nome + ":", dict(sorted(counts.items())))

assert risultati["diretta"] == {"01": 64}
assert risultati["scambiata"] == {"10": 64}
