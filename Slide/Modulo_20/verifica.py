"""Modulo 20 · Marzio De Corato, Danilo Bruschi · Python 3 + NumPy · GPL-3.0"""
from math import pi, sin, cos, sqrt, acos, exp, ceil
import numpy as np

def check(actual, expected, tolerance=1e-10):
    np.testing.assert_allclose(actual, expected, rtol=0, atol=tolerance)


def circuit(angles):
    a,b = angles
    u = lambda t: np.array([cos(t/2), sin(t/2)])
    psi = np.kron(u(a), u(b))
    probabilities = abs(psi)**2
    z = np.diag([1.,-1.])
    zz = np.kron(z,z)
    cnot = np.eye(4)[[0,1,3,2]]
    phi = cnot @ psi
    f = psi.conj() @ zz @ psi
    check(probabilities.sum(), 1)
    check(cnot.T @ np.kron(np.eye(2),z) @ cnot, zz)
    check(phi.conj() @ np.kron(np.eye(2),z) @ phi, f)
    check(phi.conj() @ zz @ phi, cos(b))
    return f, probabilities, np.linalg.det(phi.reshape(2,2))


def forward(t,x):
    s = np.sin(t*x)
    return s.prod(1), (x*np.cos(t*x)*s[:,::-1]).sum(1)


def shift(t, x):
    x = np.asarray(x, dtype=float)
    a = pi/2-t*x
    val = lambda angles: circuit(angles)[0]
    f = val(a)
    df = np.array([-xi*(val(a+h)-val(a-h))/2
                   for xi,h in zip(x,np.eye(2)*pi/2)])
    check([f,df.sum()], np.array(forward(t,x[None,:])).ravel())
    eps = 1e-5
    check(df.sum(), (val(a-eps*x)-val(a+eps*x))/(2*eps), 2e-9)
    return f, df[0], df[1], df.sum()


def parity():
    f,p,d = circuit([pi/4,pi/4])
    check([p[1]+p[2],f,d], [.25,.5,.25])
    check(1/(1+exp(1.5)),.18243,5e-6)
    check(shift(pi/4,[1,1]), [.5,.5,.5,1])
    check(shift(pi/4,[1,-1]), [-.5,-.5,-.5,-1])
    for angle in [pi/6,pi/4,1.9242315]:
        for x in np.linspace(-1,1,11):
            for y in np.linspace(-1,1,11):
                shift(angle,[x,y])
    t = pi/6
    L = lambda u: .5*cos(u)**4
    check([L(t+pi/4)-L(t-pi/4), (sin(t)**2-1)*sin(2*t)],
          [-sqrt(3)/4,-3*sqrt(3)/8])
    return p


def shots():
    m = 2*np.array([77,24,74,28,78])/100-1
    df = (m[2]+m[4]-m[1]-m[3])/2
    v = .75/100
    variance = (v+.25)*(v+1)-.25
    check([df,(m[0]-1)*df,variance,.125+v/2],[1,-.46,.00943125,.12875])
    check((2*308/400-2)*(2*292/400-2)/2,.1242)
    return m, df, variance


def sample_gradient(seed=2026, runs=50000):
    rng = np.random.Generator(np.random.PCG64(seed))
    counts = rng.binomial(100,[.75,.25,.75,.25,.75],(runs,5))
    a,b,c,d,e = 2*counts.T/100-1
    estimates = (a-1)*(c+e-b-d)/2
    return estimates.mean(), estimates.std(ddof=1), ((a-1)**2).mean()/2

def dataset(seed):
    rng = np.random.Generator(np.random.PCG64(seed))
    x = rng.uniform(-1,1,(400,2))
    clean = np.where(x.prod(1)>0,1,-1)
    y = clean*np.where(rng.random(400)<.1,-1,1)
    return x,y

def trial(seed):
    x,y = dataset(seed)
    t = pi/4
    candidates = []
    for step in range(61):
        if step in (0,1,5,20,60):
            f,_ = forward(t,x[240:320])
            candidates.append((np.mean((f-y[240:320])**2)/2,step,t))
        if step<60:
            f,df = forward(t,x[:240])
            t -= .2*np.mean((f-y[:240])*df)
            assert 0<t<pi
    val,step,t = min(candidates)
    def test(angle):
        f,_ = forward(angle,x[320:])
        return np.mean((f-y[320:])**2)/2, np.mean(np.where(f>0,1,-1)==y[320:])
    return step,t,val,*test(pi/4),*test(t)


def benchmark():
    result = np.array([trial(s) for s in range(2026,2046)])
    check(result[:,0],60)
    check(result[:,4],result[:,6])
    check(result[0,1:],[1.92423,.34467,.43696,.8625,.39999,.8625],5e-6)
    check(result[:,3:].mean(0),[.40254,.911875,.27100,.911875],5e-6)
    reduction = result[:,3]-result[:,5]
    assert (reduction>0).all()
    check([reduction.mean(),reduction.std(ddof=1)],[.13155,.03122],5e-6)
    return result


def loss(t):
    return cos(t)**4/2


def grad(t):
    return -2*sin(t)*cos(t)**3


def descent():
    t = pi/4
    rows = []
    for step in range(6):
        rows.append([step,t,sin(t)**2,loss(t),grad(t)])
        t -= .2*grad(t)
    check(rows[1][1:],[.88540,.59933,.08027,-.39268],5e-6)
    check(rows[2][1:4],[.96393,.67477,.05289],5e-6)
    momentum = rows[1][1]-.2*(.9*rows[0][-1]+rows[1][-1])
    check([momentum,loss(pi/4+2)],[1.05393,.38579],5e-6)
    return np.array(rows)


def adam():
    t = pi/4
    m = v = 0.
    rows = []
    for k in (1,2):
        g = grad(t)
        m = .9*m+.1*g
        v = .99*v+.01*g*g
        u,w = m/(1-.9**k),v/(1-.99**k)
        t -= .1*u/(sqrt(w)+1e-8)
        rows.append([g,m,v,u,w,t,loss(t)])
    check(rows[-1],[-.39268,-.08427,.004017,-.44352,.20186,.98411,.04696],5e-6)
    return np.array(rows)


def spsa(c):
    F = lambda w: .5*(np.sin(w).prod()-1)**2
    delta = np.array([[1,1],[1,-1],[-1,1],[-1,-1]])
    return np.array([(F(pi/4+c*d)-F(pi/4-c*d))/(2*c*d) for d in delta])


def geometry():
    def metric(psi, x):
        step = 1e-5
        a = psi(x)
        jac = np.stack([(psi(x+h)-psi(x-h))/(2*step)
                        for h in step*np.eye(len(x))],axis=1)
        perp = np.eye(len(a))-np.outer(a,a.conj())
        return (jac.conj().T@perp@jac).real
    ry = lambda t: np.array([cos(t/2),sin(t/2)])
    psi = lambda p: np.kron(ry(pi/2-p[0]),ry(pi/2-p[1]))
    check(metric(lambda p: np.exp(1j*p[0])*ry(.7),[1.]),[[0.]])
    G = metric(psi,np.array([pi/4,pi/4]))
    check(G,np.eye(2)/4)
    check(np.ones(2)@G@np.ones(2),.5)
    check(loss(pi/4+.2),.04660,5e-6)
    M = metric(lambda p:ry(p.sum()),np.array([.25,.25]))
    check(M,np.ones((2,2))/4)
    h = np.linalg.pinv(M,rcond=1e-9)@np.array([.1,.1])
    r = np.linalg.solve(M+.1*np.eye(2),[.101,.099])
    check(h,[.2,.2])
    check(r,[1/6+.01,1/6-.01])
    return G,M,h,r


def bandit(t):
    p = sin(t/2)**2
    joint = np.diag([1-p,p]) @ np.array([[.8,.2],[.2,.8]])
    J = joint[:,1].sum()
    check(J,.5-.3*cos(t))
    return joint,J,.3*sin(t)


def reinforce(t,b):
    if not 0<t<pi:
        raise ValueError("0 < theta < pi")
    P,J,dJ = bandit(t)
    s = np.array([-sin(t/2)/cos(t/2),cos(t/2)/sin(t/2)])[:,None]
    z = s*(np.array([0,1])-b)
    avg = (P*z).sum()
    check((P*s).sum(),0)
    check(avg,dJ)
    return z,avg,(P*(z-avg)**2).sum()


def simulate(seed=2026,n=100000):
    rng = np.random.Generator(np.random.PCG64(seed))
    t = pi/3
    actions = (rng.random(n)<sin(t/2)**2).astype(int)
    rewards = (rng.random(n)<np.where(actions==1,.8,.2)).astype(int)
    joint = np.bincount(2*actions+rewards,minlength=4).reshape(2,2)/n
    gradients = []
    for b in [0,.35,.65]:
        values = reinforce(t,b)[0][actions,rewards]
        gradients.append([b,values.mean(),values.var(ddof=1)])
    return joint,np.array(gradients)


def trajectories():
    t = pi/3
    P,J,dJ = bandit(t)
    check(P,[[.60,.15],[.05,.20]])
    check([reinforce(t,b)[2] for b in [0,.35,.65]],[.5825,.25,.16])
    check(bandit(t+.2*dJ)[1],.36370,5e-6)
    check(bandit(t+.2*.65*sqrt(3))[1],.41179,5e-6)
    scores = np.array([-1/sqrt(3),sqrt(3)])
    means = np.zeros(3)
    examples = []
    for a0,p0 in enumerate(P.sum(axis=1)):
        for (a1,r),p1 in np.ndenumerate(P):
            g0,g1 = .2+.9*r,r
            h0,h1 = scores[a0],scores[a1]
            row = np.array([g0*(h0+h1),g0*h0+.9*g1*h1,g0*h0+.9*(g1-.35)*h1])
            means += p0*p1*row
            if (a0,a1)==(0,1):
                examples.append(row)
    check(means,.9*dJ)
    check(examples[0],[.23094,-.11547,-.66107],5e-6)
    check(examples[1][:2],[1.27017,.92376],5e-6)
    return np.array(examples),means


def qlearning():
    W = np.array([[-.25,.25],[.25,-.25]])
    z = np.cos(np.arccos([.6,-.6]))
    q = .5+W@z
    check(q,[.2,.8])
    target = lambda r,done: r+.9*(1-done)*q.max()
    Y = target(.2,False)
    check([Y,target(1,True),target(0,True),.2+.9*(q@[.75,.25])],[.92,1,0,.515])
    values = [.4]
    for k in range(12):
        values.append(values[-1]+.25*(Y-values[-1]))
    check(values,Y-.52*.75**np.arange(13))
    check(values[:3],[.4,.53,.6275])
    def network(t):
        return .5+np.array([-1,1])*cos(t)/2
    t = acos(.2)
    L = lambda u:.5*(network(u)[0]-Y)**2
    g = (network(t)[0]-Y)*sin(t)/2
    check(g,(L(t+1e-5)-L(t-1e-5))/2e-5)
    check((L(t)+.5*(1-q.max())**2)/2,.0776)
    after = network(t-.25*g)
    check(after,[.43138,.56862],5e-6)
    return np.array(values),network(t),after


def budget():
    variance = (2-.51**2-.49**2)/4
    copies = [2*ceil(variance/s**2) for s in [.005,.0025]]
    check(copies,[29996,119984])
    return copies


if __name__=="__main__":
    print("P(ab)",parity())
    print("Shots",shots(),sample_gradient())
    print("PCG64",benchmark().mean(axis=0))
    print("GD",descent()[:3])
    print("Adam",adam())
    check(spsa(.1).mean(0),[-.24834]*2,5e-6)
    check(spsa(.0001).mean(0),[-.25]*2,1e-8)
    print("G",geometry())
    print("REINFORCE",simulate(),trajectories())
    print("Q",qlearning(),budget())
    print("OK · Modulo 20")

