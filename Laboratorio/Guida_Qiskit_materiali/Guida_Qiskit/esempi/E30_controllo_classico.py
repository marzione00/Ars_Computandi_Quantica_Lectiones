# E30_controllo_classico.py
# Dalla cartella Guida_Qiskit: python esempi/E30_controllo_classico.py

"""Il primo esito decide se correggere il qubit con una X.

Usiamo due bit classici per conservare entrambe le misure. Nelle
stringhe dei conteggi c1 precede c0: il carattere sinistro registra
l'esito finale, quello destro conserva l'esito prima della correzione.
"""
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

qc = QuantumCircuit(1, 2)
qc.h(0)
qc.measure(0, 0)
# La condizione sarà valutata durante l'esecuzione.
with qc.if_test((qc.clbits[0], 1)):
    qc.x(0)
# c0 conserva la prima misura; c1 riceve la seconda.
qc.measure(0, 1)

sim = AerSimulator(max_parallel_threads=1)
circuito = transpile(qc, sim, seed_transpiler=23)
counts = sim.run(circuito, shots=64,
                 seed_simulator=23).result().get_counts()
print("Stringhe: c1 c0 (finale, prima misura)")
print(dict(sorted(counts.items())))
assert sum(counts.values()) == 64
assert all(esito[0] == "0" for esito in counts)
print("Verifica: c1 = 0 in tutte le 64 esecuzioni")
