# Avanzati 10 · Il codice di Steane a sette qubit

[PDF italiano](Avanzati_10.pdf) · [English PDF](Avanzati_10_en.pdf) · [Notebook IT/EN](Avanzati_10_Notebook.zip) · [Verifiche](VERIFICA.md)

Apri l’indice a pagina 2 e passa a pagina 16. Dividi la sindrome in due gruppi di tre bit. Individua il qubit e verifica come agiscono X, Z e H sulla parola codificata. Gli esercizi a pagina 25 rimandano agli svolgimenti alle pagine 26 e 27.

Estrai lo ZIP e segui le istruzioni di `LEGGIMI.md`. Esegui il quaderno italiano o inglese dalla prima cella. In `Originale` trovi una copia integra del quaderno italiano della raccolta.

## Corrispondenza tra le pagine e il quaderno

Le celle sono numerate da 1, includendo il testo. I numeri di pagina coincidono in entrambe le lingue.

| Sezione | Section | Pagine / Pages | Celle / Cells |
| --- | --- | ---: | ---: |
| Posizione e tipo di errore | Error location and type | 3–5 | 1–2 |
| Le sette firme | The seven signatures | 6 | 7–9 |
| Circuito di codifica | Encoding circuit | 7–8 | 10–12 |
| I sei stabilizzatori | The six stabilizers | 9–10 | 13–16 |
| Misura dei controlli | Measuring the checks | 11–15 | 17–22 |
| La sindrome 110110 | Syndrome 110110 | 16 | 23–24 |
| I ventidue casi | The twenty-two cases | 17–20 | 25–27 |
| Le tre porte logiche | Three logical gates | 21 | 28–29 |
| Azione sulle ampiezze | Action on amplitudes | 22 | 30–31 |
| Decodifica | Decoding | 23 | 32–33 |
| CNOT tra due blocchi | CNOT between blocks | 24 | 34–35 |
| Esercizi e soluzioni | Exercises and solutions | 25–27 | 36 |
| Sintesi e riferimenti | Summary and references | 28–29 | 1–2, 37 |
| Guida al quaderno | Notebook guide | 30–31 | 3–6 |

## English · The Steane code on seven qubits

Start with the contents on page 2 and turn to page 16. Split the syndrome into two groups of three bits. Locate the qubit and check how X, Z and H act on the codeword. Page 25 links to the worked solutions on pages 26 and 27.

Extract the archive and follow `LEGGIMI.md`. Run the English notebook from the first cell. The table counts code and text cells from 1. The original course notebook remains intact in `Originale`.

## Materiali originali e sorgenti

[Notebook italiano originale](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/notebook/10_steane_sette_qubit.ipynb) · [Lettura HTML](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/lettura/10_steane_sette_qubit.html) · [Guida alla raccolta](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/LEGGIMI.md)

[TeX italiano](../../Sorgenti/Avanzati_10.tex) · [English TeX](../../Sorgenti/Avanzati_10_en.tex) · [Grafici condivisi](../../Sorgenti/comune/grafici.tex)

Dalla radice del progetto, con XeLaTeX e PyMuPDF installati, esegui i due comandi seguenti.

```sh
python strumenti/compila.py --avanzato 10 --lingua tutte
python Slide/Avanzati_10/verifica.py
```

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · CC BY-NC-SA 4.0
