# Avanzati 11 · Il codice di Shor a nove qubit

[PDF italiano](Avanzati_11.pdf) · [English PDF](Avanzati_11_en.pdf) · [Notebook IT/EN](Avanzati_11_Notebook.zip) · [Verifiche](VERIFICA.md)

Apri l’indice a pagina 2 e passa a pagina 18. Confronta le tre posizioni di uno stesso blocco. Segui la correzione di ZX4 e individua le etichette con la stessa sindrome. Gli esercizi a pagina 28 rimandano agli svolgimenti alle pagine 29 e 30.

Estrai lo ZIP e segui le istruzioni di `LEGGIMI.md`. Esegui il quaderno italiano o inglese dalla prima cella. In `Originale` trovi una copia integra del quaderno italiano della raccolta.

## Corrispondenza tra le pagine e il quaderno

Le celle sono numerate da 1, includendo il testo. I numeri di pagina coincidono in entrambe le lingue.

| Sezione | Section | Pagine / Pages | Celle / Cells |
| --- | --- | ---: | ---: |
| Tre blocchi di tre qubit | Three blocks of three qubits | 3–6 | 1–2 |
| La fase del blocco | Phase of a block | 7–8 | 7–9 |
| Codifica a nove qubit | Nine-qubit encoding | 9–10 | 10–12 |
| Gli otto stabilizzatori | The eight stabilizers | 11–12 | 13–16 |
| Misura dei controlli | Measuring the checks | 13–17 | 17–22 |
| Errori equivalenti | Equivalent errors | 18 | 23–24 |
| Ventidue sindromi | Twenty-two syndromes | 19 | 25–26 |
| La sindrome 00110011 | Syndrome 00110011 | 20 | 27–29 |
| Le ventotto etichette | The twenty-eight labels | 21–24 | 30–32 |
| Rotazioni sul qubit 7 | Rotations on qubit 7 | 25–27 | 33–35 |
| Esercizi e soluzioni | Exercises and solutions | 28–30 | 36 |
| Sintesi e riferimenti | Summary and references | 31–32 | 1–2, 37 |
| Guida al quaderno | Notebook guide | 33–34 | 3–6 |

## English · Shor’s code on nine qubits

Start with the contents on page 2 and turn to page 18. Compare the three positions in one block. Trace the correction of ZX4 and locate labels that share a syndrome. Page 28 links to the worked solutions on pages 29 and 30.

Extract the archive and follow `LEGGIMI.md`. Run the English notebook from the first cell. The table counts code and text cells from 1. The original course notebook remains intact in `Originale`.

## Materiali originali e sorgenti

[Notebook italiano originale](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/notebook/11_shor_codice_nove_qubit.ipynb) · [Lettura HTML](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/lettura/11_shor_codice_nove_qubit.html) · [Guida alla raccolta](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/LEGGIMI.md)

[TeX italiano](../../Sorgenti/Avanzati_11.tex) · [English TeX](../../Sorgenti/Avanzati_11_en.tex) · [Grafici condivisi](../../Sorgenti/comune/grafici.tex)

Dalla radice del progetto, con XeLaTeX e PyMuPDF installati, esegui i due comandi seguenti.

```sh
python strumenti/compila.py --avanzato 11 --lingua tutte
python Slide/Avanzati_11/verifica.py
```

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · CC BY-NC-SA 4.0
