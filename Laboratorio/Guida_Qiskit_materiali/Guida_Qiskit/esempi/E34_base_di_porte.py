# E34_base_di_porte.py
# Dalla cartella Guida_Qiskit: python esempi/E34_base_di_porte.py

"""Traduciamo un circuito unitario in una base esplicita di porte.

Il circuito non contiene misure: possiamo confrontare i due operatori
con un calcolo classico. La profondità conta strati di istruzioni,
senza assegnare alle porte una durata fisica.
"""
from math import pi
from qiskit import QuantumCircuit, transpile
from qiskit.quantum_info import Operator

qc = QuantumCircuit(2)
qc.h(0)
qc.t(0)
qc.cx(0, 1)
qc.ry(pi / 3, 1)
base = ["rz", "sx", "x", "cx"]
# Traduzione senza vincoli di connettività.
tradotto = transpile(qc, basis_gates=base,
                     optimization_level=0,
                     seed_transpiler=23)
equivalente = Operator(qc).equiv(Operator(tradotto))

print("Prima:", dict(sorted(qc.count_ops().items())))
print("Dopo: ", dict(sorted(tradotto.count_ops().items())))
print(f"Profondità: {qc.depth()} -> {tradotto.depth()}")
print("Equivalenza a meno di fase globale:", equivalente)
assert equivalente
assert set(tradotto.count_ops()) <= set(base)
