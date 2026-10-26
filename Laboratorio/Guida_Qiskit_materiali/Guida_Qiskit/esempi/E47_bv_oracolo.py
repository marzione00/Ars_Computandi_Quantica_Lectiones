# E47_bv_oracolo.py
# Dalla cartella Guida_Qiskit: python esempi/E47_bv_oracolo.py

"""La parità come circuito reversibile

Il costruttore conosce il segreto perché genera l’istanza del problema. Questa conoscenza resta nel banco di prova. I controlli sono q1 e q2 per la maschera 110, dato che il bit i della maschera corrisponde al qubit i.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

def oracolo_parita(segreto, n):
    uf = QuantumCircuit(n + 1, name="Uf")
    # Il bit i del segreto seleziona il controllo q_i.
    for i in range(n):
        if (segreto >> i) & 1:
            uf.cx(i, n)
    return uf

# Esempio di contratto con y=1, che evita di confondere XOR e assegnazione.
n, segreto, x, y = 3, 0b110, 0b101, 1
qc = QuantumCircuit(n + 1, n + 1)
for i in range(n):
    if (x >> i) & 1:
        qc.x(i)
if y:
    qc.x(n)
qc.compose(oracolo_parita(segreto, n), inplace=True)
qc.measure(range(n + 1), range(n + 1))
sim = AerSimulator(max_parallel_threads=1)
compilato = transpile(qc, sim, seed_transpiler=23)
counts = sim.run(compilato, shots=64,
                 seed_simulator=23).result().get_counts()
print("Ingresso: y=1, x=101")
print(f"Conteggi y x2 x1 x0: {dict(sorted(counts.items()))}")
print("Uscita:   y=0, x=101")
assert counts == {'0101': 64}
