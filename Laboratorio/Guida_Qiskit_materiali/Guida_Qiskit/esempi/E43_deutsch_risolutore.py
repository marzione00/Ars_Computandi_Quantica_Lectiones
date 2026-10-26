# E43_deutsch_risolutore.py
# Dalla cartella Guida_Qiskit: python esempi/E43_deutsch_risolutore.py

"""Il circuito di Deutsch

Con il bersaglio nello stato meno, l’oracolo introduce i segni (-1)^f(0) e (-1)^f(1) nelle ampiezze del qubit d’ingresso. La Hadamard finale rende osservabile la loro differenza. L’algoritmo recupera la parità della tabella senza produrne i due valori separati. Il risolutore non legge f0 o f1 e non esamina le porte interne dell’oracolo.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

def oracolo(f0, f1):
    uf = QuantumCircuit(2, name="Uf")
    # f(x) = f0 XOR ((f0 XOR f1) AND x).
    if f0:
        uf.x(1)
    if f0 ^ f1:
        uf.cx(0, 1)
    return uf

def deutsch(uf):
    qc = QuantumCircuit(2, 1)
    qc.h(0)
    qc.x(1)
    qc.h(1)
    # Il risolutore riceve il circuito, non la sua tabella.
    qc.compose(uf, inplace=True)
    qc.h(0)
    qc.measure(0, 0)
    sim = AerSimulator(max_parallel_threads=1)
    compilato = transpile(qc, sim, seed_transpiler=23)
    counts = sim.run(compilato, shots=64,
                    seed_simulator=23).result().get_counts()
    return counts

# La tabella serve solo a costruire l'istanza e a verificarne la risposta.
# Ogni singolo shot contiene una sola applicazione dell'oracolo.
risposte = []
for f0, f1 in [(0, 0), (0, 1), (1, 0), (1, 1)]:
    counts = deutsch(oracolo(f0, f1))
    assert counts == {str(f0 ^ f1): 64}
    risposte.append(next(iter(counts)))
    print(f"Tabella {f0}{f1}: {dict(sorted(counts.items()))}")
