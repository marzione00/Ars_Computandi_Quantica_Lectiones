# Avanzati 01 · Grover su due e tre qubit

[PDF italiano](Avanzati_01.pdf) · [English PDF](Avanzati_01_en.pdf) · [Notebook IT/EN](Avanzati_01_Notebook.zip) · [Verifiche](VERIFICA.md)

Si parte dalla ricerca della stringa `11` fra quattro candidati. Con tre qubit si confrontano la ricerca di `101` e il predicato XOR–AND, che ammette due soluzioni. Servono la regola di Born, la fase relativa, le porte controllate e l’ordine dei bit introdotti in [Avanzati 00](../Avanzati_00/README.md).

L’indice a pagina 2 collega tutte le sezioni. Estrai lo ZIP, leggi `LEGGIMI.md` e apri il quaderno italiano o inglese nella cartella principale. Esegui le celle dall’alto in basso. Nella sezione 4 confronta la probabilità al primo massimo locale con quella ottenuta al sesto passo. La pagina 28 collega i due esercizi alle soluzioni.

**Nota sui segni.** Con Qiskit 2.2.3 il passaggio `s1.evolve(D2)` ha modificato anche i segni delle ampiezze memorizzate in `s1`. I quaderni di lavoro applicano il diffusore a una copia e verificano i quattro segni prima di mostrare la tabella. La cartella `Originale` conserva il quaderno italiano senza modifiche. Il grafico originale nella sezione 3 anticipa la ricerca su otto candidati della sezione 4.

## Corrispondenza tra le pagine e il quaderno

Le celle sono numerate da 1, includendo il testo. I numeri di pagina coincidono in entrambe le lingue.

| Sezione | Section | Pagine / Pages | Celle / Cells |
| --- | --- | ---: | ---: |
| Piano della ricerca e riflessioni | Search plane and reflections | 3–4, 15 | 1–2 |
| Avvio e visualizzazione | Setup and display functions | 33–34 | 3–6 |
| 1. Oracolo di fase | Phase oracle | 5–8 | 7–8 |
| 2. Diffusore | Diffuser | 9–11 | 9–10 |
| 3. Una soluzione su quattro | One solution out of four | 12–14 | 11–13 |
| 4. Iterazioni su tre qubit | Iterations on three qubits | 15–20 | 13–16 |
| 5. Lettura e verifica | Readout and verification | 21–22 | 17–18 |
| 6. Predicato XOR–AND | XOR–AND predicate | 23–26 | 19–21 |
| Costo dei circuiti | Circuit costs | 27 | 8, 10, 15, 20 |
| Esercizi e soluzioni | Exercises and solutions | 28–30 | 22 |
| Sintesi e riferimenti | Summary and references | 31–32 | 21–23 |

## English

Open the contents on page 2. Extract the archive and follow the instructions in `LEGGIMI.md`. Choose the English notebook at the top level and run the cells in order. The table counts code and text cells, starting at 1. Page 28 links to both worked solutions.

Both working notebooks preserve the intermediate signs by applying the diffuser to a copy of the state vector. The `Originale` folder contains the unchanged Italian source. The original plot in section 3 previews the eight-candidate experiment in section 4.

## Materiali originali e sorgenti

[Notebook italiano originale](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/notebook/01_grover_due_e_tre_qubit.ipynb) · [Lettura HTML](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/lettura/01_grover_due_e_tre_qubit.html) · [Guida alla raccolta](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/LEGGIMI.md)

[TeX italiano](../../Sorgenti/Avanzati_01.tex) · [English TeX](../../Sorgenti/Avanzati_01_en.tex) · [Grafici condivisi](../../Sorgenti/comune/grafici.tex)

Dalla radice del progetto, con XeLaTeX e PyMuPDF installati, esegui i due comandi seguenti.

```sh
python strumenti/compila.py --avanzato 1 --lingua tutte
python Slide/Avanzati_01/verifica.py
```

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · CC BY-NC-SA 4.0

