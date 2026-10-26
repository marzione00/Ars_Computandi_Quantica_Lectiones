# E37_contratto_oracolo.py
# Dalla cartella Guida_Qiskit: python esempi/E37_contratto_oracolo.py

"""Il contratto di un oracolo

L’ordinamento della stampa è scelto per leggere x e y separatamente. I conteggi nativi, che il test controlla prima della stampa, hanno invece ordine c1 c0. Lo XOR rende invertibile la trasformazione anche quando la funzione classica non lo è.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

def oracolo_identita():
    uf = QuantumCircuit(2, name="Uf")
    # Conserva x in q0 e scrive y XOR x in q1.
    uf.cx(0, 1)
    return uf

uf = oracolo_identita()

# Il banco di prova conosce gli ingressi. Il circuito realizza f(x)=x.
# Le stringhe dei risultati hanno ordine c1 c0, quindi y prima di x.
sim = AerSimulator(max_parallel_threads=1)
verificati = 0
print(" x y | uscita x y")
for x in (0, 1):
    for y in (0, 1):
        qc = QuantumCircuit(2, 2)
        if x:
            qc.x(0)
        if y:
            qc.x(1)
        qc.compose(uf, inplace=True)
        qc.measure([0, 1], [0, 1])
        compilato = transpile(qc, sim, seed_transpiler=23)
        counts = sim.run(compilato, shots=64,
                         seed_simulator=23).result().get_counts()
        attesa = f"{y ^ x}{x}"
        assert counts == {attesa: 64}
        verificati += 1
        print(f" {x} {y} |        {x} {y ^ x}")
assert verificati == 4
