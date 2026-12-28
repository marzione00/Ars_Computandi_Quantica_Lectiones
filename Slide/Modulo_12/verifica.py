"""Modulo 12 · Controlli riproducibili / Reproducible checks. Python 3 + NumPy."""
from math import ceil, comb, log2, sqrt
from itertools import product
import numpy as np


def close(x, y, tol=1e-10):
    np.testing.assert_allclose(x, y, atol=tol, rtol=0)


def printed(x, y):
    close(x, y, 5.001e-6)


def h(p):
    return -sum(t*log2(t) for t in (p, 1-p) if t > 0)


def band(n, lo, hi, p=.2):
    k = range(lo, hi+1)
    return sum(comb(n,j) for j in k), sum(comb(n,j)*p**j*(1-p)**(n-j) for j in k)


def top(n, d, p=.2):
    """Sum the d largest weights of the binary spectrum."""
    if not (0 <= p <= .5 and 1 <= d <= 2**n):
        raise ValueError((n,d,p))
    mass = 0.
    for k in range(n+1):
        keep = min(comb(n,k), d)
        mass += keep * p**k*(1-p)**(n-k)
        d -= keep
        if d == 0:
            return mass


def projector(vector):
    return np.outer(vector, np.conj(vector))


def tensor_power(A, n):
    out = A.copy()
    for _ in range(1,n):
        out = np.kron(out,A)
    return out


# 1. Enumerate the actual strings for the finite codes.
for n in range(1,11):
    for p in (0., .1, .2, .4, .5):
        w = sorted((p**sum(x)*(1-p)**(n-sum(x)) for x in product((0,1), repeat=n)),reverse=True)
        close(np.cumsum(w), [top(n,d,p) for d in range(1,2**n+1)])
close([top(4,d) for d in (1,2,4,5,8,9,10,11,16)],
      [.4096,.512,.7168,.8192,.896,.9216,.9472,.9728,1])
close(top(3,4),.896)

# 2. Typicality and binomial probabilities.
printed(h(.2),.72193)
for n,lo,hi,d,q in [(8,1,2,36,.6291456),(10,1,3,175,.771751936),
                    (20,3,5,21489,.59812307),(20,2,6,60439,.84413220)]:
    dim,mass = band(n,lo,hi)
    assert d==dim
    close(mass,q,5e-9)
close(.771751936*2**(10*(h(.2)-.2)),28.75)
for n in [10,20,50,100,200]:
    _,q=band(n,n//10,3*n//10)
    assert 1-q <= 16/n

# 3. Fixed-length codes.
printed(top(10,128),.79860)
# p. 54. Subtract the unrounded masses and check by counting the added words.
gain = top(10,256) - top(10,128)
close(gain, 48*.8**7*.2**3 + 80*.8**6*.2**4)
assert round(gain, 5) == .11409
printed(top(10,256),.91268)
assert ceil(10000*(h(.2)+.04))==7620
dim,mass=band(100,10,30)
assert (dim-1).bit_length()==86
printed(mass,.99161)

# 4. Spectra: compare matrix diagonalization and the analytic result.
a=np.array([1.,0.])
b=np.array([.6,.8])
rho=(projector(a)+projector(b))/2
U=np.array([[2.,1.],[1.,-2.]])/sqrt(5)
close(U.T@U,np.eye(2))
close(U.T@rho@U,np.diag([.8,.2]))
close(np.kron(U.T@a,U.T@b),[.8,-.4,.4,-.2])
for c in [0,.5,.6,1/sqrt(2),.8,1]:
    for t in [.5,.75]:
        y=np.array([c,sqrt(1-c*c)])
        eig=np.linalg.eigvalsh(t*projector(a)+(1-t)*projector(y))
        close(eig[0],(1-sqrt(1-4*t*(1-t)*(1-c*c)))/2)

# 5. Build the density operators without grouping types.
for n in range(1,7):
    vals=np.linalg.eigvalsh(tensor_power(rho,n))[::-1]
    close(np.cumsum(vals),[top(n,d) for d in range(1,2**n+1)])
close([top(5,8),top(5,16)],[.77824,.94208])

# 6. Compute the entanglement fidelity by applying Kraus operators to a purification.
def check_code(n,d,m):
    N=2**n
    M=2**m
    assert d<=M<=N
    weights=np.linalg.eigvalsh(tensor_power(rho,n))[::-1]
    V=np.eye(M,N)
    V[d:]=0
    E=[V]+[np.outer(np.eye(M)[0],r) for r in np.eye(N)[d:]]
    D=[V.T]+[np.outer(np.eye(N)[0],r) for r in np.eye(M)[d:]]
    close(sum(K.T@K for K in E),np.eye(N))
    close(sum(K.T@K for K in D),np.eye(M))
    psi=np.diag(np.sqrt(weights)).reshape(-1)
    prob=fidelity=0.
    for decoder in D:
        for encoder in E:
            out=(psi.reshape(N,N)@(decoder@encoder).T).reshape(-1)
            prob+=np.vdot(out,out).real
            fidelity+=abs(np.vdot(psi,out))**2
    close(prob,1)
    close(fidelity,top(n,d)**2)
    assert fidelity<=top(n,M)+1e-10
    return fidelity

close(check_code(2,3,2),.9216)
close(check_code(4,5,3),.67108864)
close(check_code(4,8,3),.802816)
close(check_code(5,16,4),.8875147264)
phi=np.kron(U.T@a,U.T@b)
P=np.diag([1.,1.,1.,0.])
out=P@projector(phi)@P+abs(phi[-1])**2*projector(np.eye(4)[0])
close(phi@out@phi,.9472)

# 7. Asymptotic bounds and finite examples.
assert ceil(80000*(h(.2)+.04))==60955
for lo,hi,bits,fid in [(20,60,174,.99935422),(30,50,159,.87839379)]:
    d,q=band(200,lo,hi)
    assert (d-1).bit_length()==bits
    printed(q*q,fid)

# 8. Wilde's example, the twenty-signal block and two shared pairs.
p=(1-1/sqrt(2))/2
printed(h(p),.60088)
# P. 130. Entropia della lettura e informazione mutua / Readout entropy and mutual information.
given = (h(0) + h(.5))/2
printed(h(.25), .81128)
printed(h(.25) - given, .31128)
# P. 137. All allowed memory sizes for an eight-qubit block.
for m in range(9):
    close(top(8, 2**m, .5), 2**(m-8))
    close(top(8, 2**m, 0), 1.)
printed(top(4,5,p),.89507)
printed(top(4,8,p)**2,.88725)
printed(-p*log2(p),.40588)
printed(-(1-p)*log2(1-p),.19499)
printed(h((1-sqrt(.52))/2),.58278)
for m,q,f in [(15,.83536,.69783),(16,.91688,.84067),(17,.96300,.92736),(18,.98970,.97951)]:
    actual=top(20,2**m)
    printed(actual,q)
    printed(actual**2,f)
state=np.diag([sqrt(.8),sqrt(.2)]).reshape(-1)
two=np.kron(state,state).reshape(2,2,2,2).transpose(0,2,1,3).reshape(4,4)
branch=np.diag([0,1,1,0])@two
close(np.linalg.norm(branch)**2,.32)
close(branch[1:3,1:3]/sqrt(.32),np.eye(2)/sqrt(2))
print("Modulo 12 · 8/8 OK · 146 slide · 24 lezioni")

