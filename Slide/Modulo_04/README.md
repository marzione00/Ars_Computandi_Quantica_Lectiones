# Modulo 04 · Bernstein–Vazirani e Simon

[Corso](../../README.md) · [Dispensa completa](Modulo_04.pdf) · [LaTeX Beamer](../../Sorgenti/Modulo_04.tex) · [Compilazione](../../Sorgenti/README.md) · [English slides](Modulo_04_en.pdf) · [English TeX](../../Sorgenti/Modulo_04_en.tex)

Per iniziare servono la porta di Hadamard, la CNOT e il ruolo del bersaglio nell’oracolo di Deutsch. Il [Modulo 03](../Modulo_03/README.md) ne sviluppa i circuiti. In questa dispensa l’indice 0 indica il bit all’estrema destra. Il prodotto binario si calcola modulo due.

L’[indice a pagina 2](Modulo_04.pdf#page=2) collega 13 sezioni e un’appendice. Il sito raccoglie le stesse 179 pagine in 15 argomenti, ciascuno con una verifica risolta e letture associate. Se il lettore PDF apre la copertina, usa i numeri nella colonna **Pagine**.

## Confrontare gli esiti di una misura

Apri `index.html`, scegli **Modulo 04** e poi **Confronta le probabilità**. I valori sono le probabilità teoriche per una singola esecuzione dei circuiti ideali.

1. Seleziona **101**. Bernstein–Vazirani dà 101 con certezza. In Simon sono equiprobabili 000, 010, 101 e 111. La [pagina 157](Modulo_04.pdf#page=157) riporta entrambe le distribuzioni.
2. Seleziona **111**. In Simon la probabilità di leggere 111 è zero. Alle [pagine 122–125](Modulo_04.pdf#page=122) le due misure 011 e 101 permettono di ricostruire la stringa.
3. Per verificare i segni delle ampiezze usa le tabelle alle [pagine 105](Modulo_04.pdf#page=105) e [121](Modulo_04.pdf#page=121). I rimandi nelle tabelle portano ai calcoli in appendice.

## Bernstein–Vazirani

| Lezione | Argomento | Pagine |
| --- | --- | ---: |
| M4.01 | [Parità nascosta e confronto delle interrogazioni](Modulo_04.pdf#page=1) | 1–6 |
| M4.02 | [Bernstein–Vazirani a due bit](Modulo_04.pdf#page=7) | 7–21 |
| M4.03 | [Bernstein–Vazirani a tre bit](Modulo_04.pdf#page=22) | 22–32 |
| M4.04 | [CNOT e lettura delle Hadamard](Modulo_04.pdf#page=33) | 33–44 |
| M4.05 | [Casi limite e termine affine](Modulo_04.pdf#page=45) | 45–56 |
| M4.06 | [Costo e risorse del circuito](Modulo_04.pdf#page=57) | 57–59 |

## Simon

| Lezione | Argomento | Pagine |
| --- | --- | ---: |
| M4.07 | [Simon e promessa su due bit](Modulo_04.pdf#page=60) | 60–66 |
| M4.08 | [Oracolo, misura e lettura dei due registri](Modulo_04.pdf#page=67) | 67–78 |
| M4.09 | [Registro non osservato e seconda istanza](Modulo_04.pdf#page=79) | 79–94 |
| M4.10 | [Simon a tre bit, due esempi](Modulo_04.pdf#page=95) | 95–125 |
| M4.11 | [Etichette e sistema lineare](Modulo_04.pdf#page=126) | 126–133 |

## Probabilità e risorse

| Lezione | Argomento | Pagine |
| --- | --- | ---: |
| M4.12 | [Numero di prove e probabilità di riuscita](Modulo_04.pdf#page=134) | 134–146 |
| M4.13 | [Confronto classico e risorse](Modulo_04.pdf#page=147) | 147–155 |

## Confronto fra i due algoritmi

| Lezione | Argomento | Pagine |
| --- | --- | ---: |
| M4.14 | [Confronto fra i due procedimenti](Modulo_04.pdf#page=156) | 156–158 |

## Calcoli sulle coppie di Simon

| Lezione | Argomento | Pagine |
| --- | --- | ---: |
| M4.15 | [Appendice di calcoli](Modulo_04.pdf#page=159) | 159–179 |

## Verifiche numeriche

Il programma [verifica.py](verifica.py) verifica le cancellazioni di pagina 28, i segni della trasformazione di pagina 38, le righe della tabella di pagina 113 e i prodotti finiti di pagina 152. Eseguire `python3 verifica.py` con Python 3.10 o successivo.

Run `python3 verifica.py` with Python 3.10 or later to check pairwise cancellation, Hadamard signs, the table on page 113 and finite probabilities.

## Letture

N. David Mermin, *Quantum Computer Science. An Introduction*, Cambridge University Press, 2007, sezioni 2.4 e 2.5 e appendice G. Per i richiami alle porte, alla fase e al costo delle operazioni consulta le letture di ciascun argomento sul sito.

[Modulo 03 · Circuiti quantistici](../Modulo_03/README.md) · [Indice delle dispense](../README.md)
