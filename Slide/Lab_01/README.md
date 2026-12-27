# LAB 01 — Setup, NumPy e convenzioni operative

**Marzio De Corato e Danilo Bruschi** · Università degli Studi di Milano

[PDF italiano](Lab_01.pdf) · [English PDF](Lab_01_en.pdf) · [Sorgente italiano](../../Sorgenti/Lab_01.tex) · [English source](../../Sorgenti/Lab_01_en.tex) · [Esercizi e guide](../../Laboratorio/README.md)

Le dispense hanno 98 pagine corrispondenti e adottano lo standard [Ars Computandi Quantica](../STANDARD_ARS_COMPUTANDI_QUANTICA.md). Gli otto moduli teorici restano invariati. Il materiale è distribuito con licenza CC BY-NC-SA 4.0.

## Percorso

| Pagine | Contenuto |
| --- | --- |
| 1–3 | Copertina, indice navigabile, contesto della dispensa originaria |
| 4–12 | Convenzioni di Nielsen e Chuang, basi, coerenza, lettura |
| 13–23 | Impostazione: obiettivi, elenco notebook, installazione e ambienti |
| 24–40 | Funzioni NumPy, verifiche, prodotti tensoriali, misura, evoluzione e matrice densità |
| 41–44 | Circuito equivalente nei tre ambienti |
| 45–57 | Richiami, traduzioni fra ambienti, Hadamard, HZH, interferometro parametrico |
| 58–67 | Modelli deterministico, probabilistico e quantistico |
| 68–75 | Somma di ampiezze, cammini distinguibili, memoria e visibilità |
| 76–91 | Stati, fasi, discriminazione, costo statistico e porte elementari |
| 92–97 | Confronto HH/HZH, computo dei cammini e interferenza |
| 98 | Fonti e licenza |

## Origine, conservazione e verifica

Il riferimento testuale è `Slide/OLD/pacchetto_revisionato_QA14_1/pacchetto_revisionato_QA14/sorgenti/moduli/LAB_01_setup_numpy.tex`, con PDF originario di 84 pagine. Base della repository: `03553f5c8b61220e43d9b907040907132b8babad`. Il confronto con QA3 ha confermato la corrispondenza dei contenuti sostanziali; la QA14 corregge refusi di notazione.

- Tutti i blocchi sostanziali di testo, tabelle, formule, esempi e riferimenti ai notebook sono stati mappati sul nuovo percorso. I commenti dei sorgenti riportano gli intervalli di righe QA14. Le due copertine originarie sono state riorganizzate in copertina e pagina di contesto, mantenendo corso, autori, affiliazione, durata e la mappa storica di 14 capitoli.
- Tutte le 265 righe non vuote di codice e output sono identiche e nell'ordine originario. La loro suddivisione in pagine non altera l'esecuzione consecutiva. Le trascrizioni storiche, gli identificatori, i commenti e le stringhe dei listati sono lasciati in originale anche nell'edizione inglese.
- Le figure originarie sono ridisegnate con lo stile del corso; a supporto della lettura sono aggiunti il confronto delle probabilità, le frange e i cammini. Le nuove chiavi `lab01:` sono nell'archivio unico; il blocco preesistente è conservato byte per byte.
- Chiarimenti espliciti: l'ordine del primo fattore tensoriale rispetto all'indice Qiskit; la probabilità nulla nella misura proiettiva; la fase globale in U²=iX; le probabilità a priori uguali nella discriminazione non ambigua; il significato della stima statistica rispetto a un riferimento. I richiami ai capitoli 12–13 e al corso di 42 ore sono qualificati come storici. Corretti alcuni refusi e accordi. Il titolo relativo ai due circuiti non li definisce equivalenti, perché producono esiti opposti.
- Il programma `verifica.py` controlla la corrispondenza dei due file, riesegue i blocchi NumPy utilizzabili e verifica alcuni risultati analitici. I blocchi dipendenti da Qiskit/Q# e l'installazione non sono stati rieseguiti. Gli output della dispensa storica non vengono presentati come risultati di una nuova esecuzione. I notebook d'archivio recuperati comprendono scheletri; la lista originale è conservata, senza inventare notebook o affermare che tutti siano completi. Il `requirements.txt` archiviato impone versioni minime, non un lockfile.

## Compilazione

Da `Sorgenti`:

```bash
latexmk Lab_01.tex
latexmk Lab_01_en.tex
```

Senza latexmk, effettuare tre passate XeLaTeX per ciascun file. Il solo input TeX locale (oltre al file principale) è `comune/grafici.tex`. I font e il marchio sono in `comune`. Il compilatore generale supporta anche `python strumenti/compila.py --lab 1 --lingua tutte`.

Verifica numerica dalla radice della repository:

```bash
python Slide/Lab_01/verifica.py
```

Per dettagli sui controlli effettuati vedere [VERIFICA.md](VERIFICA.md).
