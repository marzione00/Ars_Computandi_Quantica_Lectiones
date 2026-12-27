# Avanzati 02 · Grover e il ripristino degli ausiliari

[PDF italiano](Avanzati_02.pdf) · [English PDF](Avanzati_02_en.pdf) · [Notebook IT/EN](Avanzati_02_Notebook.zip) · [Verifiche](VERIFICA.md)

Questo quaderno riprende il predicato XOR–AND di [Avanzati 01](../Avanzati_01/README.md). Tre qubit contengono i candidati, due memorizzano i risultati temporanei. In entrambi i circuiti la marcatura cambia il segno delle ampiezze di `011` e `101`. Soltanto il primo circuito ripristina gli ausiliari prima di applicare il diffusore.

Apri l’indice a pagina 2. Per ripetere i calcoli, estrai lo ZIP, leggi `LEGGIMI.md` e scegli uno dei due quaderni di lavoro nella cartella principale. Esegui le celle in ordine. Confronta le colonne `011` e `101` nelle pagine 19 e 21, poi ricava la probabilità di una singola soluzione a pagina 22. Gli esercizi di pagina 28 rimandano alle due soluzioni.

**Ordine dei fili.** La formula con i dati per primi e la visualizzazione di Qiskit descrivono lo stesso stato in due ordini diversi. Le slide usano l’ordine dei fili `t a x₂ x₁ x₀`. Nei quaderni di lavoro il diffusore agisce su copie dei vettori per conservarne i segni. La cartella `Originale` contiene il file italiano del corso senza modifiche.

## Corrispondenza tra le pagine e il quaderno

Le celle sono numerate da 1, includendo il testo. I numeri di pagina coincidono in entrambe le lingue.

| Sezione | Section | Pagine / Pages | Celle / Cells |
| --- | --- | ---: | ---: |
| Prerequisiti e confronto | Prerequisites and comparison | 3, 13, 31 | 1–2 |
| Avvio e visualizzazione | Setup and display functions | 33–34 | 3–6 |
| 1. Dati e risultati temporanei | Data and temporary results | 4–8 | 7–9 |
| 2. Marcatura e ripristino | Marking and uncomputation | 9–13 | 10–12 |
| 3. Diffusione e risultati | Diffusion and results | 14–18 | 13–17 |
| 4. Settori ausiliari e distribuzione | Ancilla sectors and distribution | 17, 19–23 | 18–19 |
| Traccia parziale e purezza | Partial trace and purity | 24–26 | 20–21 |
| Costo dei circuiti | Circuit costs | 27 | 8, 11, 14 |
| Esercizi e soluzioni | Exercises and solutions | 28–30 | 22 |
| Riferimenti | References | 32 | 23 |

## English

Start with the contents on page 2. Extract the archive, follow the instructions in `LEGGIMI.md`, and run the English notebook from top to bottom. The table counts code and text cells, starting at 1. Compare the columns for `011` and `101` on pages 19 and 21. Page 22 derives the probability of one solution, and page 28 links to the two worked exercises.

The slides use Qiskit’s displayed bit order, with the ancillas first. Both working notebooks evolve copies of the intermediate states to preserve their signs. The `Originale` folder contains the unchanged Italian notebook.

## Materiali originali e sorgenti

[Notebook italiano originale](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/notebook/02_grover_ausiliari_uncompute.ipynb) · [Lettura HTML](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/lettura/02_grover_ausiliari_uncompute.html) · [Guida alla raccolta](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/LEGGIMI.md)

[TeX italiano](../../Sorgenti/Avanzati_02.tex) · [English TeX](../../Sorgenti/Avanzati_02_en.tex) · [Grafici condivisi](../../Sorgenti/comune/grafici.tex)

Dalla radice del progetto, con XeLaTeX e PyMuPDF installati, esegui i due comandi seguenti.

```sh
python strumenti/compila.py --avanzato 2 --lingua tutte
python Slide/Avanzati_02/verifica.py
```

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · CC BY-NC-SA 4.0

