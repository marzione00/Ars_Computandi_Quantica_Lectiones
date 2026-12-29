# Modulo 13 · Entanglement come risorsa

[Dispensa italiana](Modulo_13.pdf) · [English edition](Modulo_13_en.pdf) · [Sorgente italiano](../../Sorgenti/Modulo_13.tex) · [English source](../../Sorgenti/Modulo_13_en.tex)

Partendo da due coppie con pesi di Schmidt 0,8 e 0,2, la probabilità di estrarre almeno una coppia di Bell vale 0,32, 0,64 o 0,72 a seconda della misura. Seguiamo i tre protocolli e poi calcoliamo il costo della preparazione inversa su blocchi più lunghi.

Starting with two pairs with Schmidt weights 0.8 and 0.2, the chance of extracting at least one Bell pair is 0.32, 0.64 or 0.72 depending on the measurement. We work through all three protocols and then compute the cost of the reverse preparation on longer blocks.

| Capitolo | Chapter | Pagine / Pages |
| --- | --- | ---: |
| [Unità di entanglement](Modulo_13.pdf#page=2) | [Units of entanglement](Modulo_13_en.pdf#page=2) | 2–17 |
| [Protocolli](Modulo_13.pdf#page=18) | [Protocols](Modulo_13_en.pdf#page=18) | 18–34 |
| [Operazioni locali](Modulo_13.pdf#page=35) | [Local operations](Modulo_13_en.pdf#page=35) | 35–51 |
| [Concentrazione](Modulo_13.pdf#page=52) | [Concentration](Modulo_13_en.pdf#page=52) | 52–68 |
| [Rendimento](Modulo_13.pdf#page=69) | [Yield](Modulo_13_en.pdf#page=69) | 69–85 |
| [Diluizione](Modulo_13.pdf#page=86) | [Dilution](Modulo_13_en.pdf#page=86) | 86–102 |
| [Reversibilità](Modulo_13.pdf#page=103) | [Reversibility](Modulo_13_en.pdf#page=103) | 103–119 |
| [Conversioni](Modulo_13.pdf#page=120) | [Conversions](Modulo_13_en.pdf#page=120) | 120–133 |

La guida alla lettura si trova a pagina 134. A pagina 135 si può scegliere ciascuno degli otto esercizi o aprirne la soluzione. Le fonti si trovano a pagina 136.

The reading guide is on page 134. Page 135 links to all eight exercises and their worked solutions. Page 136 gives sources and conventions.

## Tre percorsi numerici · Three numerical examples

- Nell’[ultimo esercizio del Modulo 12](../Modulo_12/Modulo_12.pdf#page=143) Alice contava gli uni su due copie senza distinguerne le posizioni. Confrontando [il conteggio](Modulo_13.pdf#page=54), [i filtri indipendenti](Modulo_13.pdf#page=51) e [la misura congiunta](Modulo_13.pdf#page=59), la probabilità di ottenere almeno una coppia di Bell passa da 0,32 a 0,64 e infine a 0,72. I filtri danno invece una media di 0,80 ebit perché in 16 blocchi su cento, in media, riescono entrambi.
- In the [last exercise of Module 12](../Modulo_12/Modulo_12_en.pdf#page=143), Alice counted ones across two copies without distinguishing their positions. Comparing [counting](Modulo_13_en.pdf#page=54), [independent filters](Modulo_13_en.pdf#page=51) and [the joint measurement](Modulo_13_en.pdf#page=59), the probability of at least one Bell pair rises from 0.32 to 0.64 and finally to 0.72. The mean yield of the filters is 0.80 ebits because both succeed in 16 out of a hundred blocks on average.
- Su cento copie, la [misura del tipo](Modulo_13.pdf#page=81) fornisce almeno 55 ebit con probabilità 0,95309. Per 56 ebit si scende a 0,91956. Nella [preparazione inversa](Modulo_13.pdf#page=99), passando da 84 a 85 ebit, la fedeltà ottima sale da 0,98802 a 0,99198. A [pagina 117](Modulo_13.pdf#page=117) si vede in quale limite i due tassi coincidono.
- On a hundred copies the [type measurement](Modulo_13_en.pdf#page=81) yields at least 55 ebits with probability 0.95309. Asking for 56 lowers this to 0.91956. In the [reverse preparation](Modulo_13_en.pdf#page=99), going from 84 to 85 ebits raises the optimal fidelity from 0.98802 to 0.99198. [Page 117](Modulo_13_en.pdf#page=117) explains the limit in which the two rates coincide.
- Con la [codifica superdensa](Modulo_13.pdf#page=25), Bob legge due bit per ogni qubit ricevuto. Se la probabilità di [cancellazione segnalata](Modulo_13.pdf#page=130) è 1/4, in [tre invii](Modulo_13.pdf#page=133) legge almeno quattro bit con probabilità 0,84375. Nel [Modulo 14](../Modulo_14/Modulo_14.pdf#page=2) ogni segnale arriva, ma due lettere diverse possono dare lo stesso esito.
- With [superdense coding](Modulo_13_en.pdf#page=25), Bob reads two bits per received qubit. When the [flagged erasure](Modulo_13_en.pdf#page=130) probability is 1/4, the probability of reading at least four bits in [three transmissions](Modulo_13_en.pdf#page=133) is 0.84375. In [Module 14](../Modulo_14/Modulo_14_en.pdf#page=2), every signal arrives, but two distinct letters may give the same outcome.

[Verifica numerica](verifica.py) · [Corso](../../README.md)

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
