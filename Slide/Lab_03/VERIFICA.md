# LAB 03 · Verifica delle due edizioni

## Tracciabilità

La base è il documento di 78 pagine `LAB_03_cpp_diagnostica_misure` conservato nella QA14 del corso, commit `03553f5c8b61220e43d9b907040907132b8babad`. L’oggetto Git del sorgente è `50ada9957ad23ef4e54b81e630fa8d802ff1bffb`. I commenti nei sorgenti italiani e inglesi riportano le righe dell’originale.

| Controllo | Esito |
| --- | --- |
| Testo dei listati | 63 blocchi su 63, per un totale di 391 righe non vuote per lingua |
| Composizione | 7 frammenti C++, 21 Python, 1 Q# e 34 blocchi di output |
| Impaginazione | 4 blocchi lunghi divisi in due parti, per 67 ambienti di codice e output |
| Corrispondenza IT/EN | 94 identificativi nello stesso ordine, 11 disegni condivisi |
| PDF | 94 pagine, 94 segnalibri e 410 collegamenti interni per lingua, comprese le sei soluzioni |

Il programma `verifica.py` ricompone le parti in ordine, confronta le due lingue e verifica l’impronta SHA-256 dei blocchi, uniti con un ritorno a capo, prima di eseguirli.

```text
8f26f2b1097605c8e6d201423aeec468adc9dda962c880e6d78b22d10708ac32
```

## Simulazioni

Ambiente di prova con Python 3.12.16, GCC 14.2.0, NumPy 2.5.5, SciPy 1.18.1, Qiskit 2.6.3, Qiskit Aer 0.18.4, QDK 1.35.0 e Matplotlib 3.10.8. Gli esempi incompleti vengono eseguiti con le dichiarazioni, gli ingressi e i cicli forniti da `verifica.py`. Tutte le prove sono locali. Nessun dispositivo quantistico fisico è stato impiegato.

| Prova | Risultato e interpretazione |
| --- | --- |
| Bit probabilistico | Con seme 1234, 2.484 uni e 7.516 zeri su 10.000 estrazioni, come nella QA14 con la libreria C++ provata |
| Vettore di stato | Ampiezze uniformi dopo le Hadamard, da 10 a 24 qubit a passi di due. Il solo vettore a 24 qubit occupa 256 MiB. I tempi storici restano in tabella |
| Due cammini | La simulazione di controllo dà 0,499925 su 200.000 prove. L’originale riporta 0,499725. La previsione è 0,5 |
| Tre filtri | Con valori preassegnati tutti i 25.124 casi selezionati conservano il primo segno. Con i proiettori quantistici la frequenza condizionata finale di +z è circa 0,4855 su 4.999 casi. La previsione è 0,5 |
| Generatore NumPy | A pagina 47 l’esecuzione con seme 7 dà 0,5017, la trascrizione storica 0,5015. Entrambi gli scarti da 0,5 sono inferiori a 0,015. L’archivio non permette di stabilire la causa della differenza |
| Dieci misure in Q# | In ognuna delle 200 ripetizioni, i dieci bit della singola stringa coincidono |
| Deutsch | Verificate tutte e quattro le funzioni con NumPy, 2.048 esecuzioni per funzione su Aer e 200 per funzione in Q#. I risultati coincidono con la parità |
| Porte e protocolli | Controllati i commutatori, le rotazioni rispetto all’esponenziale di matrice, le basi X e Z, la coppia di Bell e la miscela, i quattro messaggi della codifica superdensa e i quattro rami del teletrasporto ricostruito su tre qubit |

Il quaderno `Lab_03_Esercizi.ipynb` è stato validato con nbformat. Le sette celle di codice, inclusa l’inizializzazione, sono state eseguite in sequenza nella stessa sessione IPython. Il sistema di prova impediva l’avvio del kernel Jupyter separato, quindi l’interfaccia JupyterLab resta da provare. Sono inclusi due grafici e i risultati di un’esecuzione. La pendenza misurata è −0,4956. Il campione Q# ha dato 986 uni su 4.000. La soglia di trasmissione del 90% è superata per la prima volta con 24 passi, oltre al polarizzatore di preparazione. I conteggi casuali e i tempi possono cambiare.

## Fisica e limiti

I controlli numerici includono la legge di Wien, i rapporti con la legge di Planck, la costante di Stefan–Boltzmann, la luminosità solare, le tre serie spettrali e le lunghezze d’onda di materia. Per un elettrone a 50 keV, il valore storico di 5,48 pm deriva dalla formula non relativistica. La relazione relativistica dà 5,36 pm.

La QA14 consultata non contiene i dati grezzi della regressione fotoelettrica, una serie sperimentale per la cascata o i parametri della pallina da tennis. Le relative cifre sono trascritte e identificate come storiche. Per la regressione è stato ricontrollato lo scarto percentuale a partire dalla stima pubblicata.

## Impaginazione e integrazione

Tre passaggi XeLaTeX per lingua, controllo visivo delle 188 pagine e verifica delle destinazioni interne. Il registro finale non segnala testo eccedente, glifi mancanti o riferimenti irrisolti. XeLaTeX segnala la sostituzione del grassetto matematico non disponibile con il peso ordinario di Latin Modern Math.

Verificate le sezioni Esercizi e Sorgenti del sito in Chromium con larghezze di 390 e 1.366 pixel, i percorsi dei materiali dei tre laboratori e la parte di `strumenti/controlla.py` dedicata ai laboratori. La verifica generale dell’intero corso richiede la repository completa. Le modifiche sono incluse nel pacchetto di integrazione locale.

## Notebook inglesi

La traccia e lo svolgimento riprendono le sei consegne delle pagine 85–86. Lo svolgimento collega ogni esercizio alla pagina pertinente fra 87 e 92. L’esecuzione locale con Python 3.12.16, NumPy 2.5.5, SciPy 1.18.1, Qiskit 2.6.3, QDK 1.35.0, Matplotlib 3.10.8 e GCC 14.2.0 ha dato i seguenti risultati.

| Esercizio | Controllo |
| --- | --- |
| 1 | La pendenza misurata è −0,4956 su cinque taglie di campione, con 1.000 repliche per taglia. |
| 2 | Per sette angoli le due probabilità di zero coincidono con il coseno al quadrato del semiangolo per Rz e con uno per Rx. |
| 3 | Una simulazione Q# ha prodotto 1.041 uni su 4.000 misure. Lo scarto è +1,497 deviazioni standard. Le probabilità teoriche di +Y con segni opposti della fase relativa sono 0,933013 e 0,066987. |
| 4 | Il prodotto delle tre rotazioni riproduce H a meno di fase globale. Il massimo residuo sugli elementi della matrice è inferiore a 10⁻⁶. |
| 5 | Le trasmissioni a 23 e 24 passi sono 0,898201 e 0,902234. Con il polarizzatore di preparazione occorrono 25 elementi. |
| 6 | Il codice C++17 compila e controlla tutte le ampiezze fino a 24 qubit con 256 MiB riservati al vettore. |

I tempi C++ e i conteggi Q# possono variare tra esecuzioni. Le due figure sono state controllate anche nella resa grafica.

I due file sono stati validati con `nbformat` e le celle di codice sono state eseguite in IPython nello stesso processo. La traccia per gli studenti è distribuita senza risultati. Lo svolgimento include le uscite. A ogni pubblicazione, `strumenti/controlla.py` confronta le consegne nelle due versioni inglesi, controlla la sintassi Python e verifica i numeri di pagina nei rimandi alla dispensa. L’esecuzione numerica rimane una prova locale.
