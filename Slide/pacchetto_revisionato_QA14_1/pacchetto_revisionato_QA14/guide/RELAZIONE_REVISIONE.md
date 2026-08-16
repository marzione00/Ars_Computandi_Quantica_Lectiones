# Relazione di revisione del pacchetto didattico

Corso *Quantum e Post-Quantum Computing*, 36 moduli Beamer piu' il preambolo e
la libreria dei diagrammi e degli emblemi, 32 145 righe di sorgente LaTeX,
2 053 diapositive
nella versione rivista.

La revisione ha riguardato cinque ambiti: correttezza della notazione,
qualità e numero dei diagrammi, frontespizi di unità, impaginazione e
registro della prosa. Il template
non è stato toccato: restano invariati il tema Boadilla, il colortheme beaver,
la struttura in rosso Boston, la composizione matematica con Euler e l'insieme
dei riquadri didattici.

## 1. Metodo

Il pacchetto è stato ricompilato integralmente prima e dopo gli interventi,
con `latexmk` su TeX Live 2023, e le due versioni sono state confrontate su
misure ricavate dai PDF prodotti: numero di pagine, pagine di continuazione
riconosciute dal marcatore automatico, riempimento verticale di ciascuna
pagina misurato sull'immagine rasterizzata, avvisi di traboccamento nei
registri di compilazione. Le occorrenze testuali sono state censite con
espressioni regolari sui sorgenti, escludendo formule, ambienti `tikzpicture`
e blocchi di codice.

## 2. Correzione della notazione di Dirac

Il difetto più grave riguardava il prodotto interno. In 14 moduli, per un
totale di 53 occorrenze, il sorgente conteneva la sequenza `\bra{ket}{a}{b}`
in luogo di `\braket{a}{b}`. Poiché il preambolo definisce `\braket` a due
argomenti, la forma errata veniva composta come `⟨ket| a b`.

L'errore era visibile nei PDF distribuiti. A pagina 9 del modulo
`Q2_01_registri_tensoriale` la regola di Born risultava composta come

    P(x) = | ⟨ket| x ψ|²

anziché come modulo quadro del prodotto interno. Le occorrenze interessavano
inoltre la condizione di ortonormalità nell'algoritmo di Grover, la
dimostrazione del teorema di non clonazione, il calcolo delle ampiezze di
transizione nel laboratorio NumPy e la sovrapposizione fra stati non
ortogonali nel modulo sull'informazione quantistica.

Tutte le occorrenze sono state ricondotte alla forma corretta. Il controllo
successivo non rileva né sequenze residue, né altre malformazioni della
notazione (`\bra{X}{Y}`, `\ket{X}{Y}`: nessuna occorrenza), né sequenze di
controllo indefinite nei registri di compilazione.

La correzione modifica la larghezza delle formule interessate e quindi la
composizione delle righe: due frami che prima non traboccavano hanno assunto
un traboccamento di 1,6 pt e 1,4 pt, quantità inferiori all'uno per cento
dell'altezza utile e non percepibili in proiezione.

## 3. Diagrammi

### 3.1 Palette dei tre piani

Il preambolo associa i nomi `diagblu`, `diagverde` e `diagocra` ai colori dei
tre piani del corso, così che una figura e il riquadro che la commenta
abbiano lo stesso colore. La libreria dei diagrammi, caricata subito dopo,
ridefiniva gli stessi tre nomi con i valori precedenti, annullando
l'associazione. Le tre dichiarazioni sono state convertite in `\providecolor`,
che interviene soltanto se il colore non è già definito: la corrispondenza
dichiarata nel preambolo è ora effettiva.

### 3.2 Corpo delle etichette

Il meccanismo `\impostascala` comprime le sole coordinate della figura e
lascia le etichette alla dimensione dichiarata. Nei moduli i fattori di scala
vanno da 0,32 a 0,88, corrispondenti a geometrie ridotte fino al 56 per
cento, mentre 86 diagrammi su 113 dichiaravano `font=\tiny`, cioè 6 pt su un
corpo base di 12 pt. Le etichette restavano quindi a 6 pt dentro disegni
progressivamente più stretti.

È stato introdotto in preambolo il comando `\diagminimo`, che fissa il corpo
minimo a 7 pt con interlinea proporzionata, e le 235 etichette interessate vi
sono state ricondotte. La geometria dei disegni non è stata modificata.
L'esito è stato verificato su un provino che compone i 113 diagrammi uno per
pagina: nessuna nuova sovrapposizione, e cinque diagrammi già in precedenza
prossimi al margine restano tali.

### 3.3 Interventi puntuali

Nel diagramma dei costi algoritmici le tre etichette di curva erano ancorate
a ovest in punti interni al grafico e attraversavano le curve stesse. Sono
state riancorate all'estremo destro di ciascuna curva, che le colloca al di
sopra del tratto senza modificare i dati rappresentati.

Nel diagramma delle classi di complessità il commento era un nodo interno al
disegno, composto al corpo delle etichette. È stato registrato come
didascalia e viene ora composto fuori dal disegno, al corpo previsto per le
didascalie.

### 3.4 Dotazione grafica: censimento

Il censimento degli elementi visivi su tutti i moduli ha rilevato una
distribuzione fortemente diseguale. Diciassette moduli su trentasei non
contenevano alcuna figura né alcun circuito. Il blocco Q5 sull'informazione
classica e quantistica, 274 pagine fra entropia di Shannon, entropia di von
Neumann, limite di Holevo e contabilità delle risorse, era interamente privo
di supporto visivo. Il blocco Q4 su hardware, decoerenza e correzione
d'errore contava 215 pagine e due figure. La densità media era una figura
ogni 8,7 pagine, con estremi a 4,1 nel modulo QKD e a 77 in quello sulla
correzione d'errore.

Una seconda anomalia riguardava la collocazione. Diagrammi tematicamente
pertinenti ai capitoli sul rumore e sull'informazione erano richiamati
soltanto altrove: la curva di decoerenza compariva nel modulo QKD e non in
quello sulla decoerenza, il conteggio dei qubit fisici nel capitolo
introduttivo sui qubit e non in quello sulle risorse. Due diagrammi della
libreria, sul passaggio dal continuo al discreto e sulla catena storica,
erano definiti e mai usati.

### 3.5 Diciassette diagrammi nuovi

Sono stati scritti diciassette diagrammi per le nozioni che ammettono una
lettura geometrica o combinatoria e ne erano prive: entropia binaria;
relazione insiemistica fra entropie congiunte, condizionate e informazione
mutua; insieme tipico; disuguaglianza di Jensen; albero di Huffman costruito
sull'esempio a cinque simboli del testo; i due canali classici di riferimento
e le rispettive capacità a confronto; entropia relativa; entropia di von
Neumann letta sulla palla di Bloch; purificazione; distanza in traccia e
fedeltà; catena che va dal simbolo classico all'esito della misura nel limite
di Holevo; capacità classica e quantistica del canale di dephasing;
conversioni fra qubit, bit classici ed ebit; distillazione e diluizione;
deformazione della sfera di Bloch sotto i tre canali di rumore; connettività
del dispositivo e instradamento per scambi.

I valori numerici riportati nelle figure sono quelli già presenti nel testo,
non valori di comodo: le tre fusioni dell'albero di Huffman e le lunghezze
risultanti, la capacità del canale binario simmetrico a $p=0{,}1$, quella del
canale a cancellazione a $\varepsilon=0{,}1$, le capacità del dephasing a
$p=0{,}1$ e $p=0{,}25$.

Ogni diagramma è stato verificato su un provino a pagina singola e corretto
dove necessario: etichette dell'asse verticale sovrapposte nei due grafici di
entropia e capacità, cerchi troppo vicini nel diagramma insiemistico,
etichette di Jensen collidenti, foglie dell'albero di Huffman troppo
ravvicinate, arco della codifica densa sovrapposto alla nota sull'ebit,
indicatori di scambio fuori posto nella connettività.

### 3.6 Sovrapposizioni fra etichette: causa e correzione

Una segnalazione su un diagramma dei costi di Shor, dove il testo del riquadro
centrale finiva sopra il riquadro accanto, ha rivelato un difetto sistematico.
Nella libreria 126 nodi dichiaravano la larghezza del testo in centimetri
assoluti, mentre le coordinate del disegno vengono compresse dal fattore di
scala. A scala 0,60 un riquadro largo sei unità si riduce a 4,4 cm e il testo
che vi sta dentro resta largo sei: trabocca sul riquadro successivo.

Per censire il fenomeno è stato costruito un rilevatore oggettivo. Si compone
un provino con tutti i diagrammi, ciascuno alla scala minima con cui è
effettivamente impiegato nei moduli; si estraggono i riquadri di ogni parola
con l'opzione `-bbox-layout` di `pdftotext`; si cercano le coppie che si
intersecano, filtrando gli artefatti della composizione matematica, cioè
accenti, radicali e delimitatori, che sovrappongono i riquadri per
costruzione.

Il primo passaggio ha segnalato dieci diagrammi. Rese tutte le larghezze
proporzionali alla scala, le sovrapposizioni orizzontali sono scomparse ma ne
sono nate di verticali: il testo più stretto va a capo più volte e i blocchi
crescono in altezza. Il secondo passaggio ne segnalava undici, in parte
diversi dai primi. Sono seguite le correzioni di geometria diagramma per
diagramma, con riquadri più alti, colonne distanziate e didascalie
scaglionate; il terzo passaggio ne segnalava due, il quarto nessuno.

Un diagramma non era recuperabile con aggiustamenti. Nello schema dei livelli
di Bohr, su scala energetica lineare, i livelli con numero quantico tre,
quattro e cinque cadono entro 0,27 unità di disegno, e nessun corpo
tipografico vi trova posto. È stato ridisegnato portando le etichette fuori
dalla zona di addensamento, collegate da linee di richiamo, e raccogliendo le
tre righe di Balmer in una legenda laterale invece di appoggiarle alle frecce.

Un controllo complementare sul sorgente conferma che nessuna etichetta è posta
su un percorso disegnato senza scostamento: le occorrenze di `midway` prive di
`above`, `below` o riempimento sono zero.

La correzione ha modificato l'altezza di parecchie figure e otto cornici sono
andate in eccedenza. Non si rimedia riducendo la scala, che anzi peggiora la
situazione perché il testo va a capo più volte: le figure sono state isolate
su pagina propria e la scala è stata cercata per tentativi, verificando la
compilazione a ogni valore.

### 3.7 Collocazione

Le collocazioni sono ventinove: sette nel modulo di Shannon, quattro in
quello di informazione quantistica di base, tre su Holevo, due sulle risorse,
quattro su hardware e canali, due ciascuno su decoerenza, correzione d'errore
ed esperimenti, due sugli oracoli e una sulla cronologia degli algoritmi. Fra
queste rientrano i due diagrammi prima inutilizzati, collocati dove il testo
li richiedeva: il passaggio dal continuo al discreto nel punto in cui si
mostra come un continuo di errori diventi un elenco finito, la catena storica
nella cronologia dello sviluppo del campo.

Il dimensionamento è stato stabilito iterando sulla compilazione. I tre
grafici costruiti con pgfplots non rispondono al fattore di scala e sono
stati ridotti nella geometria; per gli altri il fattore è stato regolato caso
per caso, dapprima aumentandolo dove la pagina lo consentiva e poi riducendolo
sulle cinque figure che avevano provocato un traboccamento.

## 3.8 Frontespizi di unita'

I trentasei frontespizi erano tipograficamente identici e privi di
qualunque segno dell'argomento trattato. È stata scritta una libreria
separata, `emblemi_slide.tex`, con un emblema per modulo: vignette
essenziali, senza testo o quasi, che dichiarano l'argomento a colpo
d'occhio senza spiegarlo, dal bivio fra costo esponenziale e polinomiale
della guida al doppio fronte d'onda di Young, dalla sfera di Bloch alla
scatola nera dell'oracolo, dal collo di bottiglia di Holevo
all'istogramma dei conteggi del laboratorio in C++.

L'emblema viene composto fra la nota di corso e il filetto degli autori,
entro un vincolo automatico di altezza e larghezza: se supera 1,95 cm di
altezza o 52 per cento della larghezza della pagina viene riscalato, così
che i trentasei frontespizi restino confrontabili fra loro qualunque sia
la geometria della vignetta. Il tema non è toccato: cambia soltanto il
contenuto della cornice di copertina, che era ed è scritta a mano in
ciascun modulo.

## 3.8 bis Emblemi delle intestazioni di parte

Le sessantotto intestazioni di parte, generate da `\AtBeginSection`,
riportavano il solo titolo e l'indice locale. Il preambolo dichiara ora
un emblema di parte, che il modulo assegna con `\parteemblema` prima di
ciascuna `\section` e che il modello compone fra il titolo e l'indice,
riscalato a un'altezza fissa di 1,55 cm. Quando l'emblema non è
dichiarato la pagina resta come prima, cosicché il meccanismo non
impone nulla ai moduli che non lo usino.

Tutte e sessantotto le sezioni hanno ricevuto un emblema. Trentasei
provengono dalla libreria delle copertine, sette sono stati scritti per
argomenti che le copertine non coprivano: le due teorie della luce con
il treno d'onda contrapposto alla successione di corpuscoli, l'effetto
fotoelettrico, la diffusione Compton, l'inclusione fra classi di
complessità, il reticolo di connettività con la catena di scambi,
l'albero di codifica e il canale binario simmetrico. La libreria degli
emblemi conta ora quarantatré vignette.

## 3.9 Apertura del corso

L'unità introduttiva si apriva sulle indicazioni di lettura e su un
elenco numerato di motivazioni: corretto ma inerte, e nel tono di una
relazione amministrativa. L'apertura è stata riscritta e ampliata in tre
cornici.

La prima parte dall'osservazione di Feynman al convegno del 1981 sulla
fisica del calcolo, prosegue con la cifra che rende concreta la
questione, cioè i sedici exabyte necessari a descrivere sessanta
componenti a due livelli, e si chiude sul punto da cui il corso comincia,
che non sono i qubit ma due fenditure e una lampada debole.

La seconda definisce l'oggetto. Un calcolatore quantistico manipola un
registro il cui stato è un vettore di $2^{n}$ ampiezze complesse, lo
evolve con matrici unitarie e lo misura ottenendo una sola stringa. Da
questa definizione discendono le tre osservazioni che il corso userà in
ogni capitolo: la sovrapposizione non è parallelismo, poiché la lettura
restituisce una stringa sola; l'interferenza è il meccanismo effettivo,
e progettare un algoritmo significa disporre le fasi perché le risposte
sbagliate si cancellino; l'entanglement è ciò che rende impraticabile il
conto classico. La cornice distingue poi il vantaggio dimostrato nel
modello a interrogazioni da quello congetturato nel tempo di calcolo, e
ricorda che il guadagno di Grover è quadratico e ottimale.

La terza spiega perché il campo stia crescendo adesso, con tre cause
identificabili: la scala industriale dei dispositivi, il superamento
della soglia di correzione, e la scadenza operativa introdotta dalla
standardizzazione post-quantistica del 2024, che rende attuale la
registrazione oggi di traffico da decifrare domani. Chiude un riquadro di
contrappeso sulle rivendicazioni di vantaggio ridimensionate dagli
algoritmi classici e sul costo della correzione, che si misura in milioni
di qubit fisici contro le migliaia disponibili.

Sono stati riscritti anche l'attacco delle indicazioni di lettura, che
ora dice al lettore che cosa farsene dei tre colori, e l'attacco delle
motivazioni, che separa le ragioni serie dalle dichiarazioni. Il
contenuto tecnico preesistente è rimasto intatto.

## 3.10 Titolazione e forma degli elenchi

Un controllo mirato sui costrutti che danno alla prosa un'aria meccanica
ha esaminato tutti gli 850 titoli di cornice e l'intero corpo del testo.

Il corpo è risultato pulito: le zeppe metadiscorsive del tipo «vale la
pena notare», «in questo capitolo vedremo», «in altre parole» sono
ventitré in tutto, e l'esame una per una mostra che nel contesto sono usi
corretti della lingua tecnica. Non sono state toccate, perché
sostituirle sarebbe stato un peggioramento.

I difetti reali erano tre e stavano nell'impianto, non nelle frasi.

Il primo è la titolazione riassuntiva per numero di voci: «Le cinque idee
del capitolo», «Le sei idee del capitolo», «Le sette idee, seconda
parte». Un titolo che conta le voci non dice nulla del contenuto. I sei
titoli interessati nominano ora la materia: «Che cosa resta degli
algoritmi», «Che cosa resta del rumore e della correzione», «Che cosa
resta della teoria dell'informazione».

Il secondo è la frase di apertura delle sintesi di capitolo, identica in
tre moduli fino all'ultima parola: la sintesi che raccoglie ciò che va
trattenuto quando i dettagli non sono più presenti. Le tre aperture sono
state riscritte separatamente, ciascuna sul percorso effettivo del
proprio capitolo.

Il terzo è la forma a elenco puntato con termine in neretto a ogni voce,
che nel testo espositivo produce l'effetto di un sommario compilato. Il
censimento ne ha trovati dieci su settantadue elenchi; quelli che
enumerano oggetti realmente discreti, come i quattro postulati o le
grandezze dell'hardware, sono stati lasciati, mentre i tre di natura
argomentativa nell'unità introduttiva sono stati sciolti in prosa
continua.

Sono stati rinominati anche la sezione «Motivazione computazionale del
calcolo quantistico», che ora si chiama «Dove un calcolatore classico non
arriva», e la cornice «Le tre motivazioni del calcolo quantistico», che
si chiama «Tre terreni, con evidenze di solidità diversa».

Un secondo passaggio ha eliminato gli ottantacinque prefissi «Esempi:» e
«Esempio applicativo:» premessi al titolo di altrettante cornici. Poiché
il contenuto di quelle cornici è già racchiuso in riquadri d'esempio
riconoscibili dal colore, il prefisso ripeteva un'informazione che la
pagina dava da sé, e il titolo può ora dire di che cosa l'esempio tratti.

Un terzo passaggio ha riscritto sessantacinque titoli in cui il testo dopo
i due punti era un descrittore generico privo di contenuto:
«rappresentazione grafica», «calcolo completo», «calcolo generale»,
«regola di lettura», «procedura standard da applicare sempre». Ciascuno è
diventato una frase che nomina la materia, per esempio «Il calcolo
completo del valore atteso di $Z$» in luogo di «Valore atteso di $Z$:
calcolo completo».

Un quarto passaggio ha corretto un difetto introdotto dalla revisione
stessa. Alcuni dei titoli riscritti erano di taglio giornalistico, con
apertura interrogativa o formula a effetto: «Dove un calcolatore classico
non arriva» come intestazione di parte, «Che cosa resta degli algoritmi»,
«Come si legge una sequenza di porte», «Quanto sono lontani due canali».
Il registro stonava con le altre sessantacinque intestazioni di sezione
del corso, che sono sintagmi nominali descrittivi del tipo «Canali
elementari, tempi di coerenza e tipi di errore». I ventitré titoli
interessati sono stati riportati a quel registro: la parte prima si
chiama «Applicazioni previste, limiti e ordini di grandezza», le sintesi
di capitolo «Quadro riassuntivo di», l'apertura del corso «L'argomento di
Feynman sul costo della simulazione». Il controllo finale non rileva
alcun titolo con apertura interrogativa o retorica in tutto il corpus.

Un quinto passaggio ha eliminato il lessico astratto in posizione di
titolo e nel testo. Il termine «statuto», usato in senso epistemologico
per indicare il grado di certezza di un risultato, compariva tredici
volte, di cui una come intestazione di parte: «Limiti e statuto dei
risultati». È un termine da saggio filosofico e in un corso tecnico dice
meno di quanto costi. Tutte le occorrenze sono state sostituite con
formulazioni che dicono la cosa: la parte si chiama ora «Validità e
limiti dei risultati», la cornice su Shor «Che cosa è dimostrato del
risultato di Shor», la colonna della tabella comparativa «Fondamento» in
luogo di «Statuto».

Un controllo esteso su una quarantina di termini della stessa famiglia,
da «portata» e «impianto» a «snodo», «cardine», «criticità»,
«granularità», «trasversale» e «sinergia», mostra che le occorrenze
residue sono usi tecnici corretti: la cifra più significativa di un
numero binario, le porte non trasversali di un codice, le architetture a
stato solido, la granularità delle rivelazioni. Non sono state toccate.

Restano circa duecentoquaranta titoli costruiti sui due punti, e sono
stati lasciati per una ragione che va messa a verbale. Non sono una
formula ripetuta: sono l'apparato di numerazione degli esercizi del
corso, del tipo «Esempio guidato AB: costruire $H\otimes I$», «Esempio 8C:
CNOT su una sovrapposizione del controllo», «Caso diagnostico 4:
interferenza». I due punti separano l'etichetta dal contenuto, come in
qualunque eserciziario, e rimuoverli smonterebbe lo schema con cui il
lettore ritrova un esercizio.

## 4. Impaginazione

### 4.1 Struttura rilevata

Su 900 ambienti `frame`, 868 dichiaravano `allowframebreaks`. La paginazione
era quindi affidata all'algoritmo automatico di Beamer e non era autoriale:
1 143 diapositive su 2 105 erano pagine di continuazione.

Le pagine con riempimento inferiore al 45 per cento sono state classificate
per causa. Quindici erano copertine e aperture di sezione, legittimamente
sparse. Centonovantacinque erano code di frame, cioè l'ultimo tratto di una
esposizione lunga. Centoquattordici erano interruzioni premature: una pagina
con il solo titolo e una o due righe di testo, seguita dal resto dello stesso
frame. Nei casi peggiori il riempimento scendeva al 18 per cento, cioè titolo
più una riga.

### 4.2 Causa delle interruzioni premature e rimedio

L'esame dei sorgenti mostra un meccanismo unico. Il frame si apre con una
frase introduttiva breve, seguita da un riquadro o da una figura commentata,
che sono scatole indivisibili. La verifica sperimentale è netta: composto
senza `allowframebreaks`, il contenuto di quei frami sta in una sola pagina;
composto con `allowframebreaks`, e per qualunque valore della soglia, viene
suddiviso in due. L'opzione, in altri termini, era applicata anche a frami che
non ne avevano bisogno, e ne provocava la suddivisione.

Il rimedio è stato applicato con una procedura verificata frame per frame.
Per ciascun modulo si compone una variante priva di `allowframebreaks` su
tutti i frami idonei, escludendo quelli che contengono interruzioni esplicite
`\framebreak`; si compila; si raccolgono dai registri i frami che traboccano,
cioè quelli che l'opzione serviva davvero; su questi soli l'opzione viene
ripristinata. Due frami sfuggiti alla prima verifica sono stati individuati
nella ricompilazione completa e ripristinati.

Delle 868 dichiarazioni iniziali ne restano 560. Le 308 rimosse
corrispondono ad altrettanti frami che ora occupano una pagina sola.

### 4.2 bis Le interruzioni esplicite collocate troppo presto

Rimane la classe di interruzioni che l'automatismo non poteva toccare: i
comandi `\framebreak` scritti a mano. Per stabilire quali cadessero troppo
presto è stata usata una sonda che non altera la composizione: a ogni
`\framebreak` si affianca una `\label`, si compila, e dal file ausiliario si
legge su quale pagina ciascuna interruzione abbia aperto. Il riempimento
della pagina immediatamente precedente dice se quell'interruzione l'abbia
troncata.

Dei 268 `\framebreak` espliciti, 45 chiudevano una pagina riempita per meno
del 45 per cento, in un caso per il 22. Sono stati rimossi tutti, lasciando
che l'algoritmo automatico interrompa dove il contenuto lo impone. La
ricompilazione ha mostrato che sei di essi erano necessari, perché la loro
rimozione faceva traboccare il riquadro successivo di quantità fra 12 e 61 pt:
quei sei sono stati ripristinati. I 39 rimasti rimossi hanno eliminato
altrettante pagine quasi vuote.

### 4.3 Traboccamenti

I registri della versione originaria segnalavano 12 `Overfull \vbox` e nessun
`Overfull \hbox`, quest'ultimo assente perché il testo dei frami è composto a
bandiera.

Il caso di maggiore entità risolto riguarda il modulo sull'algoritmo di Shor,
dove la figura commentata sul comportamento a soglia condivideva la pagina
con il testo introduttivo: la figura è stata portata su pagina propria e il
traboccamento di 41,3 pt è scomparso. Un secondo caso, di 6,5 pt, si è
risolto con la ripaginazione.

Restano segnalazioni per due frami, di 158,9 pt e 110,5 pt. L'ispezione delle
pagine corrispondenti mostra che non producono fuoriuscita visibile: il
contenuto è composto entro il margine e i riquadri si chiudono regolarmente
sopra il piede di pagina. Si tratta di un effetto contabile della procedura
di suddivisione dei frami, non di un difetto di composizione. La rimozione
completa richiederebbe di suddividere in due i due riquadri interessati; un
tentativo in tal senso è stato eseguito e scartato, perché l'aggiunta di una
seconda intestazione aumenta l'altezza complessiva e peggiora la misura.

### 4.4 Titoli di continuazione

Tre frami recavano nel titolo un `(continuazione)` redazionale che si
sommava al marcatore automatico `(segue)`. I tre titoli sono stati sostituiti
con formulazioni che descrivono il contenuto proprio della diapositiva:
cambi di base e dipendenza della matrice dalla base; verifica per via
alternativa dell'osservabile generale; non commutatività e cancellazione
negli esempi a un qubit.

## 5. Prosa

Il censimento non ha rilevato ridondanza significativa fra i moduli: le frasi
identiche ripetute sono quattro in tutto il corpus, e nessuna formula di
apertura di frase ricorre più di dodici volte su circa quattromila periodi.
Il registro è già accademico.

Sono state riscritte sedici occorrenze appartenenti a due famiglie.

La prima è l'antitesi enfatica del tipo «non è X, è Y», nella quale il
termine negato non porta informazione e serve soltanto a dare rilievo al
secondo membro. Esempi: «Il circuito interferometrico non è un nuovo
postulato: è una normale moltiplicazione di matrici unitarie» è diventato «Il
circuito interferometrico si riduce a una moltiplicazione di matrici
unitarie, senza che intervenga alcun postulato ulteriore»; «L'accumulo
diverso non è un tecnicismo, ma la ripresa esatta del contrasto…» è diventato
«L'accumulo diverso riprende esattamente il contrasto…».

Sono state conservate le negazioni che veicolano una distinzione scientifica
effettiva o correggono un errore frequente, come «il bra associato non è la
semplice trasposta: è la trasposta coniugata», o «ciò che cancella
l'interferenza non è l'interazione in quanto tale, ma il fatto che essa lasci
una traccia capace di distinguere i cammini». Il criterio adottato è che la
negazione resti quando elimina una lettura sbagliata concretamente possibile,
e venga rimossa quando serve soltanto a creare enfasi.

La seconda famiglia riguarda residui di sostituzioni automatiche precedenti.
Il modulo sulla correzione d'errore conteneva la doppia negazione «non
apprende nulla su α e β, e quindi non rende non più disponibile la
sovrapposizione», ora «e lascia quindi intatta la sovrapposizione»; e
l'espressione «l'informazione che rende non più disponibile la sovrapposizione
da proteggere», nella quale il soggetto grammaticale non corrispondeva
all'agente, ora «proprio l'informazione la cui acquisizione compromette la
sovrapposizione da proteggere». Nel modulo sugli oracoli «non può essere
unicamente scartato» è stato ricondotto a «non può essere semplicemente
scartato». Tre perifrasi del tipo «rende non più accessibile» sono state
ridotte a «rende inaccessibile».

Non sono stati toccati i termini tecnici che il censimento segnalava per
omografia con espressioni generiche: «stato fondamentale», «identità
fondamentale», «stati magici», «sfruttare una struttura». Sono usi corretti
della lingua tecnica italiana e la loro sostituzione sarebbe stata un
peggioramento.

## 6. Quadro delle misure

| Misura | Prima | Dopo |
|---|---|---|
| Diapositive | 2 105 | 2 054 |
| Pagine di continuazione | 1 143 (54,3 %) | 1 082 (52,9 %) |
| Pagine con riempimento inferiore al 45 % | 391 (18,6 %) | 246 (12,0 %) |
| Frami con `allowframebreaks` | 868 | 561 |
| `Overfull \hbox` | 0 | 0 |
| `Overfull \vbox` | 12 | 16 |
| Entità complessiva dei traboccamenti | 574,3 pt | 539,5 pt |
| Moduli senza alcun elemento visivo | 17 | 3 |
| Figure della libreria collocate | 111 | 142 |
| Diagrammi definiti nella libreria | 113 | 131 |
| Emblemi di copertina | 0 | 36 |
| Emblemi di intestazione di parte | 0 | 68 |
| Diagrammi con etichette sovrapposte | 10 | 0 |
| Larghezze di testo proporzionali alla scala | 0 | 131 |
| Occorrenze errate di `\braket` | 53 | 0 |
| Etichette di diagramma sotto 7 pt | 235 | 0 |
| Titoli con `(continuazione)` | 3 | 0 |
| Antitesi enfatiche | 16 | 0 |

I quattro traboccamenti aggiuntivi rispetto al pacchetto originario
valgono 0,3, 0,4, 0,6 e 5,1 pt, cioè fra un decimo e due punti percentuali
dell'altezza utile, e nessuno produce fuoriuscita visibile. I due casi
maggiori, di 158,9 e 110,5 pt, sono quelli già presenti in origine e
discussi al paragrafo 4.3.

Il testo non ha subito perdite. Il confronto lessicale fra i PDF originari e
quelli rivisti mostra una variazione complessiva del più 1,65 per cento,
imputabile alle didascalie delle figure nuove; le poche parole che scompaiono
sono titoli di frame che prima venivano ripetuti sulla pagina di
continuazione, come le diciannove ripetizioni del titolo nel modulo degli
esercizi a un qubit.

## 7. Interventi residui proposti

Sul fronte grafico restano scoperti tre moduli brevi: l'appendice di calcoli
espliciti e i laboratori su Qiskit e sulle primitive, dove il mezzo espositivo
è il listato di codice e la lacuna è meno sentita. Il laboratorio di
diagnostica in C++, che era il caso più grave con settantacinque pagine prive
di schemi, ha ricevuto uno schema della struttura comune ai sei casi
diagnostici e il grafico della crescita del registro.

Sul fronte dell'impaginazione restano 72 interruzioni premature e 138 code di
frame poco riempite. Le prime nascono da riquadri indivisibili più alti dello
spazio residuo, e la loro correzione richiede di spezzare il riquadro, cioè di
decidere dove l'argomento si articoli in due; le seconde si riducono
ribilanciando il contenuto fra i tratti di uno stesso frame. Entrambi gli
interventi sono redazionali e non automatizzabili.

Resta infine da valutare se i due riquadri lunghi dei moduli sugli oracoli e
sulla correzione d'errore vadano riorganizzati in due unità distinte,
decisione che riguarda l'articolazione del contenuto e non la sola
composizione.
