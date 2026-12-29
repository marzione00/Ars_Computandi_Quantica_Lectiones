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


def individual_information():
    """Pp. 5–38. Compare the joint counts, both entropy decompositions and the flags."""
    signals = np.array([[1., .6], [0., .8]])
    z_counts = 500*signals**2
    check(z_counts, [[500, 180], [0, 320]])
    check(z_counts[0]/z_counts[0].sum(), [25/34, 9/34])
    z_info = H([.68, .32]) - H([.36, .64])/2
    check(z_info, 1-.68*H([25/34, 9/34]))
    helstrom = np.array([[.9, .1], [.1, .9]])
    check(500*helstrom, [[450, 50], [50, 450]])
    check(mutual(helstrom)-z_info, .09796, .000005)
    check([-.1*log2(.1), -.9*log2(.9)], [.332193, .136803], .0000005)
    # Pp. 15–16. A separate classical erasure channel with random guesses.
    flagged = np.array([[.8, 0.], [0., .8], [.2, .2]])
    guessing = np.array([[1., 0., .5], [0., 1., .5]])
    check(guessing @ flagged, helstrom)
    check(mutual(flagged), .8)
    check(mutual(flagged)-mutual(helstrom), .26900, .000005)
    priors = np.array([.8, .2])
    counts = 1000*helstrom*priors
    check(counts, [[720, 20], [80, 180]])
    check(counts[1, 1]/sum(counts[1]), 9/13)
    check(H(helstrom @ priors)-H([.1, .9]), .35775, .000005)
    avg = signals @ signals.T/2
    check(np.linalg.det(avg), .16)
    check(np.array([1., 1.]) @ avg @ np.array([1., 1.])/2, .74)
    eig = np.array([[2, 1], [1, -2]])/sqrt(5)
    check(eig.T @ avg @ eig, np.diag([.8, .2]))
    check((eig.T @ signals)**2, [[.8, .8], [.2, .2]])
    check(entropy(avg)-mutual(helstrom), .19092, .000005)
    for q in [.3, .7]:
        biased = signals @ np.diag([1-q, q]) @ signals.T
        check(np.linalg.eigvalsh(biased), [.16, .84])
    noisy_chi = H([.26, .74])-H([.1, .9])
    noisy_readout = 1-H([.18, .82])
    check(noisy_chi-noisy_readout, .03783, .000005)
    check(mutual(helstrom)-noisy_readout, .21108, .000005)


def short_codes():
    """Pp. 39–57. Repetition and parity rates include all channel uses."""
    def helstrom(c):
        return (1-sqrt(1-c*c))/2

    for n, err, rate in [(1, .1, .53100), (2, .03352, .39412), (3, .01180, .30249)]:
        e = helstrom(.6**n)
        check([e, (1-H([e, 1-e]))/n], [err, rate], .000005)
    for c, gain in [(.6, -.03610), (.8, .00717)]:
        gram = (1-c*c)*np.eye(4) + c*c*np.ones((4, 4))
        u, v = sqrt(1+3*c*c), sqrt(1-c*c)
        A, B = (u+3*v)/4, (u-v)/4
        root = (A-B)*np.eye(4)+B*np.ones((4, 4))
        check(root @ root, gram)
        s, t = A*A, B*B
        check(s+3*t, 1.)
        check(H([s, t, t, t]), H([s, 1-s])+(1-s)*log2(3))
        check(mutual(root**2)/3, parity_info(c))
        e = helstrom(c)
        check(parity_info(c)-(1-H([e, 1-e])), gain, .000005)
    check(mutual(np.ones((4, 4))/4), 0.)


def finite_bounds():
    """Pp. 67–95. Cross-check the recurrence with exact integer binomial weights."""
    check(1-(7/8)*(6/8), .34375)
    check([.0402+15/256, 2*(.0402+15/256)], [.09879375, .1975875])
    assert .0402+15/256 <= .1 < .0402+16/256
    check([.0001**.5, 1-2*.0001**.5], [.01, .98])
    masses = [.8**1000]
    for k in range(1000):
        masses.append(masses[-1]*(1000-k)/(4*(k+1)))
    check(sum(masses), 1.)
    eps = sum(masses[:150])+sum(masses[251:])
    exact = sum(comb(1000, j)*4**(1000-j) for j in range(1001)
                if j < 150 or j > 250) / 5**1000
    check(eps, exact, 1e-16)
    disturbance = 2*eps + 4*sqrt(eps)
    competing = 4*2**(600-1000*(H([.8, .2])-.1))
    check([disturbance, competing], [.03337325, .0000010024], 5e-9)
    assert disturbance + competing < .033375
    assert 2*(disturbance + competing) < .06675
    check(.95*8-H([.05,.95]), 7.31360, .000005)
    assert 73 < (100*H([.8,.2])+H([.01,.99]))/.99 < 74


def channel_examples():
    """Pp. 103–151. Compare erasure, shared entanglement and Pauli noise."""
    check(1-H([.25,.75]), .18872, .000005)
    check(1-H([.26,.74]), .17325, .000005)
    check(H([3/8, 3/8, 1/4])-H([1/4, 3/4]), .75)
    for arrival, certain, error in [(.75, .84375, 21/256), (.5, .5, 9/32)]:
        counts = [comb(3,j)*arrival**j*(1-arrival)**(3-j) for j in range(4)]
        check([sum(counts[2:]), .75*counts[0]+.5*counts[1]], [certain, error])
    s, h_loss = H([.8,.2]), H([.25,.75])
    check([h_loss+.75*s, h_loss+.25*s, 1.5*s, 1.5*(1-s)],
          [1.35272, .99176, 1.08289, .41711], .000005)
    assert 1.01631 <= 1.5*s-log2(101)/100 < 1.01632
    check(probability(3, 2, .25)[1], .43506, .000005)
    check(probability(100, 75, .25), [.55347, .41524], .000005)
    noise = np.array([[.85, .05], [.05, .05]])
    check(noise.sum(axis=0), [.9, .1])
    check(noise.sum(axis=1), [.9, .1])
    check([-.85*log2(.85), -.15*log2(.05)], [.1992955, .6482892], 5e-8)
    joint = 2-H(noise.ravel())
    separate = 2*(1-H([.9,.1]))
    check([joint, separate, joint-separate], [1.15242, 1.06201, .09041], .000005)
    check([(40*2+60)*.75, (8*2+12)*.75, 20*.75], [105, 21, 15])



if __name__ == "__main__":
    readout()
    packing()
    assistance()
    erasures()
    individual_information()
    short_codes()
    finite_bounds()
    channel_examples()
    print("Modulo 14 / Module 14 · 8/8 OK · 154 slide · 24 lezioni")
