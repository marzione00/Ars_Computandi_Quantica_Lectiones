"""Modulo 17. Verifiche numeriche e confronto appaiato. Python 3 e NumPy."""
from math import log, ceil, exp, sqrt, pi, sin, cos
from itertools import product
import numpy as np


def check(actual, expected, tol=1e-10):
    np.testing.assert_allclose(actual, expected, atol=tol, rtol=0)


def data(seed):
    rng = np.random.Generator(np.random.PCG64(seed))
    x = rng.uniform(-1, 1, (400, 2))
    clean = np.where(x.prod(1) > 0, 1, -1)
    noisy = clean * np.where(rng.random(400) < .1, -1, 1)
    return x, clean, noisy


def fit(a, y, lam):
    """Newton per la perdita media più lam * ||w||² / 2."""
    n, d = a.shape
    b = y[:, None] * a
    w = np.zeros(d)
    for _ in range(60):
        p = np.exp(-np.logaddexp(0., b @ w))
        g = -b.T @ p / n + lam * w
        if np.max(np.abs(g)) < 1e-11:
            return w
        h = (b.T * (p * (1 - p))) @ b / n + lam * np.eye(d)
        w -= np.linalg.solve(h, g)
    raise ArithmeticError("Newton")


def run(seed, noise=True, verbose=False):
    x, clean, noisy = data(seed)
    y = noisy if noise else clean
    test = slice(320,400)
    if verbose:
        print("flips", [sum(y[s]!=clean[s]) for s in (slice(240),slice(240,320),test)])
    acc = []
    for a in (np.column_stack((np.ones(400), x)), x.prod(1, keepdims=True)):
        candidates = []
        for lam in (.001, .01, .1):
            w = fit(a[:240], y[:240], lam)
            val = np.logaddexp(0., -y[240:320]*(a[240:320] @ w)).mean()
            candidates.append((val, lam, w))
        val, lam, w = min(candidates, key=lambda row: row[0])
        score = a[test] @ w
        pred = np.where(score > 0, 1, -1)
        acc.append(np.mean(pred == y[test]))
        if verbose:
            print("validation", [round(float(c[0]), 6) for c in candidates])
            print("lambda, w, correct, accuracy", lam, w, sum(pred==y[test]), acc[-1])
            for i in [0, np.argmin(abs(x[test].prod(1)))]:
                print(i+321, x[test][i], clean[test][i], y[test][i], score[i])
    return np.array(acc)


def compare():
    for noisy in (False, True):
        sample = np.array([run(seed, noisy, seed == 2026) for seed in range(2026, 2046)])
        diff = sample[:,1] - sample[:,0]
        print("mean", sample.mean(0), "paired difference", diff.mean(), "sd", diff.std(ddof=1))
        print("95% t", diff.mean() + np.array([-1, 1])*2.093024054*diff.std(ddof=1)/sqrt(20))
    return sample



def bell():
    h = np.array([[1, 1], [1, -1]]) / sqrt(2)
    xx = np.kron(h, h)
    p = []
    for sign in [1, -1]:
        state = np.array([1., 0, 0, sign]) / sqrt(2)
        check(state**2, [.5, 0, 0, .5])
        p.append((xx @ state)**2)
    check(p, [[.5, 0, 0, .5], [0, .5, .5, 0]])
    weights = np.array([.9, .1]) @ p
    check(weights, [.45, .05, .05, .45])
    check(np.array([.7, .3]) @ p, [.35, .15, .15, .35])
    check([weights[0]/sum(weights[:2]), weights[3]/sum(weights[2:])], [.9, .9])
    return weights


def vertices():
    x = np.array(list(product([1, -1], repeat=2)))
    z = x.prod(axis=1)
    score = x.sum(axis=1) - 1
    check(z, [1,-1,-1,1])
    check(score, [1,-1,-1,-3])
    check(score*z,[1,1,1,-3])
    for t, positives in [(-3,4),(-1,3),(0,1),(2,0)]:
        check(sum(x.sum(axis=1)>t), positives)
    pred = np.where(score > 0, 1, -1)
    confusion = [[sum((pred==b)&(z==a)) for b in [1,-1]] for a in [1,-1]]
    check(confusion, [[1,1],[0,2]])
    check((pred!=z).mean(), .25)
    check((pred!=z) @ bell(), .45)
    check(((x[:,0]-x[:,1]+1)*z < 0) @ bell(), .05)
    check(np.logaddexp(0.,-score*z).mean(), .99709, .000005)
    return x,z


def risks():
    check(.1+.8*3/8, .4)
    check([3*(1-.7), .7], [.9,.7])
    check(.5*(.9*(.6-1)**2+.1*(.6+1)**2), .2)
    cross = lambda p,q: -p*log(q)-(1-p)*log(1-q)
    loss = [cross(.9,q) for q in [.9,.6]]
    check(loss, [.32508,.55137], .000005)
    check((loss[1]-loss[0])/log(2), .32647, .000005)
    return loss


def logistic():
    _, z = vertices()
    J = lambda w: np.logaddexp(0., -w*z*z).mean()
    dx = 1.e-5
    gradient = (J(dx)-J(-dx))/(2*dx)
    check(gradient, -.5)
    w1 = -.4*gradient
    w2 = w1+.4/(1+exp(w1))
    check([w1, 1/(1+exp(-w1)), J(w1), w2], [.2,.54983,.59814,.38007], .000005)
    check(1/(1+exp(-.1*log(9))), .55471, .000005)
    check([1/(1+exp(-log(k))) for k in [3,9]], [.75,.9])
    return w1,w2


def ridge():
    x,y = vertices()
    B = np.column_stack((np.ones(4), x))
    check(B.T @ B, 4*np.eye(3))
    check(B.T @ y, np.zeros(3))
    A = np.column_stack((np.ones(4),y/2))
    check(A.T @ A, np.diag([4,1]))
    check(A.T @ y, [0,2])
    for lam in [0,1,3,4]:
        w = np.linalg.solve(A.T @ A+lam*np.eye(2), A.T @ y)
        check(A @ w, y/(1+lam))
    return A.T @ A


def pac():
    def bounds(eps):
        return [ceil(log(160)/eps),ceil(log(160)/-log(1-eps)),ceil(2*log(320)/eps**2)]
    check(bounds(.1), [51,49,1154])
    check(bounds(.05)[::2], [102,4615])
    for a,b,c in product([1,-1],repeat=3):
        check([a,a+(b-a),a+(c-a)],[a,b,c])
    return bounds(.1)


def experiment():
    x, clean, noisy = data(2026)
    check([sum(clean[s]!=noisy[s]) for s in (slice(240),slice(240,320),slice(320,None))],[24,10,11])
    band = abs(x[320:].prod(1)) < .05
    check([sum(band),sum((clean[320:]!=noisy[320:]) & band)],[19,0])
    z = x.prod(1)[:240]
    g, h = -.5*np.mean(noisy[:240]*z), .25*np.mean(z*z)+.01
    check(-g/h,2.72851,.000005)
    check(fit(z[:,None], noisy[:240], .01),[3.15933],.000005)
    check(run(2026,False),[53/80,1])
    check(run(2026,True),[42/80,69/80])
    clean_runs = np.array([run(seed,False) for seed in range(2026,2046)])
    check(clean_runs.mean(0),[.4925,1.])
    sample = compare()
    check(sample.mean(0),[.5,.911875])
    delta = sample[:,1]-sample[:,0]
    check(delta.mean()+np.array([-1.,1.])*2.093024054*delta.std(ddof=1)/sqrt(20),[.3813,.4424],.00005)
    return sample


def circuit(x, theta=pi/4):
    def ry(t):
        c,s = cos(t/2), sin(t/2)
        return np.array([[c,-s],[s,c]])
    u,v = pi/2-theta*np.asarray(x)
    gate = np.kron(ry(u), ry(v))
    check(gate.T @ gate,np.eye(4))
    state = gate @ np.array([1.,0.,0.,0.])
    probabilities = abs(state)**2
    check(probabilities.sum(),1)
    f = probabilities @ [1.,-1.,-1.,1.]
    check(f,np.sin(theta*np.asarray(x)).prod())
    return f


def measurements():
    x,y = vertices()
    check([circuit(row) for row in x], y/2)
    check(circuit([.5,.2]),.059865,.0000005)
    check(circuit(data(2026)[0][326]),-.00028549,5e-9)
    check(np.sqrt(.75/np.array([100,400,1600])),[.08660,.04330,.02165],.000005)
    check([.75/.025**2, 1/.025**2],[1200,1600])
    return [circuit(row) for row in x]


if __name__ == "__main__":
    for test in (bell, vertices, risks, logistic, ridge, pac, experiment, measurements):
        test()
        print(test.__name__, "OK")

