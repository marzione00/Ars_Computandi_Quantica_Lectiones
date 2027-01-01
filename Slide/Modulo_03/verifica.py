"""Modulo 03. Porte, correlazioni e fase relativa. Python 3 e NumPy."""
import numpy as np


def verify():
    count = 0

    def check(page, value, expected):
        nonlocal count
        np.testing.assert_allclose(value, expected, atol=1e-12, rtol=0,
                                   err_msg=f"Modulo 03, p. {page}")
        count += 1

    zero = np.array([1., 0.])
    x = np.array([[0, 1], [1, 0]])
    z = np.diag([1, -1])
    h = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
    check(35, h @ z @ h, x)
    u = np.eye(4)[:, [0, 1, 3, 2]]
    for a in range(2):
        for b in range(2):
            check(59, u @ np.eye(4)[2*a+b], np.eye(4)[2*a+(a ^ b)])
    bell = u @ np.kron(h @ zero, zero)
    check(66, abs(bell)**2, [.5, 0, 0, .5])
    coeff = bell.reshape(2, 2)
    check(66, coeff @ coeff.conj().T, np.eye(2)/2)
    # p. 120. Four zero answers admit both a constant and a balanced function.
    tables = [np.zeros(8), np.repeat([0, 1], 4)]
    check(120, tables[0][:4], tables[1][:4])
    check(120, [sum(t) for t in tables], [0, 4])
    # p. 166. The first wire carries the state on p. 321 of Module 02.
    state = np.array([2, 1j]) / np.sqrt(5)
    result = u @ np.kron(state, zero)
    check(166, result, np.array([2, 0, 0, 1j]) / np.sqrt(5))
    check(166, np.angle(result[3] / result[0]), np.pi/2)
    check(166, np.vdot(result, result), 1)
    print(f"Modulo 03 · {count} controlli / checks OK")


if __name__ == "__main__":
    verify()
