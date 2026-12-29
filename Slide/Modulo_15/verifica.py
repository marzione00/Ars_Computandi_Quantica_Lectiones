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

def check_information():
    """Pages 11–42. Reconstruct the statistics from the two output distributions."""
    bob = np.array([[375, 0, 125], [0, 375, 125]], dtype=float)/1000
    eve = np.array([[125, 0, 375], [0, 125, 375]], dtype=float)/1000
    for table, info, guess in ((bob, .75, .875), (eve, .25, .625)):
        check(table.sum(axis=1), [.5, .5])
        check(entropy(table.sum(axis=0))+1-entropy(table.ravel()), info)
        check(table.max(axis=0).sum(), guess)
    s = h(.2)
    check([.75*s, .25*s, .5*s], [.541446, .180482, .360964], 5e-7)
    a, b = np.array([1., 0.]), np.array([.6, .8])
    avg = (np.outer(a, a)+np.outer(b, b))/2
    check(np.linalg.eigvalsh(avg), [.2, .8])
    check(.75*(1-h(.1)), .39825, 5e-6)
    check([1-.75**3, .25**3, 3*.25, 3*.75], [.578125, .015625, .75, 2.25])
    check([(1-.75**2)/2, (1+.75**2)/2, (1+.25**2)/2],
          [.21875, .78125, .53125])
    check([.75**2-.25**2, (1-.25**2)-(1-.75**2)], [.5, .5])
    check([.75**8, (1-.75**8)/2], [.10011, .44994], 5e-6)
    hadamard = np.array([[1., 1.], [1., -1.]])/sqrt(2)
    for q in (0., .4, .5, .6, 1.):
        z = np.diag([q, 1-q])
        d = trace_distance(z, hadamard@z@hadamard.T)
        check(d, sqrt(2)*abs(q-.5))
        if q == .6:
            check((1+d)/2, .57071, 5e-6)


def check_rows():
    """Pages 43–84. Enumerate the actual rows, then average the sampled distances."""
    rows = (("0000", "1111", "0011", "1100"),
            ("0101", "1010", "0110", "1001"),
            ("0001", "1110", "0100", "1011"))
    for width, distance in ((1, 0.), (2, 1.)):
        def distribution(row):
            indices = [int(w[:width], 2) for w in row]
            return np.diag(np.bincount(indices, minlength=2**width)/4)
        states = [distribution(row) for row in rows]
        check(trace_distance(states[0], states[1]), distance)
        if width == 1:
            for state in states:
                check(state, np.eye(2)/2)
    zero = np.diag([1., 0.])
    for one, factor in ((np.diag([0., 1.]), 1.), (np.ones((2, 2))/2, 1/sqrt(2))):
        target = (zero+one)/2
        samples = [np.mean(words, axis=0) for words in product((zero, one), repeat=4)]
        check(np.mean(samples, axis=0), target)
        check(np.mean([trace_distance(r, target) for r in samples]), 3*factor/16)
    check([.5*sqrt(256/(4*k)) for k in (64, 256, 1024, 4096)], [.5, .25, .125, .0625])
    check(.04+.0625, .1025)
    check(.5*sqrt(2**(1000*(.25+.02-.30))), 2**-16)
    check([30-25, 75-40-30, 64-60, 140-72-64], [5, 5, 4, 4])
    g = 1.01*h(.01/1.01)
    assert .0809374-5e-8 < g < .0809374+5e-8 < .08094
    check([entropy([3/8, 3/8, 1/4]), entropy([1/8, 1/8, 3/4])],
          [1.56128, 1.06128], 5e-6)
    check([.5*(1-h(.2)), 1-9/16+1/16], [.13904, .5], 5e-6)
    for p in (0., .25, .3, .4, .5):
        check((1-p)*(p/(1-p)), p)


def check_reference():
    """Pages 85–126. Project the states and compare two recovery rules."""
    psi = np.array([.6, .8])
    dephased = np.diag(psi**2)
    plus = np.ones(2)/sqrt(2)
    check([(plus@psi)**2, plus@dephased@plus, psi@dephased@psi], [.98, .5, .5392])
    plus_i = np.array([1., 1j])/sqrt(2)
    check(abs(np.vdot(plus_i, [.6, .8j]))**2, .98)
    check([1.5*h(.2), .5*h(.2), 2*h(.2)], [1.08289, .36096, 1.44386], 5e-6)
    check(1-h(3/16)-3*log2(3)/16, .00661, 5e-6)
    for p, pure, direct, coded in [(.1, .95, .925, .960775), (.2, .9, .85, .8644),
                                    (.25, .875, .8125, .8037109375)]:
        check(psi@((1-p)*np.outer(psi, psi)+p*np.eye(2)/2)@psi, pure)
        check(1-p+p/4, direct)
        # Weight all sixteen distinct erasure patterns with their physical probabilities.
        total = 0.
        for pattern in product((0, 1), repeat=4):
            lost = sum(pattern)
            mass = p**lost*(1-p)**(4-lost)
            total += mass*(1 if lost < 2 else .25)
        check(total, coded)
        assert (total > direct) == (p < .25)


def check_rate_examples():
    """Pages 129–171. Independent bounds, derivatives and resource accounting."""
    check([.98*520-.08094, (500+.08094)/.98], [509.51906, 510.29], .005)
    check([2**(2+2*j-10) for j in (2, 3, 4, 5)], [1/16, 1/4, 1, 4])
    check([(4+2)/(4*2+1), (2-2/3)/7], [2/3, 4/21])
    check(.25*.75/(1000*.04**2), .1171875)
    check(.5*sqrt(2.**(400+2*290-1000)), 2**-11)
    check([2**(j-15) for j in (10, 11, 12)], [1/32, 1/16, 1/8])
    def f(q):
        return h(.64*q)-h(.36*q)
    check([f(q) for q in (.30, .40, .44, .50, .60)],
          [.211783, .226031, .227154, .224304, .208022], 5e-7)
    def derivative(q):
        return .64*log2((1-.64*q)/(.64*q))-.36*log2((1-.36*q)/(.36*q))
    check([derivative(.438), derivative(.439)], [.000327, -.001194], 5e-7)
    lo, hi = .438, .439
    for _ in range(45):
        mid = (lo+hi)/2
        if derivative(mid) > 0:
            lo = mid
        else:
            hi = mid
    check([mid, f(mid), f(mid)-f(.5)], [.438215, .227156, .002852], 5e-7)
    check([.6*.75, .4*.50, .30/.75, .25/.50], [.45, .2, .4, .5])
    check([40*2+60, 40*2+20, 40*2+30], [140, 100, 110])



if __name__=='__main__':
    for test in (check_outputs,check_parity,check_covering,check_fidelity,
                 check_recovery,check_long_blocks,check_channels,
                 check_information,check_rows,check_reference,check_rate_examples):
        test()
        print(test.__name__,'OK')
