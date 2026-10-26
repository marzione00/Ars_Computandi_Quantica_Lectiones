# E38_oracolo_due_volte.py
# Dalla cartella Guida_Qiskit: python esempi/E38_oracolo_due_volte.py

"""Due applicazioni dello stesso oracolo

Per una funzione booleana fissata, la trasformazione (x,y) in (x,y XOR f(x)) è un’involuzione. Il test sui valori della base controlla la permutazione implementata dalla Toffoli. Per una porta arbitraria, misurare soltanto la base non basterebbe a escludere errori di fase.
"""

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

def oracolo_and():
    uf = QuantumCircuit(3, name="AND")
    # q0 e q1 restano invariati; q2 riceve lo XOR.
    uf.ccx(0, 1, 2)
    return uf

uf = oracolo_and()
doppio = QuantumCircuit(3)
doppio.compose(uf, inplace=True)
doppio.compose(uf, inplace=True)

# Ripetere lo stesso oracolo cancella lo XOR aggiunto alla prima chiamata.
# Prepariamo tutti gli otto stati della base per controllare l'identità.
sim = AerSimulator(max_parallel_threads=1)
verificati = 0
for ingresso in range(8):
    qc = QuantumCircuit(3, 3)
    for i in range(3):
        if (ingresso >> i) & 1:
            qc.x(i)
    qc.compose(doppio, inplace=True)
    qc.measure(range(3), range(3))
    compilato = transpile(qc, sim, seed_transpiler=23)
    counts = sim.run(compilato, shots=16,
                     seed_simulator=23).result().get_counts()
    assert counts == {f"{ingresso:03b}": 16}
    verificati += 1
print(f"Ingressi verificati: {verificati}/8")
print("Due chiamate: il registro torna all'ingresso.")
