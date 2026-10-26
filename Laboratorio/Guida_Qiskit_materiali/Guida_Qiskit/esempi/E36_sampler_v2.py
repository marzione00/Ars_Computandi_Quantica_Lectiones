# E36_sampler_v2.py
# Dalla cartella Guida_Qiskit: python esempi/E36_sampler_v2.py

"""Un esempio alternativo con StatevectorSampler, senza AerSimulator.

Questo esecutore locale supporta qui misure finali. Non lo sostituiamo
ad AerSimulator negli esempi con misure intermedie e feedforward.
Il registro si chiama esiti: questo nome compare nell'oggetto risultato.
"""
from qiskit import QuantumCircuit, ClassicalRegister
from qiskit.primitives import StatevectorSampler

qc = QuantumCircuit(2)
qc.add_register(ClassicalRegister(2, "esiti"))
qc.h(0)
qc.cx(0, 1)
qc.measure([0, 1], qc.cregs[0])
sampler = StatevectorSampler(seed=23)
# [0] seleziona il risultato del solo circuito inviato.
risultato = sampler.run([qc], shots=64).result()[0]
bit = risultato.data.esiti
counts = bit.get_counts()

print("Registro: esiti")
print(f"Bit per esecuzione: {bit.num_bits}")
print(f"Numero di esecuzioni: {bit.num_shots}")
print(dict(sorted(counts.items())))
assert bit.num_bits == 2 and bit.num_shots == 64
assert set(counts) <= {"00", "11"}
assert sum(counts.values()) == 64
