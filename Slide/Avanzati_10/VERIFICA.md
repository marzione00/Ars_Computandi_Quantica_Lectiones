# Verifica del quaderno avanzato 10

## Materiale originale

Il file `Originale/10_steane_sette_qubit.ipynb` nell’archivio coincide byte per byte con quello della raccolta. La sua impronta SHA-256 è `771a7abcf385aa1c5c78e1ea696d65c6773f6be7dfdcf32c3f4c5f2963911cb2`. Il notebook, la lettura HTML e i requisiti della raccolta restano invariati.

Le due copie mantengono ordine e identificativi delle 37 celle, di cui 22 di testo e 15 di codice. La figura allegata è conservata in entrambe le copie con la didascalia nella rispettiva lingua. La traduzione comprende teoria, consegne, entrambi gli svolgimenti, riferimenti, messaggi e intestazioni.

## Calcolo e confronto

L’originale e le due copie sono stati validati con nbformat 5.11.1 ed eseguiti separatamente in IPython 9.19.1, con ambiente pulito per ogni quaderno. Il confronto numerico ha usato Python 3.12.16, NumPy 2.5.5, pandas 2.2.3 e Matplotlib 3.10.8. Il quaderno usa Qiskit 2.2.3 e il seme della raccolta per le eventuali estrazioni. I valori sono simulati.

Le 15 celle di codice hanno superato le asserzioni in ciascuna esecuzione. Il confronto delle 11 tabelle prodotte da ciascuna versione con quelle dell’originale tiene conto delle etichette tradotte e della precisione numerica.

Le commutazioni locali riproducono ventidue sindromi distinte. Per ZX5 entrambi i gruppi valgono 110. Le porte logiche X, Z e H mantengono la sindrome nulla e danno fedeltà unitaria con l’azione prevista.

## PDF e navigazione

Ciascuna versione ha 31 pagine, 31 segnalibri e 141 collegamenti interni. Le due edizioni usano le stesse 10 figure, gli stessi identificativi e le stesse destinazioni. Tre passaggi di XeLaTeX in cartelle pulite hanno prodotto i PDF. I log finali non segnalano testo fuori margine, glifi mancanti, riferimenti irrisolti o destinazioni duplicate. Le sole dipendenze TeX locali sono il sorgente della singola lingua e `comune/grafici.tex`.

Il controllo locale del catalogo riguarda esercizi e dispense. Le sezioni Esercizi e Sorgenti sono state provate in Chromium a larghezze di 390 e 1366 pixel.

## English

Both editions preserve all 37 cells, including 15 code cells. All assertions passed. The 11 tables from each edition agreed with the original after accounting for translated labels and numeric precision. Each PDF has 31 pages and 141 internal links.

Run `python Slide/Avanzati_10/verifica.py` from the project root for file, code structure and navigation checks. Run the notebooks separately to repeat the calculations.
