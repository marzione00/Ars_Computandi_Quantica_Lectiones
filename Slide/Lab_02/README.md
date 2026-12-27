# LAB 02 · Qiskit e Q#

**Marzio De Corato e Danilo Bruschi** · Università degli Studi di Milano

[Italiano](Lab_02.pdf) · [English](Lab_02_en.pdf) · [TeX italiano](../../Sorgenti/Lab_02.tex) · [English TeX](../../Sorgenti/Lab_02_en.tex) · [Verifiche](VERIFICA.md)

Le due edizioni seguono lo standard [Ars Computandi Quantica](../STANDARD_ARS_COMPUTANDI_QUANTICA.md) e hanno 34 pagine corrispondenti. Il [LAB 01](../Lab_01/README.md) introduce il calcolo delle ampiezze con NumPy. Qui il confronto con la previsione analitica accompagna gli esempi in Qiskit e in Q#.

## Percorso e corrispondenza con la dispensa QA14

| Pagine QA14 | Pagine attuali | Contenuto |
| --- | --- | --- |
| 1–2 | 1–3 | Copertina, indice, emblema delle due sintassi e metodo di lavoro |
| 3–5 | 4–7 | Circuito HZH, vettore di stato e immagini della base |
| 6–10 | 8–13 | Analogia con Young, misura, simulazione Aer, interferometro e fluttuazioni |
| 11–12 | 14–17 | Operatore, matrici di Pauli e quattro vettori di Bloch |
| 13–16 | 18–20 | Q# come linguaggio, confronto con Qiskit e durata di vita dei qubit |
| 17–19 | 21–23 | Interferometro in Q#, chiamata da Python e cinque serie di conteggi |
| 20–21 | 24–26 | DumpMachine, fasi delle ampiezze e misura dopo la seconda Hadamard |
| 22–23 | 27–30 | Aggiunto, controllo e ripristino coerente degli ausiliari |
| 24–25 | 31–32 | Errore di rilascio, diagnosi e correzione |
| Sintesi aggiunta | 33–34 | Confronto a fase π/2, documentazione e versioni provate |

I commenti prima delle slide riportano gli intervalli del sorgente [LAB_02_qiskit_qsharp.tex nella QA14](https://github.com/marzione00/Ars_Computandi_Quantica_Lectiones/blob/03553f5c8b61220e43d9b907040907132b8babad/Slide/OLD/pacchetto_revisionato_QA14_1/pacchetto_revisionato_QA14/sorgenti/moduli/LAB_02_qiskit_qsharp.tex). Il confronto con la QA3 mostra variazioni di impaginazione, titolo ed emblemi. Tutti i 19 listati e le trascrizioni sono identici alla QA14, commenti e stringhe compresi. Per questo motivo i blocchi di codice e output restano in lingua originale anche nella traduzione inglese.

Le due aperture storiche sono integrate nelle pagine 3 e 18. Le figure descrivono circuiti, probabilità simulate, spazio degli stati e piano complesso. Le otto definizioni condivise usano il prefisso `lab02:`. Le altre definizioni dell’archivio grafico restano invariate.

## Esecuzione degli esempi

Dalla radice del progetto, in un ambiente Python 3.12 dedicato, eseguire i comandi seguenti.

```sh
python -m pip install -r Slide/Lab_02/requirements.txt
python Slide/Lab_02/verifica.py
```

La verifica carica i listati dai sorgenti, ne controlla l’identità rispetto alla QA14 prima di eseguirli e completa la predisposizione dell’ambiente. Comprende le preparazioni degli stati di Bloch, la scansione degli angoli e il controllo del caso di errore. Per un’esecuzione manuale importare NumPy come `np` e assegnare alla stringa `programma_qsharp` il contenuto del listato a pagina 21. Gli esperimenti sono simulazioni locali. Il test di pagina 31 deve produrre un errore, gestito dal programma di verifica.

## Compilazione

Dalla radice del progetto eseguire `python strumenti/compila.py --lab 2 --lingua tutte`. In alternativa usare `latexmk Lab_02.tex` e `latexmk Lab_02_en.tex` da `Sorgenti`. Le dipendenze locali sono l’archivio grafico, il marchio e i caratteri del corso.

Materiale didattico distribuito con licenza [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
