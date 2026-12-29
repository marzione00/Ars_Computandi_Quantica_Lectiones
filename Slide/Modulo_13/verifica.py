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


def local_states():
    """Pp. 10–17, 43–48. Check spectra, phases and the two deterministic branches."""
    C = np.array([[2, 2], [1, -1]])/sqrt(10)
    check(C.T @ C, np.array([[5, 3], [3, 5]])/10)
    check(np.linalg.eigvalsh(C.T @ C), [.2, .8])
    check([h(.01), h(.25), h(.25)-h(.2), 2*h(.2)],
          [.08079, .81128, .08935, 1.44386], .000005)
    eta = np.array([[0, sqrt(3)], [1j, 0]])/2
    X = np.eye(2)[::-1]
    check(eta @ eta.conj().T, np.diag([.75, .25]))
    check(np.diag([1, -1j]) @ eta @ X.T, np.diag(np.sqrt([.75, .25])))
    pair = np.diag(np.sqrt([.8, .2]))
    swapped = X @ pair @ X
    check(pair.T @ pair + swapped.T @ swapped, np.eye(2))
    for op, correction in [(pair, np.eye(2)), (swapped, X)]:
        branch = op / sqrt(2)
        check(np.linalg.norm(branch)**2, .5)
        check(correction @ branch @ correction.T / sqrt(.5), pair)
    check(.4*np.eye(2)/2 + .6*np.diag([1, 0]), pair.T @ pair)
    check(np.cumsum([.50, .25, .25])-np.cumsum([.45, .40, .15]), [.05, -.10, 0])
    check(np.array([.8*.375, .2])/.5, [.6, .4])


def coherent_branches():
    """Pp. 27–32 and 51–68. Check relative phases and the conditional state."""
    # The message register is retained. A minus sign only on 11 is observable.
    decoder = np.kron(np.array([[1, 1], [1, -1]])/sqrt(2), np.eye(2))
    decoder = decoder @ np.eye(4)[[0, 1, 3, 2]]
    X, Z = np.eye(2)[::-1], np.diag([1, -1])
    bell = np.array([1., 0, 0, 1])/sqrt(2)
    coherent = sum(np.kron(np.eye(4)[i], decoder @ np.kron(U, np.eye(2)) @ bell)
                   for i, U in [(0, np.eye(2)), (3, Z @ X)])/sqrt(2)
    check(coherent, (np.eye(16)[0]+np.eye(16)[15])/sqrt(2))
    s = np.array([.6, .8])
    corrected = np.zeros((4, 4, 2))
    for x in range(2):
        for y in range(2):
            A, B = (Z if x else np.eye(2)), (X if y else np.eye(2))
            corrected[2*x+y, 2*x+y] = A @ B @ B @ A @ s/2
    reordered = corrected.reshape(2, 2, 2, 2, 2).transpose(0, 2, 1, 3, 4)
    check(reordered.ravel(), np.kron(np.kron(bell, bell), s))
    attempts = np.array([.6**2, 2*.4*.6, .4**2])
    check([sum(attempts[1:]), attempts @ np.arange(3)], [.64, .8])
    amplitudes = np.kron(np.sqrt([.8, .2]), np.sqrt([.8, .2]))
    middle = np.diag([0, 1, 1, 0]) @ np.diag(amplitudes)
    check(np.linalg.norm(middle)**2, .32)
    cnot = np.eye(4)[[0, 1, 3, 2]]
    decoded = cnot @ middle @ cnot.T / sqrt(.32)
    check(decoded, np.kron(np.eye(2)/sqrt(2), np.diag([0, 1])))
    check(bell @ np.diag([.5, 0, 0, .5]) @ bell, .5)
    check(log2(6)-log2(4), .58496, .000005)


def finite_blocks():
    """Pp. 71–119. Compare yields, exact costs, thresholds and fidelity."""
    pk = np.array([comb(4, k)*.2**k*.8**(4-k) for k in range(5)])
    after = pk @ [log2(comb(4, k)) for k in range(5)]
    count_loss = -pk @ np.log2(pk)
    check(after+count_loss, 4*h(.2))
    check([after, count_loss, after-stats(4, 2)[0]],
          [1.26745, 1.62026, .08985], .000005)
    check([stats(5, 3)[1], stats(1000, 1)[0]/1000], [.256, .71556], .000005)
    for m, target in [(50, .97467), (55, .95309), (56, .91956),
                      (60, .87149), (65, .63791)]:
        check(stats(100, m)[1], target, .000005)
    for m, first in [(40, 9), (55, 14), (56, 15)]:
        assert comb(100, first-1) < 2**m <= comb(100, first)
        mass = sum(comb(100, k)*4**(100-k) for k in range(first, 101-first))
        check(stats(100, m)[1], mass/5**100)
    assert stats(100, 55)[1] >= .95 > stats(100, 56)[1]
    assert 2**32 * 4**100 <= 5**100 < 2**33 * 4**100
    # Same retained mass, different operational tasks (pp. 91–96).
    psi = np.array([.8, .4, .4, .2])
    truncated = np.array([.8, .4, 0., 0.])
    q = truncated @ truncated
    check([(psi @ (truncated/sqrt(q)))**2, (psi @ truncated)**2], [.8, .64])
    check(np.array([.4096, .1024, .0256])/.896, np.array([16, 4, 1])/35)
    assert sum(comb(20, k) for k in range(7)) == 60460
    added = (2**16-60460)*.8**13*.2**7
    check([stats(20, 16)[2]-added, added], [.91331, .00357], .000005)
    assert stats(100, 84)[2] < .99 <= stats(100, 85)[2]
    assert stats(10, 8)[2] < .95 <= stats(10, 9)[2]
    check([.16/(10000*.05**2), .32+.68/2, .99*75-h(.99)-100*h(.2)],
          [.0064, .66, 1.97640], .000005)


def communication():
    """Pp. 123–133. Resource costs, noisy dense coding and flagged erasures."""
    assert 843*83 <= 700*100 < 844*83
    check(np.array([842, 843, 844])*.83, [698.86, 699.69, 700.52])
    terms = [-p*log2(p) for p in (.1, .9)]
    check(terms, [.332193, .136803], .0000005)
    channel = .9*np.eye(4) + .1*np.eye(4)[[2, 3, 0, 1]]
    joint = channel/4
    rows, cols = np.nonzero(joint)
    independent = np.outer(joint.sum(axis=1), joint.sum(axis=0))
    check(sum(joint[i,j]*log2(joint[i,j]/independent[i,j])
              for i,j in zip(rows, cols)), 2-sum(terms))
    arrivals = np.array([comb(4, k)*.75**k*.25**(4-k) for k in range(5)])
    check([arrivals[3], 2*np.arange(5) @ arrivals, arrivals[4]], [.421875, 6, 81/256])



if __name__ == "__main__":
    protocols()
    measurements()
    blocks()
    local_states()
    coherent_branches()
    finite_blocks()
    communication()
    print("Modulo 13 / Module 13 · 7/7 OK · 136 slide · 24 lezioni")
