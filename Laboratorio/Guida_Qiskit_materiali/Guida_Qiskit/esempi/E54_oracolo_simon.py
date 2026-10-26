# E54_oracolo_simon.py
# Dalla cartella Guida_Qiskit: python esempi/E54_oracolo_simon.py

"""E54. Contratto reversibile dell’oracolo su tutti gli ingressi.

Verifichiamo anche un registro di uscita inizialmente non nullo.
La misura nativa dei sei bit codifica z nei bit alti e x nei bassi.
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

def funzione(x):
    return ((x & 1) ^ ((x >> 2) & 1)) | (x & 2)

circuiti, attesi = [], []
for x in range(8):
    for z in range(8):
        qc = QuantumCircuit(6, 6)
        ingresso = x | (z << 3)
        for i in range(6):
            if ingresso & (1 << i):
                qc.x(i)
        qc.append(oracolo(), range(6))
        qc.measure(range(6), range(6))
        circuiti.append(qc)
        attesi.append(x | ((z ^ funzione(x)) << 3))

sim = AerSimulator(max_parallel_threads=1)
compiled = transpile(circuiti, sim, seed_transpiler=23)
risultati = sim.run(compiled, shots=1, seed_simulator=23).result()
for i, atteso in enumerate(attesi):
    counts = risultati.get_counts(i)
    assert counts == {f"{atteso:06b}": 1}
print("64 ingressi (x, z): contratto verificato")
print("Dati invariati; uscita aggiornata con XOR")
