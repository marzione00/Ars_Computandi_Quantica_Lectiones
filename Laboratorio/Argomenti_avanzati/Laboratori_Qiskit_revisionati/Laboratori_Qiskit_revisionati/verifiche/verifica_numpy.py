"""Controlli indipendenti: NumPy soltanto, nessuna importazione o emulazione di Qiskit.

Eseguire dalla radice del pacchetto: python verifiche/verifica_numpy.py
Le trasformazioni agiscono direttamente su matrici e vettori. I risultati
verificano i riferimenti matematici dei notebook; non attestano le API Qiskit.
"""
from __future__ import annotations
from pathlib import Path
from collections import defaultdict
from math import gcd
from fractions import Fraction
import json
import numpy as np

I = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
Z = np.diag([1, -1]).astype(complex)
H = np.array([[1, 1], [1, -1]], dtype=complex)/np.sqrt(2)
ZX = Z @ X
CHECKS = []
RESULTS = {}


def check(nome: str, actual, expected, atol=1e-10):
    ok = bool(np.allclose(actual, expected, atol=atol, rtol=1e-9))
    CHECKS.append({'controllo': nome, 'superato': ok})
    if not ok:
        raise AssertionError(f'{nome}: ottenuto {actual!r}, atteso {expected!r}')


def basis(n: int, x=0):
    v = np.zeros(2**n, complex)
    v[x] = 1
    return v


def gate(v, U, targets, controls=()):
    """Applicazione per blocchi. targets[0] è il bit locale meno significativo."""
    targets = list(targets)
    controls = list(controls)
    if set(targets) & set(controls):
        raise ValueError('Controlli e bersagli devono essere disgiunti.')
    mask = sum(1 << q for q in targets)
    cmask = sum(1 << q for q in controls)
    indici = np.arange(v.size)
    basi = indici[((indici & mask) == 0) & ((indici & cmask) == cmask)]
    locali = np.arange(2**len(targets))
    offset = sum(((locali >> j) & 1) << q for j, q in enumerate(targets))
    blocchi = basi[:, None] + offset[None, :]
    out = np.asarray(v, dtype=complex).copy()
    out[blocchi] = v[blocchi] @ np.asarray(U).T
    return out


def pauli(v, factors):
    out = v.copy()
    for q, s in factors.items():
        out = gate(out, {'I': I, 'X': X, 'Z': Z, 'ZX': ZX}[s], [q])
    return out


def error(v, q, tipo, inverse=False):
    if tipo == 'I':
        return v.copy()
    U = {'X': X, 'Z': Z, 'ZX': ZX}[tipo]
    return gate(v, U.conj().T if inverse else U, [q])


def marginal(v, keep):
    labels = np.arange(v.size)
    k = sum(((labels >> q) & 1) << j for j, q in enumerate(keep))
    return np.bincount(k, weights=np.abs(v)**2, minlength=2**len(keep))


def rho_keep(v, keep):
    n = int(np.log2(v.size))
    other = [q for q in range(n) if q not in keep]
    labels = np.arange(v.size)
    i = sum(((labels >> q) & 1) << j for j, q in enumerate(keep))
    j = sum(((labels >> q) & 1) << k for k, q in enumerate(other))
    amplitudes = np.zeros((2**len(keep), 2**len(other)), complex)
    amplitudes[i, j] = v
    return amplitudes @ amplitudes.conj().T


def S(rho):
    vals = np.linalg.eigvalsh(rho).real
    vals = vals[vals > 1e-12]
    return float(-sum(vals*np.log2(vals)))


def fidelity(v, w):
    return float(abs(np.vdot(v, w))**2)


def qft_apply(v, qubits):
    n = len(qubits)
    out = v.copy()
    for j in reversed(range(n)):
        out = gate(out, H, [qubits[j]])
        for k in reversed(range(j)):
            P = np.diag([1, np.exp(1j*np.pi/2**(j-k))])
            out = gate(out, P, [qubits[j]], [qubits[k]])
    SWAP = np.array([[1, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 1]])
    for j in range(n//2):
        out = gate(out, SWAP, [qubits[j], qubits[n-1-j]])
    return out


def diffuser_gates(v, qs):
    out = v.copy()
    for q in qs:
        out = gate(out, H, [q])
    for q in qs:
        out = gate(out, X, [q])
    out = gate(out, Z, [qs[-1]], qs[:-1])
    for q in qs:
        out = gate(out, X, [q])
    for q in qs:
        out = gate(out, H, [q])
    return -out


def syndrome(v, controls):
    vals = [np.vdot(v, pauli(v, s)).real for s in controls]
    if not np.allclose(np.abs(vals), 1):
        raise ValueError('Sovrapposizione di sindromi.')
    return ''.join('0' if e > 0 else '1' for e in vals)


def project(v, controls, bits):
    out = v.copy()
    for s, b in zip(controls, bits):
        out = (out + (-1)**int(b)*pauli(out, s))/2
    return out


def steane_encoder(v):
    out = gate(v, X, [4], [3])
    out = gate(out, X, [5], [3])
    for ctrl, targets in [(2, [3, 4, 6]), (1, [3, 5, 6]), (0, [4, 5, 6])]:
        out = gate(out, H, [ctrl])
        for q in targets:
            out = gate(out, X, [q], [ctrl])
    return out


def shor_encoder(v):
    out = gate(v, X, [3], [0])
    out = gate(out, X, [6], [0])
    for q in [0, 3, 6]:
        out = gate(out, H, [q])
        out = gate(out, X, [q+1], [q])
        out = gate(out, X, [q+2], [q])
    return out


def verify_code(name, n, controls, zero, one, unique_count, special):
    check(f'{name}: norma zero', np.linalg.norm(zero), 1)
    check(f'{name}: norma uno', np.linalg.norm(one), 1)
    check(f'{name}: ortogonalità', np.vdot(zero, one), 0)
    for k, s in enumerate(controls):
        check(f'{name}: controllo {k} su zero', pauli(zero, s), zero)
        check(f'{name}: controllo {k} su uno', pauli(one, s), one)
    cases = [('I', None)] + [(t, j) for j in range(n) for t in ['X', 'ZX', 'Z']]
    v = .6*zero + .8j*one
    lookup, table = {}, []
    for t, j in cases:
        corrupted = error(v, j, t)
        s = syndrome(corrupted, controls)
        lookup.setdefault(s, (t, j))
        rt, rj = lookup[s]
        recovered = error(corrupted, rj, rt, inverse=True)
        F = fidelity(recovered, v)
        check(f'{name}: recupero {t}{j}', F, 1)
        table.append({'errore': 'I' if j is None else f'{t}{j}', 'sindrome': s, 'fedelta': round(F, 12)})
    check(f'{name}: numero sindromi', len(lookup), unique_count)
    for t, j, expected in special:
        s = syndrome(error(v, j, t), controls)
        if s != expected:
            raise AssertionError(f'{name}: sindrome {s} invece di {expected}')
        CHECKS.append({'controllo': f'{name}: sindrome {t}{j} = {expected}', 'superato': True})
    # Coerenza: provare tutti i rami di un errore unitario su una posizione.
    q = min(n-1, 2)
    rx = np.cos(.4)*I - 1j*np.sin(.4)*X
    rz = np.diag([np.exp(-.3j), np.exp(.3j)])
    noisy = gate(gate(v, rx, [q]), rz, [q])
    possible = {syndrome(error(v, q, t), controls) for t in ['I', 'X', 'ZX', 'Z']}
    p_total = 0.0
    branches = []
    for s in sorted(possible):
        branch = project(noisy, controls, s)
        p = float(np.vdot(branch, branch).real)
        p_total += p
        if p < 1e-12:
            continue
        t, j = lookup[s]
        corrected = error(branch/np.sqrt(p), j, t, inverse=True)
        F = fidelity(corrected, v)
        check(f'{name}: ramo coerente {s}', F, 1)
        branches.append({'sindrome': s, 'probabilita': p, 'fedelta': F})
    check(f'{name}: somma probabilità rami coerenti', p_total, 1)
    # Provare la misura di un controllo con l'ancilla, per entrambe le letture.
    for t in ['I', 'X', 'ZX', 'Z']:
        input_v = error(v, q, t)
        for k, factors in enumerate(controls):
            full = np.kron([1, 0], input_v)
            full = gate(full, H, [n])
            for target, op in factors.items():
                full = gate(full, {'X': X, 'Z': Z}[op], [target], [n])
            full = gate(full, H, [n])
            expected_bit = int(syndrome(input_v, controls)[k])
            check(f'{name}: ancilla controllo{k} su {t}{q}', marginal(full, [n])[expected_bit], 1)
    RESULTS[name] = {'tabella_errori': table, 'rami_coerenti': branches}
    return v


def main():
    psi = np.array([.6, .8j])
    check('00: normalizzazione', np.linalg.norm(psi), 1)
    check('00: probabilità', np.abs(psi)**2, [.36, .64])
    check('00: due Hadamard', H @ H, I)
    check('00: HZH = X', H @ Z @ H, X)
    bell = gate(gate(basis(2), H, [1]), X, [0], [1])
    check('00: Bell', bell, np.array([1, 0, 0, 1])/np.sqrt(2))
    check('00: matrice Bob', rho_keep(bell, [0]), I/2)

    # Grover: matrice teorica e sequenza di porte.
    for n in [2, 3]:
        N = 2**n
        D = 2*np.ones((N, N))/N - np.eye(N)
        via_gates = np.column_stack([diffuser_gates(basis(n, j), list(range(n))) for j in range(N)])
        check(f'01: diffusore {n} qubit', via_gates, D)
        for target in range(N):
            v = np.ones(N)/np.sqrt(N)
            theta = np.arcsin(1/np.sqrt(N))
            for k in range(7):
                check(f'01: n{n}, bersaglio{target}, iterazione{k}', abs(v[target])**2, np.sin((2*k+1)*theta)**2)
                v[target] *= -1
                v = D @ v
    v = np.ones(8)/np.sqrt(8)
    v[[3, 5]] *= -1
    v = diffuser_gates(v, [0, 1, 2])
    check('01: XOR-AND successo', abs(v[3])**2+abs(v[5])**2, 1)
    RESULTS['grover'] = {'N8_M1': [float(np.sin((2*k+1)*np.arcsin(1/np.sqrt(8)))**2) for k in range(7)]}

    # V calcolo, Z di fase, V inversa.
    s = np.zeros(32, complex)
    s[:8] = 1/np.sqrt(8)
    computed = gate(s, X, [3], [2])
    computed = gate(computed, X, [3], [1])
    computed = gate(computed, X, [4], [3, 0])
    dirty = gate(computed, Z, [4])
    clean = gate(dirty, X, [4], [3, 0])
    clean = gate(clean, X, [3], [1])
    clean = gate(clean, X, [3], [2])
    outcomes = []
    for name, sv, expected_purity, expected_success in [('con ripristino', clean, 1, 1), ('senza ripristino', dirty, 3/8, 3/8)]:
        rho = rho_keep(sv, [0, 1, 2])
        purity = np.trace(rho @ rho).real
        check(f'02: purezza {name}', purity, expected_purity)
        out = diffuser_gates(sv, [0, 1, 2])
        probs = marginal(out, [0, 1, 2])
        check(f'02: successo {name}', probs[[3, 5]].sum(), expected_success)
        outcomes.append({'circuito': name, 'purezza': float(purity), 'distribuzione_finale': probs.tolist()})
    RESULTS['uncompute'] = outcomes

    # Fourier matrix and phase estimation.
    for n in [1, 2, 3, 4]:
        Q = 2**n
        F = np.exp(2j*np.pi*np.outer(np.arange(Q), np.arange(Q))/Q)/np.sqrt(Q)
        circuit = np.column_stack([qft_apply(basis(n, x), list(range(n))) for x in range(Q)])
        check(f'03: QFT {n} qubit', circuit, F)
    F = np.exp(2j*np.pi*np.outer(np.arange(8), np.arange(8))/8)/np.sqrt(8)
    v = np.zeros(8, complex); v[::2] = .5
    w = np.zeros(8, complex); w[1::2] = .5
    check('03: periodo due', np.abs(F @ v)**2, [.5, 0, 0, 0, .5, 0, 0, 0])
    check('03: origine traslata', np.abs(F @ w)**2, np.abs(F @ v)**2)
    phase_results = {}
    for phi in [3/8, 1/3]:
        v = basis(4, 8)
        for q in range(3):
            v = gate(v, H, [q])
            P = np.diag([1, np.exp(2j*np.pi*phi*2**q)])
            v = gate(v, P, [3], [q])
        v = gate(v, F.conj().T, [0, 1, 2])
        probs = marginal(v, [0, 1, 2])
        phase_results[str(phi)] = probs.tolist()
        if phi == 3/8: check('03: fase 3/8', probs, [0, 0, 0, 1, 0, 0, 0, 0])
    RESULTS['fase'] = phase_results

    # Shor: all modular gates constructed from a,N without using r.
    N, a = 15, 2
    v = basis(7, 1)
    for q in [4, 5, 6]:
        v = gate(v, H, [q])
    for j in range(3):
        b = pow(a, 2**j, N)
        U = np.zeros((16, 16))
        for w in range(16):
            U[(b*w)%N if w<N else w, w] = 1
        check(f'04: unitarietà moltiplicatore {b}', U.T @ U, np.eye(16))
        v = gate(v, U, [0, 1, 2, 3], [4+j])
    expected = np.zeros(128, complex)
    for x in range(8): expected[(x<<4)+pow(a, x, N)] = 1/np.sqrt(8)
    check('04: correlazione esponente/residuo', v, expected)
    v = gate(v, F.conj().T, [4, 5, 6])
    py = marginal(v, [4, 5, 6])
    check('04: distribuzione Shor', py, [.25, 0, .25, 0, .25, 0, .25, 0])
    table = []
    for y in [0, 2, 4, 6]:
        fraction = Fraction(y, 8).limit_denominator(15)
        r = fraction.denominator
        factors = None
        if y and pow(a, r, N)==1 and r%2==0:
            z = pow(a, r//2, N)
            factors = [gcd(z-1,N), gcd(z+1,N)]
        table.append({'y': y, 'frazione': str(fraction), 'r':r,'fattori':factors})
    check('04: fattori da y2', table[1]['fattori'], [3, 5])
    RESULTS['shor'] = {'probabilita':py.tolist(),'letture':table}

    # BB84 exact enumeration, dephasing in Eve basis.
    rows = []
    for x in [0, 1]:
        for a in [0, 1]:
            for b in [0, 1]:
                sv = (H if a else I) @ basis(1, x)
                out = (H if b else I) @ sv
                expected = basis(1, x).real if a==b else np.array([.5,.5])
                check(f'05: x{x} basi{a}{b}', abs(out)**2, expected)
            for e in [0, 1]:
                sv = (H if a else I) @ basis(1, x)
                rotated = (H if e else I) @ sv
                rho = np.diag(abs(rotated)**2).astype(complex)
                if e: rho = H @ rho @ H
                if a: rho = H @ rho @ H
                rows.append(float(rho[1-x,1-x].real))
    check('05: intercettazione totale', np.mean(rows), .25)
    RESULTS['bb84'] = {'q_esatto':float(np.mean(rows)),'mancata_rilevazione20':float((3/4)**20)}

    # Dense coding and entropy.
    states = []
    for x in [0, 1]:
        for y in [0, 1]:
            v = bell.copy()
            if y: v = gate(v,X,[1])
            if x: v = gate(v,Z,[1])
            states.append(v)
            check(f'07: margine Bob {x}{y}',rho_keep(v,[0]), I/2)
            dec = gate(gate(v,X,[0],[1]),H,[1])
            check(f'07: lettura {x}{y}',abs(dec)**2,abs(basis(2,2*x+y))**2)
    avg = sum(np.outer(v,v.conj()) for v in states)/4
    check('07: media messaggi',avg,np.eye(4)/4)
    check('07: Holevo',S(avg),2)
    sAB=S(np.outer(bell,bell.conj())); sB=S(rho_keep(bell,[0])); sA=S(rho_keep(bell,[1]))
    check('07: entropie Bell', [sA,sB,sAB,sAB-sB,1+sB-sAB],[1,1,0,-1,2])
    corr=np.diag([.5,0,0,.5])
    check('07: entropia correlazione classica',S(corr),1)
    RESULTS['entropie']={'Bell':{'SA':sA,'SB':sB,'SAB':sAB,'S_condizionata':sAB-sB,'CU':1+sB-sAB},'Holevo':S(avg)}

    # Three-qubit repetition and two syndrome qubits.
    logical=.6*basis(3,0)+.8j*basis(3,7)
    def extract(v):
        for c,t in [(2,4),(1,4),(1,3),(0,3)]: v=gate(v,X,[t],[c])
        return v
    def recover(v):
        v=gate(v,X,[4]); v=gate(v,X,[0],[4,3]); v=gate(v,X,[4])
        v=gate(v,X,[1],[4,3])
        v=gate(v,X,[3]); v=gate(v,X,[2],[4,3]); v=gate(v,X,[3])
        return v
    for j in [None,0,1,2]:
        v=logical if j is None else gate(logical,X,[j])
        v=extract(np.kron([1,0,0,0],v))
        rho=rho_keep(recover(v),[0,1,2])
        check(f'08: recupero X{j}',rho,np.outer(logical,logical.conj()))
    eps=.3
    v=gate(logical,np.cos(eps)*I+1j*np.sin(eps)*X,[1])
    v=extract(np.kron([1,0,0,0],v))
    check('08: probabilità rotazione',marginal(v,[3,4]),[np.cos(eps)**2,0,0,np.sin(eps)**2])
    check('08: recupero coerente',rho_keep(recover(v),[0,1,2]),np.outer(logical,logical.conj()))
    two=gate(gate(logical,X,[2]),X,[1]); phase=gate(logical,Z,[0])
    Fs=[]
    for name,vec,expected in [('doppio',two,0),('fase',phase,.0784)]:
        rho=rho_keep(recover(extract(np.kron([1,0,0,0],vec))),[0,1,2])
        val=np.vdot(logical,rho@logical).real
        check(f'08: limite {name}',val,expected); Fs.append(float(val))
    RESULTS['ripetizione']={'limiti_fedelta':Fs,'p_L_p01':3*.1**2-2*.1**3}

    # Five-qubit code, exact same stabilizers as presentation.
    controls5=[{1:'Z',2:'X',3:'X',4:'Z'},{2:'Z',3:'X',4:'X',0:'Z'},
               {3:'Z',4:'X',0:'X',1:'Z'},{4:'Z',0:'X',1:'X',2:'Z'}]
    v0=project(basis(5),controls5,'0000'); v0/=np.linalg.norm(v0)
    v1=pauli(v0,{q:'X' for q in range(5)})
    verify_code('cinque_qubit',5,controls5,v0,v1,16,[('ZX',2,'1101'),('Z',4,'0110')])

    # Steane encoder, codewords and logical gates.
    sets=[{0,4,5,6},{1,3,5,6},{2,3,4,6}]
    controls7=[{q:'X' for q in s} for s in sets]+[{q:'Z' for q in s} for s in sets]
    v0=steane_encoder(basis(7)); v1=steane_encoder(basis(7,1<<3))
    logical7=verify_code('steane',7,controls7,v0,v1,22,[('ZX',5,'110110')])
    expected_words=['0000000','0011011','0101101','0110110','1000111','1011100','1101010','1110001']
    observed=[format(i,'07b') for i,a in enumerate(v0) if abs(a)>1e-10]
    if observed!=expected_words: raise AssertionError((observed,expected_words))
    CHECKS.append({'controllo':'10: otto parole di Steane','superato':True})
    for name,U,expected in [('X',X,.8j*v0+.6*v1),('Z',Z,.6*v0-.8j*v1),('H',H,((.6+.8j)*v0+(.6-.8j)*v1)/np.sqrt(2))]:
        out=logical7.copy()
        for q in range(7): out=gate(out,U,[q])
        check(f'10: porta logica {name}',out,expected)
    # CNOT propagation matrix from numerical action.
    C=np.column_stack([gate(basis(2,j),X,[0],[1]) for j in range(4)])
    check('10: C X_a C',C@np.kron(X,I)@C,np.kron(X,X))
    check('10: C Z_b C',C@np.kron(I,Z)@C,np.kron(Z,Z))

    # Shor nine-qubit code.
    controls9=[{0:'Z',1:'Z'},{1:'Z',2:'Z'},{3:'Z',4:'Z'},{4:'Z',5:'Z'},
               {6:'Z',7:'Z'},{7:'Z',8:'Z'},{q:'X' for q in range(6)},{q:'X' for q in range(3,9)}]
    v0=shor_encoder(basis(9)); v1=shor_encoder(basis(9,1))
    logical9=verify_code('shor_nove_qubit',9,controls9,v0,v1,22,[('ZX',4,'00110011'),('Z',0,'00000010'),('Z',4,'00000011')])
    for start in [0,3,6]:
        for j in range(start+1,start+3): check(f'11: degenerazione Z{start}/Z{j}',gate(logical9,Z,[start]),gate(logical9,Z,[j]))
    output={'metodo':'Calcolo diretto NumPy: matrici, vettori e proiettori; nessuna esecuzione Qiskit.',
            'controlli_superati':len(CHECKS),'controlli':CHECKS,'risultati':RESULTS}
    target=Path(__file__).with_name('risultati_riferimento.json')
    target.write_text(json.dumps(output,ensure_ascii=False,indent=2))
    print(f'{len(CHECKS)} controlli matriciali superati. Risultati: {target.name}')

if __name__=='__main__':
    main()
