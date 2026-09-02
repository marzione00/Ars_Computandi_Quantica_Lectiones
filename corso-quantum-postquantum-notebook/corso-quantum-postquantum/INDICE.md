# Quantum e Post-Quantum Computing

Duecentoquaranta capitoli in otto laboratori, trenta per laboratorio.

## Come si eseguono

Ogni capitolo è autosufficiente: i sorgenti C++, Python e Q# usati negli
esperimenti sono incorporati nel file `.ipynb` e vengono materializzati in una
cartella temporanea all'avvio. Non occorre alcun file del corso accanto al
notebook, e le celle vanno eseguite nell'ordine in cui compaiono.

In corrispondenza di ciascun riquadro **Previsione** occorre formulare la
risposta prima di eseguire la cella successiva.

## Le cinque famiglie

Ogni laboratorio ripete la medesima progressione: sei capitoli di **lettura
guidata**, sei di **variazione**, sei di **confronto fra i tre linguaggi**, sei
**diagnostici** e sei **esercizi aperti** con soluzione.

## Laboratorio 1 — statistica generatori e collaudo

Dal singolo evento alla distribuzione: generatori classici, conteggi, incertezza, collaudo e relazione.

Cartella `01-statistica-generatori-e-collaudo`.

- `L1-01` Dal singolo evento alla distribuzione
- `L1-02` Ripetere lo stesso esperimento: seme, determinismo e casualità
- `L1-03` Dal sistema fisico al circuito: tre righe, tre livelli di descrizione
- `L1-04` Un qubit come risorsa fisica: allocare, usare, misurare, reimpostare
- `L1-05` Il vettore di stato che l'esperimento non consegna
- `L1-06` Dai conteggi all'inferenza
- `L1-07` Ripetibilità, riproducibilità e fluttuazioni
- `L1-08` Quando una probabilità diventa un dato
- `L1-09` Un piccolo bias: quando diventa un effetto fisico misurabile?
- `L1-10` Hadamard due volte: il primo esperimento di interferenza
- `L1-11` Che cosa significa davvero `shots`
- `L1-12` Il seme del simulatore non è una proprietà della natura
- `L1-13` Tre implementazioni, una sola osservabile
- `L1-14` Cronometrare un esperimento: latenza, throughput e legge di scala
- `L1-15` Tre programmi, un protocollo: che cosa resta invariato cambiando linguaggio?
- `L1-16` Convenzioni, etichette e significato fisico degli esiti
- `L1-17` Quando tre implementazioni possono dirsi compatibili
- `L1-18` La relazione come strumento di diagnosi
- `L1-19` Quando l'istogramma sembra giusto ma il test è sbagliato
- `L1-20` Un'evoluzione non è ancora un esperimento
- `L1-21` Quando il dato non contiene abbastanza informazione
- `L1-22` Che cosa significa «lo stato dopo la misura»?
- `L1-23` Quando il dato è corretto ma l'etichetta è sbagliata
- `L1-24` Stato condiviso, causalità apparente e confronti viziati
- `L1-25` Quando un'anomalia diventa un'evidenza
- `L1-26` Costruire una sorgente e imparare a non fidarsi della sola frequenza
- `L1-27` Dalla probabilità all'ampiezza: perché il modello classico non è sufficiente più
- `L1-28` Un protocollo di validazione: quando un dato merita fiducia
- `L1-29` Progettare l'esperimento che separa due modelli
- `L1-30` Dati, argomento, conclusione: scrivere una relazione scientifica

## Laboratorio 2 — interferenza fase e simulazione

Lo stato come coppia di ampiezze: fase, interferenza, basi di misura e limiti del modello a probabilità.

Cartella `02-interferenza-fase-e-simulazione`.

- `L2-01` Lo stato quantistico come oggetto fisico e matematico
- `L2-02` La fase che non si vede, finché non la facciamo interferire
- `L2-03` Perché un modello a sole probabilità perde l'interferenza
- `L2-04` Informazione di cammino, coerenza e scomparsa dell'interferenza
- `L2-05` La sfera di Bloch come mappa delle osservabili di un qubit
- `L2-06` Quanto è affidabile un simulatore numerico?
- `L2-07` La frangia di interferenza come curva di risposta
- `L2-08` Quanti shots servono per misurare una frangia?
- `L2-09` Cambiare la porta significa cambiare la dinamica
- `L2-10` Cambiare base significa cambiare la domanda fisica
- `L2-11` Fase globale e fase relativa: che cosa può misurare la fisica?
- `L2-12` L'ordine delle operazioni è parte della fisica
- `L2-13` Quattro curve e una domanda fisica
- `L2-14` Una convenzione invisibile alla misura sbagliata
- `L2-15` Cronometrare senza confondere ciò che si misura
- `L2-16` Tre linguaggi, tre punti di vista sullo stesso esperimento
- `L2-17` Due teorie dello stesso esperimento si controllano a vicenda
- `L2-18` Mettere in ordine le evidenze prima della diagnostica
- `L2-19` Quando la probabilità totale smette di valere uno
- `L2-20` Una trasformazione perfettamente unitaria può essere quella sbagliata
- `L2-21` La fase deve trovarsi dove può diventare relativa
- `L2-22` Due matrici diverse possono descrivere la stessa fisica
- `L2-23` Precisione e informazione non sono la stessa cosa
- `L2-24` Quando gli shots ricordano il passato
- `L2-25` Dalle porte alla dinamica di un sistema a due livelli
- `L2-26` Estendere il simulatore significa assumersi nuove responsabilità fisiche
- `L2-27` Progettare l'esperimento prima di vedere i dati
- `L2-28` Un simulatore scientifico deve poter fallire in modo informativo
- `L2-29` Separare ciò che i dati mostrano da ciò che vorremmo concludere
- `L2-30` Chiudere il laboratorio come una storia scientifica completa

## Laboratorio 3 — porte composizione e universalita

Porte come trasformazioni: composizione, commutazione, insiemi universali e costo della traduzione.

Cartella `03-porte-composizione-e-universalita`.

- `L3-01` Da una trasformazione fisica a un prodotto di matrici
- `L3-02` Leggere una porta come movimento sulla sfera di Bloch
- `L3-03` Quando due matrici descrivono la stessa porta fisica
- `L3-04` Tre rotazioni per descrivere una porta arbitraria
- `L3-05` Universalità: coprire uno spazio continuo con parole discrete
- `L3-06` Dal circuito ideale agli impulsi che il dispositivo può realizzare
- `L3-07` Una rotazione continua dietro porte dai nomi discreti
- `L3-08` Quando cambiare asse rende importante l'ordine
- `L3-09` Riordinare un circuito è una trasformazione fisica, non un refactoring
- `L3-10` Un alfabeto finito può descrivere uno spazio continuo?
- `L3-11` Precisione di sintesi e costo della ricerca sono problemi diversi
- `L3-12` Il costo di un circuito dipende dal vocabolario in cui lo si esprime
- `L3-13` Tre implementazioni concordano: quanto vale questa evidenza?
- `L3-14` Angoli diversi possono descrivere la stessa porta
- `L3-15` Il costo dipende dal target di compilazione
- `L3-16` Tre linguaggi, tre livelli di rappresentazione
- `L3-17` Verificare una porta quando la matrice non è osservabile
- `L3-18` Dossier intermedio: quali evidenze abbiamo davvero raccolto?
- `L3-19` Quando l'ordine sbagliato supera un collaudo troppo povero
- `L3-20` Una fase globale può sembrare un errore di porta
- `L3-21` Il coniugio nel verso sbagliato
- `L3-22` Un ramo di Eulero può sembrare corretto finché scegliamo porte speciali
- `L3-23` Gli stati di base possono essere ciechi a un errore di fase
- `L3-24` Un target esattamente raggiungibile non misura la densità
- `L3-25` Cercare la parola più corta
- `L3-26` Ridurre una parola trovata
- `L3-27` Progettare il collaudo di una porta
- `L3-28` Estendere il catalogo del motore C++
- `L3-29` Che cosa il laboratorio stabilisce
- `L3-30` Dalla porta al registro: chiudere il laboratorio come un argomento scientifico

## Laboratorio 4 — registri costo ed entanglement

Registri a più qubit: prodotto tensoriale, costo in memoria, traccia parziale ed entanglement.

Cartella `04-registri-costo-ed-entanglement`.

- `L4-01` Il vettore delle ampiezze
- `L4-02` La scansione a coppie
- `L4-03` Che cosa significa «controllata»
- `L4-04` Quando lo stato si fattorizza
- `L4-05` Il costo, misurato
- `L4-06` La fase globale che diventa relativa
- `L4-07` Variare il numero di qubit
- `L4-08` Variare l'angolo prima della CNOT
- `L4-09` Cento qubit senza statevector
- `L4-10` Porte con più di un controllo
- `L4-11` Profondità contro larghezza
- `L4-12` Variare l'ordine dei qubit
- `L4-13` Lo stato di Bell nelle tre implementazioni
- `L4-14` La traccia parziale, a mano e con la libreria
- `L4-15` Il proprio muro, misurato
- `L4-16` Il registro nelle tre notazioni
- `L4-17` Le correlazioni, non i marginali
- `L4-18` Dossier intermedio del laboratorio quattro
- `L4-19` La coppia visitata due volte
- `L4-20` I bit invertiti
- `L4-21` La matrice grande costruita davvero
- `L4-22` I marginali scambiati per lo stato
- `L4-23` Il tempo misurato sulla prima esecuzione
- `L4-24` Controllo e bersaglio coincidenti
- `L4-25` Misurare il proprio muro
- `L4-26` Estendere il simulatore alle porte a due qubit
- `L4-27` Un simulatore per stati separabili
- `L4-28` Il collaudo completo del simulatore
- `L4-29` Che cosa il costo dimostra e che cosa no
- `L4-30` La relazione sul laboratorio quattro

## Laboratorio 5 — correlazioni di bell e chsh

Correlazioni di Bell: disuguaglianza CHSH, modelli locali, scappatoie e progettazione dell'esperimento.

Cartella `05-correlazioni-di-bell-e-chsh`.

- `L5-01` Misurare lungo una direzione scelta
- `L5-02` La correlazione, e dove i due stati si separano
- `L5-03` Il modello locale più generale
- `L5-04` La combinazione CHSH e il suo valore
- `L5-05` Quante coppie servono
- `L5-06` Che cosa il simulatore non può mostrare
- `L5-07` Variare le quattro direzioni
- `L5-08` Stati parzialmente intrecciati
- `L5-09` Variare il numero di coppie
- `L5-10` Uno stato imperfetto
- `L5-11` Direzioni scelte a caso e con che frequenza funzionano
- `L5-12` La combinazione sulla miscela classica
- `L5-13` Le quattro correlazioni nelle tre implementazioni
- `L5-14` Bell contro miscela, misurato
- `L5-15` Il limite di Tsirelson
- `L5-16` L'esperimento nelle tre notazioni
- `L5-17` Che cosa cambierebbe su una macchina reale
- `L5-18` Il dossier intermedio del laboratorio cinque
- `L5-19` Gli angoli citati a memoria
- `L5-20` La rotazione con il segno sbagliato
- `L5-21` I quattro blocchi non indipendenti
- `L5-22` L'errore sottostimato
- `L5-23` Il valore oltre il limite di Tsirelson
- `L5-24` La conclusione che il simulatore prova la violazione
- `L5-25` Ricavare le direzioni ottimali a mano
- `L5-26` Scrivere un modello locale che imiti i dati
- `L5-27` Progettare l'esperimento su hardware reale
- `L5-28` Il collaudo dell'esperimento
- `L5-29` Le tre scappatoie
- `L5-30` La relazione sul laboratorio cinque

## Laboratorio 6 — oracoli e algoritmi di interrogazione

Modello a interrogazioni: oracoli, Deutsch-Jozsa, Simon, Grover e separazioni dimostrate.

Cartella `06-oracoli-e-algoritmi-di-interrogazione`.

- `L6-01` I due contatori
- `L6-02` Le due forme dell'oracolo
- `L6-03` Una sola interrogazione
- `L6-04` Recuperare una stringa nascosta
- `L6-05` La separazione esponenziale dimostrata
- `L6-06` L'amplificazione di ampiezza
- `L6-07` Variare il numero di giri di Grover
- `L6-08` Grover con più soluzioni
- `L6-09` Variare la taglia del problema
- `L6-10` Funzioni fuori dalla promessa
- `L6-11` L'oracolo di valore, con l'ausiliario
- `L6-12` Il costo della diffusione su circuito
- `L6-13` Bernstein e Vazirani nelle tre implementazioni
- `L6-14` Grover, simulatore contro circuito
- `L6-15` Simon: la parte quantistica e quella classica
- `L6-16` L'oracolo nelle tre notazioni
- `L6-17` Il costo reale di un algoritmo a oracolo
- `L6-18` La relazione del laboratorio sei
- `L6-19` Il costo misurato al contrario
- `L6-20` L'ausiliario dimenticato
- `L6-21` I giri di Grover aumentati per sicurezza
- `L6-22` La promessa violata
- `L6-23` Le stringhe di Simon non indipendenti
- `L6-24` L'algoritmo che legge la funzione
- `L6-25` Scrivere un oracolo che non si possa leggere
- `L6-26` Grover senza conoscere il numero di soluzioni
- `L6-27` Costruire un oracolo da un problema reale
- `L6-28` Il collaudo degli algoritmi a oracolo
- `L6-29` Che cosa le separazioni dimostrano
- `L6-30` La relazione sul laboratorio sei

## Laboratorio 7 — fourier stima di fase e shor

Trasformata di Fourier quantistica, stima di fase, ricerca del periodo e algoritmo di Shor.

Cartella `07-fourier-stima-di-fase-e-shor`.

- `L7-01` La trasformata come circuito
- `L7-02` A che cosa serve la trasformata
- `L7-03` La stima di fase e la sua precisione
- `L7-04` La riduzione classica, che viene prima
- `L7-05` Dalle misure al periodo
- `L7-06` Shor completo, e quanto ne è quantistico
- `L7-07` Variare i qubit di conteggio
- `L7-08` Variare la scelta di a
- `L7-09` Variare la taglia di N
- `L7-10` Omettere gli scambi finali
- `L7-11` Il costo dell'esponenziazione modulare
- `L7-12` La profondità del circuito
- `L7-13` La trasformata nelle tre implementazioni
- `L7-14` La stima di fase, simulata e su circuito
- `L7-15` Le due metà di Shor, misurate
- `L7-16` La trasformata nelle tre notazioni
- `L7-17` Le risorse per una chiave vera
- `L7-18` La relazione del laboratorio sette
- `L7-19` Gli scambi finali dimenticati
- `L7-20` L'inversa con le fasi non coniugate
- `L7-21` Il collaudo su una fase generica
- `L7-22` La probabilità garantita scambiata per tipica
- `L7-23` Il periodo accettato senza verifica
- `L7-24` Il conto delle risorse sulla versione semplificata
- `L7-25` Troncare le rotazioni piccole
- `L7-26` Ripetere invece di aggiungere qubit
- `L7-27` Stimare le risorse per una chiave reale
- `L7-28` Il collaudo dell'algoritmo completo
- `L7-29` Che cosa Shor dimostra
- `L7-30` La relazione sul laboratorio sette

## Laboratorio 8 — rumore e correzione d errore

Matrice densità, canali di rumore, codici a ripetizione, sindromi e soglia di correzione.

Cartella `08-rumore-e-correzione-d-errore`.

- `L8-01` Dal vettore alla matrice
- `L8-02` I canali di rumore
- `L8-03` La decoerenza, e il debito del laboratorio 2
- `L8-04` Codificare non è copiare
- `L8-05` Quando il codice è preferibile
- `L8-06` La soglia e il fattore mille
- `L8-07` Variare il parametro di rumore
- `L8-08` Variare la taglia del codice
- `L8-09` Variare i livelli di concatenazione
- `L8-10` Rumore e profondità
- `L8-11` Quando il rumore non è indipendente
- `L8-12` Il costo di simulare il rumore
- `L8-13` Il rumore nelle tre implementazioni
- `L8-14` La sindrome come circuito
- `L8-15` Il costo della correzione, in porte
- `L8-16` La correzione nelle tre notazioni
- `L8-17` Il conto finale delle risorse
- `L8-18` La relazione del laboratorio otto
- `L8-19` Il controllo che contiene il trattamento
- `L8-20` Il codice usato contro il rumore sbagliato
- `L8-21` La sindrome che rivela il dato
- `L8-22` Il canale non normalizzato
- `L8-23` La soglia citata come numero universale
- `L8-24` La decoerenza scambiata per un difetto
- `L8-25` Il codice a nove qubit di Shor
- `L8-26` Misurare il rumore di un dispositivo
- `L8-27` Il conto delle risorse, rifatto da zero
- `L8-28` Il collaudo del simulatore con rumore
- `L8-29` Che cosa il corso ha stabilito
- `L8-30` La relazione conclusiva

