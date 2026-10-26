# E25_funzione_costruttrice.py
# Dalla cartella Guida_Qiskit: python esempi/E25_funzione_costruttrice.py

"""Costruzione di un circuito da una lista di bit classici.

La funzione usa soltanto valori Python e restituisce una descrizione
nuova. Il chiamante decide quando misurare e quando eseguire.
"""
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

def prepara(bits):
    if not bits or any(bit not in (0, 1) for bit in bits):
        raise ValueError("Serve una lista non vuota di bit")
    circuito = QuantumCircuit(len(bits), len(bits))
    # L'indice nella lista identifica il qubit da preparare.
    for i, bit in enumerate(bits):
        if bit == 1:
            circuito.x(i)
    return circuito

bits = [0, 1, 1]
qc = prepara(bits)
qc.measure(range(3), range(3))
sim = AerSimulator(max_parallel_threads=1)
compiled = transpile(qc, sim, seed_transpiler=23)
counts = sim.run(compiled, shots=64, seed_simulator=23)
counts = counts.result().get_counts()
print("Lista q0, q1, q2:", bits)
print("Risultato c2c1c0:", dict(sorted(counts.items())))
assert counts == {"110": 64}
assert prepara([0]) is not prepara([0])
