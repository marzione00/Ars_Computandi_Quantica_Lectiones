"""Modulo 18. Controlli riproducibili con Python 3 e NumPy, senza hardware."""
from math import acos, asin, atan2, ceil, cos, log, pi, sin, sqrt
from itertools import product
import numpy as np


def check(value, expected, atol=1e-11):
    np.testing.assert_allclose(value, expected, rtol=0, atol=atol)


def unit(x):
    x = np.asarray(x, dtype=complex)
    norm = np.linalg.norm(x)
    if norm == 0:
        raise ValueError("Zero norm")
    return x / norm


def ry(t):
    c, s = cos(t/2), sin(t/2)
    return np.array([[c, -s], [s, c]])


def pauli(q):
    x = np.array([[0, 1], [1, 0]])
    y = np.array([[0, -1j], [1j, 0]])
    z = np.diag([1, -1])
    return np.array([np.vdot(q, m @ q).real for m in (x, y, z)])


def encoding():
    check(int('011100', 2), 3*8+4)
    for a, b in [(3,4), (4,3), (6,8), (3,-4)]:
        q = unit([a,b])
        check(ry(2*atan2(b,a))[:,0], q)
    check(unit([3,4]), unit([6,8]))
    check(pauli(unit([3,4])), [.96,0,-.28])
    check(pauli(unit([3,-4])), [-.96,0,-.28])
    return 2*atan2(4,3), abs(unit([3,4]))**2


def relative_phase():
    for phi in np.linspace(-pi, pi, 121):
        q = unit([3,4*np.exp(1j*phi)])
        check(pauli(q), [.96*cos(phi), .96*sin(phi), -.28])
    plus, minus = unit([3,4]), unit([3,-4])
    check((1-sqrt(1-abs(np.vdot(plus,minus))**2))/2, .02)
    check([abs(np.vdot(unit([1,1]),q))**2 for q in (plus,minus)], [.98,.02])
    check(sqrt(.98*.02/100),.014)
    return pauli(unit([3,4*np.exp(2j*pi/3)]))


def response(x,beta):
    rz = np.diag(np.exp(1j*beta*np.array([-1,1])/2))
    q = (ry(x) @ rz @ ry(x))[:,0]
    return pauli(q)[2]


def frequency():
    xs = np.arange(64) * (2*pi/64)
    for beta in [0,pi/2,2*pi/3,pi]:
        r = cos(beta/2)**2
        f = np.array([response(x,beta) for x in xs])
        check(f, 1-r+r*np.cos(2*xs))
        expected = np.zeros(64)
        expected[0] = 1-r
        expected[[2,-2]] = r/2
        check(np.fft.fft(f)/64, expected)
    return [response(x,2*pi/3) for x in [0,pi/4,pi/2]]


def load_data(d, bound):
    """Registers in address, value, flag order."""
    d = np.asarray(d, dtype=int)
    n = len(d)
    if n < 1 or n & (n-1) or min(d) < 0 or max(d) > bound or bound <= 0:
        raise ValueError("Address or value outside the encoding domain")
    size = 1 << max(1,int(max(d)).bit_length())
    state = np.zeros((n,size,2))
    state[:,0,0] = 1/sqrt(n)
    def lookup(q):
        return np.array([row[np.arange(size)^v] for row,v in zip(q,d)])
    state = lookup(state)
    for v in range(size):
        if v <= bound:
            state[:,v,:] = state[:,v,:] @ ry(2*asin(v/bound)).T
    state = lookup(state)
    check(state[:,1:,:],0)
    check(np.linalg.norm(state),1)
    good = state[:,0,1]
    return np.vdot(good,good).real, unit(good)


def access():
    for d,b,p in [([3,4],4,25/32),([3,4],8,25/128),([3,4],5*sqrt(2),.25),
                  ([3,4,0,12],12,169/576)]:
        prob, ket = load_data(d,b)
        check(prob,p)
        check(ket,unit(d))
    u = ry(2*atan2(12,5))[:,0]
    check(np.r_[u[0]*ry(2*atan2(4,3))[:,0],u[1]*ry(pi)[:,0]],unit([3,4,0,12]))
    return prob, abs(ket)**2


def fourier(n):
    k = np.arange(n)
    return np.exp(2j*pi*np.outer(k,k)/n)/sqrt(n)


def estimation(p=.25, m=3):
    """Apply the inverse QFT to a coherent sequence of powers of Q."""
    theta = asin(sqrt(p))
    v = np.array([cos(theta),sin(theta)])
    oracle = np.diag([1,-1])
    q = (2*np.outer(v,v)-np.eye(2)) @ oracle
    check(q.T @ q, np.eye(2))
    M = 2**m
    state = np.array([np.linalg.matrix_power(q,k) @ v for k in range(M)])/sqrt(M)
    prob = (abs(fourier(M).conj().T @ state)**2).sum(axis=1)
    check(prob.sum(),1)
    return np.sin(pi*np.arange(M)/M)**2, prob


def amplification():
    theta = pi/6
    v = np.array([cos(theta),sin(theta)])
    q = (2*np.outer(v,v)-np.eye(2)) @ np.diag([1,-1])
    check(q @ v, [0,1])
    check(abs((q @ q @ v)[1])**2, 1/4)
    est, prob = estimation()
    check(prob, [.046875,.35322815,.09375,.02177185,.015625,.02177185,.09375,.35322815],5e-9)
    check(est[1],sin(pi/8)**2)
    check(pi*sqrt(3)/128+pi**2/4096,.04492,5e-6)
    check(ceil(log(10)/.005),461)
    return np.column_stack((est,prob))


def regression():
    x = np.array(list(product([1,-1],repeat=2)))
    y = x.prod(axis=1)
    F = np.column_stack((np.ones(4),y/2))
    check(F.T @ F, np.diag([4,1]))
    check(F.T @ y, [0,2])
    rows = []
    for lam in [0,1,2,3]:
        H = F.T @ F + lam*np.eye(2)
        w = np.linalg.solve(H,F.T @ y)
        loss = .5*np.mean((F @ w-y)**2)
        check(w, [0,2/(1+lam)])
        check(unit(w), [0,1])
        check(loss,.5*(lam/(1+lam))**2)
        check(np.linalg.cond(H), (4+lam)/(1+lam))
        for row,score in zip(F,F @ w):
            p0 = np.linalg.norm((unit(row)+unit(w))/2)**2
            check(np.linalg.norm(w)*np.linalg.norm(row)*(2*p0-1),score)
        rows.append([lam,w[1],np.linalg.cond(H),loss])
    return np.array(rows)


def hhl(b=(1,1), C=1):
    """Five qubits, ordered as data, phase (three bits), and success flag."""
    if not 0 < C <= 1:
        raise ValueError("Use 0 < C <= 1")
    H = np.diag([4.,1.])
    U = np.diag(np.exp(2j*pi*np.diag(H)/8))
    had = np.array([[1,1],[1,-1]])/sqrt(2)
    h3 = np.kron(had,np.kron(had,had))
    cp = np.zeros((16,16),complex)
    for k in range(8):
        cp[np.ix_([k,8+k],[k,8+k])] = np.linalg.matrix_power(U,k)
    V = np.kron(np.eye(2),fourier(8).conj().T) @ cp @ np.kron(np.eye(2),h3)
    check(V.conj().T @ V,np.eye(16))
    q = np.zeros((2,8,2),complex)
    q[:,0,0] = unit(b)
    q = (V @ q.reshape(16,2)).reshape(2,8,2)
    check(q[0,4,0],unit(b)[0])
    check(q[1,1,0],unit(b)[1])
    for mu in [1,4]:
        q[:,mu,:] = q[:,mu,:] @ ry(2*asin(C/mu)).T
    good = q[:,:,1]
    mixed = good @ good.conj().T / np.linalg.norm(good)**2
    q = (V.conj().T @ q.reshape(16,2)).reshape(2,8,2)
    check(q[:,1:,:],0)
    check(np.linalg.norm(q),1)
    good = q[:,0,1]
    p = np.linalg.norm(good)**2
    target = np.linalg.solve(H,np.array(b))
    check(good,C*target/np.linalg.norm(b))
    check(np.linalg.norm(b)*sqrt(p)/C,np.linalg.norm(target))
    return p,unit(good),mixed


def hhl_checks():
    prob,ket,rho = hhl()
    check(prob,17/32)
    check(ket,unit([1,4]))
    check(rho,np.diag([1,16])/17)
    check(pauli(ket)[0],8/17)
    check(hhl(C=.5)[0],17/128)
    p,v,_ = hhl((2,-1))
    check(p,.25)
    check(pauli(v)[0],-.8)
    check(pauli(hhl((2,1))[1])[0],.8)
    return prob,abs(ket)**2,rho.real


def polynomial(t):
    return 17*t/8 - 2*t**3


def phases():
    gamma = acos(1/8)
    left,right = -.2,0.
    for _ in range(60):
        d = (left+right)/2
        if cos(d)*(1-cos(gamma-d))>1:
            left = d
        else:
            right = d
    return d,(gamma-d)/2


def transformed_block(B):
    """Real symmetric B, spectrum in [-1,1]. Project the extra control onto zero."""
    t,V = np.linalg.eigh(B)
    S = (V * np.sqrt(np.maximum(0,1-t*t))) @ V.T
    W = np.block([[B,S],[S,-B]])
    n = len(B)
    check(W @ W,np.eye(2*n))
    delta,alpha = phases()
    D = np.kron(np.diag(np.exp(1j*alpha*np.array([1,-1]))),np.eye(n))
    action = np.exp(1j*delta) * (W @ D @ W @ D @ W)
    had = np.array([[1,1],[1,-1]])/sqrt(2)
    mix = np.kron(had,np.eye(2*n))
    zero = np.zeros_like(W)
    U = mix @ np.block([[action,zero],[zero,action.conj()]]) @ mix
    check(U.conj().T @ U,np.eye(4*n))
    return U[:n,:n].real


def spectral():
    B = np.diag([1,.25])
    P = transformed_block(B)
    check(P,np.diag([1/8,1/2]))
    check(np.linalg.norm(P @ unit([1,1]))**2,17/128)
    grid = np.linspace(-1,1,1001)
    d,a = phases()
    check(np.real(np.exp(1j*d)*(grid**3*np.exp(2j*a)+grid*(1-grid**2)*(2-np.exp(-2j*a)))),polynomial(grid))
    check(polynomial(.5),13/16)
    check(polynomial(sqrt(17/48)),.84309,5e-6)
    weights = np.array([9.,16.])/25
    estimate = np.array([3,-4])/weights
    check(weights @ estimate,-1)
    check(weights @ (estimate**2)-1,49)
    points = np.array(list(product([1,-1],repeat=2)))
    angles = pi/2-pi*points/4
    states = np.array([np.kron(ry(a)[:,0],ry(b)[:,0]) for a,b in angles])
    gram = abs(states @ states.T)**2
    check(gram[0],[1,.5,.5,.25])
    check(gram @ points.prod(axis=1),points.prod(axis=1)/4)
    return P,gram


if __name__ == "__main__":
    for test in (encoding, relative_phase, frequency, access, amplification,
                 regression, hhl_checks, spectral):
        test()
        print(test.__name__, "OK")
