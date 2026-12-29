# Modulo 22 · Modelli generativi quantistici

[Dispensa italiana](Modulo_22.pdf) · [English edition](Modulo_22_en.pdf) · [Sorgente italiano](../../Sorgenti/Modulo_22.tex) · [English source](../../Sorgenti/Modulo_22_en.tex)

[Notebook italiano](Modulo_22.ipynb) · [English notebook](Modulo_22_en.ipynb) · [Verifiche numeriche](verifica.py) · [Generatore di Born](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#lezione/M22.05) · [Confronto fra misure](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#lezione/M22.24)

Nel [Modulo 21](../Modulo_21/README.md) il confronto fra modelli riguardava le decisioni prese su esempi nuovi. Qui chiediamo al modello di generare le osservazioni stesse. In un archivio didattico di mille coppie compaiono 450 volte 00, 50 volte 01, 50 volte 10 e 450 volte 11. Chi leggesse le colonne separatamente troverebbe due bit equi, mentre guardando le coppie si accorgerebbe che i bit concordano nove volte su dieci.

Riproduciamo questa dipendenza con una moneta e un’inversione casuale, un circuito di Born e due modelli termici. Il confronto si svolge in due tempi. Prima applichiamo la stessa misura a tutti i generatori e confrontiamo le frequenze. Poi teniamo fisse due preparazioni con la stessa distribuzione nella base di calcolo e cambiamo la misura che le distingue.

In [Module 21](../Modulo_21/README.md) we compared model decisions on new examples. Here the model generates the observations themselves. A teaching example contains 450 instances of 00, 50 of 01, 50 of 10 and 450 of 11. Each column alone looks like a fair bit, yet the two bits agree nine times out of ten.

We reproduce this dependence with a coin and a random flip, a Born machine and two thermal models. We first apply the same measurement to the generators and compare outcome frequencies. We then fix two preparations with identical computational basis distributions and change the measurement used to tell them apart.

## Percorso di lettura · Reading guide

| Capitolo | Italiano | English | Pagine | Esercizio e soluzione |
| --- | --- | --- | ---: | ---: |
| 01 | Le frequenze delle coppie | Pair frequencies | 2–15 | 14–15 |
| 02 | Il generatore di Born | The Born machine | 16–27 | 26–27 |
| 03 | La verosimiglianza | Likelihood | 28–39 | 38–39 |
| 04 | Il confronto fra distribuzioni | Comparing distributions | 40–54 | 53–54 |
| 05 | Il campionamento | Sampling | 55–66 | 65–66 |
| 06 | I modelli termici | Thermal models | 67–78 | 77–78 |
| 07 | Il campo trasverso | The transverse field | 79–97 | 96–97 |
| 08 | La discriminazione | Discrimination | 98–117 | 116–117 |

Le pagine 118–120 raccolgono la guida, i collegamenti agli esercizi e alle soluzioni e le fonti. Gli angoli sono in radianti. Le perdite logaritmiche usano il logaritmo naturale.

Pages 118–120 contain the reading guide, links to exercises and solutions, and references. Angles are in radians. Logarithmic losses use natural logarithms.

## Esperimenti riproducibili · Reproducible experiments

I notebook sono autonomi e richiedono Python 3 e NumPy. I dati sono ipotetici e i conteggi del capitolo 5 sono simulati su un computer classico. Per ripetere le verifiche dalla radice della repository eseguire i comandi seguenti.

Both notebooks are self-contained and require Python 3 and NumPy. Data are hypothetical and the counts in Chapter 5 are simulated on a classical computer. Run these commands from the repository root.

```bash
python3 -m pip install numpy
python3 Slide/Modulo_22/verifica.py
```

### Campionamento e gradienti · Sampling and gradients

Nel circuito il primo filo è il controllo della CNOT e il bit più significativo. Indichiamo con q la probabilità di disaccordo. Per q = 0,1 la legge del circuito coincide con il bersaglio. Per q = 0,5 la variazione totale vale 0,40 e la MMD al quadrato con il kernel di uguaglianza vale 0,16. Il gradiente si ricava traslando le probabilità prima di derivare la perdita quadratica. Il programma controlla il risultato con differenze centrate.

In the circuit the first wire controls the CNOT and carries the most significant bit. Let q be the mismatch probability. At q = 0.1 the circuit matches the target. At q = 0.5 total variation is 0.40 and squared MMD for the equality kernel is 0.16. Shift the probabilities before applying the chain rule to the quadratic loss. The program checks the gradient by centered differences.

| Seme PCG64 / Seed | Esperimento / Experiment | Risultato / Result |
| ---: | --- | --- |
| 2200 | 400 letture / shots | 170, 18, 25, 187 |
| 2201 | 20 000 istogrammi / histograms, 400 letture / shots | Media / mean MMD² ≈ 0.001485 (plug-in), 0.000010 (unbiased) |
| 2202 | 20 000 gradienti / gradients, 3 × 400 letture / shots | media / mean ≈ 0.130025, scarto tipo / SD ≈ 0.018802 |

Per il seme 2201 i valori riportati sono medie campionarie. Le corrispondenti attese esatte sono 0,001475 e zero. La correzione elimina le coppie di indici identici dal termine di collisione del generatore, mantenendo fisso il bersaglio. Il seme 2202 riguarda una singola funzione valutata sempre allo stesso angolo π/3.

For seed 2201 the reported values are sample averages. The exact expectations are 0.001475 and zero. The correction removes identical index pairs from the generator collision term while keeping the target fixed. Seed 2202 concerns repeated evaluations at a single angle of π/3.

### Equilibrio e misura · Equilibrium and measurement

Il programma diagonalizza l’hamiltoniana e confronta la matrice di Gibbs con la formula ottenuta separando le potenze pari e dispari. Verifica anche la derivata della magnetizzazione rispetto al campo longitudinale e calcola lo spettro della differenza fra stato puro e miscela.

The program diagonalizes the Hamiltonian and compares the Gibbs matrix with the formula obtained by separating even and odd powers. It also checks the magnetization derivative with respect to the longitudinal field and computes the spectrum of the difference between the pure state and the mixture.

| Misura su una copia / Single-copy measurement | Successo / Success, q = 0.1 |
| --- | ---: |
| Base di calcolo / Computational basis | 0.50000 |
| Parità in X / X parity | 0.75000 |
| Entrambi i segni in X / Both X signs | 0.77500 |
| Circuito inverso / Inverse circuit | 0.79500 |
| Misura di Helstrom / Helstrom measurement | 0.80528 |

La tabella confronta due stati equiprobabili. L’ultimo esercizio porta q a zero e prepara il passaggio allo studio di più copie della stessa sorgente.

The table compares two equally likely states. The last exercise sets q to zero and prepares the transition to multiple copies of the same source.

## Fonti · References

- J.-G. Liu, L. Wang [Differentiable Learning of Quantum Circuit Born Machine](https://arxiv.org/abs/1804.04168)
- A. Gretton et al. [A Kernel Two-Sample Test](https://jmlr.org/papers/v13/gretton12a.html)
- M. Schuld et al. [Evaluating analytic gradients on quantum hardware](https://arxiv.org/abs/1811.11184)
- M. H. Amin et al. [Quantum Boltzmann Machine](https://arxiv.org/abs/1601.02036)
- I. Goodfellow et al. [Generative Adversarial Networks](https://arxiv.org/abs/1406.2661)
- S. Lloyd, C. Weedbrook [Quantum generative adversarial learning](https://arxiv.org/abs/1804.09139)
- S. M. Barnett, S. Croke [Quantum state discrimination](https://arxiv.org/abs/0810.1970)

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

[Corso](../../README.md) · [Moduli](../README.md) · [Sorgenti](../../Sorgenti/README.md)
