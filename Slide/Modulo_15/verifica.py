"""Modulo 15 / Module 15. Verifiche numeriche / Numerical checks.
Run with Python 3.10+ and NumPy. No network or external files required.
"""
from itertools import product, combinations
from math import comb, log2, sqrt
from collections import defaultdict
import numpy as np

def check(a, b, tol=1e-11):
    np.testing.assert_allclose(a, b, atol=tol, rtol=0)

def entropy(weights):
    return -sum(p*log2(p) for p in weights if p > 0)

def h(p):
    return entropy((p, 1-p))

def trace_distance(a, b):
    return abs(np.linalg.eigvalsh(a-b)).sum()/2

def reduced(v, dims, keep):
    rest = [i for i in range(len(dims)) if i not in keep]
    rows = int(np.prod([dims[i] for i in keep]))
    a = v.reshape(dims).transpose(list(keep)+rest).reshape(rows,-1)
    return a @ a.conj().T

def erasure(p):
    v = np.zeros((9,2))
    for j in range(2):
        v[j*3+2,j] = sqrt(1-p)
        v[6+j,j] = sqrt(p)
    check(v.T@v, np.eye(2))
    return v

def check_outputs():
    v = erasure(.25)
    y = v @ np.array([.6,.8])
    check(reduced(y,(3,3),[0]), [[.27,.36,0],[.36,.48,0],[0,0,.25]])
    check(reduced(y,(3,3),[1]), [[.09,.12,0],[.12,.16,0],[0,0,.75]])
    for p in np.linspace(0,1,21):
        for q in (0,.2,.5,.75,1):
            joint = (erasure(p)@np.diag(np.sqrt([1-q,q]))).T.flatten()
            b,e = [reduced(joint,(2,3,3),[j]) for j in (1,2)]
            check(entropy(np.linalg.eigvalsh(b))-entropy(np.linalg.eigvalsh(e)),(1-2*p)*h(q))
    check(1-.75**3,.578125)
    check(.5*h(.2),.36096,5e-6)
    check(trace_distance(np.diag([.6,.4]),np.array([[.5,.1],[.1,.5]])),.1*sqrt(2))

def check_parity():
    # Enumerate both the code and every erasure pattern independently.
    for n in range(1,7):
        words = list(product((0,1), repeat=n))
        for p in (.1,.25,.5,.9):
            for observer,r in [('Bob',1-p),('Eve',p)]:
                seen = defaultdict(lambda:np.zeros(2))
                for mask in words:
                    prob = r**sum(mask)*(1-r)**(n-sum(mask))
                    for w in words:
                        v = tuple(x if ok else -1 for x,ok in zip(w,mask))
                        seen[v][sum(w)%2] += prob/2**n
                check(sum(max(a) for a in seen.values()),(1+r**n)/2)
                check(1-sum(sum(a)*entropy(a/sum(a)) for a in seen.values()),r**n)
    check((1-.75**3)/2,37/128)
    check((1+.25**3)/2,65/128)

def check_covering():
    check(np.mean([abs(sum(w)/4-.5) for w in product((0,1), repeat=4)]),3/16)
    bound = lambda k:4*sqrt(1e-4)+.5*sqrt(512/(k*8))
    assert bound(2**13)>.08>=bound(2**14)
    check(bound(2**14),.07125)
    check(1.01*h(.01/1.01),.08094,5e-6)
    # pp. 68–70. Keep upper and lower bounds on the safe side.
    loss = h(.01) + .01*40
    advantage = 40 - loss - .8 - 1.01*h(.01/1.01)
    assert .48079 < loss < .48080
    assert 38.6382 < advantage < 38.6383
    assert [s for s in range(201) if s>60 and s+72<140]==list(range(61,68))

def check_fidelity():
    phi = np.array([1.,0,0,1])/sqrt(2)
    for p in (.1,.2,.25,.6,1):
        pair = (1-p)*np.outer(phi,phi)+p*np.eye(4)/4
        check(phi@pair@phi,1-3*p/4)
        check(trace_distance(pair,np.outer(phi,phi)),3*p/4)
    check(entropy([13/16,1/16,1/16,1/16]),.99339,5e-6)

def check_recovery():
    logical = np.zeros((16,2),complex)
    logical[[0,15],0]=1/sqrt(2)
    logical[[3,12],1]=1/sqrt(2)
    check(logical.conj().T@logical,np.eye(2))
    bell = logical.T.flatten()/sqrt(2)
    for lost,wires in enumerate([(1,2,3),(0,2,3),(3,0,1),(2,0,1)]):
        check(reduced(bell,(2,)*5,[0,1+lost]), np.eye(4)/4)
        for psi in (np.array([.6,.8]), np.array([.6,.8j]), np.array([1,-1j])/sqrt(2)):
            x = (logical@psi).reshape((2,)*4).transpose((lost,)+wires)
            decoded = np.zeros_like(x)
            for e,c,u,v in product((0,1),repeat=4):
                # CNOT 1->2, 1->3, 2->3 in the reordered surviving wires.
                decoded[e,c,u^c,(v^c)^(u^c)] = x[e,c,u,v]
            check(reduced(decoded,(2,)*4,[2]),np.outer(psi,psi.conj()))
    for lost in combinations(range(4),2):
        assert trace_distance(reduced(bell,(2,)*5,[0]+[1+i for i in lost]),
            np.kron(np.eye(2)/2,reduced(bell,(2,)*5,[1+i for i in lost])))>.49
    for p,want in [(.1,.9477),(.2,.8192),(.25,189/256)]:
        g=sum(comb(4,j)*p**j*(1-p)**(4-j) for j in (0,1))
        check(g,want)
    check(.9477**100,.00465,5e-6)
    check(.8192+.1808/4,.8644)

def check_long_blocks():
    for b in (2,4,8,128):
        for e in (1,2,8):
            u=(b+e)/(b*e+1)
            v=b*(e**2-1)/(b*b*e*e-1)
            check(u+(b*e-1)*v,e)
            for k in range(1,min(10,b*e)+1):
                assert (u+(k-1)*v)/k <=1/(k*e)+1/b+1e-12
    # Compare exact integer arithmetic with a binomial recurrence.
    tail=sum(comb(1000,j)*3**(1000-j) for j in range(291,1001))/4**1000
    w=.75**1000
    total=0.
    for j in range(1000):
        w*=(1000-j)/(3*(j+1))
        if j+1>290:
            total+=w
    check(total,tail)
    check(tail,.00178176093217777)
    fidelity = 1 - 2*(tail + 2**-11)
    assert fidelity > .99545
    # pp. 168–171. Phase flip counterexample and the uniform subspace bound.
    signs = np.ones(1024)
    signs[0] = -1
    check(signs.mean()**2, .996097564697265625)
    check((signs[0]+signs[1])/2, 0)
    assert 2*sqrt(1-sqrt(fidelity)) < .09535
    assert max(l for l in range(41) if 2**(l-15)<=1/16)==11
    print('Binomial tail',tail,'F_e lower bound',1-2*(tail+2**-11))

def check_channels():
    check(1-h(.1),.53100,5e-6)
    # Pp. 17, 59. Per uso di canale / Per channel use.
    check(.75*(1-h(.1)), .39825, 5e-6)
    # Strict inequalities require a nonempty open interval for r.
    for rate, feasible in [(.40, True), (.49, True), (.50, False), (.52, False)]:
        assert (.25 < .75-rate) == feasible
    f=lambda q:h(.64*q)-h(.36*q)
    # Independent optimization without using the derivative in the slides.
    lo,hi=0.,1.
    for _ in range(65):
        a,b=(2*lo+hi)/3,(lo+2*hi)/3
        if f(a)<f(b):
            lo=a
        else:
            hi=b
    q=(lo+hi)/2
    check(q,.438215,5e-7)
    check(f(q),.227156,5e-7)
    check(f(.5),.22430,5e-6)
    check(1-.36/.64,.4375)
    assert 300/450<.75 and 250/550<.5
    print('Damping optimum',q,'rate',f(q))

if __name__=='__main__':
    for test in (check_outputs,check_parity,check_covering,check_fidelity,
                 check_recovery,check_long_blocks,check_channels):
        test()
        print(test.__name__,'OK')
