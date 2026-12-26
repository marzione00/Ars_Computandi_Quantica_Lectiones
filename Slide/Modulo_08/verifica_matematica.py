"""Verifica gli esempi del Modulo 08. Usa solo la libreria standard di Python."""
from collections import Counter
from itertools import product
from math import comb, cos, log, pi, sqrt, ceil, isclose
from pathlib import Path
import json
import re

HERE = Path(__file__).resolve().parent
SORGENTI = HERE.parents[1] / 'Sorgenti'
TEX = (SORGENTI / 'Modulo_08.tex').read_text(encoding='utf-8')
ART = (SORGENTI / 'comune' / 'grafici.tex').read_text(encoding='utf-8')
counts = Counter()


def check(group, condition):
    if not condition:
        raise AssertionError(f"{group} — prova {counts[group]+1}")
    counts[group] += 1


def close(x, y):
    return isclose(x, y, rel_tol=1e-10, abs_tol=1e-13)


def slide(n):
    return TEX.split(f'[label=slide{n}]', 1)[1].split(r'\end{frame}', 1)[0]


def multiply(a, b):
    return [[sum(x*y for x, y in zip(row, col)) for col in zip(*b)] for row in a]


def outer(v):
    return [[x*y.conjugate() for y in v] for x in v]


def trace(a):
    return a[0][0]+a[1][1]


def kraus(operators, state):
    terms = []
    for k in operators:
        adj = [[x.conjugate() for x in col] for col in zip(*k)]
        terms.append(multiply(multiply(k, state), adj))
    return [[sum(t[i][j] for t in terms) for j in range(2)] for i in range(2)]


def phase_noise():
    group = 'Canale di fase, fedeltà e visibilità'
    for p in (0, .1, .2, .5, .8, 1):
        a, b = sqrt(1-p), sqrt(p)
        outputs = []
        for phi in (0, pi/3, pi/2, pi, 2*pi):
            v = [1/sqrt(2), complex(cos(phi), cos(pi/2-phi))/sqrt(2)]
            rho = outer(v)
            k = [[[a, 0], [0, a]], [[b, 0], [0, -b]]]
            r = kraus(k, rho)
            check(group, abs(trace(r)-1) < 1e-12)
            check(group, abs(trace(multiply(r, r))-(p*p+(1-p)**2)) < 1e-12)
            p0 = sum(sum(row) for row in r).real/2
            check(group, close(p0, (1+(1-2*p)*cos(phi))/2))
            outputs.append(p0)
            k[1] = [[1j*b, 0], [0, -1j*b]]
            check('Invarianza per fase dei Kraus', kraus(k, rho) == r)
        check(group, close(max(outputs)-min(outputs), abs(1-2*p)))
        check(group, close(outputs[0], 1-p))
    bad = [[[sqrt(.9), 0], [0, sqrt(.9)]], [[0, .1], [.1, 0]]]
    check('Canale incompleto', close(trace(kraus(bad, outer([1, 0]))), .91))


def vote(n, p):
    return sum(comb(n, k)*p**k*(1-p)**(n-k) for k in range(n//2+1, n+1))


def repetition():
    for mask in product((0, 1), repeat=3):
        a, b, c = mask
        syndrome = (a ^ b, b ^ c)
        correction = {(0, 0): None, (1, 0): 0, (1, 1): 1, (0, 1): 2}[syndrome]
        for x in (0, 1):
            recovered = [x ^ e ^ int(i == correction) for i, e in enumerate(mask)]
            check('Recupero delle due parole', recovered == [x ^ int(sum(mask) >= 2)]*3)
        if sum(mask) <= 1:
            op = '$I$' if correction is None else f'$X_{correction}$'
            row = f'{op} & {syndrome[0]} & {syndrome[1]} & {op}'
            check('Tabella delle sindromi a pagina 11', row in slide(11))
    for p in (0, .01, .05, .1, .2, .5, .8, 1):
        check('Maggioranza', close(vote(3, p), p*p*(3-2*p)))
        check('Maggioranza', close(vote(5, p), p**3*(10-15*p+6*p*p)))
        check('Fase logica', close(sum(comb(3, k)*p**k*(1-p)**(3-k)
                                      for k in (1, 3)), 3*p-6*p*p+4*p**3))
        for r in (0, .5, 1):
            total = joint = 0
            for bits in product((0, 1), repeat=3):
                q = (1-r)*p**sum(bits)*(1-p)**(3-sum(bits))
                if bits[0] == bits[1] == bits[2]:
                    q += r*(p if bits[0] else 1-p)
                total += q*(sum(bits) > 1)
                joint += q*(bits[0] == bits[1] == 1)
            check('Rumore comune', close(total, r*p+(1-r)*vote(3, p)))
            check('Rumore comune', close(joint, r*p+(1-r)*p*p))
    for n in (1, 3, 5, 7):
        q = format(vote(n, .1), '.6f').replace('.', ',')
        check('Tabella della maggioranza a pagina 20', f'{n} & {n//2} & {q}' in slide(20))


def blocks():
    # I tre blocchi sono numerati da 0 nel programma e da 1 nella dispensa.
    for block, label in enumerate(['Primo', 'Secondo', 'Terzo']):
        signs = [-1 if i == block else 1 for i in range(3)]
        row = label + ''.join(f' & ${a*b:+d}$'
                              for a, b in zip(signs, signs[1:]))
        check('Segni dei blocchi a pagina 57', row in slide(57))
    # I due controlli di segno agiscono sui primi sei e sugli ultimi sei fili.
    # Verifica dei 27 errori di Pauli a peso uno sul codice a nove qubit.
    for i, op in product(range(9), 'XYZ'):
        bit = [int(j == i and op in 'XY') for j in range(9)]
        phase = [int(j == i and op in 'ZY') for j in range(9)]
        for j in (0, 3, 6):
            a, b, c = bit[j:j+3]
            fix = {(0, 0): None, (1, 0): 0, (1, 1): 1, (0, 1): 2}[a ^ b, b ^ c]
            if fix is not None:
                bit[j+fix] ^= 1
        s = (sum(phase[:6]) % 2, sum(phase[3:]) % 2)
        if s != (0, 0):
            phase[{(1, 0): 0, (1, 1): 3, (0, 1): 6}[s]] ^= 1
        # Un numero pari di Z nello stesso blocco è uno stabilizzatore.
        check('Codice a nove qubit', not any(bit) and
              all(sum(phase[j:j+3]) % 2 == 0 for j in (0, 3, 6)))


def examples():
    for u0, target in [(.1, 4), (.5, 6), (.9, 9), (.95, 10)]:
        u = u0
        for level in range(target):
            check('Concatenazione', u > 1e-13)
            u *= u
        check('Concatenazione', u <= 1e-13)
    for n in [10, 12, 14, 15]:
        check('Memoria', 16*4**n == (2**n)*(16*2**n))
    for d, ref in [(2, .99005), (12, .9432), (52, .7965), (102, .6794)]:
        f = 1.
        for _ in range(d):
            f = .99*f+.005
        check('Depolarizzazione', close(f, (1+.99**d)/2))
        check('Tabella del circuito a pagina 30', abs(f-ref) < .00005 and
              f'{d} & '+str(ref).replace('.', ',') in slide(30))
    check('Profondità', .99**22 >= .8 > .99**23)
    check('Guasti nel recupero', close(vote(3, .01)+4*.0024255, .01))
    check('Campionamento', round(sqrt(200_000*.028*.972), 1) == 73.8)
    check('Campionamento', round(80/sqrt(200_000*.028*.972), 2) == 1.08)
    check('Visibilità esponenziale', round(40/log(2), 1) == 57.7)
    for thousandths, expected in [(50, 900), (10, 22500), (5, 90000), (1, 2250000)]:
        check('Numero di prove', ceil(9_000_000/(4*thousandths**2)) == expected)
    for cycles in (1, 2, 5, 10):
        check('Cicli di sindrome a pagina 60',
              f'{cycles} & {2+4*cycles} & {2*cycles}' in slide(60))
    for key in set(re.findall(r'\{(m08:[^\}]+)\}', TEX)):
        check('Disegni', ART.count('grafico@'+key+r'\endcsname') == 1)


if __name__ == '__main__':
    phase_noise()
    repetition()
    blocks()
    examples()
    print(json.dumps({'modulo': 8, 'controlli': sum(counts.values()), 'esito': 'superati',
                      'gruppi': counts}, indent=2, ensure_ascii=False))

