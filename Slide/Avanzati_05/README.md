# Avanzati 05 · BB84 e la scelta delle basi

[PDF italiano](Avanzati_05.pdf) · [English PDF](Avanzati_05_en.pdf) · [Notebook IT/EN](Avanzati_05_Notebook.zip) · [Verifiche](VERIFICA.md)

Apri l’indice a pagina 2 e passa a pagina 9. Individua le otto posizioni conservate e le quattro rivelate. Confronta il campione pubblico con i dati che restano ai due partecipanti. Gli esercizi a pagina 18 rimandano agli svolgimenti alle pagine 19 e 20.

Estrai lo ZIP e segui le istruzioni di `LEGGIMI.md`. Esegui il quaderno italiano o inglese dalla prima cella. In `Originale` trovi una copia integra del quaderno italiano della raccolta. I nomi delle colonne usate dal codice, tra cui `posizione` e `disaccordo`, restano in italiano per rendere confrontabili le due esecuzioni.

## Corrispondenza tra le pagine e il quaderno

Le celle sono numerate da 1, includendo il testo. I numeri di pagina coincidono in entrambe le lingue.

| Sezione | Section | Pagine / Pages | Celle / Cells |
| --- | --- | ---: | ---: |
| Basi e campionamento | Bases and sampling | 3–5 | 1–2 |
| Un segnale | One signal | 6–7 | 7–8 |
| La misura intermedia | Intermediate measurement | 8 | 9–11 |
| Selezione dei bit | Sifting | 9 | 12–13 |
| Il campione pubblico | The public sample | 10–11 | 14–16 |
| Regola di Born | Born rule | 12–13 | 17–19 |
| Frequenze osservate | Observed frequencies | 14–15 | 20–22 |
| La coppia di Bell | The Bell pair | 16–17 | 23–24 |
| Esercizi e soluzioni | Exercises and solutions | 18–20 | 25 |
| Sintesi e riferimenti | Summary and references | 21–22 | 1–2, 26 |
| Guida al quaderno | Notebook guide | 23–24 | 3–6 |

## English · BB84 and the choice of bases

Start with the contents on page 2 and turn to page 9. Identify the eight retained positions and the four disclosed ones. Compare the public sample with the data each participant keeps. Page 18 links to the worked solutions on pages 19 and 20.

Extract the archive and follow `LEGGIMI.md`. Run the English notebook from the first cell. The table counts code and text cells from 1. The original course notebook remains intact in `Originale`. Column names used by the code, including `posizione` and `disaccordo`, stay in Italian so you can compare the two runs directly.

## Materiali originali e sorgenti

[Notebook italiano originale](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/notebook/05_bb84_basi_campione_intercettazione.ipynb) · [Lettura HTML](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/lettura/05_bb84_basi_campione_intercettazione.html) · [Guida alla raccolta](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/LEGGIMI.md)

[TeX italiano](../../Sorgenti/Avanzati_05.tex) · [English TeX](../../Sorgenti/Avanzati_05_en.tex) · [Grafici condivisi](../../Sorgenti/comune/grafici.tex)

Dalla radice del progetto, con XeLaTeX e PyMuPDF installati, esegui i due comandi seguenti.

```sh
python strumenti/compila.py --avanzato 5 --lingua tutte
python Slide/Avanzati_05/verifica.py
```

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · CC BY-NC-SA 4.0
