# E26_compose.py
# Dalla cartella Guida_Qiskit: python esempi/E26_compose.py

"""compose restituisce normalmente un nuovo circuito.

Con inplace=True modifica invece l'oggetto ricevente e restituisce
None. Il nome assegnato a una variabile non cambia questa regola.
"""
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

base = QuantumCircuit(1)
base.h(0)
fase = QuantumCircuit(1)
fase.z(0)
# Senza inplace, base conserva soltanto la propria H.
composto = base.compose(fase)
print("Istruzioni: base, composto =", len(base), len(composto))
# Con inplace, cambia base. Il valore restituito è None.
ritorno = base.compose(fase, inplace=True)
print("Ritorno di compose(inplace=True):", ritorno)

qc = QuantumCircuit(1, 1)
qc.compose(composto, [0], inplace=True)
qc.h(0)
qc.measure(0, 0)
sim = AerSimulator(max_parallel_threads=1)
compiled = transpile(qc, sim, seed_transpiler=23)
counts = sim.run(compiled, shots=64, seed_simulator=23)
counts = counts.result().get_counts()
print("H, Z, H:", dict(sorted(counts.items())))
assert ritorno is None
assert len(base) == len(composto) == 2
assert counts == {"1": 64}
