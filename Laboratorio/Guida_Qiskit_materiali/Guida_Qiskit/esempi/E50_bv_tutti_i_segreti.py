# E50_bv_tutti_i_segreti.py
# Dalla cartella Guida_Qiskit: python esempi/E50_bv_tutti_i_segreti.py

"""Un test per tutte le stringhe di tre bit

Un esempio palindromo come 101 può nascondere errori di ordinamento, perché coincide con la propria inversione. Il test esaustivo su tre bit controlla questo dettaglio e comprende anche l’istanza costante zero. Non costituisce una prova per ogni dimensione, che deriva invece dall’analisi algebrica.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

def oracolo_parita(segreto, n):
    uf = QuantumCircuit(n + 1, name="Uf")
    # Il bit i del segreto seleziona il controllo q_i.
    for i in range(n):
        if (segreto >> i) & 1:
            uf.cx(i, n)
    return uf

def risolvi(uf):
    n = uf.num_qubits - 1
    qc = QuantumCircuit(n + 1, n)
    qc.h(range(n))
    qc.x(n)
    qc.h(n)
    # Il segreto non compare fra gli argomenti del risolutore.
    qc.compose(uf, inplace=True)
    qc.h(range(n))
    qc.measure(range(n), range(n))
    sim = AerSimulator(max_parallel_threads=1)
    compilato = transpile(qc, sim, seed_transpiler=23)
    counts = sim.run(compilato, shots=1,
                    seed_simulator=23).result().get_counts()
    bits = next(iter(counts))
    return int(bits, 2), counts

# Un test parametrico controlla tutte le stringhe di lunghezza tre.
# 110 e 011 sono distinti: un'inversione accidentale dei bit emerge qui.
verificati = 0
for segreto in range(8):
    uf = oracolo_parita(segreto, 3)
    # Il valore atteso resta fuori dal risolutore.
    trovato, counts = risolvi(uf)
    assert trovato == segreto
    verificati += 1
    print(f"Atteso {segreto:03b}, recuperato {trovato:03b}")
print(f"Istanze verificate: {verificati}/8")
assert verificati == 8
