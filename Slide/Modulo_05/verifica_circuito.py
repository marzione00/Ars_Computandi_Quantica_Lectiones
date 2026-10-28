"""Verifica indipendente dei circuiti QFT e dei numeri del capitolo 11."""
import math
import numpy as np


def h_on(v, n, bit):
    """bit=0 is the most significant (upper) wire."""
    out=np.zeros_like(v)
    mask=1<<(n-1-bit)
    for x,a in enumerate(v):
        if x&mask:
            out[x^mask]+=a/math.sqrt(2)
            out[x]-=a/math.sqrt(2)
        else:
            out[x]+=a/math.sqrt(2)
            out[x|mask]+=a/math.sqrt(2)
    return out


def cp(v,n,a,b,k):
    v=v.copy()
    ma=1<<(n-1-a); mb=1<<(n-1-b)
    for x in range(len(v)):
        if x&ma and x&mb:v[x]*=np.exp(2j*np.pi/2**k)
    return v


def swap(v,n,a,b):
    out=np.zeros_like(v)
    ma=1<<(n-1-a); mb=1<<(n-1-b)
    for x,z in enumerate(v):
        y=x^(ma|mb) if bool(x&ma)!=bool(x&mb) else x
        out[y]=z
    return out


def circuit(n):
    cols=[]
    for x in range(2**n):
        v=np.eye(2**n,dtype=complex)[:,x]
        for top in range(n):
            v=h_on(v,n,top)
            for bottom in range(top+1,n):
                v=cp(v,n,top,bottom,bottom-top+1)
        for a in range(n//2):v=swap(v,n,a,n-1-a)
        cols.append(v)
    return np.array(cols).T


if __name__=='__main__':
    for n in [1,2,3,4]:
        q=2**n
        expected=np.exp(2j*np.pi*np.outer(np.arange(q),np.arange(q))/q)/np.sqrt(q)
        err=np.max(np.abs(circuit(n)-expected))
        assert err<1e-12,(n,err)
        print(f'QFT positive, MSB upper, n={n}: max error {err:.2e}')
    assert np.allclose(circuit(2)[:,1],np.array([1,1j,-1,-1j])/2)
    assert [pow(13,2**j,55) for j in range(5)]==[13,4,16,36,31]
    assert pow(13,5,55)==43 and pow(13,7,55)==7
    assert 13*17%55==1 and 7*13%55==36 and 36*17%55==7
    for a in [13,4,16,36,31]:
        permutation=[a*y%55 if y<55 else y for y in range(64)]
        assert len(set(permutation))==64
    print('Modular constants, inverses, and 64-state permutations: passed')
