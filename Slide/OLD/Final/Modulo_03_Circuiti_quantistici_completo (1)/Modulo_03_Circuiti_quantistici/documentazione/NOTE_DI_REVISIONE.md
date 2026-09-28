# Esito della revisione — Modulo 03, Circuiti quantistici

La revisione conserva le dodici sezioni e il template del corso. Il PDF passa da 220 a **264 pagine**, delle quali **244 sono slide di contenuto**. Sono state modificate **95 slide preesistenti** e aggiunte **44 slide**, prevalentemente per separare passaggi che prima erano impliciti. Le restanti pagine comprendono copertine e indici.

## Interventi didattici e scientifici

1. **Prerequisiti e rotazioni.** Il calcolo dell’esponenziale segue la decomposizione spettrale del secondo modulo. Sono stati eliminati i riferimenti non necessari a gruppi di rotazioni e stati ridotti. I richiami alle lezioni precedenti accompagnano gli strumenti effettivamente usati.
2. **Geometria del qubit.** Sono esplicitati i prodotti delle ampiezze che determinano le coordinate di Bloch dopo X, Y, Z, H e le porte di fase. L’asse di H è motivato e il rapporto fra le ampiezze dello stato ricorrente è rappresentato con un triangolo. La convenzione degli archi di rotazione è dichiarata.
3. **Composizione e misura.** Sono svolte le proiezioni nella base di Y per i due ordini di H e S. La coniugazione è collegata alla trasformazione degli autovettori. Per la misura si distinguono etichetta dell’esito, probabilità e stato lasciato dall’apparato; entrambi i rami dell’esempio numerico sono proiettati e normalizzati.
4. **Stima della fase.** La seconda serie di misure è motivata e accompagnata da una ricostruzione numerica. La propagazione dell’incertezza passa attraverso piccoli incrementi, approssimazione trigonometrica, pendenza locale e rapporto fra le deviazioni standard. Sono indicati radianti e limiti dell’approssimazione.
5. **Registri ed entanglement.** Il criterio del determinante comprende la ricostruzione dei fattori, i casi con una colonna nulla e la normalizzazione. Sono svolte le quattro preparazioni di Bell e i quattro percorsi del circuito inverso, oltre alle marginali, alle correlazioni e anticorrelazioni nelle basi dichiarate. La statistica locale lungo un asse qualsiasi è ricavata dal vettore congiunto.
6. **Ausiliari e ambiente.** Il ripristino è descritto come una sequenza concreta: calcolare g(x), applicare una fase al risultato e usare l’inversa per riportare l’ausiliario in zero. La registrazione parziale comprende stato dell’ausiliario, prodotto interno e probabilità numeriche. La dimostrazione del divieto di copia sviluppa il confronto fra i prodotti interni e include il caso 0/+.
7. **Decomposizioni.** Le condizioni sui due valori del controllo precedono la scelta di A, B e C; segue una rotazione controllata svolta. Per la Toffoli sono calcolati HSH, il quadrato di V, lo XOR triplo e la cancellazione dei monomi. Le sette porte di fase sono numerate nel circuito e richiamate nei conti. Un diagramma distingue numero di porte e profondità.
8. **Deutsch e programma finale.** Per tutte le funzioni sono mostrate le somme delle quattro componenti; per la negazione compare anche lo stato fra CNOT e X. La griglia conclusiva usa direttamente le etichette 0/1 e +/− delle due misure.

## Prosa, figure e navigazione

Le integrazioni spiegano quale operazione viene eseguita e perché produce il risultato successivo. Le derivazioni più lunghe sono distribuite su pagine successive. Le figure distinguono trasformazioni, preparazioni alternative, ampiezze e probabilità; il diagramma di ambiguità classica di Deutsch presenta due rami alternativi. Sono mantenute le copertine, le sfere di Bloch, i diagrammi TikZ/Quantikz e la navigazione ipertestuale.

## Controlli sulla versione consegnata

- **220 controlli numerici superati**, con tolleranza 2 × 10⁻¹². Comprendono esempi, fasi globali, normalizzazione dei rami, fattorizzazione, circuiti di Bell, registrazione parziale, ripristino, porte controllate, Toffoli e i quattro oracoli di Deutsch.
- La matrice della Toffoli viene ricavata dal circuito effettivamente disegnato, verificando sei CNOT, quattro T, tre T inverse e due H.
- **2096 collegamenti** nel PDF e **1815 controlli delle destinazioni dei comandi di navigazione**; nessun errore interno o destinazione mancante.
- Nessun testo fuori pagina e nessun messaggio LaTeX di debordamento. Tutte le 264 pagine sono state renderizzate e ispezionate; le nuove figure più dense sono state controllate anche a maggiore risoluzione.
- Tutte le figure della presentazione sono vettoriali. I segnalibri individuano le dodici sezioni.

Le verifiche numeriche riguardano gli esempi e le identità selezionate: accompagnano la revisione delle dimostrazioni, senza sostituirla. I teoremi generali di Eulero, universalità e simulazione efficiente rimangono dichiarati come risultati assunti, con le ipotesi e i riferimenti; le costruzioni e gli esempi impiegati vengono invece svolti nel percorso.

## File e riproducibilità

Il pacchetto completo contiene il PDF revisionato, i due moduli precedenti per i rimandi locali, i sorgenti LaTeX/TikZ già pronti e le istruzioni per continuare il progetto. Il documento principale è `sorgenti/Modulo_03_Circuiti_quantistici.tex`; le dodici sezioni, le figure e lo stile si modificano direttamente nei rispettivi file `.tex`. La compilazione usa pdfLaTeX oppure latexmk, come descritto in `LEGGIMI.md`. Il pacchetto non contiene generatori o script Python. I risultati dei controlli della revisione sono conservati in `documentazione/verifiche`.

`documentazione/REGISTRO_REVISIONE.md` riporta la corrispondenza fra le voci dell’audit e le pagine attuali; `CORRISPONDENZA_PAGINE.json` offre la mappa di tutte le 200 slide originarie. Per i collegamenti ai primi due moduli, estrarre l’intero archivio e conservarne le cartelle. Il solo PDF mantiene tutta la navigazione interna.
