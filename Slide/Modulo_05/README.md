# Modulo 05 · L’algoritmo di Shor

[Corso](../../README.md) · [Dispense](../README.md) · [Apri il PDF](Modulo_05.pdf) · [Sorgente Beamer](../../Sorgenti/Modulo_05.tex) · [English slides](Modulo_05_en.pdf) · [English TeX](../../Sorgenti/Modulo_05_en.tex)

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · Ars Computandi Quantica

La dispensa costruisce gli strumenti aritmetici necessari a RSA, riduce la decifrazione di un messaggio alla ricerca di un periodo e mostra come la trasformata di Fourier quantistica renda osservabile quel periodo. Servono la regola di Born, la porta di Hadamard e il problema di Simon, trattato nel [Modulo 04](../Modulo_04/README.md).

## Percorso di lettura

Le 208 pagine comprendono la copertina, due pagine di indice, undici capitoli, un’appendice facoltativa e i riferimenti. Ogni apertura di capitolo rimanda a due pagine di approfondimento. I richiami in fondo alle pagine raccolgono definizioni, formule e indicazioni bibliografiche. Il numero in basso a destra apre la pagina corrispondente della [dispensa precedente](https://github.com/marzione00/Ars_Computandi_Quantica_Lectiones/blob/31b3b6e0907ce1af394486ba48781a21a1286ed0/Slide/Modulo_05/Lezione_Shor.pdf).

| Argomento | Vai alla prima pagina | Pagine |
| --- | --- | ---: |
| M5.01 | [Introduzione e struttura della lezione](Modulo_05.pdf#page=1) | 1–14 |
| M5.02 | [Divisori, coprimalità e congruenze](Modulo_05.pdf#page=15) | 15–56 |
| M5.03 | [Potenze e ordine](Modulo_05.pdf#page=57) | 57–81 |
| M5.04 | [Costruzione di RSA e contesto](Modulo_05.pdf#page=82) | 82–114 |
| M5.05 | [Periodicità e costo della ricerca](Modulo_05.pdf#page=115) | 115–136 |
| M5.06 | [Serie e trasformata discreta di Fourier](Modulo_05.pdf#page=137) | 137–151 |
| M5.07 | [Parte applicativa e lettura dei risultati](Modulo_05.pdf#page=152) | 152–184 |
| M5.08 | [Circuiti e registri di lavoro](Modulo_05.pdf#page=185) | 185–200 |
| M5.09 | [Appendice e riferimenti](Modulo_05.pdf#page=201) | 201–208 |

Le note sulle connessioni algebriche alle pagine 51, 52, 63, 78, 79, 97 e 109 sono facoltative e hanno un collegamento per riprendere il percorso principale. Sono facoltativi anche gli approfondimenti sulla trasformata approssimata e su quella semiclassica alle pagine 199 e 200 e l’appendice sulla fattorizzazione alle pagine 201–206.

## Esempi e convenzioni

L’esempio principale usa N = 55, e = 3 e il messaggio 7, cifrato in 13. Le potenze di 13 modulo 55 hanno periodo 20. L’inverso di 3 modulo 20 è 7 e la potenza 13⁷ modulo 55 restituisce il messaggio. La decifrazione avviene senza ricavare i fattori di 55. Il collegamento fra periodo e fattorizzazione si trova nell’appendice.

Il caso con Q = 32 e periodo 4 precede quello con Q = 4096 e periodo 20, nel quale il periodo non divide la dimensione del registro. La trasformata di Fourier usa l’esponente positivo. Nelle stringhe il bit più significativo è a sinistra. Gli esempi con moduli piccoli illustrano le operazioni e non costituiscono misure di prestazioni crittografiche.

## Compilazione e verifiche

Il [sorgente](../../Sorgenti/Modulo_05.tex) usa Beamer in formato 16∶9, il [marchio](../../Sorgenti/comune/marchio.pdf), i caratteri del corso e il file comune [grafici.tex](../../Sorgenti/comune/grafici.tex). Le chiavi dei disegni di questo modulo iniziano con `m05:`. Dalla radice del corso si eseguono i seguenti comandi.

```sh
python3 strumenti/compila.py --modulo 5
python3 Slide/Modulo_05/verifica_esempi.py
python3 Slide/Modulo_05/verifica_circuito.py
python3 strumenti/controlla.py
```

Per la compilazione diretta si usa `latexmk` nella cartella `Sorgenti`, come indicato nella [guida ai sorgenti](../../Sorgenti/README.md). I due programmi di verifica richiedono Python 3 e NumPy.

## Riferimenti

- N. D. Mermin, *Quantum Computer Science: An Introduction*, Cambridge University Press, 2007, capitolo 3. Le pagine citate nella dispensa sono quelle dell’edizione a stampa.
- P. W. Shor, *Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer*, SIAM Journal on Computing 26(5), 1997, pp. 1484–1509 · https://arxiv.org/abs/quant-ph/9508027
- D. Moody e A. Robinson, *Cryptographic Standards in a Post-Quantum Era*, NIST, 2022, sezione 1 · https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=934896
