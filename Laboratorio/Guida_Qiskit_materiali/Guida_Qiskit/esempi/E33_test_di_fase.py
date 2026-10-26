# E33_test_di_fase.py
# Dalla cartella Guida_Qiskit: python esempi/E33_test_di_fase.py

"""Verifichiamo Z²=I e confrontiamo una versione con una sola Z.

Il test considera equivalenti stati che differiscono soltanto per
una fase globale. Per questo una Z passa sui singoli ingressi 0 e 1,
ma fallisce sulla loro sovrapposizione coerente +.
"""
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

def conserva(etichetta, ripetizioni):
    ingresso = Statevector.from_label(etichetta)
    circuito = QuantumCircuit(1)
    for _ in range(ripetizioni):
        circuito.z(0)
    uscita = ingresso.evolve(circuito)
    # Una fase globale non cambia lo stato fisico.
    return uscita.equiv(ingresso)

corretti = [conserva(s, 2) for s in ("0", "1", "+")]
difettosi = [conserva(s, 1) for s in ("0", "1", "+")]
for s, bene, male in zip(("0", "1", "+"), corretti, difettosi):
    print(f"Ingresso {s}: Z² conserva={bene}, Z conserva={male}")
assert corretti == [True, True, True]
assert difettosi == [True, True, False]
