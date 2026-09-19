# Modulo 3 · Circuiti quantistici

La presentazione contiene 264 pagine: 244 slide di contenuto, 12 copertine di sezione, 3 copertine di parte, 3 indici di parte, copertina generale e indice iniziale. Il percorso riprende i primi due moduli e conduce dalla trasformazione di un qubit alla costruzione di un programma quantistico con misure successive.

## Consultare la presentazione

Aprire `presentazione/Modulo_03_Circuiti_quantistici.pdf`. I comandi a piè di pagina permettono di raggiungere l'indice generale, l'indice della parte, la copertina della sezione, le sezioni adiacenti e le slide precedente e successiva. Il PDF contiene anche i segnalibri delle dodici sezioni.

I richiami ai prerequisiti e i due rimandi conclusivi aprono i moduli precedenti, inclusi nella cartella `riferimenti`. Per utilizzarli, estrarre l'intero archivio e conservarne la struttura. Il funzionamento dei rimandi a file locali dipende dal lettore PDF; quando il visualizzatore del browser li blocca, aprire i file con un lettore PDF per computer. La navigazione interna rimane disponibile anche nel solo PDF del terzo modulo.

## Contenuto del pacchetto

- `presentazione`: PDF pronto per la lezione.
- `riferimenti`: i due PDF precedenti, nelle versioni disponibili nel progetto.
- `sorgenti`: sorgenti LaTeX, diagrammi TikZ/Quantikz e generatore Python.
- `documentazione`: mappa delle sezioni e note sui controlli scientifici e grafici.
- `CONTINUA_IL_PROGETTO.md`: convenzioni e istruzioni per una successiva revisione.

Il libro di N. David Mermin è citato nella presentazione e non è redistribuito nell'archivio.

## Compilare i sorgenti LaTeX

Occorre una distribuzione LaTeX che includa Beamer, TikZ/PGF, Quantikz 1.x, tcolorbox, adjustbox, microtype, type1cm e i pacchetti matematici AMS. La compilazione consegnata è stata eseguita con pdfLaTeX e Quantikz 1.0.1.

Dalla cartella `sorgenti`, con Python 3 e `pdflatex` disponibili:

```sh
python compila.py
```

Il programma compila tre volte, scrive i risultati in `sorgenti/build` e aggiorna il PDF nella cartella `presentazione` quando la struttura del pacchetto è conservata. Su sistemi che usano il comando `python3`, sostituirlo a `python`.

Python non è necessario per compilare i file TeX già generati. In alternativa, eseguire tre volte dalla cartella `sorgenti`:

```sh
pdflatex -interaction=nonstopmode -halt-on-error Q0_Circuiti_quantistici.tex
```

Copiare quindi il PDF risultante in `presentazione` con il nome `Modulo_03_Circuiti_quantistici.pdf`.

## Modificare e rigenerare

Il testo e le chiamate ai diagrammi sono organizzati in `sezione_01.py` … `sezione_12.py`. I diagrammi sono definiti in `figure_circuiti.py`, `figure_didattiche.py` e `diagrammi_base.py`; palette, cornice, copertine e navigazione sono in `stile_circuiti.tex` e `common/preambolo_slide.tex`.

Per rigenerare i file TeX dopo una modifica:

```sh
python genera.py
python compila.py
```

Il generatore usa soltanto la libreria standard di Python. Produce `parte_1.tex`, `parte_2.tex`, `parte_3.tex`, il file principale e l'inventario delle slide. È possibile modificare direttamente i file TeX, purché si tenga presente che una nuova esecuzione del generatore li sovrascrive.

Tutte le figure della presentazione sono vettoriali. La loro geometria viene calcolata dal generatore e scritta esplicitamente nei sorgenti TikZ; il PDF non dipende da immagini scaricate o da servizi esterni.

## Eseguire le verifiche

Per i controlli numerici occorre NumPy. Per quelli del PDF occorrono PyMuPDF e Pillow. Sono dipendenze facoltative, elencate in `requirements-verifiche.txt`:

```sh
python -m pip install -r requirements-verifiche.txt
python verifica_scientifica.py
python qa_pdf.py
```

`verifica_scientifica.py` controlla gli esempi numerici, varie identità e la matrice ricavata dal circuito della Toffoli effettivamente presente nell'inventario. `qa_pdf.py` verifica destinazioni e comandi di navigazione, testo fuori pagina e messaggi di overflow; genera anche le schede per l'ispezione visiva di tutte le pagine.

I controlli automatici accompagnano la lettura scientifica e la revisione delle figure. Dopo modifiche ai contenuti o al template occorre ripetere anche l'ispezione visiva del PDF.
