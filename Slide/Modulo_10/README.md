# Modulo 10 · Canali quantistici, ambiente e purificazione

[Dispensa italiana](Modulo_10.pdf) · [English edition](Modulo_10_en.pdf) · [Sorgente italiano](../../Sorgenti/Modulo_10.tex) · [English source](../../Sorgenti/Modulo_10_en.tex)

Alice prepara un qubit e lo lascia interagire con un ambiente. Seguiamo la stessa eccitazione attraverso gli operatori di Kraus, la matrice di Choi e il circuito a due fili. La misura di Bell ci permette infine di valutare la memoria.

Alice prepares a qubit and lets it interact with an environment. We follow the same excitation through Kraus operators, the Choi matrix, and a two-wire circuit. A final Bell measurement lets us assess the memory.

| Capitolo | Chapter | Pagine / Pages |
| --- | --- | ---: |
| [Sistema e ambiente](Modulo_10.pdf#page=2) | [System and environment](Modulo_10_en.pdf#page=2) | 2–18 |
| [Operatori di Kraus](Modulo_10.pdf#page=19) | [Kraus operators](Modulo_10_en.pdf#page=19) | 19–36 |
| [Positività completa](Modulo_10.pdf#page=37) | [Complete positivity](Modulo_10_en.pdf#page=37) | 37–54 |
| [Matrice di Choi](Modulo_10.pdf#page=55) | [The Choi matrix](Modulo_10_en.pdf#page=55) | 55–72 |
| [Purificazione](Modulo_10.pdf#page=73) | [Purification](Modulo_10_en.pdf#page=73) | 73–90 |
| [Dilatazione isometrica](Modulo_10.pdf#page=91) | [Isometric dilation](Modulo_10_en.pdf#page=91) | 91–108 |
| [Canale complementare](Modulo_10.pdf#page=109) | [Complementary channel](Modulo_10_en.pdf#page=109) | 109–126 |
| [Fedeltà di un canale](Modulo_10.pdf#page=127) | [Channel fidelity](Modulo_10_en.pdf#page=127) | 127–141 |

La guida alla lettura si trova a pagina 142. A pagina 143 si può scegliere ciascuno degli otto esercizi o aprirne la soluzione. Le fonti si trovano a pagina 144.

The reading guide is on page 142. Page 143 links to all eight exercises and their worked solutions. Page 144 gives sources and conventions.

## Due percorsi numerici · Two numerical examples

- Nella [soluzione 1](Modulo_10.pdf#page=18) il decadimento porta la probabilità di leggere il segno positivo in X a 0,884. Nella [soluzione 6](Modulo_10.pdf#page=108) un errore nel messaggio di correzione dà la stessa probabilità. Misurando in Z possiamo distinguere le due uscite, perché la probabilità di uno è rispettivamente 0,4096 e 0,64.
- In [Solution 1](Modulo_10_en.pdf#page=18) damping brings the probability of a plus outcome in X to 0.884. In [Solution 6](Modulo_10_en.pdf#page=108) errors in the correction message give the same probability. A Z measurement distinguishes the distributions, since the probabilities of one are 0.4096 and 0.64, respectively.
- A [pagina 72](Modulo_10.pdf#page=72) la matrice di Choi ha autovalori non nulli 1,25 e 0,75. A [pagina 141](Modulo_10.pdf#page=141) dividiamo per due per ottenere i pesi 0,625 e 0,375 dello stato della coppia, da cui parte il [Modulo 11](../Modulo_11/Modulo_11.pdf#page=2).
- On [page 72](Modulo_10_en.pdf#page=72) the nonzero Choi eigenvalues are 1.25 and 0.75. On [page 141](Modulo_10_en.pdf#page=141) we divide by two to obtain the weights 0.625 and 0.375 of the pair state used at the start of [Module 11](../Modulo_11/Modulo_11_en.pdf#page=2).

[Verifica numerica](verifica.py) · [Corso](../../README.md)

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
