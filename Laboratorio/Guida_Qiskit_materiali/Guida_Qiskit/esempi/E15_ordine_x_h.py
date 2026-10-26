# E15_ordine_x_h.py
# Dalla cartella Guida_Qiskit: python esempi/E15_ordine_x_h.py

"""L’ordine delle porte X e H

Il codice elenca le porte nell’ordine temporale. Nella notazione matriciale,
invece, il prodotto agisce sul ket da destra verso sinistra. Non bisogna
confondere i nomi testuali X poi H con il prodotto XH. La scelta della base di
misura rende osservabile la differenza fra i due stati.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

sim = AerSimulator(max_parallel_threads=1)

# Confrontiamo l'ordine temporale delle porte.
esiti = {}
for nome in ("X poi H", "H poi X"):
    qc = QuantumCircuit(1, 1)
    if nome == "X poi H":
        qc.x(0)
        qc.h(0)
    else:
        qc.h(0)
        qc.x(0)
    qc.h(0)  # Cambio di base per leggere il segno relativo.
    qc.measure(0, 0)
    compiled = transpile(qc, sim, seed_transpiler=23)
    counts = sim.run(compiled, shots=64).result().get_counts()
    esiti[nome] = counts
    print(f"{nome}: {dict(sorted(counts.items()))}")

assert esiti == {"X poi H": {"1": 64}, "H poi X": {"0": 64}}
