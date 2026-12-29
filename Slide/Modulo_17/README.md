# Modulo 17 · Apprendimento statistico e decisione

[Dispensa italiana](Modulo_17.pdf) · [English edition](Modulo_17_en.pdf) · [Sorgente italiano](../../Sorgenti/Modulo_17.tex) · [English source](../../Sorgenti/Modulo_17_en.tex)

[Notebook italiano](Modulo_17.ipynb) · [English notebook](Modulo_17_en.ipynb) · [Verifiche numeriche](verifica.py) · [Simulatore della parità](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#lezione/M17.04)

Nel primo modulo dedicato al **Quantum Machine Learning** riprendiamo la sorgente di coppie di Bell della pagina 105 del [Modulo 16](../Modulo_16/README.md). Questa volta la sorgente conserva il segno di ogni preparazione. Se Alice e Bob misurano entrambi X, il prodotto dei due risultati permette di ricostruire il segno. Una volta nascosto il registro, possiamo studiare quali famiglie di funzioni riescano a prevederlo e con quale rischio.

The first **Quantum Machine Learning** module returns to the Bell pair source on page 105 of Module 16. The source now records the sign of each preparation. When Alice and Bob both measure X, the product of their readings recovers that sign. Hiding the record lets us study which function families can predict it and at what risk.

## Percorso di lettura · Reading guide

Le due edizioni hanno la stessa numerazione. Ogni capitolo si chiude con un esercizio e la relativa soluzione. La guida, l’indice degli esercizi e le fonti occupano le pagine 118–120.

The page numbers match across editions. Each chapter closes with an exercise and its solution. Pages 118–120 contain the reading guide, exercise index, and sources.

| Capitolo | Italiano | English | Pagine | Esercizio e soluzione |
| --- | --- | --- | ---: | ---: |
| 01 | Le misure e le etichette | Measurements and labels | 2–15 | 14–15 |
| 02 | Le soglie affini | Affine thresholds | 16–27 | 26–27 |
| 03 | La misura degli errori | Measuring errors | 28–39 | 38–39 |
| 04 | La decisione di Bayes | Bayes decisions | 40–54 | 53–54 |
| 05 | La regressione logistica | Logistic regression | 55–66 | 65–66 |
| 06 | La variabile di interazione | The interaction term | 67–78 | 77–78 |
| 07 | La generalizzazione | Generalization | 79–97 | 96–97 |
| 08 | La prova indipendente | Independent testing | 98–117 | 116–117 |

## Esperimento numerico · Numerical experiment

Per eseguire le verifiche dalla radice della repository usare Python 3 con NumPy. I notebook sono autonomi e si eseguono dalla prima cella all’ultima. Le simulazioni pubblicate usano NumPy 2.3.5 e PCG64.

Run the checks from the repository root with Python 3 and NumPy. Each notebook is self-contained and runs from top to bottom. The reported simulations use NumPy 2.3.5 and PCG64.

```bash
python3 Slide/Modulo_17/verifica.py
```

Per ciascuno dei venti semi da 2026 a 2045 generiamo 400 esempi nel quadrato e usiamo 240 righe per la stima, 80 per la validazione e 80 per la prova finale. Con etichette rumorose la regressione logistica affine raggiunge in media il 50% di accuratezza. Introducendo il prodotto delle coordinate si arriva al 91,1875%. L’intervallo t approssimato al 95% per la differenza media fra i modelli va da 38,13 a 44,24 punti percentuali.

For each of twenty seeds from 2026 to 2045, we generate 400 examples in the square, fit on 240 rows, validate on 80, and test on the last 80. With noisy labels, average accuracy is 50% for affine logistic regression and 91.1875% for logistic regression on the product. The approximate 95% paired t interval for the mean difference runs from 38.13 to 44.24 percentage points.

Il confronto riguarda due regressioni classiche su dati simulati. Il circuito a due qubit è calcolato separatamente mediante la regola di Born. Il suo punteggio coincide ai vertici con quello della regressione ai minimi quadrati regolarizzata. A pagina 112 un punto interno mostra il limite della coincidenza.

The comparison concerns two classical regressions on simulated data. The two-qubit circuit is evaluated separately using the Born rule. Its score agrees with regularized least squares at the vertices. An interior point on page 112 shows where the agreement breaks down.

## Riferimenti · References

- S. Shalev-Shwartz, S. Ben-David, [Understanding Machine Learning](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf), Cambridge University Press, 2014, capp. 2–4, 6, 9 e 13.
- M. Schuld, F. Petruccione, [Machine Learning with Quantum Computers](https://doi.org/10.1007/978-3-030-83098-4), Springer, 2021, cap. 2.
- S. Arunachalam, R. de Wolf, [Optimal Quantum Sample Complexity of Learning Algorithms](https://arxiv.org/abs/1607.00932), 2017.

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

[Corso](../../README.md) · [Moduli](../README.md) · [Sorgenti](../../Sorgenti/README.md)
