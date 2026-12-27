# Verifica del quaderno avanzato 11

## Materiale originale

Il file `Originale/11_shor_codice_nove_qubit.ipynb` nell’archivio coincide byte per byte con quello della raccolta. La sua impronta SHA-256 è `468626cbefaf5a8b227178180df03ad58c0489e4878e952ccd12b2a5082a39c5`. Il notebook, la lettura HTML e i requisiti della raccolta restano invariati.

Le due copie mantengono ordine e identificativi delle 37 celle, di cui 23 di testo e 14 di codice. La figura allegata è conservata in entrambe le copie con la didascalia nella rispettiva lingua. La traduzione comprende teoria, consegne, entrambi gli svolgimenti, riferimenti, messaggi e intestazioni.

## Calcolo e confronto

L’originale e le due copie sono stati validati con nbformat 5.11.1 ed eseguiti separatamente in IPython 9.19.1, con ambiente pulito per ogni quaderno. Il confronto numerico ha usato Python 3.12.16, NumPy 2.5.5, pandas 2.2.3 e Matplotlib 3.10.8. Il quaderno usa Qiskit 2.2.3 e il seme della raccolta per le eventuali estrazioni. I valori sono simulati.

Le 14 celle di codice hanno superato le asserzioni in ciascuna esecuzione. Il confronto delle 8 tabelle prodotte da ciascuna versione con quelle dell’originale tiene conto delle etichette tradotte e della precisione numerica.

Dalle commutazioni locali si ricavano 22 sindromi per 28 etichette. ZX4 dà 00110011. La fedeltà dopo il recupero vale uno in ciascuno dei 28 casi. Le otto prove sul qubit 7 danno sette volte 00000000 e una volta 00001100.

## PDF e navigazione

Ciascuna versione ha 34 pagine, 34 segnalibri e 152 collegamenti interni. Le due edizioni usano le stesse 11 figure, gli stessi identificativi e le stesse destinazioni. Tre passaggi di XeLaTeX in cartelle pulite hanno prodotto i PDF. I log finali non segnalano testo fuori margine, glifi mancanti, riferimenti irrisolti o destinazioni duplicate. Le sole dipendenze TeX locali sono il sorgente della singola lingua e `comune/grafici.tex`.

Il controllo locale del catalogo riguarda esercizi e dispense. Le sezioni Esercizi e Sorgenti sono state provate in Chromium a larghezze di 390 e 1366 pixel.

## English

Both editions preserve all 37 cells, including 14 code cells. All assertions passed. The 8 tables from each edition agreed with the original after accounting for translated labels and numeric precision. Each PDF has 34 pages and 152 internal links.

Run `python Slide/Avanzati_11/verifica.py` from the project root for file, code structure and navigation checks. Run the notebooks separately to repeat the calculations.
