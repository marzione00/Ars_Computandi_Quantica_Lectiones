"""Controlli numerici indipendenti degli esempi e dei circuiti disegnati.
Eseguire dopo genera.py. Richiede NumPy. Non sostituisce le dimostrazioni.
"""
from pathlib import Path
import json, re
import numpy as np
R=Path(__file__).resolve().parent
I=np.eye(2,dtype=complex)
X=np.array([[0,1],[1,0]],complex);Y=np.array([[0,-1j],[1j,0]])
Z=np.diag([1,-1]);H=np.array([[1,1],[1,-1]])/np.sqrt(2)
S=np.diag([1,1j]);T=np.diag([1,np.exp(1j*np.pi/4)])
results=[]
def check(name,a,b,tol=2e-12):
    err=float(np.max(np.abs(np.asarray(a)-np.asarray(b))))
    results.append(dict(verifica=name,errore_massimo=err,superata=err<tol))
    assert err<tol,(name,err)
def rot(axis,t):return np.cos(t/2)*I-1j*np.sin(t/2)*axis
def phase(t):return np.diag([1,np.exp(1j*t)])
def bloch(c):return np.array([2*np.real(c[0].conjugate()*c[1]),2*np.imag(c[0].conjugate()*c[1]),abs(c[0])**2-abs(c[1])**2])
def embed(U,target,n,controls=()):
    out=np.zeros((2**n,2**n),complex)
    for k in range(2**n):
        bits=[(k>>(n-1-j))&1 for j in range(n)]
        if not all(bits[j] for j in controls):out[k,k]=1;continue
        for bit in (0,1):
            dst=bits.copy();dst[target]=bit
            row=sum(b<<(n-1-j) for j,b in enumerate(dst))
            out[row,k]=U[bit,bits[target]]
    return out
CX=embed(X,1,2,(0,));SW=np.eye(4)[[0,2,1,3]]
c=np.array([2,1j])/np.sqrt(5)
check('Coordinate dello stato ricorrente',bloch(c),[0,.8,.6])
for gate,v,name in [(X,[0,-.8,-.6],'X'),(Y,[0,.8,-.6],'Y'),(Z,[0,-.8,.6],'Z'),(H,[.6,-.8,0],'H'),(S,[-.8,0,.6],'S')]:check('Bloch dopo '+name,bloch(gate@c),v)
check('HS: ampiezze',H@S@c,np.array([1,3])/np.sqrt(10))
check('HS: coordinate',bloch(H@S@c),[.6,0,-.8])
check('Sequenza inversa',S.conj().T@H@(H@S@c),c)
check('Composizione HXH',H@X@H,Z)
check('Sequenza di cinque porte',H@Z@H@X@H,H)
check('Porte XZ e ZX',X@Z,-Z@X)
check('Bloch dopo XZ',bloch(X@Z@c),[0,.8,-.6])
chi=np.array([np.sqrt(3)/2,np.exp(1j*np.pi/3)/2])
check('Preparazione assegnata',phase(np.pi/3)@rot(Y,np.pi/3)@np.array([1,0]),chi)
check('Coordinate della preparazione',bloch(chi),[np.sqrt(3)/4,.75,.5])
for t in [-2.3,-.5,0,.7,2.1]:
 check('HRzH, angolo '+str(t),H@rot(Z,t)@H,rot(X,t))
 check('Coniugazione di P, angolo '+str(t),X@phase(t)@X,np.exp(1j*t)*phase(-t))
 check('Interferenza, angolo '+str(t),abs(H@phase(t)@H@np.array([1,0]))**2,[(1+np.cos(t))/2,(1-np.cos(t))/2])
u=np.array([3,4])/5;v=np.array([1,1j])/np.sqrt(2)
check('Prodotto tensoriale svolto',np.kron(H,X)@np.kron(u,v),np.array([7j,7,-1j,-1])/10)
phi=CX@np.kron(H,I)@np.array([1,0,0,0]);pm=np.diag([1,1,-1,-1])@phi
check('Bell positivo in XX',abs(np.kron(H,H)@phi)**2,[.5,0,0,.5])
check('Bell negativo in XX',abs(np.kron(H,H)@pm)**2,[0,.5,.5,0])
check('SWAP da tre CNOT',CX@embed(X,0,2,(1,))@CX,SW)
for t in [.3,2*np.pi/3,4.2]:
    psi=np.kron(phase(t),I)@phi
    marked=np.kron(H,I)@psi;unmarked=np.kron(H,I)@CX@psi
    check('Registrazione: marginale '+str(t),[sum(abs(marked[:2])**2),sum(abs(marked[2:])**2)],[.5,.5])
    check('Ripristino: marginale '+str(t),[sum(abs(unmarked[:2])**2),sum(abs(unmarked[2:])**2)],[(1+np.cos(t))/2,(1-np.cos(t))/2])
rng=np.random.default_rng(314159)
for k in range(40):
    a,b,d,g=rng.uniform(-2*np.pi,2*np.pi,4)
    U=np.exp(1j*g)*rot(Z,a)@rot(Y,b)@rot(Z,d)
    A=rot(Z,a)@rot(Y,b/2);B=rot(Y,-b/2)@rot(Z,-(a+d)/2);C=rot(Z,(d-a)/2)
    check('ABC, caso '+str(k),A@B@C,I)
    check('AXBXC, caso '+str(k),A@X@B@X@C,np.exp(-1j*g)*U)
    synthesized=np.kron(phase(g),A)@CX@np.kron(I,B)@CX@np.kron(I,C)
    check('CU completa, caso '+str(k),synthesized,embed(U,1,2,(0,)))
V=H@S@H
check('Radice di X',V@V,X)
check('Fase della radice',V,np.exp(1j*np.pi/4)*rot(X,np.pi/2))
VV=embed(V,2,3,(0,))@embed(X,1,3,(0,))@embed(V.conj().T,2,3,(1,))@embed(X,1,3,(0,))@embed(V,2,3,(1,))
TOF=embed(X,2,3,(0,1));check('Toffoli con V',VV,TOF)
# Verifica il circuito effettivamente inserito nella figura, non una trascrizione.
inventory=json.loads((R/'inventario.json').read_text())
fig=next(f['fig'] for f in inventory['frames'] if f.get('key')=='toffoli')
q=fig.split('\\begin{quantikz}',1)[1].split(']',1)[1].split('\\end{quantikz}',1)[0].strip()
rows=[row.strip().split(r' \& ') for row in q.split(r' \\ ')]
assert len(rows)==3 and len(set(map(len,rows)))==1
M=np.eye(8,dtype=complex);counts={'CNOT':0,'T':0,'T_dagger':0,'H':0}
for cells in zip(*rows):
    controls=[j for j,cell in enumerate(cells) if r'\ctrl{' in cell]
    for j,cell in enumerate(cells):
        if r'\targ{}' in cell:
            assert len(controls)==1
            M=embed(X,j,3,controls)@M;counts['CNOT']+=1
        elif r'\gate{' in cell:
            g=cell.split(r'\gate{',1)[1].rsplit('}',1)[0]
            g=re.sub(r'_\{[1-7]\}', '', g)
            mat={'H':H,'T':T,r'T^\dagger':T.conj().T}[g]
            M=embed(mat,j,3)@M;counts[{'H':'H','T':'T',r'T^\dagger':'T_dagger'}[g]]+=1
check('Matrice della Toffoli disegnata',M,TOF)
assert counts=={'CNOT':6,'T':4,'T_dagger':3,'H':2},counts
for a in (0,1):
 for b in (0,1):
  for cbit in (0,1):
   E=a+b+cbit-(a^b)-(a^cbit)-(b^cbit)+(a^b^cbit)
   check('Polinomio delle fasi '+str((a,b,cbit)),E,4*a*b*cbit)
for f,oracle in [((0,0),np.eye(4)),((1,1),np.kron(I,X)),((0,1),CX),((1,0),np.kron(I,X)@CX)]:
 out=np.kron(H,I)@oracle@np.kron(H,H)@np.array([0,1,0,0])
 expected=[1,0] if f[0]==f[1] else [0,1]
 check('Deutsch '+str(f),[sum(abs(out[:2])**2),sum(abs(out[2:])**2)],expected)
state=CX@np.kron(H@S@S@rot(Y,2*np.arctan(.5)),I)@np.array([1,0,0,0])
check('Esempio finale: stato congiunto',state,np.array([1,0,0,3])/np.sqrt(10))
check('Esempio finale: esiti Z,X',abs(np.kron(I,H)@state)**2,[.05,.05,.45,.45])
# Verifiche dei passaggi aggiunti nella revisione didattica.
z0=np.array([1,0],complex);z1=np.array([0,1],complex)
plus=H@z0;minus=H@z1;yp=np.array([1,1j])/np.sqrt(2);ym=yp.conjugate()
for name,state,expected in [('H poi S',S@H@z0,[1,0]),('S poi H',H@S@z0,[.5,.5])]:
 check('Proiezioni Y: '+name,[abs(np.vdot(yp,state))**2,abs(np.vdot(ym,state))**2],expected)
for sigma,name in [(X,'X'),(Y,'Y'),(Z,'Z')]:
 Pp=(I+sigma)/2;Pm=(I-sigma)/2;t=1.37
 check('Proiettori ortogonali '+name,Pp@Pm,np.zeros((2,2)))
 check('Metodo spettrale '+name,np.exp(-1j*t/2)*Pp+np.exp(1j*t/2)*Pm,rot(sigma,t))
check('Angolo dello stato ricorrente',S@rot(Y,2*np.arctan(.5))@z0,c)
# Entrambi i rami: fasi e normalizzazioni mantenute.
out=H@phase(2*np.pi/3)@H@z0
for k,angle in [(0,np.pi/3),(1,-np.pi/6)]:
 projected=np.zeros(2,complex);projected[k]=out[k]
 check('Ramo normalizzato '+str(k),projected/np.linalg.norm(projected),np.exp(1j*angle)*[z0,z1][k])
# Ricostruzione dei fattori, inclusi i casi con uno zero iniziale.
factors=[(np.array([1,1j])/np.sqrt(2),np.array([1,2])/np.sqrt(5)),(z1,plus),(plus,z1)]
for k,(aa,bb) in enumerate(factors):
 Cmat=np.outer(aa,bb)
 check('Determinante prodotto '+str(k),np.linalg.det(Cmat),0)
 check('Fattorizzazione colonna-riga '+str(k),Cmat.reshape(4),np.kron(aa,bb))
check('Fattori dell’esempio complesso',np.kron(*factors[0]),np.array([1,2,1j,2j])/np.sqrt(10))
BELL=CX@np.kron(H,I)
expected_bell=[np.array([1,0,0,1]),np.array([0,1,1,0]),np.array([1,0,0,-1]),np.array([0,1,-1,0])]
for k,state in enumerate(expected_bell):
 state=state/np.sqrt(2)
 check('Preparazione Bell '+str(k),BELL@np.eye(4)[:,k],state)
 check('Inversione Bell '+str(k),BELL.conj().T@state,np.eye(4)[:,k])
for idx,uu in enumerate([yp,chi,c]):
 for name,state in [('Phi+',phi),('Phi-',pm)]:
  projected=np.kron(uu.conj().reshape(1,2),I)@state
  check('Misura locale arbitraria '+name+' '+str(idx),np.vdot(projected,projected),.5)
# Ausiliario parziale: simulazione del registro completo e somma delle probabilità.
e0=z0;e1=rot(Y,2*np.pi/3)@z0;t=2*np.pi/3
joint=(np.kron(z0,e0)+np.exp(1j*t)*np.kron(z1,e1))/np.sqrt(2)
jointout=np.kron(H,I)@joint
check('Prodotto interno degli stati ambientali',np.vdot(e0,e1),.5)
check('Registrazione parziale: entrambe le uscite',[sum(abs(jointout[:2])**2),sum(abs(jointout[2:])**2)],[3/8,5/8])
# Calcola g(x)=x, usa la fase sull’ausiliario, poi ripristina mediante W inversa.
initial=np.kron(c,z0);W=CX
check('Uncomputation con fase su g(x)',W.conj().T@np.kron(I,phase(.7))@W@initial,np.kron(phase(.7)@c,z0))
check('Decomposizione esatta di H',1j*rot(Y,np.pi/2)@rot(Z,np.pi),H)
A=rot(Y,np.pi/4);B=rot(Y,-np.pi/4)
CU=np.kron(I,A)@CX@np.kron(I,B)@CX
check('Rotazione controllata costruita',CU,embed(rot(Y,np.pi/2),1,2,(0,)))
check('Rotazione controllata su +0',CU@np.kron(plus,z0),[1/np.sqrt(2),0,.5,.5])
# Confronto completo delle ampiezze, oltre al solo bit restituito da Deutsch.
expected_deutsch=[np.array([1,-1,0,0]),np.array([-1,1,0,0]),np.array([0,0,1,-1]),np.array([0,0,-1,1])]
for k,oracle in enumerate([np.eye(4),np.kron(I,X),CX,np.kron(I,X)@CX]):
 out=np.kron(H,I)@oracle@np.kron(H,H)@np.array([0,1,0,0])
 check('Deutsch quattro ampiezze '+str(k),out,expected_deutsch[k]/np.sqrt(2))

report={'verifiche_superate':len(results),'tolleranza':2e-12,'porte_toffoli_disegnata':counts,'dettagli':results}
(R/'verifica_scientifica.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
print(json.dumps({k:v for k,v in report.items() if k!='dettagli'},ensure_ascii=False))
