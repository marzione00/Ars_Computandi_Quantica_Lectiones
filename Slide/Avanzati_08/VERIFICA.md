# Verifica del quaderno avanzato 08

## Materiale originale

Il file `Originale/08_correzione_tre_qubit.ipynb` nell’archivio coincide byte per byte con quello della raccolta. La sua impronta SHA-256 è `e0b02225fc62beeddd1a4b4bb805762c61170bea3f2de3d3ffbc351d11c228cf`. Il notebook, la lettura HTML e i requisiti della raccolta restano invariati.

Le due copie mantengono ordine e identificativi delle 26 celle, di cui 17 di testo e 9 di codice. La figura allegata è conservata in entrambe le copie con la didascalia nella rispettiva lingua. La traduzione comprende teoria, consegne, entrambi gli svolgimenti, riferimenti, messaggi e intestazioni.

## Calcolo e confronto

L’originale e le due copie sono stati validati con nbformat 5.11.1 ed eseguiti separatamente in IPython 9.19.1, con ambiente pulito per ogni quaderno. Il confronto numerico ha usato Python 3.12.16, NumPy 2.5.5, pandas 2.2.3 e Matplotlib 3.10.8. Il quaderno usa Qiskit 2.2.3 e il seme della raccolta per le eventuali estrazioni. I valori sono simulati.

Le 9 celle di codice hanno superato le asserzioni in ciascuna esecuzione. Il confronto delle 5 tabelle prodotte da ciascuna versione con quelle dell’originale tiene conto delle etichette tradotte e della precisione numerica.

Le sindromi per I, X0, X1 e X2 sono 00, 01, 11 e 10, con fedeltà finale unitaria. Per ε = 0,3 i pesi dei rami sono 0,912668 e 0,087332. Per gli errori X2 X1 e Z0 le fedeltà sono 0 e 0,0784.

## PDF e navigazione

Ciascuna versione ha 23 pagine, 23 segnalibri e 106 collegamenti interni. Le due edizioni usano le stesse 8 figure, gli stessi identificativi e le stesse destinazioni. Tre passaggi di XeLaTeX in cartelle pulite hanno prodotto i PDF. I log finali non segnalano testo fuori margine, glifi mancanti, riferimenti irrisolti o destinazioni duplicate. Le sole dipendenze TeX locali sono il sorgente della singola lingua e `comune/grafici.tex`.

Il controllo locale del catalogo riguarda esercizi e dispense. Le sezioni Esercizi e Sorgenti sono state provate in Chromium a larghezze di 390 e 1366 pixel.

## English

Both editions preserve all 26 cells, including 9 code cells. All assertions passed. The 5 tables from each edition agreed with the original after accounting for translated labels and numeric precision. Each PDF has 23 pages and 106 internal links.

Run `python Slide/Avanzati_08/verifica.py` from the project root for file, code structure and navigation checks. Run the notebooks separately to repeat the calculations.
