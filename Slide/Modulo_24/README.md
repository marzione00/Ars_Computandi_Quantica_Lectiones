# Modulo 24 · Processi quantistici e vantaggio computazionale

[Dispensa italiana](Modulo_24.pdf) · [English edition](Modulo_24_en.pdf) · [Sorgente italiano](../../Sorgenti/Modulo_24.tex) · [English source](../../Sorgenti/Modulo_24_en.tex)

[Notebook italiano](Modulo_24.ipynb) · [English notebook](Modulo_24_en.ipynb) · [Verifiche numeriche](verifica.py) · [Sonde locali e di Bell](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#lezione/M24.11) · [Scelta della misura](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#lezione/M24.20)

Nel [Modulo 23](../Modulo_23/README.md) osservavamo una miscela di due stati di Bell. Ora prepariamo una coppia nota e inviamo uno dei qubit attraverso un canale. Poiché anche il qubit rimasto in memoria può subire un’inversione di fase, il conteggio degli esiti acquista significato solo dopo aver precisato quale dei due processi vogliamo stimare.

Lo stesso problema si ripresenta nella scelta della misura. Una rotazione coerente e una miscela di operazioni possono produrre la stessa distribuzione nella base di Bell. La tomografia di processo permette di distinguerle. Quando la rotazione dipende dal tempo, possiamo usare le prime osservazioni per scegliere la durata e la base della prova successiva.

In [Module 23](../Modulo_23/README.md) we observed a mixture of two Bell states. Here we prepare a known pair and send one qubit through a channel. The qubit held in memory can also experience a phase flip. Interpreting the counts therefore requires us to specify which of the two processes we wish to estimate.

A similar ambiguity arises when choosing a measurement. A coherent rotation and a random mixture of operations can yield the same Bell distribution. Process tomography separates them. If the rotation depends on time, the first observations can inform the duration and measurement basis of the next trial.

## Percorso di lettura · Reading guide

| Capitolo | Italiano | English | Pagine | Esercizio e soluzione |
| --- | --- | --- | ---: | ---: |
| 01 | [Il canale di Pauli](Modulo_24.pdf#page=2) | [The Pauli channel](Modulo_24_en.pdf#page=2) | 2–15 | 14–15 |
| 02 | [Le sonde locali](Modulo_24.pdf#page=16) | [Local probes](Modulo_24_en.pdf#page=16) | 16–27 | 26–27 |
| 03 | [Le sonde di Bell](Modulo_24.pdf#page=28) | [Bell probes](Modulo_24_en.pdf#page=28) | 28–39 | 38–39 |
| 04 | [Il rumore della memoria](Modulo_24.pdf#page=40) | [Memory noise](Modulo_24_en.pdf#page=40) | 40–54 | 53–54 |
| 05 | [La tomografia di processo](Modulo_24.pdf#page=55) | [Process tomography](Modulo_24_en.pdf#page=55) | 55–66 | 65–66 |
| 06 | [La stima con vincoli](Modulo_24.pdf#page=67) | [Constrained estimation](Modulo_24_en.pdf#page=67) | 67–78 | 77–78 |
| 07 | [La dinamica hamiltoniana](Modulo_24.pdf#page=79) | [Hamiltonian dynamics](Modulo_24_en.pdf#page=79) | 79–97 | 96–97 |
| 08 | [Il vantaggio quantistico](Modulo_24.pdf#page=98) | [Quantum advantage](Modulo_24_en.pdf#page=98) | 98–117 | 116–117 |

Le pagine 118–120 raccolgono la guida, l’indice degli esercizi e le fonti. Per lo stato di Choi e i vincoli fisici si può riprendere il [Modulo 10](../Modulo_10/README.md). Il riferimento precede il sistema nella base tensoriale. Le frequenze angolari sono espresse in radianti per unità di tempo.

Pages 118–120 contain the reading guide, exercise index and references. [Module 10](../Modulo_10/README.md) reviews the Choi representation and physical constraints. The reference comes first in the tensor product. Angular frequencies are in radians per unit of time.

## Confronto a parità di usi · Equal numbers of channel uses

Alle pagine 18 e 32 i conteggi sono esempi ipotetici. La tabella di pagina 51 riporta una simulazione classica di 10.000 repliche con 1.200 usi per protocollo. Ogni volta il bersaglio è il peso di Z, pari a 0,10. Per la lettura diretta la distorsione vale 0,018. Per questa ragione confrontiamo la radice dell’errore quadratico medio (RMSE).

The counts on pages 18 and 32 are hypothetical. The table on page 51 reports a classical simulation of 10,000 repetitions with 1,200 uses per protocol. The target is always the weight of Z, 0.10. Raw noisy readout has a bias of 0.018, which is why we compare root mean squared errors (RMSE).

| Stima · Estimator | Media · Mean | RMSE teorico · Theory | RMSE simulato · Simulation |
| --- | ---: | ---: | ---: |
| L · Tre basi locali · Three local settings | 0.10023 | 0.01723 | 0.01721 |
| B · Bell ideale · Ideal Bell readout | 0.10000 | 0.00866 | 0.00858 |
| R · Memoria al 3% · Raw noisy readout | 0.11802 | 0.02027 | 0.02029 |
| C · Correzione con rumore noto · Known noise correction | 0.10002 | 0.00985 | 0.00987 |

Con 2.400 unità di tempo, costo unitario per la sonda locale o la calibrazione e costo tre per la coppia, la conclusione dipende dalla disponibilità della calibrazione. L’errore standard corretto passa da 0,01206 con rumore noto a circa 0,01434 se dedichiamo 300 prove a stimarlo. La stima locale dà 0,01218. La propagazione dell’incertezza della calibrazione è al primo ordine. Il limite asintotico di pagina 112 riguarda la stima simultanea degli autovalori su molti qubit.

With 2,400 time units, each local probe or calibration costs one unit and each pair costs three. The corrected standard error rises from 0.01206 for known noise to about 0.01434 when we spend 300 trials estimating it. Local probes give 0.01218. The uncertainty calculation for calibration is a first-order approximation. The asymptotic bound on page 112 concerns simultaneous eigenvalue estimation on many qubits.

## Riproduzione dei risultati · Reproducing the results

I due quaderni sono autonomi. Per eseguire le verifiche dalla radice della repository si possono usare i comandi seguenti. In una nuova sessione Jupyter si eseguono le celle nell’ordine proposto.

Both notebooks are self-contained. Run the following commands at the repository root or execute the cells in order in a fresh Jupyter session.

~~~bash
python3 -m pip install numpy==2.3.5
python3 Slide/Modulo_24/verifica.py
~~~

Con Python 3.12 e NumPy 2.3.5 usiamo PCG64 con seme 2026. Si generano i tre blocchi binomiali X, Y, Z e poi le due serie multinomiali, prima ideale e poi rumorosa, nell’ordine I, X, Y, Z. Le probabilità rumorose vanno calcolate dai pesi del canale senza arrotondamenti intermedi. Le stime R e C condividono il campione. I quaderni aggiungono la ricerca della soglia di rumore e la stima su una griglia di 4.096 frequenze.

With Python 3.12 and NumPy 2.3.5 we use PCG64 with seed 2026. Generate the three binomial blocks X, Y, Z, followed by ideal and then noisy multinomial draws in I, X, Y, Z order. Compute noisy probabilities from channel weights without intermediate rounding. R and C share the same sample. The notebooks also locate the noise threshold and estimate a frequency on a grid of 4,096 values.

## Fonti primarie · Primary references

- S. Chen, S. Zhou, A. Seif, L. Jiang · [Quantum advantages for Pauli channel estimation](https://arxiv.org/abs/2108.08488)
- A. Seif et al. · [Entanglement-enhanced learning of quantum processes at scale](https://www.nature.com/articles/s41467-026-75553-0)
- J. B. Altepeter et al. · [Ancilla-assisted quantum process tomography](https://arxiv.org/abs/quant-ph/0303038)
- M. F. Sacchi · [Maximum-likelihood reconstruction of CP maps](https://arxiv.org/abs/quant-ph/0009104)
- T. J. Evans, R. Harper, S. T. Flammia · [Scalable Bayesian Hamiltonian learning](https://arxiv.org/abs/1912.07636)
- J. Bowles, S. Ahmed, M. Schuld · [Better than classical? The subtle art of benchmarking quantum machine learning models](https://arxiv.org/abs/2403.07059)
- H.-Y. Huang et al. · [Quantum advantage in learning from experiments](https://arxiv.org/abs/2112.00778)
- Z.-H. Liu et al. · [Quantum learning advantage on a scalable photonic platform](https://arxiv.org/abs/2502.07770)

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) · [GPL-3.0](../../LICENSE)

[Corso](../../README.md) · [Moduli](../README.md) · [Sorgenti](../../Sorgenti/README.md)
