# Verifica del quaderno avanzato 04

## Materiale originale

Il file `Originale/04_shor_fattorizzazione_15.ipynb` nell’archivio coincide byte per byte con quello della raccolta. La sua impronta SHA-256 è `a9976e577fe164a1ef6c4927d9aacf2c3179845f80f5662858afed2e9689fef2`. Il notebook, la lettura HTML e i requisiti della raccolta restano invariati.

Le due copie mantengono ordine e identificativi delle 24 celle, di cui 16 di testo e 8 di codice. La figura allegata è conservata in entrambe le copie con la didascalia nella rispettiva lingua. La traduzione comprende teoria, consegne, entrambi gli svolgimenti, riferimenti, messaggi e intestazioni.

## Calcolo e confronto

L’originale e le due copie sono stati validati con nbformat 5.11.1 ed eseguiti separatamente in IPython 9.19.1, con ambiente pulito per ogni quaderno. Il confronto numerico ha usato Python 3.12.16, NumPy 2.5.5, pandas 2.2.3 e Matplotlib 3.10.8. Il quaderno usa Qiskit 2.2.3 e il seme della raccolta per le eventuali estrazioni. I valori sono simulati.

Le 8 celle di codice hanno superato le asserzioni in ciascuna esecuzione. Il confronto delle 6 tabelle prodotte da ciascuna versione con quelle dell’originale tiene conto delle etichette tradotte e della precisione numerica.

Le quattro letture pari hanno probabilità 1/4 ciascuna. Le dodici prove restituiscono 3, 1, 3 e 5 occorrenze rispettivamente per 000, 010, 100 e 110.

## PDF e navigazione

Ciascuna versione ha 21 pagine, 21 segnalibri e 97 collegamenti interni. Le due edizioni usano le stesse 8 figure, gli stessi identificativi e le stesse destinazioni. Tre passaggi di XeLaTeX in cartelle pulite hanno prodotto i PDF. I log finali non segnalano testo fuori margine, glifi mancanti, riferimenti irrisolti o destinazioni duplicate. Le sole dipendenze TeX locali sono il sorgente della singola lingua e `comune/grafici.tex`.

Il controllo locale del catalogo riguarda esercizi e dispense. Le sezioni Esercizi e Sorgenti sono state provate in Chromium a larghezze di 390 e 1366 pixel.

## English

Both editions preserve all 24 cells, including 8 code cells. All assertions passed. The 6 tables from each edition agreed with the original after accounting for translated labels and numeric precision. Each PDF has 21 pages and 97 internal links.

Run `python Slide/Avanzati_04/verifica.py` from the project root for file, code structure and navigation checks. Run the notebooks separately to repeat the calculations.
