"""Modulo 10 · verifica dei calcoli / numerical checks. Python 3 + NumPy."""
import numpy as np

def check(actual, expected):
    np.testing.assert_allclose(actual, expected, atol=1e-12, rtol=1e-12)

def adj(a):
    return a.conj().T

def proj(v):
    return np.outer(v, v.conj())

def reduced(psi, rows=2):
    C = psi.reshape(rows, -1)
    return C @ adj(C), C.T @ C.conj()

def kraus(g):
    return [np.diag([1, np.sqrt(1-g)]), np.array([[0, np.sqrt(g)], [0, 0]])]

def channel(K, rho):
    return sum(k @ rho @ adj(k) for k in K)

def choi(K):
    return sum(proj(k.T.ravel()) for k in K)

def Fe(K, rho):
    return sum(abs(np.trace(rho @ k))**2 for k in K)

def overlap(s, rho):
    return np.vdot(s, rho @ s).real

I = np.eye(2)
zero, one = I
X = I[::-1]
Y = np.array([[0,-1j],[1j,0]])
Z = np.diag([1,-1])
H = np.array([[1,1],[1,-1]])/np.sqrt(2)
plus, minus = H
ip = (zero + 1j*one)/np.sqrt(2)
b = np.array([.6,.8])
bell = I.ravel()/np.sqrt(2)
K = kraus(.36)
V = np.column_stack([np.kron(kraus(.36)[0] @ s,zero) + np.kron(K[1] @ s,one) for s in I])

# 1–2. BE in the order 00, 01, 10, 11.
check(adj(V) @ V, I)
B, E = reduced(V @ plus)
check(B, [[.68,.4],[.4,.32]])
check(E, [[.82,.3],[.3,.18]])
check(np.linalg.eigvalsh(B),np.linalg.eigvalsh(E))
check(np.linalg.det(E), .0576)
check(V @ b, [.6,.48,.64,0])
check(overlap(plus,channel(K,proj(b))),.884)
effect = sum(adj(k) @ proj(plus) @ k for k in K)
check(effect, [[.5,.4],[.4,.5]])
check(overlap(b,effect),.884)
rho = np.array([[.6,.2-.3j],[.2+.3j,.4]])
check(channel(K,rho),[[.744,.16-.24j],[.16+.24j,.256]])
T1 = -20 / np.log(.64)
check(np.exp(-40/T1),.4096)
check(.5+.5*np.exp(-40/(2*T1)),.82)
check(channel(kraus(.2),channel(kraus(.2),rho)),channel(K,rho))

# 3–4. Partial transpose and the unnormalized Choi operator in RB order.
W = proj(bell).reshape(2,2,2,2).transpose(0,3,2,1).reshape(4,4)
check(np.linalg.eigvalsh(W),[-.5,.5,.5,.5])
for eta in [0,.2,.3,1/3,.36,.4,1]:
    check(np.linalg.eigvalsh(eta*W+(1-eta)*np.eye(4)/4),[(1-3*eta)/4]+[(1+eta)/4]*3)
check((rho+X@rho@X+Z@rho@Z)/3,(rho.T+I)/3)
J = choi(K)
check(np.linalg.eigvalsh(J),[0,0,.36,1.64])
check(np.trace((J/2)@(J/2)),.7048)
check(np.einsum('iaja->ij',J.reshape(2,2,2,2)),I)
check(np.einsum('ij,iajb->ab',rho,J.reshape(2,2,2,2)),channel(K,rho))
B0,B1,Bp,Bi = [channel(K,proj(s)) for s in [zero,one,plus,ip]]
Bx,By = [2*A-B0-B1 for A in [Bp,Bi]]
block = (Bx+1j*By)/2
check(np.block([[B0,block],[adj(block),B1]]),J)
check(np.linalg.eigvalsh(choi(kraus(.75))),[0,0,.75,1.25])

# 5. Purification and state fidelity.
u = np.diag(np.sqrt([.8,.2])).ravel()
check(overlap(u,np.kron(X,X)),.8)
check(abs(np.vdot(u,bell))**2,.9)
cr = np.array([1,1j,0,1])/np.sqrt(3)
for red in reduced(cr):
    check(np.linalg.eigvalsh(red),(3+np.array([-1,1])*np.sqrt(5))/6)
r = np.diag(np.sqrt([.8,.2]))
check(sum(np.linalg.svd(r @ H @ r @ H,compute_uv=False))**2,.82)
w = np.array([.6,0,0,.8j])
check(abs(np.vdot(bell,w))**2,.5)
check(abs(np.vdot(bell,np.kron(np.diag([1,-1j]),I) @ w))**2,.98)

# 6. Dilation, measurement basis, and a noisy record.
U = np.array([[1,0,0,0],[0,.8,.6,0],[0,-.6,.8,0],[0,0,0,1]])
check(U.T @ U,np.eye(4))
check(U[:,[0,2]],V)
L = [(K[0]+sign*K[1])/np.sqrt(2) for sign in [1,-1]]
check(channel(L,rho),channel(K,rho))
check([np.linalg.norm(k @ plus)**2 for k in L],[.8,.2])
check(overlap(b,.9*proj(b)+.1*proj(Z@b)),.90784)
# Pp. 18, 108. Stessa statistica in X, diversa in Z / Same X statistics, different Z statistics.
damped = channel(K, proj(b))
dephased = .9*proj(b) + .1*proj(Z @ b)
check([overlap(plus, state) for state in (damped, dephased)], [.884, .884])
check([overlap(one, state) for state in (damped, dephased)], [.4096, .64])

# 7. Complementary maps and flagged erasure.
for g in np.linspace(0,1,101):
    Ks = kraus(g)
    env = np.array([[np.trace(i@rho@adj(j)) for j in Ks] for i in Ks])
    check(env,channel(kraus(1-g),rho))
    m = min(g,1-g)
    check(channel(kraus((1-2*m)/(1-m)),channel(kraus(m),rho)),channel(kraus(1-m),rho))
check(np.abs(np.kron(H,H) @ V @ plus)**2,[.72,.18,.08,.02])
flag = np.array([0,0,1])
data = np.append(b,0.)
out = np.sqrt(.75)*np.kron(data,flag)+.5*np.kron(flag,data)
B,E = reduced(out,3)
check(B,.75*proj(data)+.25*proj(flag))
check(E,.25*proj(data)+.75*proj(flag))
check([700+1300/2,1300+700/2],[1350,1650])

# 8. Bell analysis and the six-state average.
decoder = np.kron(H,I) @ np.eye(4)[[0,1,3,2]]
check(np.diag(decoder @ (J/2) @ adj(decoder)),[.81,.09,.01,.09])
for ops in [K,kraus(.75),[.9*I,np.sqrt(.19)*X],kraus(0),kraus(1)]:
    avg = np.mean([overlap(s,channel(ops,proj(s))) for s in [zero,one,plus,minus,ip,ip.conj()]])
    check(avg,(2*Fe(ops,I/2)+1)/3)
check(Fe(K,I/2),.81)
check(Fe(kraus(.75),I/2),.5625)
Rz = np.diag([1,.8+.6j])
check(abs(np.vdot(plus,Rz @ Rz @ plus))**2,.64)
check(.9**2+.1**2,.82)

# Pp. 7–18, 24–29. Stesso ingresso, tre calcoli / one input, three calculations.
atom, field = reduced(V @ one)
check([atom[1, 1], field[1, 1], np.trace(atom @ atom)], [.64, .36, .5392])
atom, field = reduced(V @ b)
check(atom, damped)
check([field[1, 1], atom[1, 1], atom[0, 1]], [.2304, .4096, .384])
check(atom[1, 1] + field[1, 1], abs(b[1])**2)
check(overlap(plus, atom), overlap(b, effect))
check(np.linalg.eigvalsh(effect), [.1, .9])
check(np.linalg.det(channel(K, rho)), .107264)
check(channel(K, I / 2), np.diag([.68, .32]))
check(np.linalg.eigvalsh(Bp), (1 + np.array([-1, 1])*np.sqrt(.7696))/2)

# Pp. 38–54. Preparazioni e soglia CP / preparations and CP threshold.
check((channel(K, proj(plus)) + channel(K, proj(minus)))/2, (B0+B1)/2)
for eta, low, high in [(.30, .025, .325), (.36, -.02, .34)]:
    test = eta*W + (1-eta)*np.eye(4)/4
    check(np.linalg.eigvalsh(test), [low, high, high, high])
check(.3*(rho + X@rho@X + Z@rho@Z) + .1*I/2, .30*rho.T + .70*I/2)

# Pp. 60–72. Blocchi e tomografia / blocks and tomography.
bad = np.diag([1.2, 0., .3, .5])
check(np.trace(bad), 2)
check(np.trace(bad.reshape(2, 2, 2, 2), axis1=1, axis2=3), np.diag([1.2, .8]))
check(np.trace((J/2).reshape(2, 2, 2, 2), axis1=0, axis2=2), channel(K, I/2))
for state, counts in [(Bp, [900, 500, 680]), (Bi, [500, 900, 680])]:
    check([1000*overlap(v, state) for v in [plus, ip, zero]], counts)
estimate = (I + X + .08*Y + .06*Z)/2
check(np.linalg.eigvalsh(estimate)[0], (1-np.sqrt(1.01))/2)
for state, row in [(one, [.25, .5, .5]), (plus, [.125, .75, .5]), (ip, [.125, .5, .75])]:
    check([overlap(v, channel(kraus(.75), proj(state))) for v in [one, plus, ip]], row)

# Pp. 73–90. Purificazioni e fasi / purifications and phases.
check(reduced(u)[1], np.diag([.8, .2]))
check(abs(np.vdot(u, np.kron(X, I) @ u)), 0)
check(reduced(cr)[0], np.array([[2, 1j], [-1j, 1]])/3)
check(reduced(cr)[1], np.array([[1, -1j], [1j, 2]])/3)
check(reduced(w)[1], np.diag([.36, .64]))
check(np.trace(reduced(w)[1] @ reduced(w)[1]), .5392)

# Pp. 94–108. Due estensioni unitarie / two unitary extensions.
controlled_ry = np.eye(4)
controlled_ry[2:, 2:] = [[.8, -.6], [.6, .8]]
circuit = np.eye(4)[[0, 3, 2, 1]] @ controlled_ry
check(circuit[:, [0, 2]], U[:, [0, 2]])
check([.01*np.linalg.norm(gate[2:, 1])**2 for gate in (U, circuit)], [.0036, .01])
post = [op @ plus for op in L]
check([abs(v[1])**2 / np.vdot(v, v) for v in post], [.2, .8])
check(sum(proj(v) for v in post), Bp)
check(1-overlap(b, dephased), .09216)
check(overlap(plus, proj(b)), .98)

# Pp. 111–126. Distanza di traccia e perdite / trace distance and losses.
for g, rates in [(.36, [.90, .82]), (.64, [.80, .68])]:
    for (x, y), rate in zip([(plus, minus), (zero, one)], rates):
        diff = channel(kraus(g), proj(x)-proj(y))
        check(.5 + np.linalg.norm(diff, ord='nuc')/4, rate)
check(channel(kraus(.4375), Bp), reduced(V @ plus)[1])

check(overlap(plus, channel(kraus(.5), proj(plus))), .5+1/(2*np.sqrt(2)))
check(.25+.75*(2/3), .75)
check(.125/(.5+.125), .2)
check([1-700/1300, 1350/2000, 1650/2000], [6/13, .675, .825])

# Pp. 127–141. Dalla misura di Bell allo spettro / Bell test to spectrum.
for p in np.linspace(0, 1, 51):
    signal = np.array([np.sqrt(1-p), 1j*np.sqrt(p)])
    check(overlap(signal, channel(K, proj(signal))), 1-.04*p-.32*p*p)
check(overlap(one, channel([.9*I, np.sqrt(.19)*X], proj(one))) - overlap(one, B1), .17)
check([overlap(ip, proj(Rz @ plus)), overlap(ip, .9*proj(plus)+.1*proj(minus))], [.8, .5])
fraction = 5625/10000
survival = (2*np.sqrt(fraction)-1)**2
check(survival, .25)
check((2*fraction+1)/3, (1+survival+4*.75)/6)
check(np.linalg.eigvalsh(choi(kraus(1-survival))/2), [0, 0, .375, .625])

print("Modulo 10 · 8/8 OK")
