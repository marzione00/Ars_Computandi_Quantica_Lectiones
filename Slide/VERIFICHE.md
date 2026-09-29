# Verifiche — revisione dell'apertura, 28 settembre 2026

La revisione parte dai cinque TeX di `Seminario_sorgenti(1).zip`. Il vecchio PDF dell'introduzione è il riferimento editoriale. Il corso conserva una sola versione completa, con nomi neutri.

## Intervento e conservazione

Il modulo 1 si apre con dodici slide: copertina; avvertimento e citazioni integrali di Feynman; progetto del simulatore; Quantum Lab; fenomeno, modello e programma; verifica; scenari; calcolo numerico; incertezza dei dati; ipotesi fisiche; indice; primo scenario.

Tre nuove pagine del primo capitolo ricavano la legge del moto uniforme e svolgono il confronto in Quantum Lab. Le due guide alla lettura si trovano alla fine del PDF, con collegamenti dall'indice e di ritorno. Nell'archivio grafico sono state aggiunte quindici definizioni, compresi indice e QR vettoriale.

Il confronto testuale, rimuovendo soltanto le tre pagine aggiunte, restituisce esattamente il corpo originale dal capitolo 1 alla conclusione. La copertina è invariata. I sorgenti dei moduli 2–4 sono identici byte per byte a quelli ricevuti; l'archivio grafico conserva integralmente il contenuto precedente. I parametri del tema Seminario restano gli stessi.

## Ripristino richiesto dall’autore

La correzione successiva riguarda esclusivamente la slide di Feynman e la documentazione. Il sorgente del modulo 1 è identico alla consegna precedente in ogni punto esterno al blocco di quella slide. Per il ripristino è stato ricompilato il modulo 1; i sorgenti, i PDF degli altri tre moduli e `grafici.tex` sono conservati. Il confronto dei testi estratti conferma che soltanto la pagina 2 del modulo 1 è cambiata: le altre 518 pagine coincidono con la consegna precedente. La pagina ripristinata è stata renderizzata e controllata visivamente.

## Compilazione e PDF

Ogni modulo è stato compilato con pdfLaTeX per tre passaggi consecutivi, partendo da ausiliari puliti. I file `.fls` registrano come dipendenze TeX locali soltanto il sorgente del modulo e `grafici.tex`.

| Modulo | Pagine PDF |
| --- | ---: |
| 01 | 519 |
| 02 | 514 |
| 03 | 419 |
| 04 | 826 |
| **Totale** | **2.278** |

Le sequenze possono occupare più pagine mantenendo lo stesso numero di slide. Il modulo 1 comprende 469 slide numerate e due pagine di consultazione prive di incremento del contatore.

I log finali non presentano errori, Overfull, caratteri mancanti, riferimenti indefiniti, destinazioni duplicate o richieste residue di ricompilazione. I font sono incorporati, senza Type 3. Il controllo del testo estratto non rileva elementi esterni alle pagine.

Apertura, attività aggiunte e guide sono state renderizzate con Poppler e ispezionate visivamente. Sono stati corretti gli spazi dell'indice e la distanza di alcune didascalie dai disegni. L'ispezione visiva riguarda le pagine interessate dall'intervento; non ripete una revisione didattica integrale dei quattro moduli.

## Coerenza didattica, geometrica e numerica

- L'apertura distingue dati simulati, soluzione di riferimento e misure sperimentali indipendenti. Calcolo, preparazione e ipotesi fisiche occupano pagine separate.
- I diagrammi dichiarano lo spazio rappresentato. Gli esempi riportano dati, unità, trasformazioni algebriche, sostituzioni e interpretazione.
- Con posizione iniziale `1 m`, durata `0,5 s` e velocità `+2 m/s` e `−2 m/s`, gli spostamenti sono `+1 m` e `−1 m`, le posizioni finali `2 m` e `0 m`, la distanza `2 m`. Gli estremi delle rette TikZ coincidono con questi valori.
- La tabella per velocità `−2, −1, 0, 1, 2 m/s` restituisce posizioni `0, 0,5, 1, 1,5, 2 m`; il diagramma usa le medesime coordinate.
- La fascia dell'incertezza iniziale trasla a velocità comune, conservando la larghezza. Un intervallo ammesso richiede un'ipotesi ulteriore per essere associato a una distribuzione di probabilità.
- Il moto uniforme aggiornato con `x += v*h` è esatto in aritmetica esatta. Il confronto dettagliato dell'errore di Eulero resta affidato al moto accelerato già presente nel capitolo.

I controlli sono editoriali, analitici e numerici; non è stata svolta una sperimentazione didattica con studenti.

## Fonti e collegamenti

La slide «Un importante avvertimento iniziale» è stata ripristinata con titolo, entrambe le citazioni integrali e attribuzione dalla pagina 3 del PDF originale dell'autore. Un confronto letterale verifica la conservazione di tutte le parole e della punteggiatura, normalizzando soltanto gli spazi dovuti all'impaginazione. Il precedente estratto abbreviato è stato sostituito dal testo completo. L'analogia della partita richiama [Feynman, The Feynman Lectures on Physics, I, §2–1](https://www.feynmanlectures.caltech.edu/I_02.html#Ch2-S1); la frase sulla comprensione della meccanica quantistica è mantenuta distinta, come nell'originale.

[Quantum Lab](https://marzione00.github.io/QuantumLab_Public/) ha risposto alla richiesta HTTP. Sono stati esaminati il codice pubblico della navigazione e i controlli del moto: posizione, due velocità, incertezza, incremento di `0,5 s` e ripristino del tempo dopo una modifica. La funzione di instradamento riconosce indice, capitolo 1 e tutti i dieci percorsi utilizzati dalle slide. Questo controllo non costituisce una verifica dell'intera applicazione interattiva.

Il QR è stato decodificato dall'immagine renderizzata: restituisce l'indirizzo pubblico corretto. Il vecchio dominio è stato eliminato dalla navigazione del modulo 1.

Sono state esaminate 16.030 azioni PDF: 15.339 collegamenti interni, 14 rinvii fra PDF e 677 indirizzi web. Le destinazioni interne e remote si risolvono correttamente rispetto ai quattro file presenti; non risultano azioni Launch. I PDF devono restare nelle rispettive cartelle. La disponibilità online è stata verificata per Quantum Lab e la nuova fonte; il controllo non riguarda tutti i siti citati nei capitoli conservati.

## Archivi

- `Seminario_locale.zip`: quattro PDF, cinque TeX, documentazione e compilatore Python facoltativo.
- `Seminario_sorgenti.zip`: cinque TeX e documentazione, senza PDF o ausiliari.
- `Seminario_github.zip`: cinque TeX, documentazione, compilatore, esclusioni Git e workflow.

Sono verificati integrità CRC, percorsi relativi, numero di sorgenti e assenza di ausiliari. I cinque TeX hanno gli stessi hash nei tre archivi. Il compilatore è stato controllato sintatticamente; il workflow è stato confrontato con la documentazione delle azioni impiegate. Il workflow non è stato eseguito su un repository remoto: le compilazioni verificate sono quelle locali.
