# Istruzioni per modifiche manuali e sviluppo con LLM

Leggere questo file, il README e il modulo interessato prima di modificare il corso. Le istruzioni dell'autore nella conversazione corrente prevalgono. Il titolo del corso è **Quantum e post-quantum computing**. La repository e la pagina delle lezioni si chiamano **Ars Computandi Quantica · Lectiones**; il nome Ars Computandi Quantica, senza aggiunte, indica il libro online e il marchio delle slide. Il formato delle nuove presentazioni è **Ars Computandi Quantica**. I moduli precedenti conservano i loro sorgenti fino alla revisione individuale.

## Struttura vincolante

- I sorgenti risiedono nella cartella `Sorgenti` alla radice della repository. I PDF pubblicati, i README e i programmi di verifica restano in `Slide/Modulo_NN`.
- Un solo sorgente `.tex` per modulo e per lingua: `Sorgenti/Modulo_NN.tex` in italiano, `Sorgenti/Modulo_NN_en.tex` in inglese. I due file hanno le stesse slide, nello stesso ordine e con gli stessi identificativi. Ogni modifica al contenuto si riporta in entrambi.
- Le etichette dei disegni usano `\Lingua{italiano}{inglese}`; i decimali nelle formule dei disegni usano `\Virgola`. Non duplicare i disegni per lingua.
- L’edizione inglese adotta l’ortografia americana, il punto decimale e un registro accademico senza lineette lunghe.
- Il README della radice presenta il repository nel suo insieme. Per ogni nuovo modulo, dispensa o quaderno si aggiunge una sola riga alla tabella corrispondente e si aggiornano i totali, senza paragrafi dedicati. Indicazioni di lettura, esempi e note di revisione stanno nel README del singolo materiale. Lo stile dei titoli delle slide compare nella testata `sito/testata.svg`, con il testo già convertito in tracciati.
- Un solo archivio TeX esterno per la grafica dell'intero corso: `Sorgenti/comune/grafici.tex`. La cartella `comune` contiene anche i caratteri e il marchio, condivisi da tutti i moduli.
- Capitoli e slide sono blocchi consecutivi all'interno del file del modulo, con commenti leggibili e identificativi stabili.
- Preambolo e stile appartengono al file del modulo. Non introdurre cartelle `contenuti`, `supporto`, `figure`, singoli file di slide o file di revisione.
- Modificare direttamente il testo attivo. Sono vietate nuove catene di `\patchcmd`, ridefinizioni differite o sostituzioni del contenuto basate sul numero di pagina/frame.
- Il corso ha una sola versione completa. Usare nomi neutri `Modulo_NN.tex` e `Modulo_NN.pdf`, con il suffisso `_en` per la sola traduzione inglese. Non introdurre altre varianti parallele, selettori di edizione o etichette legate al destinatario. Conservare tutti gli approfondimenti, i calcoli e i passaggi necessari delle sequenze.
- Non rigenerare i sorgenti da copie storiche: i file attivi dei moduli sono i sorgenti autorevoli e devono conservare le modifiche manuali dell'autore.

## Procedura per un modulo futuro

1. Leggere le conclusioni del modulo precedente, fissare prerequisiti, obiettivi, convenzioni, esempi e fonti. I moduli non coinvolti rimangono congelati.
2. Per il modulo in lavorazione usare la convenzione di nome indicata sopra e il preambolo del Modulo 01. Aggiornare numero, titolo, metadati e navigazione. Se cambia il percorso di un documento aggiornare tutti i rinvii e il catalogo.
3. Il nuovo modulo deve compilare direttamente con XeLaTeX, senza definizioni o opzioni per selezionare una versione. Si compila dalla cartella `Sorgenti` e carica esclusivamente `comune/grafici.tex` come dipendenza locale TeX.
4. Scrivere i capitoli direttamente dopo `\begin{document}`. Introdurre ogni blocco con `CAPITOLO` e ogni pagina con `SLIDE`, titolo e identificativo. Il testo deve essere reperibile cercando le parole visibili nella pagina.
5. Usare identificativi nuovi e descrittivi, per esempio `m05:codici:esempio-bit-flip`. Per i grafici aggiungere una chiave `m05:...` nell'archivio unico. Le macro grafiche del solo modulo 1 sono isolate: i nuovi disegni usano chiavi senza collisioni e comandi riutilizzabili espliciti.
6. Svolgere teoria ed esempi prima di disegnare le figure. Costruire i diagrammi dalle stesse quantità del calcolo. Se occorre più spazio, sviluppare il ragionamento in pagine consecutive.
7. Integrare i rinvii ai PDF, aggiornare il compilatore facoltativo e verificare i collegamenti. Il PDF pubblicato si chiama `Modulo_NN.pdf` e risiede in `Slide/Modulo_NN`. Il sito collega ogni modulo al proprio sorgente e raccoglie la cartella nella pagina `#sorgenti`.
8. Compilare ogni modulo tre volte da una copia pulita. Verificare log, resa e contenuto. Se l'intervento riguarda soltanto i sorgenti, confrontare tutte le pagine con il riferimento e spiegare ogni differenza.
9. Consegnare tre ZIP: locale con PDF pronti, sorgenti puliti, repository GitHub. Escludere ausiliari, cache, copie storiche e strumenti temporanei di migrazione. Indicare le verifiche effettive senza attribuire controlli mai svolti.

## Contratto editoriale e didattico


Il corso deve poter essere letto come un libro articolato in slide. Ogni pagina di contenuto presenta un passaggio riconoscibile, introduce i simboli necessari e chiarisce come la conclusione discenda dalla pagina precedente. Quando un passaggio richiede più spazio, suddividerlo in una sequenza di pagine con raccordi espliciti.

Adottare italiano accademico, con periodi articolati quando aiutano a rendere chiare condizioni, cause e conseguenze. Evitare slogan, domande retoriche con risposta immediata, formule come «il punto è» e contrapposizioni automatiche del tipo «non X, ma Y». Definire i termini tecnici; mantenere stabile il lessico lungo i moduli. Correggere refusi e accordi senza alterare il contenuto dell'autore.

Dalla prima pagina di contenuto successiva alla copertina, sviluppare insieme l'interpretazione geometrica e la formulazione matematica. Copertine, indici, bibliografie e altre pagine strutturali mantengono la propria funzione. Una figura deve spiegare la relazione discussa; precisare quando rappresenta lo spazio fisico, il piano complesso, lo spazio degli stati o uno schema del dispositivo.

Per ciascun argomento predisporre: motivazione e prerequisiti; definizioni e ipotesi; interpretazione geometrica; derivazione completa; diversi esempi risolti con difficoltà crescente; controlli del risultato; raccordo al passaggio successivo. La teoria precede gli esempi che la utilizzano. L'ultimo esempio di un blocco prepara, quando possibile, il problema iniziale del successivo.

Gli esempi devono specificare dati, incognite, convenzioni e unità, mostrare le sostituzioni numeriche e interpretare il risultato. Svolgere ciascun prodotto, somma, ramo o caso distinto che sia necessario alla comprensione. Una risposta finale accompagnata da «si ottiene» non sostituisce lo svolgimento. Gli esercizi proposti in aggiunta agli esempi devono avere una soluzione accessibile nello stesso percorso.

Preservare il contesto fisico, la storia, le interpretazioni e i capitoli sull'hardware. Conservare attribuzioni, riferimenti bibliografici e indicazioni di provenienza dei dati. Per nuovi contenuti fattuali, verificare le fonti primarie pertinenti; distinguere risultati teorici, dati simulati e misure sperimentali. Non introdurre citazioni ricostruite o non consultate.

## Completezza matematica

Prima della stesura fissare basi, ordine degli indici, convenzione per il prodotto interno, unità, dominio dei parametri e ordine di applicazione degli operatori. Riutilizzare le convenzioni dei moduli precedenti. Dichiarare espressamente eventuali nuove ipotesi.

Per numeri complessi e algebra lineare, esplicitare coniugazione, trasposizione, prodotti riga per colonna, sistemi di equazioni, normalizzazione e controlli per sostituzione. Per probabilità e misura, elencare gli esiti rilevanti, calcolare i pesi, verificarne la somma e distinguere probabilità congiunte, marginali e condizionate.

Nei sistemi composti dichiarare l'ordine della base tensoriale e seguire ogni ramo attraverso le porte. Distinguere fase globale e fase relativa; controllare segni e fattori di normalizzazione. Per misure condizionate trattare separatamente gli esiti di probabilità nulla, senza normalizzare un vettore nullo. Per operatori e dinamica verificare le condizioni dichiarate di unitarietà, hermiticità, approssimazione e validità del modello.

Verificare dimensionalmente le equazioni fisiche. Negli esempi numerici riportare precisione, arrotondamenti e casi limite significativi. Nei grafici confrontare le coordinate effettivamente disegnate con i valori calcolati. Calcolo simbolico o numerico può sostenere la revisione; la spiegazione leggibile deve comunque contenere i passaggi necessari.


## Convenzioni degli algoritmi


- Bit più significativo a sinistra; ordine tensoriale coerente con i fili dall’alto verso il basso. Il valore di una stringa è la somma dei suoi bit moltiplicati per i pesi 2^j.
- Fourier usa l’esponente positivo; la stima di fase usa Fourier inversa. Gli scambi finali della QFT sono espliciti oppure sono sostituiti da una rilettura dichiarata dei bit.
- La preparazione uniforme della ricerca è cos(theta)|b> + sin(theta)|g>, con sin²(theta)=M/N. L’iterazione è Q=D O: prima oracolo, poi diffusione. Per una preparazione A si usa A(2|0><0|−I)A†.
- Distinguere fase globale e relativa. Per gli autostati, esplicitare normalizzazione, ortogonalità e autovalore; su una sovrapposizione riportare i pesi spettrali. Nella QPE approssimata il bersaglio condizionato può essere ancora una sovrapposizione.
- Calcolare probabilità congiunte, marginali e condizionate con i fattori corretti. Non normalizzare rami di probabilità nulla. Una ricerca infruttuosa con budget finito non dimostra deterministicamente l’assenza di soluzioni.
- Il costo dell’oracolo, la preparazione, le potenze controllate e il post-processing devono essere esplicitati. Separare interrogazioni, porte logiche, profondità, qubit di lavoro e risorse fisiche.

## Requisiti specifici per aritmetica, RSA e Shor

La costruzione aritmetica scelta in questo modulo conserva una storia dei riporti: tre Toffoli calcolano ciascun riporto, tre CNOT il bit di somma; gli intermedi vengono poi cancellati. È una costruzione didattica esplicita, sostenuta dalla strategia gerarchica di VBE, e non una riproduzione della rete ottimizzata di Cuccaro. Non attribuire i relativi conteggi di risorse a un’altra rete.

Definire somme e prodotti anche sulle parole binarie fuori dal dominio modulo N. Qui tali parole sono lasciate fisse. Un’operazione sul registro dati viene costruita con oracolo XOR, scambio e cancellazione mediante l’inversa della permutazione. Ogni ausiliario e ogni flag devono tornare allo stesso stato zero su tutti i rami, preservando la coerenza.

Le costanti a·2^j per la moltiplicazione e a^(2^j) per l’esponenziazione hanno significati diversi. Calcolarle da N e a, senza usare in anticipo l’ordine. Il bersaglio effettivamente preparato in Shor è |1>; la sua decomposizione uniforme negli autostati del ciclo appartiene all’analisi. Mostrare il criterio di precisione della QPE e la ricostruzione con frazioni continue.

Un denominatore ricostruito può essere un divisore del periodo. La condizione a^R=1 modulo N verifica un periodo, che può essere multiplo dell’ordine minimo. Per ricavare fattori controllare R pari e a^(R/2) diverso da ±1, poi verificare direttamente i divisori ottenuti. Nuove misure possono essere controllate indipendentemente dai tentativi precedenti; un MCM di candidati imprecisi non deve bloccare tutte le ripetizioni.

Per RSA usare primi distinti e l’inverso di e modulo lambda(N). La correttezza va provata modulo ciascun primo sia per messaggi coprimi sia per quelli divisibili dal primo, poi ricomposta con CRT. La fattorizzazione è sufficiente a recuperare la chiave privata; non assumere l’equivalenza generale fra inversione di RSA e fattorizzazione. Gli esempi piccoli descrivono la primitiva; OAEP e PSS appartengono ai rispettivi schemi.

Per il logaritmo discreto dichiarare gruppo, generatore e ordine. In questo modulo f(a,b)=g^a h^(−b); Fourier positiva produce il vincolo du+v=0 modulo r. Trattare i coefficienti non invertibili. Se r non è una potenza di due, spiegare preparazione uniforme e approssimazione di Fourier su r residui; non sostituire tacitamente F_r con una QFT binaria.


## Template e controlli

### Formato e navigazione

L'apertura del modulo 1 comprende dodici slide, dalla copertina al primo scenario. Le due pagine di guida alla lettura sono raccolte alla fine del PDF, raggiungibili dall'indice. Conservare i collegamenti di ritorno quando si spostano pagine di consultazione.

Le slide riportano il marchio Ars Computandi Quantica. Escludere pannelli promozionali, codici QR e rimandi espliciti al laboratorio. Ogni pagina deve essere leggibile da sola. Distinguere durata fisica della previsione, passo di integrazione e incremento temporale dell’interfaccia.

Un'uscita del simulatore è un dato simulato. Per verificare l'implementazione confrontarla con una soluzione analitica o un riferimento indipendente; per validare il modello fisico servono misure indipendenti. Il moto uniforme aggiornato con `x += v*h` è esatto in aritmetica esatta: usare un caso accelerato per illustrare l'errore di discretizzazione di Eulero.

La slide «Un importante avvertimento iniziale» è un contenuto espressamente voluto dall'autore: conservare integralmente titolo, frase «Penso di poter affermare tranquillamente che nessuno capisce la meccanica quantistica.», intero brano della partita a scacchi e attribuzione, nella formulazione del PDF originale fornito. Una revisione grafica o didattica non autorizza a eliminarli, abbreviarli o sostituirli con una parafrasi. Modificarli soltanto su esplicita richiesta dell'autore. Il brano della partita richiama Feynman, *The Feynman Lectures on Physics*, I, §2–1; la frase sulla comprensione della meccanica quantistica appartiene a un altro contesto e va conservata distinta.

Per i moduli rivisti usare il preambolo Beamer del Modulo 01 e lo standard descritto in `STANDARD_ARS_COMPUTANDI_QUANTICA.md`. Lo standard Seminario resta documentato per i materiali precedenti. Nel Modulo 01 il testo integrale dell’avvertimento è nelle note del relatore della pagina 2.

Le figure dichiarano lo spazio rappresentato, assi, scale e unità. Le coordinate devono coincidere con i calcoli. Per i circuiti dichiarare ordine dei registri, controlli, fasi e stato degli ausiliari. Conservare tutti i passaggi degli esempi; la compilazione riuscita non sostituisce una verifica scientifica.

Controllare errori, Overfull, caratteri mancanti, riferimenti indefiniti e destinazioni duplicate. Verificare tutte le pagine modificate e gli overlay; confrontare il resto con il riferimento quando si riorganizzano i sorgenti. I `.fls` devono registrare come dipendenze TeX locali soltanto il modulo e `comune/grafici.tex`.

Per i rinvii fra PDF verificare percorso e destinazione nominata. Non trasformarli in azioni Launch. Conservare autori, attribuzioni, fonti e licenza. Distinguere verifica automatica, ispezione visiva, controllo scientifico e prove didattiche con studenti.
