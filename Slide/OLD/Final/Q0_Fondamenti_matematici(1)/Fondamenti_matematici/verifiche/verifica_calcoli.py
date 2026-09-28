"""Controlli numerici indipendenti sui principali esempi della lezione."""
from pathlib import Path
from fractions import Fraction as F
from math import comb,sqrt,sin,cos,pi
import numpy as np
import json
checks={}
def close(name,a,b):checks[name]=bool(np.allclose(a,b,atol=1e-12,rtol=0))
H=np.array([[3,1+1j],[1-1j,2]])
u=np.array([1+1j,1])/sqrt(3);v=np.array([-1-1j,2])/sqrt(6)
P=np.outer(u,u.conj());Q=np.outer(v,v.conj())
close('H: primo autovettore',H@u,4*u);close('H: secondo autovettore',H@v,v)
close('H: completezza',P+Q,np.eye(2));close('H: ricostruzione',4*P+Q,H)
close('H: quadrato',H@H,[[11,5+5j],[5-5j,6]])
close('H: ortogonalita',np.vdot(u,v),0)
U=np.array([[1,1j],[1j,1]])/sqrt(2)
close('U: unitarieta',U.conj().T@U,np.eye(2))
X=np.array([[0,1],[1,0]]);Y=np.array([[0,-1j],[1j,0]]);Z=np.diag([1,-1])
close('Commutatore YZ',Y@Z-Z@Y,2j*X);close('Commutatore XZ',X@Z-Z@X,-2j*Y)
psi=np.array([2,1j])/sqrt(5)
close('Bloch e medie dello stato ricorrente',[np.vdot(psi,C@psi) for C in [X,Y,Z]],[0,.8,.6])
for C,probs,tag in [(X,[.5,.5],'X'),(Y,[.9,.1],'Y'),(Z,[.8,.2],'Z')]:
 close('Born '+tag,[np.vdot(psi,(np.eye(2)+sg*C)@psi/2) for sg in [1,-1]],probs)
A=np.array([[1,1-1j],[1+1j,0]])
a=np.array([1-1j,1])/sqrt(3);b=np.array([-1+1j,2])/sqrt(6)
close('A: primo autostato',A@a,2*a);close('A: secondo autostato',A@b,-b)
close('A: probabilita',[abs(np.vdot(a,psi))**2,abs(np.vdot(b,psi))**2],[13/15,2/15])
mean=np.vdot(psi,A@psi);second=np.vdot(psi,A@A@psi)
close('A: momenti',[mean,second,second-mean**2],[8/5,18/5,26/25])
post=np.outer(a,a.conj())@psi/sqrt(13/15)
close('A: stato condizionato',post,(2+3j)/sqrt(13)*a)
M=np.array([[1,2,3],[2,4,6],[1,1,1]])
close('M: nucleo',M@np.array([1,-2,1]),[0,0,0]);checks['M: rango']=int(np.linalg.matrix_rank(M))==2
close('Base tridimensionale: determinante',np.linalg.det([[1,0,1],[0,1,1],[1,1,0]]),-2)
xs=[0,2,5];ps=[F(1,3),F(1,2),F(1,6)]
checks['Distribuzione: media']=sum(x*p for x,p in zip(xs,ps))==F(11,6)
checks['Distribuzione: momento secondo']=sum(x*x*p for x,p in zip(xs,ps))==F(37,6)
xs=[-2,0,2,4];ps=[F(1,8),F(3,8),F(3,8),F(1,8)]
checks['Varianza da scarti']=sum((x-1)**2*p for x,p in zip(xs,ps))==3
ps=[comb(4,k)*F(1,3)**k*F(2,3)**(4-k) for k in range(5)]
checks['Binomiale: tutti i pesi']=ps==[F(v,81) for v in [16,32,24,8,1]]
checks['Binomiale: varianza']=sum(p*(k-F(4,3))**2 for k,p in enumerate(ps))==F(8,9)
checks['Bayes']=F(9,10)*F(2,100)/(F(9,10)*F(2,100)+F(5,100)*F(98,100))==F(18,67)
checks['Covarianza binaria']=F(2,5)-F(7,10)*F(1,2)==F(1,20)
# Le formule generali sono confrontate con un caso complesso indipendente.
c=np.array([cos(.45),np.exp(1j*.7)*sin(.45)])
d=np.array([cos(.8),np.exp(-1j*.3)*sin(.8)])
def bloch(c):return np.array([2*(c[0].conjugate()*c[1]).real,2*(c[0].conjugate()*c[1]).imag,abs(c[0])**2-abs(c[1])**2])
close('Sovrapposizione e angolo di Bloch',abs(np.vdot(d,c))**2,(1+bloch(c)@bloch(d))/2)
n=np.array([1,2,3])/sqrt(14);N=n[0]*X+n[1]*Y+n[2]*Z
close('Operatore asse: quadrato identita',N@N,np.eye(2))
report={'controlli':len(checks),'riusciti':sum(checks.values()),'risultati':checks}
Path(__file__).with_name('verifica_calcoli.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
print(json.dumps(report,ensure_ascii=False))
assert all(checks.values())
