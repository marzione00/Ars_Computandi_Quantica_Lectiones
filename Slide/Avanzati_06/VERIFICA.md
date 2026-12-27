# Verifica del quaderno avanzato 06

## Materiale originale

Il file `Originale/06_qkd_requisiti_operativi.ipynb` nell’archivio coincide byte per byte con quello della raccolta. La sua impronta SHA-256 è `47c9c89691435fe494b8dbd0d5436ff286c9b8c75a9d780683dce4310f20f230`. Il notebook, la lettura HTML e i requisiti della raccolta restano invariati.

Le due copie mantengono ordine e identificativi delle 21 celle, di cui 15 di testo e 6 di codice. Il quaderno originale non contiene allegati nelle celle. La traduzione comprende teoria, consegne, entrambi gli svolgimenti, riferimenti, messaggi e intestazioni. La copia in `Originale` conserva anche i risultati memorizzati. Le copie di lavoro partono con output e contatori azzerati. I dati sono illustrativi e la chiave di esempio è pubblica.

## Calcolo e confronto

L’originale e le due copie sono stati validati con nbformat 5.11.1 ed eseguiti separatamente in IPython 9.19.1, con ambiente pulito per ogni quaderno. Il confronto numerico ha usato Python 3.12.16, NumPy 2.5.5, pandas 2.2.3 e Matplotlib 3.10.8. La prova è interamente classica.

Le 6 celle di codice hanno superato le asserzioni in ciascuna esecuzione. Il confronto delle 5 tabelle prodotte da ciascuna versione con quelle dell’originale tiene conto delle etichette tradotte e della precisione numerica.

Il controllo del messaggio originale riesce e quello del messaggio modificato fallisce. La riserva scende da 6 600 a 2 600 bit e termina a 3 400. La trasmissione ottica ideale dà 5 000 segnali selezionati a 100 km e 50 a 200 km.

## PDF e navigazione

Ciascuna versione ha 22 pagine, 22 segnalibri e 100 collegamenti interni. Le due edizioni usano le stesse 7 figure, gli stessi identificativi e le stesse destinazioni. Tre passaggi di XeLaTeX in cartelle pulite hanno prodotto i PDF. I log finali non segnalano testo fuori margine, glifi mancanti, riferimenti irrisolti o destinazioni duplicate. Le sole dipendenze TeX locali sono il sorgente della singola lingua e `comune/grafici.tex`.

Il controllo locale del catalogo riguarda esercizi e dispense. Le sezioni Esercizi e Sorgenti sono state provate in Chromium a larghezze di 390 e 1366 pixel.

## English

Both editions preserve all 21 cells, including 6 code cells. All assertions passed. The 5 tables from each edition agreed with the original after accounting for translated labels and numeric precision. Each PDF has 22 pages and 100 internal links. The file in `Originale` retains the saved outputs. Both working copies start with cleared outputs and counters. Values are illustrative and the example key is public.

Run `python Slide/Avanzati_06/verifica.py` from the project root for file, code structure and navigation checks. Run the notebooks separately to repeat the calculations.
