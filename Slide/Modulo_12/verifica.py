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

# Pp. 2–18. Reconstruct the second toss and distinguish the two error rates.
pair_law = np.kron([.8, .2], [.8, .2])
pairs = list(product((0, 1), repeat=2))
decoded = [(0, y) for x, y in pairs]
block_errors = [word != guess for word, guess in zip(pairs, decoded)]
symbol_errors = [sum(x != y for x, y in zip(word, guess))
                 for word, guess in zip(pairs, decoded)]
close([np.dot(pair_law, block_errors), np.dot(pair_law, symbol_errors)/2],
      [.20, .10])
close([comb(4, k)*.8**(4-k)*.2**k for k in range(5)],
      [.4096, .4096, .1536, .0256, .0016])
close([top(4, 8)-top(4, 5), top(4, 8)-top(4, 4)], [.0768, .1792])

# Pp. 19–54. Integer numerators for p = 1/5 avoid rounding the class weights.
def exact_band(n, lo, hi):
    numerator = sum(comb(n, k)*4**(n-k) for k in range(lo, hi+1))
    return numerator / 5**n

close([.8**10, .8**20], [.10737, .01153], 5e-6)
close(.8**50, .0000143, 5e-8)
close(-log2(.2)+log2(.8), 2)
close([exact_band(10, k, k) for k in (1, 2, 3)],
      [.268435, .301990, .201327], 5e-7)
close(sum([.268435, .301990, .201327]), .771751936, 5e-7)
printed(exact_band(10, 1, 3)-exact_band(10, 2, 2), .46976)
printed([exact_band(n, n//10, 3*n//10) for n in (20, 50, 100)],
        [.84413, .95070, .99161])
printed(exact_band(20, 2, 6)-exact_band(20, 3, 5), .24601)
words = sorted((x for x in range(1024) if 1 <= bin(x).count("1") <= 3),
               key=lambda x: (bin(x).count("1"), x))
assert len(words) == 175 and words[12] == int("0000000110", 2)
assert format(words.index(6), "08b") == "00001100"
assert format(len(words), "08b") == "10101111"
close(1-exact_band(10, 1, 3), .228248064)
close(top(10, 256), exact_band(10, 0, 3) + 80*4**6/5**10)
close(top(10, 128), .7985954816)
close(top(10, 256), .9126805504)
close([.64/(n*.04**2) for n in (10000, 40000, 80000)], [.04, .01, .005])
assert 10000*(h(.2)-.60-.08) > 419
printed(log2(band(100, 10, 30)[0]), 85.36308)

# Pp. 55–90. Compare the signal basis, eigenbasis and the projected state.
close(rho, [[.68, .24], [.24, .32]])
close(np.linalg.det(rho), .16)
close((U.T@a)**2, (U.T@b)**2)
close([.8**2+.2**2, 2*.8*.2, (.8**2+.2**2)**2], [.68, .32, .4624])
printed([h(.32), h(.2)-h(.1)], [.90438, .25293])
eig_rho = U.T@rho@U
close(np.diag(np.kron(eig_rho, eig_rho)), pair_law)
q_pair = np.trace(P@np.diag(pair_law))
close(q_pair, .96)
kept = P@phi
close(np.vdot(kept, kept), q_pair)
conditioned = kept/sqrt(q_pair)
close(abs(conditioned)**2, [2/3, 1/6, 1/6, 0])
close(abs(np.vdot(phi, conditioned))**2, q_pair)
antisymmetric = np.array([0., 1., -1., 0.])/sqrt(2)
close(P@antisymmetric, antisymmetric)
close(antisymmetric@np.diag(antisymmetric**2)@antisymmetric, .5)
printed([2**(-2*(h(.2)+.6)), 2**(-2*(h(.2)-.6))], [.16, .84449])
for angle, expected in [(0, .8), (30, .65), (45, .5)]:
    theta = np.deg2rad(angle)
    direction = np.array([np.cos(theta), np.sin(theta)])
    close(direction@eig_rho@direction, expected)

# Pp. 91–108. Keep the phases, then compare the two fidelity tests.
V4 = np.zeros((8, 16))
V4[np.arange(5), [0, 1, 2, 4, 8]] = 1
example = (np.eye(16)[1]+1j*np.eye(16)[8])/sqrt(2)
close(V4@example, (np.eye(8)[1]+1j*np.eye(8)[4])/sqrt(2))
close(V4.T@V4@example, example)
close(V4.T@np.eye(8)[7], np.zeros(16))
local_fidelities = []
for x, y in product([a, b], repeat=2):
    block = np.kron(U.T@x, U.T@y)
    returned = P@projector(block)@P + abs(block[-1])**2*projector(np.eye(4)[0])
    close(np.trace(returned), 1)
    local_fidelities.append(np.vdot(block, returned@block).real)
close(local_fidelities, [.9472]*4)
close(np.mean(local_fidelities)-check_code(2, 3, 2), .04*.64)
printed(top(4, 8)**2-top(4, 5)**2, .13173)
close([1-sqrt(.9216), sqrt(1-.9216)], [.04, .28])
assert top(4, 10)**2 < .90 <= top(4, 11)**2
printed([top(4, 11)**2, top(5, 8)**2, .90-top(5, 16)**2],
        [.94634, .60566, .01249])

# Pp. 109–126. Finite block bounds and the distinction between the two tests.
close(.995**2, .990025)
assert 60955 < .8*80000
for lo, hi, bits, log_dim, target in [(20, 60, 174, 173.01631, .999677),
                                      (30, 50, 159, 158.88412, .937227)]:
    dim, mass = band(200, lo, hi)
    close(mass, exact_band(200, lo, hi))
    printed(log2(dim), log_dim)
    close(mass, target, 5e-7)
    assert ceil(log2(dim)) == bits
assert top(4, 8) < .90
q16 = top(5, 16)
assert .88 < q16**2 < .90 < q16 < .95
close(.64/sqrt(10000), .0064)

# Pp. 127–143. Independent diagonalization and count of available directions.
plus = np.ones(2)/sqrt(2)
source = (projector(a)+projector(plus))/2
lam = np.linalg.eigvalsh(source)
close(lam, [p, 1-p])
close(-lam*np.log2(lam), [.405885, .194991], 5e-7)
printed(h(.2)-h(p), .12105)
printed(top(4, 8, p), .94194)
qutrit = np.array([.5, .25, .25])
close(np.sort(np.kron(qutrit, qutrit))[1:].sum(), 15/16)
n_complete = sum(comb(20, k) for k in range(7))
assert n_complete == 60460
for m, extra in [(16, 5076), (17, 70612)]:
    assert 2**m-n_complete == extra
    close(top(20, 2**m), exact_band(20, 0, 6)+extra*4**13/5**20)
assert top(20, 2**16)**2 < .90 < top(20, 2**17)**2
close([abs(two[0, 0])**2, np.linalg.norm(branch)**2, abs(two[3, 3])**2],
      [.64, .32, .04])

print("Modulo 12 · 8/8 OK · 146 slide · 24 lezioni")
