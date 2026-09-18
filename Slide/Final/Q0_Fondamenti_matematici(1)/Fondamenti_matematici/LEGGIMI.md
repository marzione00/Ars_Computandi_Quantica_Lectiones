# Fondamenti matematici per il calcolo quantistico

Presentazione revisionata in continuità con il template della lezione «Simulare il mondo».

## Contenuto

- `Q0_Fondamenti_matematici_revisionati.pdf`: PDF completo, 255 pagine, formato 16:9.
- `sorgenti/`: sorgenti LaTeX e diagrammi TikZ modificabili.
- `REVISIONE.md`: struttura, criteri della revisione e indice delle sezioni.
- `verifiche/`: risultati dei controlli sui calcoli e sul PDF.

## Compilazione

Occorre una distribuzione LaTeX con Beamer e TikZ (per esempio TeX Live o MiKTeX). Il file principale è `sorgenti/Q0_fondamenti.tex`. Le figure sono tutte vettoriali e non richiedono immagini esterne né shell escape.

Dalla cartella `sorgenti`, eseguire due volte:

```sh
pdflatex -interaction=nonstopmode -halt-on-error Q0_fondamenti.tex
pdflatex -interaction=nonstopmode -halt-on-error Q0_fondamenti.tex
```

Un terzo passaggio serve solo se LaTeX segnala ancora riferimenti da aggiornare. In Overleaf si può caricare la cartella `sorgenti`, selezionare `Q0_fondamenti.tex` come file principale e usare pdfLaTeX.

## Modifiche

I file `parte_1.tex`, `parte_2.tex` e `parte_3.tex` possono essere modificati direttamente. `stile_matematica.tex` contiene le impaginazioni, le copertine e la navigazione; `common/preambolo_slide.tex` contiene la cornice grafica comune.

È inclusa anche la sorgente di generazione in Python: `parte1.py`, `parte2.py`, `parte3.py` contengono testi e formule; `diagrammi.py` contiene le funzioni che scrivono TikZ. Per rigenerare i file TeX, dalla stessa cartella:

```sh
python3 genera.py
```

La rigenerazione sovrascrive i tre file `parte_*.tex`, il file principale e l’inventario. Per conservarle, apportare le modifiche nel percorso scelto: TeX diretto oppure sorgenti Python. Per la sola compilazione del PDF non serve Python.

## Navigazione

I titoli nell’indice generale aprono le tre parti. Gli indici di parte aprono tutte le sezioni. La barra inferiore offre i collegamenti alle sezioni, agli indici, alla copertina e alle pagine vicine. Sono presenti anche 31 segnalibri PDF.

Il PDF non dipende da un sito o da una connessione di rete. L’unico collegamento esterno è il riferimento bibliografico a Preskill.

## Controlli riproducibili

`verifiche/verifica_calcoli.py` esegue 30 controlli sui principali esempi e richiede Python e NumPy. Non è necessario per compilare la presentazione. I risultati già ottenuti sono inclusi nei due file JSON.

Autori della lezione: Marzio De Corato e Danilo Bruschi, Università degli Studi di Milano. Licenza riportata nel materiale: CC BY-NC-SA 4.0.
