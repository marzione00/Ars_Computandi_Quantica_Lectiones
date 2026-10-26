"""Verifiche indipendenti degli esempi nelle note algebriche su Shor.

Esecuzione: python3 verifica_algebra.py
Rapporto:   python3 verifica_algebra.py --json rapporto_algebra.json

È sufficiente la libreria standard. Il programma ricostruisce gli esempi senza
importare il testo o il generatore delle figure. I controlli esaustivi riguardano
soltanto i piccoli insiemi finiti dichiarati: non sostituiscono le dimostrazioni
dei teoremi e non costituiscono algoritmi efficienti per ingressi arbitrari.
"""
from __future__ import annotations

import argparse
import cmath
from collections import Counter
from fractions import Fraction
import json
import math
from pathlib import Path


TOL = 2e-12


def units(modulus):
    return [x for x in range(modulus) if math.gcd(x, modulus) == 1]


def element_order(a, modulus):
    if math.gcd(a, modulus) != 1:
        raise ValueError("La base deve essere invertibile.")
    value = 1
    for r in range(1, modulus + 1):
        value = value * a % modulus
        if value == 1:
            return r
    raise AssertionError("Ordine non trovato nel limite finito di controllo.")


def character(y, x, q):
    return cmath.exp(2j * math.pi * y * x / q)


def dot_binary(x, y):
    return (x & y).bit_count() % 2


def qft(state):
    q = len(state)
    return [sum(a * character(y, x, q) for x, a in enumerate(state))
            / math.sqrt(q) for y in range(q)]


def run_checks():
    records = []

    def check(section, name, condition, **details):
        if not condition:
            raise AssertionError(f"{section}: {name}; {details}")
        records.append(dict(section=section, name=name, status="pass", **details))

    # Le unità modulo 15: leggi, inversi, ordini e permutazioni.
    section = "Unità modulo 15"
    u15 = units(15)
    check(section, "Elenco esatto delle otto unità", u15 == [1, 2, 4, 7, 8, 11, 13, 14])
    for a in u15:
        check(section, f"Chiusura dei prodotti con {a}", all(a*b % 15 in u15 for b in u15))
        check(section, f"Associatività con primo fattore {a}",
              all(((a*b) % 15)*c % 15 == a*((b*c) % 15) % 15 for b in u15 for c in u15))
        check(section, f"Identità bilaterale per {a}", a*1 % 15 == 1*a % 15 == a)
        inv = [b for b in u15 if a*b % 15 == b*a % 15 == 1]
        check(section, f"Inverso unico di {a}", len(inv) == 1, inverse=inv[0] if inv else None)
        check(section, f"Commutatività dei prodotti con {a}", all(a*b % 15 == b*a % 15 for b in u15))
        check(section, f"Moltiplicare per {a} permuta le unità", sorted(a*b % 15 for b in u15) == u15)
        r = element_order(a, 15)
        check(section, f"Ordine di {a} e divisibilità di otto", len(u15) % r == 0, order=r)
    check(section, "Coppia inversa 2 e 8", 2*8 % 15 == 1)
    check(section, "Coppia inversa 7 e 13", 7*13 % 15 == 1)
    check(section, "Elementi inversi di sé stessi", [a for a in u15 if a*a % 15 == 1] == [1, 4, 11, 14])
    check(section, "Tre non possiede un inverso", all(3*b % 15 != 1 for b in range(15)))
    check(section, "Il gruppo delle unità modulo 15 non è ciclico", all(element_order(a, 15) < 8 for a in u15))

    # Un sottogruppo ciclico e le sue classi laterali, senza assumere il risultato.
    section = "Sottogruppo e classi laterali"
    powers = [pow(2, exponent, 15) for exponent in range(5)]
    h = set(powers[:-1])
    check(section, "Ciclo delle potenze di due", powers == [1, 2, 4, 8, 1])
    check(section, "Ordine quattro e primo ritorno", element_order(2, 15) == 4)
    check(section, "Il sottogruppo contiene l'identità", 1 in h)
    check(section, "Il sottogruppo è chiuso per prodotto", all(a*b % 15 in h for a in h for b in h))
    check(section, "Gli inversi rimangono nel sottogruppo", all(pow(a, -1, 15) in h for a in h))
    cosets = {frozenset(g*a % 15 for a in h) for g in u15}
    check(section, "Le classi laterali sono esattamente due", cosets == {frozenset(h), frozenset([7, 14, 13, 11])})
    check(section, "Le classi coprono tutte le unità", set().union(*cosets) == set(u15))
    check(section, "Le classi distinte sono disgiunte", all(not(a & b) for a in cosets for b in cosets if a != b))
    for g in u15:
        images = [g*a % 15 for a in sorted(h)]
        check(section, f"La traslazione moltiplicativa con {g} è biiettiva", len(set(images)) == len(h))
    check(section, "Lagrange nell'esempio", len(u15) == len(cosets)*len(h) == 2*4)
    check(section, "Percorso della seconda classe", [7*pow(2, e, 15) % 15 for e in range(5)] == [7, 14, 13, 11, 7])

    # RSA distingue il gruppo delle unità dal più ampio insieme dei messaggi.
    section = "Automorfismo RSA e messaggi"
    u55 = units(55)
    check(section, "Quaranta unità modulo 55", len(u55) == 40)
    check(section, "Tre e ventisette sono esponenti inversi modulo quaranta", 3*27 % 40 == 1)
    check(section, "Elevare al cubo permuta le unità", sorted(pow(a, 3, 55) for a in u55) == u55)
    for a in u55:
        check(section, f"Eulero per l'unità {a}", pow(a, 40, 55) == 1)
        check(section, f"La potenza terza conserva i prodotti con {a}",
              all(pow(a*b % 55, 3, 55) == pow(a, 3, 55)*pow(b, 3, 55) % 55 for b in u55))
        check(section, f"L'inversa di RSA recupera l'unità {a}", pow(pow(a, 3, 55), 27, 55) == a)
    nonunits = [a for a in range(55) if math.gcd(a, 55) != 1]
    check(section, "Quindici messaggi non invertibili", len(nonunits) == 15)
    for a in nonunits:
        check(section, f"Correttezza separata per il messaggio non invertibile {a}", pow(pow(a, 3, 55), 27, 55) == a)
    check(section, "Il messaggio cinque non soddisfa l'ipotesi di Eulero", math.gcd(5, 55) != 1 and pow(5, 40, 55) != 1)
    check(section, "Esempio sette, tredici, sette", pow(7, 3, 55) == 13 and pow(13, 27, 55) == 7)

    # Il teorema cinese del resto e le quattro radici di uno.
    section = "Resti e radici di uno"
    residue_pairs = [(x % 3, x % 5) for x in range(15)]
    check(section, "Le quindici coppie di resti sono distinte", len(set(residue_pairs)) == 15)
    check(section, "Tutte le coppie di resti sono rappresentate", set(residue_pairs) == {(a,b) for a in range(3) for b in range(5)})
    for a in range(3):
        for b in range(5):
            # 10 vale 1 mod3 e 0 mod5; 6 vale 0 mod3 e 1 mod5.
            x = (10*a + 6*b) % 15
            check(section, f"Ricostruzione della coppia ({a},{b})", x % 3 == a and x % 5 == b, residue=x)
    roots = [x for x in range(15) if x*x % 15 == 1]
    check(section, "Le quattro radici di uno", roots == [1,4,11,14])
    expected_signs = {1:(1,1), 4:(1,-1), 11:(-1,1), 14:(-1,-1)}
    for root, (sign3, sign5) in expected_signs.items():
        check(section, f"Segni della radice {root}", root % 3 == sign3 % 3 and root % 5 == sign5 % 5)
    for root in [4, 11]:
        check(section, f"Separazione dei fattori dalla radice {root}",
              {math.gcd(root-1,15),math.gcd(root+1,15)} == {3,5})
    check(section, "La radice uno produce fattori banali", {math.gcd(0,15),math.gcd(2,15)} == {1,15})
    check(section, "La radice meno uno produce fattori banali", {math.gcd(13,15),math.gcd(15,15)} == {1,15})

    section = "Simon e il gruppo degli esponenti"
    s = 0b101
    simon_h = {0,s}
    simon_classes = {frozenset({x,x^s}) for x in range(8)}
    check(section, "Il periodo binario genera un sottogruppo", all(a^b in simon_h for a in simon_h for b in simon_h))
    check(section, "Quattro coppie XOR", simon_classes == {frozenset(c) for c in [(0,5),(1,4),(2,7),(3,6)]})
    check(section, "Le coppie XOR partizionano gli otto ingressi", set().union(*simon_classes) == set(range(8)) and sum(map(len,simon_classes)) == 8)
    for x in range(8):
        check(section, f"Traslazione XOR involutiva sull'ingresso {x}", (x^s)^s == x)
    for x in range(-10,11):
        check(section, f"Omomorfismo delle potenze per esponente {x}",
              all(pow(2,x+y,15) == pow(2,x,15)*pow(2,y,15) % 15 for y in range(-10,11)))
        check(section, f"Nucleo quattro Z sull'esponente {x}", (pow(2,x,15)==1) == (x % 4 == 0))
        check(section, f"Fibre e classi additive per esponente {x}",
              all((pow(2,x,15)==pow(2,y,15)) == ((x-y)%4==0) for y in range(-10,11)))
    check(section, "Gli esponenti negativi usano l'inverso", pow(2,-1,15) == 8)

    # Caratteri complessi e due trasformate su gruppi diversi con otto elementi.
    section = "Caratteri e trasformate"
    q = 8
    for y in range(q):
        check(section, f"Modulo unitario del carattere {y}", all(abs(abs(character(y,x,q))-1)<TOL for x in range(q)))
        check(section, f"Il carattere {y} trasforma somme in prodotti",
              all(abs(character(y,(a+b)%q,q)-character(y,a,q)*character(y,b,q))<TOL for a in range(q) for b in range(q)))
        check(section, f"Ortogonalità della riga Fourier {y}",
              all(abs(sum(character(y,x,q)*character(z,x,q).conjugate() for x in range(q))/q-(1 if y==z else 0))<TOL for z in range(q)))
        check(section, f"Il carattere binario {y} rispetta XOR",
              all((-1)**dot_binary(y,a^b) == (-1)**dot_binary(y,a)*(-1)**dot_binary(y,b) for a in range(q) for b in range(q)))
    check(section, "Le due addizioni sono differenti", (1^1)==0 and (1+1)%8==2)
    check(section, "Hadamard a tre qubit ha coefficienti reali", all((-1)**dot_binary(x,y) in [-1,1] for x in range(q) for y in range(q)))
    check(section, "La QFT a otto dimensioni non coincide con Hadamard a tre qubit", abs(character(1,1,8)-(-1)**dot_binary(1,1)) > 1)
    check(section, "A due dimensioni le trasformate coincidono", all(abs(character(y,x,2)-(-1)**(x*y))<TOL for x in range(2) for y in range(2)))
    state = [0j]*q
    state[0] = state[4] = 1/math.sqrt(2)
    transformed = qft(state)
    check(section, "Normalizzazione della coppia di ingressi zero e quattro", abs(sum(abs(a)**2 for a in state)-1)<TOL)
    for y,a in enumerate(transformed):
        expected = Fraction(1,4) if y%2==0 else Fraction(0)
        check(section, f"Probabilità dell'uscita Fourier {y}", abs(abs(a)**2-float(expected))<TOL, probability_exact=str(expected))
    check(section, "Cancellazione per y uguale uno", abs(character(1,0,8)+character(1,4,8))<TOL)
    check(section, "Somma concorde per y uguale due", abs(character(2,0,8)+character(2,4,8)-2)<TOL)
    check(section, "Il carattere non comprende la normalizzazione della QFT", abs(character(2,4,8)) > 0.99 and 1/math.sqrt(8)<0.36)

    section = "La finestra finita"
    f = lambda x: x % 3
    check(section, "Funzione generica con periodo tre sugli interi", all(f(x+3)==f(x) for x in range(-20,21)))
    check(section, "La progressione troncata contiene zero, tre e sei", [x for x in range(8) if f(x)==0]==[0,3,6])
    check(section, "La finestra otto non è multipla di tre", 8 % 3 != 0)
    check(section, "La riduzione modulo otto non conserva il periodo tre", f(7+3)==f(1) and f((7+3)%8)==f(2) and f(1)!=f(2))
    check(section, "La funzione periodica non discende a Z8", f(0)!=f(8))
    check(section, "Nell'esempio principale 1024 non è multiplo di sei", 1024 % 6 == 4)
    check(section, "Le potenze di due modulo ventuno hanno ordine sei", element_order(2,21)==6)
    check(section, "Neppure la funzione di Shor principale discende a Z1024", pow(2,0,21)!=pow(2,1024,21))

    return {
        "checks_passed": len(records),
        "sections": dict(Counter(row["section"] for row in records)),
        "tolerance": TOL,
        "scope": "Esempi finiti delle note algebriche; i controlli non sostituiscono le dimostrazioni generali.",
        "checks": records,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--json", type=Path, help="Percorso facoltativo del rapporto JSON.")
    args = parser.parse_args()
    report = run_checks()
    output = json.dumps(report, ensure_ascii=False, indent=2)
    if args.json:
        args.json.write_text(output+"\n", encoding="utf-8")
    print(output)


if __name__ == "__main__":
    main()
