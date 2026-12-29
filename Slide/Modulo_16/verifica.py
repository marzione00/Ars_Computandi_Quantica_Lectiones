#!/usr/bin/env python3
"""Modulo 16 · Riproduce gli esempi con Python 3 e NumPy.
Module 16 · Reproduce the worked examples with Python 3 and NumPy.

Avvio / Run: python verifica.py
"""

from itertools import product
from math import ceil, log2, sqrt
import numpy as np


def check(value, expected, tol=1e-10):
    np.testing.assert_allclose(value, expected, atol=tol, rtol=0)


def entropy(spectrum):
    """Entropia in bit / Entropy in bits."""
    return -sum(p * log2(p) for p in spectrum if p > 1e-14)


def h(p):
    return entropy((p, 1-p))


def circuits():
    eye = np.eye(2)
    x = eye[::-1]
    z = np.diag([1, -1])
    had = np.array([[1, 1], [1, -1]]) / sqrt(2)
    cx = np.eye(4)[[0, 1, 3, 2]]
    bell = cx @ np.kron(had, eye) @ np.eye(4)[0]
    check(bell, np.array([1, 0, 0, 1]) / sqrt(2))
    psi = np.array([0.6, 0.8j])
    before = np.kron(psi, bell)
    branches = (np.kron(np.kron(had, eye) @ cx, eye) @ before).reshape(4, 2)
    for a, b in product(range(2), repeat=2):
        i = 2*a + b
        xa, za = (x if b else eye), (z if a else eye)
        encoded = np.kron(xa @ za, eye) @ bell
        decoded = np.kron(had, eye) @ cx @ encoded
        check(decoded, (-1)**(a*b) * np.eye(4)[i])
        prob = np.vdot(branches[i], branches[i]).real
        check(prob, 0.25)
        check(za @ xa @ branches[i] / sqrt(prob), psi)
    print("01  Codifica superdensa e teletrasporto / Dense coding and teleportation  OK")


# Colonne D, T, S in coordinate C, Q, E / Columns D, T, S in C, Q, E coordinates.
D, T, S = np.array([[0, -1, 1], [-2, 1, -1], [2, -1, -1]])
M = np.column_stack((D, T, S))
lhs = np.array([[1, 2, 0], [0, 1, 1], [1, 1, 1]])


def conversions():
    for net, counts in [([2, -4, 0], [3, 1, 2]), ([10, -7, -3], [2, 0, 5])]:
        check(np.linalg.solve(M, net), counts)
        c, q, e = net
        check(np.array([-c-2*q, -c-q-e, -q-e])/2, counts)
    check(lhs @ M, -2*np.eye(3)[:, [0, 2, 1]])
    print("02  Conversioni / Conversions  OK")


def bits(n, m, q):
    """n usi, m coppie consumabili / n uses, m available pairs."""
    if not (0 <= q <= n and m >= 0):
        raise ValueError((n, m, q))
    return min(n + m - q, 2*(n-q))


def ideal():
    for n, m, q, optimum in [(100, 40, 30, 110), (100, 40, 85, 30), (64, 18-6, 24, 52)]:
        check(bits(n, m, q), optimum)
    # Enumerazione esplicita degli usi densi / Enumerate possible dense uses.
    for q, m in product(range(101), repeat=2):
        best = max(2*d + (100-q-d) for d in range(min(m, 100-q)+1))
        check(best, bits(100, m, q))
    for n, m, q, target, pairs, uses in [(100, 40, 30, 120, 50, 110), (64, 12, 24, 55, 15, 67)]:
        check(next(k for k in range(n+1) if bits(n, k, q) >= target), pairs)
        check(next(k for k in range(q, q+target+1) if bits(k, m, q) >= target), uses)
        check(q + max(ceil(target/2), target-m), uses)
    print("03  Canale ideale / Ideal channel  b_max = 110, m_min = 50, n_min = 110")


def father(c, b, f):
    return np.array([c, b/2, -f/2])


def assisted():
    start = father(.3, .9, .3)
    check(lhs @ start, [1.2, .3, .6])
    for step, target in [(.10, [.5, .25, -.15]), (.15, [.6, .15, -.15])]:
        check(start + step*(D+S), target)
        check(lhs @ (start - target), [2*step, 2*step, 0])
    print("04  Protocollo assistito / Assisted protocol  OK")


def erasure():
    # Tutti i vincoli usano lo stesso parametro / All bounds share the same parameter.
    for p, lam, rates in [
        (.25, .6, [.3, .45, -.15]), (.25, .6, [.3, .3, 0]),
        (.25, .76, [.3, .51, -.25]), (.25, 1, [.3, .6, -.4]),
        (.2, .6, [.32, .36, 0]), (.2, .6, [.32, .48, -.12])
    ]:
        bound = np.array([(1-p)*(1+lam), (1-2*p)*lam, 1-p-p*lam])
        start = father((1-p)*(1-lam), 2*(1-p)*lam, 2*p*lam)
        check(lhs @ start, bound)
        check(np.minimum(bound - lhs @ rates, 0), 0)
    check(father(.18, 1.14, .38)+.06*S, [.30, .51, -.25])
    # Q+E impone lambda >= 1, C+Q+E impone lambda <= 0.
    # Q+E requires lambda >= 1, C+Q+E requires lambda <= 0.
    _, y, z = lhs @ [.25, .5, 0]
    check([y/.5, (.75-z)/.25], [1, 0])
    print("05  Cancellazione / Erasure  OK")


def dephasing():
    t = .1
    for a, gain in [(0, 0), (.1, .008190), (.2, .00574), (.25, .004200), (.5, 0)]:
        off = (1-2*a)*sqrt(t*(1-t))
        env = np.array([[1-t, off], [off, t]])
        eig = np.linalg.eigvalsh(env)
        check(eig[0], (1-sqrt(1-16*t*(1-t)*a*(1-a)))/2)
        joint = h(a) - entropy(eig)
        time = h(a)*(1-h(t))
        check(joint-time, gain, 5e-6)
        if a == .1:
            check(np.linalg.det(env), .0324)
            check([1-h(a), joint, time], [.531004, .257229, .249039], 6e-7)
            check(100*(joint/time-1), 3.29, .005)
            # P. 89. Tassi non arrotondati / Unrounded rates.
            check(10000*(joint-time), 81.898589, 5e-7)
            check(10000*(joint-time), 81.899, .0005)
        if a == .25:
            check(round(5000*(joint-time)), 21)
        print(f"06  a = {a:.2f}   C = {1-h(a):.6f}   Q = {joint:.6f}   "
              f"Q_time = {time:.6f}   ΔQ = {joint-time:.6f}")


def transfer():
    b, f = 1.5, .5
    check((b+f)/2, 1)
    check([b/2, f/2, 1+b/2], [.75, .25, 1.75])
    phi = np.array([1, 0, 0, 1])/sqrt(2)
    minus = np.array([1, 0, 0, -1])/sqrt(2)
    rho = (.9*np.outer(phi, phi) + .1*np.outer(minus, minus)).reshape(2, 2, 2, 2)
    for i in [0, 1]:
        check(np.trace(rho, axis1=i, axis2=i+2), np.eye(2)/2)
    sab = entropy(np.linalg.eigvalsh(rho.reshape(4, 4)))
    check(sab, h(.1))
    check([sab/2, 1-sab/2, 1-sab], [.234498, .765502, .531004], 6e-7)
    ghz = (np.eye(8)[0] + np.eye(8)[7]).reshape(2, 2, 2)/sqrt(2)
    for i in range(3):
        state = np.moveaxis(ghz, i, 0).reshape(2, 4)
        for reduced in [state @ state.T, state.T @ state]:
            check(entropy(np.linalg.eigvalsh(reduced)), 1)
    print("07  Trasferimento / Transfer  OK")


def bid(n, m, weight, min_b=0, min_q=0):
    return max((b + weight*q, b, q)
               for q in range(min_q, n+1)
               for b in range(min_b, 2*(n-q)+1) if b+q <= n+m)


def contracts():
    for w in [.8, 1, 1.5, 2, 2.4]:
        check(bid(100, 40, w)[0], max(140, 80 + 60*w, 100*w))
    check(bid(100, 40, 1.5, 100), [160, 100, 40])
    check(bid(80, 20, 1.6, 70, 15), [118, 70, 30])
    check(bid(80, 20, 1.6, 75, 15), [115, 75, 25])
    print("08  Contratti / Contracts  OK")


def nested_teleportation():
    """P. 20. Quattro messaggi e quattro esiti / Four messages and four outcomes."""
    eye = np.eye(2)
    x, z = eye[::-1], np.diag([1, -1])
    bell = np.array([1, 0, 0, 1]) / sqrt(2)
    pauli = [(x if b else eye) @ (z if a else eye)
             for a, b in product(range(2), repeat=2)]
    basis = np.array([np.kron(op, eye) @ bell for op in pauli])
    check(basis @ basis.conj().T, np.eye(4))
    for msg, encoded in enumerate(basis):
        # Coppie 3 e 2, ordinate per la misura / Pairs 3 and 2 in measurement order.
        state = np.kron(encoded, bell).reshape(2, 2, 2, 2)
        state = state.transpose(0, 2, 3, 1).reshape(4, 4)  # A3 A2 B2 B3
        for outcome, branch in enumerate(basis.conj() @ state):
            check(np.vdot(branch, branch), .25)
            # La prima coppia trasmette l'esito / Pair 1 carries the outcome.
            signal = np.kron(pauli[outcome], eye) @ bell
            received = np.abs(basis.conj() @ signal)**2
            check(received, np.eye(4)[outcome])
            undo = pauli[np.argmax(received)].conj().T
            corrected = np.kron(undo, eye) @ (2 * branch)
            check(np.abs(basis.conj() @ corrected)**2, np.eye(4)[msg])
    print("09  Teletrasporto della metà codificata / Teleporting the encoded half  OK")


def erasure_optima():
    """Pp. 72–80. Massimo di Q a C fissato / Maximize Q at fixed C."""
    for p, c, budget, q, witness in [
        (.25, .30, 0, .30, .60), (.25, .30, .15, .45, .60),
        (.25, .30, .25, .51, .76), (.25, .30, .40, .60, 1),
        (.25, .30, .55, .60, 1), (.20, .32, 0, .36, .60),
        (.50, 0, 0, 0, 0), (.50, 0, .5, .5, 1), (0, 0, 0, 1, 1),
    ]:
        # E = -budget. Ogni riga limita Q / Each row bounds Q by slope*lambda + offset.
        lines = [((1-p)/2, (1-p-c)/2), (1-2*p, budget), (-p, 1-p-c+budget)]

        def upper(lam):
            return min(slope*lam + offset for slope, offset in lines)

        # Il massimo del minimo cade a un estremo o a un incrocio.
        # The lower envelope attains its maximum at an endpoint or a crossing.
        candidates = [0, 1]
        for i, (a, b) in enumerate(lines):
            for d, e in lines[:i]:
                if abs(a-d) > 1e-14:
                    lam = (e-b)/(a-d)
                    if 0 < lam < 1:
                        candidates.append(lam)
        check(max(map(upper, candidates)), q)
        check(upper(witness), q)
    print("10  Frontiera di cancellazione / Erasure boundary  OK")


def spectra_and_rates():
    """Pp. 83–96, 103–112. Dalle matrici ai tassi / From matrices to rates."""
    for a, c, time, joint in [
        (0, 1, 0, 0), (.1, .53100, .24904, .25723), (.2, .27807, .38335, .38909),
        (.3, .11871, .46797, .47075), (.5, 0, .53100, .53100),
    ]:
        for t in (0, .1, .5):
            vectors = np.array([[sqrt(1-t), sqrt(t)], [sqrt(1-t), -sqrt(t)]])
            for weights in ([1-a, a], [a, 1-a]):
                rho = vectors.T @ np.diag(weights) @ vectors
                eig = np.linalg.eigvalsh(rho)
                check(eig.sum(), 1)
                check(eig.prod(), 4*t*(1-t)*a*(1-a))
                rate = h(a) - entropy(eig)
                if t == .1:
                    check([1-h(a), h(a)*(1-h(t)), rate], [c, time, joint], 5e-6)
                    if a == .1:
                        check([abs(rho[0, 1]), eig[0], entropy(eig)],
                              [.24, .033524, .211767], 5e-7)
                else:
                    check(rate, h(a) if t == 0 else 0)
    local = h(.2)
    check([local, 2*local], [.721928, 1.443856], 5e-7)
    check([2-h(.1), h(.1)-1], [1.531004, -.531004], 5e-7)
    print("11  Spettri, tassi e consumo netto / Spectra, rates and net consumption  OK")



if __name__ == "__main__":
    for run in (circuits, conversions, ideal, assisted, erasure, dephasing, transfer, contracts,
                nested_teleportation, erasure_optima, spectra_and_rates):
        run()

