# LAB 01 — Rapporto di verifica IT/EN

Base: `marzione00/Ars_Computandi_Quantica_Lectiones`, commit `03553f5c8b61220e43d9b907040907132b8babad`.
Fonte storica: QA14, `LAB_01_setup_numpy.tex` (PDF di 84 pagine).

| Controllo | Esito |
| --- | --- |
| Numero di pagine | 98 IT, 98 EN |
| Identificatori Beamer | 98 univoci e corrispondenti |
| Segnalibri PDF | 98 per PDF, destinazioni corrispondenti |
| Collegamenti interni nominati | 404 per PDF, destinazioni verificate |
| Compilazione finale XeLaTeX | Tre passate da sorgenti puliti per ciascuna lingua |
| Log dell'ultima passata | Nessun errore, riferimento indefinito, carattere mancante, destinazione duplicata o box overfull rilevato |
| Testo fuori pagina | Nessun blocco di parole fuori dai limiti di pagina |
| Ispezione visiva | Tutte le 196 pagine renderizzate a 1280 × 720, esaminate in tavole di controllo; dopo le ultime correzioni, confronto pixel e riesame delle pagine modificate |
| Conservazione della fonte | Mappatura degli intervalli originali nei sorgenti, copertura dei blocchi sostanziali |
| Listati e trascrizioni | 48 blocchi per lingua; 265 righe non vuote di codice/output della QA14 conservate identiche, nel medesimo ordine |
| Verifica numerica | 27 blocchi Python/NumPy eseguiti con NumPy 2.3.5; controlli analitici superati |
| Archivio grafico comune | 11 nuove definizioni; prefisso originale di 3.229.225 byte identico al blob Git `a960c5e143c11884d59f52f1833d9477bdbd6bc8` |
| Integrazione | Sintassi JavaScript e Python verificata sui file modificati |

## Note e limiti

- Le 14 pagine aggiuntive rispetto al PDF storico derivano dalla riorganizzazione didattica, dalla suddivisione di blocchi densi e dai nuovi elementi grafici; nessun argomento sostanziale è stato rimosso. I riferimenti storici all'organizzazione del corso sono contestualizzati.
- Nell'edizione inglese il testo didattico è tradotto, mentre codice, commenti, stringhe e output storici sono conservati identici. Le trascrizioni non costituiscono output di una nuova esecuzione.
- Quattro blocchi Python dipendenti da SDK/ambiente sono stati esclusi dal test esecutivo. Qiskit, Q#, installazione e compilatore C++ non sono stati eseguiti; i notebook storici parzialmente scheletrici e i requisiti minimi non sono stati riscritti.
- I chiarimenti matematici, tecnici e storico-editoriali sono elencati nel README del LAB.
- Non è stato eseguito il collaudo integrale del sito né ricompilato l'intero corso: gli otto moduli teorici non sono modificati.
- Il pacchetto GitHub è un insieme di file da sovrapporre alla base indicata, non uno snapshot completo della repository. Il ramo remoto non è stato modificato.
