# Modulo 03 · Circuiti quantistici

[Corso](../../README.md) · [Dispensa completa](Modulo_03.pdf) · [LaTeX Beamer](../../Sorgenti/Modulo_03.tex) · [Compilazione](../../Sorgenti/README.md) · [English slides](Modulo_03_en.pdf) · [English TeX](../../Sorgenti/Modulo_03_en.tex)

Nel primo circuito il qubit attraversa X e poi H. La matrice del programma è HX. Lo stesso ordine di lettura permette di seguire la preparazione di una coppia di Bell, il calcolo reversibile di AND e le interrogazioni di un oracolo.

L’[indice generale](Modulo_03.pdf#page=2) collega nove capitoli e tre appendici. Le tabelle riportano i 15 argomenti del sito e le pagine corrispondenti. Se il visualizzatore apre la copertina, inserisci il numero nel campo della pagina.

## Il circuito di Deutsch

Apri `index.html` nella copia estratta del corso, poi scegli **Modulo 03** e **Problema di Deutsch e oracolo**. Il grafico rappresenta un circuito ideale e calcola le ampiezze nella base 00, 01, 10, 11.

1. Scegli la funzione identità e prepara l’ausiliario in |−⟩ prima dell’oracolo.
2. Porta il cursore al passo 1. Segui i segni delle quattro ampiezze fino al passo 3. La misura del primo filo restituisce 1 con certezza.
3. Ripeti con il bersaglio in |+⟩. Lo scambio di due ampiezze uguali lascia il ramo invariato e il primo filo restituisce 0 per tutte le funzioni.

La [pagina 101](Modulo_03.pdf#page=101) presenta il circuito. Le [pagine 161–162](Modulo_03.pdf#page=161) mostrano il calcolo per la preparazione alternativa.

## Porte e interferenza

| Codice | Argomento | Pagine |
| --- | --- | ---: |
| M3.01 | [Lettura ed esecuzione del circuito](Modulo_03.pdf#page=1) | 1–10 |
| M3.02 | [Porte X, Z e Hadamard](Modulo_03.pdf#page=11) | 11–25 |
| M3.03 | [Composizione e operazione inversa](Modulo_03.pdf#page=26) | 26–35 |
| M3.04 | [Fase comune, fase relativa e interferenza](Modulo_03.pdf#page=36) | 36–46 |

## Registri e logica reversibile

| Codice | Argomento | Pagine |
| --- | --- | ---: |
| M3.05 | [Registri a due qubit](Modulo_03.pdf#page=47) | 47–58 |
| M3.06 | [CNOT e preparazione di Bell](Modulo_03.pdf#page=59) | 59–71 |
| M3.07 | [Toffoli e calcolo reversibile di AND](Modulo_03.pdf#page=72) | 72–84 |
| M3.08 | [Toffoli su una sovrapposizione](Modulo_03.pdf#page=85) | 85–93 |

## Deutsch e Deutsch–Jozsa

| Codice | Argomento | Pagine |
| --- | --- | ---: |
| M3.09 | [Problema di Deutsch e oracolo](Modulo_03.pdf#page=94) | 94–114 |
| M3.10 | [Ruolo dell’ausiliario](Modulo_03.pdf#page=115) | 115–118 |
| M3.11 | [Deutsch–Jozsa su più bit](Modulo_03.pdf#page=119) | 119–147 |

## Dimostrazioni ed esempi

| Codice | Argomento | Pagine |
| --- | --- | ---: |
| M3.12 | [Verifiche di reversibilità](Modulo_03.pdf#page=148) | 148–154 |
| M3.13 | [Preparazioni alternative e ritorno di fase](Modulo_03.pdf#page=155) | 155–170 |
| M3.14 | [Calcolo, fase e ripristino](Modulo_03.pdf#page=171) | 171–176 |

## Fonti e convenzioni

| Codice | Argomento | Pagine |
| --- | --- | ---: |
| M3.15 | [Bibliografia e convenzioni](Modulo_03.pdf#page=177) | 177 |

## Verifiche numeriche

Il programma [verifica.py](verifica.py) controlla l’ordine delle porte, lo stato ridotto della coppia di Bell, le due tabelle di pagina 120 e la fase relativa dell’esempio di pagina 166. Eseguire `python3 verifica.py` con Python 3.10 o successivo e NumPy.

Run `python3 verifica.py` with Python 3.10 or later and NumPy to check gate order, the reduced Bell state, the two truth tables and the relative phase.

## Materiali collegati

[Modulo 02 · Fondamenti matematici](../Modulo_02/README.md) · [Modulo 04 · Bernstein–Vazirani e Simon](../Modulo_04/README.md)

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it)
