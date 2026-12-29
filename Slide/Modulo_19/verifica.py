"""Modulo 19 · Quantum kernels and unsupervised learning. Python 3 + NumPy."""
from math import ceil, cos, log, pi, sin, sqrt
from itertools import product
import numpy as np

X = np.array(list(product([1., -1.], repeat=2)))
y = X.prod(axis=1)
theta = pi/4


def check(x, expected, tol=1e-10):
    np.testing.assert_allclose(x, expected, atol=tol, rtol=0)


def rotation(a):
    c, s = cos(a/2), sin(a/2)
    return np.array([[c, -s], [s, c]])


def circuit(x, t=theta):
    return np.kron(*(rotation(pi/2-t*z) for z in x))


def features(points, t=theta):
    a = t*np.asarray(points)
    r = np.stack((np.ones_like(a), np.cos(a), np.sin(a)), axis=-1)/sqrt(2)
    return np.einsum("ni,nj->nij", r[:, 0], r[:, 1]).reshape(len(a), 9)


def kernel(x, v=X, t=theta):
    return np.prod(np.cos(t*(np.asarray(x)[:, None, :]-v)/2)**2, axis=2)


def fidelity():
    K = kernel(X)
    U = [circuit(x) for x in X]
    F = features(X)
    check(F @ F.T, K)
    for i, u in enumerate(U):
        check(u.T @ u, np.eye(4))
        for j, v in enumerate(U):
            z = (v.conj().T @ u)[:, 0]
            check(abs(z[0])**2, K[i,j])
            check(abs(z) @ abs(z), 1)
    check((U[3].T @ U[0])[:,0], y/2)
    check((U[1].T @ U[0])[:,0], [1/sqrt(2), -1/sqrt(2), 0, 0])
    check(kernel([[0,0]])[0], (3+2*sqrt(2))/8)
    z = np.array([1,1j])/sqrt(2)
    v = np.ones(2)/sqrt(2)
    check(np.trace(np.outer(z,z.conj())@np.outer(v,v)), abs(np.vdot(z,v))**2)
    return K


def spectrum():
    basis = np.column_stack((np.ones(4), X, y))/2
    check(basis.T @ basis, np.eye(4))
    for t in np.linspace(0,pi/2,91):
        q = cos(t)**2
        T = np.array([[1,q],[q,1]])
        K = kernel(X,t=t)
        check(K,np.kron(T,T))
        vals = [(1+q)**2,1-q*q,1-q*q,(1-q)**2]
        check(K @ basis, basis*vals)
        check(sum(vals),4)
    check(np.linalg.cond(kernel(X)),9)
    check(np.linalg.cond(kernel(X,t=pi/6)),49)
    check(np.linalg.solve(kernel(X,t=pi/3),y),16*y/9)
    return basis.T @ kernel(X) @ basis


def ridge():
    K, F = kernel(X), features(X)
    a = np.linalg.solve(K+.25*np.eye(4),y)
    w = np.linalg.solve(F.T @ F+.25*np.eye(9),F.T @ y)
    check(a,2*y)
    check(F.T @ a,w)
    check(np.sum((F@w-y)**2)+.25*(w@w),2)
    grid = np.array(list(product(np.linspace(-1,1,21),repeat=2)))
    check(features(grid) @ w,kernel(grid) @ a)
    for t in (pi/6,pi/4,pi/3):
        s = sin(t)**2
        fit = np.linalg.solve(kernel(X,t=t)+s*(1-s)*np.eye(4),y)
        expected = np.sin(t*grid).prod(1)
        check(kernel(grid,t=t) @ fit, expected)
        check([(circuit(x,t)[:,0]**2)@y for x in grid],expected)
    scores = kernel([[.5,.5],[.5,.2]]) @ a
    check(scores,[(2-sqrt(2))/4,sin(pi/8)*sin(pi/20)])
    return a, scores


def margin():
    K = kernel(X)
    results = []
    for C in (1,2,4,8):
        alpha = np.full(4,min(C,4))
        coef = alpha*y
        check(alpha@y,0)
        scores = K @ coef
        slack = np.maximum(0,1-scores*y)
        sq = coef@scores
        primal = .5*sq + C*slack.sum()
        dual = alpha.sum()-.5*sq
        check(primal,dual)
        check(alpha*(scores*y+slack-1),0)
        check((C-alpha)*slack,0)
        results.append([C, scores[0], sqrt(sq), primal, dual])
    check(np.array(results)[:,3],[3.5,6,8,8])
    gaussian = lambda z: 2**(-np.sum((z[:,None,:]-X)**2,axis=2)/4)
    check(gaussian(X),K)
    f = gaussian(np.array([[.5,.5]])) @ (2*y)
    check(f[0],.157333020312)
    return np.array(results), f[0]


def shots():
    check(ceil(log(240)/.005),1097)
    check(ceil(log(.05)/log(1023/1024)),3067)
    check(ceil((1-1/1024)/(1/1024)/.01),102300)
    bad = np.array([[1,.9,.9],[.9,1,.2],[.9,.2,1]])
    c = np.array([-2,1,1])
    check(c @ bad @ c,-.8)
    vals, U = np.linalg.eigh(bad)
    check(vals, [1.1-sqrt(1.63),.8,1.1+sqrt(1.63)])
    pos = (U*np.maximum(vals,0)) @ U.T
    z = np.sqrt(np.diag(pos))
    corr = pos/np.outer(z,z)
    check(np.diag(corr),1)
    assert np.linalg.eigvalsh(corr).min() > -1e-12
    return vals, corr, (1023/1024)**400


def experiment(seed):
    rng = np.random.Generator(np.random.PCG64(seed))
    points = rng.uniform(-1,1,(400,2))
    clean = np.where(points.prod(1)>0,1,-1)
    labels = clean*np.where(rng.random(400)<.1,-1,1)
    F = features(points)
    train = F[:240]
    candidates = []
    for lam in (.001,.01,.1,1.,10.):
        w = np.linalg.solve(train.T@train+lam*np.eye(9),train.T@labels[:240])
        scores = F[240:320] @ w
        acc = np.mean(np.where(scores>0,1,-1)==labels[240:320])
        candidates.append((acc,lam,w))
    _,lam,w = max(candidates,key=lambda row:row[0])
    a = np.linalg.solve(kernel(points[:240],points[:240])+lam*np.eye(240),labels[:240])
    scores = F[320:] @ w
    check(scores,kernel(points[320:],points[:240]) @ a,1e-8)
    return lam,np.mean(np.where(scores>0,1,-1)==labels[320:]),np.mean((scores-labels[320:])**2)


def groups():
    rows = []
    for rest in product((False, True),repeat=3):
        mask = np.array([True,*rest])
        if mask.all():
            continue
        row = []
        for F in (X, y[:,None], features(X)):
            K = F @ F.T
            cost = 0.
            for idx in (mask, ~mask):
                Z = F[idx]
                d2 = np.sum((Z-Z.mean(0))**2,axis=1)
                block = K[np.ix_(idx,idx)]
                check(d2, np.diag(block)-2*block.mean(1)+block.mean())
                check(d2.sum(),np.sum((Z[:,None]-Z)**2)/(2*len(Z)))
                cost += d2.sum()
            row.append(cost)
        rows.append(row)
    result = np.array(rows)
    check(np.sort(result[:,0]),[4,4,16/3,16/3,16/3,16/3,8])
    check(np.sort(result[:,2]),[1,1,7/6,7/6,7/6,7/6,1.5])
    check(result[result[:,1].argmin()],[8,0,1.5])
    return result


def pca():
    R = X*[2,1]
    check(X.T@X/4,np.eye(2))
    check(R.T@R/4,np.diag([4,1]))
    U,s,Vt = np.linalg.svd(R,full_matrices=False)
    check(s,[4,2])
    check(np.linalg.norm(R-s[0]*np.outer(U[:,0],Vt[0]))**2,4)
    H = np.eye(4)-np.ones((4,4))/4
    Kc = H @ kernel(X) @ H
    Z = np.column_stack((sqrt(3)*X/4,y/4))
    check(Z @ Z.T,Kc)
    check(np.linalg.eigvalsh(Kc),[0,.25,.75,.75])
    check(np.linalg.eigvalsh(H@kernel(X,t=pi/3)@H),np.array([0,9,15,15])/16)
    F = features(X)
    M = features([[0.,0.],[.5,.5]])-F.mean(0)
    cross = M @ (H@F).T
    check(cross[0],0)
    check(M[0]@M[0],1-2*(3+2*sqrt(2))/8+9/16)
    check(cross @ y, [0,(2-sqrt(2))/8])
    return Kc,Z


def swap_step(rho, sigma, delta):
    swap = np.eye(4)[[0,2,1,3]]
    U = cos(delta)*np.eye(4)-1j*sin(delta)*swap
    check(U.conj().T@U,np.eye(4))
    joint = U @ np.kron(rho,sigma) @ U.conj().T
    return np.trace(joint.reshape(2,2,2,2),axis1=0,axis2=2)


def phase(r):
    j = np.arange(8)
    U = np.exp(-2j*pi*np.outer(j,j)/8)/sqrt(8)
    check(U.conj().T@U,np.eye(8))
    return abs(U @ (np.exp(2j*pi*r*j)/sqrt(8)))**2


def quantum():
    R = X*[2,1]
    rho = R.T@R/np.sum(R**2)
    check(rho,np.diag([.8,.2]))
    plus = np.ones((2,2))/2
    q = swap_step(rho,plus,pi/6)
    check(q, [[.575,.375-.075j*sqrt(3)],[.375+.075j*sqrt(3),.425]])
    for m in (5,10,20,50,100):
        sigma = plus
        for _ in range(m):
            sigma = swap_step(rho,sigma,1/m)
        check(sigma[0,0],.8-.3*cos(1/m)**(2*m))
    P = .8*phase(.8)+.2*phase(.2)
    check(phase(.8)[6],.57752,5e-6)
    check(P.sum(),1)
    for b in (1,-1):
        a = np.array([[1,1],[b,0]])/sqrt(3)
        out = np.array([[1,1],[1,-1]]) @ a/sqrt(2)
        check(np.sum(out[1]**2), (3-2*b)/6)
    return q,P


def update():
    loss = lambda t: np.mean((np.sin(t*X).prod(1)-y)**2)/2
    h = 1e-5
    gradient = (loss(theta+h)-loss(theta-h))/(2*h)
    check(gradient,-.5,1e-9)
    t = theta-.2*gradient
    score = sin(t)**2
    check(kernel(X,t=t)@y,score**2*y)
    check([score,score**2,loss(t)],[.59933,.35920,.08027],5e-6)
    return t,score,score**2,loss(t)


if __name__ == "__main__":
    for test in (fidelity,spectrum,ridge,margin,shots,groups,pca,quantum,update):
        test()
        print(test.__name__, "OK")
    results = np.array([experiment(seed) for seed in range(2026,2046)])
    print("20 runs, mean accuracy and MSE", results[:,1:].mean(0))

