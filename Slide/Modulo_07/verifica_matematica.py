"""Controlli del Modulo 07. Eseguire con Python 3.9 o successivo, senza dipendenze esterne."""

import json
import re
from collections import Counter
from itertools import product
from math import sqrt
from pathlib import Path

HERE = Path(__file__).resolve().parent
SORGENTI = HERE.parents[1] / "Sorgenti"
TEX = (SORGENTI / "Modulo_07.tex").read_text(encoding="utf-8")
GRAFICI = (SORGENTI / "comune" / "grafici.tex").read_text(encoding="utf-8")
totali = Counter()


def verifica(gruppo, condizione, caso):
    if not condizione:
        raise ValueError(f"{gruppo} — {caso}")
    totali[gruppo] += 1


def figura(pagina):
    inizio = f"% GRAFICO m07:{pagina:03d}:"
    return GRAFICI.split(inizio, 1)[1].split(r"\end{tikzpicture}", 1)[0]


def tabella(pagina):
    blocco = TEX.split(f"% SLIDE [slide{pagina}]", 1)[1]
    return blocco.split(r"\midrule", 1)[1].split(r"\bottomrule", 1)[0]


def parita(x):
    return bin(x).count("1") % 2


def supporto(cifre):
    return sum(1 << j for j in cifre)


def comunicazione():
    # La prima cifra del messaggio controlla la fase, la seconda lo scambio.
    for x, y in product((0, 1), repeat=2):
        coppia = {(a ^ y, a): (-1) ** (x * (a ^ y)) / sqrt(2) for a in (0, 1)}
        uscita = {(i, j): 0.0 for i, j in product((0, 1), repeat=2)}
        for (a, b), coeff in coppia.items():
            for z in (0, 1):
                uscita[z, b ^ a] += coeff * (-1) ** (a * z) / sqrt(2)
        verifica("Decodifica di Bell", all(abs(v - int(k == (x, y))) < 1e-12
                                           for k, v in uscita.items()), (x, y))
        for i, j in product((0, 1), repeat=2):
            elemento = sum(coppia.get((a, i), 0) * coppia.get((a, j), 0) for a in (0, 1))
            verifica("Stato locale di Bob", abs(elemento - (i == j) / 2) < 1e-12, (x, y, i, j))
    basi_a, basi_b = "1HHH11H1H", "HHH11H111"
    pos = [i for i, (a, b) in enumerate(zip(basi_a, basi_b), 1) if a == b]
    verifica("Selezione e campione", pos == [2, 3, 5, 8], pos)
    for dati in ("010110100", "110011100"):
        verifica("Selezione e campione", "".join(dati[i-1] for i in pos) == "1010", dati)
    for m, decimali, valore in [(10, 2, 5.63), (40, 5, .00101)]:
        verifica("Selezione e campione", round(100 * (.75 ** m), decimali) == valore, m)


def ripetizione():
    def sindrome(x):
        return str(parita(x & 6)) + str(parita(x & 3))
    recupero = {"00": 0, "01": 1, "11": 2, "10": 4}
    for e in range(8):
        s = sindrome(e)
        verifica("Parità a tre qubit", s == sindrome(7 ^ e), e)
        atteso = 0 if bin(e).count("1") <= 1 else 7
        verifica("Recupero a tre qubit", e ^ recupero[s] == atteso, e)


def griglia(pagina, n):
    simboli = re.findall(r"\{\$([IXZ])\$\};", figura(pagina))
    return ["".join(simboli[j:j+n]) for j in range(0, len(simboli), n)]


def sindrome(gruppo, j, errore):
    return "".join(str(int(r[j] not in ("I", errore))) for r in gruppo)


def cinque():
    righe = griglia(77, 5)
    verifica("Controlli a cinque qubit", righe == ["IZXXZ", "ZIZXX", "XZIZX", "XXZIZ"], righe)
    controlli = [(supporto(j for j, p in enumerate(r) if p == "X"),
                  supporto(j for j, p in enumerate(r) if p == "Z")) for r in righe]
    for i, (x, z) in enumerate(controlli):
        for j, (u, v) in enumerate(controlli[:i]):
            verifica("Controlli a cinque qubit", parita(x & v) == parita(z & u), (i, j))
    def applica(stato, x, z):
        return {k ^ x: c * (-1)**parita(k & z) for k, c in stato.items()}
    for origine in (0, 31):
        stato = {origine: 1}
        for x, z in controlli:
            nuovo = applica(stato, x, z)
            verifica("Parole a cinque qubit", not (stato.keys() & nuovo.keys()), origine)
            stato.update(nuovo)
        verifica("Parole a cinque qubit", sum(c*c for c in stato.values()) == 16, origine)
        for x, z in controlli:
            verifica("Parole a cinque qubit", applica(stato, x, z) == stato, (origine, x, z))
    voci = dict(re.findall(r"\$(I|[XYZ]_[0-4])\$\s*&\s*([01]{4})", tabella(80)))
    calcolate = {"I": "0000"}
    for j in range(5):
        for e in "XYZ":
            k = f"{e}_{j}"
            calcolate[k] = sindrome(righe, j, e)
            verifica("Tabella a cinque qubit", voci.get(k) == calcolate[k], k)
    verifica("Tabella a cinque qubit", voci == calcolate and len(set(voci.values())) == 16, voci)


def steane():
    righe = griglia(83, 7)
    supporti = [supporto(j for j, p in enumerate(row) if p != "I") for row in righe]
    verifica("Controlli di Steane", len(righe) == 6 and supporti[:3] == supporti[3:], righe)
    for i, j in product(range(3), repeat=2):
        verifica("Controlli di Steane", not parita(supporti[i] & supporti[j]), (i, j))
    firme = ["100", "010", "001", "011", "101", "110", "111"]
    for j, h in enumerate(firme):
        for e, esito in [("X", "000"+h), ("Z", h+"000"), ("Y", h+h)]:
            verifica("Sindromi di Steane", sindrome(righe, j, e) == esito, (j, e))
    parole = [set(), set()]
    for a, b in re.findall(r"\$([01]{7})\$\s*&\s*\d\s*&\s*\$([01]{7})\$", tabella(85)):
        parole[0].add(int(a, 2))
        parole[1].add(int(b, 2))
    for bit in (0, 1):
        stati = set()
        for ingresso in range(8):
            # Pagina 89. Le prime due CNOT hanno controllo sul filo 3.
            v = ingresso ^ (bit * supporto((3, 4, 5)))
            for c, bersagli in [(2, (3, 4, 6)), (1, (3, 5, 6)), (0, (4, 5, 6))]:
                if (v >> c) & 1:
                    v ^= supporto(bersagli)
            stati.add(v)
        verifica("Codifica di Steane", len(stati) == 8 and stati == parole[bit], bit)
        verifica("Porte logiche di Steane", {k ^ 127 for k in stati} == parole[1-bit], ("X", bit))
        verifica("Porte logiche di Steane", all(parita(k) == bit for k in stati), ("Z", bit))
        # Il denominatore comune delle ampiezze dopo le sette Hadamard è 32.
        for j in range(128):
            amp = sum((-1)**parita(j & k) for k in stati)
            target = 8 * (int(j in parole[0]) + (-1)**bit * int(j in parole[1]))
            verifica("Hadamard di Steane", amp == target, (bit, j))
        for y in (0, 1):
            insieme = {(a, a ^ b) for a in stati for b in parole[y]}
            verifica("CNOT di Steane", insieme == set(product(stati, parole[bit ^ y])), (bit, y))


def nove():
    zz = [3 << j for j in (0, 1, 3, 4, 6, 7)]
    xx = [63, 63 << 3]
    firme = {0}
    for j in range(9):
        x = sum(((v >> j) & 1) << i for i, v in enumerate(zz))
        z = sum(((v >> j) & 1) << (6+i) for i, v in enumerate(xx))
        firme.update([x, z, x ^ z])
        verifica("Degenerazione a nove qubit", z == (64, 192, 128)[j // 3], j)
    verifica("Degenerazione a nove qubit", len(firme) == 22, len(firme))


if __name__ == "__main__":
    comunicazione()
    ripetizione()
    cinque()
    steane()
    nove()
    print(json.dumps({"controlli_superati": sum(totali.values()), "gruppi": totali},
                     ensure_ascii=False, indent=2))
