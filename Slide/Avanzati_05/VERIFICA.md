# Verifica del quaderno avanzato 05

## Materiale originale

Il file `Originale/05_bb84_basi_campione_intercettazione.ipynb` nell’archivio coincide byte per byte con quello della raccolta. La sua impronta SHA-256 è `84bc87a72d7c6fc797962e3c2ae68499431728ae9611fad99445c09cbdd4be15`. Il notebook, la lettura HTML e i requisiti della raccolta restano invariati.

Le due copie mantengono ordine e identificativi delle 26 celle, di cui 17 di testo e 9 di codice. La figura allegata è conservata in entrambe le copie con la didascalia nella rispettiva lingua. La traduzione comprende teoria, consegne, entrambi gli svolgimenti, riferimenti, messaggi e intestazioni. I nomi delle colonne usate dal codice, tra cui `posizione` e `disaccordo`, restano in italiano per rendere confrontabili le due esecuzioni.

## Calcolo e confronto

L’originale e le due copie sono stati validati con nbformat 5.11.1 ed eseguiti separatamente in IPython 9.19.1, con ambiente pulito per ogni quaderno. Il confronto numerico ha usato Python 3.12.16, NumPy 2.5.5, pandas 2.2.3 e Matplotlib 3.10.8. Il quaderno usa Qiskit 2.2.3 e il seme della raccolta per le eventuali estrazioni. I valori sono simulati.

Le 9 celle di codice hanno superato le asserzioni in ciascuna esecuzione. Il confronto delle 6 tabelle prodotte da ciascuna versione con quelle dell’originale tiene conto delle etichette tradotte e della precisione numerica.

I confronti alle posizioni 6, 13, 17 e 20 danno zero disaccordi. Restano i quattro bit candidati 1100. Il modello ideale di intercettazione totale dà un tasso atteso del 25% sui bit selezionati.

## PDF e navigazione

Ciascuna versione ha 24 pagine, 24 segnalibri e 110 collegamenti interni. Le due edizioni usano le stesse 8 figure, gli stessi identificativi e le stesse destinazioni. Tre passaggi di XeLaTeX in cartelle pulite hanno prodotto i PDF. I log finali non segnalano testo fuori margine, glifi mancanti, riferimenti irrisolti o destinazioni duplicate. Le sole dipendenze TeX locali sono il sorgente della singola lingua e `comune/grafici.tex`.

Il controllo locale del catalogo riguarda esercizi e dispense. Le sezioni Esercizi e Sorgenti sono state provate in Chromium a larghezze di 390 e 1366 pixel.

## English

Both editions preserve all 26 cells, including 9 code cells. All assertions passed. The 6 tables from each edition agreed with the original after accounting for translated labels and numeric precision. Each PDF has 24 pages and 110 internal links. Column names used by the code, including `posizione` and `disaccordo`, stay in Italian so you can compare the two runs directly.

Run `python Slide/Avanzati_05/verifica.py` from the project root for file, code structure and navigation checks. Run the notebooks separately to repeat the calculations.
