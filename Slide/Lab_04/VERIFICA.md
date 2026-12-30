# LAB 04 · Verifica delle due edizioni

## Conservazione del materiale

La base è il [sorgente QA14](https://github.com/marzione00/Ars_Computandi_Quantica_Lectiones/blob/03553f5c8b61220e43d9b907040907132b8babad/Slide/OLD/pacchetto_revisionato_QA14_1/pacchetto_revisionato_QA14/sorgenti/moduli/LAB_04_primitive_codice.tex), oggetto Git `d23aa5b0dfa7f4d0d4decdbbe5f7da543297ed9b`. Il PDF originale ha 11 pagine. L’edizione precedente QA3 riporta gli stessi listati. La nuova edizione sviluppa le cinque attività del testo di chiusura e conserva la corrispondenza tra le due lingue.

| Controllo | Esito |
| --- | --- |
| Codice QA14 | 4 listati su 4, 39 righe non vuote per lingua |
| Impaginazione del codice | 5 blocchi visivi. Il listato di Deutsch è diviso fra le pagine 9 e 14 |
| PDF | 26 pagine, 26 segnalibri e 137 collegamenti interni per lingua |
| Disegni | 8 definizioni comuni con prefisso `lab04:`, aggiunte in coda a `grafici.tex` |
| Notebook | 5 celle di codice eseguite singolarmente e validate con nbformat |

Il programma `verifica.py` ricompone le due parti del listato di Deutsch, confronta i blocchi di entrambe le lingue con l’impronta dell’originale e controlla che siano presenti anche nelle celle del quaderno. Verifica inoltre l’impronta del codice del notebook prima di eseguirlo. I risultati numerici non entrano nel calcolo dell’impronta.

```text
QA14 SHA-256  14605807f6806d63a7ceac390081960e751f000bed96257ff1dc8543a85423bb
Celle SHA-256 718395604003c6a05a702bb802b34e091e47f3cfae7b4a1f038d96d4d55b1fc0
```

## Controlli numerici

Python 3.12.16 e NumPy 2.5.5. Le cinque celle sono state eseguite in IPython con azzeramento delle variabili fra le prove e poi rieseguite in cinque ambienti Python indipendenti. Il notebook di archivio conteneva una sola cella di calcolo con un’importazione esterna. Il nuovo quaderno incorpora le definizioni necessarie.

| Attività | Risultato |
| --- | --- |
| Hadamard | Norma unitaria e probabilità 1/2 per ciascun esito |
| Copia | L’uscita della CNOT su +0 dà peso 1/2 a 00 e 11. Due copie di + darebbero peso 1/4 a ciascun esito |
| Ritorno di fase | Controllate le quattro permutazioni e le otto combinazioni di funzione e ingresso |
| Deutsch | Verificati i quattro vettori intermedi per la funzione identità e le probabilità finali per tutte e quattro le funzioni |
| Protocolli | Matrice di Gram uguale all’identità e quattro messaggi decodificati correttamente. Per il teletrasporto i quattro esiti hanno peso 1/4 e fedeltà finale unitaria |

La prova supplementare del teletrasporto usa sei stati degli assi di Bloch e 32 vettori complessi normalizzati, generati con seme 2026. Tutte le 152 correzioni recuperano l’ingresso entro la tolleranza numerica. Nel ramo 11 la correzione ZX annulla esattamente XZ. Ripetendo XZ come nel LAB 03 si recupera l’opposto del vettore, equivalente a meno di fase globale nel ramo misurato.

## Compilazione e sito

Tre passaggi XeLaTeX da cartelle pulite per lingua. Controllati i registri finali, i file di ingresso, le 52 pagine renderizzate, le destinazioni dell’indice e i cinque collegamenti dalla guida alle attività. Nessun errore di compilazione, testo eccedente, glifo mancante o riferimento irrisolto.

Verificati il catalogo dei quattro laboratori e le viste Esercizi e Sorgenti in Chromium a 390 e 1.366 pixel. Il collaudo riguarda i laboratori e le parti del sito interessate. Le prove sono simulazioni locali. Non sono state eseguite misure su hardware quantistico né prove in aula.

## Notebook inglesi

Le cinque attività della pagina 25 sono state eseguite separatamente in IPython con Python 3.12.16 e NumPy 2.5.5. Ogni blocco definisce le matrici che usa. La verifica riguarda la normalizzazione e l’unitarietà, entrambe le marginali dell’esempio sulla copia, le otto identità vettoriali del ritorno di fase e i quattro casi di Deutsch.

Per la codifica superdensa, tutte le parole sono state decodificate con probabilità unitaria. Nel teletrasporto dello stato preparato nel terzo esercizio del LAB 03, i quattro rami hanno peso 1/4 e fedeltà finale uno. Scambiando l’ordine della correzione nel ramo 11, il prodotto interno diventa −1 e la fedeltà rimane uno.

I due file sono stati validati con `nbformat` e le celle di codice sono state eseguite in IPython nello stesso processo. La traccia per gli studenti è distribuita senza risultati. Lo svolgimento include le uscite. A ogni pubblicazione, `strumenti/controlla.py` confronta le consegne nelle due versioni inglesi, controlla la sintassi Python e verifica i numeri di pagina nei rimandi alla dispensa. L’esecuzione numerica rimane una prova locale.
