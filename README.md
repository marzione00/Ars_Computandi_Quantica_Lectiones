<p align="center"><img src="sito/testata.svg" width="100%" alt="Ars Computandi Quantica · Lectiones"></p>

# Quantum e post-quantum computing

**Marzio De Corato e Danilo Bruschi**

Il corso è tenuto all’Università degli Studi di Milano (UNIMI). La pagina di studio non è una pagina ufficiale dell’Ateneo.

**[Apri la pagina di studio](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/)** · [Programma](#programma) · [Laboratorio](#laboratorio) · [Sorgenti](#sorgenti-tex) · [Libro online](https://marzione00.github.io/Ars_Computandi_Quantica/)

**[English study site](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#corso/en)** · [Modules](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#moduli/en) · [Exercises and guides](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#esercizi/en) · [Reading lists](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#libri/en) · [Sources](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#sorgenti/en)

The course is taught at the University of Milan (UNIMI). The study site is not an official university page.

All 24 modules have English topic indexes, slides and reading lists. The English and Italian editions share the same page numbers. Follow the **EN** links in the tables below for the PDFs. The [English study site](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#moduli/en) includes interactive simulations and 562 self-checks with worked solutions. Four self-checks in Module 05 remain in Italian.

Questo repository raccoglie il materiale didattico del corso: le slide dei moduli in italiano e in inglese, le dispense di laboratorio con il codice, gli esercizi svolti, una pagina di studio interattiva e tutti i sorgenti LaTeX. Le lezioni accompagnano il libro online [Ars Computandi Quantica](https://marzione00.github.io/Ars_Computandi_Quantica/).

Il corso si rivolge a studenti di informatica e costruisce gradualmente la fisica e la matematica necessarie. Il percorso comincia dalla simulazione del moto di una particella, introduce ampiezze, stati e misura, sviluppa i circuiti e gli algoritmi principali, affronta il rumore e la correzione degli errori e prosegue con la teoria quantistica dell’informazione e il Quantum Machine Learning. Le slide sono pensate anche per lo studio individuale: i passaggi di calcolo sono riportati per esteso e accompagnati da esempi numerici.

<p align="center"><img src="sito/anteprima.png" width="100%" alt="Quattro slide del corso: interferenza di Young, potenze di 2 modulo 21, codifica superdensa e concentrazione dell’entanglement"></p>

## Programma

Il titolo di ogni modulo apre il relativo percorso di lettura, con l’indice dei capitoli e le pagine corrispondenti. Le edizioni italiana e inglese coincidono pagina per pagina.

| N. | Modulo | Slide | Contenuti | Argomenti | Pagine |
| ---: | --- | :---: | --- | ---: | ---: |
| | **Fondamenti** | | | | |
| 01 | [Fenomeni e simulazione](Slide/Modulo_01/README.md) | [IT](Slide/Modulo_01/Modulo_01.pdf)&nbsp;[EN](Slide/Modulo_01/Modulo_01_en.pdf) | Dalla previsione di una traiettoria alla misura di uno e due qubit: onde, ampiezze, ambiente, piattaforme fisiche | 42 | 519 |
| 02 | [Fondamenti matematici](Slide/Modulo_02/README.md) | [IT](Slide/Modulo_02/Modulo_02.pdf)&nbsp;[EN](Slide/Modulo_02/Modulo_02_en.pdf) | Numeri complessi, algebra lineare, probabilità, stati e misura | 37 | 514 |
| | **Circuiti e algoritmi** | | | | |
| 03 | [Circuiti quantistici](Slide/Modulo_03/README.md) | [IT](Slide/Modulo_03/Modulo_03.pdf)&nbsp;[EN](Slide/Modulo_03/Modulo_03_en.pdf) | Porte, stati di Bell, logica reversibile, algoritmi di Deutsch e Deutsch–Jozsa | 15 | 177 |
| 04 | [Bernstein–Vazirani e Simon](Slide/Modulo_04/README.md) | [IT](Slide/Modulo_04/Modulo_04.pdf)&nbsp;[EN](Slide/Modulo_04/Modulo_04_en.pdf) | Ricostruzione di stringhe nascoste per interferenza, probabilità e risorse | 15 | 179 |
| 05 | [Shor e richiami matematici](Slide/Modulo_05/README.md) | [IT](Slide/Modulo_05/Modulo_05.pdf)&nbsp;[EN](Slide/Modulo_05/Modulo_05_en.pdf) | Aritmetica modulare, RSA, trasformata di Fourier quantistica, ricerca del periodo e fattorizzazione | 9 | 208 |
| 06 | [Ricerca di Grover](Slide/Modulo_06/README.md) | [IT](Slide/Modulo_06/Modulo_06.pdf)&nbsp;[EN](Slide/Modulo_06/Modulo_06_en.pdf) | Oracoli, geometria delle iterazioni, ausiliari, amplificazione di ampiezza e costo | 14 | 253 |
| | **Protocolli e rumore** | | | | |
| 07 | [Protocolli e correzione degli errori](Slide/Modulo_07/README.md) | [IT](Slide/Modulo_07/Modulo_07.pdf)&nbsp;[EN](Slide/Modulo_07/Modulo_07_en.pdf) | BB84 e distribuzione delle chiavi, codifica superdensa, codici e sindromi | 18 | 100 |
| 08 | [Rumore e correzione degli errori](Slide/Modulo_08/README.md) | [IT](Slide/Modulo_08/Modulo_08.pdf)&nbsp;[EN](Slide/Modulo_08/Modulo_08_en.pdf) | Canali di rumore, profondità dei circuiti, verifica dei modelli, memoria quantistica | 30 | 68 |
| | **Informazione quantistica** | | | | |
| 09 | [Distinguibilità e misure quantistiche](Slide/Modulo_09/README.md) | [IT](Slide/Modulo_09/Modulo_09.pdf)&nbsp;[EN](Slide/Modulo_09/Modulo_09_en.pdf) | Limite di Helstrom, stati misti, distanza e fedeltà, distinzione fra canali | 26 | 148 |
| 10 | [Canali quantistici, ambiente e purificazione](Slide/Modulo_10/README.md) | [IT](Slide/Modulo_10/Modulo_10.pdf)&nbsp;[EN](Slide/Modulo_10/Modulo_10_en.pdf) | Operatori di Kraus, matrice di Choi, purificazione, dilatazione isometrica, canale complementare | 24 | 144 |
| 11 | [Entropia, correlazioni e recupero](Slide/Modulo_11/README.md) | [IT](Slide/Modulo_11/Modulo_11.pdf)&nbsp;[EN](Slide/Modulo_11/Modulo_11_en.pdf) | Entropie di Shannon e di von Neumann, informazione mutua, subadditività forte, recupero di Petz | 24 | 176 |
| 12 | [Tipicità e compressione di Schumacher](Slide/Modulo_12/README.md) | [IT](Slide/Modulo_12/Modulo_12.pdf)&nbsp;[EN](Slide/Modulo_12/Modulo_12_en.pdf) | Codici a blocchi, sottospazi tipici, teorema di Schumacher | 24 | 146 |
| 13 | [Entanglement come risorsa](Slide/Modulo_13/README.md) | [IT](Slide/Modulo_13/Modulo_13.pdf)&nbsp;[EN](Slide/Modulo_13/Modulo_13_en.pdf) | Operazioni locali, concentrazione e diluizione dell’entanglement, conversioni fra risorse | 24 | 136 |
| 14 | [Messaggi classici su canali quantistici](Slide/Modulo_14/README.md) | [IT](Slide/Modulo_14/Modulo_14.pdf)&nbsp;[EN](Slide/Modulo_14/Modulo_14_en.pdf) | Quantità di Holevo, teorema HSW, capacità classica, contributo dell’entanglement condiviso | 24 | 154 |
| 15 | [Comunicazione privata e quantistica](Slide/Modulo_15/README.md) | [IT](Slide/Modulo_15/Modulo_15.pdf)&nbsp;[EN](Slide/Modulo_15/Modulo_15_en.pdf) | Copertura, capacità privata, disaccoppiamento, recupero di un qubit e capacità quantistica | 24 | 174 |
| 16 | [Scambi fra risorse di comunicazione](Slide/Modulo_16/README.md) | [IT](Slide/Modulo_16/Modulo_16.pdf)&nbsp;[EN](Slide/Modulo_16/Modulo_16_en.pdf) | Bit, qubit ed ebit, regione di capacità dinamica, canali rumorosi e progetto di un protocollo | 24 | 128 |
| | **Quantum Machine Learning** | | | | |
| 17 | [Apprendimento statistico e decisione](Slide/Modulo_17/README.md) | [IT](Slide/Modulo_17/Modulo_17.pdf)&nbsp;[EN](Slide/Modulo_17/Modulo_17_en.pdf) | Parità, decisione di Bayes, regressione, generalizzazione e classificazione con due qubit | 24 | 120 |
| 18 | [Rappresentazione dei dati e algebra lineare](Slide/Modulo_18/README.md) | [IT](Slide/Modulo_18/Modulo_18.pdf)&nbsp;[EN](Slide/Modulo_18/Modulo_18_en.pdf) | Codifiche, accesso coerente, stima di ampiezza, regressione, HHL e QSVT | 24 | 120 |
| 19 | [Kernel quantistici e apprendimento non supervisionato](Slide/Modulo_19/README.md) | [IT](Slide/Modulo_19/Modulo_19.pdf)&nbsp;[EN](Slide/Modulo_19/Modulo_19_en.pdf) | Kernel di fedeltà, regressione, SVM, clustering, PCA e q-means | 24 | 120 |
| 20 | [Reti neurali quantistiche e apprendimento per rinforzo](Slide/Modulo_20/README.md) | [IT](Slide/Modulo_20/Modulo_20.pdf)&nbsp;[EN](Slide/Modulo_20/Modulo_20_en.pdf) | Circuiti variazionali, gradienti, REINFORCE e Q-learning | 24 | 120 |
| 21 | [Addestrabilità e generalizzazione](Slide/Modulo_21/README.md) | [IT](Slide/Modulo_21/Modulo_21.pdf)&nbsp;[EN](Slide/Modulo_21/Modulo_21_en.pdf) | Concentrazione dei gradienti e dei kernel, rischio e confronto su Iris | 24 | 120 |
| 22 | [Modelli generativi quantistici](Slide/Modulo_22/README.md) | [IT](Slide/Modulo_22/Modulo_22.pdf)&nbsp;[EN](Slide/Modulo_22/Modulo_22_en.pdf) | Generatori di Born, MMD, macchine di Boltzmann e apprendimento avversario | 24 | 120 |
| 23 | [Apprendimento da stati quantistici](Slide/Modulo_23/README.md) | [IT](Slide/Modulo_23/Modulo_23.pdf)&nbsp;[EN](Slide/Modulo_23/Modulo_23_en.pdf) | Tomografia, ombre classiche, compressione e classificazione di stati a molti corpi | 24 | 120 |
| 24 | [Processi quantistici e vantaggio computazionale](Slide/Modulo_24/README.md) | [IT](Slide/Modulo_24/Modulo_24.pdf)&nbsp;[EN](Slide/Modulo_24/Modulo_24_en.pdf) | Canali di Pauli, tomografia di processo, stima di Hamiltoniane e vantaggio quantistico | 24 | 120 |
| | **Totale** | | | **566** | **4184** |

## Laboratorio

Le dispense di laboratorio introducono gli strumenti di calcolo e riprendono in forma di programma gli argomenti dei moduli. Nelle attività proposte la previsione teorica precede l’esecuzione e permette di valutare il risultato.

| Dispensa | Slide | Contenuti | Codice | Pagine |
| --- | :---: | --- | --- | ---: |
| [LAB 01. Setup e NumPy](Slide/Lab_01/README.md) | [IT](Slide/Lab_01/Lab_01.pdf)&nbsp;[EN](Slide/Lab_01/Lab_01_en.pdf) | Convenzioni operative, ampiezze, misura ed evoluzione con NumPy | Nella dispensa | 98 |
| [LAB 02. Qiskit e Q#](Slide/Lab_02/README.md) | [IT](Slide/Lab_02/Lab_02.pdf)&nbsp;[EN](Slide/Lab_02/Lab_02_en.pdf) | Interferometro, simulazione e ripristino degli ausiliari nei due linguaggi | Nella dispensa | 34 |
| [LAB 03. C++ e diagnostica delle misure](Slide/Lab_03/README.md) | [IT](Slide/Lab_03/Lab_03.pdf)&nbsp;[EN](Slide/Lab_03/Lab_03_en.pdf) | Confronto fra un bit probabilistico e la simulazione del vettore di stato | [Sei esercizi svolti](Slide/Lab_03/Lab_03_Esercizi.ipynb) · [Starter EN](Slide/Lab_03/Lab_03_Starter_en.ipynb) · [Solutions EN](Slide/Lab_03/Lab_03_Esercizi_en.ipynb) | 94 |
| [LAB 04. Primitive algoritmiche](Slide/Lab_04/README.md) | [IT](Slide/Lab_04/Lab_04.pdf)&nbsp;[EN](Slide/Lab_04/Lab_04_en.pdf) | Ritorno di fase, algoritmo di Deutsch, teletrasporto, codifica superdensa | [Cinque attività NumPy](Slide/Lab_04/lab01_21_primitive_algoritmi_espliciti.ipynb) · [Starter EN](Slide/Lab_04/Lab_04_Starter_en.ipynb) · [Solutions EN](Slide/Lab_04/lab01_21_primitive_algoritmi_espliciti_en.ipynb) | 26 |
| [Guida a Qiskit](Slide/Guida_Qiskit/README.md) | [IT](Slide/Guida_Qiskit/Guida_Qiskit.pdf)&nbsp;[EN](Slide/Guida_Qiskit/Guida_Qiskit_en.pdf) | Dal circuito come oggetto agli algoritmi | [58 programmi](Slide/Guida_Qiskit/Guida_Qiskit_Esempi.zip) | 154 |
| [Guida a Q#](Slide/Guida_QSharp/README.md) | [IT](Slide/Guida_QSharp/Guida_QSharp.pdf)&nbsp;[EN](Slide/Guida_QSharp/Guida_QSharp_en.pdf) | Linguaggio, risorse e algoritmi | [56 programmi](Slide/Guida_QSharp/Guida_QSharp_Esempi.zip) | 144 |
| [QK15. Quindici problemi](Slide/QK15/README.md) | [IT](Slide/QK15/QK15_Problemi.pdf)&nbsp;[EN](Slide/QK15/QK15_Problemi_en.pdf) | Cinque attività guidate e dieci esperimenti con Qiskit | [Notebook da completare](Slide/QK15/QK15_Problemi_Notebook.zip) | 48 |
| [QK15. Soluzionario](Slide/QK15/README.md) | [IT](Slide/QK15/QK15_Soluzioni.pdf)&nbsp;[EN](Slide/QK15/QK15_Soluzioni_en.pdf) | Svolgimenti commentati e risposte alle domande | [Notebook svolti](Slide/QK15/QK15_Soluzioni_Notebook.zip) | 69 |

**QK15 · English notebooks** · [15 starter notebooks](Slide/QK15/QK15_Problemi_Notebook_en.zip) · [15 worked solutions](Slide/QK15/QK15_Soluzioni_Notebook_en.zip) · [Browse individual notebooks](Slide/QK15/Notebooks_EN/)

**QK15 · Printable A4 edition** · [Student worksheets](Slide/QK15/A4/QK15_Problems_en.pdf) · [Worked solutions](Slide/QK15/A4/QK15_Solutions_en.pdf) · [30 discussion questions and answers](Slide/QK15/A4/QK15_Discussion_en.pdf) · [Individual activities in both languages](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#esercizi/en) · [Source files](Sorgenti/QK15_A4/)

### Quaderni avanzati

Ogni quaderno unisce una dispensa e un notebook Qiskit in italiano e in inglese, con esercizi e soluzioni.

| N. | Argomento | Slide | Notebook | Pagine |
| ---: | --- | :---: | :---: | ---: |
| 00 | [Stati, porte e lettura delle misure](Slide/Avanzati_00/README.md) | [IT](Slide/Avanzati_00/Avanzati_00.pdf)&nbsp;[EN](Slide/Avanzati_00/Avanzati_00_en.pdf) | [ZIP](Slide/Avanzati_00/Avanzati_00_Notebook.zip) | 30 |
| 01 | [Grover su due e tre qubit](Slide/Avanzati_01/README.md) | [IT](Slide/Avanzati_01/Avanzati_01.pdf)&nbsp;[EN](Slide/Avanzati_01/Avanzati_01_en.pdf) | [ZIP](Slide/Avanzati_01/Avanzati_01_Notebook.zip) | 34 |
| 02 | [Grover e il ripristino degli ausiliari](Slide/Avanzati_02/README.md) | [IT](Slide/Avanzati_02/Avanzati_02.pdf)&nbsp;[EN](Slide/Avanzati_02/Avanzati_02_en.pdf) | [ZIP](Slide/Avanzati_02/Avanzati_02_Notebook.zip) | 34 |
| 03 | [Fourier, periodicità e stima della fase](Slide/Avanzati_03/README.md) | [IT](Slide/Avanzati_03/Avanzati_03.pdf)&nbsp;[EN](Slide/Avanzati_03/Avanzati_03_en.pdf) | [ZIP](Slide/Avanzati_03/Avanzati_03_Notebook.zip) | 36 |
| 04 | [L’algoritmo di Shor per il numero 15](Slide/Avanzati_04/README.md) | [IT](Slide/Avanzati_04/Avanzati_04.pdf)&nbsp;[EN](Slide/Avanzati_04/Avanzati_04_en.pdf) | [ZIP](Slide/Avanzati_04/Avanzati_04_Notebook.zip) | 21 |
| 05 | [BB84 e la scelta delle basi](Slide/Avanzati_05/README.md) | [IT](Slide/Avanzati_05/Avanzati_05.pdf)&nbsp;[EN](Slide/Avanzati_05/Avanzati_05_en.pdf) | [ZIP](Slide/Avanzati_05/Avanzati_05_Notebook.zip) | 24 |
| 06 | [QKD e gestione delle chiavi](Slide/Avanzati_06/README.md) | [IT](Slide/Avanzati_06/Avanzati_06.pdf)&nbsp;[EN](Slide/Avanzati_06/Avanzati_06_en.pdf) | [ZIP](Slide/Avanzati_06/Avanzati_06_Notebook.zip) | 22 |
| 07 | [Codifica superdensa ed entropia condizionata](Slide/Avanzati_07/README.md) | [IT](Slide/Avanzati_07/Avanzati_07.pdf)&nbsp;[EN](Slide/Avanzati_07/Avanzati_07_en.pdf) | [ZIP](Slide/Avanzati_07/Avanzati_07_Notebook.zip) | 29 |
| 08 | [Il codice a tre qubit contro le inversioni](Slide/Avanzati_08/README.md) | [IT](Slide/Avanzati_08/Avanzati_08.pdf)&nbsp;[EN](Slide/Avanzati_08/Avanzati_08_en.pdf) | [ZIP](Slide/Avanzati_08/Avanzati_08_Notebook.zip) | 23 |
| 09 | [Il codice a cinque qubit e le sedici sindromi](Slide/Avanzati_09/README.md) | [IT](Slide/Avanzati_09/Avanzati_09.pdf)&nbsp;[EN](Slide/Avanzati_09/Avanzati_09_en.pdf) | [ZIP](Slide/Avanzati_09/Avanzati_09_Notebook.zip) | 31 |
| 10 | [Il codice di Steane a sette qubit](Slide/Avanzati_10/README.md) | [IT](Slide/Avanzati_10/Avanzati_10.pdf)&nbsp;[EN](Slide/Avanzati_10/Avanzati_10_en.pdf) | [ZIP](Slide/Avanzati_10/Avanzati_10_Notebook.zip) | 31 |
| 11 | [Il codice di Shor a nove qubit](Slide/Avanzati_11/README.md) | [IT](Slide/Avanzati_11/Avanzati_11.pdf)&nbsp;[EN](Slide/Avanzati_11/Avanzati_11_en.pdf) | [ZIP](Slide/Avanzati_11/Avanzati_11_Notebook.zip) | 34 |

## Pagina di studio

La [pagina di studio](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/) riunisce le slide di ciascun argomento, le letture consigliate con i riferimenti ai testi, una domanda di verifica con soluzione ragionata e, per diversi argomenti, un esperimento interattivo. Si consulta nel browser, senza installazioni.

La ricerca si apre con `/` oppure `Ctrl + K`. Scrivendo `2:321` si raggiunge la pagina 321 del Modulo 02.

Per lavorare senza connessione si può scaricare il [repository in formato ZIP](https://github.com/marzione00/Ars_Computandi_Quantica_Lectiones/archive/refs/heads/main.zip), di circa 420 MB, e aprire il file `index.html`.

## Sorgenti TeX

Ogni modulo è un unico documento LaTeX Beamer nella cartella [Sorgenti](Sorgenti/). Il suffisso `_en` indica l’edizione inglese. Disegni, caratteri e marchio sono condivisi nella sottocartella `comune`. Con TeX Live, MacTeX o MiKTeX:

```sh
cd Sorgenti
latexmk Modulo_05.tex
```

La [guida alla compilazione](Sorgenti/README.md) descrive i pacchetti richiesti, l’uso con Overleaf e la modifica di slide e disegni.

## Struttura del repository

| Percorso | Contenuto |
| --- | --- |
| [Slide](Slide/README.md) | PDF pubblicati, percorsi di lettura, notebook e programmi di verifica |
| [Sorgenti](Sorgenti/README.md) | Documenti LaTeX delle due edizioni e archivio dei disegni |
| [Laboratorio](Laboratorio/README.md) | Raccolte di esercizi e materiali delle guide |
| [sito](sito/README.md) | Catalogo, stile e programmi della pagina di studio |
| [strumenti](strumenti/) | Compilazione dei PDF e controllo di catalogo, collegamenti ed edizioni |
| [archivio](archivio/README.md) | Indice delle edizioni precedenti |

Chi modifica il corso trova le convenzioni in [Slide/AGENTS.md](Slide/AGENTS.md) e può controllare il risultato con `python3 strumenti/controlla.py`.

## Testi di riferimento

- Michael A. Nielsen e Isaac L. Chuang, *Quantum Computation and Quantum Information*, 10th Anniversary Edition.
- N. David Mermin, *Quantum Computer Science: An Introduction*.
- Mark M. Wilde, *Quantum Information Theory*, seconda edizione.
- Serge Haroche e Jean-Michel Raimond, *Exploring the Quantum: Atoms, Cavities, and Photons*.
- Christopher C. Gerry e Peter L. Knight, *Introductory Quantum Optics*.

La pagina di studio indica, per ogni argomento, le sezioni e le pagine da consultare.

## Citazione e licenza

> M. De Corato e D. Bruschi, *Ars Computandi Quantica · Lectiones. Quantum e post-quantum computing*, Università degli Studi di Milano, 2026. https://github.com/marzione00/Ars_Computandi_Quantica_Lectiones

Slide e dispense sono distribuite con licenza [Creative Commons BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it). Il software è distribuito con licenza [GNU GPL 3.0](LICENSE). I caratteri Chakra Petch e IBM Plex seguono la [SIL Open Font License](Sorgenti/comune/fonts/). Citazioni e materiali di terzi conservano le rispettive condizioni d’uso.
