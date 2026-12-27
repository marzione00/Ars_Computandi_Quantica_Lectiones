"""Verifica numerica del Modulo 09. Eseguire con Python 3 e NumPy.
Numerical cross-checks for Module 09. Run with Python 3 and NumPy.
"""
from math import atan, atan2, cos, sin, sqrt, log2, comb, pi
import numpy as np

def verify():
    count = 0

    def check(pages, actual, expected, tolerance=1e-10):
        nonlocal count
        np.testing.assert_allclose(actual, expected, atol=tolerance, rtol=0, err_msg=pages)
        count += 1

    def density(x):
        return np.outer(x, np.conj(x))

    def root(m):
        d, q = np.linalg.eigh(m)
        if min(d) < -1e-12:
            raise ValueError("nonpositive matrix")
        return (q * np.sqrt(np.maximum(d, 0))) @ q.conj().T

    def distance(x, y):
        return np.linalg.norm(x-y, ord="nuc") / 2

    def fidelity(x, y):
        return np.linalg.norm(root(x) @ root(y), ord="nuc")**2

    def success(x, y, p=.5):
        return (1 + np.linalg.norm(p*x - (1-p)*y, ord="nuc")) / 2

    def h(p):
        return -p*log2(p) - (1-p)*log2(1-p)

    I = np.eye(2)
    a, b = np.array([1., 0.]), np.array([.6, .8])
    A, B = density(a), density(b)
    plus = np.array([1., 1.])/sqrt(2)
    H = np.array([[1., 1.], [1., -1.]])/sqrt(2)
    U = np.array([[3., -1.], [1., 3.]])/sqrt(10)
    check("5–9", [(a@b)**2, 1/(1+(a@b)**2)], [.36, 25/34])
    for m, target in [(I,.82), (H,.74), (U,.9)]:
        distribution = abs(m @ np.array([a, b]).T)**2
        check("7–28", distribution.sum(axis=0), [1,1])
        check("7–28", distribution.max(axis=1).sum()/2, target)
    check("17", .82*.95+.18*.05, .788)
    check("24", .5+.4*cos(pi/18), .89392, 5e-6)
    check("26", U@U.T, I)
    check("31", success(A,density(plus)), .85355339, 1e-8)
    check("32–33", fidelity(density(plus),density([1/sqrt(2),1j/sqrt(2)])),.5)
    check("35", success(A,density([sqrt(3)/2,.5])), .75)
    lamps = np.array([[.7,0],[.3,.2],[0,.8]])
    check("38–40", lamps @ np.diag(B), [.252,.236,.512])
    trine = [density(v) for v in [a,[.5,sqrt(.75)],[.5,-sqrt(.75)]]]
    check("41–44", sum(trine)*2/3, I)
    check("41–44", [np.trace(t@A)*2/3 for t in trine], [2/3,1/6,1/6])
    check("47–52", U@(A-B)@U.T, np.diag([.8,-.8]))
    check("53", success(np.diag([.5,.3,.2]),np.diag([.2,.3,.5])),.65)
    rho = np.array([[.5,.3],[.3,.5]])
    check("55–56", success(rho,I-rho),.8)
    check("62–64", success(A,B,.9),.96647615,1e-8)
    for p in np.linspace(0,1,101):
        t = atan2(-.96*(1-p), p+.28*(1-p))/2
        q = p*cos(t)**2+(1-p)*(.8*cos(t)-.6*sin(t))**2
        check("65–66", q, success(A,B,p))
    coin = np.diag([.8,.2])
    check("68–70", [success(coin,I/2,p) for p in [.5,.8]], [.65,.8])
    check("71", min(.64,5*.1)+min(.16,5*.1),.66)
    EA, EB = 5/8*(I-B), 5/8*(I-A)
    check("73", np.linalg.eigvalsh(I-EA-EB),[0,.75])
    check("74", [np.trace(M@N) for M in [EA,EB] for N in [A,B]], [.4,0,0,.4])
    check("80", success(A,density([.4,sqrt(.84)])),.95826,5e-6)
    check("82", root(rho),np.array([[3.,1.],[1.,3.]])/(2*sqrt(5)))
    check("84", fidelity(coin,I/2),.9)
    sigma = np.diag([.9,.1])
    check("87", [distance(rho,sigma),fidelity(rho,sigma)],[.5,.74])
    check("94", np.linalg.norm(np.kron(np.diag([1,-1]),I/2)),1)
    check("96", [success(A,np.diag([.99,.01])),success(A,density([sqrt(.99),.1]))],[.505,.55])
    D = np.diag([.9,.6])
    tau = D@density(plus)@D
    check("101", [tau.trace(),fidelity(tau/tau.trace(),density(plus))],[.585,25/26])
    psi = density([sqrt(.99),.1])
    check("107",np.linalg.norm(psi-A@psi@A,ord="nuc"),sqrt(.0397))
    K, L = root(coin),root(I-coin)
    check("110",K@rho@K/.5,[[.8,.24],[.24,.2]])
    check("111",distance(K@rho@K+L@rho@L,rho),.06)
    check("114",np.linalg.norm(K@K@plus)**2,.34)
    for n, value in enumerate([.9,.966476,.988197,.995783],1):
        xa, xb = A, B
        for _ in range(n-1):
            xa,xb=np.kron(xa,A),np.kron(xb,B)
        check("116–121",success(xa,xb),value,1e-6)
    check("119",sum(comb(3,k)*.9**k*.1**(3-k) for k in (2,3)),.972)
    check("122–123",success(.75*A+.125*I,.75*B+.125*I),.8)
    check("124",success(A,np.diag(np.diag(B))),.82)
    check("128–130",[1-h(.1),h(np.linalg.eigvalsh((A+B)/2)[0])],[.5310044,.7219281],1e-7)
    weights=np.linalg.eigvalsh((A+B)/2)
    check("131–132",sum(sorted(np.kron(np.kron(weights,weights),np.kron(weights,weights)))[-5:]),.8192)
    check("134",np.array([comb(3,k)*.1**k*.9**(3-k) for k in range(4)])*1000,[729,243,27,1])
    check("137–138",success(density([sqrt(.9),sqrt(.1)]),density([sqrt(.9),1j*sqrt(.1)])),.7121,5e-5)
    bell = density(np.array([1.,0.,0.,1.])/sqrt(2))
    check("140–142",[success(A,I/2),success(bell,np.eye(4)/4)],[.75,.875])
    check("144",[success(A,.6*A+.4*I/2),success(bell,.6*bell+.4*np.eye(4)/4)],[.6,.65])
    print(f"Modulo 09 · {count} controlli / checks OK")

if __name__ == "__main__":
    verify()

