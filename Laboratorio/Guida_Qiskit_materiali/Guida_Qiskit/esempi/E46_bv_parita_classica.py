# E46_bv_parita_classica.py
# Dalla cartella Guida_Qiskit: python esempi/E46_bv_parita_classica.py

"""La famiglia delle parità nascoste

Il prodotto scalare binario è la parità dei prodotti fra bit corrispondenti. Questa funzione Python specifica la famiglia di problemi e permette di costruire test. Il risolutore quantistico non la chiama e non riceve la stringa nascosta.
"""

# Calcolo classico che specifica la famiglia di funzioni dell'oracolo.
# La scrittura binaria è x2 x1 x0: il bit zero è quello a destra.
def parita(x, segreto):
    # AND seleziona le posizioni; XOR ne calcola la parità.
    return (x & segreto).bit_count() % 2

segreto = 0b110
print("x   f(x)")
for x in range(8):
    print(f"{x:03b}   {parita(x, segreto)}")
assert [parita(x, segreto) for x in range(8)] == [0, 0, 1, 1, 1, 1, 0, 0]
