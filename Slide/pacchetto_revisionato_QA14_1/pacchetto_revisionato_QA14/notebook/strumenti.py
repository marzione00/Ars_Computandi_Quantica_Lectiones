import numpy as np

ket0 = np.array([1.0+0j, 0.0+0j])
ket1 = np.array([0.0+0j, 1.0+0j])
I2 = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
Y = np.array([[0, -1j], [1j, 0]], dtype=complex)
Z = np.array([[1, 0], [0, -1]], dtype=complex)
H = (1/np.sqrt(2))*np.array([[1, 1], [1, -1]], dtype=complex)

def norma(psi):
    return np.vdot(psi, psi).real

def normalizza(psi):
    n = np.sqrt(norma(psi))
    if n == 0:
        raise ValueError('vettore nullo')
    return psi / n

def probabilita(psi):
    return np.abs(psi)**2

def proiettore(psi):
    psi = np.asarray(psi, dtype=complex)
    return np.outer(psi, np.conjugate(psi))

def valore_atteso(A, psi):
    return np.vdot(psi, A @ psi)

def is_unitaria(U, tol=1e-10):
    U = np.asarray(U, dtype=complex)
    return np.allclose(U.conj().T @ U, np.eye(U.shape[0]), atol=tol)
