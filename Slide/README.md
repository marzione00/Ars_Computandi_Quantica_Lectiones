# Dispense del corso

[Corso](../README.md) · [Indice del Modulo 01](Modulo_01/README.md) · [Indice del Modulo 02](Modulo_02/README.md) · [Indice del Modulo 03](Modulo_03/README.md) · [Indice del Modulo 04](Modulo_04/README.md) · [Indice del Modulo 05](Modulo_05/README.md) · [Indice del Modulo 06](Modulo_06/README.md) · [Indice del Modulo 07](Modulo_07/README.md) · [Indice del Modulo 08](Modulo_08/README.md) · [Standard Ars Computandi Quantica](STANDARD_ARS_COMPUTANDI_QUANTICA.md)

| Modulo | Dispensa | Argomenti | Pagine | Edizione |
| --- | --- | ---: | ---: | --- |
| 01 | [Fenomeni e simulazione](Modulo_01/Modulo_01.pdf) | 42 | 519 | Ars Computandi Quantica |
| 02 | [Fondamenti matematici](Modulo_02/Modulo_02.pdf) | 37 | 514 | Ars Computandi Quantica |
| 03 | [Circuiti quantistici](Modulo_03/Modulo_03.pdf) | 15 | 177 | Ars Computandi Quantica |
| 04 | [Bernstein–Vazirani e Simon](Modulo_04/Modulo_04.pdf) | 15 | 179 | Ars Computandi Quantica |
| 05 | [Shor e richiami matematici](Modulo_05/Modulo_05.pdf) | 9 | 208 | Ars Computandi Quantica |
| 06 | [Ricerca di Grover](Modulo_06/Modulo_06.pdf) | 14 | 253 | Ars Computandi Quantica |
| 07 | [Protocolli e correzione degli errori](Modulo_07/Modulo_07.pdf) | 18 | 100 | Ars Computandi Quantica |
| 08 | [Rumore e correzione degli errori](Modulo_08/Modulo_08.pdf) | 30 | 68 | Ars Computandi Quantica |

## Compilare i moduli

I sorgenti del [Modulo 01](Modulo_01/Modulo_01.tex), del [Modulo 02](Modulo_02/Modulo_02.tex), del [Modulo 03](Modulo_03/Modulo_03.tex), del [Modulo 04](Modulo_04/Modulo_04.tex), del [Modulo 05](Modulo_05/Modulo_05.tex), del [Modulo 06](Modulo_06/Modulo_06.tex), del [Modulo 07](Modulo_07/Modulo_07.tex) e del [Modulo 08](Modulo_08/Modulo_08.tex) sono in LaTeX Beamer. Servono XeLaTeX, Beamer, PGF/TikZ, fontspec, unicode-math, Latin Modern Math, adjustbox e i pacchetti per le tabelle. I caratteri del corso e il marchio sono inclusi nella cartella del modulo. I disegni sono definiti in [grafici.tex](grafici.tex).

Dalla radice della repository, con Python 3.9 o successivo e XeLaTeX nel percorso degli eseguibili, si può compilare in una cartella temporanea. Al termine il programma sostituisce il PDF verificato.

```sh
python3 strumenti/compila.py --modulo 1
python3 strumenti/compila.py --modulo 2
python3 strumenti/compila.py --modulo 3
python3 strumenti/compila.py --modulo 4
python3 strumenti/compila.py --modulo 5
python3 strumenti/compila.py --modulo 6
python3 strumenti/compila.py --modulo 7
python3 strumenti/compila.py --modulo 8
python3 strumenti/controlla.py
```

Per compilare a mano, eseguire tre passate. L’esempio usa il secondo modulo. Per gli altri moduli sostituire `02` con `01`, `03`, `04`, `05`, `06`, `07` o `08` nella cartella e nel nome del sorgente. La prima costruisce gli indici e registra le coordinate, le successive stabilizzano i rimandi e la posizione delle figure.

```sh
cd Slide/Modulo_02
xelatex -halt-on-error -file-line-error -recorder Modulo_02.tex
xelatex -halt-on-error -file-line-error -recorder Modulo_02.tex
xelatex -halt-on-error -file-line-error -recorder Modulo_02.tex
```

## Criteri di revisione

La versione attiva del primo modulo è composta da 519 pagine statiche. I calcoli progressivi occupano pagine autonome. La citazione integrale di Feynman è nelle note del relatore della pagina 2. Ogni capitolo è accessibile dall’indice a pagina 11. Le pagine 518 e 519 contengono la guida alla lettura e i percorsi di approfondimento.

Il secondo modulo contiene 514 pagine statiche, con un indice generale a pagina 4 e gli indici delle tre parti alle pagine 6, 216 e 318. I riferimenti del primo modulo alle ampiezze e alle gaussiane conservano le destinazioni originali. Nelle dispense Ars Computandi Quantica con un’edizione precedente, il numero a destra rimanda alla pagina corrispondente dell’edizione precedente.

Il terzo modulo contiene 177 pagine. L’indice a pagina 2 collega nove capitoli, tre appendici e i riferimenti finali. Le note del relatore nel sorgente raccolgono le convenzioni e i richiami di notazione. I disegni di questo modulo hanno chiavi che iniziano con `m03:` nell’archivio comune. Il rinvio al primo circuito si trova alle pagine 513 e 514 del Modulo 02.

Il quarto modulo contiene 179 pagine statiche. L’indice a pagina 2 collega 13 sezioni e un’appendice. I circuiti, le tabelle e le espansioni in appendice mantengono i rimandi della dispensa precedente. Le figure del modulo usano chiavi con prefisso `m04:bvs:` nell’archivio comune.

Il quinto modulo contiene 208 pagine statiche. L’indice alle pagine 2 e 3 collega undici capitoli, un’appendice facoltativa e i riferimenti. Le pagine facoltative riportano un contrassegno in testata. Le 117 figure sono identificate dal prefisso `m05:` in `grafici.tex`. I programmi [verifica_esempi.py](Modulo_05/verifica_esempi.py) e [verifica_circuito.py](Modulo_05/verifica_circuito.py) controllano gli esempi numerici e i circuiti della trasformata di Fourier fino a quattro qubit.

Il sesto modulo contiene 253 pagine statiche. L’indice alle pagine 2 e 3 collega i dodici capitoli. I richiami in fondo alle pagine di contenuto riportano definizioni e formule. Gli otto esercizi hanno rimandi reciproci tra testo e soluzione. Le figure sono identificate dal prefisso `m06:` in `grafici.tex`.

Il settimo modulo contiene 100 pagine statiche. L’indice a pagina 2 collega i prerequisiti, quattro capitoli e la sintesi finale. I 77 disegni hanno chiavi con prefisso `m07:`. Il [programma di verifica](Modulo_07/verifica_matematica.py) controlla gli esempi e confronta le tabelle delle sindromi e delle parole logiche con i controlli illustrati.

L’ottavo modulo è una nuova dispensa di 68 pagine, suddivisa in cinque capitoli. Il collegamento **Fonti** nel piè di pagina rimanda alla pagina 68. I 20 grafici e circuiti sono identificati dal prefisso `m08:`. Il [programma di verifica](Modulo_08/verifica_matematica.py) controlla i risultati numerici e le tabelle.

I precedenti documenti di verifica e le specifiche del tema Seminario sono descritti nell’[archivio](../archivio/README.md).

[Indicazioni editoriali](AGENTS.md) · [Procedura di aggiornamento del sito](../sito/README.md)
