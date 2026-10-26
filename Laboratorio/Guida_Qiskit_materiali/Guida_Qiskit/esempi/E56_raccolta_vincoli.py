# E56_raccolta_vincoli.py
# Dalla cartella Guida_Qiskit: python esempi/E56_raccolta_vincoli.py

"""E56. Il numero di campioni non coincide con il rango.

memory=True conserva l’ordine delle singole misure. Un dizionario
di conteggi aggregati non conserva questa successione.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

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

sim = AerSimulator(max_parallel_threads=1)
qc = circuito_simon(oracolo(), 3)
compiled = transpile(qc, sim, seed_transpiler=23)
job = sim.run(compiled, shots=8, memory=True, seed_simulator=23)
# La memoria conserva l’ordine delle singole misure.
campioni = job.result().get_memory()
base = {}
for i, testo in enumerate(campioni, 1):
    nuova = inserisci(base, int(testo, 2))
    esito = "nuovo" if nuova else "ridondante"
    print(f"{i}: {testo}, {esito}, rango {len(base)}")
print(f"Otto esecuzioni, {len(base)} vincoli indipendenti")
assert len(base) == 2
assert all(parita(int(y, 2), 0b101) == 0 for y in campioni)
