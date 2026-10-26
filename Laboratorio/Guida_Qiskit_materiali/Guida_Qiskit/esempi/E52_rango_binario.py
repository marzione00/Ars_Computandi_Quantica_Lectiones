# E52_rango_binario.py
# Dalla cartella Guida_Qiskit: python esempi/E52_rango_binario.py

"""E52. Una base di vincoli mediante eliminazione gaussiana binaria.

XOR somma le righe. Ogni pivot identifica il bit più alto rimasto.
Una riga eliminata completamente non aumenta il rango.
"""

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

base = {}
for y in (0b111, 0b000, 0b111, 0b101):
    nuova = inserisci(base, y)
    stato = "indipendente" if nuova else "ridondante"
    print(f"{y:03b}: {stato}, rango {len(base)}")
periodo = ricostruisci(base, 3)
print(f"Periodo compatibile non nullo: {periodo:03b}")
assert len(base) == 2 and periodo == 0b101
assert all(parita(y, periodo) == 0 for y in base.values())
