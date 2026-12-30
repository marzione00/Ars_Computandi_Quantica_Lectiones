"""Modulo 23 · Marzio De Corato, Danilo Bruschi · GPL-3.0"""
from math import sqrt, ceil, log, pi, sin, cos, comb
from itertools import product
from functools import lru_cache
import numpy as np

I = np.eye(2)
X = np.array([[0,1],[1,0]])
Y = np.array([[0,-1j],[1j,0]])
Z = np.diag([1,-1])
H = (X+Z)/sqrt(2)
CX = np.eye(4)[[0,1,3,2]]
pauli = dict(I=I,X=X,Y=Y,Z=Z)
plus = np.array([1.,0,0,1])/sqrt(2)
minus = np.array([1.,0,0,-1])/sqrt(2)


def check(x,y,tol=1.e-10):
    np.testing.assert_allclose(x,y,atol=tol,rtol=0.)


def rng(seed):
    return np.random.Generator(np.random.PCG64(seed))


def outer(v):
    return np.outer(v,v.conj())


def op(word):
    a = np.eye(1)
    for k in word:
        a = np.kron(a,pauli[k])
    return a


def bell(p):
    return (1-p)*outer(plus)+p*outer(minus)


def mean(rho,a):
    return float(np.trace(rho@a).real)


def pair_dist(rho,u,v):
    return np.array([mean(rho,np.kron(I+s*pauli[u],I+t*pauli[v]))/4
                     for s,t in product([1,-1],repeat=2)])


def discriminate(n):
    return 1-2.**(-n-1)


def tomography(rho):
    labels = [''.join(w) for w in product('IXYZ',repeat=2)]
    coeff = {w:mean(rho,op(w)) for w in labels}
    matrix = sum(a*op(w) for w,a in coeff.items())/4
    check(matrix,rho)
    return {k:round(v,8) for k,v in coeff.items() if abs(v)>1.e-10}


def measurement_table(p):
    return np.array([pair_dist(bell(p),u,v) for u,v in product('XYZ',repeat=2)])


def errors(p,n):
    m = 1-2*p
    return np.sqrt(np.array([1-m*m,3*(1-m*m),9-m*m])/n)


def snapshot(b,s):
    return (I+3*s*pauli[b])/2


def shadow_mean(p):
    avg = np.zeros((4,4),complex)
    for u,v in product('XYZ',repeat=2):
        prob = pair_dist(bell(p),u,v)
        for (s,t),a in zip(product([1,-1],repeat=2),prob):
            avg += a*np.kron(snapshot(u,s),snapshot(v,t))/9
    return avg


def record(n=900,seed=2300,p=.1):
    g = rng(seed)
    axes = g.integers(0,3,size=(n,2))
    mu = np.diag([1-2*p,2*p-1,1])[axes[:,0],axes[:,1]]
    s = 1-2*g.integers(0,2,size=n)
    prod = np.where(g.random(n)<(1+mu)/2,1,-1)
    t = prod*s
    rows = []
    for u,v in product(range(3),repeat=2):
        k = (axes[:,0]==u)&(axes[:,1]==v)
        a,b = int((prod[k]==1).sum()),int((prod[k]==-1).sum())
        rows.append([a,b,9*(a-b)/n,(a-b)/(a+b) if a+b else np.nan])
    return axes,np.column_stack([s,t]),np.array(rows)


def repetitions(n=900,R=20000,seed=2301):
    g = rng(seed)
    a = 1-2*g.binomial(n,.1,size=R)/n
    b = 1-2*g.binomial(n//3,.1,size=R)/(n//3)
    # XX positive, XX negative, all other settings.
    c = g.multinomial(n,[.9/9,.1/9,8/9],size=R)
    d = 9*(c[:,0]-c[:,1])/n
    m = c[:,0]+c[:,1]
    conditional = (c[:,0]-c[:,1])[m>0]/m[m>0]
    return np.array([[z.mean(),z.std(ddof=1),np.mean(abs(z-.8)>.1+1.e-12)]
                     for z in [a,b,d,conditional]])


def blocks(M,weight,eps,delta):
    b = ceil(4*3**weight/eps**2)
    k = ceil(2*log(M/delta)/log(4/3))
    if k%2==0:
        k+=1
    return b,k,b*k


def ry(t):
    return np.array([[cos(t/2),-sin(t/2)],[sin(t/2),cos(t/2)]])


def compress(v,theta=0.):
    # The last two wires are the data. Earlier wires are references.
    eye = np.eye(v.size//4)
    gate = np.kron(eye,np.kron(I,ry(-theta))@CX)
    r = (gate@v).reshape(-1,2)
    rho = gate.T@np.kron(r@r.conj().T,np.diag([1.,0.]))@gate
    return float(np.vdot(r[:,0],r[:,0]).real),float(np.vdot(v,rho@v).real),rho


def compression_curve(theta,alpha=pi/3):
    score = 0.
    for state,weight in [(plus,.6),(minus,.3),(np.array([0.,1.,0.,0.]),.1)]:
        v = CX@np.kron(I,ry(alpha))@CX@state
        score+=weight*compress(v,theta)[1]
    return score


def spin_table():
    z = np.array([[1-2*int(c) for c in f'{i:04b}'] for i in range(16)])
    m = z.mean(1)
    ghz = (np.eye(16)[0]+np.eye(16)[-1])/sqrt(2)
    prod = np.full(16,.25)
    states = [outer(ghz),np.diag(ghz**2),outer(prod)]
    return np.array([[m@np.diag(r),(m*m)@np.diag(r),mean(r,op('XXXX'))]
                     for r in states])


def pool(strings):
    # CNOT parity tree, keeping the second wire of each pair.
    out = np.array(strings,dtype=int)
    while out.shape[-1]>1:
        out = out[...,::2]^out[...,1::2]
    return out[...,0]


def classify(k,l):
    # Decisions on k Z records and l X records under the three hypotheses.
    check(k,int(k)); check(l,int(l))
    a,b = 8.**(-k),2.**(-l)
    return np.array([[1,0,0],[b,1-b,0],[a,0,1-a]])


@lru_cache(None)
def chain(n,g):
    assert n>=3 and g>0
    idx = np.arange(2**n)
    z = 1-2*((idx[:,None]>>np.arange(n-1,-1,-1))&1)
    diag = -(z*np.roll(z,-1,axis=1)).sum(1)
    mat = np.diag(diag.astype(float))
    for j in range(n):
        mat[idx,idx^(1<<j)] = -g
    e,V = np.linalg.eigh(mat)
    v = V[:,0]
    check(mat@v,e[0]*v)
    check(v**2,(v[::-1])**2,1.e-7)
    p = v**2
    m = z.mean(1)
    check(p.sum(),1.)
    return e[0],p@m**2,p@m**4,p,m


def score(n,g,cut):
    _,_,_,p,m = chain(n,g)
    return p[abs(m)>=cut].sum()


def learn(n,low=.5,high=1.5):
    grid = np.arange(0,n+1,2)/n
    acc = [(score(n,low,t)+1-score(n,high,t))/2 for t in grid]
    return np.column_stack([grid,acc]),float(grid[np.argmax(acc)])

def check_discrimination():
    A,D = bell(0),bell(.5)
    check(np.linalg.eigvalsh(A-D),[-.5,0,0,.5])
    check(pair_dist(A,'Z','Z'),pair_dist(D,'Z','Z'))
    check(pair_dist(A,'X','X'),[.5,0,0,.5])
    check(pair_dist(D,'X','X'),[.25]*4)
    for n in range(1,9):
        eigen = np.zeros(2**n)-2.**(-n)
        eigen[0] += 1
        check(.5+abs(eigen).sum()/4,discriminate(n))
    print("N, P(success)")
    for n in (1,4,6,8):
        print(n,discriminate(n))
    print("P(D | ++++++) =",1/65)


def check_tomography():
    a = (I+.4*X-.2*Y+.6*Z)/2
    check(np.linalg.det(a),.11)
    print(a,np.linalg.eigvalsh(a),sep="\n")
    bad = np.array([.8,.8,.6])
    print("r / ||r|| =",bad/np.linalg.norm(bad))
    print(tomography(bell(.1)))
    v = np.array([1.,0,0,1j])/sqrt(2)
    check([mean(outer(v),op(word)) for word in ('XX','YY','ZZ','XY')],[0,0,1,1])
    tab = measurement_table(.1)
    check(tab.sum(axis=1),np.ones(9))
    print("XX XY XZ YX YY YZ ZX ZY ZZ, (++,+-,-+,--)")
    print(tab)


def check_measurements():
    U = np.kron(H,I)@CX
    check(U.T@U,np.eye(4))
    check(U.T@op("ZI")@U,op("XX"))
    check(U.T@op("IZ")@U,op("ZZ"))
    check(-op("XX")@op("ZZ"),op("YY"))
    d = np.diag(U@bell(.1)@U.T)
    check(d,[.9,0,.1,0])
    c = (1-2*.05)**2
    v = (1-(c*.8)**2)/c**2
    check(ceil(v/.02**2),2211)
    print("P(00,01,10,11) =",d)
    print("N = 100, p_max =",1-.05**.01)
    print("SE, N_min =",sqrt(v/900),ceil(v/.02**2))


def check_shadows():
    for p in (0,.1,.5,1.):
        check(shadow_mean(p),bell(p))
    moments = np.zeros((3,3))
    for j,w in enumerate(('XX','YY','ZZ')):
        for v in (1,-1):
            t = np.zeros(3)
            t[j] = 9*v
            moments += (1+v*mean(bell(.1),op(w)))/18*outer(t)
    mu = np.array([.8,-.8,1])
    covariance = moments-outer(mu)
    check(covariance[0,1],.64)
    sign = np.array([1,-1,1])
    check(sign@covariance@sign,20.24)
    print("Cov =",covariance,sep="\n")
    print("SE(F+) =",sqrt(20.24/(16*900)))
    print("SE(XX), SE(YY), biased settings =",np.sqrt((np.array([4,16])-.64)/900))


def check_sampling():
    axes,out,tab = record()
    print("A B s t")
    for (a,b), (s,t) in zip(axes[:5],out[:5]):
        print("XYZ"[a],"XYZ"[b],s,t)
    print("XX YY ZZ    N+ N- linear conditional")
    print(tab[[0,4,8]])
    check(tab[[0,4,8],:2],[[111,10],[7,82],[84,0]])
    x,y,z = tab[[0,4,8],2]
    check([(1+x-y+z)/4,(1-x+y+z)/4],[.9,.02])
    result = repetitions()
    print("SE =",errors(.1,900))
    print("mean, SD, P(|error| > 0.1)")
    print(result)
    check(result[:3,1],errors(.1,900),.002)
    check(result[:,0],[.8]*4,.003)
    print("b, k, N =",blocks(100,2,.1,.05),blocks(100,4,.1,.05))
    check(blocks(100,2,.1,.05),[3600,53,190800])


def check_compression():
    check(CX@CX,np.eye(4))
    for v in (plus,minus,np.array([sqrt(3),0,0,1j])/2,
              (np.eye(8)[0]+np.eye(8)[7])/sqrt(2)):
        prob,F,recovered = compress(v)
        check([prob,F],[1,1])
        check(recovered,outer(v))
    check(compress(np.eye(4)[1])[1],0)
    for t in np.linspace(-pi,pi,101):
        check(compression_curve(t),.5+.4*cos(pi/3-t))
    for t in [0,pi/6,pi/3,pi/2,-pi/2,.34]:
        print("theta, F =",round(t,6),round(compression_curve(t),8))
    check((compression_curve(pi/2)-compression_curve(-pi/2))/2,.4*sin(pi/3))
    v = np.array([1.,0,1.,0])/sqrt(2)
    print("P(0), F =",compress(v)[:2])
    check(compress(v)[:2],[.5,.25])


def check_spins():
    tab = spin_table()
    check(tab,[[0,1,1],[0,1,0],[0,.25,1]])
    print("G, D, P    <M> <M²> <XXXX>")
    print(tab)
    strings = np.array(list(product([0,1],repeat=4)))
    check(pool(strings),strings.sum(1)%2)
    G = (np.eye(16)[0]+np.eye(16)[-1])/sqrt(2)
    D = np.diag(G*G)
    P = np.full(16,.25)
    A,B = 2*D,(np.eye(16)+op("XXXX"))/2
    check(A@B,outer(G))
    check(np.linalg.eigvalsh(outer(G)-A-B+np.eye(16)).min(),0.)
    print("F_G >=",.86-2*sqrt(log(40)/1000))
    parity = np.diag(1-2*pool(strings))
    for t in (0,pi/4,pi/2):
        rot = np.kron(ry(-t),ry(-t))
        u = np.kron(rot,rot)
        vals = [mean(r,u.T@parity@u) for r in (outer(G),D,outer(P))]
        x,y = cos(t)**4,sin(t)**4
        check(vals,[x+y,x,y])
        print("theta, <q> =",round(t,5),np.round(vals,6))
    for k in range(5):
        c = classify(k,4-k)
        check(c.sum(1),[1,1,1])
        print("k, risk =",k,1-c.trace()/3)
    print(classify(1,3))
    check(1-classify(1,3).trace()/3,1/12)


def check_chain():
    e,a,b,p,m = chain(4,1.)
    # Independent finite-ring value at g = 1, in units of J.
    check(e,-2/sin(pi/8))
    hist = [p[abs(m)==u].sum() for u in (0,.5,1.)]
    check(hist,[.08497091,.25,.66502909],1.e-8)
    print("P(|M| = 0, 1/2, 1) =",hist)
    print("n g E/J <M²> <M⁴> U P(|M|=1)")
    for n,expected in [(4,.55599890),(6,.58625962),(8,.60605671)]:
        check(chain(n,1.)[0],-2/sin(pi/(2*n)))
        for g in (.5,.75,.9,1.,1.1,1.25,1.5):
            e,a,b,p,m = chain(n,g)
            print(n,g,*[round(float(z),7) for z in [e,a,b,1-b/(3*a*a),score(n,g,1.)]])
        grid,t = learn(n)
        check(t,1.)
        print("t, A_train",grid,sep="\n")
        accuracy = (score(n,.9,t)+1-score(n,1.1,t))/2
        check(accuracy,expected,1.e-8)
        print("A_test =",accuracy)
    se = sqrt((.723*.277+.389*.611)/4000)
    print("SE, 95% CI =",se,(.556-1.96*se,.556+1.96*se))


if __name__ == "__main__":
    check_discrimination()
    check_tomography()
    check_measurements()
    check_shadows()
    check_sampling()
    check_compression()
    check_spins()
    check_chain()
    print("Modulo 23 · OK")
