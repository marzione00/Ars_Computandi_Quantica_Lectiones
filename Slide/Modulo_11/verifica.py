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
print("Modulo 11 · 8/8 OK · 441 binary channel settings")

