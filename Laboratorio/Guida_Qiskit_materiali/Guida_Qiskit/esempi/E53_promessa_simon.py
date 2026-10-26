# E53_promessa_simon.py
# Dalla cartella Guida_Qiskit: python esempi/E53_promessa_simon.py

"""E53. La promessa del problema di Simon per un oracolo a tre bit.

La tabella serve a verificare il problema che proponiamo al risolutore.
Il risolutore quantistico non riceverà né questa tabella né il periodo.
"""

def funzione(x):
    # Bit di uscita, in ordine di indice: (x0 XOR x2, x1, 0).
    return ((x & 1) ^ ((x >> 2) & 1)) | (x & 2)

for x in range(8):
    print(f"f({x:03b}) = {funzione(x):03b}")

# La promessa richiede entrambe le implicazioni, per ogni coppia.
periodo = 0b101
for x in range(8):
    for y in range(8):
        collisione = funzione(x) == funzione(y)
        coppia = (x == y) or (x ^ y == periodo)
        assert collisione == coppia
print("Promessa verificata su 64 coppie")
