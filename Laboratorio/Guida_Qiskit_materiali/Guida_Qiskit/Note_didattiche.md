# Note didattiche

## Introduzione

### Slide 2. Il calcolo quantistico dentro un programma

Un algoritmo quantistico prende forma dentro un lavoro software più ampio: si sceglie un problema, si preparano i dati, si descrivono le operazioni e si leggono i risultati. Il processore quantistico, quando viene usato, svolge soltanto una parte di questo lavoro.

Il programma Python costruisce il circuito, ne richiede l'esecuzione e analizza i risultati. La descrizione del circuito specifica le operazioni da applicare ai qubit; il programma classico coordina le fasi dell'esperimento e conserva i dati necessari per interpretarne gli esiti.

L'espressione 'programma quantistico' comprende spesso un flusso ibrido. Qui interessa separare il programma host dalla descrizione del calcolo quantistico, senza suggerire che ogni algoritmo abbia la stessa architettura o richieda un dispositivo remoto. In un'esecuzione locale anche il circuito è simulato da un computer classico. Distinguere le responsabilità del software senza presentare il processore quantistico come un acceleratore vantaggioso per qualunque problema.
Fonti: https://quantum.cloud.ibm.com/docs/en/guides/tools-intro https://learn.microsoft.com/en-us/azure/quantum/overview-azure-quantum

### Slide 3. Qiskit entra nel programma Python

Qiskit è un kit di sviluppo con cui si possono descrivere circuiti, trasformarli e studiarne il comportamento. Nel corso lo useremo attraverso Python: variabili, funzioni e cicli mantengono il significato che hanno già in quel linguaggio, mentre le API introducono gli oggetti del calcolo quantistico.

Il circuito è uno di questi oggetti. Quando vi aggiungiamo una porta, ne stiamo modificando la descrizione; l'esecuzione verrà richiesta in un momento successivo. Poiché il circuito è un oggetto Python, possiamo esaminarne le istruzioni e modificarle prima di avviare l'esecuzione.

Distinguere il linguaggio Python dall'SDK Qiskit. Un ciclo Python può aggiungere ripetutamente istruzioni a un circuito: questo fatto, da solo, non implica un ciclo eseguito sul dispositivo. I circuiti dinamici introducono ulteriori forme di controllo, che saranno trattate soltanto dopo il caso statico. L'interfaccia Python usata nel corso non esaurisce le interfacce e le tecnologie interne dell'SDK: dalla serie 2.0 è presente anche una prima API C e cresce il codice interno in Rust.
Fonti: https://quantum.cloud.ibm.com/docs/en/guides/construct-circuits https://www.ibm.com/quantum/blog/qiskit-2-0-release-summary

### Slide 4. 2017: nasce Qiskit

Qiskit viene distribuito nel 2017 come SDK open source. La scelta di Python offre un punto di ingresso a chi usa già quel linguaggio per il calcolo scientifico: i circuiti possono entrare nello stesso ambiente in cui si preparano dati e si analizzano risultati.

Accanto alla descrizione delle operazioni quantistiche trovano posto strumenti per simulare, compilare e verificare il comportamento del codice. Nel tempo il progetto si amplia; per seguirne la storia occorre distinguere il nucleo dell'SDK dai pacchetti che gli si affiancano.

Il 2017 indica la prima distribuzione dell'SDK, non l'inizio della ricerca sul software quantistico né la disponibilità della versione 1.0. La relazione con il calcolo scientifico descrive l'integrazione consentita da Python, senza attribuire la stessa intenzione a ogni autore del progetto. Terra, Aqua e Ignis sono nomi legati alla storia dell'ecosistema; non corrispondono alla mappa delle componenti da installare oggi.
Fonti: https://www.ibm.com/quantum/blog/quantum-software-vision https://www.ibm.com/quantum/blog/qiskit-1-launch

### Slide 5. La versione fa parte dell'esempio

La versione 1.0, uscita nel febbraio 2024, segna una fase di maggiore stabilità delle interfacce. Con la serie 2.x, avviata nel 2025, il progetto continua a cambiare: alcune API vengono rimosse, altre acquistano nuove capacità. La storia del pacchetto lascia quindi tracce anche negli esempi.

Un tutorial va letto insieme alla sua versione. Se una chiamata è assente dall'ambiente installato, prima di correggere il circuito conviene controllare la documentazione corrispondente. Nel corso indichiamo le versioni verificate, così che il codice possa essere riprodotto e gli aggiornamenti restino una scelta consapevole.

Qiskit SDK 1.0 è disponibile dal 15 febbraio 2024; il resoconto IBM è pubblicato il 6 marzo. La serie 2.0 inizia nel marzo 2025. Una politica di stabilità non equivale all'assenza di cambiamenti incompatibili tra versioni maggiori. La riproducibilità richiede versioni esplicite per qiskit e per i pacchetti separati. Durante l'esercitazione si mantiene l'ambiente collaudato, senza aggiornare automaticamente le dipendenze.
Fonti: https://www.ibm.com/quantum/blog/qiskit-1-0-release-summary https://www.ibm.com/quantum/blog/qiskit-2-0-release-summary

### Slide 6. SDK, simulatore e servizio hanno compiti diversi

Il pacchetto qiskit contiene il nucleo dell'SDK; Qiskit Aer aggiunge simulatori, anche con modelli di rumore. Sono componenti distinti: per costruire e studiare in locale i circuiti del corso non occorre aprire un account presso un servizio cloud né avere accesso a un processore quantistico.

L'accesso gestito ai dispositivi IBM passa invece da IBM Quantum Compute Service, attraverso il client qiskit-ibm-runtime. Per l'esecuzione remota occorre configurare le credenziali del servizio e scegliere il dispositivo di destinazione. Separare i tre livelli evita di confondere una libreria installata con un servizio remoto.

Aer è un pacchetto separato, qiskit-aer, e non è l'unico strumento disponibile per calcoli locali: il nucleo include, per esempio, strumenti quantum_info. IBM ha annunciato la rinomina da Qiskit Runtime Service a IBM Quantum Compute Service nel luglio 2026; la transizione terminologica è graduale e non cambia le API. Il pacchetto client qiskit-ibm-runtime conserva il proprio nome. Non presentare credenziali, abbonamenti o accesso hardware come prerequisiti delle lezioni locali.
Fonti: https://qiskit.github.io/qiskit-aer/ https://www.ibm.com/quantum/blog/qiskit-2-5-release-summary https://quantum.cloud.ibm.com/docs/api/qiskit-ibm-runtime/runtime-service

### Slide 7. Dal circuito ai dati dell'esperimento

Il circuito esprime il calcolo voluto. Scelta la destinazione, lo si adatta, quando necessario, alle porte disponibili e ai collegamenti fra i qubit. Nei calcoli con misure ripetute, aumentare le ripetizioni riduce l'incertezza statistica sulle probabilità stimate.

Il modello del simulatore stabilisce se studiamo un circuito ideale o includiamo specifiche sorgenti di rumore. Occorre verificare separatamente il circuito, la compatibilità con la destinazione e l'interpretazione statistica dei risultati: una compilazione corretta, da sola, non garantisce che l'esperimento risponda alla domanda iniziale.

La transpilation non consiste soltanto nel cambiare la sintassi: può decomporre porte, scegliere una mappatura e rispettare la connettività del dispositivo. Un simulatore può avere vincoli differenti e non ogni calcolo locale richiede lo stesso percorso. La slide introduce il caso con campionamento: altre interfacce restituiscono valori attesi o permettono di esaminare uno stato simulato. Non suggerire che qualunque esecuzione restituisca sempre un istogramma di conteggi. Compilare correttamente non garantisce un vantaggio quantistico.
Fonti: https://quantum.cloud.ibm.com/docs/en/guides/transpile https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Statevector

### Slide 8. Circuiti e analisi dei dati in Python

Qiskit consente di costruire, ispezionare e modificare il circuito nello stesso ambiente usato per l'analisi dei dati. Restare in Python permette di accompagnare l'esperimento con calcoli e grafici, mentre l'oggetto circuito mantiene una struttura esplicita da confrontare prima e dopo una trasformazione.

Un esperimento può così essere conservato insieme ai parametri del circuito, ai conteggi ottenuti e ai grafici. Registrando anche le versioni dei pacchetti e la destinazione, si può ricostruire la procedura e confrontare esecuzioni successive senza perdere le condizioni in cui i dati sono stati raccolti.

L'integrazione nel programma Python consente di conservare nello stesso esperimento costruzione del circuito e analisi dei risultati. Le prestazioni di un compilatore, la complessità di un algoritmo e l'eventuale vantaggio rispetto a una soluzione classica sono valutazioni distinte. Il confronto prima/dopo una trasformazione del circuito richiede equivalenza semantica e una destinazione definita.
Fonti: https://www.ibm.com/quantum/blog/quantum-software-vision https://www.ibm.com/quantum/blog/qiskit-2-0-release-summary

### Slide 9. Q#: un linguaggio per gli algoritmi quantistici

Q# è un linguaggio dedicato, nel quale gli algoritmi si organizzano mediante operazioni tipizzate. I suoi costrutti permettono di ottenere trasformazioni controllate o inverse delle operazioni che le ammettono. Questa impostazione può essere utile per esprimere tali proprietà direttamente nelle interfacce del programma.

Il QDK fornisce gli strumenti di sviluppo e supporta anche integrazioni con Qiskit: la scelta del linguaggio non impone una separazione degli ambienti. Per eseguire su hardware occorre verificare le istruzioni supportate dal dispositivo, il percorso di compilazione e le condizioni di accesso al servizio.

Q# è il linguaggio; QDK è il toolkit. Il corso corrispondente usa Q# puro in VS Code, senza introdurre Python come prerequisito. Adjoint e Controlled riguardano operazioni compatibili con tali trasformazioni, non qualunque procedura con misure o effetti classici. Il supporto del QDK per Qiskit non rende il codice dei due ambienti intercambiabile riga per riga e non garantisce che ogni dispositivo accetti ogni programma. Evitare l'equivalenza rigida Qiskit=solo IBM e Q#=solo Microsoft.
Fonti: https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview https://learn.microsoft.com/en-us/azure/quantum/qdk-language-support-overview

### Slide 10. Misure e stato simulato

I due ambienti descrivono lo stesso modello di calcolo quantistico. Preparazione, evoluzione e misura conservano il loro significato, anche quando cambia la forma del codice. Una misura produce un esito; per studiarne la distribuzione dobbiamo preparare di nuovo l'esperimento e ripeterlo, raccogliendo dati sufficienti.

Alcuni simulatori permettono di ispezionare le ampiezze dello stato, che un'esecuzione sul dispositivo non restituisce direttamente. Il calcolo viene però simulato su un computer classico: i risultati ottenuti non dimostrano, da soli, che convenga eseguire l'algoritmo su hardware quantistico.

La ripetizione riguarda la preparazione iniziale e l'intero esperimento; misurare più volte lo stesso qubit già collassato non genera campioni indipendenti della distribuzione iniziale. L'accesso alle ampiezze è una proprietà di alcuni strumenti di simulazione, non di qualunque metodo o interfaccia. La simulazione dello stato completo richiede risorse che crescono esponenzialmente con il numero di qubit; esistono però metodi specializzati per famiglie particolari di circuiti. Un vantaggio algoritmico richiede un problema, un modello di costo e un confronto classico espliciti.
Fonti: https://qiskit.github.io/qiskit-aer/ https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Statevector

### Slide 11. Prerequisiti e percorso degli esempi

Partiamo da una conoscenza di base di Python e dall'abitudine a leggere funzioni, cicli e semplici strutture di dati. Vettori, matrici e numeri complessi entreranno negli esempi quando serviranno a spiegare un'operazione; il legame tra formula, circuito e risultato accompagnerà ogni passaggio del percorso.

I primi programmi useranno pochi qubit e un simulatore locale. Aggiungeremo poi misure, più registri e piccole procedure, fino agli algoritmi di Deutsch, Bernstein–Vazirani e Simon. Ogni esempio avrà un compito preciso, un'esecuzione riproducibile e un risultato da discutere prima di introdurre il concetto successivo.

Richiamare l'algebra necessaria nel punto in cui viene usata e distinguere risultati deterministici da frequenze soggette a fluttuazioni. I laboratori comprendono sorgenti autonomi, esecuzioni in terminale e interpretazione dell'output; chiedere di formulare una previsione prima di leggere i risultati. Per gli oracoli chiarire la promessa del problema, il costo delle interrogazioni e ciò che l'esempio dimostra. Nessun account cloud è necessario al percorso locale.
Fonti: https://quantum.cloud.ibm.com/docs/en/guides/tools-intro https://qiskit.github.io/qiskit-aer/

## 01. Il circuito come oggetto

### E01 — Un primo esperimento completo

Slide 13–14. File: `esempi/E01_primo_circuito.py`.

Un qubit parte da zero. Aggiungiamo una porta X e una misura, poi chiediamo al simulatore di ripetere il circuito otto volte. Il risultato sarà un dizionario di conteggi.

QuantumCircuit(1, 1) descrive un qubit e un bit classico. I metodi x e measure inseriscono istruzioni. transpile adatta il circuito all’esecutore, mentre run avvia la simulazione. result attende il completamento e get_counts raccoglie gli esiti. Lo stato iniziale dei qubit nei nostri esperimenti locali è zero.

La chiave 1 identifica il bit misurato. Il valore 8 conta le esecuzioni che hanno prodotto quel bit. Nel modello ideale la preparazione è deterministica, perciò non compaiono altri esiti.

### E02 — Una funzione sui bit classici

Slide 15–16. File: `esempi/E02_parita_classica.py`.

Prima di costruire oracoli useremo spesso parità e XOR. Qui tutti i bit sono dati ordinari del programma Python e il risultato si ottiene senza circuiti né simulazione.

L’operatore ^= aggiorna l’accumulatore mediante XOR. Su bit vale come somma modulo due. La parola chiave def introduce la definizione della funzione parita, che in questo esempio esegue un calcolo classico. Una funzione Python può anche costruire un circuito: il suo comportamento dipende dalle istruzioni contenute nel corpo.

Tre elementi della lista valgono uno, quindi la parità è dispari. L’accumulatore cambia valore per ogni uno incontrato e resta invariato quando incontra uno zero.

Fonti dell’esempio:

- https://docs.python.org/3/reference/expressions.html#binary-bitwise-operations
- https://docs.python.org/3/reference/compound_stmts.html#function-definitions

### E03 — Le istruzioni contenute nel circuito

Slide 17–18. File: `esempi/E03_istruzioni.py`.

Possiamo ispezionare un circuito appena costruito senza effettuare alcun esperimento. La lista data conserva le istruzioni nell’ordine in cui le abbiamo aggiunte.

Il circuito è una struttura dati Python. I suoi oggetti Qubit identificano fili logici, senza rappresentare ampiezze accessibili. Aggiungere measure descrive dove finirà il risultato della misura durante l’esecuzione. Il valore restituito dalla chiamata di costruzione non è l’esito fisico.

L’output elenca h e measure, insieme al numero di qubit e bit classici. Non contiene ancora un bit misurato: il programma non ha chiamato alcun esecutore.

### E04 — Un ciclo durante la costruzione

Slide 19–20. File: `esempi/E04_ciclo_costruzione.py`.

Il ciclo for viene eseguito da Python e aggiunge tre porte X. Quando consegniamo il circuito al simulatore, la sequenza è già definita e non contiene un ciclo Python da interpretare.

Il conteggio delle porte riguarda qc, prima della compilazione. Questo esempio distingue l’iterazione del programma ospite dalle istruzioni del circuito che esso costruisce. La parità del numero di porte X determina l’uscita per lo stato iniziale zero.

Le tre porte compaiono nel circuito originale. Due inversioni si annullano, mentre la terza porta prepara uno. Il compilatore può semplificare la sequenza conservandone il comportamento.

### E05 — Una scelta nota prima dell’esecuzione

Slide 21–22. File: `esempi/E05_scelta_python.py`.

Un booleano decide se inserire X nel circuito. Il ramo viene scelto durante l’esecuzione del programma Python, senza attendere un risultato di misura. Modificare il booleano significa costruire un altro circuito.

Un if Python può dipendere da dati già disponibili al programma ospite. Il controllo classico durante un’esecuzione quantistica richiede invece un costrutto del circuito, introdotto nella sezione dedicata. La variabile booleana di questo esempio non è un qubit.

Con prepara_uno uguale a True, Python inserisce X e la misura restituisce sempre uno. Con False il circuito conserverebbe soltanto la misura e restituirebbe sempre zero.

### E06 — Preparare un qubit da un bit classico

Slide 23–24. File: `esempi/E06_funzione_costruttrice.py`.

La funzione prepara riceve un bit classico e restituisce un circuito. Il chiamante mantiene la responsabilità dell’esecuzione, così possiamo verificare separatamente costruzione e risultati.

La funzione crea ogni volta un oggetto nuovo. Questo esempio anticipa una convenzione utile: una funzione costruttrice restituisce QuantumCircuit, mentre una funzione di analisi restituisce dati classici. Nell’esecuzione ordinaria, assert controlla che bit appartenga a {0, 1}; l’asserzione viene omessa se Python è avviato con l’opzione -O.

Per entrambi i valori ammessi in ingresso, il bit misurato coincide con il valore passato a prepara. Ogni gruppo di otto esecuzioni riguarda un circuito costruito appositamente.

Fonti dell’esempio:

- https://quantum.cloud.ibm.com/docs/en/guides/construct-circuits
- https://docs.python.org/3/reference/simple_stmts.html#the-assert-statement

Fonti ufficiali:

- https://quantum.cloud.ibm.com/docs/en/guides/construct-circuits
- https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html

## 02. Misure e risultati

### Uno stato, più esecuzioni

Uno shot è un’esecuzione completa dell’esperimento descritto dal circuito. Con 64 shot ripetiamo preparazione, porte e misure, raccogliendo 64 risultati.

I conteggi conservano quante volte compare ciascun esito. Dividendo per il totale otteniamo frequenze, che in un campione finito possono differire dalle probabilità teoriche.

L’esperimento ideale specifica le probabilità. Il campionamento produce conteggi interi. Il seed controlla il generatore pseudo-casuale del simulatore e serve alla riproducibilità nell’ambiente verificato; non è una proprietà di una futura esecuzione su hardware. Più shot riducono l’incertezza statistica ma non correggono automaticamente errori sistematici.

### E07 — La misura dello stato iniziale

Slide 27–28. File: `esempi/E07_misura_zero.py`.

Nei nostri esperimenti il simulatore inizializza il qubit nello stato zero. Misurarlo subito fornisce un primo controllo sul collegamento fra il filo quantistico e il bit classico.

La misura impiegata è nella base computazionale, detta anche base Z. La chiamata measure(0, 0) collega q0 a c0. Il circuito include l’istruzione di misura prima della compilazione; il risultato compare solo dopo la simulazione.

Tutte le sessantaquattro esecuzioni restituiscono zero. Il numero di ripetizioni modifica il conteggio, mentre la probabilità dell’esito resta uno nel modello ideale usato qui.

### E08 — La porta X prima della misura

Slide 29–30. File: `esempi/E08_misura_uno.py`.

Inserendo X prima della misura, prepariamo lo stato uno. Rispetto al circuito precedente abbiamo aggiunto soltanto X: la diversa distribuzione degli esiti dipende quindi da questa porta.

La porta X è unitaria e reversibile. Scambia i due stati della base computazionale. Su uno stato generale scambia le ampiezze, quindi l’analogia con una negazione booleana va limitata agli ingressi della base e non estesa alla descrizione completa di un qubit.

La chiave 1 raccoglie tutte le esecuzioni. La misura distingue perfettamente zero e uno nel simulatore ideale; eventuali errori di preparazione o lettura richiederebbero un modello diverso.

### E09 — Probabilità e frequenze dopo Hadamard

Slide 31–32. File: `esempi/E09_hadamard_conteggi.py`.

Hadamard prepara uno stato con probabilità uguali per zero e uno. Chiediamo sessantaquattro esecuzioni per osservare come questa previsione si traduce in un campione finito.

Ogni shot riparte dalla preparazione iniziale prevista dal circuito. Ripetere il circuito sessantaquattro volte non equivale a misurare sessantaquattro volte lo stesso qubit senza prepararlo di nuovo. Il programma non impone conteggi uguali e controlla soltanto il totale e gli esiti ammessi.

I conteggi possono differire anche se le probabilità teoriche sono uguali. La frequenza è una stima ottenuta dal campione. Il seed rende riproducibile questa simulazione nell’ambiente indicato.

### E10 — Due misure senza trasformazioni intermedie

Slide 33–34. File: `esempi/E10_due_misure.py`.

Conserviamo due misure successive dello stesso qubit in due bit classici. Hadamard rende casuale la prima misura; fra questa e la seconda non inseriamo alcuna trasformazione.

La prima misura proietta lo stato nella base Z. Ripetere subito la misura nella stessa base restituisce lo stesso esito nel modello ideale. Due bit classici servono a conservare i due risultati, mentre il circuito usa un solo qubit. Qui l’uguaglianza dei bit rende irrilevante l’inversione visiva dell’ordine, che sarà studiata con esiti asimmetrici.

Compaiono soltanto 00 e 11 perché le due misure concordano. Le stringhe riportano c1 a sinistra e c0 a destra: in questo esempio leggiamo prima il risultato della seconda misura.

### E11 — Il reset fra due misure

Slide 35–36. File: `esempi/E11_reset_dopo_misura.py`.

Dopo la prima misura inseriamo un reset. Conserviamo in c0 l’esito precedente al reset e in c1 quello successivo, così possiamo confrontare i risultati ottenuti prima e dopo la nuova preparazione.

Reset prepara il qubit nello stato zero e in generale non possiede un’inversa unitaria. La porta X, invece, scambia zero e uno senza eliminare informazione. Questo confronto evita di presentare il reset come una porta che annulla qualsiasi trasformazione precedente.

Il bit a sinistra è sempre zero perché proviene dalla misura successiva al reset. Il bit a destra conserva l’esito casuale precedente. Il reset non cancella quel dato classico.

### E12 — Un angolo determina la probabilità

Slide 37–38. File: `esempi/E12_rotazioni_ry.py`.

La rotazione Ry permette di variare la probabilità di ottenere uno. Confrontiamo gli angoli zero, pi/2 e pi radianti attraverso tre circuiti che partono tutti dallo stato zero.

Gli angoli di Qiskit sono espressi in radianti. Applicata a zero, Ry(theta) produce cos(theta/2)|0> + sin(theta/2)|1>. La probabilità di uno è quindi il quadrato del seno del semiangolo. Il programma calcola questa previsione classica accanto al conteggio osservato, mantenendo distinti i due numeri.

Gli angoli zero e pi producono esiti deterministici. Per pi/2, la probabilità di uno è un mezzo e il conteggio fluttua. L’angolo entra nella preparazione, mentre il seed riguarda il campionamento.

Fonti ufficiali:

- https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html
- https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering

## 03. Interferenza e basi di misura

### Ampiezze con segno diverso

Gli stati più e meno differiscono per il segno relativo delle ampiezze, ma producono la stessa distribuzione degli esiti nella base Z. Aumentare il numero di misure soltanto in questa base non permette di distinguerli.

Una trasformazione successiva può combinare le ampiezze in modo diverso. Per leggere questa differenza useremo Hadamard prima della misura computazionale.

Le ampiezze possono essere complesse, anche se qui bastano valori reali con segni diversi. Le probabilità sono i moduli al quadrato. La fase relativa fra componenti dello stato può influenzare l’interferenza, mentre una fase globale comune non modifica le statistiche. Gli esperimenti successivi mostrano questa differenza con un solo qubit.

### E13 — Due Hadamard consecutive

Slide 41–42. File: `esempi/E13_due_hadamard.py`.

Una Hadamard seguita dalla misura produce esiti casuali. Se invece inseriamo una seconda Hadamard prima di misurare, i contributi delle ampiezze si ricombinano.

Per la porta Hadamard vale H al quadrato uguale all’identità. Non possiamo spiegare il primo passaggio come un lancio di moneta già risolto, perché una miscela classica dei due esiti non riprodurrebbe questo comportamento. La misura avviene soltanto dopo entrambe le porte.

Il risultato torna deterministico: tutte le esecuzioni restituiscono zero. Fra le due porte il qubit era in sovrapposizione; la seconda porta ha fatto interferire le ampiezze.

### E14 — Una fase relativa cambia l’uscita

Slide 43–44. File: `esempi/E14_fase_relativa.py`.

Inseriamo Z fra le due Hadamard. Questa porta cambia il segno dell’ampiezza associata a uno, lasciando invariate le probabilità di una misura Z effettuata in quel punto.

Dopo la prima H lo stato è più. Z lo trasforma nello stato meno, che ha le stesse probabilità nella base computazionale ma un diverso segno relativo. La H finale trasforma meno in uno. La fase globale, comune a tutte le ampiezze, non avrebbe questo effetto.

La misura finale restituisce sempre uno. Il cambiamento di fase relativa, invisibile a una misura Z immediata, modifica l’interferenza prodotta dalla seconda Hadamard.

### E15 — L’ordine delle porte X e H

Slide 45–46. File: `esempi/E15_ordine_x_h.py`.

Scambiare due porte può cambiare lo stato anche quando una misura Z non mostra differenze. Per confrontare X poi H con H poi X aggiungiamo una Hadamard di lettura a entrambi i circuiti.

Il codice elenca le porte nell’ordine temporale. Nella notazione matriciale, invece, il prodotto agisce sul ket da destra verso sinistra. Non bisogna confondere i nomi testuali X poi H con il prodotto XH. La scelta della base di misura rende osservabile la differenza fra i due stati.

La lettura distingue le due preparazioni senza ambiguità. X poi H prepara meno, mentre H poi X prepara più. La porta finale appartiene alla misura nella base X.

### E16 — La misura degli stati più e meno

Slide 47–48. File: `esempi/E16_base_x.py`.

Gli stati più e meno hanno le stesse probabilità nella base Z. Una Hadamard prima della misura computazionale realizza invece la lettura nella base X e permette di distinguerli.

Misurare X equivale qui ad applicare H e poi misurare Z. La prima H del programma prepara più, l’eventuale Z prepara meno e l’ultima H cambia la base di lettura. L’autovalore corrispondente è +1 per il bit zero e -1 per il bit uno.

Il bit zero identifica più e il bit uno identifica meno. Sono le etichette classiche dei due esiti della misura X; l’esito della misura viene memorizzato come bit nel registro classico.

### E17 — Una misura fra le due Hadamard

Slide 49–50. File: `esempi/E17_misura_intermedia.py`.

Torniamo al circuito con due Hadamard e inseriamo una misura Z fra le porte. Conserviamo entrambi gli esiti, per verificare se la misura finale resta deterministica.

Dopo la misura intermedia, se non condizioniamo la descrizione del qubit all’esito ottenuto, lo stato è la miscela equiprobabile dei due stati della base Z. Nel circuito completo registriamo anche quel risultato, così possiamo osservare le quattro coppie possibili. Il simulatore Aer gestisce questa misura intermedia; un campionatore limitato alle sole misure finali non sarebbe adatto.

La misura intermedia proietta il qubit in zero oppure uno. La seconda H dà quindi probabilità uguali ai due esiti finali. La sequenza complessiva non coincide più con H al quadrato.

Fonti ufficiali:

- https://quantum.cloud.ibm.com/learning/courses/basics-of-quantum-information/single-systems/quantum-information

## 04. Registri e correlazioni

### Qubit, bit classici e posizioni nella stringa

Gli indici identificano i fili del circuito. Quando aggiungiamo una misura scegliamo in quale bit classico scriverne il risultato, anche usando una mappatura diversa dall'identità.

Negli esempi con un unico registro classico, i conteggi si leggono da c[n−1] a c0. Una lista che descrive q0, q1, q2 segue invece l'ordine crescente degli indici.

Le convenzioni riguardano oggetti distinti. Il disegno mette normalmente q0 in alto; la stringa dei conteggi del percorso Aer adottato mette c0 a destra. La posizione nella stringa non identifica direttamente un qubit se le misure usano una permutazione. Con più registri classici occorrerebbe dichiarare anche il raggruppamento delle stringhe.

### E18 — Indici dei qubit e stringhe dei risultati

Slide 53–54. File: `esempi/E18_ordine_bit.py`.

Prepariamo q0 e q1 nello stato 1, lasciando q2 a 0. La lista conserva l'ordine degli indici, mentre la stringa dei conteggi mette c0 a destra.

Con un solo registro classico e misure qi in ci, get_counts usa stringhe c2c1c0. La lista [1, 1, 0] descrive invece i valori in ordine crescente di indice. Occorre conservare questa distinzione anche quando l'algoritmo restituisce una stringa nascosta.

Le 64 esecuzioni restituiscono 011. Il primo carattere è c2, che vale zero. L'ordine dei caratteri cambia la lettura del dato, senza cambiare lo stato preparato.

### E19 — La destinazione classica della misura

Slide 55–56. File: `esempi/E19_mappa_misure.py`.

Un risultato descrive i bit classici ai quali abbiamo scritto. Scambiando le destinazioni delle misure, cambiamo la stringa letta pur mantenendo la stessa preparazione dei qubit.

Il metodo measure prende due sequenze corrispondenti di qubit e bit classici. Lo scambio riguarda la destinazione della scrittura. Non è un'inversione del disegno e non richiede alcuna porta SWAP. Invertire sempre le stringhe con uno slice nasconderebbe questa distinzione.

01 e 10 sono entrambi corretti: nel primo circuito c0 riceve il valore uno, nel secondo lo riceve c1. La stringa va interpretata insieme alla mappatura dichiarata da measure.

### E20 — Controllo e bersaglio della CNOT

Slide 57–58. File: `esempi/E20_tabella_cnot.py`.

Verifichiamo la porta sui quattro stati della base. Il primo argomento di cx identifica il controllo. Il secondo identifica il qubit sul quale applicare X quando il controllo vale uno.

La tabella usa la convenzione q1q0, coerente con gli interi della base computazionale. Controllo quantistico e condizione Python appartengono a livelli diversi. La stessa CNOT agisce linearmente anche su sovrapposizioni, che la tabella descrive attraverso la sua estensione lineare.

Gli ingressi 01 e 11 si scambiano. In entrambi q0 vale uno, quindi cambia q1. Gli altri due ingressi restano invariati: il controllo conserva il proprio valore in tutti i casi.

### E21 — Le correlazioni dello stato di Bell

Slide 59–60. File: `esempi/E21_bell_z.py`.

Hadamard prepara una sovrapposizione su q0. Nell'ordine q1q0, la CNOT lascia invariato il ramo 00 e trasforma 01 in 11. Misurando nella base Z, i due bit risultano sempre uguali nel modello ideale.

Lo stato Phi+ è la somma normalizzata di 00 e 11. Ciascun qubit, considerato isolatamente, ha due esiti equiprobabili. La correlazione congiunta è certa, ma nessuna delle due parti può scegliere l'esito locale per trasmettere un'informazione all'altra.

Il campione contiene soltanto 00 e 11. Le frequenze dei due esiti possono differire, mentre l'uguaglianza dei bit vale in ogni esecuzione. Questa sola misura non distingue Bell da una miscela classica.

### E22 — La stessa coppia nella base X

Slide 61–62. File: `esempi/E22_bell_x.py`.

Cambiamo la base di misura di entrambi i qubit. Le Hadamard finali permettono di leggere gli stati + e - attraverso la normale misura Z. La preparazione della coppia rimane identica.

La lettura X corrisponde alla rotazione H seguita dalla misura Z. Phi+ si scrive anche come somma normalizzata di ++ e --. La concordanza in due basi sarà il criterio che separa la coppia coerente dalla miscela equiprobabile di 00 e 11.

Anche nella base X compaiono soltanto esiti concordi: due segni più oppure due segni meno. I bit 0 e 1 codificano questi esiti, che vanno interpretati nella base scelta.

### E23 — Bell e miscela classica

Slide 63–64. File: `esempi/E23_bell_e_miscela.py`.

Una misura Z produce le stesse probabilità per Bell e per la miscela di 00 e 11. Confrontiamo allora la lettura X usando la matrice di densità, qui come strumento diagnostico del simulatore.

La matrice di densità rappresenta sia stati puri sia miscele. Per Bell possiede termini fuori diagonale che collegano 00 e 11. La miscela non li possiede. Il cambio di base rende osservabile questa differenza nelle probabilità della misura. Il confronto non equivale a un test di Bell.

Nella base Z, Bell e la miscela danno le stesse probabilità. In X la miscela ammette anche 01 e 10, ciascuno con probabilità 1/4, mentre Bell conserva esiti concordi. Le probabilità stampate derivano dal modello, senza campionamento.

Fonti ufficiali:

- https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering
- https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info

## 05. Comporre circuiti

### Identità degli oggetti e contratti delle funzioni

Una funzione Python può calcolare dati oppure costruire circuiti. Il suo contratto deve precisare se restituisce un nuovo circuito, modifica quello ricevuto oppure esegue entrambe le operazioni.

La copia riguarda la descrizione classica del circuito. Nei confronti con C++ interessa quindi distinguere gli alias dagli oggetti indipendenti, senza attribuire alla copia un significato fisico.

L'assegnazione Python conserva il riferimento all'oggetto. La copia di QuantumCircuit rende indipendenti le successive modifiche strutturali del circuito. Le opzioni inplace della libreria vanno lette nel contratto del metodo: quando modificano l'oggetto spesso restituiscono None. Questo livello di ragionamento resta distinto dall'evoluzione dei qubit.

### E24 — Due nomi possono indicare lo stesso circuito

Slide 67–68. File: `esempi/E24_alias_e_copia.py`.

L'assegnazione b = a conserva un riferimento allo stesso oggetto. Per costruire una variante indipendente usiamo copy. Le modifiche successive permettono di verificare quale circuito abbiamo cambiato.

Per chi conosce C++, l'analogia pertinente è quella fra alias e oggetti distinti. La semantica esatta dell'assegnazione dipende dal linguaggio. In Python, l'operatore is verifica se due nomi indicano lo stesso oggetto. Il metodo count_ops() conta le istruzioni per tipo: mostra gli effetti delle modifiche su a e copia, ma non ne verifica l'identità. Entrambi i controlli avvengono senza eseguire i circuiti.

La X aggiunta tramite b compare anche in a. La H aggiunta alla copia rimane soltanto lì. La copia duplica una descrizione classica del circuito: non realizza una copia dello stato di un qubit.

### E25 — Preparare un registro da una lista

Slide 69–70. File: `esempi/E25_funzione_costruttrice.py`.

La funzione riceve una lista in ordine q0, q1, q2 e restituisce un circuito nuovo. Il controllo sull'argomento appartiene a Python. Le porte inserite descrivono la preparazione da eseguire.

Il contratto distingue dati classici di ingresso e descrizione del circuito restituita. La funzione non ha accesso a uno stato quantistico già in esecuzione. Ogni chiamata crea un oggetto indipendente, evitando effetti collaterali su circuiti che il chiamante ha costruito in precedenza.

La lista [0, 1, 1] porta al risultato 110, letto come c2c1c0. La funzione non misura né avvia il simulatore: il chiamante aggiunge questi passaggi dopo avere ottenuto il circuito.

### E26 — Composizione e modifica sul posto

Slide 71–72. File: `esempi/E26_compose.py`.

Componiamo due descrizioni già costruite. Il comportamento predefinito conserva il circuito di partenza. L'opzione inplace dichiara invece che intendiamo modificare proprio quell'oggetto.

La sequenza delle istruzioni nel circuito composto segue l'ordine temporale del disegno, da sinistra a destra. Per le matrici che agiscono sui ket, la trasformazione aggiunta successivamente moltiplica a sinistra. Confondere il valore restituito da compose con l'oggetto modificato porta spesso ad assegnare None al nome del circuito.

La prima composizione lascia una istruzione in base e ne produce due in composto. La seconda modifica base e restituisce None. Aggiungendo H alla sequenza H, Z otteniamo sempre il risultato 1.

### E27 — L'inversa di una sequenza unitaria

Slide 73–74. File: `esempi/E27_circuito_inverso.py`.

Costruiamo U con H e una rotazione Ry. inverse produce la sequenza che ne annulla l'effetto, invertendo sia l'ordine sia le singole trasformazioni. La misura viene aggiunta solo dopo la composizione.

La misura finale su un registro inizialmente in |0> verifica soltanto il ritorno di quell'ingresso. Operator(...).data fornisce invece la matrice complessiva, che np.allclose confronta con I elemento per elemento entro le tolleranze numeriche. Il confronto riguarda quindi l'operatore su tutti gli ingressi, non soltanto lo stato usato nel campionamento. L'inversa unitaria non è definita per una misura o per un reset, che non conservano tutta l'informazione quantistica.

Il circuito restituisce sempre 0. Il confronto della matrice complessiva con I controlla inoltre l'identità dell'operatore su tutti gli ingressi, entro le tolleranze numeriche di np.allclose.

### E28 — Una porta controllata costruita da un circuito

Slide 75–76. File: `esempi/E28_porta_controllata.py`.

Trasformiamo un sottocircuito unitario in una porta riutilizzabile e ne costruiamo la versione controllata. Scegliendo U uguale a X ritroviamo la CNOT, questa volta costruita con to_gate e control.

to_gate richiede una descrizione compatibile con una porta unitaria. control estende l'azione con un controllo quantistico. L'ordine degli argomenti in append associa i fili della porta ai qubit del circuito. Il procedimento si applica anche a sottocircuiti unitari più articolati. Nel caso U=X, il controllo in |+> e il bersaglio in |0> vengono trasformati nella sovrapposizione normalizzata di 00 e 11, cioè nello stato di Bell Phi+.

La porta controllata occupa due qubit. Con U=X, controllo in |+> e bersaglio in |0>, l'operazione prepara lo stato di Bell Phi+. Il costrutto non consulta un valore Python e non misura il controllo.

### E29 — Una descrizione, più valori del parametro

Slide 77–78. File: `esempi/E29_parametri.py`.

Il parametro theta appartiene alla descrizione del circuito. Assegniamo tre angoli allo stesso modello e confrontiamo le frequenze con la probabilità teorica dello stato ottenuto da Ry.

assign_parameters associa un valore a un oggetto Parameter. La mappa esplicita evita di affidarsi all'ordinamento dei nomi quando i parametri sono più di uno. La variabile simbolica descrive un dato da fissare prima dell'esecuzione, distinto da un bit prodotto da una misura intermedia.

Gli estremi producono esiti deterministici. A pi/2 il valore teorico è 1/2, mentre il campione può discostarsene. Il modello conserva un parametro libero perché ogni assegnazione ha creato una copia.

Fonti ufficiali:

- https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit
- https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.Parameter

## 06. Esecuzione, controllo e verifica

### Tre forme di controllo

Un if Python decide quali istruzioni aggiungere mentre costruiamo il circuito. A quel punto le misure del futuro esperimento non hanno ancora prodotto risultati.

if_test descrive una scelta basata su dati classici durante l'esecuzione. Una CX, invece, agisce coerentemente sui qubit e non richiede di misurare il controllo.

La distinzione riguarda il livello al quale avviene la decisione. Un blocco if_test contiene istruzioni quantistiche, ma la condizione dipende da memoria classica. Il controllo di una CX appartiene invece allo stato quantistico congiunto. Misurarlo prima cambierebbe in generale il comportamento del circuito. La disponibilità dei costrutti dinamici dipende dall'esecutore e dal dispositivo.

### Compilazione e verifica

Come una rappresentazione intermedia in un compilatore C++, il circuito logico può subire trasformazioni prima dell'esecuzione. Base di porte e collegamenti impongono vincoli precisi.

La simulazione di piccoli circuiti permette confronti fra stati o operatori. Su un dispositivo, invece, le verifiche devono usare dati sperimentali ottenuti attraverso misure.

L'analogia con un compilatore riguarda rappresentazioni e trasformazioni che preservano una semantica. Le verifiche matriciali sono adatte agli esempi piccoli: la dimensione cresce esponenzialmente. Una prova su pochi ingressi o un campione di misure non certifica in generale ogni comportamento del circuito.

### E30 — Una correzione dopo la misura

Slide 82–83. File: `esempi/E30_controllo_classico.py`.

Dopo H, la prima misura può restituire 0 oppure 1. La correzione applica X soltanto nel secondo caso, mentre un bit distinto conserva l'esito precedente.

Il costrutto with qc.if_test inserisce un blocco condizionale nel circuito. La costruzione esegue il corpo Python per registrare le istruzioni del blocco, mentre il risultato della misura decide se eseguirle. Un normale if Python non potrebbe leggere un esito che il dispositivo deve ancora produrre. I due conteggi possono variare, ma la proprietà c1=0 rimane deterministica nel modello ideale.

Il carattere a sinistra è sempre 0, perché rappresenta c1, la misura successiva alla correzione. Le due chiavi distinguono ciò che è accaduto prima, senza sovrascrivere c0.

### E31 — Reset di un qubit correlato

Slide 84–85. File: `esempi/E31_reset_locale.py`.

Una coppia di Bell ha esiti uguali nella base Z. Se azzeriamo soltanto q0, quella correlazione scompare: il qubit reimpostato vale 0, mentre q1 conserva due possibili esiti.

Ignorando l'esito interno del reset, lo stato finale è una miscela equiprobabile di |00> e |10>, nell'ordine q1 q0. Il reset è un'operazione non unitaria. Perciò non possiede un'inversa che ripristini la coppia di Bell senza ulteriori informazioni e risorse. AerSimulator gestisce questa evoluzione, mentre uno stato puro globale non basta a descrivere la miscela.

Le chiavi 00 e 10 condividono lo zero a destra, associato a q0. Il reset locale prepara q0 in zero, ma lascia q1 in uno stato misto: non riporta l'intero registro all'ingresso.

### E32 — Ispezione delle ampiezze con Statevector

Slide 86–87. File: `esempi/E32_diagnostica_fase.py`.

La porta Z cambia il segno dell'ampiezza di 1. Esaminando il vettore di stato possiamo rilevare questa differenza, che una misura nella sola base Z lascia nascosta.

Il simulatore rende disponibile una rappresentazione numerica dello stato. Su un dispositivo si raccolgono esiti di misura su preparazioni ripetute. Statevector.equiv confronta stati a meno di una fase globale. I vettori |+> e |-> differiscono invece per una fase relativa, che influenza l'interferenza successiva. Il costo della rappresentazione cresce esponenzialmente con il numero di qubit.

Il modulo delle ampiezze coincide, quindi anche le probabilità coincidono. Il segno relativo distingue però i due stati: una misura nella base X li separerebbe con certezza.

### E33 — Un test che rileva gli errori di fase

Slide 88–89. File: `esempi/E33_test_di_fase.py`.

Vogliamo verificare che due Z consecutive lascino invariato l'ingresso. Confrontiamo anche una versione difettosa, dalla quale abbiamo eliminato la seconda porta.

Non basta verificare una trasformazione quantistica soltanto sui singoli stati della base, confrontando gli stati di uscita a meno di fase globale. Quelle fasi possono diventare relative per una sovrapposizione. L'esempio usa tre ingressi per esporre il difetto di Z; non propone tre stati come certificazione generale di un circuito arbitrario.

La versione difettosa supera i test su 0 e 1, perché su ciascuno cambia al massimo una fase globale. L'ingresso + rivela l'errore: i suoi due contributi acquistano una fase relativa.

### E34 — Una diversa base di porte

Slide 90–91. File: `esempi/E34_base_di_porte.py`.

Il circuito logico usa H, T e Ry. Chiediamo al compilatore di esprimerlo mediante rz, sx, x e cx, poi confrontiamo le trasformazioni rappresentate dai due circuiti.

L'esempio separa la traduzione in una base di porte dal vincolo di connettività, che verrà aggiunto nel programma successivo. optimization_level=0 rende evidente la decomposizione senza cercare ottimizzazioni successive. Il controllo con Operator vale per circuiti unitari piccoli e richiede memoria esponenziale. La profondità logica non equivale al tempo di esecuzione su un dispositivo.

Il conteggio e la profondità cambiano perché una porta può richiedere più istruzioni nella base scelta. Il confronto degli operatori conferma l'equivalenza, a meno di una fase globale.

### E35 — Il costo della connettività

Slide 92–93. File: `esempi/E35_connettivita.py`.

I qubit fisici formano una catena. Con routing_method="basic" e il layout iniziale fissato, la compilazione mostrata inserisce uno SWAP prima della CX fra qubit adiacenti.

Le liste del layout associano ciascun indice logico al corrispondente indice fisico. In questo caso il routing scambia gli stati sui qubit fisici 0 e 1, poi realizza la CX fra 1 e 2. Operator.from_circuit incorpora il layout nel confronto. Con ottimizzazioni o layout iniziali diversi potrebbero cambiare il costo e la mappatura: i numeri descrivono questa configurazione esplicita.

La CX logica diventa quattro CX: tre realizzano uno SWAP. La mappa finale indica dove si trova ciascuno stato logico; il confronto deve tenerne conto per verificare la stessa trasformazione.

### E36 — Campionamento con una primitiva V2

Slide 94–95. File: `esempi/E36_sampler_v2.py`.

Una primitiva di campionamento offre un'altra interfaccia di esecuzione. Il circuito prepara Bell e contiene soltanto misure finali, compatibili con StatevectorSampler.

La primitiva V2 restituisce un risultato per ciascun elemento inviato. Ogni registro classico ha un proprio BitArray. Questo esempio introduce soltanto la forma dell'interfaccia, senza sostituire il percorso principale con AerSimulator. Il campionamento locale non richiede un account cloud e i conteggi provengono da misure simulate. StatevectorSampler non permette misure intermedie.

Il nome del registro identifica il campo esiti nel risultato. Il BitArray conserva i campioni; get_counts li aggrega. Questo esecutore non supporta le misure intermedie usate in precedenza.

Fonti ufficiali:

- https://quantum.cloud.ibm.com/docs/en/guides/classical-feedforward-and-control-flow
- https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages
- https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Operator
- https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.primitives.StatevectorSampler

## 07. Oracoli reversibili

### Slide 97. Il modello delle interrogazioni all’oracolo

Un algoritmo con oracolo richiama una funzione attraverso un’interfaccia precisa. Contiamo quante volte usa quell’interfaccia, tenendo separato il problema di costruire il circuito che la realizza. Possiamo così confrontare strategie diverse senza confondere il numero di richieste con il lavoro interno della funzione.

Negli esempi costruiremo piccoli oracoli per poterli eseguire e controllare. Il risolutore riceverà soltanto l’operazione prevista dal contratto. Conoscere il segreto nel banco di prova serve a verificare il risultato, non ad anticiparlo nel codice dell’algoritmo.

Un vantaggio nel modello delle interrogazioni non implica automaticamente un vantaggio di tempo su un dispositivo concreto. Occorre includere costruzione, compilazione e costo dell’oracolo. Il tempo impiegato dal simulatore classico non coincide con il numero di interrogazioni e non misura il tempo di esecuzione su hardware quantistico.
Fonti: https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/introduction

### La funzione e il suo accesso reversibile

Una funzione può perdere informazione. L’oracolo conserva x e aggiorna il secondo registro con XOR: ingressi di base distinti producono uscite distinte. Un secondo XOR recupera l’ingresso.

La stessa costruzione agisce per linearità sulle sovrapposizioni. Preparazione dell’ausiliario e cancellazione dei dati temporanei determinano come sfruttarla.

La notazione usa registri nominati x e y, indipendentemente dall’ordine delle stringhe native. Nelle stampe dei programmi l’ausiliario con indice più alto compare a sinistra. I test distinguono il costruttore, che conosce la funzione, dal risolutore, che riceve soltanto l’oracolo.

### E37 — Il contratto di un oracolo

Slide 99–100. File: `esempi/E37_contratto_oracolo.py`.

Per incorporare f(x)=x in un circuito reversibile conserviamo x e aggiorniamo un secondo bit. Il contratto deve valere anche quando quel bit parte da uno.

L’ordinamento della stampa è scelto per leggere x e y separatamente. I conteggi nativi, che il test controlla prima della stampa, hanno invece ordine c1 c0. Lo XOR rende invertibile la trasformazione anche quando la funzione classica non lo è.

Le quattro righe verificano entrambi i valori di y. Se y vale uno, l’oracolo può portarlo a zero: la sua uscita è y XOR f(x), non una sovrascrittura con f(x).

### E38 — Due applicazioni dello stesso oracolo

Slide 101–102. File: `esempi/E38_oracolo_due_volte.py`.

Anche AND, che non è lineare sui bit, ammette un oracolo reversibile. Una Toffoli aggiorna il bersaglio quando entrambi i controlli valgono uno.

Per una funzione booleana fissata, la trasformazione (x,y) in (x,y XOR f(x)) è un’involuzione. Il test sui valori della base controlla la permutazione implementata dalla Toffoli. Per una porta arbitraria, misurare soltanto la base non basterebbe a escludere errori di fase.

Ogni ingresso torna invariato dopo due chiamate. Lo XOR con la stessa quantità si cancella, quindi questo oracolo coincide con la propria inversa.

### E39 — Il bersaglio nello stato meno e la fase relativa

Slide 103–104. File: `esempi/E39_fase_oracolo.py`.

Con il bersaglio nello stato meno, la CNOT introduce un segno meno nel ramo x=1. L’ultima Hadamard converte questa differenza di fase in un esito certo.

La porta X agisce sullo stato meno con autovalore -1: questa proprietà spiega il trasferimento di fase, detto phase kickback. Il segno è relativo fra i rami del qubit d’ingresso, sebbene la CNOT agisca sul bersaglio. La relazione vale per ogni funzione booleana f il cui oracolo aggiorni il bersaglio mediante y XOR f(x).

La misura del qubit d’ingresso restituisce 1 in tutte le ripetizioni. Il bersaglio resta nello stato meno e lo stato congiunto rimane fattorizzato.

### E40 — La cancellazione coerente dell’ausiliario

Slide 105–106. File: `esempi/E40_calcolo_e_cancellazione.py`.

Calcoliamo una parità su un qubit temporaneo, usiamola per introdurre un segno e annulliamo il calcolo. Il registro dati conserva l’effetto, mentre il temporaneo torna disponibile.

La sequenza è calcolo, Z sull’ausiliario, inversa del calcolo. Un reset al posto dell’inversa non realizzerebbe in generale la stessa trasformazione coerente sui dati. In questo caso la fase è (-1) elevato a x0 XOR x1, perciò le Hadamard finali producono 11.

La stringa 011 segue l’ordine c2 c1 c0: l’ausiliario vale zero e i due dati valgono uno. La cancellazione ha rimosso il dato temporaneo senza cancellare la fase già introdotta.

Fonti ufficiali:

- https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/introduction

## 08. Deutsch

### Slide 108. La promessa definisce il problema

Un problema specifica un ingresso, alcune ipotesi e una proprietà da ricavare. Negli esempi seguenti, alcune ipotesi prendono il nome di promessa: il chiamante assicura che la funzione appartenga alla famiglia prevista. L’algoritmo può sfruttare questa informazione senza doverla dimostrare a ogni esecuzione.

Per Deutsch, ogni funzione di un bit è costante oppure bilanciata. Con più bit d’ingresso, questa alternativa non copre tutte le funzioni. Un programma può quindi terminare senza errori e restituire un dato che, fuori dalla promessa, non autorizza la conclusione desiderata.

La promessa è una precondizione del problema, non una verifica effettuata dal simulatore o dal compilatore. AND su due bit non è né costante né bilanciata: il caso viene discusso nel confronto su Deutsch–Jozsa per mostrare che, fuori dalla promessa, il risultato del circuito non autorizza la classificazione. Nel percorso Q# AND compare nella spiegazione, mentre il programma allegato esegue Costante e Parita; il laboratorio Qiskit esegue anche AND.
Fonti: https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm

### Il costo delle interrogazioni

Un procedimento classico esatto deve conoscere sia f(0) sia f(1). Qualunque sia il primo valore letto, quello ancora ignoto può essere uguale oppure diverso: entrambe le classi restano possibili.

Il circuito di Deutsch distingue invece le due classi con un’unica interrogazione nel modello ideale. La risposta dipende da f(0) XOR f(1), senza che occorra restituire separatamente i due valori.

Il confronto è nel modello di query, a risposta esatta e senza rumore. Un programma che simula il circuito su un computer classico non eredita automaticamente un vantaggio di tempo. Ogni shot ripete l’esperimento e quindi anche la chiamata all’oracolo.

### E41 — Le quattro funzioni di Deutsch

Slide 110–111. File: `esempi/E41_deutsch_problema.py`.

La domanda riguarda l’accordo fra f(0) e f(1). Su un dominio di due elementi una funzione è costante se i valori coincidono, bilanciata se sono diversi.

Questo programma è interamente classico e serve a specificare il problema. Il vantaggio che confronteremo riguarda il numero di interrogazioni all’oracolo, non il tempo necessario per compilare o simulare questi piccoli circuiti.

La colonna XOR contiene la risposta richiesta. Il confronto classico esatto usa due interrogazioni: dopo aver letto un solo valore, restano possibili entrambe le classi.

### E42 — Una costruzione per tutti gli oracoli

Slide 112–113. File: `esempi/E42_deutsch_oracoli.py`.

Ogni funzione a un bit si scrive con una costante e un termine dipendente da x. Le due condizioni Python scelgono, durante la costruzione, quali porte inserire.

L’identità f(x)=f(0) XOR ((f(0) XOR f(1)) AND x) porta direttamente a una X e a una CNOT facoltative. Il banco di prova conosce la tabella per controllare il costruttore. Il risolutore dell’esempio successivo riceve soltanto il circuito risultante.

Ogni oracolo supera quattro test, uno per ciascuna coppia (x,y). I due if del costruttore selezionano invece le porte X e CNOT da inserire nel circuito.

### E43 — Il circuito di Deutsch

Slide 114–115. File: `esempi/E43_deutsch_risolutore.py`.

Il risolutore usa la stessa preparazione e la stessa misura per ogni funzione. L’unica parte che cambia fra le quattro prove è il circuito dell’oracolo ricevuto come argomento.

Con il bersaglio nello stato meno, l’oracolo introduce i segni (-1)^f(0) e (-1)^f(1) nelle ampiezze del qubit d’ingresso. La Hadamard finale rende osservabile la loro differenza. L’algoritmo recupera la parità della tabella senza produrne i due valori separati. Il risolutore non legge f0 o f1 e non esamina le porte interne dell’oracolo.

Zero identifica le due funzioni costanti, uno le due bilanciate. Ciascuna esecuzione interroga l’oracolo una volta. I 64 shot ripetono il test e non sono necessari alla risposta ideale.

### E44 — Una preparazione che cambia la risposta

Slide 116–117. File: `esempi/E44_deutsch_bersaglio.py`.

Manteniamo la funzione f(x)=x e togliamo soltanto la X che precede la Hadamard del bersaglio. Il confronto isola il ruolo della preparazione, senza cambiare l’oracolo.

È un errore intenzionale ma eseguibile. Le due prove non confrontano rumore o differenze statistiche: entrambi gli esiti sono deterministici nel modello ideale. Il difetto riguarda la codifica della funzione nelle fasi, prima della misura.

Con il bersaglio nello stato più compare zero anche per questa funzione bilanciata. Il circuito non la distingue da una costante, perché X lascia invariato lo stato più.

### E45 — Deutsch–Jozsa e la promessa sulla funzione

Slide 118–119. File: `esempi/E45_deutsch_jozsa.py`.

Con due bit di ingresso manteniamo lo stesso schema. Se la funzione è costante oppure bilanciata, l’esito 00 identifica il primo caso e ogni altro esito il secondo.

Per una funzione costante, l’ampiezza di 00 ha modulo uno. Per una funzione bilanciata la somma dei segni si annulla. La tabella di AND su due bit contiene tre zeri e un uno, perciò la probabilità teorica di 00 è un quarto. Le altre stringhe risultano anch’esse equiprobabili.

Costante e parità rispettano la promessa. AND la viola: può produrre 00 pur essendo non costante. Quel risultato perde il significato garantito dall’algoritmo quando manca l’ipotesi.

Fonti ufficiali:

- https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm
- https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms

## 09. Bernstein–Vazirani

### Una promessa lineare sui bit

La funzione ha la forma f(x)=s·x, dove il prodotto scalare somma i prodotti dei bit modulo due. L’obiettivo è trovare s, ricevendo soltanto l’accesso all’oracolo.

Le stringhe seguono l’ordine sn−1 fino a s0. Il bit i seleziona qi: questa convenzione collega costruzione dell’oracolo, misura e conversione della risposta in intero.

La famiglia contiene anche s=0, cioè la funzione costante zero. Un algoritmo classico esatto può interrogare i vettori con un solo bit uno per conoscere separatamente ogni componente di s. Il circuito quantistico recupera la stringa con una interrogazione nel modello ideale.

### E46 — La famiglia delle parità nascoste

Slide 122–123. File: `esempi/E46_bv_parita_classica.py`.

La stringa nascosta seleziona i bit che entrano nello XOR. Per 110 contribuiscono x2 e x1, mentre x0 non cambia il valore della funzione.

Il prodotto scalare binario è la parità dei prodotti fra bit corrispondenti. Questa funzione Python specifica la famiglia di problemi e permette di costruire test. Il risolutore quantistico non la chiama e non riceve la stringa nascosta.

Ogni coppia di righe che differisce soltanto in x0 ha lo stesso risultato. La stampa usa l’ordine x2 x1 x0, coerente con la scrittura binaria dell’intero e con le misure successive.

### E47 — La parità come circuito reversibile

Slide 124–125. File: `esempi/E47_bv_oracolo.py`.

Ogni bit uno della stringa nascosta aggiunge una CNOT sullo stesso bersaglio. Il ciclo Python costruisce la sequenza, mentre il circuito accumula la parità attraverso gli XOR.

Il costruttore conosce il segreto perché genera l’istanza del problema. Questa conoscenza resta nel banco di prova. I controlli sono q1 e q2 per la maschera 110, dato che il bit i della maschera corrisponde al qubit i.

Con s=110 e x=101, la parità vale uno. Il bersaglio inizialmente a uno passa quindi a zero, mentre il registro dati conserva 101. Il primo bit della stringa è proprio il bersaglio.

### E48 — Una verifica completa sulla base

Slide 126–127. File: `esempi/E48_bv_verifica_oracolo.py`.

Prima di usare l’oracolo controlliamo tutti gli otto valori di x ed entrambi i valori di y. La diagnostica del simulatore confronta l’intero vettore ottenuto con quello atteso.

La linearità estende l’uguaglianza verificata sulla base a ogni sovrapposizione. np.allclose introduce una tolleranza numerica. L’accesso alle ampiezze appartiene al test del simulatore e non fornisce dati al risolutore di Bernstein–Vazirani.

I sedici confronti verificano la trasformazione su una base dello spazio. Controllando le ampiezze, il test intercetta anche segni indesiderati che i soli conteggi in base Z nasconderebbero.

### E49 — Il recupero della stringa nascosta

Slide 128–129. File: `esempi/E49_bv_risolutore.py`.

Il risolutore conosce la dimensione dell’oracolo, ma non il segreto. Dopo aver interrogato l’oracolo una volta, applica le Hadamard e misura tutti i bit del registro dati.

La fase (-1) elevata a s·x si fattorizza nei contributi dei singoli bit. Le Hadamard finali trasformano il registro dati nello stato di base s. Il confronto con il metodo classico riguarda una interrogazione contro n, senza contare costruzione dell’istanza o simulazione.

Un solo shot restituisce la stringa 110 nel modello ideale. La conversione in intero conserva il significato dei bit perché le misure collegano qi a ci e la stampa presenta c2 c1 c0.

### E50 — Un test per tutte le stringhe di tre bit

Slide 130–131. File: `esempi/E50_bv_tutti_i_segreti.py`.

Il banco di prova genera tutte le stringhe di tre bit e confronta la risposta con il valore atteso. Comprende sia 110 sia 011, così un’inversione dei bit non può passare inosservata.

Un esempio palindromo come 101 può nascondere errori di ordinamento, perché coincide con la propria inversione. Il test esaustivo su tre bit controlla questo dettaglio e comprende anche l’istanza costante zero. Non costituisce una prova per ogni dimensione, che deriva invece dall’analisi algebrica.

Ogni istanza usa un solo shot. La tabella evidenzia 000, senza CNOT, e 111, con tutti i controlli attivi. I casi 011 e 110 rilevano un’eventuale inversione dell’ordine dei bit.

Fonti ufficiali:

- https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms

## 10. Simon

### Slide 133. Il lavoro classico dopo le misure

In Simon, ogni esecuzione produce un vincolo sul periodo nascosto; questo vincolo può essere una conseguenza di quelli già raccolti. La parte classica confronta i dati, conserva i vincoli indipendenti e stabilisce quando bastano a ricostruire il periodo.

L’algebra usa bit, con somme e prodotti modulo due. Gli XOR permettono di combinare le righe; il rango misura quanta informazione indipendente abbiamo ottenuto. Se raggiungiamo il limite di tentativi prima del rango richiesto, il programma deve dichiarare che i dati non bastano, anziché presentare un valore arbitrario come risposta.

Il corso considera la promessa di periodo non nullo. Occorrono n−1 vincoli indipendenti. Il numero di campioni è casuale e un limite finito non garantisce sempre il raggiungimento del rango richiesto.
Fonti: https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm

### La promessa di un periodo XOR

Consideriamo una funzione i cui ingressi si dividono in coppie. Due ingressi distinti hanno la stessa uscita esattamente quando il loro XOR coincide con uno stesso periodo s.

Assumiamo s diverso da zero. Il risolutore conosce la dimensione dei registri e può applicare l’oracolo reversibile, ma non riceve né la tabella della funzione né il periodo.

L’esempio usa tre bit di ingresso e tre di uscita. Il periodo 101 appare nella specifica e nei test dell’oracolo, mentre il risolutore lo deve dedurre. La versione generale di Simon ammette anche il caso iniettivo s=0. Qui lo escludiamo esplicitamente e arrestiamo il campionamento a rango n-1.

### Il vincolo prodotto dall’interferenza

Gli ingressi x e x XOR s contribuiscono alla stessa uscita. Dopo le Hadamard finali, i due contributi si cancellano quando il prodotto scalare binario y·s vale uno.

Le misure appartengono quindi al sottospazio y·s = 0. Occorrono n − 1 vincoli indipendenti per isolare il periodo non nullo, mentre campioni ripetuti o nulli possono richiedere altri tentativi.

La formula mostra il fattore comune ai due ingressi di ciascuna coppia, senza la normalizzazione globale. Quando s·y=1 la parentesi è zero. L’algoritmo alterna campionamento quantistico e algebra classica. Il numero di campioni necessario è lineare in n in media nel modello ideale; il costo del simulatore classico non coincide con la complessità quantistica delle interrogazioni.

### E51 — Il prodotto scalare sui bit

Slide 136–137. File: `esempi/E51_prodotto_binario.py`.

Il prodotto scalare binario somma i prodotti dei bit modulo 2. Questa operazione classica servirà a interpretare ciascun campione del circuito di Simon.

Qui il periodo 101 è noto perché l’esercizio riguarda soltanto l’algebra. In seguito questo valore servirà a costruire l’oracolo e a verificare i test esterni, mentre il risolutore dovrà ricavarlo dai campioni. Le stringhe stampate mostrano i bit dal più significativo al meno significativo, come i conteggi usati in questa guida. Il campione nullo y=000 va distinto dalla soluzione s=000: il primo non aggiunge un’equazione utile, la seconda è esclusa dalla promessa del problema trattato.

I vettori stampati soddisfano y0 XOR y2 = 0. Il campione y=000 produce l’equazione 0·s=0, vera per ogni candidato s: non elimina alcun periodo possibile.

### E52 — L’indipendenza dei vincoli

Slide 138–140. File: `esempi/E52_rango_binario.py`.

Conserviamo soltanto equazioni indipendenti. Se gli XOR con le righe associate ai pivot esistenti annullano la nuova riga, il suo vincolo era già contenuto nelle equazioni raccolte.

Il dizionario associa a ciascun indice pivot una riga ridotta mediante le righe già disponibili. Il numero di elementi è il rango su GF(2). La ricostruzione fissa a uno l’unica variabile libera e determina le variabili delle colonne pivot in ordine crescente di indice. Non usiamo il rango numerico su reali o complessi.

Il campione nullo e la seconda occorrenza di 111 lasciano invariato il rango. Le due righe indipendenti bastano a determinare un solo periodo non nullo di tre bit.

### E53 — Le coppie che condividono un’uscita

Slide 141–142. File: `esempi/E53_promessa_simon.py`.

Costruiamo una funzione in cui ogni uscita appartiene esattamente a due ingressi. Lo XOR dei due ingressi della coppia deve essere sempre lo stesso periodo non nullo.

Il caso trattato assume s diverso da zero. Una funzione costante su tre bit non soddisferebbe questa promessa, perché ogni uscita avrebbe otto preimmagini. Il controllo completo è un test dell’esempio piccolo e non una fase del risolutore, al quale renderebbe disponibile l’intera funzione.

000 e 101 condividono l’uscita 000. Le altre collisioni rispettano lo stesso spostamento XOR. Il controllo sulle 64 coppie esclude collisioni aggiuntive, oltre a verificare quelle richieste.

### E54 — Un oracolo reversibile a sei qubit

Slide 143–144. File: `esempi/E54_oracolo_simon.py`.

Tre CNOT realizzano la funzione senza cancellare i dati. L’uscita contiene z XOR f(x), così lo stesso circuito funziona anche quando z non parte da zero.

L’oracolo agisce sui qubit 0, 1 e 2 come dati, sui qubit 3, 4 e 5 come uscita. Il qubit q5 resta invariato, perché il bit di indice 2 dell’uscita f(x) vale zero. I test verificano le uscite nella base Z, ma non rilevano eventuali fasi relative spurie. In questo esempio la costruzione con sole CNOT realizza la permutazione senza introdurle.

Tutti i 64 ingressi di base (x,z) superano il controllo. La funzione classica ha collisioni, mentre la trasformazione congiunta conserva l’ingresso x e rimane reversibile.

### E55 — Un campione del sottospazio ortogonale

Slide 145–146. File: `esempi/E55_campione_simon.py`.

Il primo strato di Hadamard prepara gli ingressi in sovrapposizione. Dopo l’oracolo, un secondo strato rende osservabili vincoli binari sul periodo nascosto.

Omettere la misura del secondo registro produce la stessa distribuzione marginale sul primo registro che si avrebbe misurandolo e ignorandone il risultato. Qui l’ausiliario parte da zero, mentre Deutsch e Bernstein–Vazirani preparano un singolo ausiliario con ampiezze opposte. Il seed del simulatore è 0 e il campione è 010.

Qiskit restituisce la stringa di misura nell’ordine c2, c1, c0. L’elenco successivo segue invece gli indici crescenti. Il campione 010 impone s1 = 0, lasciando tre periodi non nulli possibili.

### E56 — Campioni ripetuti e crescita del rango

Slide 147–148. File: `esempi/E56_raccolta_vincoli.py`.

Conserviamo la successione delle misure per osservare quando aumenta il rango. Campioni diversi possono essere dipendenti, proprio come accade per le righe di una matrice.

L’esempio richiede deliberatamente otto esecuzioni in un unico blocco e legge la memoria del simulatore nell’ordine restituito. Il programma successivo eseguirà invece un tentativo alla volta e interromperà il campionamento quando il rango sarà sufficiente. Il seed controlla la riproducibilità del simulatore.

I primi due campioni del caso mostrato raggiungono rango 2. Gli altri non restringono ulteriormente lo spazio delle soluzioni. Il numero di esecuzioni resta otto, anche se ne bastavano meno.

### E57 — Il risolutore con un criterio di arresto

Slide 149–150. File: `esempi/E57_risolutore_simon.py`.

Il campionamento termina quando il rango raggiunge n − 1 oppure quando esaurisce il limite di tentativi. La ricostruzione usa soltanto i vincoli conservati nella base.

Il ciclo rappresenta controllo classico fra esecuzioni distinte. Ogni chiamata a run prepara da capo il circuito e applica una volta l’oracolo. Il risolutore non accede alla funzione classica, non legge il vettore di stato e non riceve la soluzione. La restituzione None distingue dati insufficienti da un periodo nullo.

Con rango 2 rimane una variabile libera. La promessa di un periodo non nullo seleziona 101 fra le due soluzioni del sistema. Il limite di 16 tentativi non garantisce il successo per ogni campione.

### E58 — L’esito quando i dati non bastano

Slide 151–152. File: `esempi/E58_dati_insufficienti.py`.

Riduciamo il limite a zero per controllare il ramo in cui mancano vincoli. Il contratto del risolutore deve distinguere questo caso da una soluzione effettivamente ricostruita.

Lo stesso ramo può comparire con un limite positivo, se i campioni sono nulli o dipendenti. Aumentare il limite rende più probabile raccogliere una base sufficiente, senza trasformare un numero finito di tentativi in una garanzia assoluta. Il chiamante può scegliere se riprovare oppure segnalare l’esito incompleto.

Il programma termina regolarmente e dichiara l’insufficienza dei dati. Restituire 000 sarebbe scorretto: nel caso studiato il periodo nullo è escluso dalla promessa.

Fonti ufficiali:

- https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm
- https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering
- https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html

