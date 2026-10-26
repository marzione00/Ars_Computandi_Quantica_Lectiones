# E03_istruzioni.py
# Dalla cartella Guida_Qiskit: python esempi/E03_istruzioni.py

"""Le istruzioni contenute nel circuito

Il circuito è una struttura dati Python. I suoi oggetti Qubit identificano fili
logici, senza rappresentare ampiezze accessibili. Aggiungere measure descrive dove
finirà il risultato della misura durante l’esecuzione. Il valore restituito dalla
chiamata di costruzione non è l’esito fisico.
"""

from qiskit import QuantumCircuit

# Queste chiamate modificano una descrizione del circuito.
qc = QuantumCircuit(1, 1)
qc.h(0)
qc.measure(0, 0)

# data contiene istruzioni, non risultati di misura.
nomi = [istruzione.operation.name for istruzione in qc.data]
print("Qubit:", qc.num_qubits)
print("Bit classici:", qc.num_clbits)
print("Istruzioni:", nomi)
assert nomi == ["h", "measure"]
