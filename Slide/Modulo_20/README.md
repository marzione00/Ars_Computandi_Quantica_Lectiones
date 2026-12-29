# Modulo 20 · Reti neurali quantistiche e apprendimento per rinforzo

[Dispensa italiana](Modulo_20.pdf) · [English edition](Modulo_20_en.pdf) · [Sorgente italiano](../../Sorgenti/Modulo_20.tex) · [English source](../../Sorgenti/Modulo_20_en.tex)

[Notebook italiano](Modulo_20.ipynb) · [English notebook](Modulo_20_en.ipynb) · [Verifiche numeriche](verifica.py) · [Gradiente sui vertici](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#lezione/M20.05) · [Azioni e premi](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#lezione/M20.20)

Il [Modulo 19](../Modulo_19/README.md) si chiude con una previsione già corretta nel segno su tutti e quattro i vertici. Il primo passo di addestramento riduce la perdita da 0,125 a circa 0,08027. Ricostruiamo questo risultato partendo dalle ampiezze e seguendo le due occorrenze dell’angolo fino alla derivata della perdita. Sullo stesso esempio confrontiamo la discesa ordinaria, la quantità di moto, Adam, SPSA e il gradiente naturale quantistico.

Nella seconda parte il bit misurato determina l’azione. L’agente osserva il premio della sola azione scelta. Le quattro probabilità congiunte di azione e premio permettono di ricostruire il gradiente ideale e di calcolare la varianza della stima REINFORCE. Aggiungendo una decisione, lo stesso esperimento permette di distinguere il valore della politica corrente dal bersaglio di Q-learning. L’ultima parte confronta l’aggiornamento di una cella della tabella con quello di una rete a parametri condivisi.

[Module 19](../Modulo_19/README.md) ends with a prediction whose sign is already correct at all four vertices. One training step lowers the loss from 0.125 to about 0.08027. We reconstruct the result from amplitudes and follow both occurrences of the angle through the loss derivative. We then compare ordinary descent, momentum, Adam, SPSA and the quantum natural gradient on the same example.

In the second half, the measured bit determines the action. The agent observes the reward of the chosen action alone. The four joint probabilities of action and reward let us recover the exact gradient and calculate the variance of REINFORCE. Adding one decision separates the value of the current policy from the Q-learning target. The last chapter compares updating one table entry with training a network with shared parameters.

## Percorso di lettura · Reading guide

| Capitolo | Italiano | English | Pagine | Esercizio e soluzione |
| --- | --- | --- | ---: | ---: |
| 01 | La lettura del circuito | Circuit readout | 2–15 | 14–15 |
| 02 | Il gradiente della perdita | The loss gradient | 16–27 | 26–27 |
| 03 | Le misure e i dati | Measurements and data | 28–39 | 38–39 |
| 04 | I metodi di ottimizzazione | Optimization methods | 40–54 | 53–54 |
| 05 | La geometria degli stati | State geometry | 55–66 | 65–66 |
| 06 | Le azioni e le ricompense | Actions and rewards | 67–78 | 77–78 |
| 07 | Il gradiente della politica | The policy gradient | 79–97 | 96–97 |
| 08 | Il valore delle azioni | Action values | 98–117 | 116–117 |

Le pagine 118–120 raccolgono la guida, l’indice delle soluzioni e le fonti. I simulatori permettono di selezionare l’angolo in gradi. Le derivate sono sempre rispetto ai radianti.

Pages 118–120 provide the reading guide, the solution index and references. The interactive examples accept angles in degrees. All derivatives are with respect to radians.

## Esperimenti numerici · Numerical experiments

Le due edizioni del notebook sono autonome. Per riprodurre le verifiche dalla radice della repository servono Python 3 e NumPy. Le simulazioni assumono porte ideali e vengono eseguite su un computer classico.

Both notebooks are self-contained. Run the checks from the repository root with Python 3 and NumPy. Simulations assume ideal gates and run on a classical computer.

```bash
python3 Slide/Modulo_20/verifica.py
```

### Dati del Modulo 17 · Data from Module 17

Riprendiamo i semi PCG64 da 2026 a 2045 del [Modulo 17](../Modulo_17/README.md). Ciascuna replica comprende 400 punti uniformi nel quadrato e inverte indipendentemente ogni etichetta con probabilità 0,1. Partiamo da π/4 e aggiorniamo l’angolo con passo 0,2 sulle prime 240 righe. Sulle 80 successive minimizziamo metà dell’errore quadratico medio fra i candidati a 0, 1, 5, 20 e 60 passi, preferendo il primo a parità di perdita. In tutte le repliche viene scelto il sessantesimo passo. Il confronto appaiato riguarda solo gli ultimi 80 esempi di ogni replica.

We reuse the PCG64 seeds from 2026 to 2045 in [Module 17](../Modulo_17/README.md). Each run draws 400 uniform points in the square, independently flipping each label with probability 0.1. Starting at π/4, we train on the first 240 rows with step size 0.2. The next 80 rows select the earliest minimum of half the mean squared error over checkpoints at 0, 1, 5, 20 and 60 steps. All runs select step 60. The paired comparison uses only the last 80 examples in each run.

| Modello · Model | Perdita media di prova · Mean test loss | Accuratezza · Accuracy |
| --- | ---: | ---: |
| Iniziale · Initial | 0.40254 | 91.1875% |
| Addestrato · Trained | 0.27100 | 91.1875% |

La riduzione media prima degli arrotondamenti è 0,13155, con deviazione standard campionaria 0,03122. Gli angoli restano fra zero e π, perciò la frontiera non si sposta. Questi risultati riguardano il campione simulato. Il prodotto di seni si calcola anche direttamente su un computer classico.

Before rounding, the mean loss reduction is 0.13155 with sample standard deviation 0.03122. All angles remain between zero and π, preserving the decision boundary. These results concern the simulated sample. The sine product can also be evaluated directly on a classical computer.

### La politica a due azioni · Two-action policy

A θ = π/3, le quattro probabilità sono 0,60, 0,15, 0,05 e 0,20 nell’ordine (azione, premio) = (0, 0), (0, 1), (1, 0), (1, 1). Il gradiente medio è circa 0,25981. La varianza è 0,5825 senza riferimento, 0,25 con il premio medio come riferimento e 0,16 con il riferimento di varianza minima. Il notebook confronta i risultati esatti con 100 000 prove classiche e calcola separatamente tutti gli otto percorsi dell’esempio a due passi.

At θ = π/3, the joint probabilities are 0.60, 0.15, 0.05 and 0.20 in the order (action, reward) = (0, 0), (0, 1), (1, 0), (1, 1). The mean gradient is about 0.25981. Its variance is 0.5825 without a baseline, 0.25 with the mean reward as baseline and 0.16 with the optimal constant baseline. The notebook compares the exact results with 100,000 classical trials and separately enumerates all eight paths of the two-step example.

## Riferimenti · References

- M. Schuld, V. Bergholm, C. Gogolin, J. Izaac, N. Killoran, [Evaluating analytic gradients on quantum hardware](https://arxiv.org/abs/1811.11184).
- D. P. Kingma, J. Ba, [Adam: A Method for Stochastic Optimization](https://arxiv.org/abs/1412.6980).
- J. C. Spall, [Multivariate Stochastic Approximation Using a Simultaneous Perturbation Gradient Approximation](https://www.jhuapl.edu/spsa/pdf-spsa/spall_tac92.pdf).
- J. Stokes, J. Izaac, N. Killoran, G. Carleo, [Quantum Natural Gradient](https://arxiv.org/abs/1909.02108).
- S. Jerbi, C. Gyurik, S. C. Marshall, H. J. Briegel, V. Dunjko, [Parametrized quantum policies for reinforcement learning](https://arxiv.org/abs/2103.05577).
- R. J. Williams, [Simple statistical gradient-following algorithms for connectionist reinforcement learning](https://doi.org/10.1007/BF00992696).
- C. J. C. H. Watkins, P. Dayan, [Q-learning](https://doi.org/10.1007/BF00992698).
- A. Skolik, S. Jerbi, V. Dunjko, [Quantum agents in the Gym: a variational quantum algorithm for deep Q-learning](https://arxiv.org/abs/2103.15084).
- S. Jerbi, A. Cornelissen, M. Ozols, V. Dunjko, [Quantum policy gradient algorithms](https://arxiv.org/abs/2212.09328).

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

[Corso](../../README.md) · [Moduli](../README.md) · [Sorgenti](../../Sorgenti/README.md)
