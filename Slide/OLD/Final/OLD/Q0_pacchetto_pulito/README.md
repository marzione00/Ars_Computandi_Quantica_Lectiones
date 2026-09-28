# Moduli Q0

Pacchetto finale dei tre moduli introduttivi.

## Struttura

- `01_Algebra_lineare/`
- `02_Probabilita/`
- `03_Formalismo_di_Dirac/`

Ogni cartella contiene:

- il PDF finale;
- `sorgente/`, con il file LaTeX e le sole dipendenze locali necessarie alla compilazione.

## Compilazione

Eseguire `pdflatex` dalla cartella `sorgente/` del modulo, preferibilmente due volte.
I file `common/fontmap_*.map` sono intenzionalmente inclusi: servono a incorporare i font vettoriali Latin Modern, Computer Modern ed Euler ed evitano la generazione di font bitmap/Type 3.
