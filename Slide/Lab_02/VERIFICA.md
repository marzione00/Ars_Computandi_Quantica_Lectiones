# LAB 02 · Rapporto di verifica

Base di lavoro su GitHub, `marzione00/Ars_Computandi_Quantica_Lectiones`, commit `03553f5c8b61220e43d9b907040907132b8babad`. Sorgente di riferimento QA14, blob `7977dd29d5d452856adedc31f1aea62e64928f4d`. Il PDF storico ha 25 pagine.

## Conservazione e ampliamenti

- Le due edizioni contengono 34 pagine nello stesso ordine. Il materiale di origine è mappato nei commenti TeX e nel README della cartella del laboratorio nella repository.
- Il confronto integrale con la QA14 conferma 19 blocchi identici e nello stesso ordine, con 100 righe non vuote di codice e output. In entrambe le lingue restano i nomi, le stringhe, i commenti e le stampe originali. Nel testo inglese la spiegazione degli esempi è tradotta.
- Il testo distingue l’ordine temporale H, T, S dal prodotto matriciale STH. La spiegazione di Q# distingue il controllo a tempo di esecuzione dal controllo statico e presenta la correzione del rilascio errato.
- I chiarimenti includono il calcolo delle due colonne di HZH, la derivazione della frangia, il confronto fra frequenze e probabilità, i quattro stati di Bloch, la fase relativa, le due azioni della preparazione controllata e il ripristino degli ausiliari. La slide 33 aggiunge un esempio svolto comune ai due ambienti.
- Otto nuove definizioni in `comune/grafici.tex` con prefisso `lab02:`. Il file del pacchetto LAB 01 è conservato integralmente come prefisso del nuovo archivio.

## Controlli sui PDF

| Verifica | Italiano | Inglese |
| --- | ---: | ---: |
| Passate XeLaTeX da cartella pulita | 3 | 3 |
| Pagine e identificativi corrispondenti | 34 | 34 |
| Segnalibri con destinazione verificata | 34 | 34 |
| Collegamenti interni con destinazione verificata | 164 | 164 |
| Parole fuori dal foglio | 0 | 0 |
| Errori, box overfull, caratteri mancanti, riferimenti irrisolti o destinazioni duplicate nell’ultimo log | 0 | 0 |

I file di registrazione riportano come sorgenti TeX locali il documento della lingua e `comune/grafici.tex`. Tutte le pagine sono state renderizzate a 1280 × 720, esaminate in tavole di controllo e confrontate dopo le modifiche. Sono state riesaminate le pagine cambiate e, in particolare, le etichette dei grafici.

## Esecuzione dei programmi

Python 3.12.16 con NumPy 2.5.5, Qiskit 2.6.3, Qiskit Aer 0.18.4 e QDK 1.35.0. Il programma `verifica.py` e la lista delle dipendenze si trovano nei pacchetti Sorgenti e GitHub.

- Qiskit ha confermato il vettore finale, l’identità HZH = X, 4096 esiti uguali a 1 e le componenti dei quattro vettori di Bloch di norma unitaria. Aer ha riprodotto i sei valori della QA14 alla quarta cifra decimale con il seme indicato.
- Il QDK ha eseguito l’interferometro su cinque angoli, con 2000 prove per angolo. Agli estremi si osservano gli esiti certi previsti. Per i punti intermedi il test confronta le frequenze con la probabilità teorica. Le stampe storiche restano invariate perché il campionamento Q# senza seme fissato può produrre conteggi diversi.
- Il controllo dello stato ha mostrato le due coppie di ampiezze riportate nella dispensa. Il nome storico di DumpMachine e quello documentato dal QDK sono stati accettati dall’ambiente provato.
- La preparazione seguita dall’aggiunto ha dato 500 esiti Zero su 500. Un test aggiuntivo ha verificato entrambi i valori del controllo con 500 prove per ramo. Il rilascio intenzionalmente errato ha prodotto ReleasedQubitNotZero. Dopo Reset il test è riuscito.
- Si tratta di simulazioni locali. Non sono state eseguite misure su processori quantistici o prove didattiche con studenti.

## Integrazione

Sono stati controllati gli identificativi, le figure, i blocchi di codice e i PDF di entrambi i laboratori. Le sezioni locali Esercizi e guide e Sorgenti sono state aperte in Chromium con larghezze di 390 e 1366 pixel, verificando i percorsi dei laboratori e l’assenza di scorrimento orizzontale. È stato corretto l’ingombro dell’etichetta nascosta del pulsante di ricerca su schermi stretti.

Lo ZIP GitHub integra cumulativamente LAB 01 e LAB 02 nella base indicata. Non include gli otto moduli teorici né l’archivio storico. Non è stato eseguito il collaudo completo del resto del corso e il ramo remoto è invariato.
