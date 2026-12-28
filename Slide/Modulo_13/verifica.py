"""Modulo 13 | Entanglement come risorsa · Entanglement as a resource.
Python 3.10+ and NumPy. Run locally with python verifica.py.
"""
from math import comb, log2, sqrt
from fractions import Fraction
import numpy as np


def check(x, y, tol=1e-12):
    np.testing.assert_allclose(x, y, rtol=0, atol=tol)


def h(p):
    return -sum(t*log2(t) for t in (p, 1-p) if t > 0)


def stats(n, m, p=Fraction(1, 5)):
    """Mean per block, success for at least m, optimal dilution fidelity.
    Compute probabilities exactly with the common denominator b**n.
    """
    assert 0 <= p <= Fraction(1, 2) and 0 <= m <= n
    a, b = p.numerator, p.denominator
    left = 2**m
    mean = success = fidelity = 0
    for k in range(n+1):
        dim = comb(n, k)
        weight = a**k * (b-a)**(n-k)
        mass = dim * weight
        pairs = dim.bit_length()-1
        mean += mass * pairs
        if pairs >= m:
            success += mass
        used = min(left, dim)
        fidelity += used * weight
        left -= used
    assert left == 0
    return tuple(x/b**n for x in (mean, success, fidelity))


def protocols():
    I = np.eye(2)
    X = I[::-1]
    Z = np.diag([1., -1.])
    H = np.array([[1., 1.], [1., -1.]])/sqrt(2)
    CNOT = np.eye(4)[[0, 1, 3, 2]]
    bell = np.array([1., 0., 0., 1.])/sqrt(2)
    xx = np.kron(H, H)
    check((xx @ bell)**2, [.5, 0, 0, .5])
    check(np.diag(xx @ np.diag([.5, 0, 0, .5]) @ xx.T), [.25]*4)
    coeff = np.array([[2, 2], [1, -1]])/sqrt(10)
    check(coeff @ coeff.T, np.diag([.8, .2]))
    check(h(.2), .7219280948873623)
    s = np.array([.6, .8])
    state = np.kron(H, np.eye(4)) @ np.kron(CNOT, I) @ np.kron(s, bell)
    branches = state.reshape((4, 2))
    check(branches[3], [-.4, .3])
    decoder = np.kron(H, I) @ CNOT
    for i, v in enumerate(branches):
        x, y = divmod(i, 2)
        A, B = (Z if x else I), (X if y else I)
        check(v @ v, .25)
        check(A @ B @ (2*v), s)
        check(decoder @ np.kron(B @ A, I) @ bell, (-1)**(x*y) * np.eye(4)[i])
        check(decoder @ np.kron(A @ B, I) @ bell, np.eye(4)[i])
        check((decoder @ np.kron(B @ A @ Z, I) @ bell)**2, np.eye(4)[i ^ 2])
    check(branches.T @ branches, I/2)


def measurements():
    lambdas = np.array([.8, .2])
    filt = np.array([[.5, 1.], [sqrt(.75), 0.]])
    check((filt**2).sum(axis=0), [1, 1])
    check(filt**2 @ lambdas, [.4, .6])
    check(lambdas * np.array([.75, 1.])/.8, [.75, .25])
    weights = np.kron(lambdas, lambdas)
    K = np.array([[.5, 1, 0, 0], [.5, 0, 1, 0],
                  [.25, 0, 0, 1], [sqrt(7)/4, 0, 0, 0]])
    check((K**2).sum(axis=0), np.ones(4))
    prob = K**2 @ weights
    check(prob, [.32, .32, .08, .28])
    for op, pr in zip(K[:3], prob[:3]):
        check(np.sort(weights * op**2 / pr), [0, 0, .5, .5])
    check([weights[1:3].sum(), 1-.6**2, sum(prob[:3])], [.32, .64, .72])
    check(sum(prob[:3]), 2*(1-weights[0]))
    for d, length in [(3, 2), (6, 4), (7, 4), (8, 8)]:
        effects = np.array([[float((i-j) % d < length)/length
                             for i in range(d)] for j in range(d)])
        check(effects.sum(axis=0), np.ones(d))
        check(effects @ (np.ones(d)/d), np.ones(d)/d)


def blocks():
    # Small blocks, independently enumerate all binary strings.
    for n in range(1, 11):
        freq = [i.bit_count() for i in range(2**n)]
        dims = [comb(n, k) for k in freq]
        weights = [.8**(n-k)*.2**k for k in freq]
        ordered = np.sort(weights)[::-1]
        for m in range(n+1):
            mean = sum((d.bit_length()-1)*w for d, w in zip(dims, weights))
            success = sum(w for d, w in zip(dims, weights) if d >= 2**m)
            check(stats(n, m), [mean, success, sum(ordered[:2**m])])
    check(stats(2, 1), [.32, .32, .8])
    check(stats(4, 2), [1.1776, .5888, .7168])
    # P. 77. Dividere prima di arrotondare / Divide before rounding.
    block_mean = stats(8, 1)[0]
    check(block_mean, 3.24100096)
    check(block_mean/8, .40512512)
    check(block_mean/8, .40513, .000005)
    check(stats(4, 3)[2], .896)
    check(stats(5, 2)[:2], [1.6, .672])
    check(stats(10, 5)[1], .6241861632)
    check(stats(10, 6)[1], .3221225472)
    check(stats(100, 55)[:2], [67.55346, .95309], .000005)
    assert int(-100*log2(.8)) == 32
    for n, m, f in [(10, 8, .91268), (10, 9, .98042), (20, 16, .91688),
                    (20, 17, .96300), (100, 72, .67688), (100, 80, .94589),
                    (100, 84, .98802), (100, 85, .99198)]:
        check(stats(n, m)[2], f, .000005)
    check(log2(comb(100, 20)), 68.86075, .000005)
    check(10000*h(.15)-log2(10001)-1, 6084.12, .005)
    check((100*h(.2)+h(.99))/.99, 73.00364, .000005)
    check(stats(100, 40)[1], .99914, .000005)
    check(h(.2)/h(.25), .88987, .000005)
    check(h(.25)/h(.2), 1.12377, .000005)
    assert comb(1000, 191) < 2**700 <= comb(1000, 192)
    filled = sum(comb(843, k) for k in range(225))
    assert filled < 2**700 < filled+comb(843, 225)
    p = stats(1000, 700)[1]
    f = stats(843, 700, Fraction(1, 4))[2]
    check([p, f, p*f], [.74781, .86443, .64643], .000005)
    check(2-h(.1), 1.53100, .000005)
    pk = np.array([comb(3, k)*.75**k*.25**(3-k) for k in range(4)])
    check([sum(pk[2:]), 2*np.arange(4) @ pk], [.84375, 4.5])
    print("n=1000 -> 843 | P = %.8f | F = %.8f | P F = %.8f" % (p, f, p*f))


if __name__ == "__main__":
    protocols()
    measurements()
    blocks()
    print("Modulo 13 / Module 13 · OK")
