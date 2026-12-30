# Modulo 19 · Kernel quantistici e apprendimento non supervisionato

[Dispensa italiana](Modulo_19.pdf) · [English edition](Modulo_19_en.pdf) · [Sorgente italiano](../../Sorgenti/Modulo_19.tex) · [English source](../../Sorgenti/Modulo_19_en.tex)

[Notebook italiano](Modulo_19.ipynb) · [English notebook](Modulo_19_en.ipynb) · [Verifiche numeriche](verifica.py) · [Confronto delle previsioni](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#lezione/M19.09) · [Partizioni del quadrato](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#lezione/M19.18)

L’esercizio a pagina 117 del [Modulo 18](../Modulo_18/README.md) ci ha lasciato la prima riga della matrice di Gram, (1, 1/2, 1/2, 1/4). Completando la matrice scopriamo che la parità è la direzione di peso minore. È proprio lungo questa direzione che la regressione ricostruisce il punteggio del circuito e la macchina a vettori di supporto separa le classi.

Nella seconda parte togliamo le etichette e conserviamo i punti. Fra le sette partizioni in due gruppi, quella che riunisce i vertici dello stesso segno ha il costo più alto nel piano degli ingressi. Il calcolo delle componenti principali permette di ritrovare la stessa difficoltà sotto un altro aspetto. Dopo il centraggio, la parità spiega appena un settimo della varianza nello spazio del kernel di fedeltà a 45°.

The exercise on page 117 of [Module 18](../Modulo_18/README.md) gave us the first row of the Gram matrix, (1, 1/2, 1/2, 1/4). Completing the matrix reveals that parity has the smallest eigenvalue. Along precisely this direction, regression recovers the circuit score and the support vector machine separates the classes.

In the second part we keep the points and remove the labels. Of the seven partitions into two groups, the one that puts vertices with the same label together has the largest cost in the input plane. Principal component analysis reveals another aspect of the same difficulty. After centering, parity accounts for just one seventh of the variance in the fidelity feature space at 45°.

## Percorso di lettura · Reading guide

| Capitolo | Italiano | English | Pagine | Esercizio e soluzione |
| --- | --- | --- | ---: | ---: |
| 01 | Il kernel di fedeltà | The fidelity kernel | 2–15 | 14–15 |
| 02 | Lo spettro della matrice di Gram | The Gram matrix spectrum | 16–27 | 26–27 |
| 03 | La regressione con kernel | Kernel ridge regression | 28–39 | 38–39 |
| 04 | Il margine di separazione | The classification margin | 40–54 | 53–54 |
| 05 | Le misure finite | Finite sampling | 55–66 | 65–66 |
| 06 | La geometria dei gruppi | Cluster geometry | 67–78 | 77–78 |
| 07 | Le componenti principali | Principal components | 79–97 | 96–97 |
| 08 | L’accesso quantistico ai dati | Quantum access to data | 98–117 | 116–117 |

Le pagine 115–117 introducono il primo aggiornamento dell’angolo del circuito, da cui riparte il Modulo 20. Alle pagine 118–120 si trovano la guida di lettura, i collegamenti agli esercizi e alle soluzioni e la bibliografia.

Pages 115–117 introduce the first update of the circuit angle, the starting point for Module 20. Pages 118–120 contain a reading guide, links to exercises and solutions, and references.

## Esperimenti numerici · Numerical experiments

Le due edizioni dei notebook sono autonome. Per riprodurre le verifiche dalla radice della repository usare Python 3 e NumPy. Le simulazioni assumono operazioni ideali su un computer classico.

Both notebooks are self-contained. Run the checks from the repository root with Python 3 and NumPy. All simulations assume ideal operations on a classical computer.

```bash
python3 Slide/Modulo_19/verifica.py
```

Con θ = π/4 e penalità λ = 1/4 sulla somma dei quadrati, la soluzione sui vertici ha coefficienti 2y. La dimostrazione di pagina 36 vale sull’intero quadrato. Il notebook controlla l’identità su 441 ingressi per tre angoli, adattando la penalità come a pagina 39. Nel punto di coordinate 1/2 e 1/2 il kernel di fedeltà e il circuito danno circa 0,14645. Sostituendo il kernel gaussiano di pagina 51 si conservano i sedici elementi della matrice di addestramento e la previsione sale a circa 0,15733.

With θ = π/4 and penalty λ = 1/4 on the sum of squares, the vertex fit has coefficients 2y. The proof on page 36 covers the entire square. The notebook checks the identity at 441 inputs for three angles, adjusting the penalty as on page 39. At (1/2, 1/2) the fidelity kernel and the circuit give approximately 0.14645. The Gaussian kernel on page 51 preserves all sixteen entries of the training matrix and raises the prediction to approximately 0.15733.

### Prova indipendente · Independent test

Riprendiamo i campioni rumorosi del [Modulo 17](../Modulo_17/README.md) con semi PCG64 da 2026 a 2045. In ogni replica generiamo 400 punti uniformi nel quadrato e invertiamo le etichette con probabilità 0,1. Con θ = π/4 fisso stimiamo i coefficienti su 240 punti. Scegliamo la penalità fra 0,001, 0,01, 0,1, 1 e 10 massimizzando l’accuratezza su altri 80 punti e preferendo il valore minore in caso di parità. Sugli ultimi 80 punti, riservati alla prova, l’accuratezza media delle venti repliche è dell’83% e l’errore quadratico medio sui punteggi è circa 0,68612. La verifica confronta il calcolo duale con le nove caratteristiche reali. Il risultato dipende dalla distribuzione e dalla scelta del modello. Per questi dati il kernel ammette una formula classica esatta.

We reuse the noisy samples from [Module 17](../Modulo_17/README.md) with PCG64 seeds 2026 through 2045. Each run draws 400 uniform points in the square and flips labels independently with probability 0.1. With θ fixed at π/4, we fit on 240 points. We choose among penalties 0.001, 0.01, 0.1, 1, and 10 by maximizing accuracy on another 80 points, favoring the smaller penalty in a tie. On the final 80 held-out points, the twenty runs give mean accuracy of 83% and mean squared score error of approximately 0.68612. We compare the dual calculation with the nine explicit real features. The result depends on the distribution and model choice. For these data the kernel has an exact classical formula.

> **Confronto fra i Moduli 19 e 21.** Il kernel di fedeltà riconosce 1.328 punti su 1.600. Sulle stesse previsioni il Modulo 19 calcola la media dei quadrati degli scarti, pari a circa 0,68612. La tabella di [pagina 82 del Modulo 21](../Modulo_21/Modulo_21.pdf#page=82) usa metà di quella media, cioè 0,34306. Il [controllo numerico](../../strumenti/verifica_qml.py) confronta le venti repliche singolarmente.
>
> **Comparing Modules 19 and 21.** The fidelity kernel correctly classifies 1,328 of 1,600 points. On the same predictions, Module 19 reports a mean squared error of about 0.68612. The table on [page 82 of Module 21](../Modulo_21/Modulo_21_en.pdf#page=82) uses half that mean, 0.34306. The [numerical check](../../strumenti/verifica_qml.py) compares all twenty runs individually.

## Riferimenti · References

- M. Schuld, [Supervised quantum machine learning models are kernel methods](https://arxiv.org/abs/2101.11020).
- V. Havlíček et al., [Supervised learning with quantum enhanced feature spaces](https://arxiv.org/abs/1804.11326).
- C. Cortes, V. Vapnik, [Support-Vector Networks](https://doi.org/10.1007/BF00994018).
- S. Thanasilp, S. Wang, M. Cerezo, Z. Holmes, [Exponential concentration in quantum kernel methods](https://arxiv.org/abs/2208.11060).
- S. P. Lloyd, [Least Squares Quantization in PCM](https://www.stat.cmu.edu/~rnugent/PCMI2016/papers/LloydKMeans.pdf).
- B. Schölkopf, A. Smola, K.-R. Müller, [Nonlinear Component Analysis as a Kernel Eigenvalue Problem](https://alex.smola.org/papers/1998/SchSmoMul98.pdf).
- S. Lloyd, M. Mohseni, P. Rebentrost, [Quantum principal component analysis](https://arxiv.org/abs/1307.0401).
- I. Kerenidis, J. Landman, A. Luongo, A. Prakash, [q-means: A quantum algorithm for unsupervised machine learning](https://arxiv.org/abs/1812.03584).

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

[Corso](../../README.md) · [Moduli](../README.md) · [Sorgenti](../../Sorgenti/README.md)
