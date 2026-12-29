# Modulo 12 · Tipicità e compressione di Schumacher

[Dispensa italiana](Modulo_12.pdf) · [English edition](Modulo_12_en.pdf) · [Sorgente italiano](../../Sorgenti/Modulo_12.tex) · [English source](../../Sorgenti/Modulo_12_en.tex)

Alice dispone di un solo bit per descrivere due lanci. Se conserva il secondo risultato e Bob antepone uno zero, i due ricostruiscono l’intera coppia nell’80% dei casi. Ritroviamo le stesse probabilità fra gli autovalori di uno stato quantistico e le usiamo per scegliere il sottospazio da conservare. Il codice di Schumacher deve preservare anche la fase relativa delle ampiezze e le correlazioni con un registro esterno.

Alice has one bit to describe two tosses. If she stores the second outcome and Bob puts a zero in front of it, they recover the entire pair 80% of the time. The same probabilities appear as eigenvalues of a quantum state and guide the choice of subspace to retain. Schumacher compression must also preserve the relative phase of the amplitudes and the correlations with an external register.

| Capitolo | Chapter | Pagine / Pages |
| --- | --- | ---: |
| [Codici a blocchi](Modulo_12.pdf#page=2) | [Block codes](Modulo_12_en.pdf#page=2) | 2–18 |
| [Tipicità](Modulo_12.pdf#page=19) | [Typicality](Modulo_12_en.pdf#page=19) | 19–36 |
| [Compressione classica](Modulo_12.pdf#page=37) | [Classical compression](Modulo_12_en.pdf#page=37) | 37–54 |
| [Sorgenti quantistiche](Modulo_12.pdf#page=55) | [Quantum sources](Modulo_12_en.pdf#page=55) | 55–72 |
| [Sottospazi tipici](Modulo_12.pdf#page=73) | [Typical subspaces](Modulo_12_en.pdf#page=73) | 73–90 |
| [Codifica e fedeltà](Modulo_12.pdf#page=91) | [Encoding and fidelity](Modulo_12_en.pdf#page=91) | 91–108 |
| [Teorema di Schumacher](Modulo_12.pdf#page=109) | [Schumacher’s theorem](Modulo_12_en.pdf#page=109) | 109–126 |
| [Casi di studio](Modulo_12.pdf#page=127) | [Case studies](Modulo_12_en.pdf#page=127) | 127–143 |

La guida alla lettura si trova a pagina 144. A pagina 145 si può scegliere ciascuno degli otto esercizi o aprirne la soluzione. Le fonti si trovano a pagina 146.

The reading guide is on page 144. Page 145 links to all eight exercises and their worked solutions. Page 146 gives sources and conventions.

## Tre percorsi numerici · Three numerical examples

- Alla [fine del Modulo 11](../Modulo_11/Modulo_11.pdf#page=174), tre direzioni raccoglievano il 96% del peso. A [pagina 2](Modulo_12.pdf#page=2) ne conserviamo due e scendiamo all’80%. A [pagina 67](Modulo_12.pdf#page=67) i quattro pesi ricompaiono nello spettro di due emissioni indipendenti.
- At the [end of Module 11](../Modulo_11/Modulo_11_en.pdf#page=174), three directions carried 96% of the weight. On [page 2](Modulo_12_en.pdf#page=2) we keep two and retain 80%. On [page 67](Modulo_12_en.pdf#page=67) the four weights reappear in the spectrum of two independent emissions.
- Con lo stesso codice a tre direzioni, il [test con il riferimento](Modulo_12.pdf#page=102) dà 0,9216 e il [test sul solo segnale](Modulo_12.pdf#page=103) dà 0,9472. Nel secondo caso la sostituzione del segnale scartato aggiunge 0,04 × 0,64 = 0,0256 alla fedeltà.
- For the same three-direction code the [test with the reference](Modulo_12_en.pdf#page=102) gives 0.9216 and the [signal-only test](Modulo_12_en.pdf#page=103) gives 0.9472. In the latter test the replacement for the discarded signal adds 0.04 × 0.64 = 0.0256 to the fidelity.
- Nell’[esercizio 8](Modulo_12.pdf#page=142) Alice conta gli uni senza rilevarne la posizione. La [coppia di Bell logica](Modulo_12.pdf#page=143) ottenuta con probabilità 0,32 è il punto di partenza del [Modulo 13](../Modulo_13/Modulo_13.pdf#page=2).
- In [Exercise 8](Modulo_12_en.pdf#page=142) Alice counts the ones without learning their positions. The [logical Bell pair](Modulo_12_en.pdf#page=143) obtained with probability 0.32 is the starting point of [Module 13](../Modulo_13/Modulo_13_en.pdf#page=2).

[Verifica numerica](verifica.py) · [Corso](../../README.md)

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
