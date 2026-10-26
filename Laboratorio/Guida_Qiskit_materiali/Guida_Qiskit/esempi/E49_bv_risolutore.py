# E49_bv_risolutore.py
# Dalla cartella Guida_Qiskit: python esempi/E49_bv_risolutore.py

"""Il recupero della stringa nascosta

La fase (-1) elevata a s·x si fattorizza nei contributi dei singoli bit. Le Hadamard finali trasformano il registro dati nello stato di base s. Il confronto con il metodo classico riguarda una interrogazione contro n, senza contare costruzione dell’istanza o simulazione.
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

def risolvi(uf):
    n = uf.num_qubits - 1
    qc = QuantumCircuit(n + 1, n)
    qc.h(range(n))
    qc.x(n)
    qc.h(n)
    # Il segreto non compare fra gli argomenti del risolutore.
    qc.compose(uf, inplace=True)
    qc.h(range(n))
    qc.measure(range(n), range(n))
    sim = AerSimulator(max_parallel_threads=1)
    compilato = transpile(qc, sim, seed_transpiler=23)
    counts = sim.run(compilato, shots=1,
                    seed_simulator=23).result().get_counts()
    bits = next(iter(counts))
    return int(bits, 2), counts

# Soltanto il banco di prova conosce il valore atteso.
# Le tre misure producono c2 c1 c0, cioè la scrittura binaria del segreto.
uf = oracolo_parita(0b110, 3)
trovato, counts = risolvi(uf)
print(f"Conteggi: {counts}")
print(f"Stringa recuperata: {trovato:03b}")
print("Interrogazioni all'oracolo: 1")
assert trovato == 0b110
