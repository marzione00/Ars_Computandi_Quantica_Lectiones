# E32_diagnostica_fase.py
# Dalla cartella Guida_Qiskit: python esempi/E32_diagnostica_fase.py

"""La diagnostica del simulatore rende visibile una fase relativa.

I vettori di stato qui vengono calcolati classicamente. Un dispositivo
non restituisce queste ampiezze attraverso una singola misura.
Statevector.from_instruction riceve circuiti senza misure.
"""
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

preparazione = QuantumCircuit(1)
preparazione.h(0)
piu = Statevector.from_instruction(preparazione)
con_fase = preparazione.copy()
con_fase.z(0)
meno = Statevector.from_instruction(con_fase)
# probabilities() calcola il quadrato del modulo.
for nome, stato in [("+", piu), ("-", meno)]:
    ampiezze = [round(float(a.real), 3) for a in stato.data]
    probabilita = stato.probabilities().round(3).tolist()
    print(f"Stato {nome}: ampiezze {ampiezze}")
    print(f"         P(0), P(1) = {probabilita}")

assert np.allclose(piu.probabilities(), meno.probabilities())
assert not piu.equiv(meno)
print("Stati distinti anche a meno di una fase globale.")
