"""Modulo 21 · Marzio De Corato, Danilo Bruschi · GPL-3.0"""
from math import pi, sqrt, cos, sin, ceil, log
from time import perf_counter
from itertools import product, combinations
import numpy as np
from scipy.stats import binom, t as student
from sklearn.datasets import load_iris
from sklearn.svm import SVC
from sklearn.metrics import average_precision_score, precision_recall_curve
from threadpoolctl import threadpool_limits

def check(actual,expected,tol=1e-10):
    np.testing.assert_allclose(actual,expected,rtol=0,atol=tol)


def rng(seed):
    return np.random.Generator(np.random.PCG64(seed))


def data(seed):
    r = rng(seed)
    x = r.uniform(-1,1,(400,2))
    clean = np.where(x.prod(1)>0,1,-1)
    return x,clean,clean*np.where(r.random(400)<.1,-1,1)


def labels(f):
    return np.where(f>0,1,-1)


def stats(f,y):
    return np.mean(labels(f)==y), np.mean((f-y)**2)/2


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



def features(x):
    return np.column_stack((np.ones(len(x)),x))


def select(x,y,m,n,kind):
    # The caller supplies training and validation rows only.
    assert len(x)==len(y)==m+n
    a,b = x[:m],x[m:]
    yt,yv = y[:m],y[m:]
    choices = []
    def add(key,predict,criterion):
        f = predict(b)
        acc,L = stats(f,yv)
        value = -acc if criterion=='acc' else L
        choices.append((value,key,predict))
    if kind in ('A','B','Z'):
        def design(z):
            if kind=='B':
                return z.prod(1,keepdims=True)
            return features(np.sin(np.arctan(z)) if kind=='Z' else z)
        for lam in (.001,.01,.1):
            w = fit(design(a),yt,lam)
            if kind=="B":
                assert w[0]>0
            pred = lambda z,w=w: np.tanh((design(z)@w)/2)
            v = np.logaddexp(0.,-yv*(design(b)@w)).mean()
            choices.append((v,lam,pred))
    elif kind=='S':
        for C,gamma in product((1.,10.,100.),(.25,1.,4.)):
            model = SVC(C=C,kernel='rbf',gamma=gamma,tol=1e-6).fit(a,yt)
            add((C,gamma),model.decision_function,'acc')
    elif kind=='K':
        def kernel(z):
            return np.prod(np.cos((pi/8)*(z[:,None,:]-a))**2,axis=2)
        gram = kernel(a)
        for lam in (.001,.01,.1,1.,10.):
            dual = np.linalg.solve(gram+lam*np.eye(m),yt)
            add(lam,lambda z,w=dual:kernel(z)@w,'acc')
    elif kind in ('V','C'):
        assert a.shape[1]==2
        t = pi/4
        def value(z,t):
            if kind=='V':
                return np.sin(t*z).prod(1)
            u = (pi/2-t*z)/2
            c,s = np.cos(u).T,np.sin(u).T
            # CNOT maps (00,01,10,11) to (00,01,11,10).
            psi = np.array([c[0]*c[1],c[0]*s[1],s[0]*s[1],s[0]*c[1]])
            return np.array([1.,-1.,1.,-1.])@(psi**2)
        for step in range(61):
            if step in (0,1,5,20,60):
                add(step,lambda z,t=t:value(z,t),'L')
            if step==60:
                break
            df = (a*np.cos(t*a)*np.sin(t*a[:,::-1])).sum(1)
            t -= .2*np.mean((value(a,t)-yt)*df)
            assert 0<t<pi
    else:
        raise ValueError(kind)
    assert len(choices)<=10
    return min(choices,key=lambda record:record[0])


def evaluate(x,y,m,n,kinds):
    start = perf_counter()
    chosen,times = {},{}
    for k in kinds:
        t = perf_counter()
        chosen[k] = select(x[:m+n],y[:m+n],m,n,k)
        times[k] = perf_counter()-t
    # The test set is touched only after selecting all candidates.
    predictions = {}
    for k in kinds:
        t = perf_counter()
        predictions[k] = chosen[k][2](x[m+n:])
        times[k] += perf_counter()-t
    elapsed = perf_counter()-start
    scores = np.stack([predictions[k] for k in kinds])
    if 'C' in kinds:
        check(predictions['C'],predictions['V'])
        assert chosen['V'][1]==chosen['C'][1]
    metrics = np.array([stats(f,y[m+n:]) for f in scores])
    return metrics, [chosen[k][1] for k in kinds], scores, np.array(list(times.values())), elapsed


def paired(d):
    mean = np.mean(d)
    s = np.std(d,ddof=1)
    h = student.ppf(.975,len(d)-1)*s/sqrt(len(d))
    return np.array([mean,s,mean-h,mean+h])


def reliability(p,y):
    z = (y==1).astype(float)
    out = []
    edges = [0,.2,.4,.6,.8,1]
    for i,(l,r) in enumerate(zip(edges,edges[1:])):
        mask = (l<=p)&((p<r) if i<4 else (p<=r))
        if mask.any():
            out.append((l,r,mask.sum(),p[mask].mean(),z[mask].mean()))
    table = np.array(out)
    ece = np.sum(table[:,2]*abs(table[:,3]-table[:,4]))/len(p)
    return table, np.mean((p-z)**2), ece


def square(noisy):
    rows,params,scores,times,total,truth = [],[],[],[],0.,[]
    with threadpool_limits(limits=1):
        for seed in range(2026,2046):
            x,u,v = data(seed)
            y = v if noisy else u
            r,h,f,s,t = evaluate(x,y,240,80,'ABSKVC')
            rows.append(r)
            params.append(h)
            scores.append(f)
            times.append(s)
            total += t
            truth.append(y[320:])
    rows = np.array(rows)
    scores = np.array(scores)
    truth = np.array(truth)
    acc = rows[:,:,0]
    intervals = {(k,l):paired(acc[:,i]-acc[:,j])
                 for (i,k),(j,l) in combinations(enumerate('ABSKVC'),2)}
    probs = (scores[:,1,:].ravel()+1)/2
    table,brier,ece = reliability(probs,truth.ravel())
    check(rows[:,1,1].mean(),2*brier)
    check(acc[:,1],acc[:,4])
    check(acc[:,4],acc[:,5])
    return rows,params,intervals,(table,brier,ece),np.sum(times,axis=0),total


def iris_split(seed=2026):
    X,y = load_iris(return_X_y=True)
    r = rng(seed)
    orders = np.stack([r.permutation(np.flatnonzero(y==k)) for k in (1,2)])
    idx = np.concatenate([orders[:,i:j].ravel() for i,j in [(0,30),(30,40),(40,50)]])
    assert len(np.unique(idx))==100
    a = X[idx]
    mu,sd = a[:60].mean(0),a[:60].std(0)
    return (a-mu)/sd,np.where(y[idx]==2,1,-1),idx,mu,sd


def confusion(f,y):
    pred = labels(f)
    return np.array([[np.sum((y==i)&(pred==j)) for j in [-1,1]] for i in [-1,1]])


def iris_study():
    x,y,idx,mu,sd = iris_split()
    with threadpool_limits(limits=1):
        res,params,f,times,elapsed = evaluate(x,y,60,20,'ASKZ')
    tables = np.array([confusion(g,y[80:]) for g in f])
    return res,params,f,tables,times,elapsed


def resolution():
    sigma = np.sqrt(.75/np.array([100,400,1600]))
    check(sigma,[.08660,.04330,.02165],5e-6)
    return sigma, .75/(2*400), (2-.51**2-.49**2)/(4*400)


def gradients(n,shots=400,count=65536):
    r = rng(2100+n)
    a = r.uniform(-pi,pi,(count,n))
    local = -np.sin(a[:,0])
    g = local*np.cos(a[:,1:]).prod(1)
    plus = np.cos(a[:,0]+pi/2)*np.cos(a[:,1:]).prod(1)
    minus = np.cos(a[:,0]-pi/2)*np.cos(a[:,1:]).prod(1)
    check(g,(plus-minus)/2)
    kp = r.binomial(shots,(1+plus)/2)
    km = r.binomial(shots,(1+minus)/2)
    measured = (kp-km)/shots
    return np.array([n,2.**(-n),g.var(ddof=1),local.var(ddof=1),
                     np.mean((measured-g)**2),measured.var(ddof=1),
                     np.mean((1-g*g)/(2*shots))])


def fixed(shots=400,count=50000):
    r = rng(2121)
    # First angle pi/6, other seven pi/4
    g = -sin(pi/6)*cos(pi/4)**7
    a = r.binomial(shots,(1+g)/2,count)
    b = r.binomial(shots,(1-g)/2,count)
    est = (a-b)/shots
    return g,est.mean(),(1-g*g)/(2*shots),est.var(ddof=1)


def tensor_check():
    for n in (2,4,6,8):
        a = rng(2100+n).uniform(-pi,pi,n)
        psi,z = np.array([1.]),np.array([1.])
        for angle in a:
            psi = np.kron(psi,[cos(angle/2),sin(angle/2)])
            z = np.kron(z,[1.,-1.])
        check(psi@psi,1.)
        check((psi*z)@psi,np.cos(a).prod())
        check((psi**2).reshape(2,-1).sum(1)@[1.,-1.],cos(a[0]))
    # CNOT with first wire controlling second
    U = np.eye(4)[[0,1,3,2]]
    Z = np.diag([1.,-1.])
    check(U.T@np.kron(np.eye(2),Z)@U,np.kron(Z,Z))
    return True


def narrow(n):
    a = 1/sqrt(n)
    v = .5-sin(2*a)/(4*a)
    return v*(1-v)**(n-1)


def attenuation(q,layers):
    # q times a state plus (1-q) times the maximally mixed state.
    rho = np.diag([1.,0.])
    for _ in range(layers):
        rho = q*rho+(1-q)*np.eye(2)/2
    check(rho[0,0]-rho[1,1],q**layers)
    return q**layers


def overlaps(n,shots=400):
    mean = 2.**(-n)
    var = (3/8)**n-mean**2
    return mean,var,shots*mean,(1-mean)**shots


def subset():
    x = data(2026)[0][:240]
    r = rng(2120)
    i,j = np.triu_indices(240,1)
    assert len(i)==28680
    index = r.choice(len(i),256,replace=False)
    m,n = i[index],j[index]
    k = np.cos((pi/8)*(x[m]-x[n]))**2
    prob = k.prod(1)
    result = r.binomial(400,prob)
    phat = result/400
    return (m[0]+1,n[0]+1,x[m[0]],x[n[0]],prob[0],result[0],
            np.sqrt(np.mean((prob-phat)**2)),np.sqrt(np.mean(prob*(1-prob)/400)))


def bound(T,M,N,changes):
    assert len(changes)==T
    return np.array([sqrt(k*log(M*T)/N)+M*sum(changes[k:]) for k in range(T+1)])


def ranking():
    truth = np.array([0,1,0,0,1,0,0,0,0,0])
    score = np.arange(10,0,-1)/10
    p,r,t = precision_recall_curve(truth,score)
    ap = average_precision_score(truth,score)
    check(ap,.45)
    return np.stack((t,p[:-1],r[:-1]),axis=1)[::-1],ap



def sign_prob(S):
    k = np.arange(S+1)
    p = binom.pmf(k,S,.755)
    probs = [p@binom.sf(k,S,.745),p@binom.pmf(k,S,.745),p@binom.cdf(k-1,S,.745)]
    check(sum(probs),1.)
    return np.array(probs)


def iris_error():
    x,y,index,mu,sd = iris_split()
    check(index[[80,97]]+1,[79,101])
    assert not set(map(tuple,x[:80])).intersection(map(tuple,x[80:]))
    duplicates = [(i,j) for i,j in combinations(range(100),2) if np.array_equal(x[i],x[j])]
    check(duplicates,[(39,54)])
    check(index[[39,54]]+1,[102,143])
    k = np.prod(np.cos(pi*(x[:,None]-x[:60])/8)**2,axis=2)
    c = np.linalg.solve(k[:60]+.001*np.eye(60),y[:60])
    terms = k[97]*c
    altered = terms.sum()+c[0]*(np.array([8.,9.])/400-k[97,0])
    check([k[97,0],c[0],terms[0],terms.sum()],[.0204187,131.883,2.69288,-.27429],5.e-6)
    check(np.sign(altered),[-1.,1.])
    w = fit(features(x[:60]),y[:60],.01)
    return (mu,sd,x[80],w,w*features(x[80:81])[0],k[97,0],c[0],terms[0],
            terms[terms>0].sum(),terms[terms<0].sum(),terms.sum(),altered)


def validate_counts():
    check(resolution()[1:], [.0009375,.000937375])
    check(sign_prob(400),[.35660337,.03087975,.61251687],5e-9)
    check([ceil(log(.05)/log(255/256)),240*239//2*400,67080*400,72480*400],
          [766,11472000,26832000,28992000])
    check(((1/256)*(1-1/256)+(1/512)*(1-1/512))*512**2,1531)
    check(fixed(),[-.04419417,-.0441659,.00124756,.00123561],5e-9)
    check(narrow(8),.03039518,5e-9)
    check(attenuation(.95,16),.44012667,5e-9)
    check(subset()[-4:],[.87574,344,.01697,.01788],5e-6)
    check(bound(4,2,240,[.2,.1,.005,.001]),[.612,.30508,.14364,.16322,.18616],5e-6)
    tensor_check()
    rows = np.array([gradients(n) for n in (2,4,6,8)])
    check(rows[:,2],[.247646,.062846,.015436,.003857],5.01e-7)
    check(rows[:,5],[.248510,.064087,.016675,.005117],5.01e-7)
    return rows


def validate_square(noisy,result):
    a,pairs,ci,cal,times,elapsed = result
    expected = ([800,1459,1387,1328,1459,1459] if noisy else [788,1600,1550,1495,1600,1600])
    check(a[:,:,0].mean(0)*1600,expected)
    target = ([.50273,.27339,.75162,.34306,.27100,.27100] if noisy else
              [.50154,.11477,8.82920,.22722,.16491,.16491])
    check(a[:,:,1].mean(0),target,5e-6)
    if noisy:
        check(ci['K','V'],[-.081875,.04184774,-.10146035,-.06228965],5e-9)
        check(cal[1:],[.136697,.064901],5e-7)
        c = 80*(a[:,4,0]-a[:,3,0])
        check([c.sum(),c@c],[131,1071])
    else:
        check(ci['B','S'],[.03125,.02795085,.0181686,.0443314],5e-9)


if __name__=="__main__":
    print('n, V, V_MC, V_local, MSE, W, E[var]',validate_counts())
    print('S=400,14998',sign_prob(400),sign_prob(14998))
    print('K',subset())
    for noise in (False,True):
        res = square(noise)
        validate_square(noise,res)
        print('ABSKVC',noise,res[0].mean(0),res[1][0],res[3])
        for pair,value in res[2].items():
            print(' - '.join(pair),value)
        print('s',res[4],res[5])
    iris = iris_study()
    check(iris[0][:,0],[1,1,.95,1])
    check(iris[0][:,1],[.02005,.15072,.23758,.02248],5e-6)
    print('ASKZ',iris[0],iris[1],iris[3])
    print('Iris 79/101',iris_error())
    print('AP',ranking())
    print('OK · Modulo 21')
