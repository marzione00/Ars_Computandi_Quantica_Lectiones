# E42_deutsch_oracoli.py
# Dalla cartella Guida_Qiskit: python esempi/E42_deutsch_oracoli.py

"""Una costruzione per tutti gli oracoli

L’identità f(x)=f(0) XOR ((f(0) XOR f(1)) AND x) porta direttamente a una X e a una CNOT facoltative. Il banco di prova conosce la tabella per controllare il costruttore. Il risolutore dell’esempio successivo riceve soltanto il circuito risultante.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

def oracolo(f0, f1):
    uf = QuantumCircuit(2, name="Uf")
    # f(x) = f0 XOR ((f0 XOR f1) AND x).
    if f0:
        uf.x(1)
    if f0 ^ f1:
        uf.cx(0, 1)
    return uf

# Costruiamo ogni oracolo e ne controlliamo tutti gli ingressi della base.
# Il test comprende y=1, per verificare il contratto completo dello XOR.
sim = AerSimulator(max_parallel_threads=1)
verificati = 0
for f0, f1 in [(0, 0), (0, 1), (1, 0), (1, 1)]:
    uf = oracolo(f0, f1)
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
            counts = sim.run(compilato, shots=8,
                             seed_simulator=23).result().get_counts()
            fx = f1 if x else f0
            assert counts == {f"{y ^ fx}{x}": 8}
            verificati += 1
    print(f"Tabella {f0}{f1}: 4 ingressi verificati")
print(f"Totale: {verificati}/16")
