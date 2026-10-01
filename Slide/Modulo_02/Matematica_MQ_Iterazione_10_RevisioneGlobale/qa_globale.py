import sympy as sp
I=sp.I
sqrt=sp.sqrt
pi=sp.pi
checks=[]
def check(name, cond):
    ok=bool(cond)
    checks.append((name,ok))
    if not ok: print('FAIL',name)

def meq(A,B):
    return sp.simplify(A-B)==sp.zeros(*A.shape)

# Capitolo 1
z=2-3*I
check('C1 coniugato', sp.conjugate(z)==2+3*I)
check('C1 modulo quadro', sp.expand_complex(z*sp.conjugate(z))==13)
z1=1+I; check('C1 forma polare potenza', sp.simplify(z1**8-16)==0)
roots=[1,I,-1,-I]; check('C1 radici quarte', all(sp.simplify(r**4-1)==0 for r in roots))
phi=sp.symbols('phi', real=True)
P0=sp.simplify(abs(1)**2) # placeholder to keep exact symbolic expressions below
expr0=sp.simplify((1+sp.exp(I*phi))*(1+sp.exp(-I*phi))/4)
expr1=sp.simplify((1-sp.exp(I*phi))*(1-sp.exp(-I*phi))/4)
check('C1 interferenza P0', sp.simplify(sp.expand_trig(expr0-sp.cos(phi/2)**2))==0)
check('C1 interferenza P1', sp.simplify(sp.expand_trig(expr1-sp.sin(phi/2)**2))==0)
check('C1 normalizzazione', sp.Rational(2,7)+sp.Rational(5,7)==1)

# Capitolo 2
u=sp.Matrix([1,I]); v=sp.Matrix([2,1-I])
inner=(sp.conjugate(u).T*v)[0]
check('C2 prodotto hermitiano', sp.simplify(inner-(1-I))==0)
ep=sp.Matrix([1,1])/sqrt(2); em=sp.Matrix([1,-1])/sqrt(2); x=sp.Matrix([2,3])
cp=(ep.T*x)[0]; cm=(em.T*x)[0]
check('C2 cambio base', meq(cp*ep+cm*em,x))
check('C2 Parseval', sp.simplify(cp**2+cm**2-13)==0)
v1=sp.Matrix([1,1]); v2=sp.Matrix([1,0]); e1=v1/sqrt(2); w=sp.simplify(v2-(e1.T*v2)[0]*e1); e2=sp.simplify(w/sp.sqrt((w.T*w)[0]))
check('C2 Gram-Schmidt ortogonalita', sp.simplify((e1.T*e2)[0])==0)

# Capitolo 3
sx=sp.Matrix([[0,1],[1,0]]); sy=sp.Matrix([[0,-I],[I,0]]); sz=sp.Matrix([[1,0],[0,-1]]); Id2=sp.eye(2)
check('C3 Pauli quadrati', all(meq(S*S,Id2) for S in [sx,sy,sz]))
check('C3 commutatore xy', meq(sx*sy-sy*sx,2*I*sz))
H=sp.Matrix([[1,1],[1,-1]])/sqrt(2)
check('C3 Hadamard unitaria', meq(sp.conjugate(H).T*H,Id2))
check('C3 cambio base z->x', meq(H.T*sz*H,sx))
A=sz+sy; check('C3 A2=2I', meq(sp.simplify(A*A),2*Id2))

# Capitolo 4
A=sp.Matrix([[2,1],[1,2]])
check('C4 spettro simmetrica', set(A.eigenvals().keys())=={1,3})
uy_p=sp.Matrix([1,I])/sqrt(2); uy_m=sp.Matrix([1,-I])/sqrt(2)
check('C4 sigma_y eig +', meq(sy*uy_p,uy_p))
check('C4 sigma_y eig -', meq(sy*uy_m,-uy_m))
check('C4 ortogonalita sigma_y', sp.simplify((sp.conjugate(uy_p).T*uy_m)[0])==0)
Pp=ep*ep.T; Pm=em*em.T
check('C4 decomposizione spettrale', meq(3*Pp+1*Pm,A))
a,bx,by,bz=sp.symbols('a bx by bz', real=True)
B=bx*sx+by*sy+bz*sz
check('C4 Pauli vettoriale quadrato', meq(sp.simplify(B*B),(bx**2+by**2+bz**2)*Id2))

# Capitolo 5
t=sp.symbols('t', real=True)
N=sp.Matrix([[0,1],[0,0]])
check('C5 nilpotenza', meq(N*N,sp.zeros(2)))
check('C5 exp nilpotente', meq(sp.eye(2)+t*N, sp.exp(t*N)))
theta=sp.symbols('theta', real=True)
Ux=sp.cos(theta)*Id2+I*sp.sin(theta)*sx
check('C5 exp Pauli unitaria', meq(sp.simplify(sp.conjugate(Ux).T*Ux),Id2))
A=sp.Matrix([[2,1],[1,2]])
E=sp.exp(t*A)
E_closed=sp.Matrix([[(sp.exp(3*t)+sp.exp(t))/2,(sp.exp(3*t)-sp.exp(t))/2],[(sp.exp(3*t)-sp.exp(t))/2,(sp.exp(3*t)+sp.exp(t))/2]])
check('C5 exp diagonalizzazione', meq(sp.simplify(E-E_closed),sp.zeros(2)))
Omega=sp.symbols('Omega', real=True)
U=sp.cos(Omega*t)*Id2-I*sp.sin(Omega*t)*sx
psi0=sp.Matrix([1,0]); psit=sp.simplify(U*psi0)
check('C5 probabilita oscillazioni', sp.simplify(sp.conjugate(psit[0])*psit[0]+sp.conjugate(psit[1])*psit[1]-1)==0)

# Capitolo 6
ket0=sp.Matrix([1,0]); ket1=sp.Matrix([0,1])
plus=(ket0+ket1)/sqrt(2); minus=(ket0-ket1)/sqrt(2)
check('C6 base +/- ortonormale', meq(sp.Matrix.hstack(plus,minus).T*sp.Matrix.hstack(plus,minus),Id2))
P=plus*plus.T
check('C6 proiettore idempotente', meq(P*P,P))
plusy=sp.Matrix([1,I])/sqrt(2); minusy=sp.Matrix([1,-I])/sqrt(2); Y=sp.Matrix.hstack(plusy,minusy)
check('C6 base y unitaria', meq(sp.conjugate(Y).T*Y,Id2))
chi=sp.symbols('chi', real=True); pphase=sp.exp(I*chi)*plus
check('C6 fase globale proiettore', meq(sp.simplify(pphase*sp.conjugate(pphase).T),P))

# Capitolo 7
k00=sp.kronecker_product(ket0,ket0); k01=sp.kronecker_product(ket0,ket1); k10=sp.kronecker_product(ket1,ket0); k11=sp.kronecker_product(ket1,ket1)
PhiP=(k00+k11)/sqrt(2); PsiP=(k01+k10)/sqrt(2)
ZZ=sp.kronecker_product(sz,sz); XX=sp.kronecker_product(sx,sx)
check('C7 Bell ZZ Phi+', meq(ZZ*PhiP,PhiP))
check('C7 Bell ZZ Psi+', meq(ZZ*PsiP,-PsiP))
check('C7 Bell XX Phi+', meq(XX*PhiP,PhiP))
Cphi=sp.Matrix([[1/sqrt(2),0],[0,1/sqrt(2)]])
check('C7 Bell non separabile', sp.simplify(Cphi.det()-sp.Rational(1,2))==0)
Hgate=H; CNOT=sp.Matrix([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
check('C7 CNOT genera Bell', meq(CNOT*sp.kronecker_product(Hgate,Id2)*k00,PhiP))

# Capitolo 8
psi=(sqrt(3)*ket0+I*ket1)/2
check('C8 stato normalizzato', sp.simplify((sp.conjugate(psi).T*psi)[0]-1)==0)
ex=lambda O: sp.simplify((sp.conjugate(psi).T*O*psi)[0])
rx,ry,rz=ex(sx),ex(sy),ex(sz)
check('C8 Bloch puro norma1', sp.simplify(rx**2+ry**2+rz**2-1)==0)
check('C8 commutatore Pauli', meq(sx*sy-sy*sx,2*I*sz))
Pplus=(Id2+sx)/2; Pminus=(Id2-sx)/2
check('C8 proiettori x completezza', meq(Pplus+Pminus,Id2) and meq(Pplus*Pminus,sp.zeros(2)))
ZI=sp.kronecker_product(sz,Id2); IZ=sp.kronecker_product(Id2,sz)
check('C8 correlazione Bell locali zero', sp.simplify((sp.conjugate(PhiP).T*ZI*PhiP)[0])==0 and sp.simplify((sp.conjugate(PhiP).T*IZ*PhiP)[0])==0)
check('C8 correlazione Bell ZZ', sp.simplify((sp.conjugate(PhiP).T*ZZ*PhiP)[0]-1)==0)

passed=sum(ok for _,ok in checks)
print(f'GLOBAL_QA {passed}/{len(checks)}')
for name,ok in checks:
    print(('PASS' if ok else 'FAIL')+': '+name)
if passed!=len(checks): raise SystemExit(1)
