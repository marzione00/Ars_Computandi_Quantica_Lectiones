# Verifica del quaderno avanzato 07

## Materiale originale

Il file `Originale/07_superdensa_entropia.ipynb` nell’archivio coincide byte per byte con quello della raccolta. La sua impronta SHA-256 è `e049456ff26d8a040423fca981599e9be542d4453e7b2ac2e1ee24b4a31f202c`. Il notebook, la lettura HTML e i requisiti della raccolta restano invariati.

Le due copie mantengono ordine e identificativi delle 31 celle, di cui 20 di testo e 11 di codice. La figura allegata è conservata in entrambe le copie con la didascalia nella rispettiva lingua. La traduzione comprende teoria, consegne, entrambi gli svolgimenti, riferimenti, messaggi e intestazioni.

## Calcolo e confronto

L’originale e le due copie sono stati validati con nbformat 5.11.1 ed eseguiti separatamente in IPython 9.19.1, con ambiente pulito per ogni quaderno. Il confronto numerico ha usato Python 3.12.16, NumPy 2.5.5, pandas 2.2.3 e Matplotlib 3.10.8. Il quaderno usa Qiskit 2.2.3 e il seme della raccolta per le eventuali estrazioni. I valori sono simulati.

Le 11 celle di codice hanno superato le asserzioni in ciascuna esecuzione. Il confronto delle 12 tabelle prodotte da ciascuna versione con quelle dell’originale tiene conto delle etichette tradotte e della precisione numerica.

Le quattro letture riproducono il messaggio. La matrice locale è I₂/2 e la media globale è I₄/4. Le entropie condizionate sono 0, 0 e −1 bit per prodotto puro, miscela classica e coppia di Bell.

## PDF e navigazione

Ciascuna versione ha 29 pagine, 29 segnalibri e 132 collegamenti interni. Le due edizioni usano le stesse 9 figure, gli stessi identificativi e le stesse destinazioni. Tre passaggi di XeLaTeX in cartelle pulite hanno prodotto i PDF. I log finali non segnalano testo fuori margine, glifi mancanti, riferimenti irrisolti o destinazioni duplicate. Le sole dipendenze TeX locali sono il sorgente della singola lingua e `comune/grafici.tex`.

Il controllo locale del catalogo riguarda esercizi e dispense. Le sezioni Esercizi e Sorgenti sono state provate in Chromium a larghezze di 390 e 1366 pixel.

## English

Both editions preserve all 31 cells, including 11 code cells. All assertions passed. The 12 tables from each edition agreed with the original after accounting for translated labels and numeric precision. Each PDF has 29 pages and 132 internal links.

Run `python Slide/Avanzati_07/verifica.py` from the project root for file, code structure and navigation checks. Run the notebooks separately to repeat the calculations.
