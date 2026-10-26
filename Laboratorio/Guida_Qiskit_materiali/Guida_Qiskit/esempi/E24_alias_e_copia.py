# E24_alias_e_copia.py
# Dalla cartella Guida_Qiskit: python esempi/E24_alias_e_copia.py

"""Aliasing e copia riguardano il programma che costruisce il circuito.

Una seconda variabile può indicare lo stesso oggetto QuantumCircuit.
La copia del circuito duplica la descrizione, senza clonare lo stato
fisico di un qubit. Qui non avviamo alcun esecutore.
"""
from qiskit import QuantumCircuit

a = QuantumCircuit(1)
b = a
# b e a indicano lo stesso circuito: X compare in entrambi.
b.x(0)
copia = a.copy()
# La modifica successiva riguarda soltanto la descrizione copiata.
copia.h(0)

print("a e b sono lo stesso oggetto:", a is b)
print("a e copia sono lo stesso oggetto:", a is copia)
print("Porte in a:", dict(a.count_ops()))
print("Porte in copia:", dict(copia.count_ops()))
assert a is b
assert a is not copia
assert dict(a.count_ops()) == {"x": 1}
assert dict(copia.count_ops()) == {"x": 1, "h": 1}
