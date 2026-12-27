# Avanzati 00 · Stati, porte e lettura delle misure

[PDF italiano](Avanzati_00.pdf) · [English PDF](Avanzati_00_en.pdf) · [Notebook IT/EN](Avanzati_00_Notebook.zip) · [Verifiche](VERIFICA.md)

Il quaderno 00 apre la raccolta degli argomenti avanzati. Si parte da due ampiezze complesse e si arriva alla matrice densità del qubit di Bob. Servono i numeri complessi, il prodotto matrice-vettore e le nozioni di base di Python. Gli esperimenti impiegano da uno a tre qubit.

L’indice a pagina 2 collega le sezioni in entrambe le lingue. Per lavorare con il codice, estrai lo ZIP, segui `LEGGIMI.md` e apri il quaderno italiano o inglese. A ogni passaggio confronta la previsione con la simulazione. La pagina 24 raccoglie i due esercizi e rimanda alle rispettive soluzioni.

## Corrispondenza tra le pagine e il quaderno

Le celle sono numerate da 1 nell’ordine del file, includendo il testo. I numeri di pagina coincidono in entrambe le lingue.

| Sezione | Section | Pagine / Pages | Celle / Cells |
| --- | --- | ---: | ---: |
| Stato, misura e porte | State, measurement, and gates | 3–5 | 1–2 |
| Avvio e funzioni di visualizzazione | Setup and display functions | 29–30 | 3–4, 8–9 |
| 1. Ampiezze e probabilità | Amplitudes and probabilities | 6–7 | 5–7 |
| 2. Probabilità e frequenza | Probability and frequency | 8–9 | 10–12 |
| 3. Interferenza | Interference | 10–11 | 13–14 |
| 4. Fase e base di misura | Phase and measurement basis | 12–13 | 15–17 |
| 5. Peso binario dei fili | Binary weights of wires | 14–15 | 18–19 |
| 6. Coppia di Bell | Bell pair | 16–18 | 20–22 |
| 7. Registro classico | Classical register | 19–20 | 23–24 |
| Traccia parziale e matrice densità | Partial trace and density matrix | 21–23 | 25–26 |
| Esercizi e soluzioni | Exercises and solutions | 24–26 | 27 |
| Sintesi e riferimenti | Summary and references | 27–28 | 27–28 |

## English

Start with the contents on page 2. For the experiments, extract the notebook archive and follow the setup instructions in `LEGGIMI.md`. Open the English notebook with a fresh kernel. Run the cells in order and compare each prediction with the simulated result. The table counts both text and code cells, starting at 1. Page 24 links to the two worked solutions.

The English edition retains the original Python identifiers. It translates the explanations, instructions, messages, table labels, and solutions. The original Bell diagram has an English caption explaining its labels.

## Materiali originali e sorgenti

[Notebook italiano](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/notebook/00_stati_porte_misure.ipynb) · [Lettura HTML](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/lettura/00_stati_porte_misure.html) · [Guida alla raccolta](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/LEGGIMI.md)

[TeX italiano](../../Sorgenti/Avanzati_00.tex) · [English TeX](../../Sorgenti/Avanzati_00_en.tex) · [Grafici condivisi](../../Sorgenti/comune/grafici.tex)

Dalla radice del progetto, con XeLaTeX e PyMuPDF installati, esegui i due comandi seguenti.

```sh
python strumenti/compila.py --avanzato 0 --lingua tutte
python Slide/Avanzati_00/verifica.py
```

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · CC BY-NC-SA 4.0

