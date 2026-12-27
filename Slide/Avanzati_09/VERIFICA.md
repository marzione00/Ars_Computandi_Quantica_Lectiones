# Verifica del quaderno avanzato 09

## Materiale originale

Il file `Originale/09_codice_cinque_qubit.ipynb` nell’archivio coincide byte per byte con quello della raccolta. La sua impronta SHA-256 è `90ed49f086b4209cd94a864fa0e58707cc95ba782939db8d42ee54287cb27cad`. Il notebook, la lettura HTML e i requisiti della raccolta restano invariati.

Le due copie mantengono ordine e identificativi delle 36 celle, di cui 22 di testo e 14 di codice. La figura allegata è conservata in entrambe le copie con la didascalia nella rispettiva lingua. La traduzione comprende teoria, consegne, entrambi gli svolgimenti, riferimenti, messaggi e intestazioni.

## Calcolo e confronto

L’originale e le due copie sono stati validati con nbformat 5.11.1 ed eseguiti separatamente in IPython 9.19.1, con ambiente pulito per ogni quaderno. Il confronto numerico ha usato Python 3.12.16, NumPy 2.5.5, pandas 2.2.3 e Matplotlib 3.10.8. Il quaderno usa Qiskit 2.2.3 e il seme della raccolta per le eventuali estrazioni. I valori sono simulati.

Le 14 celle di codice hanno superato le asserzioni in ciascuna esecuzione. Il confronto delle 7 tabelle prodotte da ciascuna versione con quelle dell’originale tiene conto delle etichette tradotte e della precisione numerica.

Le commutazioni locali dei quattro stabilizzatori riproducono le sedici sindromi distinte, compresa 1101 per ZX2. La fedeltà è unitaria in tutte le righe. Le otto ripetizioni con rotazioni danno 0000 con il seme della raccolta.

## PDF e navigazione

Ciascuna versione ha 31 pagine, 31 segnalibri e 140 collegamenti interni. Le due edizioni usano le stesse 9 figure, gli stessi identificativi e le stesse destinazioni. Tre passaggi di XeLaTeX in cartelle pulite hanno prodotto i PDF. I log finali non segnalano testo fuori margine, glifi mancanti, riferimenti irrisolti o destinazioni duplicate. Le sole dipendenze TeX locali sono il sorgente della singola lingua e `comune/grafici.tex`.

Il controllo locale del catalogo riguarda esercizi e dispense. Le sezioni Esercizi e Sorgenti sono state provate in Chromium a larghezze di 390 e 1366 pixel.

## English

Both editions preserve all 36 cells, including 14 code cells. All assertions passed. The 7 tables from each edition agreed with the original after accounting for translated labels and numeric precision. Each PDF has 31 pages and 140 internal links.

Run `python Slide/Avanzati_09/verifica.py` from the project root for file, code structure and navigation checks. Run the notebooks separately to repeat the calculations.
