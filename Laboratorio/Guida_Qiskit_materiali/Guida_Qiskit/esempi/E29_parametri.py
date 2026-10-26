# E29_parametri.py
# Dalla cartella Guida_Qiskit: python esempi/E29_parametri.py

"""Un parametro simbolico viene assegnato prima dell'esecuzione.

Il modello conserva la propria struttura. Ogni assegnazione genera
una copia con angolo numerico. Il parametro non è un esito misurato.
"""
from math import pi, sin
from qiskit import QuantumCircuit, transpile
from qiskit.circuit import Parameter
from qiskit_aer import AerSimulator

theta = Parameter("theta")
modello = QuantumCircuit(1, 1)
modello.ry(theta, 0)
modello.measure(0, 0)
sim = AerSimulator(max_parallel_threads=1)
osservazioni = []
for nome, angolo in [("0", 0), ("pi/2", pi / 2), ("pi", pi)]:
    # Il modello simbolico rimane disponibile per altri valori.
    qc = modello.assign_parameters({theta: angolo})
    compiled = transpile(qc, sim, seed_transpiler=23)
    job = sim.run(compiled, shots=64, seed_simulator=23)
    counts = job.result().get_counts()
    uno = counts.get("1", 0)
    osservazioni.append(uno)
    p = sin(angolo / 2) ** 2
    print(f"theta={nome:4}  P(1)={p:.2f}  esiti 1={uno}/64")

assert modello.num_parameters == 1
assert osservazioni[0] == 0 and osservazioni[2] == 64
print("Parametri ancora liberi nel modello:", modello.num_parameters)
