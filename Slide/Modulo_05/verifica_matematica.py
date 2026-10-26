"""Verifiche matematiche indipendenti per il manuale illustrato di Shor.

Esecuzione: python3 verifica_matematica.py
Rapporto su file: python3 verifica_matematica.py --json rapporto.json

Richiede soltanto la libreria standard. Le verifiche non importano i risultati
numerici della presentazione: costruiscono separatamente aritmetica, circuiti
e trasformata discreta. Se figures.py è presente accanto a questo script,
oppure nella sottocartella verifiche, confrontano anche le probabilità usate
per disegnare le figure.

Gli esempi piccoli permettono una verifica esaustiva. L'enumerazione delle
potenze e la fattorizzazione per tentativi usate nei test non costituiscono
un'implementazione efficiente di Shor per ingressi grandi.
"""
from __future__ import annotations

import argparse
import cmath
from fractions import Fraction
import importlib.util
import json
import math
from pathlib import Path


TOL = 2e-11


def close(left, right, tolerance=TOL):
    return len(left) == len(right) and all(abs(a-b) < tolerance for a,b in zip(left,right))


def euclid(a, b):
    """Restituisce MCD e traccia (dividendo, divisore, quoziente, resto)."""
    a,b=abs(a),abs(b)
    trace=[]
    while b:
        q,r=divmod(a,b)
        trace.append((a,b,q,r))
        a,b=b,r
    return a,trace


def extended_euclid(a,b):
    """Per a,b non negativi, restituisce g,u,v con ua+vb=g."""
    old_r,r=a,b;old_u,u=1,0;old_v,v=0,1
    while r:
        q=old_r//r
        old_r,r=r,old_r-q*r
        old_u,u=u,old_u-q*u
        old_v,v=v,old_v-q*v
    return old_r,old_u,old_v


def order(a,n):
    if n<=1 or math.gcd(a,n)!=1:
        raise ValueError('L’ordine richiede modulo >1 e base coprima.')
    value=1
    for exponent in range(1,n+1):
        value=value*a%n
        if value==1:
            return exponent
    raise AssertionError('Il ritorno a 1 non è stato trovato.')


def totient(n):
    return sum(math.gcd(a,n)==1 for a in range(n))


def continued_fraction(p,q):
    result=[]
    while q:
        a=p//q;result.append(a);p,q=q,p-a*q
    return result


def convergents(coefficients):
    old_p,p=0,1;old_q,q=1,0;result=[]
    for a in coefficients:
        old_p,p=p,a*p+old_p;old_q,q=q,a*q+old_q
        result.append(Fraction(p,q))
    return result


def hadamard(state,bit):
    """Gli indici dei bit coincidono con i loro pesi: il bit 0 pesa 1."""
    result=list(state)
    for i in range(len(state)):
        if not i&(1<<bit):
            j=i|(1<<bit)
            result[i]=(state[i]+state[j])/math.sqrt(2)
            result[j]=(state[i]-state[j])/math.sqrt(2)
    return result


def controlled_phase(state,first,second,angle):
    factor=cmath.exp(1j*angle)
    return [a*factor if ((i>>first)&1 and (i>>second)&1) else a
            for i,a in enumerate(state)]


def cnot(state,control,target):
    result=[0j]*len(state)
    for i,a in enumerate(state):
        j=i^(1<<target) if (i>>control)&1 else i
        result[j]=a
    return result


def qft_circuit(n,x):
    """QFT positiva: H, fasi controllate e inversione finale dei fili.

    Il bit più significativo è il filo alto. Le porte agiscono su vettori
    completi, senza usare la formula analitica della trasformata.
    """
    state=[0j]*(1<<n);state[x]=1
    for target in range(n-1,-1,-1):
        state=hadamard(state,target)
        for control in range(target-1,-1,-1):
            angle=2*math.pi/(1<<(target-control+1))
            state=controlled_phase(state,control,target,angle)
    result=[0j]*(1<<n)
    for i,a in enumerate(state):
        reversed_bits=int(f'{i:0{n}b}'[::-1],2)
        result[reversed_bits]=a
    return result


def discrete_fourier(state):
    """Somma diretta della DFT positiva normalizzata, indipendente dal circuito."""
    q=len(state)
    return [sum(a*cmath.exp(2j*math.pi*x*y/q) for x,a in enumerate(state))/math.sqrt(q)
            for y in range(q)]


def conditional_distribution(q,r,start):
    xs=list(range(start,q,r))
    amplitudes=[sum(cmath.exp(2j*math.pi*x*y/q) for x in xs)/math.sqrt(q*len(xs))
                for y in range(q)]
    return [abs(a)**2 for a in amplitudes]


def marginal_direct(q,r,y):
    """Somma diretta delle ampiezze per ogni valore del secondo registro."""
    return sum(abs(sum(cmath.exp(2j*math.pi*x*y/q)
                       for x in range(start,q,r)))**2
               for start in range(r))/(q*q)


def marginal_geometric(q,r):
    """Formula trigonometrica, controllata contro somme complesse dirette."""
    lengths=[len(range(start,q,r)) for start in range(r)]
    result=[]
    for y in range(q):
        theta=math.pi*r*y/q
        if (r*y)%q==0:
            total=sum(length*length for length in lengths)
        else:
            total=sum((math.sin(length*theta)/math.sin(theta))**2 for length in lengths)
        result.append(total/(q*q))
    return result


def run_checks():
    checks=[];metrics={}
    def check(name,condition):
        if not condition:
            raise AssertionError(name)
        checks.append(name)

    # Definizioni, algoritmi elementari e ipotesi delle operazioni modulari.
    check('Divisori comuni di 12 e 18',
          [d for d in range(1,19) if 12%d==0 and 18%d==0]==[1,2,3,6])
    check('Numeri composti coprimi: 8 e 15',math.gcd(8,15)==1)
    check('Controesempio: 6 e 15',math.gcd(6,15)==3)
    check('Fattorizzazione di 36',36==2**2*3**2)
    for a,b in [(12,18),(40,3),(84,30),(252,105),(48,18),(21,8),(15,14),(0,17)]:
        g,trace=euclid(a,b)
        check(f'Euclide: {a},{b}',g==math.gcd(a,b) and all(
            x==q*y+r and 0<=r<y and math.gcd(x,y)==math.gcd(y,r)
            for x,y,q,r in trace))
    for a,b in [(3,40),(7,40),(8,15),(7,26),(17,43),(12,18)]:
        g,u,v=extended_euclid(a,b)
        check(f'Bézout: {a},{b}',u*a+v*b==g==math.gcd(a,b))
    check('Inversi introduttivi',8*2%15==1 and 3*27%40==1 and (-13)%40==27)
    check('Risalita di Euclide per 40 e 7',3*40-17*7==1 and (-17)%40==23 and 7*23==4*40+1)
    check('Riduzioni intermedie modulo 15',8**2%15==4 and (4*8)%15==8**3%15==2)
    check('Ripristino del resto 7',8*7%15==11 and 2*11%15==7)
    check('Moltiplicazione per 5 modulo 6: permutazione',sorted(5*x%6 for x in range(6))==list(range(6)))
    check('Moltiplicazione per 2 modulo 6: collisioni',[2*x%6 for x in range(6)]==[0,2,4,0,2,4])
    modular_cases=0
    for n in range(2,40):
        for a in range(1,n):
            values=[a*x%n for x in range(n)]
            invertible=math.gcd(a,n)==1
            if (len(set(values))==n)!=invertible:
                raise AssertionError((a,n,'permutazione'))
            if invertible and (a*pow(a,-1,n))%n!=1:
                raise AssertionError((a,n,'inverso'))
            modular_cases+=1
    check('Coprimalità, inverso e permutazione: verifica esaustiva fino a modulo 39',True)
    metrics['modular_cases']=modular_cases
    check('Resti e congruenze',17%5==7%5==2 and 14%12==2 and (-13)%40==27)
    check('MCD e minimo comune multiplo',math.gcd(3,2)==1 and math.lcm(3,2)==6 and math.lcm(6,4)==12)

    # Ordine e funzione di Eulero, controllati separatamente.
    check('Potenze di 2 modulo 21',[pow(2,x,21) for x in range(7)]==[1,2,4,8,16,11,1])
    check('Ordini 4 e 6',order(2,15)==4 and order(2,21)==6)
    check('Dodici unità modulo 21',[a for a in range(21) if math.gcd(a,21)==1]==[1,2,4,5,8,10,11,13,16,17,19,20])
    check('Conteggio di Eulero',totient(21)==12 and totient(55)==40)
    check('Teorema di Eulero: esempio numerico',2**12==195*21+1)
    for n in range(2,50):
        phi=totient(n)
        for a in range(1,n):
            if math.gcd(a,n)==1:
                r=order(a,n)
                if not (phi%r==0 and pow(a,phi,n)==1 and r<n):
                    raise AssertionError((a,n,'Eulero/ordine'))
    check('Eulero e divisibilità dell’ordine fino a modulo 49',True)
    check('Un ritorno non certifica il primo ritorno',pow(2,12,21)==pow(2,6,21)==1 and order(2,21)==6)
    check('Quadrati successivi modulo 21',[pow(2,1<<j,21) for j in range(5)]==[2,4,16,4,16])
    check('Potenze con esponente 13 e 5',pow(2,13,21)==2 and pow(2,5,21)==11)

    # RSA con esempi coprimi e non coprimi.
    check('RSA: coppia di esponenti',math.gcd(3,40)==1 and 3*27==2*40+1)
    check('RSA: messaggio 7 e cifrato 13',pow(7,3,55)==13 and pow(13,27,55)==7)
    check('RSA: tutti i messaggi da 0 a 54',all(pow(pow(m,3,55),27,55)==m for m in range(55)))
    check('RSA: messaggio non coprimo 5',pow(5,3,55)==15 and pow(15,27,55)==5)
    check('RSA: quadrati modulari del cifrato 13',[pow(13,1<<j,55) for j in range(5)]==[13,4,16,36,31])
    check('RSA: quadrati modulari del cifrato 15',[pow(15,1<<j,55) for j in range(5)]==[15,5,25,20,15])
    check('RSA: decifratura attraverso l’ordine del cifrato',order(13,55)==20 and 3*7%20==1 and pow(13,7,55)==7)
    check('RSA: congruenza e uguaglianza rimangono distinte',13**7!=7**21 and pow(13,7,55)==pow(7,21,55)==7)
    for m in range(1,55):
        if math.gcd(m,55)==1:
            c=pow(m,3,55);r=order(c,55);d=pow(3,-1,r)
            if not (order(m,55)==r and pow(c,d,55)==m):
                raise AssertionError((m,'RSA via ordine'))
    check('RSA: decifratura attraverso l’ordine per tutti gli invertibili',True)

    # Riduzione classica alla fattorizzazione e casi di ripetizione.
    check('Fattori di 15 dall’ordine 4',math.gcd(2**2-1,15)==3 and math.gcd(2**2+1,15)==5)
    check('Fattori di 21 dall’ordine 6',math.gcd(2**3-1,21)==7 and math.gcd(2**3+1,21)==3)
    check('Differenza di quadrati',8**2-1==63==7*9 and 63%21==0)
    check('Ordine dispari per base 4',order(4,21)==3)
    check('Radice banale per base 20',order(20,21)==2 and pow(20,1,21)==20 and math.gcd(19,21)==1 and math.gcd(21,21)==21)
    check('Radice banale per la base ammessa 5',order(5,21)==6 and pow(5,3,21)==20 and math.gcd(19,21)==1 and math.gcd(21,21)==21)
    check('MCD iniziale già utile',math.gcd(3,21)==3)
    useful=[]
    for a in range(1,21):
        if math.gcd(a,21)==1:
            r=order(a,21)
            if r%2==0 and pow(a,r//2,21) not in (1,20):
                useful.append(a)
    check('Sei basi utili sui dodici invertibili modulo 21',useful==[2,8,10,11,13,19])

    # Il richiamo di Simon usa lo XOR, non la somma intera.
    check('XOR introduttivo',1^5==4 and 4^5==1 and 1+5==6)
    check('Supporto di Simon per s=101',[y for y in range(8) if (y&5).bit_count()%2==0]==[0,2,5,7])
    check('Due vincoli di Simon',[s for s in range(1,8) if (s&2).bit_count()%2==0 and (s&5).bit_count()%2==0]==[5])
    for n in range(2,5):
        q=1<<n
        for s in range(1,q):
            for x in range(q):
                amps=[((-1)**((x&y).bit_count())+(-1)**(((x^s)&y).bit_count()))/math.sqrt(2*q) for y in range(q)]
                if abs(sum(abs(a)**2 for a in amps)-1)>TOL:
                    raise AssertionError((n,s,x,'normalizzazione Simon'))
    check('Simon: normalizzazione delle coppie fino a quattro bit',True)

    # Porte elementari, convenzioni dei fili e matrice della QFT.
    check('Preparazione uniforme a due qubit',close(hadamard(hadamard([1,0,0,0],1),0),[.5,.5,.5,.5]))
    check('Hadamard su stato più',close(hadamard([1/math.sqrt(2)]*2,0),[1,0]))
    max_qft_error=0.0
    for n in range(1,5):
        q=1<<n;columns=[]
        for x in range(q):
            actual=qft_circuit(n,x)
            expected=[cmath.exp(2j*math.pi*x*y/q)/math.sqrt(q) for y in range(q)]
            error=max(abs(a-b) for a,b in zip(actual,expected));max_qft_error=max(max_qft_error,error)
            if error>TOL:raise AssertionError((n,x,'colonna QFT'))
            columns.append(actual)
        check(f'QFT positiva: tutte le colonne per {n} qubit',True)
        for x in range(q):
            for z in range(q):
                scalar=sum(a.conjugate()*b for a,b in zip(columns[x],columns[z]))
                if abs(scalar-(1 if x==z else 0))>TOL:
                    raise AssertionError((n,x,z,'unitarietà QFT'))
        check(f'QFT: ortonormalità delle colonne per {n} qubit',True)
    metrics['max_qft_amplitude_error']=max_qft_error
    check('QFT a quattro valori dell’ingresso 1',close(qft_circuit(2,1),[.5,.5j,-.5,-.5j]))
    state=hadamard([0,1,0,0],1);s=1/math.sqrt(2)
    check('QFT su 01: primo Hadamard',close(state,[0,s,0,s]))
    state=controlled_phase(state,1,0,math.pi/2)
    check('QFT su 01: fase controllata',close(state,[0,s,0,1j*s]))
    state=hadamard(state,0)
    check('QFT su 01: secondo Hadamard',close(state,[.5,-.5,.5j,-.5j]))
    check('QFT su 01: scambio finale',close([state[0],state[2],state[1],state[3]],qft_circuit(2,1)))
    phases=[cmath.exp(2j*math.pi*5/d) for d in [2,4,8]]
    product=[math.prod(phases[j] if (y>>(2-j))&1 else 1 for j in range(3))/math.sqrt(8) for y in range(8)]
    check('QFT a tre qubit: prodotto binario per x=5',close(product,qft_circuit(3,5)))
    check('Frazioni binarie',Fraction(1,2)==Fraction(int('1',2),2) and Fraction(1,4)==Fraction(int('01',2),4) and Fraction(5,8)==Fraction(int('101',2),8))
    check('Conteggio delle porte QFT a dieci qubit',10+10*9//2+10//2==60)

    # Fasi globali e relative: il confronto riguarda anche le ampiezze.
    check('Ampiezza a 45 gradi',abs(abs((1+1j)/2)**2-.5)<TOL and abs(cmath.phase((1+1j)/2)-math.pi/4)<TOL)
    check('Quattro radici dell’unità si cancellano',abs(1+1j-1-1j)<TOL)
    phase_sum=sum(cmath.exp(1j*j*math.pi/6) for j in range(4))
    check('Quattro frecce a intervalli di 30 gradi',abs(phase_sum-(3+math.sqrt(3))*(1+1j)/2)<TOL and abs(abs(phase_sum)**2-(6+3*math.sqrt(3)))<TOL)
    plus=[s,s];global_phase=cmath.exp(.7j)
    check('Una fase globale conserva le probabilità dopo H',close([abs(a)**2 for a in hadamard(plus,0)],[abs(a)**2 for a in hadamard([global_phase*a for a in plus],0)]))
    check('Una fase relativa può cambiare l’esito dopo H',close(hadamard([s,-s],0),[0,1]) and close(hadamard(plus,0),[1,0]))

    # Stato periodico, normalizzazione e distinzione fra condizionamento e marginale.
    classes=[[x for x in range(16) if pow(2,x,15)==f] for f in [1,2,4,8]]
    check('Classi della funzione modulo 15',classes==[[0,4,8,12],[1,5,9,13],[2,6,10,14],[3,7,11,15]])
    check('Probabilità del secondo registro e rinormalizzazione',4*(1/4)**2==1/4 and (1/4)/math.sqrt(1/4)==1/2 and 4*(1/2)**2==1)
    exact=marginal_geometric(16,4)
    check('Distribuzione marginale esatta',[round(p,12) for p in exact]==[.25 if y%4==0 else 0 for y in range(16)])
    check('Esito non nullo nel caso esatto',abs(sum(exact[1:])-.75)<TOL)
    check('Denominatore quattro conservato nel caso esatto',abs(sum(exact[y] for y in range(16) if Fraction(y,16).denominator==4)-.5)<TOL)
    for start in range(4):
        cond=conditional_distribution(16,4,start)
        check(f'Condizionamento esatto con origine {start}',close(cond,exact))
    origin0=discrete_fourier([.5 if x%4==0 else 0 for x in range(16)])
    origin1=discrete_fourier([.5 if x%4==1 else 0 for x in range(16)])
    check('La traslazione introduce fasi dipendenti dall’uscita',close(origin1,[a*cmath.exp(2j*math.pi*y/16) for y,a in enumerate(origin0)]))
    check('La fase da traslazione non è una singola fase globale',abs(origin1[0]/origin0[0]-origin1[4]/origin0[4])>.5)
    check('Contributi all’uscita zero',abs(origin0[0]-.5)<TOL)
    check('Cancellazione alle uscite uno e due',abs(origin0[1])<TOL and abs(origin0[2])<TOL)

    q,r=1024,6
    lengths=[len(range(start,q,r)) for start in range(r)]
    check('Lunghezze delle progressioni troncate',lengths==[171,171,171,171,170,170])
    probabilities=marginal_geometric(q,r)
    check('Normalizzazione della marginale Q1024',abs(sum(probabilities)-1)<TOL and min(probabilities)>=0)
    useful_y=[0,1,2,85,169,170,171,172,173,340,341,342,511,512,513,682,683,684,852,853,854,1023]
    direct_error=max(abs(probabilities[y]-marginal_direct(q,r,y)) for y in useful_y)
    check('Marginale Q1024: controllo mediante somme complesse dirette',direct_error<TOL)
    metrics['max_direct_probability_error']=direct_error
    peaks=sorted(sorted(range(q),key=lambda y:probabilities[y],reverse=True)[:6])
    check('Posizione dei sei massimi',peaks==[0,171,341,512,683,853])
    for y in [0,170,171,341,512]:
        weighted=0
        for start,length in enumerate(lengths):
            amp=sum(cmath.exp(2j*math.pi*x*y/q) for x in range(start,q,r))/math.sqrt(q*length)
            weighted+=(length/q)*abs(amp)**2
        check(f'Marginale come media dei condizionamenti, y={y}',abs(weighted-probabilities[y])<TOL)
    cond0_zero=lengths[0]/q;cond4_zero=lengths[4]/q
    check('Progressioni di lunghezza diversa hanno condizionamenti diversi',cond0_zero!=cond4_zero)
    check('Dimensionamento Q1024',(21).bit_length()==5 and 1<<(2*(21).bit_length())==1024 and 512>21**2 and 256<21**2)

    # Frazioni continue e limiti esatti, senza arrotondamenti decimali.
    check('Frazione continua di tre ottavi',continued_fraction(3,8)==[0,2,1,2])
    check('Convergenti di tre ottavi',convergents([0,2,1,2])==[Fraction(0),Fraction(1,2),Fraction(1,3),Fraction(3,8)])
    check('Errori dei convergenti di tre ottavi',[abs(v-Fraction(3,8)) for v in convergents([0,2,1,2])]==[Fraction(3,8),Fraction(1,8),Fraction(1,24),Fraction(0)])
    check('Frazione continua di 171/1024',continued_fraction(171,1024)==[0,5,1,84,2])
    check('Convergenti di 171/1024',convergents(continued_fraction(171,1024))==[Fraction(0),Fraction(1,5),Fraction(1,6),Fraction(85,509),Fraction(171,1024)])
    check('Divisioni di Euclide per il campione 171',euclid(1024,171)[1]==[(1024,171,5,169),(171,169,1,2),(169,2,84,1),(2,1,2,0)])
    check('Errore esatto per il campione 171',Fraction(171,1024)-Fraction(1,6)==Fraction(1,3072))
    check('Distanza del campione dal primo centro',Fraction(171)-Fraction(1024,6)==Fraction(1,3))
    check('Errore esatto per il campione 341',Fraction(1,3)-Fraction(341,1024)==Fraction(1,3072))
    check('La precisione soddisfa il teorema',Fraction(1,3072)<Fraction(1,2048)<Fraction(1,72))
    check('Denominatore 3 dal campione 341',Fraction(1,3) in convergents(continued_fraction(341,1024)))
    check('Denominatore 2 dal campione 512',Fraction(1,2) in convergents(continued_fraction(512,1024)))
    check('Candidati 5, 6 e 3: test modulari',[pow(2,v,21) for v in [5,6,3]]==[11,1,8])
    check('Due campioni si completano',math.lcm(3,2)==6 and pow(2,6,21)==1)
    check('Numeratori coprimi con ordine 6',[k for k in range(6) if math.gcd(k,6)==1]==[1,5])
    check('Denominatori delle frazioni k/6',[Fraction(k,6).denominator for k in range(6)]==[1,6,3,2,3,6])
    check('Campioni 12 e 8 nel caso esatto',Fraction(12,16)==Fraction(3,4) and Fraction(8,16)==Fraction(1,2) and pow(2,4,15)==1 and pow(2,2,15)==4)

    # Esponenziazione reversibile, estensione della permutazione e ausiliari.
    m2=lambda z:2*z%15 if z<15 else z
    m8=lambda z:8*z%15 if z<15 else z
    check('Estensione della moltiplicazione su quattro qubit',sorted(m2(z) for z in range(16))==list(range(16)))
    check('Inversa della moltiplicazione modulare estesa',all(m8(m2(z))==z for z in range(16)))
    check('Oracolo XOR involutivo',all((z^pow(2,x,15))^pow(2,x,15)==z for x in range(16) for z in range(16)))
    acc=[1]
    for bit in range(3):
        acc.append(acc[-1]*pow(2,1<<bit,21)%21 if (5>>bit)&1 else acc[-1])
    check('Accumulatore per x=5',acc==[1,2,2,11] and acc[-1]==pow(2,5,21))
    bell=cnot(hadamard([1,0,0,0],1),1,0)
    dirty=hadamard(bell,1)
    check('Ausiliario residuo: stato finale',close(dirty,[.5,.5,.5,-.5]))
    check('Ausiliario residuo: probabilità un mezzo',abs(sum(abs(a)**2 for a in dirty[:2])-.5)<TOL)
    clean=hadamard(cnot(bell,1,0),1)
    check('Uncompute: ritorno deterministico a zero',close(clean,[1,0,0,0]))
    reset_states=[hadamard([1,0,0,0],1),hadamard([0,0,1,0],1)]
    reset_p0=sum(.5*sum(abs(a)**2 for a in st[:2]) for st in reset_states)
    check('Reset incoerente non sostituisce uncompute',abs(reset_p0-.5)<TOL)

    # Controllo del codice effettivamente usato per i grafici, se disponibile.
    figure_path=Path(__file__).with_name('figures.py')
    if not figure_path.is_file():
        figure_path=Path(__file__).parent/'verifiche'/'figures.py'
    if figure_path.is_file():
        spec=importlib.util.spec_from_file_location('checked_shor_figures',figure_path)
        module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
        for q,r in [(16,4),(32,6),(1024,6)]:
            actual=module.probabilities(q,r)
            check(f'Figure: distribuzione completa Q={q}, r={r}',close(actual,marginal_geometric(q,r)))
        metrics['figure_generator_checked']=True
    else:
        metrics['figure_generator_checked']=False
    return dict(checks_passed=len(checks),checks=checks,metrics=metrics)


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--json',type=Path,help='Percorso opzionale per il rapporto JSON.')
    args=parser.parse_args()
    report=run_checks()
    rendered=json.dumps(report,ensure_ascii=False,indent=2)
    if args.json:
        args.json.write_text(rendered+'\n',encoding='utf-8')
    print(rendered)


if __name__=='__main__':
    main()
