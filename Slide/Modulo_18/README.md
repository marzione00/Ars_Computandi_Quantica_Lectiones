# Modulo 18 · Rappresentazione dei dati e algebra lineare

[Dispensa italiana](Modulo_18.pdf) · [English edition](Modulo_18_en.pdf) · [Sorgente italiano](../../Sorgenti/Modulo_18.tex) · [English source](../../Sorgenti/Modulo_18_en.tex)

[Notebook italiano](Modulo_18.ipynb) · [English notebook](Modulo_18_en.ipynb) · [Verifiche numeriche](verifica.py) · [Fase e misura](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#lezione/M18.05) · [Simulatore HHL](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#lezione/M18.20)

A pagina 112 del [Modulo 17](../Modulo_17/README.md) avevamo trovato due modelli che concordavano sui quattro vertici del quadrato. Nel punto di coordinate 0,5 e 0,2 la regressione dava 0,05, mentre il circuito a due qubit dava circa 0,059865. Per capire l’origine dello scarto seguiamo il percorso di un dato, dal momento in cui lo scriviamo nella memoria fino alla misura che fornisce la previsione.

On page 112 of [Module 17](../Modulo_17/README.md) we found two models that agreed at the four vertices of a square. At (0.5, 0.2) the regression model predicted 0.05, while the two-qubit circuit gave approximately 0.059865. To trace the source of the discrepancy, we follow the data from their representation in memory to the measurement that yields the prediction.

## Percorso di lettura · Reading guide

Il vettore (3, 4) ritorna nella preparazione dello stato, nella lettura della memoria e nella stima di ampiezza. Le quattro osservazioni del quadrato conducono poi alle equazioni normali della regressione. Conservando la matrice del sistema e cambiando il termine noto, possiamo seguire separatamente i due autovalori in HHL e nella trasformazione dei valori singolari.

We use the vector (3, 4) to study state preparation, memory access, and amplitude estimation. The four observations on the square lead to the normal equations of linear regression. Keeping the same matrix and changing the right-hand side lets us trace the two eigenvalues separately through HHL and quantum singular value transformation.

| Capitolo | Italiano | English | Pagine | Esercizio e soluzione |
| --- | --- | --- | ---: | ---: |
| 01 | Le rappresentazioni del dato | Data representations | 2–15 | 14–15 |
| 02 | La fase relativa | Relative phase | 16–27 | 26–27 |
| 03 | Le frequenze della codifica | Encoding frequencies | 28–39 | 38–39 |
| 04 | L’accesso ai dati | Data access | 40–54 | 53–54 |
| 05 | La stima di ampiezza | Amplitude estimation | 55–66 | 65–66 |
| 06 | La regressione | Regression | 67–78 | 77–78 |
| 07 | Il metodo HHL | The HHL algorithm | 79–97 | 96–97 |
| 08 | La trasformazione spettrale | Spectral transformations | 98–117 | 116–117 |

Alle pagine 115–117 il circuito di confronto restituisce la prima riga della matrice di Gram, (1, 1/2, 1/2, 1/4), da cui riparte il Modulo 19 sui kernel quantistici. Le pagine 118–120 raccolgono la guida alla lettura, l’indice degli esercizi e le fonti.

On pages 115–117 the comparison circuit yields the first row of the Gram matrix, (1, 1/2, 1/2, 1/4), the starting point for Module 19 on quantum kernels. Pages 118–120 contain the reading guide, exercise index, and sources.

## Esperimenti numerici · Numerical experiments

Per riprodurre i calcoli servono Python 3 e NumPy. Entrambi i notebook sono autonomi e si eseguono dalla prima cella all’ultima. Per controllare gli otto gruppi di esempi dalla radice della repository si può usare il comando seguente.

The notebooks run from top to bottom with Python 3 and NumPy. Run the following command from the repository root to check all eight groups of examples.

```bash
python3 Slide/Modulo_18/verifica.py
```

Con la matrice diagonale H di elementi 4 e 1 e il termine noto (1, 1) normalizzato in ingresso, dimezzare la costante C da 1 a 1/2 riduce la probabilità di successo di HHL da 17/32 a 17/128. Tra le prove accettate, le probabilità di leggere gli indici 0 e 1 rimangono 1/17 e 16/17. Il notebook costruisce anche il circuito unitario che realizza il polinomio P(t) = 17t/8 − 2t³. Il blocco ottenuto su H/4 coincide con metà dell’inversa di H per i due valori singolari considerati. La prova in t = 1/2 mostra il limite dell’interpolazione.

For the diagonal matrix H with entries 4 and 1 and the normalized input proportional to (1, 1), halving C from 1 to 1/2 reduces the HHL success probability from 17/32 to 17/128. Among accepted trials, the probabilities of observing indices 0 and 1 remain 1/17 and 16/17. The notebook also constructs the unitary circuit for the polynomial P(t) = 17t/8 − 2t³. Applying it to H/4 gives half the inverse of H at the two singular values in this example. Evaluating it at t = 1/2 illustrates the limits of interpolation.

Tutti i risultati si riferiscono a calcoli analitici e simulazioni ideali su un computer classico. All results come from analytic calculations and ideal simulations on a classical computer.

## Riferimenti · References

- M. Schuld, R. Sweke, J. J. Meyer, [The effect of data encoding on the expressive power of variational quantum machine learning models](https://arxiv.org/abs/2008.08605).
- V. Giovannetti, S. Lloyd, L. Maccone, [Quantum random access memory](https://arxiv.org/abs/0708.1879).
- G. Brassard, P. Høyer, M. Mosca, A. Tapp, [Quantum Amplitude Amplification and Estimation](https://arxiv.org/abs/quant-ph/0005055).
- G. Wang, [Quantum Algorithm for Linear Regression](https://arxiv.org/abs/1402.0660).
- A. W. Harrow, A. Hassidim, S. Lloyd, [Quantum algorithm for solving linear systems of equations](https://arxiv.org/abs/0811.3171).
- A. Gilyén, Y. Su, G. H. Low, N. Wiebe, [Quantum singular value transformation and beyond: exponential improvements for quantum matrix arithmetics](https://arxiv.org/abs/1806.01838).
- N.-H. Chia, H.-H. Lin, C. Wang, [Quantum-inspired sublinear classical algorithms for solving low-rank linear systems](https://arxiv.org/abs/1811.04852).

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

[Corso](../../README.md) · [Moduli](../README.md) · [Sorgenti](../../Sorgenti/README.md)
