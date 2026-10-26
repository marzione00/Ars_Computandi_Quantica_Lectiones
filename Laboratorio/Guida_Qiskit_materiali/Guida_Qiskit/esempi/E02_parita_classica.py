# E02_parita_classica.py
# Dalla cartella Guida_Qiskit: python esempi/E02_parita_classica.py

"""Una funzione sui bit classici

L’operatore ^= aggiorna l’accumulatore mediante XOR. Su bit vale come somma modulo
due. La parola chiave def introduce la definizione della funzione parita, che in
questo esempio esegue un calcolo classico. Una funzione Python può anche costruire
un circuito: il suo comportamento dipende dalle istruzioni contenute nel corpo.
"""

# XOR di bit classici: tutti i valori sono già noti.
def parita(bit):
    risultato = 0
    for valore in bit:
        assert valore in (0, 1)
        risultato ^= valore
    return risultato

dati = [1, 0, 1, 1]
valore = parita(dati)
print("Dati:", dati)
print("Parita:", valore)
assert valore == 1
