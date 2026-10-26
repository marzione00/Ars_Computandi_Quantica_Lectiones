# E51_prodotto_binario.py
# Dalla cartella Guida_Qiskit: python esempi/E51_prodotto_binario.py

"""E51. Prodotto scalare binario: l'algebra è interamente classica.

La scrittura 0b101 segue la convenzione degli interi Python: il bit 0
è quello meno significativo. Anche la stringa stampata mostra prima
il bit 2. Nessuna inversione è necessaria per interpretarla come int.
"""

def parita(a, b):
    # I prodotti sono AND; la somma si riduce modulo 2.
    return (a & b).bit_count() % 2

s = 0b101  # Dato noto soltanto in questo esercizio di algebra.
for y in (0b000, 0b010, 0b101, 0b111):
    print(f"y = {y:03b}, y.s = {parita(y, s)}")

# Controlliamo anche un vettore che non soddisfa il vincolo.
assert parita(0b001, s) == 1
assert all(parita(y, s) == 0 for y in (0, 2, 5, 7))
print("001 non soddisfa il vincolo")
