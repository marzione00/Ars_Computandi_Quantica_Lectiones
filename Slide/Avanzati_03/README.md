# Avanzati 03 · Fourier, periodicità e stima della fase

[PDF italiano](Avanzati_03.pdf) · [English PDF](Avanzati_03_en.pdf) · [Notebook IT/EN](Avanzati_03_Notebook.zip) · [Verifiche](VERIFICA.md)

In [Avanzati 02](../Avanzati_02/README.md) il segno delle ampiezze determinava l’interferenza. Qui si passa dalle inversioni di segno alle rotazioni nel piano complesso. Tre qubit sono sufficienti per preparare le etichette pari, traslarle e confrontare gli esiti di Fourier. Un quarto qubit funge da bersaglio nella stima di fase.

Apri l’indice a pagina 2. Confronta a pagina 16 le ampiezze di `000` e `100` per le due preparazioni. A pagina 24 segui la somma degli otto vettori per le letture `010` e `011`. Usa la previsione a pagina 26 prima di eseguire il codice. A pagina 30 trovi i due esercizi con i collegamenti alle soluzioni.

Per ripetere i calcoli, estrai lo ZIP, leggi `LEGGIMI.md` e scegli uno dei quaderni di lavoro nella cartella principale. Procedi in ordine. Le celle 13 e 17 aggiungono controlli sui segni e sulle otto probabilità della fase 1/3. La cartella `Originale` contiene il file italiano del corso intatto.

## Corrispondenza tra le pagine e il quaderno

Le celle sono numerate da 1, includendo il testo. I numeri di pagina coincidono in entrambe le lingue.

| Sezione | Section | Pagine / Pages | Celle / Cells |
| --- | --- | ---: | ---: |
| Prerequisiti e convenzioni | Prerequisites and conventions | 3–6, 13, 17–18 | 1–2 |
| Avvio e funzioni di visualizzazione | Setup and display functions | 35–36 | 3–6 |
| 1. Le porte della trasformata | Gates in the Fourier transform | 6–9 | 7–8 |
| 2. Sequenza periodica | Periodic sequence | 10–14 | 9–11 |
| 3. Traslazione dell’origine | Shifting the origin | 15–16 | 12–13 |
| 4. Trasferimento della fase | Phase transfer | 17–21 | 14–15 |
| 5. Precisione finita | Finite precision | 22–28 | 16–19 |
| Tabella di confronto | Comparison table | 26–27 | 20 |
| Risorse dei circuiti | Circuit resources | 29 | 8, 15, 17 |
| Esercizi e soluzioni | Exercises and solutions | 30–32 | 21 |
| Sintesi e riferimenti | Summary and references | 33–34 | 1–2, 22 |

## English

Start with the contents on page 2. Compare the signs of the amplitudes on page 16. Trace the two vector sums on page 24 and predict the probabilities using page 26. The exercises on page 30 link to their solutions. The table counts code and text cells from 1.

Extract the notebook archive, follow the instructions in `LEGGIMI.md` and run the English notebook from top to bottom. Both working notebooks add checks in cells 13 and 17. The original Italian file remains unchanged in the `Originale` folder.

## Materiali originali e sorgenti

[Notebook italiano originale](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/notebook/03_fourier_periodi_fasi.ipynb) · [Lettura HTML](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/lettura/03_fourier_periodi_fasi.html) · [Guida alla raccolta](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/LEGGIMI.md)

[TeX italiano](../../Sorgenti/Avanzati_03.tex) · [English TeX](../../Sorgenti/Avanzati_03_en.tex) · [Grafici condivisi](../../Sorgenti/comune/grafici.tex)

Dalla radice del progetto, con XeLaTeX e PyMuPDF installati, esegui i due comandi seguenti.

```sh
python strumenti/compila.py --avanzato 3 --lingua tutte
python Slide/Avanzati_03/verifica.py
```

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · CC BY-NC-SA 4.0
