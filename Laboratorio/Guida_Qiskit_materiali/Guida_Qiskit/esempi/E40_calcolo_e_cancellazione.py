# E40_calcolo_e_cancellazione.py
# Dalla cartella Guida_Qiskit: python esempi/E40_calcolo_e_cancellazione.py

"""La cancellazione coerente dell’ausiliario

La sequenza è calcolo, Z sull’ausiliario, inversa del calcolo. Un reset al posto dell’inversa non realizzerebbe in generale la stessa trasformazione coerente sui dati. In questo caso la fase è (-1) elevato a x0 XOR x1, perciò le Hadamard finali producono 11.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

calcolo = QuantumCircuit(3, name="parita")
calcolo.cx(0, 2)
calcolo.cx(1, 2)

qc = QuantumCircuit(3, 3)
qc.h([0, 1])
qc.compose(calcolo, inplace=True)
qc.z(2)              # Usa la parità per introdurre la fase.
# L'inversa riporta l'ausiliario a zero senza misurarlo.
qc.compose(calcolo.inverse(), inplace=True)
qc.h([0, 1])
qc.measure(range(3), range(3))

# q2 inizia da zero e contiene temporaneamente x0 XOR x1.
# La cancellazione coerente lo riporta a zero su tutti i rami.
sim = AerSimulator(max_parallel_threads=1)
compilato = transpile(qc, sim, seed_transpiler=23)
counts = sim.run(compilato, shots=64,
                 seed_simulator=23).result().get_counts()
print(f"Conteggi c2 c1 c0: {dict(sorted(counts.items()))}")
print("Ausiliario q2 = 0; dati q1 q0 = 11.")
assert counts == {'011': 64}
