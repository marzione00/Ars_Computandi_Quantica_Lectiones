"""Modulo 24 · Marzio De Corato, Danilo Bruschi · GPL-3.0"""
from math import ceil, sqrt, cos, sin, log, pi, atan2, exp
from itertools import product
import numpy as np

I = np.eye(2)
X = np.array([[0,1],[1,0]])
Y = np.array([[0,-1j],[1j,0]])
Z = np.diag([1,-1])
paulis = (I,X,Y,Z)
names = 'IXYZ'
H = (X+Z)/sqrt(2)
CX = np.eye(4)[[0,1,3,2]]
phi = np.array([1.,0,0,1])/sqrt(2)
plus = np.ones(2)/sqrt(2)
weights = np.array([.70,.15,.05,.10])


def check(a,b,tol=1.e-10):
    np.testing.assert_allclose(a,b,rtol=0.,atol=tol)


def outer(v):
    return np.outer(v,v.conj())


def apply(rho,probs=weights,aux=False):
    ops = [np.kron(I,P) if aux else P for P in paulis]
    return sum(p*A@rho@A.conj().T for p,A in zip(probs,ops))


def bloch(rho):
    return np.array([np.trace(A@rho).real for A in paulis[1:]])


def flip_probs(p):
    return np.array([p[2]+p[3],p[1]+p[3],p[1]+p[2]])


def invert_flips(q):
    x,y,z = q
    return np.array([1-(x+y+z)/2,(y+z-x)/2,(x+z-y)/2,(x+y-z)/2])


def local_se(q,sizes):
    v = np.array(q)*(1-np.array(q))
    return sqrt((v/np.array(sizes)).sum()/4)


def local_allocation(q,n):
    s = np.sqrt(q*(1-q))
    return n*s/s.sum()


def bell_vectors():
    return np.stack([np.kron(I,P)@phi for P in paulis],axis=1)


def bell_se(p,n):
    return sqrt(p*(1-p)/n)


def large_sample(p=weights,n=1200):
    return (np.diag(p)-np.outer(p,p))/n


def observed(r,p=weights):
    return (1-r)*p+r*p[[3,2,1,0]]


def corrected(f,r):
    if abs(1-2*r)<1.e-12:
        raise ValueError('r = 1/2')
    return ((1-r)*f[3]-r*f[0])/(1-2*r)


def rmse(r,n=1200,p=weights):
    q = flip_probs(p)
    f = observed(r,p)
    var = ((1-r)**2*f[3]+r*r*f[0])/(1-2*r)**2-p[3]**2
    return np.array([local_se(q,n/3),bell_se(p[3],n),
                     sqrt((f[3]-p[3])**2+f[3]*(1-f[3])/n),sqrt(var/n)])


def simulate(seed=2026,R=10000,r=.03):
    gen = np.random.Generator(np.random.PCG64(seed))
    x,y,z = [gen.binomial(400,a,R) for a in flip_probs(weights)]
    f = gen.multinomial(1200,weights,R).T/1200
    noisy = gen.multinomial(1200,observed(r),R).T/1200
    estimates = np.stack([(x+y-z)/800,f[3],noisy[3],corrected(noisy,r)])
    return np.column_stack([estimates.mean(1),rmse(r),
                            np.sqrt(((estimates-weights[3])**2).mean(1))])


def calibration(n,m,r=.03):
    # First-order uncertainty, independent calibration.
    return sqrt(rmse(r,n)[3]**2+((weights[0]-weights[3])/(1-2*r))**2*r*(1-r)/m)


def rz(theta):
    return np.diag(np.exp(-.5j*theta*np.array([1,-1])))


def choi(channel):
    blocks = [[channel(np.outer(u,v)) for v in I] for u in I]
    return np.block(blocks)/2


def decode(J,rho):
    return 2*np.trace((np.kron(rho.T,I)@J).reshape(2,2,2,2),axis1=0,axis2=2)


def process(channel):
    inputs = [outer(I[0]),outer(I[1]),outer(plus),(I+Y)/2]
    a,b,c,d = [bloch(channel(rho)) for rho in inputs]
    t = (a+b)/2
    return t,np.column_stack([c-t,d-t,(a-b)/2])


def damping(rho,gamma=.36):
    A = np.diag([1.,sqrt(1-gamma)])
    B = np.array([[0.,sqrt(gamma)],[0.,0.]])
    return A@rho@A.T+B@rho@B.T


def nll(q,counts=(10,10,40),n=100):
    k = np.array(counts)
    q = np.array(q)
    if np.any((q<=0)|(q>=1)):
        return np.inf
    return -float(k@np.log(q)+(n-k)@np.log1p(-q))


def fit_boundary():
    s = (4-sqrt(6))/10
    q = np.array([s,s,2*s])
    return q,invert_flips(q),nll(q)


def phase_prob(omega,t,axis='X',visibility=1.):
    return (1+visibility*{'X':cos,'Y':sin}[axis](omega*t))/2


def update(prior,probabilities,k,n):
    p = np.array(probabilities)
    w = np.array(prior)*p**k*(1-p)**(n-k)
    if w.sum()==0:
        raise ValueError('Zero evidence')
    return w/w.sum()


def entropy(p):
    return -sum(x*log(x,2) for x in p if x>0)


def information(prior,probs):
    return entropy([prior@probs,1-prior@probs])-sum(
        w*entropy([p,1-p]) for w,p in zip(prior,probs))


def fisher(omega,t,axis='X',visibility=1.):
    p = phase_prob(omega,t,axis,visibility)
    if not 0<p<1:
        raise ValueError('Nonregular probability')
    slope = visibility*t*(-sin(omega*t) if axis=='X' else cos(omega*t))/2
    return slope*slope/(p*(1-p))


def signs(n):
    S = np.array([[1,1,1,1],[1,1,-1,-1],[1,-1,1,-1],[1,-1,-1,1]])
    A = np.ones((1,1),dtype=int)
    for _ in range(n):
        A = np.kron(A,S)
    return A


def copies(n,eps=.1,delta=.05):
    return ceil(2*log(2*(4**n-1)/delta)/eps**2)


def budget(n,m):
    return np.array([rmse(.03,n+m)[0],calibration(n,m)])


def check_phase():
    phase = np.array([.90,0,0,.10])
    rho = apply(outer(phi),phase,True)
    check(np.diag(rho),[.5,0,0,.5])
    check(np.trace(rho@np.kron(X,X)),.8)
    check(bloch(apply(outer(plus),phase)),[.8,0,0])
    q = flip_probs(weights)
    check(q,[.15,.25,.20])
    for P,a in zip(paulis[1:],1-2*q):
        check(apply(P),a*P)
    for t in (0.,.1,.15):
        p = np.array([.60+t,.25-t,.15-t,t])
        check(p.sum(),1)
        check(flip_probs(p),[.15,.25,.40-2*t])
    print("01   q =",q,"   λ =",1-2*q)


def check_local():
    q = flip_probs(weights)
    check(invert_flips(q),weights)
    sample = np.array([64,104,76])/400
    check(invert_flips(sample),[.695,.145,.045,.115])
    check(local_se(q,400)**2,.000296875)
    check(local_se(sample,400),.01733,5.e-6)
    sizes = np.rint(local_allocation(q,1200)).astype(int)
    check(sizes,[360,437,403])
    for a,n in [(q,1188),(flip_probs(np.ones(4)/4),1875)]:
        assert local_se(a,n)<=.01<local_se(a,n-1)
    print("02   p̂ =",invert_flips(sample),"   n =",sizes,
          "   SE = %.6f"%local_se(q,sizes))


def check_bell():
    B = bell_vectors()
    check(B.conj().T@B,np.eye(4))
    check(B.conj().T@apply(outer(phi),weights,True)@B,np.diag(weights))
    U = np.kron(H,I)@CX
    check(abs(U@B)**2,np.eye(4)[:,[0,1,3,2]])
    f = np.array([834,180,60,126])/1200
    check(f.sum(),1)
    check(f[3],.105)
    cov = large_sample()
    check(cov.sum(0),np.zeros(4))
    check(cov[0,3],-.07/1200)
    check(cov[1:,1:].sum(),bell_se(.30,1200)**2)
    a = np.array([1.,1,-1,-1])
    check(a@cov@a,(1-.70**2)/1200)
    print("03   SE(Z) = %.6f   SE(err) = %.6f   SE(λX) = %.6f"%
          (bell_se(.10,1200),bell_se(.30,1200),sqrt(a@cov@a)))


def check_memory():
    r = .03
    f = observed(r)
    check(f,[.682,.147,.053,.118])
    B = bell_vectors()
    rho = apply(outer(phi),weights,True)
    A = np.kron(Z,I)
    check(B.conj().T@((1-r)*rho+r*A@rho@A)@B,np.diag(f))
    check(corrected(f,r),.10)
    check(corrected(np.array([818,177,63,142])/1200,r),113.2/1128)
    check(observed(.5)[0],observed(.5)[3])
    try:
        corrected(observed(.5),.5)
    except ValueError:
        pass
    else:
        raise AssertionError("Singular inverse")
    w = np.array([-r,0,0,1-r])/(1-2*r)
    a = w@large_sample(f,1)@w
    b = ((f[3]-f[0])/(1-2*r)**2)**2*r*(1-r)
    check([a,b],[.116347,.011856],.00000051)
    m = 1200*sqrt(b)/(sqrt(a)+sqrt(b))
    check(m,290.37,.005)
    check([calibration(900,300),calibration(600,600)],[.01299,.01462],5.e-6)
    table = simulate()
    check(table[:,1],[.01723,.00866,.02027,.00985],5.e-6)
    # Exact reference under the reported NumPy version, statistical check elsewhere.
    check(table[:,0],[.10,.10,.118,.10],.001)
    check(table[:,2],table[:,1],.001)
    if np.__version__=='2.3.5':
        check(table[:,2],[.01721,.00858,.02029,.00987],5.e-6)
    print("04         E         RMSE      MC")
    for label,row in zip("LBRC",table):
        print("    %s  %.5f   %.5f   %.5f"%(label,*row))
    print("     M* = %.2f   SE(900,300) = %.5f"%(m,calibration(900,300)))


def check_process():
    U = rz(pi/3)
    check(U.conj().T@U,I)
    def rotation(rho):
        return U@rho@U.conj().T
    def mixture(rho):
        return apply(rho,[.75,0,0,.25])
    B = bell_vectors()
    for channel in (apply,rotation,mixture,damping):
        J = choi(channel)
        check(J,J.conj().T)
        check(np.trace(J.reshape(2,2,2,2),axis1=1,axis2=3),I/2)
        assert np.linalg.eigvalsh(J).min()>-1.e-12
        for P in paulis:
            check(decode(J,P),channel(P))
    check(np.linalg.eigvalsh(choi(lambda rho:rho.T)),[-.5,.5,.5,.5])
    for channel in (rotation,mixture):
        check(np.diag(B.conj().T@choi(channel)@B),[.75,0,0,.25])
    check([bloch(c(outer(plus)))[1] for c in (rotation,mixture)],[sqrt(3)/2,0])
    check(process(apply)[1],np.diag([.7,.5,.6]))
    t,T = process(damping)
    check(t,[0,0,.36])
    check(T,np.diag([.8,.8,.64]))
    result = t+T@np.array([.6,0,.8])
    check(result,bloch(damping((I+.6*X+.8*Z)/2)))
    check((1+result[[0,2]])/2,[.74,.936])
    print("05   t =",t,"   diag(T) =",np.diag(T),"   r' =",result)


def check_likelihood():
    raw = np.array([.1,.1,.4])
    check(invert_flips(raw),[.7,.2,.2,-.1])
    q,p,loss = fit_boundary()
    check(flip_probs(p),q)
    assert p.min()>=0 and nll(raw)<loss<nll([.15,.15,.3])
    # At the active face, the gradient is a positive multiple of (1,1,-1).
    grad = 100*(q-raw)/(q*(1-q))
    check(grad,grad[0]*np.array([1,1,-1]))
    assert grad[0]>0
    check(loss,136.7131,.00005)
    c = 2*.9-1
    lam = (2*.78-1)/c
    prob = (1+c*lam**2)/2
    check(prob,.696)
    check(sqrt(1000*prob*(1-prob)),14.55,.005)
    print("06   p̂ =",p,"   NLL = %.6f   P(+|d=2) = %.3f"%(loss,prob))


def check_dynamics():
    frequencies = [pi/3,2*pi/3]
    def readings(t,axis):
        return np.array([phase_prob(w,t,axis) for w in frequencies])
    prior = update([.5,.5],readings(1,'X'),3,4)
    check(prior,[.9,.1])
    check(update(prior,readings(2,'X'),1,1),prior)
    y = readings(2,'Y')
    plus_a,minus_a = [update(prior,y,k,1)[0] for k in (1,0)]
    check([prior@y,plus_a,minus_a],[.84641,.99209,.39253],5.e-6)
    gains = [information(prior,readings(t,a)) for t,a in
             [(1,'X'),(2,'X'),(2,'Y'),(3,'X')]]
    check(gains,[.07001,0,.26417,.46900],5.e-6)
    check(fisher(pi/3,2),4)
    check(fisher(pi/8,4,visibility=exp(-1)),16*exp(-2))
    check(atan2(.86,.5),1.04417,5.e-6)
    U = np.diag(np.exp(-1j*np.diag(np.kron(Z,I)+.4*np.kron(Z,Z))))
    joint = outer(U@np.kron(plus,plus))
    reduced = np.trace(joint.reshape(2,2,2,2),axis1=1,axis2=3)
    check(bloch(reduced),[cos(2)*cos(.8),sin(2)*cos(.8),0])
    print("07   P(+) = %.5f   P(A|+) = %.5f   P(A|−) = %.5f"%
          (prior@y,plus_a,minus_a))
    print("     I (bit) =",np.round(gains,5),"   (x,y) =",bloch(reduced)[:2])


def check_resources():
    S = signs(2)
    check(S.T@S,16*np.eye(16))
    p = np.zeros(16)
    p[[0,4,1,5]] = [.8,.05,.05,.1]
    lam = S@p
    check(lam[[12,3,15]],[.70,.70,.80])
    check(S.T@lam/16,p)
    limits = [copies(n) for n in (1,2,4,8,16)]
    check(limits,[958,1280,1847,2956,5174])
    local = local_se(flip_probs(weights),800)
    known = rmse(.03,800)[3]
    estimated = calibration(700,300)
    check([local,known,estimated],[.01218,.01206,.01434],5.e-6)
    assert known<local<estimated
    print("08   N =",limits)
    print("     SE(local, known r, estimated r) =",np.round([local,known,estimated],5))


if __name__ == "__main__":
    check_phase()
    check_local()
    check_bell()
    check_memory()
    check_process()
    check_likelihood()
    check_dynamics()
    check_resources()
    print("Modulo 24 · OK")

