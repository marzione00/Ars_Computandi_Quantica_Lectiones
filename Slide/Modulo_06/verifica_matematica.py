#!/usr/bin/env python3
"""Verifiche indipendenti del manuale illustrato sull'algoritmo di Grover.

Esecuzione: python3 verifica_matematica.py
Rapporto:   python3 verifica_matematica.py --json rapporto_matematico.json
Figure:     python3 verifica_matematica.py --figures-manifest manifest.json

Richiede soltanto la libreria standard di Python. Ricostruisce separatamente
vettori di stato, porte reversibili, proiezioni, formule trigonometriche e
ricorrenze razionali. Non importa i testi né il generatore dei diagrammi.
La modalità opzionale figure legge soltanto le specifiche JSON del documento
e le confronta con dati ricostruiti dal simulatore indipendente.
I piccoli esempi vengono verificati esaustivamente; la simulazione a vettori
non è un algoritmo efficiente per registri grandi.

Convenzioni: bit meno significativo = indice 0; negli stati composti il
registro di destra è meno significativo. G = D O_f, D = 2|s><s| - I.
Nel predicato la base è |x2 x1 x0 a t>, con a e t inizialmente zero.
Le verifiche di successo riguardano circuiti ideali e predicati esatti.
"""
from __future__ import annotations

import argparse
import cmath
from fractions import Fraction
from itertools import combinations
import json
import math
from pathlib import Path

TOL = 5e-12


def close(a, b, tol=TOL):
    if isinstance(a, (tuple, list)) and isinstance(b, (tuple, list)):
        return len(a) == len(b) and all(close(x, y, tol) for x, y in zip(a, b))
    return abs(a-b) <= tol


def inner(u, v):
    return sum(complex(a).conjugate()*b for a, b in zip(u, v))


def norm2(v):
    return sum(abs(a)**2 for a in v)


def basis(N, x):
    return [int(i == x) for i in range(N)]


def uniform(N):
    return [1/math.sqrt(N)]*N


def tensor(a, b):
    return [x*y for x in a for y in b]


def phase_oracle(v, marked):
    selected = set(marked)
    return [-a if i in selected else a for i, a in enumerate(v)]


def diffuse(v):
    """Calcolo per media, indipendente dalla formula di proiezione."""
    mean = sum(v)/len(v)
    return [2*mean-a for a in v]


def reflect(direction, v):
    """Riflessione 2|direction><direction| - I; direction normalizzato."""
    coeff = inner(direction, v)
    return [2*coeff*s-a for s, a in zip(direction, v)]


def project(direction, v):
    coeff = inner(direction, v)
    return [coeff*s for s in direction]


def hadamard(v, bit):
    out = list(v)
    for i in range(len(v)):
        if not (i & (1 << bit)):
            j = i | (1 << bit)
            out[i] = (v[i]+v[j])/math.sqrt(2)
            out[j] = (v[i]-v[j])/math.sqrt(2)
    return out


def h_all(v):
    for bit in range((len(v)-1).bit_length()):
        v = hadamard(v, bit)
    return v


def controlled_x(v, controls, target):
    if target in controls or len(set(controls)) != len(controls):
        raise ValueError('Controlli distinti e diversi dal bersaglio.')
    out = [0j]*len(v)
    for i, a in enumerate(v):
        j = i ^ (1 << target) if all((i >> c) & 1 for c in controls) else i
        out[j] += a
    return out


def multi_z(v, bits):
    return [-a if all((i >> b) & 1 for b in bits) else a for i, a in enumerate(v)]


def x_all(v):
    for bit in range((len(v)-1).bit_length()):
        v = controlled_x(v, (), bit)
    return v


def diffuser_circuit(v):
    n = (len(v)-1).bit_length()
    return h_all(x_all(multi_z(x_all(h_all(v)), range(n))))


def target_circuit(v, target):
    n = (len(v)-1).bit_length()
    bits = [b for b in range(n) if not (target >> b) & 1]
    for b in bits:
        v = controlled_x(v, (), b)
    v = multi_z(v, range(n))
    for b in reversed(bits):
        v = controlled_x(v, (), b)
    return v


def xor_oracle(v, marked):
    selected = set(marked)
    out = [0j]*len(v)
    for i, a in enumerate(v):
        x, y = divmod(i, 2)
        out[2*x+(y ^ int(x in selected))] += a
    return out


def rational_steps(N, M, count):
    """Coefficiente individuale A/sqrt(N), B/sqrt(N), esatto con Fraction."""
    A = B = Fraction(1)
    rows = []
    for k in range(count+1):
        mean = (-M*A+(N-M)*B)/N
        rows.append(dict(k=k, A=A, B=B, mean=mean, P=Fraction(M,N)*A*A,
                         norm=Fraction(M,N)*A*A+Fraction(N-M,N)*B*B))
        A, B = 2*mean+A, 2*mean-B
    return rows


def first_peak(N, M):
    if M == 0:
        raise ValueError('Nessuna soluzione: il primo picco non è definito.')
    if M == N:
        return 0, 1.0
    theta = math.asin(math.sqrt(M/N))
    continuous = math.pi/(4*theta)-.5
    candidates = sorted({max(0,math.floor(continuous)), max(0,math.ceil(continuous))})
    distances = {j:abs(j-continuous) for j in candidates}
    nearest = min(distances.values())
    # Si decide dall'angolo, senza scambiare un arrotondamento del seno
    # per un vantaggio quando i due interi sono esattamente equidistanti.
    k = min(j for j in candidates if distances[j] <= nearest+1e-12)
    return k, math.sin((2*k+1)*theta)**2


def success(v, marked):
    return sum(abs(v[x])**2 for x in marked)


def predicate(x):
    return (((x >> 2) & 1) ^ ((x >> 1) & 1)) & (x & 1)


def compute_predicate(v):
    v = controlled_x(v, (4,), 1)
    v = controlled_x(v, (3,), 1)
    return controlled_x(v, (1,2), 0)


def uncompute_predicate(v):
    v = controlled_x(v, (1,2), 0)
    v = controlled_x(v, (3,), 1)
    return controlled_x(v, (4,), 1)


def full_predicate(v):
    return uncompute_predicate(multi_z(compute_predicate(v), (0,)))


def diffuse_data_with_ancillas(v, ancillary_dimension=4):
    N = len(v)//ancillary_dimension
    out = [0j]*len(v)
    for a in range(ancillary_dimension):
        column = diffuse([v[ancillary_dimension*x+a] for x in range(N)])
        for x, value in enumerate(column):
            out[ancillary_dimension*x+a] = value
    return out


def classical_without_replacement(N, M, q):
    if not 0 <= M <= N or not 0 <= q <= N:
        raise ValueError('Parametri fuori intervallo.')
    bad = math.comb(N-M,q) if q <= N-M else 0
    return 1-Fraction(bad,math.comb(N,q))


def run_checks():
    checks=[]; metrics={}; examples={}
    def check(label, condition):
        if not condition:
            raise AssertionError(label)
        checks.append(label)

    # Fondamenti: simboli, ampiezze, fase, prodotto scalare, preparazione.
    check('Codifica di 101',int('101',2)==4+1==5)
    check('XOR e AND del predicato',[predicate(x) for x in range(8)]==[0,0,0,1,0,1,0,0])
    check('Normalizzazione di due ampiezze',close(norm2([.5,math.sqrt(3)/2]),1))
    check('Ampiezze tre quinti e quattro quinti',Fraction(3,5)**2+Fraction(4,5)**2==1)
    check('Le probabilità delle ampiezze opposte coincidono',abs(-.5)**2==abs(.5)**2==.25)
    check('Modulo di un coefficiente complesso',close(abs((1+1j)/2)**2,.5))
    plus=[1/math.sqrt(2)]*2; minus=[plus[0],-plus[0]]
    check('Prodotto scalare di più e meno',close(inner(plus,minus),0))
    u=[1/math.sqrt(2),1j/math.sqrt(2)]
    w=[1/math.sqrt(2),-1j/math.sqrt(2)]
    check('Coniugato nel prodotto scalare',close(inner(u,u),1) and close(inner(u,w),0))
    check('Hadamard distingue le fasi relative',close(hadamard(plus,0),[1,0]) and close(hadamard(minus,0),[0,1]))
    check('X sullo stato meno',close(controlled_x(minus,(),0),[-a for a in minus]))
    check('Preparazione X poi H',close(hadamard(controlled_x([1,0],(),0),0),minus))
    check('Ordine H poi X diverso',close(controlled_x(hadamard([1,0],0),(),0),plus))
    h_example=hadamard([Fraction(3,5),Fraction(-4,5)],0)
    check('Hadamard dopo la marcatura di quattro quinti',close(h_example,[-1/(5*math.sqrt(2)),7/(5*math.sqrt(2))]))
    check('Probabilità un cinquantesimo e quarantanove cinquantesimi',close([abs(a)**2 for a in h_example],[Fraction(1,50),Fraction(49,50)]))
    for n in range(1,6):
        N=1<<n
        check(f'Preparazione uniforme su {n} qubit',close(h_all(basis(N,0)),uniform(N)))
        check(f'Doppio Hadamard su tutti i {n} qubit',all(close(h_all(h_all(basis(N,x))),basis(N,x)) for x in range(N)))
    phase=cmath.exp(.41j)
    check('Una fase globale resta comune dopo H',close(hadamard([phase*a for a in plus],0),[phase*a for a in hadamard(plus,0)]))

    # Proiezioni, riflessioni e diffusione: identità su basi e vettori complessi.
    for N in (2,4,8,16):
        s=uniform(N)
        check(f'N={N}: diffusore per media e per proiezione',all(close(diffuse(basis(N,x)),reflect(s,basis(N,x))) for x in range(N)))
        check(f'N={N}: D al quadrato è identità',all(close(diffuse(diffuse(basis(N,x))),basis(N,x)) for x in range(N)))
        columns=[diffuse(basis(N,x)) for x in range(N)]
        check(f'N={N}: colonne ortonormali di D',all(close(inner(columns[x],columns[y]),int(x==y)) for x in range(N) for y in range(N)))
        v=[complex(j+1,(-1)**j) for j in range(N)]
        v=[a/math.sqrt(norm2(v)) for a in v]
        projection=project(s,v); perpendicular=[a-b for a,b in zip(v,projection)]
        check(f'N={N}: componente ortogonale della proiezione',close(inner(s,perpendicular),0))
        check(f'N={N}: riflessione conserva norma complessa',close(norm2(diffuse(v)),1))
        check(f'N={N}: proiezione è idempotente',close(project(s,projection),projection))
        check(f'N={N}: somma delle ampiezze conservata da D',close(sum(diffuse(v)),sum(v)))
    check('D4 esplicito: diagonale meno un mezzo',close(diffuse([1,0,0,0]),[-.5,.5,.5,.5]))
    check('Media firmata del primo esempio',sum([.5,.5,.5,-.5])/4==.25)
    check('Riflessione del primo esempio',close(diffuse([.5,.5,.5,-.5]),[0,0,0,1]))
    direction=[Fraction(3,5),Fraction(4,5)]
    v=[1,0]; parallel=project(direction,v)
    perpendicular=[a-b for a,b in zip(v,parallel)]
    check('Proiezione obliqua: nove e dodici venticinquesimi',close(parallel,[Fraction(9,25),Fraction(12,25)]))
    check('Componente perpendicolare della proiezione obliqua',close(perpendicular,[Fraction(16,25),Fraction(-12,25)]) and close(inner(direction,perpendicular),0))
    check('Riflessione obliqua: meno sette e ventiquattro venticinquesimi',close(reflect(direction,v),[Fraction(-7,25),Fraction(24,25)]))

    # Ricorrenze esatte, simulazione a otto/sedici ampiezze e geometria.
    configurations=[(4,(3,),3),(4,(1,),1),(8,(5,),8),(8,(3,5),5),(16,(1,5,10),3),(16,(10,),4),(16,(3,12),2)]
    for N,marked,steps in configurations:
        M=len(marked); rows=rational_steps(N,M,steps); v=uniform(N)
        for row in rows:
            k=row['k']; theta=math.asin(math.sqrt(M/N))
            expected=[float(row['A'] if x in marked else row['B'])/math.sqrt(N) for x in range(N)]
            check(f'N={N}, M={M}, k={k}: norma razionale esatta',row['norm']==1)
            check(f'N={N}, M={M}, k={k}: vettore e ricorrenza',close(v,expected))
            check(f'N={N}, M={M}, k={k}: probabilità e geometria',close(success(v,marked),float(row['P'])) and close(float(row['P']),math.sin((2*k+1)*theta)**2))
            v=diffuse(phase_oracle(v,marked))
        examples[f'N{N}_M{M}_targets'+','.join(map(str,marked))]=[{key:str(value) if isinstance(value,Fraction) else value for key,value in row.items()} for row in rows]
    r8=rational_steps(8,1,3)
    check('N8: probabilità pubblicate', [r['P'] for r in r8]==list(map(Fraction,['1/8','25/32','121/128','169/512'])))
    check('N8: coefficiente della soluzione', [r['A'] for r in r8]==list(map(Fraction,['1','5/2','11/4','13/8'])))
    check('N8: coefficiente dei non marcati', [r['B'] for r in r8]==list(map(Fraction,['1','1/2','-1/4','-7/8'])))
    check('N8: medie delle prime tre marcature', [r['mean'] for r in r8[:3]]==list(map(Fraction,['3/4','1/8','-9/16'])))
    check('N8: diffusione dopo il collasso in uno stato di base',close(diffuse(basis(8,5)),[Fraction(-3,4) if x==5 else Fraction(1,4) for x in range(8)]))
    check('N8: misura intermedia elimina l’amplificazione della prima iterazione',sum(success(diffuse(basis(8,x)),(5,)) for x in range(8))/8==Fraction(1,8))
    check('N4: tre iterazioni', [r['P'] for r in rational_steps(4,1,3)]==[Fraction(1,4),1,Fraction(1,4),Fraction(1,4)])
    check('N16 M3: ampiezze nove sedicesimi e un sedicesimo',rational_steps(16,3,1)[1]['A']==Fraction(9,4) and rational_steps(16,3,1)[1]['B']==Fraction(1,4))
    check('N16 M3: successo 243/256',rational_steps(16,3,1)[1]['P']==Fraction(243,256))
    check('N16 M1: probabilità cinque righe',[r['P'] for r in rational_steps(16,1,4)]==list(map(Fraction,['1/16','121/256','3721/4096','63001/65536','609961/1048576'])))
    check('N16 M1: ampiezze alla terza iterazione',rational_steps(16,1,3)[3]['A']/4==Fraction(251,256) and rational_steps(16,1,3)[3]['B']/4==Fraction(-13,256))
    r16m2=rational_steps(16,2,2)[2]
    check('N16 M2: ampiezze e probabilità individuali',r16m2['A']/4==Fraction(11,16) and r16m2['B']/4==Fraction(-1,16) and r16m2['P']/2==Fraction(121,256))

    plane_cases=0; max_plane_error=0.
    for N in (2,4,8,16,32,64):
        for M in range(1,N):
            theta=math.asin(math.sqrt(M/N)); marked=range(M)
            good=[1/math.sqrt(M) if x<M else 0 for x in range(N)]
            bad=[0 if x<M else 1/math.sqrt(N-M) for x in range(N)]
            assert close(inner(good,bad),0) and close(norm2(good),1) and close(norm2(bad),1)
            assert close(uniform(N),[math.sin(theta)*g+math.cos(theta)*b for g,b in zip(good,bad)])
            for coordinate,v in enumerate((bad,good)):
                actual=diffuse(phase_oracle(v,marked))
                c,s=math.cos(2*theta),math.sin(2*theta)
                expected=[c*b+s*g if coordinate==0 else -s*b+c*g for b,g in zip(bad,good)]
                max_plane_error=max(max_plane_error,max(abs(a-e) for a,e in zip(actual,expected)))
                assert close(actual,expected)
            k,p=first_peak(N,M)
            assert p+TOL>=1-M/N
            plane_cases+=1
    check('Piano invariante e rotazione per tutti i M, N fino a64',plane_cases==120)
    check('Limite di insuccesso M/N presso il primo picco',True)
    metrics.update(plane_cases=plane_cases,max_plane_amplitude_error=max_plane_error)
    for N,M,k in [(4,1,1),(8,1,2),(8,2,1),(16,1,3),(16,3,1),(1024,1,25),(1<<20,1,804),(1<<40,1,823549),(8,6,0)]:
        actual,p=first_peak(N,M)
        check(f'N={N}, M={M}: arresto intero {k}',actual==k)
        metrics[f'first_peak_N{N}_M{M}']=dict(k=actual,probability=p)
    check('Angolo N8 in gradi',close(math.degrees(math.asin(1/math.sqrt(8))),20.704811054635428))
    check('N8 M4: probabilità costante un mezzo',all(close(math.sin((2*k+1)*math.pi/4)**2,.5) for k in range(20)))
    check('In caso di parità si sceglie zero iterazioni',first_peak(8,4)[0]==0)
    for N in (4,8):
        check(f'N={N}, M0: uniforme invariato',close(diffuse(phase_oracle(uniform(N),())),uniform(N)))
        check(f'N={N}, MN: sola fase globale',close(diffuse(phase_oracle(uniform(N),range(N))),[-a for a in uniform(N)]))

    # Realizzazioni mediante porte, controllate su tutti gli ingressi.
    for n in range(1,5):
        N=1<<n
        check(f'{n} qubit: HXMCZXH = -D su ogni ingresso',all(close(diffuser_circuit(basis(N,x)),[-a for a in diffuse(basis(N,x))]) for x in range(N)))
        check(f'{n} qubit: tutte le marcature X-MCZ-X',all(close(target_circuit(basis(N,x),target),phase_oracle(basis(N,x),(target,))) for target in range(N) for x in range(N)))
        ideal=actual=uniform(N); marked=(min(5,N-1),)
        for k in range(5):
            check(f'{n} qubit, {k} iterazioni: fase globale accumulata',close(actual,[(-1)**k*a for a in ideal]))
            ideal=diffuse(phase_oracle(ideal,marked)); actual=diffuser_circuit(phase_oracle(actual,marked))
    v=tensor(plus,uniform(4))
    controlled_D=v[:4]+diffuse(v[4:])
    controlled_minus_D=v[:4]+[-a for a in diffuse(v[4:])]
    check('Controllare D o -D può produrre stati ortogonali',close(inner(controlled_D,controlled_minus_D),0))
    check('Z sul controllo corregge controlled(-D)',close(multi_z(controlled_minus_D,(2,)),controlled_D))
    check('Hadamard sul controllo rende visibile il segno',close(sum(abs(a)**2 for a in hadamard(controlled_D,2)[:4]),1) and close(sum(abs(a)**2 for a in hadamard(controlled_minus_D,2)[4:]),1))
    for N,marked in [(4,(3,)),(8,(5,)),(8,(3,5))]:
        check(f'XOR N{N} M{len(marked)}: involuzione sulla base',all(close(xor_oracle(xor_oracle(basis(2*N,i),marked),marked),basis(2*N,i)) for i in range(2*N)))
        check(f'Kickback N{N} M{len(marked)} su ogni ingresso',all(close(xor_oracle(tensor(basis(N,x),minus),marked),[(-1)**int(x in marked)*a for a in tensor(basis(N,x),minus)]) for x in range(N)))
        check(f'Kickback N{N} M{len(marked)} su sovrapposizione',close(xor_oracle(tensor(uniform(N),minus),marked),tensor(phase_oracle(uniform(N),marked),minus)))
        check(f'Ancilla più senza marcatura, N{N} M{len(marked)}',close(xor_oracle(tensor(uniform(N),plus),marked),tensor(uniform(N),plus)))
        zero_ancilla=xor_oracle(tensor(uniform(N),[1,0]),marked)
        check(f'Ancilla zero conserva probabilità M/N, N{N} M{len(marked)}',close(sum(abs(zero_ancilla[i])**2 for i in range(1,2*N,2)),len(marked)/N))

    # Compute-Z-uncompute: il simulatore agisce su tutti e cinque i qubit.
    marked=(3,5)
    check('Il calcolo inverso ripristina tutti i32stati',all(close(uncompute_predicate(compute_predicate(basis(32,x))),basis(32,x)) for x in range(32)))
    check('Oracolo del predicato involutivo su tutti i32stati',all(close(full_predicate(full_predicate(basis(32,x))),basis(32,x)) for x in range(32)))
    for x in range(8):
        g=((x>>2)&1)^((x>>1)&1)
        check(f'Predicato {x:03b}: compute e ancille',close(compute_predicate(basis(32,x*4)),basis(32,x*4+2*g+predicate(x))))
        check(f'Predicato {x:03b}: fase e ripristino00',close(full_predicate(basis(32,x*4)),[(-1)**predicate(x)*a for a in basis(32,x*4)]))
    initial=tensor(uniform(8),basis(4,0))
    clean=full_predicate(initial)
    check('Oracolo con ancille pulite sulla sovrapposizione',close(clean,tensor(phase_oracle(uniform(8),marked),basis(4,0))))
    clean_final=diffuse_data_with_ancillas(clean)
    expected=tensor([1/math.sqrt(2) if x in marked else 0 for x in range(8)],basis(4,0))
    check('Una iterazione del predicato: successo certo',close(clean_final,expected))
    dirty=multi_z(compute_predicate(initial),(0,))
    dirty_final=diffuse_data_with_ancillas(dirty)
    dirty_p=sum(abs(dirty_final[4*x+a])**2 for x in marked for a in range(4))
    check('Senza uncompute il successo scende a tre ottavi',close(dirty_p,Fraction(3,8)))
    for x in marked:
        check(f'Ausiliari residui per {x:03b}: settori00,01,10,11',close(dirty_final[4*x:4*x+4],[a/math.sqrt(8) for a in (1,0,.5,.5)]))
    metrics['predicate_dirty_success']=dirty_p
    pair=tensor([1/math.sqrt(2) if x in (0,5) else 0 for x in range(8)],basis(4,0))
    pair_dirty=multi_z(compute_predicate(pair),(0,))
    pair_clean=full_predicate(pair)
    coherence_dirty=sum(pair_dirty[a]*complex(pair_dirty[20+a]).conjugate() for a in range(4))
    coherence_clean=sum(pair_clean[a]*complex(pair_clean[20+a]).conjugate() for a in range(4))
    check('Ausiliario residuo annulla coerenza fra000e101',close(coherence_dirty,0) and close(coherence_clean,-.5))
    bell=controlled_x(tensor(plus,[1,0]),(1,),0)
    bell_dirty=hadamard(bell,1)
    bell_clean=hadamard(controlled_x(bell,(1,),0),1)
    check('CNOT e H con ausiliario residuo: probabilità un mezzo',close(sum(abs(a)**2 for a in bell_dirty[:2]),.5))
    check('CNOT inversa e H: ritorno certo a00',close(bell_clean,[1,0,0,0]))
    reset_branches=[hadamard(basis(4,x),1) for x in (0,2)]
    reset_p0=sum(.5*sum(abs(a)**2 for a in v[:2]) for v in reset_branches)
    check('Reset dell’ausiliario non sostituisce uncompute',close(reset_p0,.5))

    # Ricerca classica, riavvii e probabilità della durata casuale.
    classical_cases=0
    for N in range(1,9):
        for M in range(N+1):
            marked=set(range(M))
            for q in range(N+1):
                choices=list(combinations(range(N),q))
                brute=Fraction(sum(bool(marked.intersection(c)) for c in choices),len(choices))
                assert brute==classical_without_replacement(N,M,q)
                classical_cases+=1
    check('Campionamento senza reinserimento: conteggio esaustivo fino aN8',True)
    metrics['classical_subset_cases']=classical_cases
    check('Unica soluzione e qtestdistinti',all(classical_without_replacement(8,1,q)==Fraction(q,8) for q in range(9)))
    check('Con reinserimento, quattro tentativi suN8',1-Fraction(7,8)**4==Fraction(1695,4096))
    check('Con reinserimento, quattro tentativi suN16',1-Fraction(15,16)**4==Fraction(14911,65536))
    check('Due controlli distinti, N8 M2',classical_without_replacement(8,2,2)==Fraction(13,28))
    check('Due controlli indipendenti, N8 M2',1-Fraction(3,4)**2==Fraction(7,16))
    check('Due soluzioni suN8: quattro testdistinti',classical_without_replacement(8,2,4)==Fraction(11,14))
    for N in (4,8,16):
        for M in range(1,N+1):
            expected=sum(1-classical_without_replacement(N,M,q) for q in range(N))
            assert expected==Fraction(N+1,M+1)
    check('Costo medio senza reinserimento (N+1)/(M+1)',True)
    check('N8: due tentativi indipendenti',1-Fraction(7,128)**2==Fraction(16335,16384))
    check('N8: costo medio con due query e verifica',Fraction(3)/Fraction(121,128)==Fraction(384,121))
    average_cases=0; max_average_error=0.
    for N in (4,8,16,32):
        for M in range(1,N):
            theta=math.asin(math.sqrt(M/N))
            for J in range(1,20):
                direct=sum(math.sin((2*j+1)*theta)**2 for j in range(J))/J
                formula=.5-math.sin(4*J*theta)/(4*J*math.sin(2*theta))
                max_average_error=max(max_average_error,abs(direct-formula))
                assert close(direct,formula)
                if J>=1/math.sin(2*theta): assert formula>=.25-TOL
                average_cases+=1
    check('BBHT: media su conteggi interi e limite un quarto',True)
    metrics.update(random_count_cases=average_cases,max_average_probability_error=max_average_error)
    check('N8: media dei conteggi da0a3',sum(r['P'] for r in rational_steps(8,1,3))/4==Fraction(1117,2048))
    check('N8: media dei conteggi zero e uno',sum(r['P'] for r in rational_steps(8,1,1))/2==Fraction(29,64))
    check('N8: costo dei riavvii con quattro durate',Fraction(5,2)/Fraction(1117,2048)==Fraction(5120,1117))
    check('Diciassette tentativi con successo almeno un quarto',Fraction(3,4)**17<Fraction(1,100))
    check('Finestra reale6/5: gli interi ammissibili sono0e1',[j for j in range(3) if j<Fraction(6,5)]==[0,1])
    check('Fattore crescita BBHT e convergenza dei costi',1<Fraction(6,5)<Fraction(4,3) and Fraction(3,4)*Fraction(6,5)==Fraction(9,10)<1)
    windows=[min(Fraction(6,5)**i,math.sqrt(8)) for i in range(7)]
    check('BBHT: sette finestre crescenti per N8',close(windows,[1,1.2,1.44,1.728,2.0736,2.48832,math.sqrt(8)]) and [math.ceil(m) for m in windows]==[1,2,2,2,3,3,3])
    check('BBHT: soglia garantita entro il limite sqrtN',all(1/math.sin(2*math.asin(math.sqrt(M/N)))<=math.sqrt(N)+TOL for N in (4,8,16,32,64) for M in range(1,3*N//4+1)))

    # Amplificazione rispetto a una preparazione non uniforme.
    preparations=[([math.sqrt(5)/4]*3+[.25],(3,),Fraction(1,16)),
                  ([.5,.5,math.sqrt(.5),0],(0,),Fraction(1,4)),
                  ([math.sqrt(Fraction(2,5))]*2+[1/math.sqrt(20),math.sqrt(3)/math.sqrt(20)],(2,3),Fraction(1,5)),
                  ([1j/2,.5,1/math.sqrt(2),0],(0,),Fraction(1,4))]
    for index,(initial,marked,p) in enumerate(preparations):
        theta=math.asin(math.sqrt(p)); v=initial[:]
        for k in range(6):
            check(f'Amplificazione generale {index}, k{k}: probabilità e norma',close(norm2(v),1) and close(success(v,marked),math.sin((2*k+1)*theta)**2))
            if success(v,marked)>TOL:
                check(f'Amplificazione generale {index}, k{k}: rapporti condizionati',all(close(abs(v[x])**2/success(v,marked),abs(initial[x])**2/float(p)) for x in marked))
            v=reflect(initial,phase_oracle(v,marked))
    real_initial=preparations[0][0]
    difference=[e-s for e,s in zip(basis(4,0),real_initial)]
    direction=[a/math.sqrt(norm2(difference)) for a in difference]
    def A(v):
        coeff=inner(direction,v)
        return [a-2*coeff*d for a,d in zip(v,direction)]
    check('Preparazione A: riflessione Householder esplicita',close(A(basis(4,0)),real_initial))
    check('A inversa uguale adA nell’esempio scelto',all(close(A(A(basis(4,x))),basis(4,x)) for x in range(4)))
    check('A(2|0><0|-I)A† riflette rispetto allo stato preparato',all(close(A(reflect(basis(4,0),A(basis(4,x)))),reflect(real_initial,basis(4,x))) for x in range(4)))
    nonuniform=preparations[2][0]
    after=reflect(nonuniform,phase_oracle(nonuniform,(2,3)))
    check('Nonuniforme: quattro probabilità dopo un passo',close([abs(a)**2 for a in after],[Fraction(2,125),Fraction(2,125),Fraction(121,500),Fraction(363,500)]))
    check('Nonuniforme: probabilità totale121/125',close(success(after,(2,3)),Fraction(121,125)))
    one_qubit=[math.sqrt(3)/2,.5]
    check('Amplificazione su un qubit con p1/4',close(reflect(one_qubit,phase_oracle(one_qubit,(1,))),[0,1]))
    check('Probabilità1/100: sette iterazioni',close(math.sin(15*math.asin(.1))**2,.9953444003575991))
    check('Conteggio logico diffusore trequbit',2*3+2*3+1==13)
    check('Conteggio logico predicato con ripristino',4+2+1==7)
    check('Costo del verificatore nell’esercizio:241porte',2*120+1==241)
    check('Costo del circuito nell’esercizio:853porte',10+3*(241+40)==853)
    check('Frazione di porte delle tre marcature',Fraction(3*241,3*(241+40))==Fraction(241,281))
    check('Ricerca su venti bit: candidati e query classiche50%',(1<<20)==1048576 and (1<<19)==524288)

    return dict(checks_passed=len(checks),checks=checks,tolerance=TOL,metrics=metrics,examples=examples,
                limits='Verifiche di esempi finiti e identità numeriche; non una prova dei teoremi asintotici BBHT o di ottimalità.')


def audit_figure_specs(path):
    """Controllo separato dei parametri reali: non usa funzioni di figures.py.

    L'identità di ogni esempio numerico è esplicita. Una nuova figura con
    dati a barre o una nuova geometria richiede un confronto aggiuntivo,
    anziché essere dichiarata corretta dalla sola normalizzazione.
    Questo audit dei dati non sostituisce l'ispezione della figura resa.
    """
    slides=json.loads(Path(path).read_text(encoding='utf-8'))
    checks=[]; inspected=[]; curves={}
    def check(label,condition):
        if not condition:
            raise AssertionError('Figura: '+label)
        checks.append(label)

    def trajectory(N,marked,count):
        values=[uniform(N)]
        for _ in range(count):
            values.append(diffuse(phase_oracle(values[-1],marked)))
        return values

    n4=trajectory(4,(3,),3); n8=trajectory(8,(5,),3)
    n8m2=trajectory(8,(3,5),1)
    nonuniform=[math.sqrt(Fraction(2,5))]*2+[1/math.sqrt(20),math.sqrt(Fraction(3,20))]
    nonuniform_after=reflect(nonuniform,phase_oracle(nonuniform,(2,3)))
    square=lambda v:[abs(a)**2 for a in v]
    expected_bars={
        'c02_probabilita_diverse':square([Fraction(3,5),Fraction(4,5)]),
        'c02_segni':[1/math.sqrt(2),-1/math.sqrt(2)],
        'c02_uniforme_otto':n8[0],
        'c03_oracolo_fase':phase_oracle(n4[0],(3,)),
        'c04_marcatura':phase_oracle(n4[0],(3,)),
        'c04_media_oracolo':phase_oracle(n4[0],(3,)),
        'c04_riflessione_media':phase_oracle(n4[0],(3,)),
        'c04_misura_finale':square(n4[1]),
        'c04_seconda_iterazione':n4[2],
        'c05_prima_marcatura':phase_oracle(n8[0],(5,)),
        'c05_probabilita_uno':square(n8[1]),
        'c05_seconda_marcatura':phase_oracle(n8[1],(5,)),
        'c05_probabilita_due':n8[2],
        'c05_terza_marcatura':phase_oracle(n8[2],(5,)),
        'c05_probabilita_tre':square(n8[3]),
        'c09_due_misura':square(n8m2[1]),
        'c11_due_soluzioni_unpasso':square(nonuniform_after),
    }
    t8=math.asin(1/math.sqrt(8)); t4=math.pi/6
    expected_planes={
        'c07_cerchio':(t4,[t4]),
        'c07_riflessione_oracolo':(t8,[t8,-t8]),
        'c07_riflessione_diffusore':(t8,[-t8,t8,3*t8]),
        'c07_quattro_geometria':(t4,[t4,3*t4,5*t4]),
    }
    known_search={
        'c01_predicato':(3,[5]),'c04_candidati':(2,[3]),
        'c05_otto_candidati':(3,[5]),'c07_due_insiemi':(3,[5]),
        'c09_due_soluzioni':(3,[3,5]),
    }
    for slide in slides:
        spec=slide.get('figure')
        if not spec:
            continue
        ident=slide['id']; kind=spec['kind']; inspected.append(ident)
        if kind in ('amplitudes','probabilities','mean_reflection'):
            check(ident+': esempio indipendente disponibile',ident in expected_bars)
            values=spec['values']
            check(ident+': tutti i dati numerici',close(values,expected_bars[ident]))
            check(ident+': normalizzazione',close(sum(values) if kind=='probabilities' else norm2(values),1))
            if spec.get('mean') is not None:
                check(ident+': linea della media',close(spec['mean'],sum(values)/len(values)))
            if kind=='mean_reflection':
                check(ident+': uscite della riflessione',close(diffuse(values),n4[1]))
        elif kind=='probability_curve':
            N,M,kmax=spec['N'],spec['M'],spec['kmax']
            v=uniform(N); marked=range(M); probabilities=[]
            for k in range(kmax+1):
                p=success(v,marked); probabilities.append(p)
                formula=math.sin((2*k+1)*math.asin(math.sqrt(M/N)))**2
                check(f'{ident}: curva al conteggio {k}',close(p,formula))
                v=diffuse(phase_oracle(v,marked))
            check(ident+': conteggi evidenziati esistenti',all(0<=k<=kmax for k in spec.get('highlight',[])))
            curves[ident]=probabilities
        elif kind=='plane':
            check(ident+': geometria indipendente disponibile',ident in expected_planes)
            theta,angles=expected_planes[ident]
            check(ident+': angolo iniziale e vettori',close(theta,spec['theta']) and close(angles,spec['angles']))
            check(ident+': etichette dei vettori',len(angles)==len(spec['labels']))
            if ident=='c07_riflessione_diffusore':
                bad=[1/math.sqrt(7) if x!=5 else 0 for x in range(8)]
                good=basis(8,5)
                v=diffuse(phase_oracle(n8[0],(5,)))
                check(ident+': coordinate del vettore finale',close([inner(bad,v),inner(good,v)],[math.cos(angles[-1]),math.sin(angles[-1])]))
        elif kind=='projection':
            check(ident+': componenti tre quinti e quattro quinti',ident=='c06_proiezione_asse' and close([math.cos(spec['angle']),math.sin(spec['angle'])],[.6,.8]))
        elif kind=='reflection':
            axis=spec['axis_angle']; incoming=spec['input_angle']
            u=[math.cos(axis),math.sin(axis)]; v=[math.cos(incoming),math.sin(incoming)]
            outgoing=reflect(u,v)
            check(ident+': riflessione vettoriale e angolare',close(outgoing,[math.cos(2*axis-incoming),math.sin(2*axis-incoming)]))
            check(ident+': esempio numerico obliquo',ident=='c06_riflessione_numerica' and close(outgoing,[-.28,.96]))
        elif kind=='search':
            check(ident+': insieme dei candidati e soluzioni',(spec['n'],spec['marked'])==known_search.get(ident))
        elif kind=='binary':
            check(ident+': codifica di101',spec['n']==3 and spec['value']==5)
        elif kind=='oracle':
            N=1<<spec['n']; target=spec['marked']
            if spec.get('mode')=='mark':
                check(ident+': marcatura su tutti gli ingressi',all(close(target_circuit(basis(N,x),target),phase_oracle(basis(N,x),(target,))) for x in range(N)))
            else:
                check(ident+': oracolo XOR conserva il candidato',spec.get('mode')=='bit' and all(close(xor_oracle(basis(2*N,2*x),(target,)),basis(2*N,2*x+int(x==target))) for x in range(N)))
        elif kind=='diffuser':
            N=1<<spec['n']
            check(ident+': rete HXMCZXH ha segno meno',all(close(diffuser_circuit(basis(N,x)),[-a for a in diffuse(basis(N,x))]) for x in range(N)))
        elif kind=='predicate':
            check(ident+': fase del predicato',spec['stage'] in ('compute','phase','uncompute','all'))
            check(ident+': il predicato marca011e101',[x for x in range(8) if predicate(x)]==[3,5])
        elif kind=='pipeline':
            check(ident+': due iterazioni su trequbit',spec['n']==3 and spec['k']==2 and close(success(n8[2],(5,)),Fraction(121,128)))
        elif kind=='amplification':
            check(ident+': riflessione della preparazione',ident=='c11_riflessione_preparata' and close(reflect(nonuniform,nonuniform),nonuniform))
        elif kind=='cost':
            for n in spec['ns']:
                check(f'{ident}: scala logaritmica con{n}bit',close(math.log2((1<<n)/2),n-1) and close(math.log2(math.pi*math.sqrt(1<<n)/4),n/2+math.log2(math.pi/4)))
        else:
            raise AssertionError('Tipo di figura non ancora verificato: '+kind)
    return dict(figures_checked=len(inspected),figure_ids=inspected,checks_passed=len(checks),checks=checks,
                curve_probabilities=curves,
                limits='Controllo dei dati e dei parametri, non delle collisioni grafiche o della leggibilità del PDF.')


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--json',type=Path,help='Percorso del rapporto JSON opzionale.')
    parser.add_argument('--figures-manifest',type=Path,help='Audit opzionale delle specifiche JSON delle figure effettive.')
    args=parser.parse_args()
    report=run_checks()
    if args.figures_manifest:
        report['figure_audit']=audit_figure_specs(args.figures_manifest)
    output=json.dumps(report,ensure_ascii=False,indent=2)
    if args.json:
        args.json.write_text(output+'\n',encoding='utf-8')
    print(output)


if __name__=='__main__':
    main()
