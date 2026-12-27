# Avanzati 09 · Il codice a cinque qubit e le sedici sindromi

[PDF italiano](Avanzati_09.pdf) · [English PDF](Avanzati_09_en.pdf) · [Notebook IT/EN](Avanzati_09_Notebook.zip) · [Verifiche](VERIFICA.md)

Apri l’indice a pagina 2 e passa a pagina 18. Confronta la previsione per ZX2 con i quattro bit misurati. Cerca poi la stessa stringa nella tabella dei sedici casi. Gli esercizi a pagina 25 rimandano agli svolgimenti alle pagine 26 e 27.

Estrai lo ZIP e segui le istruzioni di `LEGGIMI.md`. Esegui il quaderno italiano o inglese dalla prima cella. In `Originale` trovi una copia integra del quaderno italiano della raccolta.

## Corrispondenza tra le pagine e il quaderno

Le celle sono numerate da 1, includendo il testo. I numeri di pagina coincidono in entrambe le lingue.

| Sezione | Section | Pagine / Pages | Celle / Cells |
| --- | --- | ---: | ---: |
| Spazio logico e sindrome | Code space and syndrome | 3–5 | 1–2 |
| La parità di due qubit | Two-qubit parity | 6–7 | 7–10 |
| I quattro stabilizzatori | The four stabilizers | 8–10 | 11–14 |
| Proiettori e parole logiche | Projectors and codewords | 11 | 15–16 |
| Un errore combinato | A combined error | 12 | 17–18 |
| Misura dei controlli | Measuring the checks | 13–16 | 19–24 |
| Tabella dei recuperi | Recovery table | 17 | 25–26 |
| La sindrome 1101 | Syndrome 1101 | 18 | 27–28 |
| Tutti i casi ammessi | All allowed cases | 19–21 | 29–30, 34 |
| Due rotazioni sul qubit 2 | Two rotations on qubit 2 | 22–24 | 31–33 |
| Esercizi e soluzioni | Exercises and solutions | 25–27 | 35 |
| Sintesi e riferimenti | Summary and references | 28–29 | 1–2, 36 |
| Guida al quaderno | Notebook guide | 30–31 | 3–6 |

## English · The five-qubit code and its sixteen syndromes

Start with the contents on page 2 and turn to page 18. Compare the prediction for ZX2 with the four measured bits. Locate the same string in the table of sixteen cases. Page 25 links to the worked solutions on pages 26 and 27.

Extract the archive and follow `LEGGIMI.md`. Run the English notebook from the first cell. The table counts code and text cells from 1. The original course notebook remains intact in `Originale`.

## Materiali originali e sorgenti

[Notebook italiano originale](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/notebook/09_codice_cinque_qubit.ipynb) · [Lettura HTML](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/lettura/09_codice_cinque_qubit.html) · [Guida alla raccolta](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/LEGGIMI.md)

[TeX italiano](../../Sorgenti/Avanzati_09.tex) · [English TeX](../../Sorgenti/Avanzati_09_en.tex) · [Grafici condivisi](../../Sorgenti/comune/grafici.tex)

Dalla radice del progetto, con XeLaTeX e PyMuPDF installati, esegui i due comandi seguenti.

```sh
python strumenti/compila.py --avanzato 9 --lingua tutte
python Slide/Avanzati_09/verifica.py
```

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · CC BY-NC-SA 4.0
