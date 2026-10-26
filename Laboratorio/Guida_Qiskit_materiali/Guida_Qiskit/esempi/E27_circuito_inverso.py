# E27_circuito_inverso.py
# Dalla cartella Guida_Qiskit: python esempi/E27_circuito_inverso.py

"""Una sequenza e la sua inversa annullano i rispettivi effetti.

inverse inverte l'ordine delle porte e sostituisce ciascuna con
la sua inversa. Il sottocircuito qui contiene soltanto unitarie.
"""
from math import pi
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator
from qiskit.quantum_info import Operator
import numpy as np

u = QuantumCircuit(1, name="U")
u.h(0)
u.ry(pi / 3, 0)
# La rotazione si annulla prima di annullare la Hadamard.
inversa = u.inverse()
qc = QuantumCircuit(1, 1)
qc.compose(u, [0], inplace=True)
qc.compose(inversa, [0], inplace=True)
qc.measure(0, 0)

sim = AerSimulator(max_parallel_threads=1)
compiled = transpile(qc, sim, seed_transpiler=23)
counts = sim.run(compiled, shots=64, seed_simulator=23)
counts = counts.result().get_counts()
print("U seguita da U inversa:", dict(sorted(counts.items())))
# Diagnostica: confrontiamo ogni elemento della matrice con I.
# np.allclose applica una tolleranza numerica al confronto.
identita = Operator(u.compose(inversa)).data
assert np.allclose(identita, np.eye(2))
assert counts == {"0": 64}
print("Matrice complessiva uguale a I: True")
