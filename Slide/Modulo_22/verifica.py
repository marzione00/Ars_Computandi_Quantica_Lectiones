"""Modulo 22 · Marzio De Corato, Danilo Bruschi · GPL-3.0"""
from math import pi, sin, cos, exp, log, sqrt, tanh, cosh, sinh, acos, asin, ceil
from itertools import product
import numpy as np

I = np.eye(2)
X = np.array([[0.,1.],[1.,0.]])
Z = np.diag([1.,-1.])
H = np.array([[1.,1.],[1.,-1.]])/sqrt(2)
CX = np.eye(4)[[0,1,3,2]]
XX,ZZ = np.kron(X,X),np.kron(Z,Z)
P = np.array([450.,50.,50.,450.])/1000
U = np.full(4,.25)
star = 2*asin(sqrt(.1))


def check(a,b,tol=1e-10):
    np.testing.assert_allclose(a,b,atol=tol,rtol=0)


def tv(p,r):
    return np.abs(p-r).sum()/2


def entropy(p):
    w = p[p>0]
    return -w@np.log(w)


def kl(p,r):
    if np.any((p>0)&(r==0)):
        return np.inf
    i = p>0
    return p[i]@np.log(p[i]/r[i])


def law(q):
    return np.array([1-q,q,q,1-q])/2


def ry(t):
    c,s = cos(t/2),sin(t/2)
    return np.array([[c,-s],[s,c]])


def born(t):
    gate = CX@np.kron(H,ry(t))
    check(gate.T@gate,np.eye(4))
    return gate[:,0]


def nll(q,r=.1):
    return entropy(law(r))+kl(law(r),law(q))


def mass(t):
    return sin(t/2)**2


def kernel(a):
    m = np.array([[1.,a],[a,1.]])
    return np.kron(m,m)


def mmd(p,r,K):
    d = p-r
    return d@K@d


def unbiased(counts,ref):
    n = sum(counts)
    if n<2:
        raise ValueError('n >= 2')
    return (counts@(counts-1))/(n*(n-1))-2*ref@counts/n+ref@ref


def gradient(t):
    # Shift the probabilities before applying the chain rule.
    probs = [born(t+d)**2 for d in [0,pi/2,-pi/2]]
    b,u,v = probs
    return (b-P)@(u-v)


def train(steps=10,eta=1.):
    t = pi/2
    rows = []
    for i in range(steps+1):
        q = mass(t)
        g = gradient(t)
        check(g,(q-.1)*sin(t))
        rows.append([i,t,q,mmd(P,law(q),np.eye(4)),g])
        t -= eta*g
    return np.array(rows)


def sample(seed=2200):
    rng = np.random.Generator(np.random.PCG64(seed))
    counts = rng.multinomial(400,law(.1))
    return counts, tv(counts/400,P), ((counts/400-P)**2).sum(), unbiased(counts,P)


def replicas(n=400,reps=20000,seed=2201):
    rng = np.random.Generator(np.random.PCG64(seed))
    rows = rng.multinomial(n,P,size=reps)
    disc = (rows[:,1]+rows[:,2])/n
    plug = ((rows/n-P)**2).sum(1)
    unb = plug-(1-(rows**2).sum(1)/n**2)/(n-1)
    check(unb[:10],[unbiased(k,P) for k in rows[:10]])
    return np.array([disc.mean(),disc.std(ddof=1),plug.mean(),unb.mean(),np.mean(unb<0)])


def shift_mc(n=400,reps=20000,seed=2202):
    rng = np.random.Generator(np.random.PCG64(seed))
    t = pi/3
    q = np.array([mass(t+d) for d in (0,pi/2,-pi/2)])
    h = rng.binomial(n,q,size=(reps,3))/n
    est = (h[:,0]-.1)*(h[:,1]-h[:,2])
    a,b = q[0]-.1,q[1]-q[2]
    va = q[0]*(1-q[0])/n
    vb = q[1:]@(1-q[1:])/n
    return np.array([a*b,est.mean(),sqrt(va*vb+a*a*vb+b*b*va),est.std(ddof=1)])


def gibbs(h,beta=1.):
    vals,v = np.linalg.eigh(h)
    w = np.exp(-beta*vals)
    rho = (v*(w/w.sum()))@v.conj().T
    check(np.trace(rho),1)
    return rho,w.sum()


def hidden(w):
    # Enumerate both hidden values for each visible pair.
    table = np.array([[exp(w*h*(x+y)) for h in (1,-1)]
                      for x,y in product((1,-1),repeat=2)])
    return table/table.sum()


def field(a,b):
    return gibbs(-a*Z-b*X)[0]


def transverse(J,h):
    return gibbs(-J*ZZ-h*np.kron(X,I))[0]


def slope(a,b):
    r = np.hypot(a,b)
    if r==0:
        return 1.
    return b*b*tanh(r)/r**3+(a/r)**2/cosh(r)**2


def discriminator(p,r):
    return np.divide(p,p+r,out=np.full_like(p,.5),where=p+r>0)


def success(p,r):
    return np.maximum(p,r).sum()/2


def game(p,r):
    d = discriminator(p,r)
    i,j = p>0,r>0
    val = p[i]@np.log(d[i])+r[j]@np.log(1-d[j])
    mean = (p+r)/2
    check(val,-log(4)+kl(p,mean)+kl(r,mean))
    return val


def distinguish(q):
    psi = born(2*asin(sqrt(q)))
    rho,sigma = np.outer(psi,psi),np.diag(law(q))
    check(rho.diagonal(),sigma.diagonal())
    W = np.kron(H,H)
    a,b = [(W@m@W.T).diagonal() for m in [rho,sigma]]
    eig = np.linalg.eigvalsh(rho-sigma)
    return a,b,eig,success(a,b),.5+np.abs(eig).sum()/4



def check_distribution():
    check(P.reshape(2,2).sum(0),[.5,.5])
    check(P.reshape(2,2).sum(1),[.5,.5])
    check([tv(P,U),P@ZZ.diagonal(),U@ZZ.diagonal()],[.4,.8,0])
    check([entropy(P),kl(P,U),kl(U,P)],[1.01823015,.36806421,.51082562],5e-9)
    check([nll(x) for x in [.01,.1,.25,.5]],[1.16271,1.01823,1.09069,1.38629],5e-6)
    assert np.isinf(nll(0)) and np.isinf(nll(1))
    check(nll(mass(star+.02))-nll(.1),.00019827,5e-9)
    check(nll(.1,.14),1.10612,5e-6)
    psi = born(star)
    check(psi,np.array([3,1,1,3])/sqrt(20))
    R = psi.reshape(2,2)
    check(np.linalg.eigvalsh(R@R.T),[.2,.8])
    v = np.kron(Z,I)@psi
    check(v**2,P)
    check([psi@v,psi@XX@psi,v@XX@v],[0,1,-1])
    check([P@P,.5*(2-P@P)],[.41,.795])
    print('P, TV, H, KL',P,tv(P,U),entropy(P),kl(P,U))


def check_learning():
    h = 1e-5
    for t in np.linspace(0,pi,41):
        q = mass(t)
        check(born(t)**2,law(q))
        for a in [0,.5,.9,1]:
            check(mmd(P,law(q),kernel(a)),(q-.1)**2*(1-a)**2)
        check(gradient(t),((mass(t+h)-.1)**2-(mass(t-h)-.1)**2)/(2*h))
    t = pi/3
    naive = ((mass(t+pi/2)-.1)**2-(mass(t-pi/2)-.1)**2)/2
    check([gradient(t),naive],[.12990381,.34641016],5e-9)
    check(train()[-1,1:4],[.68375005,.11239538,.00015365],5e-9)
    print('shift, loss shift',gradient(t),naive)
    print('t, phi, q, F, gradient\n',train()[[0,1,2,5,10]])


def check_sampling():
    counts,d,v,u = sample()
    check(counts,[170,18,25,187])
    check([d,v,u],[.03,.0011125,-.000378446115])
    check(replicas(),[.100021375,.01500347413,.001484996875,.000009979073,.66635])
    check(shift_mc(),[.129903811,.13002494,.018940439,.018802337],5e-9)
    for prob,n in [(.05,59),(1/1024,3067)]:
        assert (1-prob)**n<=.05<(1-prob)**(n-1)
    print('counts, TV, V, U',counts,d,v,u)
    print('q, sd, V, U, Pr(U<0)',replicas())
    print('gradient, MC, sd, MC sd',shift_mc())


def check_thermal():
    w = log(9+sqrt(80))/2
    T = hidden(w)
    check(T.sum(1),P)
    check(T.sum(0),[.5,.5])
    check(gibbs(-log(3)*ZZ)[0],np.diag(P))
    check(gibbs(-log(3)*ZZ,.5)[0],np.diag(law(.25)))
    check(transverse(.8,.6),(np.eye(4)+tanh(1)*(.8*ZZ+.6*np.kron(X,I)))/4)
    check(field(.8,.6),(I+tanh(1)*(.8*Z+.6*X))/2)
    for a,b in [(.8,.6),(0.,1.),(0.,0.),(.8,0.)]:
        h = 1.e-5
        diff = (field(a+h,b)-field(a-h,b))/(2*h)
        check(np.trace(Z@diff),slope(a,b))
    p = field(.8,.6)[0,0]
    g = (p-.9)*slope(.8,.6)/(2*p*(1-p))
    check(g,-.16469162,5e-9)
    print('w, P(h=+1 | x)',w,T[:,0]/P)
    print('rho, slope, gradient',field(.8,.6),slope(.8,.6),g)


def check_game():
    check(discriminator(P,U),[9/14,1/6,1/6,9/14])
    check(game(P,U),-1.18279591,5e-9)
    check(game(P,P),-log(4))
    for q in np.linspace(0,1,41):
        check(success(P,law(q)),(1+tv(P,law(q)))/2)
        game(P,law(q))
    a,b,eig,px,opt = distinguish(.1)
    check([a,b],[[.8,0,0,.2],U])
    check([px,opt],[.775,.5+(.5+sqrt(.52))/4])
    check(eig,[-.45,(.5-sqrt(.52))/2,-.05,(.5+sqrt(.52))/2])
    r = (eig[-1]-.45)/.3
    direction = np.array([1,r,r,1])/sqrt(2*(1+r*r))
    check(.5*(1+(direction@born(star))**2-P@(direction**2)),opt)
    check(distinguish(0.)[-2:],[.75,.75])
    print('D, game, JS',discriminator(P,U),game(P,U),(game(P,U)+log(4))/2)
    print('X, mixture, spectrum, pX, optimum',distinguish(.1))


if __name__=='__main__':
    check_distribution()
    check_learning()
    check_sampling()
    check_thermal()
    check_game()
    print('OK · Modulo 22')
