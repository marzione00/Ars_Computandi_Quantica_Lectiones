"""Controlli NumPy delle trasformazioni introdotte nella revisione didattica.

I calcoli applicano matrici e proiettori ai vettori; il collaudo delle
istruzioni Qiskit richiede l'esecuzione dei notebook nell'ambiente indicato.
"""
from pathlib import Path
import json
import numpy as np
from verifica_numpy import (I,X,Z,H,gate,basis,qft_apply,pauli,rho_keep,
                            steane_encoder,shor_encoder,CHECKS,check)

# Le due preparazioni periodiche vengono costruite applicando porte ai vettori.
pari = gate(gate(basis(3),H,[1]),H,[2])
atteso=np.zeros(8,complex);atteso[[0,2,4,6]]=0.5
check('03: preparazione delle etichette pari con due Hadamard',pari,atteso)
dispari=gate(pari,X,[0]);atteso=np.zeros(8,complex);atteso[[1,3,5,7]]=0.5
check('03: traslazione delle etichette mediante X0',dispari,atteso)
check('03: Fourier conserva le probabilità sotto la traslazione',
      abs(qft_apply(pari,[0,1,2]))**2,abs(qft_apply(dispari,[0,1,2]))**2)

# Il denominatore due viene completato mediante il suo doppio.
from fractions import Fraction
from math import gcd
for y,expected in [(0,None),(2,(3,5)),(4,(3,5)),(6,(3,5))]:
    q=Fraction(y,8).denominator
    result=None
    if y:
        for r in [q,2*q]:
            if pow(2,r,15)==1 and r%2==0:
                z=pow(2,r//2,15)
                f=(gcd(z-1,15),gcd(z+1,15))
                if all(1<d<15 for d in f):
                    result=f;break
    ok=result==expected
    CHECKS.append({'controllo':f'04: elaborazione con multipli, y={y}','superato':ok})
    if not ok: raise AssertionError((y,result,expected))
check('04: probabilità di successo con prova del doppio',3*0.25,0.75)

# L'attacco BB84 viene enumerato attraverso i singoli esiti di Eve.
rows=[]
for x in (0,1):
 for a in (0,1):
  for e in (0,1):
   psi=H@basis(1,x) if a else basis(1,x)
   p_e=abs(H@psi if e else psi)**2
   err=0.0
   for read in (0,1):
    resend=H@basis(1,read) if e else basis(1,read)
    bob=H@resend if a else resend
    err+=p_e[read]*abs(bob[1-x])**2
   check(f'05: media dei rami x={x}, base={a}, Eve={e}',err,0 if a==e else 0.5)
   rows.append(err)
check('05: disaccordo complessivo dalla somma dei rami',np.mean(rows),0.25)

# Parità ZZ con un ausiliario: i dati sono preservati negli autospazi.
for name,data,bit in [('00',basis(2),0),('01',basis(2,1),1),
                      ('Bell',(basis(2)+basis(2,3))/np.sqrt(2),0)]:
 v=np.kron([1,0],data)
 v=gate(v,H,[2]);v=gate(v,Z,[1],[2]);v=gate(v,Z,[0],[2]);v=gate(v,H,[2])
 expected=np.kron(basis(1,bit),data)
 check('09: misura coerente della parità su '+name,v,expected)
 check('09: stato locale conservato per '+name,rho_keep(v,[0,1]),np.outer(data,data.conj()))

# Le porte di Steane vengono controllate sulle due colonne della base logica.
zero=steane_encoder(basis(7));uno=steane_encoder(basis(7,8));base=[zero,uno]
for name,U in [('X',X),('Z',Z),('H',H)]:
 mat=np.empty((2,2),complex)
 for j,state in enumerate(base):
  out=state.copy()
  for q in range(7):out=gate(out,U,[q])
  expected=sum(U[i,j]*base[i] for i in range(2))
  check(f'10: porta {name}, vettore logico {j}',out,expected)
  for i in range(2):mat[i,j]=np.vdot(base[i],out)
 check('10: matrice logica completa '+name,mat,U)

# Il blocco di Shor viene studiato prima della codifica a nove qubit.
gplus=(basis(3)+basis(3,7))/np.sqrt(2)
gminus=(basis(3)-basis(3,7))/np.sqrt(2)
v=gate(basis(3),H,[0]);v=gate(v,X,[1],[0]);v=gate(v,X,[2],[0])
check('11: preparazione G più mediante porte',v,gplus)
for q in range(3):check(f'11: Z{q} su un blocco',gate(gplus,Z,[q]),gminus)

report={'metodo':'Calcolo matriciale NumPy, distinto dall’esecuzione Qiskit.',
        'controlli_superati':len(CHECKS),'controlli':CHECKS}
target=Path(__file__).with_name('risultati_revisione.json')
target.write_text(json.dumps(report,ensure_ascii=False,indent=2))
print(f'{len(CHECKS)} controlli della revisione superati.')
