"""Modulo 14 / Module 14. Verifiche numeriche / Numerical checks.
Run with Python 3.10+ and NumPy. No network or user data required.
"""
from math import comb, log2, prod, sqrt
from itertools import product
import numpy as np


def check(x, y, tol=1e-12):
    np.testing.assert_allclose(x, y, atol=tol, rtol=0)


def H(prob):
    return -sum(x * log2(x) for x in prob if x > 0)


def entropy(rho):
    vals = np.linalg.eigvalsh(rho)
    check(vals.sum(), 1)
    assert min(vals) >= -1e-12
    return H(vals[vals > 1e-13])


def ket(v):
    return np.outer(v, np.conjugate(v))


def mutual(P):
    """Uniform input. Columns of P are conditional output distributions."""
    check(P.sum(axis=0), np.ones(P.shape[1]))
    return H(P.mean(axis=1)) - np.mean([H(p) for p in P.T])


def parity_info(c):
    """Direct state construction and orthogonalization for pp. 45–57."""
    if c == 1:
        return 0.
    alphabet = np.array([[1., 0.], [c, sqrt(1-c*c)]])
    words = [(a, b, a ^ b) for a, b in product(range(2), repeat=2)]
    V = np.array([np.kron(np.kron(alphabet[i], alphabet[j]), alphabet[k])
                  for i, j, k in words]).T
    G = V.T @ V
    check(G, (1-c*c)*np.eye(4) + c*c*np.ones((4, 4)))
    val, basis = np.linalg.eigh(G)
    U = V @ basis @ np.diag(1/np.sqrt(val)) @ basis.T
    check(U.T @ U, np.eye(4))
    P = (U.T @ V)**2
    return mutual(P)/3


def probability(n, k, loss):
    """Probability of enough rows and of unique recovery, pp. 134–142."""
    assert 1 <= k <= n and 0 <= loss <= 1
    enough = recovered = 0.
    for j in range(k, n+1):
        mass = comb(n, j) * (1-loss)**j * loss**(n-j)
        independent = prod(1-2**(i-j) for i in range(k))
        enough += mass
        recovered += mass * independent
    return enough, recovered


def readout():
    V = np.array([[1., .6], [0., .8]])
    U = np.array([[3., 1.], [-1., 3.]])/sqrt(10)
    check(U.T @ U, np.eye(2))
    check(mutual(V**2), .43304, .000005)
    check(mutual((U.T @ V)**2), .53100, .000005)
    rho = V @ V.T/2
    check(rho, [[.68, .24], [.24, .32]])
    check(entropy(rho), .7219280948873623)
    check(entropy(V @ np.diag([.7, .3]) @ V.T), .63431, .000005)
    mixed = [.8*ket(x) + .1*np.eye(2) for x in V.T]
    check(entropy(sum(mixed)/2)-entropy(mixed[0]), .35775, .000005)
    check(mutual(np.array([np.diag(U.T @ s @ U) for s in mixed]).T), .31992, .000005)
    check(3*.1**2*.9 + .1**3, .028)
    check((1-sqrt(1-.6**6))/2, .01180, .000005)
    # pp. 53–54. The four messages are uniform, so H(Y) = 2.
    for c, expected in ((.6, .51529), (.8, 1.14428)):
        conditional = 2 - 3*parity_info(c)
        assert round(conditional, 5) == expected
    check([parity_info(c) for c in [0, .6, .8, 1]], [2/3, .49490, .28524, 0], .000005)


def packing():
    ops = [np.diag([1., 1., 0., 0.]), np.diag([0., 1., 1., 0.])]
    inv = np.diag([1., 1/sqrt(2), 1., 0.])
    effects = [inv @ A @ inv for A in ops]
    check(sum(effects) + np.diag([0., 0., 0., 1.]), np.eye(4))
    for op, effect in zip(ops, effects):
        check(np.trace(effect @ op/2), .75)
    check([.0402+(m-1)/256 for m in (8, 16, 17)], [.06754375, .09879375, .1027])
    # P. 71. Percentuale arrotondata per eccesso / Round the bound upwards.
    percent = 100*(.0402 + 4*(8-1)/1024)
    check(percent, 6.754375)
    check(np.ceil(percent*1000)/1000, 6.755)
    outside = sum(comb(1000, j)*4**(1000-j) for j in range(1001)
                  if not 150 <= j <= 250) / 5**1000
    check(outside, .00006903606882216191)
    chi = H([.8, .2])
    noise = 2*outside + 4*sqrt(outside)
    competitors = 4*2**(600-1000*(chi-.1))
    assert noise+competitors < .033375
    check(.99*80-H([.01,.99]), 79.119206864104, 1e-10)
    check((15+H([.01,.99]))/.99, 15.23312437969, 1e-10)
    check((100*chi+H([.01, .99]))/.99, 73.00364, .000005)
    print("HSW · n=1000, R=0.6 · mean error bound", noise+competitors)


def assistance():
    for p in [.2, .5]:
        phi = np.array([sqrt(1-p), 0, 0, sqrt(p)])
        ref = np.diag([1-p, p])
        joint = np.zeros((6, 6))
        joint[:4, :4] = .75*ket(phi)
        joint[4:, 4:] = .25*ref
        out = np.diag([.75*(1-p), .75*p, .25])
        check(entropy(ref)+entropy(out)-entropy(joint), 1.5*entropy(ref))
    I = np.eye(2)
    X, Y, Z = I[::-1], np.array([[0, -1j], [1j, 0]]), np.diag([1, -1])
    bell = np.array([1., 0., 0., 1.])/sqrt(2)
    signals = [ket(np.kron(I, A) @ bell) for A in (I, X, Y, Z)]
    check(sum(signals), np.eye(4))
    noisy = .8*signals[0] + .05*np.eye(4)
    check(2-entropy(noisy), 1.15242, .000005)
    check(.75**20, .0031712, .00000005)


def erasures():
    check(3*.75**2*.25+.75**3, .84375)
    check((9/64)/2+(1/64)*.75, 21/256)
    # Exhaust all 64 binary 3-by-2 matrices and all 8 survival patterns.
    recovered = 0
    for data in product((0, 1), repeat=6):
        G = np.array(data).reshape(3, 2)
        for mask in product((False, True), repeat=3):
            A = G[list(mask)]
            words = {tuple((A @ u) % 2) for u in product((0, 1), repeat=2)}
            if len(words) == 4:
                recovered += .75**sum(mask)*.25**(3-sum(mask))/64
    check(recovered, probability(3, 2, .25)[1])
    for n, k, answer in [(5, 3, .51843), (10, 6, .62465), (20, 12, .78833),
                         (50, 30, .96049), (100, 60, .99746), (100, 75, .41524),
                         (100, 80, .08968)]:
        check(probability(n, k, .25)[1], answer, .000005)


if __name__ == "__main__":
    readout()
    packing()
    assistance()
    erasures()
    print("Modulo 14 / Module 14 · OK")
