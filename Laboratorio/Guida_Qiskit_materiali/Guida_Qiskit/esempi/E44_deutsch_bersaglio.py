# E44_deutsch_bersaglio.py
# Dalla cartella Guida_Qiskit: python esempi/E44_deutsch_bersaglio.py

"""Una preparazione che cambia la risposta

È un errore intenzionale ma eseguibile. Le due prove non confrontano rumore o differenze statistiche: entrambi gli esiti sono deterministici nel modello ideale. Il difetto riguarda la codifica della funzione nelle fasi, prima della misura.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

def esperimento(bersaglio_meno):
    qc = QuantumCircuit(2, 1)
    qc.h(0)
    # Senza X, H prepara il bersaglio nello stato più.
    if bersaglio_meno:
        qc.x(1)
    qc.h(1)
    qc.cx(0, 1)      # La funzione bilanciata f(x)=x.
    qc.h(0)
    qc.measure(0, 0)
    return qc

# X|più> = |più>: quel bersaglio non introduce alcun segno.
# La X di preparazione decide quindi se l'oracolo lascia una traccia utile.
sim = AerSimulator(max_parallel_threads=1)
risposte = {}
for meno, nome in [(False, "piu"), (True, "meno")]:
    qc = esperimento(meno)
    compilato = transpile(qc, sim, seed_transpiler=23)
    counts = sim.run(compilato, shots=64,
                     seed_simulator=23).result().get_counts()
    risposte[nome] = counts
    print(f"Bersaglio {nome}: {dict(sorted(counts.items()))}")
assert risposte == {'piu': {'0': 64}, 'meno': {'1': 64}}
