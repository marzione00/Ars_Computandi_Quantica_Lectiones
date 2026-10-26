# E23_bell_e_miscela.py
# Dalla cartella Guida_Qiskit: python esempi/E23_bell_e_miscela.py

"""Confronto diagnostico fra uno stato puro e una miscela.

DensityMatrix è un modello matematico del simulatore. Le sue
probabilità sono teoriche: il dispositivo non restituisce questa
matrice a partire da una singola misura. L'ordine è 00, 01, 10, 11.
"""
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import DensityMatrix

qc = QuantumCircuit(2)
qc.h(0)
qc.cx(0, 1)
bell = DensityMatrix.from_instruction(qc)
# La diagonale descrive 00 e 11, scelti con pari probabilità.
miscela = DensityMatrix(np.diag([0.5, 0.0, 0.0, 0.5]))
lettura_x = QuantumCircuit(2)
lettura_x.h(0)
lettura_x.h(1)

def probabilita(stato):
    # Conversione esplicita in tipi Python, per una stampa chiara.
    return {str(k): float(v) for k, v in
            stato.probabilities_dict(decimals=4).items()}

bell_z = probabilita(bell)
miscela_z = probabilita(miscela)
bell_x = probabilita(bell.evolve(lettura_x))
miscela_x = probabilita(miscela.evolve(lettura_x))
print("Bell, Z:", bell_z)
print("Miscela, Z:", miscela_z)
print("Bell, X:", bell_x)
print("Miscela, X:", miscela_x)
assert bell_z == miscela_z == {"00": 0.5, "11": 0.5}
assert bell_x == {"00": 0.5, "11": 0.5}
assert miscela_x == dict.fromkeys(["00", "01", "10", "11"], 0.25)
