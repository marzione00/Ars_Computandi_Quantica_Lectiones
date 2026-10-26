# E57_risolutore_simon.py
# Dalla cartella Guida_Qiskit: python esempi/E57_risolutore_simon.py

"""E57. Risolutore completo per Simon con periodo non nullo.

Il risolutore riceve soltanto l’oracolo, la dimensione e il limite
di esecuzioni. Restituisce None se il rango non basta. Un limite
finito rende esplicita una possibile insufficienza del campione.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator
from random import Random

def oracolo():
    # Dati: q0,q1,q2. Uscita: q3,q4,q5, aggiornata mediante XOR.
    # f(x) ha bit (x0 XOR x2, x1, 0), elencati da indice 0.
    uf = QuantumCircuit(6, name="Uf")
    uf.cx(0, 3)
    uf.cx(2, 3)
    uf.cx(1, 4)
    return uf.to_gate()

def circuito_simon(uf, n):
    # Il risolutore conosce la dimensione, ma non il periodo.
    qc = QuantumCircuit(uf.num_qubits, n)
    qc.h(range(n))
    qc.append(uf, range(uf.num_qubits))
    qc.h(range(n))
    # Misuriamo soltanto i dati, da cui ricaviamo i vincoli.
    qc.measure(range(n), range(n))
    return qc

def parita(a, b):
    # AND seleziona i prodotti a_i*b_i; la somma vale modulo 2.
    return (a & b).bit_count() % 2


def inserisci(base, riga):
    # Il bit i dell'intero rappresenta il coefficiente i.
    for pivot in sorted(base, reverse=True):
        if riga & (1 << pivot):
            riga ^= base[pivot]
    if riga == 0:
        return False  # Vincolo nullo oppure già rappresentato.
    pivot = riga.bit_length() - 1
    base[pivot] = riga
    return True


def ricostruisci(base, n):
    # Il caso non nullo di Simon richiede esattamente n-1 pivot.
    liberi = [i for i in range(n) if i not in base]
    if len(liberi) != 1:
        return None
    periodo = 1 << liberi[0]
    # I pivot crescenti consentono la sostituzione dal basso.
    for pivot in sorted(base):
        if parita(base[pivot], periodo):
            periodo |= 1 << pivot
    return periodo

def risolvi(uf, n, limite=16, seed=23):
    if n < 1 or limite < 0:
        raise ValueError("Dimensione o limite non valido")
    sim = AerSimulator(max_parallel_threads=1)
    qc = circuito_simon(uf, n)
    compiled = transpile(qc, sim, seed_transpiler=23)
    base, tentativi = {}, 0
    generatore = Random(seed)
    while len(base) < n - 1 and tentativi < limite:
        # Ogni esecuzione riparte con tutti i qubit a zero.
        shot_seed = generatore.randrange(1, 2**31)
        job = sim.run(compiled, shots=1, seed_simulator=shot_seed)
        testo = next(iter(job.result().get_counts()))
        inserisci(base, int(testo, 2))
        tentativi += 1
    return ricostruisci(base, n), len(base), tentativi

periodo, rango, tentativi = risolvi(oracolo(), 3, limite=16)
print(f"Esecuzioni effettuate: {tentativi} su un massimo di 16")
print(f"Rango raggiunto: {rango}")
if periodo is None:
    print("Dati insufficienti: periodo non ricostruito")
else:
    print(f"Periodo ricostruito: {periodo:03b}")
# L'atteso appartiene al test esterno, non alla firma del solver.
assert periodo == 0b101 and rango == 2 and tentativi <= 16
