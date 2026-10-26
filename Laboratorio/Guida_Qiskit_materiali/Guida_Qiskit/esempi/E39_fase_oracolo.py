# E39_fase_oracolo.py
# Dalla cartella Guida_Qiskit: python esempi/E39_fase_oracolo.py

"""Il bersaglio nello stato meno e la fase relativa

La porta X agisce sullo stato meno con autovalore -1: questa proprietà spiega il trasferimento di fase, detto phase kickback. Il segno è relativo fra i rami del qubit d’ingresso, sebbene la CNOT agisca sul bersaglio. La relazione vale per ogni funzione booleana f il cui oracolo aggiorni il bersaglio mediante y XOR f(x).
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

qc = QuantumCircuit(2, 1)
qc.h(0)
# X seguito da H prepara il bersaglio nello stato meno.
qc.x(1)
qc.h(1)
qc.cx(0, 1)       # Oracolo per f(x)=x.
qc.h(0)          # La fase relativa diventa osservabile.
qc.measure(0, 0)

# Il bersaglio resta nello stato meno e non serve misurarlo.
# Le 64 ripetizioni controllano la stessa previsione deterministica.
sim = AerSimulator(max_parallel_threads=1)
compilato = transpile(qc, sim, seed_transpiler=23)
counts = sim.run(compilato, shots=64,
                 seed_simulator=23).result().get_counts()
print(f"Misura del dato: {dict(sorted(counts.items()))}")
assert counts == {'1': 64}
