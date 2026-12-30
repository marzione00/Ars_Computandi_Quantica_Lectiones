# Modulo 21 · Addestrabilità e generalizzazione

[Dispensa italiana](Modulo_21.pdf) · [English edition](Modulo_21_en.pdf) · [Sorgente italiano](../../Sorgenti/Modulo_21.tex) · [English source](../../Sorgenti/Modulo_21_en.tex)

[Notebook italiano](Modulo_21.ipynb) · [English notebook](Modulo_21_en.ipynb) · [Verifiche numeriche](verifica.py) · [Varianza del gradiente](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#lezione/M21.07) · [Soglia di classificazione su Iris](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#lezione/M21.24)

Nell’ultimo esercizio del [Modulo 20](../Modulo_20/README.md) due medie, 0,51 e 0,49, determinano una derivata di 0,01. Se prepariamo 400 volte ciascuno dei due circuiti, in circa il 35,66% delle prove la stima avrà segno opposto. Partiamo dai singoli conteggi e teniamo fissi gli angoli, poi ripetiamo l’esperimento cambiando l’inizializzazione. In questo modo possiamo distinguere la difficoltà di misurare una pendenza dalla tendenza delle pendenze stesse a concentrarsi intorno allo zero.

Quando passiamo dai circuiti ai dati, una buona previsione sugli esempi di addestramento lascia aperta la questione del rischio su osservazioni nuove. Confrontiamo gli stessi sei metodi sugli stessi venti campioni del quadrato e seguiamo il contributo di ogni osservazione fino alla decisione su un fiore di Iris. Le pagine 118–120 raccolgono la guida, l’indice delle soluzioni e i riferimenti principali.

In the last exercise of [Module 20](../Modulo_20/README.md), two means of 0.51 and 0.49 give a derivative of 0.01. With 400 preparations per circuit, the estimate has the opposite sign in about 35.66% of trials. We first keep the angles fixed and work from individual counts. We then repeat the experiment across initializations to separate measurement uncertainty from the concentration of derivatives around zero.

To study prediction on new observations, we compare six methods on the same twenty samples from the square. In the final chapter, we trace the prediction for a single iris back to the contributions from all sixty training flowers. Pages 118–120 contain a reading guide, the solution index and key references.

## Percorso di lettura · Reading guide

| Capitolo | Italiano | English | Pagine | Esercizio e soluzione |
| --- | --- | --- | ---: | ---: |
| 01 | La precisione delle misure | Measurement precision | 2–15 | 14–15 |
| 02 | La concentrazione dei gradienti | Gradient concentration | 16–27 | 26–27 |
| 03 | La variabilità delle stime | Variability of estimates | 28–39 | 38–39 |
| 04 | La concentrazione dei kernel | Kernel concentration | 40–54 | 53–54 |
| 05 | Il rischio su dati nuovi | Risk on new data | 55–66 | 65–66 |
| 06 | Il confronto sul quadrato | Comparing models on the square | 67–78 | 77–78 |
| 07 | Le differenze fra modelli | Differences between models | 79–97 | 96–97 |
| 08 | La prova su Iris | Testing on Iris | 98–117 | 116–117 |

## Esperimenti numerici · Numerical experiments

Le due edizioni del notebook sono autonome. Il programma seguente, eseguito dalla radice della repository, verifica le identità sui circuiti, i valori numerici e le suddivisioni dei dati. I dati Iris sono inclusi in scikit-learn. Le simulazioni si eseguono su un computer classico. I tempi dipendono dalla macchina.

Both notebooks are self-contained. Run the program below from the repository root to check circuit identities, numerical results and data splits. Iris is bundled with scikit-learn. Simulations run on a classical computer and timings depend on the machine.

```bash
python3 -m pip install numpy scipy scikit-learn threadpoolctl
python3 Slide/Modulo_21/verifica.py
```

### Dalle misure al kernel · From measurements to kernels

Per ciascuna taglia di 2, 4, 6 e 8 qubit si estraggono 65.536 inizializzazioni con PCG64 e seme 2100 + n. A otto qubit e 400 misure per circuito la varianza prevista della stima è circa 0,005151. Nella simulazione è circa 0,005117. Per il kernel si estraggono 256 coppie distinte fra le 28.680 coppie fuori diagonale del primo addestramento, con seme 2120. Le 102.400 prove simulate coprono soltanto queste coppie. Per il confronto fra modelli le fedeltà sono calcolate analiticamente.

For each size of 2, 4, 6 and 8 qubits we draw 65,536 initializations with PCG64 and seed 2100 + n. At eight qubits and 400 shots per circuit, the predicted variance is about 0.005151 and the simulated variance is about 0.005117. For the kernel experiment, seed 2120 selects 256 distinct pairs from the 28,680 off-diagonal pairs in the first training set. The 102,400 simulated trials cover only those pairs. The model comparison uses analytical fidelities.

### Il quadrato · The square

Riprendiamo i semi PCG64 da 2026 a 2045 del [Modulo 17](../Modulo_17/README.md). Ogni replica usa 240 righe di addestramento, 80 di validazione e 80 di prova. Per ciascun campione ripetiamo la selezione con le etichette originali e con inversioni indipendenti di probabilità 0,1. La tabella riporta il numero di decisioni corrette sul totale di 1600 per condizione. Gli intervalli di Student sulle differenze appaiate sono approssimati e si riferiscono a singoli confronti.

We reuse PCG64 seeds 2026 through 2045 from [Module 17](../Modulo_17/README.md). Each run uses 240 training, 80 validation and 80 test rows. Model selection is repeated with clean labels and with independent label flips of probability 0.1. The table gives correct predictions out of 1,600 per condition. Approximate paired Student intervals refer to individual comparisons.

| Modello · Model | Pulite · Clean | Con inversioni · Flipped |
| --- | ---: | ---: |
| A · Logistica affine / Affine logistic | 788 | 800 |
| B · Logistica sul prodotto / Product logistic | 1600 | 1459 |
| S · SVM gaussiana / Gaussian SVM | 1550 | 1387 |
| K · Kernel di fedeltà / Fidelity kernel | 1495 | 1328 |
| V · Parità / Parity | 1600 | 1459 |
| C · CNOT sul bersaglio / CNOT target readout | 1600 | 1459 |

Le letture V e C sono equivalenti in condizioni ideali. Il modello B incorpora il prodotto delle coordinate nella sua unica caratteristica. Con etichette rumorose, B e V concordano nelle decisioni ma le rispettive perdite quadratiche dimezzate sono circa 0,27339 e 0,27100. Il margine grezzo della SVM ha scala libera.

V and C give equivalent ideal readouts. B uses the coordinate product as its only feature. With noisy labels, B and V agree on class assignments, yet their half mean squared errors are about 0.27339 and 0.27100. The raw SVM margin has no fixed scale.

> **Confronto fra i Moduli 19 e 21.** Il kernel di fedeltà riconosce 1.328 punti su 1.600. Sulle stesse previsioni il Modulo 19 calcola la media dei quadrati degli scarti, pari a circa 0,68612. La tabella di [pagina 82 del Modulo 21](../Modulo_21/Modulo_21.pdf#page=82) usa metà di quella media, cioè 0,34306. Il [controllo numerico](../../strumenti/verifica_qml.py) confronta le venti repliche singolarmente.
>
> **Comparing Modules 19 and 21.** The fidelity kernel correctly classifies 1,328 of 1,600 points. On the same predictions, Module 19 reports a mean squared error of about 0.68612. The table on [page 82 of Module 21](../Modulo_21/Modulo_21_en.pdf#page=82) uses half that mean, 0.34306. The [numerical check](../../strumenti/verifica_qml.py) compares all twenty runs individually.

### Iris

Il campione contiene 50 versicolor e 50 virginica. Usiamo la versione di [scikit-learn](https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_iris.html) con le righe numerate da uno nell’insieme completo. Con seme 2026 scegliamo per specie 30 fiori per l’addestramento, 10 per la validazione e 10 per il test. Le medie e gli scarti tipo si calcolano solo sui 60 fiori di addestramento. Con soglia zero il kernel sbaglia sul fiore 101. Cambiare soglia guardando il test è un’analisi esplorativa. Per valutare tale scelta occorrono altri dati.

We use 50 versicolor and 50 virginica observations from the scikit-learn version, with one-based row numbers in the full dataset. Seed 2026 assigns 30 flowers per species to training, 10 to validation and 10 to testing. Only the 60 training flowers determine means and standard deviations. At a zero threshold the kernel misclassifies flower 101. Exploring thresholds on this test set requires fresh observations to evaluate the resulting choice.

## Fonti e documentazione · Sources and documentation

- M. Schuld et al. [Evaluating analytic gradients on quantum hardware](https://arxiv.org/abs/1811.11184)
- J. R. McClean et al. [Barren plateaus in quantum neural network training landscapes](https://arxiv.org/abs/1803.11173)
- M. Cerezo et al. [Cost function dependent barren plateaus in shallow parametrized quantum circuits](https://arxiv.org/abs/2001.00550)
- S. Wang et al. [Noise-induced barren plateaus in variational quantum algorithms](https://arxiv.org/abs/2007.14384)
- S. Thanasilp et al. [Exponential concentration in quantum kernel methods](https://arxiv.org/abs/2208.11060)
- W. Hoeffding [Probability inequalities for sums of bounded random variables](https://doi.org/10.1080/01621459.1963.10500830)
- M. C. Caro et al. [Generalization in quantum machine learning from few training data](https://arxiv.org/abs/2111.05292)
- R. A. Fisher, UCI [Iris, 1936. DOI 10.24432/C56C76](https://archive.ics.uci.edu/dataset/53/iris)
- NIST [Confidence limits for the mean](https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm)
- scikit-learn [Probability calibration](https://scikit-learn.org/stable/modules/calibration.html)
- scikit-learn [Average precision](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.average_precision_score.html)
- scikit-learn [Support vector classification](https://scikit-learn.org/stable/modules/generated/sklearn.svm.SVC.html)

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

[Corso](../../README.md) · [Moduli](../README.md) · [Sorgenti](../../Sorgenti/README.md)
