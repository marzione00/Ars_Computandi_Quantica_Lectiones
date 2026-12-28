# Modulo 11 · Entropia, correlazioni e recupero

[Dispensa italiana](Modulo_11.pdf) · [English edition](Modulo_11_en.pdf) · [Sorgente italiano](../../Sorgenti/Modulo_11.tex) · [English source](../../Sorgenti/Modulo_11_en.tex)

Quando Bob riceve un secondo registro, la variazione dell’entropia dipende da come è stata preparata la coppia. Partiamo dai conteggi di un canale binario e passiamo allo spettro di una matrice densità. Per tre coppie con gli stessi stati ridotti troviamo entropie condizionate di +1, 0 e −1 bit. Studiamo poi quanta informazione si perde scartando un registro e in quali casi la mappa di Petz consente di ricostruire lo stato congiunto.

When Bob receives a second register, the change in entropy depends on how the pair was prepared. We start with the counts from a binary channel and turn to the spectrum of a density matrix. For three pairs with identical reduced states we find conditional entropies of +1, 0 and −1 bits. We then study the information lost when a register is discarded and the conditions under which the Petz map can recover the joint state.

| Capitolo | Chapter | Pagine / Pages |
| --- | --- | ---: |
| [Entropia di Shannon](Modulo_11.pdf#page=2) | [Shannon entropy](Modulo_11_en.pdf#page=2) | 2–22 |
| [Informazione classica](Modulo_11.pdf#page=23) | [Classical information](Modulo_11_en.pdf#page=23) | 23–44 |
| [Entropia di von Neumann](Modulo_11.pdf#page=45) | [Von Neumann entropy](Modulo_11_en.pdf#page=45) | 45–66 |
| [Entropia condizionata](Modulo_11.pdf#page=67) | [Conditional entropy](Modulo_11_en.pdf#page=67) | 67–88 |
| [Correlazioni e informazione mutua](Modulo_11.pdf#page=89) | [Correlations and mutual information](Modulo_11_en.pdf#page=89) | 89–110 |
| [Entropia relativa](Modulo_11.pdf#page=111) | [Relative entropy](Modulo_11_en.pdf#page=111) | 111–132 |
| [Subadditività forte](Modulo_11.pdf#page=133) | [Strong subadditivity](Modulo_11_en.pdf#page=133) | 133–154 |
| [Recupero di Petz](Modulo_11.pdf#page=155) | [Petz recovery](Modulo_11_en.pdf#page=155) | 155–173 |

La guida alla lettura si trova a pagina 174. A pagina 175 si può scegliere ciascuno degli otto esercizi o aprirne la soluzione. Le fonti si trovano a pagina 176.

The reading guide is on page 174. Page 175 links to all eight exercises and their worked solutions. Page 176 gives sources and conventions.

## Tre percorsi numerici · Three numerical examples

- I pesi 0,625 e 0,375 della [memoria del Modulo 10](../Modulo_10/Modulo_10.pdf#page=141) danno [0,954434 bit di entropia](Modulo_11.pdf#page=12). A [pagina 106](Modulo_11.pdf#page=106) la stessa entropia compare nel calcolo dell’informazione coerente, che per la sonda di Bell vale circa −0,41087 bit.
- The weights 0.625 and 0.375 of the [memory in Module 10](../Modulo_10/Modulo_10_en.pdf#page=141) give [0.954434 bits of entropy](Modulo_11_en.pdf#page=12). On [page 106](Modulo_11_en.pdf#page=106) the same entropy enters the coherent information, about −0.41087 bits for the Bell probe.
- Il [canale binario](Modulo_11.pdf#page=23) e la [misura di Helstrom](Modulo_11.pdf#page=98) danno entrambi 450 risposte corrette e 50 errori per lettera. Il confronto fra [segnali puri](Modulo_11.pdf#page=99) e [stati diagonali](Modulo_11.pdf#page=100) mostra perché i conteggi da soli non determinano la quantità di Holevo.
- The [binary channel](Modulo_11_en.pdf#page=23) and the [Helstrom measurement](Modulo_11_en.pdf#page=98) both give 450 correct decisions and 50 errors per letter. Comparing [pure signals](Modulo_11_en.pdf#page=99) with [diagonal states](Modulo_11_en.pdf#page=100) shows why counts alone do not determine the Holevo quantity.
- Per [due emissioni indipendenti](Modulo_11.pdf#page=174), tre direzioni raccolgono il 96% del peso. All’inizio del [Modulo 12](../Modulo_12/Modulo_12.pdf#page=2) conserviamo soltanto due direzioni e il peso scende all’80%.
- For [two independent emissions](Modulo_11_en.pdf#page=174), three directions carry 96% of the weight. At the start of [Module 12](../Modulo_12/Modulo_12_en.pdf#page=2) we keep only two directions and retain 80%.

[Verifica numerica](verifica.py) · [Corso](../../README.md)

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
