# E28_porta_controllata.py
# Dalla cartella Guida_Qiskit: python esempi/E28_porta_controllata.py

"""Conversione di un sottocircuito unitario in una porta controllata.

La lista di append assegna prima il controllo e poi il bersaglio.
Non misuriamo il controllo prima di applicare la porta.
"""
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

u = QuantumCircuit(1, name="U")
u.x(0)
porta = u.to_gate()
# control aggiunge un ingresso di controllo alla porta U.
controllata = porta.control(1)
qc = QuantumCircuit(2, 2)
qc.h(0)
# L'ordine è [controllo, bersaglio]. Qui U coincide con X.
qc.append(controllata, [0, 1])
qc.measure([0, 1], [0, 1])

sim = AerSimulator(max_parallel_threads=1)
compiled = transpile(qc, sim, seed_transpiler=23)
counts = sim.run(compiled, shots=64, seed_simulator=23)
counts = counts.result().get_counts()
print("Porta U controllata:", dict(sorted(counts.items())))
print("Qubit della porta:", controllata.num_qubits)
assert controllata.num_qubits == 2
assert set(counts) <= {"00", "11"}
assert sum(counts.values()) == 64
