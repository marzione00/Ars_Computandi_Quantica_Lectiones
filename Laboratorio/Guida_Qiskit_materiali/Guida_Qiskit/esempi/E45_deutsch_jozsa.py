# E45_deutsch_jozsa.py
# Dalla cartella Guida_Qiskit: python esempi/E45_deutsch_jozsa.py

"""Deutsch–Jozsa e la promessa sulla funzione

Per una funzione costante, l’ampiezza di 00 ha modulo uno. Per una funzione bilanciata la somma dei segni si annulla. La tabella di AND su due bit contiene tre zeri e un uno, perciò la probabilità teorica di 00 è un quarto. Le altre stringhe risultano anch’esse equiprobabili.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

def circuito_dj(uf):
    qc = QuantumCircuit(3, 2)
    qc.h([0, 1])
    qc.x(2)
    qc.h(2)
    # La promessa è: funzione costante oppure bilanciata.
    qc.compose(uf, inplace=True)
    qc.h([0, 1])
    qc.measure([0, 1], [0, 1])
    return qc

costante = QuantumCircuit(3, name="zero")
parita = QuantumCircuit(3, name="parita")
parita.cx(0, 2)
parita.cx(1, 2)
# AND ha tre zeri e un uno: non soddisfa la promessa.
fuori_promessa = QuantumCircuit(3, name="AND")
fuori_promessa.ccx(0, 1, 2)
sim = AerSimulator(max_parallel_threads=1)
risultati = {}
for nome, uf in [("costante", costante), ("parita", parita),
                 ("AND (fuori promessa)", fuori_promessa)]:
    qc = circuito_dj(uf)
    compilato = transpile(qc, sim, seed_transpiler=23)
    counts = sim.run(compilato, shots=64,
                     seed_simulator=23).result().get_counts()
    risultati[nome] = counts
    print(f"{nome}: {dict(sorted(counts.items()))}")
assert risultati['costante'] == {'00': 64}
assert risultati['parita'] == {'11': 64}
assert sum(risultati['AND (fuori promessa)'].values()) == 64
