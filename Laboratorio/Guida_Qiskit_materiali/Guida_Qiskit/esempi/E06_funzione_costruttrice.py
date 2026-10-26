# E06_funzione_costruttrice.py
# Dalla cartella Guida_Qiskit: python esempi/E06_funzione_costruttrice.py

"""Preparare un qubit da un bit classico

La funzione crea ogni volta un oggetto nuovo. Questo esempio anticipa una
convenzione utile: una funzione costruttrice restituisce QuantumCircuit, mentre
una funzione di analisi restituisce dati classici. Nell’esecuzione ordinaria,
assert controlla che bit appartenga a {0, 1}; l’asserzione viene omessa se Python
è avviato con l’opzione -O.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

def prepara(bit):
    """Costruisce un circuito che prepara e misura un qubit."""
    assert bit in (0, 1)
    qc = QuantumCircuit(1, 1)
    if bit == 1:
        qc.x(0)
    qc.measure(0, 0)
    return qc

# Ogni chiamata costruisce soltanto il circuito.
# La scelta del simulatore e l'esecuzione restano nel chiamante.
sim = AerSimulator(max_parallel_threads=1)
esiti = {}
for bit in (0, 1):
    qc = prepara(bit)
    compiled = transpile(qc, sim, seed_transpiler=23)
    counts = sim.run(
        compiled, shots=8, seed_simulator=23
    ).result().get_counts()
    esiti[bit] = counts
    print(f"Ingresso {bit}: {dict(sorted(counts.items()))}")
    assert counts == {str(bit): 8}
