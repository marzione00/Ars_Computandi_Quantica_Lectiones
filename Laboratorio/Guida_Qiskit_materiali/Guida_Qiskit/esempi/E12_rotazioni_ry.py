# E12_rotazioni_ry.py
# Dalla cartella Guida_Qiskit: python esempi/E12_rotazioni_ry.py

"""Un angolo determina la probabilità

Gli angoli di Qiskit sono espressi in radianti. Applicata a zero, Ry(theta)
produce cos(theta/2)|0> + sin(theta/2)|1>. La probabilità di uno è quindi il
quadrato del seno del semiangolo. Il programma calcola questa previsione classica
accanto al conteggio osservato, mantenendo distinti i due numeri.
"""

from math import pi, sin
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

sim = AerSimulator(max_parallel_threads=1)

# Per ogni angolo costruiamo ed eseguiamo un nuovo circuito.
esperimenti = [("0", 0.0), ("pi/2", pi / 2), ("pi", pi)]
esiti = {}
for nome, theta in esperimenti:
    qc = QuantumCircuit(1, 1)
    qc.ry(theta, 0)
    qc.measure(0, 0)
    compiled = transpile(qc, sim, seed_transpiler=23)
    counts = sim.run(
        compiled, shots=64, seed_simulator=23
    ).result().get_counts()
    esiti[nome] = counts
    p1 = sin(theta / 2) ** 2
    n1 = counts.get("1", 0)
    print(f"theta={nome}: P(1)={p1:.2f}, uno={n1}/64")

assert esiti["0"] == {"0": 64}
assert esiti["pi"] == {"1": 64}
assert all(sum(c.values()) == 64 for c in esiti.values())
