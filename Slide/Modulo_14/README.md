# Modulo 14 · Messaggi classici su canali quantistici

[Dispensa italiana](Modulo_14.pdf) · [English edition](Modulo_14_en.pdf) · [Sorgente italiano](../../Sorgenti/Modulo_14.tex) · [English source](../../Sorgenti/Modulo_14_en.tex)

Nell’esempio iniziale Alice sceglie con uguale probabilità fra due stati puri e Bob può riconoscere in media nove lettere su dieci e ricavare 0,531 bit per uso. Partiamo dai conteggi di questa misura e seguiamo le stesse lettere fino al teorema HSW, che stabilisce quali tassi si possono raggiungere codificando intere parole. Con il codice di parità e le cancellazioni su cento invii esaminiamo poi quanto conta la lunghezza del blocco e quanto si guadagna condividendo entanglement.

When Alice chooses between two equally likely pure states in our example, Bob can identify nine letters out of ten on average and gain 0.531 bits per use. We start with the counts from this measurement and follow the same letters to the HSW theorem, which tells us what rates we can achieve by encoding whole words. A parity code and erasures over a hundred transmissions illustrate the effects of block length and the gains from shared entanglement.

| Capitolo | Chapter | Pagine / Pages |
| --- | --- | ---: |
| [Lettura individuale](Modulo_14.pdf#page=2) | [Individual readout](Modulo_14_en.pdf#page=2) | 2–19 |
| [Quantità di Holevo](Modulo_14.pdf#page=20) | [Holevo information](Modulo_14_en.pdf#page=20) | 20–38 |
| [Codici a blocchi](Modulo_14.pdf#page=39) | [Block codes](Modulo_14_en.pdf#page=39) | 39–57 |
| [Impacchettamento](Modulo_14.pdf#page=58) | [Packing](Modulo_14_en.pdf#page=58) | 58–76 |
| [Teorema HSW](Modulo_14.pdf#page=77) | [HSW theorem](Modulo_14_en.pdf#page=77) | 77–95 |
| [Capacità classica](Modulo_14.pdf#page=96) | [Classical capacity](Modulo_14_en.pdf#page=96) | 96–114 |
| [Entanglement condiviso](Modulo_14.pdf#page=115) | [Shared entanglement](Modulo_14_en.pdf#page=115) | 115–133 |
| [Casi di studio](Modulo_14.pdf#page=134) | [Case studies](Modulo_14_en.pdf#page=134) | 134–151 |

La guida alla lettura si trova a pagina 152. A pagina 153 si può scegliere ciascuno degli otto esercizi o aprirne la soluzione. Le fonti si trovano a pagina 154.

The reading guide is on page 152. Page 153 links to all eight exercises and their worked solutions. Page 154 gives sources and conventions.

## Tre percorsi numerici · Three numerical examples

- Su mille invii, dalla [misura nella base Z](Modulo_14.pdf#page=10) alla [misura di Helstrom](Modulo_14.pdf#page=14) le risposte corrette attese salgono da 820 a 900 e l’informazione mutua passa da 0,43304 a 0,53100 bit per uso. Per le stesse due lettere la [quantità di Holevo](Modulo_14.pdf#page=28) vale circa 0,72193 bit. Con una misura congiunta su [mille segnali](Modulo_14.pdf#page=89) si possono trasmettere 600 bit con errore medio inferiore al 3,3375%.
- Over a thousand transmissions, switching from the [Z basis](Modulo_14_en.pdf#page=10) to the [Helstrom measurement](Modulo_14_en.pdf#page=14) raises the expected number of correct answers from 820 to 900 and the mutual information from 0.43304 to 0.53100 bits per use. The [Holevo information](Modulo_14_en.pdf#page=28) for the same two letters is about 0.72193 bits. A joint measurement on [a thousand signals](Modulo_14_en.pdf#page=89) allows Alice to send 600 bits with an average error probability below 3.3375%.
- Se ogni qubit si perde indipendentemente con probabilità 1/4, ne arrivano almeno due su tre con probabilità 0,84375. Nel [Modulo 13](../Modulo_13/Modulo_13.pdf#page=133) bastavano per leggere almeno quattro bit con la codifica superdensa. Qui, grazie al [bit di parità](Modulo_14.pdf#page=111), bastano per ricostruire con certezza un messaggio di due bit. Se Bob [deve dare una risposta](Modulo_14.pdf#page=112) anche quando riceve un solo qubit o nessuno, la probabilità complessiva di errore è 21/256.
- If each qubit is lost independently with probability 1/4, at least two out of three arrive with probability 0.84375. In [Module 13](../Modulo_13/Modulo_13_en.pdf#page=133) this was enough to read at least four bits using superdense coding. Here the [parity bit](Modulo_14_en.pdf#page=111) lets Bob recover a two-bit message with certainty from any two arrivals. If Bob [must give an answer](Modulo_14_en.pdf#page=112) even when one or no qubits arrive, the overall error probability is 21/256.
- Sullo stesso canale, la [capacità classica](Modulo_14.pdf#page=109) è 0,75 bit per uso e sale a 1,5 bit con [entanglement condiviso](Modulo_14.pdf#page=122). Torniamo ora alle due lettere ortogonali equiprobabili, senza assistenza. A ogni uso [Bob e l’ambiente](Modulo_14.pdf#page=149) ricavano in media 0,75 e 0,25 bit rispettivamente. Il [Modulo 15](../Modulo_15/Modulo_15.pdf#page=2) riprende il conto su cento invii.
- On the same channel, [classical capacity](Modulo_14_en.pdf#page=109) is 0.75 bits per use and rises to 1.5 bits with [shared entanglement](Modulo_14_en.pdf#page=122). Now return to two equally likely orthogonal letters without assistance. On average, [Bob and the environment](Modulo_14_en.pdf#page=149) gain 0.75 and 0.25 bits per use, respectively. [Module 15](../Modulo_15/Modulo_15_en.pdf#page=2) follows the signals over a hundred transmissions.


[Verifica numerica](verifica.py) · [Corso](../../README.md)

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
