# E20_tabella_cnot.py
# Dalla cartella Guida_Qiskit: python esempi/E20_tabella_cnot.py

"""Verifica della CNOT con q0 come controllo e q1 come bersaglio.

L'intero x codifica lo stato di base: il bit i dell'intero è qi.
Le stringhe stampate seguono q1q0 in ingresso e c1c0 in uscita.
"""
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

sim = AerSimulator(max_parallel_threads=1)
tabella = []
for x in range(4):
    qc = QuantumCircuit(2, 2)
    for i in range(2):
        if (x >> i) & 1:
            qc.x(i)
    # q0 controlla: q1 cambia soltanto se q0 vale uno.
    qc.cx(0, 1)
    qc.measure([0, 1], [0, 1])
    compiled = transpile(qc, sim, seed_transpiler=23)
    job = sim.run(compiled, shots=1, seed_simulator=23)
    counts = job.result().get_counts()
    uscita = next(iter(counts))
    attesa = x ^ (2 if x & 1 else 0)
    assert uscita == f"{attesa:02b}"
    tabella.append((f"{x:02b}", uscita))
    print(f"q1q0={x:02b}  c1c0={uscita}")
