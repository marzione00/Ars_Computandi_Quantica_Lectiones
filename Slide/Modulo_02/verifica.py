"""Esempi del Modulo 02 / Module 02 worked examples. Python 3, NumPy."""
from math import exp, pi, sqrt
import numpy as np


def verify():
    count = 0

    def check(pages, actual, expected, tolerance=1e-12):
        nonlocal count
        np.testing.assert_allclose(actual, expected, atol=tolerance, rtol=0,
                                   err_msg=f"Modulo 02, pp. {pages}")
        count += 1

    z = 3 - 2j
    check("16", z * z.conjugate(), 13)
    check("26", np.angle(1 - 1j * sqrt(3)), -pi / 3)
    h = np.array([[3, 1 + 1j], [1 - 1j, 2]])
    check("104–105", np.linalg.eigvalsh(h), [1, 4])
    u = np.array([1 + 1j, 1]) / sqrt(3)
    check("126", h @ u, 4 * u)
    proj = np.outer(u, u.conj())
    check("126–130", proj @ proj, proj)
    check("130", 4 * proj + (np.eye(2) - proj), h)

    values, weights = np.array([0, 2, 5]), np.array([4, 6, 2]) / 12
    mean = weights @ values
    check("231", mean, 11 / 6)
    check("234", weights @ (values ** 2), 37 / 6)
    check("234", weights @ (values - mean) ** 2, 101 / 36)
    events = 1000 * np.array([.02, .98]) * [.9, .05]
    check("269", events, [18, 49])
    check("270", events / events.sum(), [18 / 67, 49 / 67])
    check("314", (1 - .003) ** 1000, .04956308, 5e-9)
    check("314", 1 - exp(-1000 * .003), .95021, 5e-6)

    a = np.array([.6, .8j])
    v = np.array([2, 1j]) / sqrt(5)
    for state in (a, v):
        check("69, 321", np.vdot(state, state), 1)
        check("321–324", np.angle(state[1] / state[0]), pi / 2)
    x = np.array([[0, 1], [1, 0]])
    y = np.array([[0, -1j], [1j, 0]])
    z_axis = np.diag([1, -1])
    for axis, mean, probability in zip((z_axis, x, y), (.6, 0, .8), (.8, .5, .9)):
        check("400–402", np.vdot(v, axis @ v), mean)
        _, basis = np.linalg.eigh(axis)
        check("400–402", abs(np.vdot(basis[:, 1], v)) ** 2, probability)

    for gamma in (0, .5, 1):
        # Rows label the system, columns the environment (00, 01, 10, 11).
        amplitudes = np.array([[1, 0], [gamma, sqrt(1 - gamma ** 2)]]) / sqrt(2)
        rho = amplitudes @ amplitudes.conj().T
        check("470–474", rho, np.array([[1, gamma], [gamma, 1]]) / 2)
    print(f"Modulo 02 · {count} controlli / checks OK")


if __name__ == "__main__":
    verify()
