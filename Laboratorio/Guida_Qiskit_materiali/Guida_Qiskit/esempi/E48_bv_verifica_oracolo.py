# E48_bv_verifica_oracolo.py
# Dalla cartella Guida_Qiskit: python esempi/E48_bv_verifica_oracolo.py

"""Una verifica completa sulla base

La linearità estende l’uguaglianza verificata sulla base a ogni sovrapposizione. np.allclose introduce una tolleranza numerica. L’accesso alle ampiezze appartiene al test del simulatore e non fornisce dati al risolutore di Bernstein–Vazirani.
"""

import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

def oracolo_parita(segreto, n):
    uf = QuantumCircuit(n + 1, name="Uf")
    # Il bit i del segreto seleziona il controllo q_i.
    for i in range(n):
        if (segreto >> i) & 1:
            uf.cx(i, n)
    return uf

# Questo file verifica l'oracolo nel simulatore: non esegue il risolutore.
# Il confronto delle ampiezze controlla anche eventuali fasi spurie.
n, segreto = 3, 0b110
uf = oracolo_parita(segreto, n)
verificati = 0
for x in range(1 << n):
    for y in (0, 1):
        ingresso = x | (y << n)
        # Diagnostica: controlliamo questo ingresso di base.
        stato = Statevector.from_int(ingresso, 1 << (n + 1))
        uscita = stato.evolve(uf)
        fx = (x & segreto).bit_count() % 2
        atteso = x | ((y ^ fx) << n)
        riferimento = Statevector.from_int(atteso, 1 << (n + 1))
        assert np.allclose(uscita.data, riferimento.data)
        verificati += 1
print(f"Casi verificati: {verificati}/16")
print("Controllati x, y XOR f(x) e le ampiezze.")
assert verificati == 16
