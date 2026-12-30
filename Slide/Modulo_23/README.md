# Modulo 23 · Apprendimento da stati quantistici

[Dispensa italiana](Modulo_23.pdf) · [English edition](Modulo_23_en.pdf) · [Sorgente italiano](../../Sorgenti/Modulo_23.tex) · [English source](../../Sorgenti/Modulo_23_en.tex)

[Notebook italiano](Modulo_23.ipynb) · [English notebook](Modulo_23_en.ipynb) · [Verifiche numeriche](verifica.py) · [Precisione delle stime](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#lezione/M23.14) · [Classificazione di quattro spin](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#lezione/M23.21)

Nell’ultimo esercizio del [Modulo 22](../Modulo_22/README.md) la coppia di Bell e la miscela di 00 e 11 producevano gli stessi bit nella base di calcolo. Quando possiamo chiedere altre copie alla sorgente, la scelta della base determina sia le proprietà a cui abbiamo accesso sia la precisione con cui riusciremo a stimarle.

Conservando le basi e i segni costruiamo un archivio di misure. Con un autoencoder proviamo invece a conservare un qubit logico e le sue correlazioni con un riferimento. Infine confrontiamo una regola classica e un circuito di riduzione a coppie, prima su tre preparazioni note e poi, per la regola di soglia, su una catena di Ising a campo variabile.

In the last exercise of [Module 22](../Modulo_22/README.md), the Bell pair and the mixture of 00 and 11 produced the same bits in the computational basis. With access to further copies, the measurement basis determines both which properties we can learn and the precision we can achieve.

Storing settings and signs gives us a classical measurement record. A quantum autoencoder preserves a logical qubit and its correlations with a reference on a specified subspace. We compare a classical rule and a pairwise reduction circuit on three known preparations. We then train and test a threshold classifier on a transverse-field Ising chain.

## Percorso di lettura · Reading guide

| Capitolo | Italiano | English | Pagine | Esercizio e soluzione |
| --- | --- | --- | ---: | ---: |
| 01 | La scelta della sorgente | Choosing a source | 2–15 | 14–15 |
| 02 | La tomografia di stato | State tomography | 16–27 | 26–27 |
| 03 | Le misure mirate | Targeted measurements | 28–39 | 38–39 |
| 04 | Le ombre classiche | Classical shadows | 40–54 | 53–54 |
| 05 | Le stime da campioni | Estimation from samples | 55–66 | 65–66 |
| 06 | La compressione | Compression | 67–78 | 77–78 |
| 07 | Le correlazioni di molti spin | Many-spin correlations | 79–97 | 96–97 |
| 08 | Le fasi della materia | Phases of matter | 98–117 | 116–117 |

Le pagine 118–120 raccolgono la guida, l’indice degli esercizi e le fonti. I prerequisiti sono la [discriminazione](../Modulo_09/README.md), la [compressione](../Modulo_12/README.md) e le [derivate dei circuiti](../Modulo_20/README.md). Usiamo la fedeltà quadratica, gli angoli in radianti e il primo qubit a sinistra.

Pages 118–120 contain the reading guide, exercise index and references. The prerequisites are state discrimination, compression and circuit derivatives. We use squared fidelity, angles in radians and the first qubit on the left.

## Esperimenti riproducibili · Reproducible experiments

I due quaderni sono autonomi. Per ripetere i controlli dalla radice della repository si possono eseguire i comandi seguenti. I conteggi casuali pubblicati sono stati ottenuti con PCG64 e NumPy 2.3.5. Le frequenze delle pagine 30, 76, 86 e 116 sono esempi ipotetici.

Both notebooks are self-contained. Run the following commands at the repository root to reproduce the checks. Published random counts use PCG64 and NumPy 2.3.5. The frequencies on pages 30, 76, 86 and 116 are hypothetical.

```bash
python3 -m pip install numpy
python3 Slide/Modulo_23/verifica.py
```

| Seme / Seed | Esperimento / Experiment | Risultato / Result |
| --- | --- | --- |
| 2300 | 900 coppie / pairs | XX +111, −10 · YY +7, −82 · ZZ +84, −0 |
| 2301 | 20 000 repliche / runs | Scarti tipo / SD 0.01992, 0.03455, 0.09630, 0.06020 |
| 2302 | 3, 90, 900 coppie / pairs | Denominatori a confronto / Comparing denominators |
| 2303 | 1 000 configurazioni per campo / configurations per field | Prova campionaria / Sampled test |

Le prime due righe si riferiscono al capitolo 5. Le altre due sono estensioni nei quaderni. Nel capitolo 8 la diagonalizzazione numerica dà le probabilità di Born su 4, 6 e 8 siti. Le accuratezze di prova ai campi 0,9 e 1,1 sono circa 0,55600, 0,58626 e 0,60606. Questi risultati su sistemi finiti non identificano la transizione nel limite termodinamico.

The first two rows refer to Chapter 5. The last two extend the examples in the notebooks. Chapter 8 uses numerical diagonalization to obtain Born probabilities on 4, 6 and 8 sites. Test accuracies at fields 0.9 and 1.1 are about 0.55600, 0.58626 and 0.60606. These finite systems alone cannot establish the thermodynamic transition.

## Fonti · References

- S. M. Barnett, S. Croke · [Quantum state discrimination](https://arxiv.org/abs/0810.1970)
- D. F. V. James et al. · [On the Measurement of Qubits](https://arxiv.org/abs/quant-ph/0103121)
- H.-Y. Huang, R. Kueng, J. Preskill · [Predicting Many Properties of a Quantum System from Very Few Measurements](https://arxiv.org/abs/2002.08953)
- J. Romero et al. · [Quantum autoencoders for efficient compression of quantum data](https://arxiv.org/abs/1612.02806)
- G. Tóth, O. Gühne · [Detecting Genuine Multipartite Entanglement with Two Local Measurements](https://arxiv.org/abs/quant-ph/0405165)
- J. Carrasquilla, R. G. Melko · [Machine learning phases of matter](https://arxiv.org/abs/1605.01735)
- I. Cong, S. Choi, M. D. Lukin · [Quantum Convolutional Neural Networks](https://arxiv.org/abs/1810.03787)
- P. Pfeuty · [The one-dimensional Ising model with a transverse field](https://www.sciencedirect.com/science/article/pii/0003491670902708)

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

[Corso](../../README.md) · [Moduli](../README.md) · [Sorgenti](../../Sorgenti/README.md)
