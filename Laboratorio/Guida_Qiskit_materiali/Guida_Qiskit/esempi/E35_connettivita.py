# E35_connettivita.py
# Dalla cartella Guida_Qiskit: python esempi/E35_connettivita.py

"""Una CX fra estremi richiede instradamento su una catena.

I tre qubit fisici permettono interazioni 0-1 e 1-2 in entrambe le
direzioni, ma non 0-2. Un layout iniziale esplicito impedisce di
risolvere il problema scegliendo una mappatura iniziale più comoda.
"""
from qiskit import QuantumCircuit, transpile
from qiskit.quantum_info import Operator

qc = QuantumCircuit(3)
qc.h(0)
qc.cx(0, 2)
collegamenti = [[0, 1], [1, 0], [1, 2], [2, 1]]
fisico = transpile(
    qc, basis_gates=["cx", "rz", "sx", "x"],
    coupling_map=collegamenti, initial_layout=[0, 1, 2],
    routing_method="basic", optimization_level=0,
    seed_transpiler=23,
)
# from_circuit considera anche la permutazione del layout.
equivalente = Operator.from_circuit(fisico).equiv(Operator(qc))

print("Mappa iniziale:", fisico.layout.initial_index_layout())
print("Mappa finale:  ", fisico.layout.final_index_layout())
print(f"Porte CX: {qc.count_ops()['cx']} -> "
      f"{fisico.count_ops()['cx']}")
print("Equivalenza con layout:", equivalente)
assert equivalente
assert fisico.count_ops()["cx"] == 4
# Ogni CX del circuito fisico deve usare un collegamento ammesso.
for istruzione in fisico.data:
    if istruzione.operation.name == "cx":
        coppia = [fisico.find_bit(q).index
                  for q in istruzione.qubits]
        assert coppia in collegamenti
