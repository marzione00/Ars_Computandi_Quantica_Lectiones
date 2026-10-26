# E55_campione_simon.py
# Dalla cartella Guida_Qiskit: python esempi/E55_campione_simon.py

"""E55. Una sola esecuzione del circuito di Simon.

Il secondo registro parte da zero e non viene misurato. Il primo
fornisce un vincolo sul periodo, non il periodo stesso.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

def oracolo():
    # Dati: q0,q1,q2. Uscita: q3,q4,q5, aggiornata mediante XOR.
    # f(x) ha bit (x0 XOR x2, x1, 0), elencati da indice 0.
    uf = QuantumCircuit(6, name="Uf")
    uf.cx(0, 3)
    uf.cx(2, 3)
    uf.cx(1, 4)
    return uf.to_gate()

def circuito_simon(uf, n):
    # Il risolutore conosce la dimensione, ma non il periodo.
    qc = QuantumCircuit(uf.num_qubits, n)
    qc.h(range(n))
    qc.append(uf, range(uf.num_qubits))
    qc.h(range(n))
    # Misuriamo soltanto i dati, da cui ricaviamo i vincoli.
    qc.measure(range(n), range(n))
    return qc

qc = circuito_simon(oracolo(), 3)
sim = AerSimulator(max_parallel_threads=1)
compiled = transpile(qc, sim, seed_transpiler=23)
counts = sim.run(compiled, shots=1, seed_simulator=0).result().get_counts()
testo = next(iter(counts))
campione = int(testo, 2)
print(f"Stringa misurata c2c1c0: {testo}")
print(f"Coefficienti [y0,y1,y2]: {[(campione >> i) & 1 for i in range(3)]}")
print("Il campione descrive una sola equazione")
# Il periodo compare soltanto nel test, non nella preparazione.
assert (campione & 0b101).bit_count() % 2 == 0
