# E41_deutsch_problema.py
# Dalla cartella Guida_Qiskit: python esempi/E41_deutsch_problema.py

"""Le quattro funzioni di Deutsch

Questo programma è interamente classico e serve a specificare il problema. Il vantaggio che confronteremo riguarda il numero di interrogazioni all’oracolo, non il tempo necessario per compilare o simulare questi piccoli circuiti.
"""

# Problema di Deutsch: distinguere le funzioni costanti dalle bilanciate.
# Su un solo bit queste quattro tabelle esauriscono tutti i casi.
funzioni = [(0, 0), (0, 1), (1, 0), (1, 1)]
print("f(0) f(1) | XOR | classe")
for f0, f1 in funzioni:
    # Il metodo classico esatto legge entrambi i valori.
    parita = f0 ^ f1
    classe = "bilanciata" if parita else "costante"
    print(f" {f0}    {f1}   |  {parita}  | {classe}")
assert [a ^ b for a, b in funzioni] == [0, 1, 1, 0]
