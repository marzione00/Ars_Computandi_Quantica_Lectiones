"""Modulo 11 · Controlli riproducibili / Reproducible checks. Python 3 + NumPy."""
import numpy as np

def check(a, b, tol=1e-10):
    np.testing.assert_allclose(a, b, atol=tol, rtol=0)

def printed(a, b):
    check(a, b, 5.01e-6)

def H(p):
    p = np.asarray(p, float).ravel()
    check(p.sum(), 1)
    if p.min() < -1e-11:
        raise ValueError("Negative probability")
    p = p[p > 1e-14]
    return -p @ np.log2(p)

def h(p):
    return H([p, 1-p])

def S(rho):
    check(rho, rho.conj().T)
    return H(np.linalg.eigvalsh(rho))

def D(p, q):
    p, q = np.asarray(p).ravel(), np.asarray(q).ravel()
    nonzero = p > 0
    if np.any(q[nonzero] == 0):
        return np.inf
    return p[nonzero] @ np.log2(p[nonzero]/q[nonzero])

def op(matrix, f):
    """Spectral calculus on the support."""
    vals, vectors = np.linalg.eigh(matrix)
    mask = vals > 1e-12
    return (vectors[:,mask] * f(vals[mask])) @ vectors[:,mask].conj().T

def qrel(rho, sigma):
    support = op(sigma, np.ones_like)
    if np.linalg.norm(support @ rho-rho) > 1e-10:
        return np.inf
    return np.trace(rho @ (op(rho, np.log2)-op(sigma, np.log2))).real

def proj(v):
    return np.outer(v, np.conj(v))

def keep(rho, dims, indices):
    """Retain the requested registers in the specified order."""
    n = len(dims)
    axes = list(indices) + [j for j in range(n) if j not in indices]
    k = int(np.prod([dims[j] for j in indices]))
    d = len(rho)//k
    tensor = rho.reshape(tuple(dims)*2).transpose(axes+[a+n for a in axes])
    return np.einsum("iaja->ij",tensor.reshape(k,d,k,d))

def cmi(rho):
    def entropy(indices):
        return S(keep(rho,[2,2,2],indices))
    return entropy([0,1])+entropy([1,2])-entropy([1])-S(rho)

def petz(Y, sigma, Ks):
    """Recovery on the support of N(sigma)."""
    tau = sum(k @ sigma @ k.conj().T for k in Ks)
    root = op(sigma,np.sqrt)
    inv = op(tau,lambda t:t**(-.5))
    return root @ sum(k.conj().T @ inv @ Y @ inv @ k for k in Ks) @ root

# 1. Shannon entropy and prefix codes.
printed(h(.375),.95443)
printed(h(.2),.72193)
# Pp. 9, 98–101. Contributi e conteggi / Contributions and expected counts.
weights = np.array([.8, .2])
check(-weights*np.log2(weights), [.257542, .464386], 5e-7)
basis = np.array([[3., -1.], [1., 3.]])/np.sqrt(10)
signals = np.array([[1., 0.], [.6, .8]])
counts = 500 * (signals @ basis.T)**2
check(counts, [[450, 50], [50, 450]])
printed(1-h(1-np.trace(counts)/counts.sum()), .53100)
printed(1-h(.2), .27807)
check(H([.5,.25,.125,.125]),1.75)
check(np.dot([.64,.16,.16,.04],[1,2,3,3])/2,.78)
check(H([.5,.25,.125,.0625,.0625]),1.875)
check(1600*(3-1.875),1800)

# 2. Binary channel, direct joint-table calculation and independent check.
for p in np.linspace(0,1,21):
    for q in np.linspace(0,1,21):
        joint = np.diag([1-p,p]) @ np.array([[1-q,q],[q,1-q]])
        I = H(joint.sum(axis=0))+H(joint.sum(axis=1))-H(joint)
        check(I,h((1-p)*q+p*(1-q))-h(q))
        check(I,D(joint,np.outer(joint.sum(axis=1),joint.sum(axis=0))))
printed(h(.3)-h(.1),.41230)
printed(h(.35)-h(.2),.21214)
printed(.65*h(1/13)+.35*h(4/7),.59914)
printed(1-h(.26),.17325)

# 3. Spectra and measurement.
eye = np.eye(2)
plus = np.ones(2)/np.sqrt(2)
had = np.array([[1.,1.],[1.,-1.]])/np.sqrt(2)
r = np.diag([.8,.2])
s = had @ r @ had
check(S(s),h(.2))
avg = (proj(eye[0])+proj([.6,.8]))/2
check(np.linalg.eigvalsh(avg),[.2,.8])
printed(S(np.array([[.6,.2-.3j],[.2+.3j,.4]])),.54590)
printed(S(np.array([[.68,.4],[.4,.32]])),.33284)
printed(S(np.array([[.7,.3j],[-.3j,.3]])),.58278)
printed(H([2/3,1/6,1/6]),1.25163)
check(S(proj(plus)),0)

# 4. Conditional entropy and entanglement.
bell = eye.ravel()/np.sqrt(2)
Phi = proj(bell)
for rho, expected in [(np.eye(4)/4,1),(np.diag([.5,0,0,.5]),0),(Phi,-1)]:
    check(S(rho)-S(keep(rho,[2,2],[1])),expected)
printed(S(.8*Phi+.2*np.eye(4)/4),.84758)
printed(S(.6*Phi+.4*np.eye(4)/4),1.35678)
printed(h(.25)-1,-.18872)

# 5. Register order RBE, complementary outputs and mutual information.
printed(S(avg)-(1-h(.1)),.19092)
for g in [0,.2,.36,.5,.64,.75,1]:
    psi = np.zeros(8)
    psi[[0,6,5]] = np.sqrt([.5,(1-g)/2,g/2])
    triple = proj(psi)
    sb,se,srb = [S(keep(triple,[2]*3,idx)) for idx in [[1],[2],[0,1]]]
    check([sb,se,srb],[h((1-g)/2),h(g/2),h(g/2)])
    check((1+sb-se)+(1+se-sb),2)
printed(h(.4)-h(.1)-.5,.00196)
printed(h(.125)-h(.375),-.41087)
check(H([.375,.375,.25])-H([.125,.125,.75]),.5)

# 6. Relative entropy and dephasing.
printed(D([.8,.2],[.5,.5]),.27807)
printed(D([.5,.5],[.8,.2]),.32193)
check(qrel(r,s),.6)
assert np.isinf(qrel(proj(eye[0]),proj(plus)))
check(qrel(Phi,np.eye(4)/4),2)

# 7. GHZ, Markov chain and noisy parity in ABC order.
for p in [.5,.8]:
    v = np.zeros(8)
    v[[0,7]] = np.sqrt([p,1-p])
    mixture = np.diag(v*v)
    check(cmi(proj(v)),h(p))
    check(cmi(mixture),0)
    check(v @ mixture @ v,p**2+(1-p)**2)
chain = np.array([.5*(.1 if a!=b else .9)*(.2 if b!=c else .8)
                  for a,b,c in np.ndindex(2,2,2)])
check(cmi(np.diag(chain)),0)
for q in [0,.1,.2,.4,.5,.8,1]:
    weights = np.array([.25*(q if a^b^c else 1-q) for a,b,c in np.ndindex(2,2,2)])
    info = cmi(np.diag(weights))
    check(info,1-h(q))
    F = np.sqrt(weights/8).sum()**2
    check(F,.5+np.sqrt(q*(1-q)))
    assert F+1e-10 >= 2**(-info)

# 8. Classical and matrix Petz recovery.
T = np.array([[1,1,0,0],[0,0,1,1]])
P,Q = np.array([.6,.15,.1,.15]),np.array([.4,.1,.2,.3])
R = np.diag(Q) @ T.T @ np.diag(1/(T @ Q))
check(R @ T @ Q,Q)
check(R @ T @ P,P)
check(D(P,Q),D(T@P,T@Q))
Ks = [np.outer(eye[j//2],np.eye(4)[j]) for j in range(4)]
check(petz(np.diag(T@P),np.diag(Q),Ks),np.diag(P))
check(petz(r,eye/2,[proj(x) for x in eye]),r)
printed(2**(h(.2)-1),.82469)

# Pp. 2–19. Dallo spettro al codice / From the spectrum to the code.
spectrum = np.array([1.25, .75, 0, 0])/2
check(spectrum*1000, [625, 375, 0, 0])
check(-np.log2(spectrum[:2]), [.678072, 1.415037], 5e-7)
check(H(spectrum), .954434, 5e-7)
detector = np.array([.25, .75])
printed(-detector*np.log2(detector), [.5, .31128])
printed(H(detector), .81128)
check(10/2**10, .00977, 5e-6)
check(20/2**20, .0000191, 5e-8)
printed(-np.log2([.8, .2]), [.32193, 2.32193])
check(800*np.dot([.5, .25, .125, .125], [1, 2, 3, 3]), 1400)
pair = np.kron([.8, .2], [.8, .2])
printed([H(pair), .78-h(.2), np.log2(3)], [1.44386, .05807, 1.58496])

# Pp. 23–44. Conteggi, colonne ed errori / Counts, columns and errors.
def conditional(table):
    p = np.asarray(table, dtype=float)
    p /= p.sum()
    return H(p)-H(p.sum(axis=0))

check(-np.log2([.9, .1]), [.152003, 3.321928], 5e-7)
printed([.9*.152003+.1*3.321928, h(.1)], [.46900, .46900])
printed([-.9*np.log2(.45), -.1*np.log2(.05), H(counts/1000)],
        [1.03680, .43219, 1.46900])
asymmetric_input = np.array([[270, 30], [10, 90]])
check(asymmetric_input[1]/asymmetric_input.sum(axis=0), [1/28, .75])
printed([h(1/28), conditional(asymmetric_input), H(asymmetric_input/400)],
        [.22228, .39898, 1.28027])
printed([h(9/13), h(1/37), conditional([[72, 8], [2, 18]])],
        [.89049, .17926, .36418])
printed([h(.26)-h(.1), 1-h(.125), h(.125)-.25], [.35775, .45644, .29356])
printed(conditional([[120, 30], [10, 40]]), .59914)

# Pp. 54–101. Coerenza, spettri ed esiti / Coherence, spectra and outcomes.
for state, change in [(np.array([[.68, .4], [.4, .32]]), .57154),
                      (np.array([[.7, .3j], [-.3j, .3]]), .29851)]:
    printed(H(state.diagonal().real)-S(state), change)
printed([h(.01), H(np.kron([.8, .2], [.75, .25]))], [.08079, 1.53321])
printed([-.85*np.log2(.85), -.15*np.log2(.05)], [.19930, .64829])
printed(h((1-1/np.sqrt(2))/2), .60088)
minus_pair = proj(np.array([1, 0, 0, -1])/np.sqrt(2))
phase_noise = .75*Phi + .25*minus_pair
both_X = np.kron(had, had)
for state, agreements in [(phase_noise, 750), (np.diag(phase_noise.diagonal()), 500)]:
    check(1000*np.diag(both_X @ state @ both_X)[[0, 3]].sum(), agreements)
# Same observed counts, different Holevo quantities.
classical_signals = [np.diag(p) for p in counts/500]
check(sum(classical_signals)/2, eye/2)
printed([S(avg), 1-sum(map(S, classical_signals))/2], [.72193, .53100])

# Pp. 103–132. Memorie e divergenze / Memories and divergences.
coherent = h(.32)-h(.18)
printed([coherent, 1+coherent, 1-coherent], [.22430, 1.22430, .77570])
printed(1+h(.125)-h(.375), .58913)
check([h(.4), h(.1), h(.4)-h(.1)], [.970951, .468996, .501955], 5e-7)
printed([h(.25)+.75, h(.25)+.25, h(.4)-h(.1)], [1.56128, 1.06128, .50196])
v = np.array([np.sqrt(.99), .1])
assert np.isinf(qrel(proj(eye[0]), proj(v)))
check(np.linalg.norm(proj(eye[0])-proj(v), ord="nuc")/2, .1)
losses = [qrel(r, s)-D(np.diag(U @ r @ U), np.diag(U @ s @ U))
          for U in (eye, had)]
printed([*losses, losses[0]-losses[1]], [.32193, .27807, .04386])

# Pp. 136–154. Catena e terna pura / Chain and pure triple.
abc = chain.reshape(2, 2, 2)
check(abc[:, 0, :]/abc[:, 0, :].sum(), [[.72, .18], [.08, .02]])
check([H(abc.sum(axis=2)), H(abc.sum(axis=0)), H(chain)],
      [1.468996, 1.721928, 2.190924], 5e-7)
check(H(chain), 1+h(.1)+h(.2))
ghz = (np.eye(8)[0]+np.eye(8)[7])/np.sqrt(2)
xxx = np.eye(8)[::-1]
for state, positives in [(proj(ghz), 200), (np.diag(ghz**2), 100)]:
    check(200*np.trace(state @ (np.eye(8)+xxx)/2), positives)
check(.8**2+.2**2, .68)

# Pp. 155–174. Recupero esatto e approssimato / Exact and approximate recovery.
printed(D(P, Q), .18872)
check(T @ [.4, .1, .1, .4], T @ (np.ones(4)/4))
dephasing = [proj(x) for x in eye]
lost = sum(k @ proj(plus) @ k for k in dephasing)
check(plus @ petz(lost, eye/2, dephasing) @ plus, .5)
printed(2**(-.1), .93303)
for error, expected in [(.4, [.02905, .98007, .98990, .00983]),
                        (.2, [.27807, .82469, .90000, .07531])]:
    parity = np.array([.25*(error if a^b^c else 1-error)
                       for a,b,c in np.ndindex(2,2,2)])
    info = cmi(np.diag(parity))
    bound = 2**(-info)
    fidelity = np.sqrt(parity/8).sum()**2
    printed([info, bound, fidelity, fidelity-bound], expected)
check(np.sort(np.linalg.eigvalsh(np.kron(avg, avg))), np.sort(pair))
check([pair[:2].sum(), pair[:3].sum()], [.80, .96])

print("Modulo 11 · 8/8 OK · 441 binary channel settings")
