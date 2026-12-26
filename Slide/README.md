# Dispense del corso

[Corso](../README.md) · [Indice del Modulo 01](Modulo_01/README.md) · [Standard Ars Computandi Quantica](STANDARD_ARS_COMPUTANDI_QUANTICA.md)

| Modulo | Dispensa | Argomenti | Pagine | Edizione |
| --- | --- | ---: | ---: | --- |
| 01 | [Fenomeni e simulazione](Modulo_01/Modulo_01.pdf) | 42 | 519 | Ars Computandi Quantica |
| 02 | [Fondamenti matematici](Modulo_02/Modulo_02.pdf) | 37 | 514 | Edizione precedente |
| 03 | [Circuiti quantistici](Modulo_03/Modulo_03_Circuiti_revisionato.pdf) | 15 | 177 | Edizione precedente |
| 04 | [Bernstein–Vazirani e Simon](Modulo_04/Modulo_04_Bernstein_Vazirani_Simon.pdf) | 15 | 179 | Edizione precedente |
| 05 | [Shor e richiami matematici](Modulo_05/Lezione_Shor.pdf) | 9 | 208 | Edizione precedente |
| 06 | [Ricerca di Grover](Modulo_06/Lezione_Grover.pdf) | 14 | 253 | Edizione precedente |
| 07 | [Protocolli e correzione degli errori](Modulo_07/Protocolli_quantistici_revisione_integrale.pdf) | 18 | 100 | Edizione precedente |

## Compilare il Modulo 01

Il [sorgente](Modulo_01/Modulo_01.tex) è in LaTeX Beamer. Servono XeLaTeX, Beamer, PGF/TikZ, fontspec, unicode-math, Latin Modern Math, adjustbox e i pacchetti per le tabelle. I caratteri del corso e il marchio sono inclusi nella cartella del modulo. I disegni sono definiti in [grafici.tex](grafici.tex).

Dalla radice della repository, con Python 3.9 o successivo e XeLaTeX nel percorso degli eseguibili, si può compilare in una cartella temporanea. Al termine il programma sostituisce il PDF verificato.

```sh
python3 strumenti/compila.py
python3 strumenti/controlla.py
```

Per compilare manualmente entrare nella cartella del modulo ed eseguire le tre passate. La prima costruisce gli indici e registra le coordinate, le successive stabilizzano i rimandi e la posizione delle figure.

```sh
cd Slide/Modulo_01
xelatex -halt-on-error -file-line-error -recorder Modulo_01.tex
xelatex -halt-on-error -file-line-error -recorder Modulo_01.tex
xelatex -halt-on-error -file-line-error -recorder Modulo_01.tex
```

## Criteri di revisione

La versione attiva del primo modulo è composta da 519 pagine statiche. I calcoli progressivi occupano pagine autonome. La citazione integrale di Feynman è nelle note del relatore della pagina 2. Ogni capitolo è accessibile dall’indice a pagina 11. Le pagine 518 e 519 contengono la guida alla lettura e i percorsi di approfondimento.

I moduli dal 02 al 07 conservano i sorgenti, gli strumenti di compilazione e i nomi originali. I precedenti documenti di verifica e le specifiche del tema Seminario sono descritti nell’[archivio](../archivio/README.md).

[Indicazioni editoriali](AGENTS.md) · [Procedura di aggiornamento del sito](../sito/README.md)
