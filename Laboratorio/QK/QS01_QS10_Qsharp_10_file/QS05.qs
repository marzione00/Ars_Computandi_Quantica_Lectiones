// QS05 — Inverse, controlli ed equivalenza
// Controparte Q# del notebook QK05_notebook_didattico.ipynb.
// Un esercizio completo in un solo file: richiami, lezione, tentativo,
// soluzioni commentate e verifiche. Questo sorgente è autonomo.
//
// Apri QS05.qs in Visual Studio Code con l’estensione Microsoft Quantum
// Development Kit. Per la simulazione locale usa il profilo Unrestricted.
// In Main scegli modalita, poi usa Run sopra l’operazione. La scelta
// iniziale, 1, esegue la lezione. Leggi i risultati nella console di debug.
// Debug permette di fermarsi sulle istruzioni e seguire i valori.
//
//   modalita = 1 : lezione con calcoli, stati e misure;
//   modalita = 2 : il tuo consolidamento e la tua variante;
//   modalita = 3 : soluzioni svolte e commentate;
//   modalita = 4 : verifiche sui risultati previsti;
//   modalita = 0 : un solo campione per Histogram sopra Main.
//
// Per Histogram scegli, per esempio, 256 ripetizioni. Ogni chiamata deve
// restituire un solo campione: le modalità 1–4 stampano tabelle e restituiscono
// []; non rappresentano una distribuzione da leggere con Histogram.
// Le operazioni del tentativo sono inizialmente vuote e lo dichiarano:
// eseguirle prima di completarle non verifica una soluzione dello studente.
//
// Puoi leggere il file in quest’ordine:
//   1. Avvio: la scelta dell’attività.
//   2. Richiami: sintassi e funzioni di supporto complete.
//   3. Problema e lezione: previsione matematica ed esperimento.
//   4. Esercizi: consolidamento e variante da provare.
//   5. Verifiche e istogramma.
//   6. Soluzioni: ragionamento e codice, in fondo al file.
//
// Le porte agiscono sui qubit del simulatore QDK. I calcoli con array
// classici servono a prevedere i risultati e a confrontarli con gli shot.
// Il file usa soltanto Q# e le librerie standard del QDK.
//
// NOTA DI VERIFICA
// Verificato il 21 ottobre 2026 con QDK 1.33.1 sul simulatore locale.
// Questo file è stato compilato da solo, in un ambiente nuovo.
// Eseguiti Main, lezione, soluzioni e verifiche. Controllati i messaggi
// dei due spazi per il tentativo, che restano da completare dallo studente.
// Provato anche il percorso per Histogram con 256 shot, seed 23:
// numero dei campioni e supporto degli esiti conformi alla teoria.
// Tutte le funzioni e operazioni hanno un commento locale; le sequenze
// quantistiche e i calcoli più articolati hanno spiegazioni nel corpo.
// Le prove usano il runtime QDK; la GUI di VS Code non è stata avviata.
// Documentazione QDK per esecuzione e diagnostica:
// https://learn.microsoft.com/it-it/azure/quantum/vscode-qdk-reference
// https://learn.microsoft.com/en-us/azure/quantum/testing-debugging

namespace QS05 {
    import Std.Convert.*;
    import Std.Math.*;
    import Std.Measurement.*;
    import Std.Diagnostics.*;

    // ─────────────────────────────────────────────────────────────────────
    // AVVIO
    // ─────────────────────────────────────────────────────────────────────

    // Main è il punto di partenza di questo esercizio. Cambia soltanto modalita per
    // passare dalla lezione al tuo tentativo, alle soluzioni o ai controlli.
    operation Main() : Result[] {
        let modalita = 1;
        return Esegui(modalita);
    }

    // Esegui collega ogni modalità alla sua attività. Nelle modalità testuali
    // restituiamo un array vuoto; soltanto il percorso per Histogram restituisce gli
    // esiti quantistici.
    operation Esegui(modalita : Int) : Result[] {
        if modalita < 0 or modalita > 4 {
            fail "Scegli una modalità da 0 a 4.";
        }
        if modalita == 0 { return CampioneGrafico(); }
        elif modalita == 1 { Lezione(); }
        elif modalita == 2 {
            EsercizioConsolidamento();
            EsercizioVariante();
        }
        elif modalita == 3 { Soluzioni(); }
        else { Verifiche(); }
        return [];
    }

    // ─────────────────────────────────────────────────────────────────────
    // RICHIAMI — da riprendere quando servono
    // ─────────────────────────────────────────────────────────────────────

    // Questi richiami sono ripetuti per intero in ciascuno dei dieci file:
    // puoi riprenderli mentre lavori, senza aprire un altro sorgente. Alcune
    // funzioni serviranno solo negli esercizi successivi del percorso.
    //
    // Una function elabora dati classici. Una operation può anche applicare
    // porte e misurare qubit. Int contiene interi; Double approssima numeri
    // reali; Bool vale true oppure false. Result contiene Zero oppure One:
    // sono esiti di misura, non gli interi 0 e 1. Unit segnala che la chiamata
    // non restituisce un dato utile. Il tipo Qubit identifica un qubit; non
    // contiene una coppia di ampiezze accessibile come un normale array.
    //
    // let lega un nome a un valore che non cambia. mutable introduce un
    // valore aggiornabile; set lo modifica. set a w/= j <- v sostituisce con v
    // l’elemento j dell’array a. set a += [v] aggiunge un elemento in fondo.
    // Un array di qubit raccoglie riferimenti ai qubit: qs[0..n-1] seleziona
    // gli stessi qubit del registro, senza copiarne lo stato quantistico.
    //
    // Gli indici partono da zero. [0, size = 2^n] crea 2^n contatori a zero.
    // Un intervallo include gli estremi: 0..3 visita 0,1,2,3. Un intervallo
    // crescente con estremo finale più piccolo dell’iniziale è vuoto.
    // for _ in 1..shots ripete il corpo senza usare il numero del giro.
    // let (a,b) = coppia assegna i due elementi a nomi distinti; un _ al posto
    // di un nome indica un elemento che non ci serve conservare.
    //
    // condizione ? a | b sceglie a quando la condizione è vera, altrimenti b.
    // ^ è l’elevamento a potenza, mentre ^^^ è lo XOR bit per bit fra interi.
    // >>> sposta le cifre binarie a destra; &&& è l’AND bit per bit.
    // % restituisce il resto: per i numeri non negativi usati qui, somma % 2
    // calcola la parità. and, or e not lavorano invece su valori Bool.
    // IntAsDouble converte un intero prima della divisione: vogliamo una
    // frequenza reale, non il quoziente intero di due conteggi.
    //
    // Una coppia (reale, immaginaria) rappresenta qui un coefficiente complesso
    // del calcolo teorico. La scrittura $"valore = {x}" inserisce x nel testo.
    // Message stampa quel testo; non misura un qubit. Le importazioni Std
    // forniscono conversioni, funzioni matematiche, misure e diagnostica.
    //
    // use qs = Qubit[n] alloca n qubit in |0>. Alla fine dell’esperimento
    // riportiamo i qubit a zero prima di rilasciarli. MResetZ conserva l’esito
    // della misura e ripristina il qubit. Reset e ResetAll vengono usati solo
    // quando l’informazione quantistica non serve più. Ripristinare in modo
    // coerente un ausiliario dentro l’algoritmo richiede invece l’inversa del
    // calcolo: questa distinzione viene sviluppata nell’esercizio QS04.
    //
    // Adjoint applica l’inversa di un’operazione. Controlled riceve una lista
    // di controlli e gli argomenti originali: Controlled X([a,b],t) cambia t
    // soltanto nel ramo in cui a e b valgono entrambi uno. is Adj + Ctl rende
    // disponibili entrambe le varianti. within/apply esegue il primo blocco,
    // il secondo e poi l’inversa del primo, mantenendo coerente il calcolo.
    //
    // Il tipo (Qubit[] => Unit) indica un’operazione passata come argomento.
    // Campiona la chiama su qubit nuovi a ogni shot. Nell’applicazione parziale,
    // come OracoloBV(s,n,_,_), gli underscore lasciano argomenti da fornire
    // in seguito: così possiamo consegnare un oracolo a chi lo interroga.
    //
    // DumpMachine, CheckZero e CheckAllZero interrogano lo stato del simulatore
    // senza eseguire una misura fisica. I due Check verificano che il qubit o
    // il registro siano in zero; non significano “ho estratto uno zero in uno
    // shot”. La diagnostica permette di controllare fasi e inverse prima di
    // misurare. Le verifiche numeriche tengono conto degli arrotondamenti.
    //
    // Il bit in posizione zero è il più a sinistra nelle nostre parole:
    // per tre bit l’intero 5 rappresenta 101. Bit, Parola e Indice fissano
    // questa convenzione. Il dump può mostrare i qubit in un ordine diverso:
    // per il confronto con il notebook usa la mappa indicata nell’introduzione.
    // Ampiezze, probabilità e conteggi sono tre cose diverse. Le probabilità
    // sono moduli quadri; i conteggi variano da un campione al successivo.
    // Una riga vuota e un titolo separano gli esperimenti nell’output. Message stampa
    // dati classici; non misura il registro.
    function Titolo(testo : String) : Unit {
        Message("");
        Message($"=== {testo} ===");
    }

    // Il controllo è una proposizione matematica: non misura un qubit.
    function VerificaCondizione(ok : Bool, descrizione : String) : Unit {
        if not ok {
            fail $"Verifica fallita: {descrizione}";
        }
        Message($"Verificato: {descrizione}");
    }

    // I numeri Double approssimano i reali. Usiamo una tolleranza assoluta di 10^(-9)
    // nei confronti numerici di questi esempi.
    function Vicini(a : Double, b : Double) : Bool {
        return AbsD(a - b) < 1e-9;
    }

    // Per leggere il bit in posizione zero spostiamo l’intero di n-1 posizioni a destra.
    // &&& 1 conserva soltanto l’ultima cifra binaria. Per esempio Bit(5,0,3)=1 perché 5
    // è 101.
    function Bit(valore : Int, posizione : Int, n : Int) : Int {
        return (valore >>> (n - posizione - 1)) &&& 1;
    }

    // Ricostruiamo tutte le n cifre, inclusi gli zeri iniziali: Parola(1,3) restituisce
    // 001. L’ordine resta quello degli array logici del corso.
    function Parola(valore : Int, n : Int) : String {
        mutable testo = "";
        for posizione in 0..n - 1 {
            let b = Bit(valore, posizione, n);
            set testo += $"{b}";
        }
        return testo;
    }

    // Un registro di n qubit ha 2^n componenti. Raddoppiamo la dimensione finché
    // raggiungiamo il numero ricevuto e rifiutiamo dimensioni incompatibili.
    function NumeroBit(numeroComponenti : Int) : Int {
        mutable n = 0;
        mutable dimensione = 1;
        while dimensione < numeroComponenti {
            set dimensione *= 2;
            set n += 1;
        }
        if dimensione != numeroComponenti {
            fail "Occorre un numero di componenti pari a una potenza di due.";
        }
        return n;
    }

    // Leggiamo gli esiti da sinistra a destra. Moltiplicare per due sposta le cifre già
    // lette; aggiungere 0 o 1 inserisce la cifra successiva.
    function Indice(esiti : Result[]) : Int {
        mutable valore = 0;
        for esito in esiti {
            set valore = 2 * valore + (esito == One ? 1 | 0);
        }
        return valore;
    }

    // Il registro deve arrivare inizializzato a zero. Per ogni uno della parola
    // richiesta applichiamo X al qubit corrispondente. La stessa sequenza annulla la
    // preparazione.
    operation PreparaBase(valore : Int, qs : Qubit[]) : Unit is Adj + Ctl {
        for j in 0..Length(qs) - 1 {
            if Bit(valore, j, Length(qs)) == 1 {
                X(qs[j]);
            }
        }
    }

    // MResetZ restituisce Zero oppure One e riporta il qubit a |0>. Qui la misura è
    // voluta: stiamo raccogliendo un risultato alla fine dello shot.
    operation MisuraERipristina(qs : Qubit[]) : Result[] {
        mutable esiti = [];
        for q in qs {
            set esiti += [MResetZ(q)];
        }
        return esiti;
    }

    // prepara è una procedura fornita dal chiamante. La eseguiamo ogni volta su un
    // registro nuovo, poi misuriamo e incrementiamo il conteggio della parola ottenuta.
    // Questo ciclo produce campioni reali del simulatore QDK.
    operation Campiona(n : Int, prepara : (Qubit[] => Unit), shots : Int) : Int[] {
        if shots < 1 { fail "Il numero di shot deve essere positivo."; }
        mutable conteggi = [0, size = 2^n];
        for _ in 1..shots {
            use qs = Qubit[n];
            prepara(qs);
            let indice = Indice(MisuraERipristina(qs));
            set conteggi w/= indice <- conteggi[indice] + 1;
        }
        return conteggi;
    }

    // Passiamo da una sequenza di parole a una tabella di frequenze assolute. In questa
    // tabella non resta l’ordine temporale degli shot.
    function ContaCampioni(campioni : Int[], n : Int) : Int[] {
        mutable conteggi = [0, size = 2^n];
        for valore in campioni {
            set conteggi w/= valore <- conteggi[valore] + 1;
        }
        return conteggi;
    }

    // Questi valori provengono da un calcolo teorico. La somma finale permette di
    // controllarne la normalizzazione.
    function MostraProbabilita(probabilita : Double[]) : Unit {
        let n = NumeroBit(Length(probabilita));
        mutable somma = 0.0;
        Message("Esito logico : probabilità teorica");
        for i in 0..Length(probabilita) - 1 {
            let parola = Parola(i, n);
            let p = probabilita[i];
            Message($"{parola} : {p}");
            set somma += p;
        }
        Message($"Somma delle probabilità = {somma}");
    }

    // Per un coefficiente a+bi, la probabilità è a*a+b*b. La funzione stampa i
    // coefficienti ricevuti: non legge di nascosto lo stato di un qubit.
    function MostraAmpiezze(ampiezze : (Double, Double)[]) : Unit {
        let n = NumeroBit(Length(ampiezze));
        Message("Esito : (parte reale, parte immaginaria) ; P = a² + b²");
        for i in 0..Length(ampiezze) - 1 {
            let (a, b) = ampiezze[i];
            let p = a*a + b*b;
            let parola = Parola(i, n);
            Message($"{parola} : ({a}, {b}) ; P = {p}");
        }
    }

    // Conteggio osservato, frequenza e media attesa sono quantità diverse.
    // Tutte le righe sono mostrate, anche se non è stato osservato quell'esito.
    function MostraConteggi(conteggi : Int[], teoriche : Double[]) : Unit {
        let n = NumeroBit(Length(conteggi));
        mutable totale = 0;
        for numero in conteggi { set totale += numero; }
        if totale < 1 { fail "Il campione deve contenere almeno una misura."; }
        if Length(teoriche) != 0 and Length(teoriche) != Length(conteggi) {
            fail "Conteggi e probabilità devono avere la stessa dimensione.";
        }
        Message($"Campione simulato: {totale} shot");
        Message("Esito : N osservato ; frequenza ; P teorica ; N medio atteso");
        for i in 0..Length(conteggi) - 1 {
            let parola = Parola(i, n);
            let osservato = conteggi[i];
            let frequenza = IntAsDouble(osservato) / IntAsDouble(totale);
            if Length(teoriche) == Length(conteggi) {
                let p = teoriche[i];
                let atteso = IntAsDouble(totale) * p;
                Message($"{parola} : {osservato} ; {frequenza} ; {p} ; {atteso}");
            } else {
                Message($"{parola} : {osservato} ; {frequenza}");
            }
        }
        Message("Il conteggio medio atteso non è un conteggio garantito nel singolo campione.");
    }

    // Moltiplichiamo le cifre corrispondenti e riduciamo la somma modulo due. Per
    // esempio 101·111=1+0+1=0 modulo due.
    function ProdottoBinario(a : Int, b : Int, n : Int) : Int {
        mutable somma = 0;
        for j in 0..n - 1 {
            set somma += Bit(a, j, n) * Bit(b, j, n);
        }
        return somma % 2;
    }

    // La parola zero non elimina candidati. Vincoli ripetuti non danno
    // nuova informazione: il filtro è lo stesso ad ogni ripetizione.
    function FiltraCandidati(candidati : Int[], y : Int, n : Int) : Int[] {
        mutable compatibili = [];
        for s in candidati {
            if ProdottoBinario(y, s, n) == 0 {
                set compatibili += [s];
            }
        }
        return compatibili;
    }

    // Il rango conta le righe indipendenti. Gli scambi di righe e gli XOR non cambiano
    // l’insieme delle soluzioni del sistema. Una riga ripetuta si annulla durante
    // l’eliminazione.
    function RangoGf2(righe : Int[], n : Int) : Int {
        // Ogni intero codifica una riga; rango è anche il prossimo indice libero.
        mutable matrice = righe;
        mutable rango = 0;
        for colonna in 0..n - 1 {
            // Cerchiamo un 1 fra le righe non ancora usate come pivot.
            mutable pivot = -1;
            for r in rango..Length(matrice) - 1 {
                if pivot == -1 and Bit(matrice[r], colonna, n) == 1 {
                    set pivot = r;
                }
            }
            if pivot >= 0 {
                // Portiamo la riga scelta in cima alla parte ancora da ridurre.
                let temporanea = matrice[rango];
                set matrice w/= rango <- matrice[pivot];
                set matrice w/= pivot <- temporanea;
                // Lo XOR azzera la colonna sotto il pivot e conserva il sistema.
                for r in rango + 1..Length(matrice) - 1 {
                    if Bit(matrice[r], colonna, n) == 1 {
                        set matrice w/= r <- matrice[r] ^^^ matrice[rango];
                    }
                }
                // Abbiamo trovato una nuova riga indipendente.
                set rango += 1;
            }
        }
        return rango;
    }

    // Per ogni y calcoliamo A(y)=somma_x(-1)^(f(x)+x·y)/2^n e poi A(y)^2. Le ampiezze di
    // questi esempi sono reali. È il calcolo classico di confronto per Deutsch–Jozsa e
    // Bernstein–Vazirani.
    function ProbabilitaFasi(tabella : Int[]) : Double[] {
        let dimensione = Length(tabella);
        let n = NumeroBit(dimensione);
        mutable probabilita = [];
        for y in 0..dimensione - 1 {
            mutable somma = 0;
            for x in 0..dimensione - 1 {
                let esponente = (tabella[x] + ProdottoBinario(x, y, n)) % 2;
                set somma += esponente == 0 ? 1 | -1;
            }
            let ampiezza = IntAsDouble(somma) / IntAsDouble(dimensione);
            set probabilita += [ampiezza * ampiezza];
        }
        return probabilita;
    }

    // Per ogni uscita B=b sommiamo prima i contributi compatibili, ricavando l’ampiezza
    // congiunta di (y,b). Sommiamo poi i moduli quadri sui diversi b per ottenere la
    // marginale di A.
    function ProbabilitaSimon(tabella : Int[]) : Double[] {
        let dimensione = Length(tabella);
        let n = NumeroBit(dimensione);
        mutable probabilita = [];
        for y in 0..dimensione - 1 {
            mutable p = 0.0;
            for b in 0..dimensione - 1 {
                mutable somma = 0;
                for x in 0..dimensione - 1 {
                    if tabella[x] == b {
                        set somma += ProdottoBinario(x, y, n) == 0 ? 1 | -1;
                    }
                }
                // È l’ampiezza congiunta di (y,b), non quella del ramo normalizzato.
                // Le H iniziali e finali danno insieme il fattore 1/2^n.
                let ampiezza = IntAsDouble(somma) / IntAsDouble(dimensione);
                // B diversi sono rami ortogonali: sommiamo le probabilità.
                set p += ampiezza * ampiezza;
            }
            set probabilita += [p];
        }
        return probabilita;
    }

    // ─────────────────────────────────────────────────────────────────────
    // PROBLEMA E LEZIONE — Inverse, controlli ed equivalenza
    // ─────────────────────────────────────────────────────────────────────

    // Se una preparazione applica X e poi H, la sua inversa applica H e poi
    // X. Le singole porte coincidono con le loro inverse, ma l'ordine cambia.
    // Adjoint costruisce l'inversa dell'operazione dichiarata is Adj.
    // Controlled applica invece la stessa operazione quando tutti i controlli
    // sono in uno. I controlli possono essere in sovrapposizione: non vengono
    // letti da un if classico e non sono misurati.
    //
    // Confrontiamo poi due realizzazioni di un circuito a tre qubit. Nel
    // circuito logico a e c possono interagire direttamente. Sulla catena
    // a-b-c spostiamo il dato di c nella posizione centrale, applichiamo
    // la CNOT e ripristiniamo la disposizione iniziale. Ogni SWAP è scritto
    // come tre CNOT. Questa particolare costruzione usa otto CNOT, contro
    // le due del circuito logico; il conteggio si può seguire nel sorgente.
    //
    // Come controlliamo l'equivalenza? Un solo ingresso non basta. Il test
    // prova tutte le basi e anche la loro sovrapposizione uniforme. Sulle
    // basi può sfuggire una fase diversa per ciascuna colonna; la prova
    // uniforme controlla che quelle fasi siano uguali. Per unitari finiti
    // questo dà equivalenza a meno di una sola fase globale, entro la
    // tolleranza del simulatore. La diagnostica non è un esperimento su
    // hardware. Se l'operazione viene poi controllata, anche una fase globale
    // della sottoroutine può diventare relativa: quel caso va distinto.
    //
    // Rileggi PreparaBase e il significato di CheckAllZero nei commenti
    // del test. I conteggi su |000> sono soltanto un controllo aggiuntivo.

    // Corrispondenza con il notebook Qiskit
    // Per il circuito a tre qubit, abc=q2q1q0 nel notebook e abc=qs[0],qs[1],qs[2] qui.
    // Quindi cx(2,0) diventa CNOT(qs[0],qs[2]) e cx(0,1) diventa CNOT(qs[2],qs[1]).
    // Nell'oracolo i tre ruoli sono x0,x1,y. Nell'esempio a due qubit il controllo q1 è
    // qs[0] e il bersaglio q0 è qs[1]. La corrispondenza riguarda i ruoli logici e
    // l'ordine delle parole, non gli indici assegnati dal simulatore nel dump.

    // X porta a |1>; H trasforma |1> in |->. Adjoint applicherà le inverse in ordine
    // contrario, quindi H e poi X.
    operation PreparaMeno(q : Qubit) : Unit is Adj + Ctl {
        X(q); H(q);
    }

    // Lasciamo il registro invariato. Questa operazione vuota è il riferimento
    // matematico I usato nei confronti.
    operation Identita(qs : Qubit[]) : Unit is Adj + Ctl {
    }

    // Z e I danno lo stesso risultato su |0>. Il test con la sovrapposizione uniforme
    // dovrà comunque distinguerle.
    operation PortaZ(qs : Qubit[]) : Unit is Adj + Ctl {
        Z(qs[0]);
    }

    // Qui usiamo direttamente l’inversa della preparazione, senza riscriverne le porte.
    // La composizione deve valere I su qualsiasi ingresso.
    operation PreparazioneEInversa(qs : Qubit[]) : Unit is Adj + Ctl {
        PreparaMeno(qs[0]);
        Adjoint PreparaMeno(qs[0]);
    }

    // Controlled X esprime la stessa CNOT del capitolo precedente. Il controllo in |+>
    // rimane parte del sistema quantistico durante l’operazione.
    operation PreparaBellControllata(qs : Qubit[]) : Unit is Adj + Ctl {
        H(qs[0]);
        Controlled X([qs[0]], qs[1]);
    }

    // Con l’ingresso 000 il primo controllo si propaga agli altri due bit: lo stato
    // finale è (|000>+|111>)/sqrt(2). Per verificare l’intero operatore serviranno anche
    // altri ingressi.
    operation CircuitoLogico(qs : Qubit[]) : Unit is Adj + Ctl {
        H(qs[0]);
        CNOT(qs[0], qs[2]);
        CNOT(qs[2], qs[1]);
    }

    // Sulle basi, le tre somme XOR scambiano i due bit. Per linearità la stessa
    // decomposizione vale sulle sovrapposizioni.
    operation ScambiaConCnot(a : Qubit, b : Qubit) : Unit is Adj + Ctl {
        CNOT(a,b); CNOT(b,a); CNOT(a,b);
    }

    // Dopo il primo scambio, il dato logico c si trova in qs[1]. La CNOT centrale
    // riproduce così il collegamento fra a e c. Il secondo scambio rimette ogni dato
    // nella posizione iniziale.
    // Corrispondenza con QK05. Il notebook affida l'instradamento a
    // transpile di Qiskit e confronta gli operatori considerando il layout
    // finale. Qui scriviamo la sequenza sulla catena e riportiamo ogni dato
    // nella posizione iniziale: il secondo SWAP serve a questo ripristino.
    // L'operatore logico è lo stesso; la procedura e i costi sono diversi.
    // QK05 riporta per la sua esecuzione 5 CNOT e 1 u, profondità 5;
    // questa costruzione contiene 8 CNOT e 1 H. I numeri del notebook
    // dipendono da versione e opzioni del compilatore. Non sono una misura
    // del costo di questa implementazione Q#.
    operation RealizzazioneCatena(qs : Qubit[]) : Unit is Adj + Ctl {
        H(qs[0]);
        // Portiamo il dato logico c nella posizione centrale, adiacente ad a.
        ScambiaConCnot(qs[1], qs[2]);
        CNOT(qs[0], qs[1]);
        // Ripristiniamo la corrispondenza iniziale fra dati e posizioni.
        ScambiaConCnot(qs[1], qs[2]);
        CNOT(qs[2], qs[1]);
    }

    // Applichiamo prima u, poi l’inversa di v. Se le due operazioni coincidono, il
    // prodotto non cambia l’ingresso. Riportiamo ogni ingresso noto a zero e chiediamo
    // al simulatore se tutti i qubit sono certamente zero. Dopo le basi proviamo lo
    // stato uniforme per rilevare differenze di fase fra colonne. Una fase globale
    // comune è ammessa.
    operation SonoEquivalenti(n : Int, u : (Qubit[] => Unit is Adj),
                             v : (Qubit[] => Unit is Adj)) : Bool {
        mutable ok = true;
        for valore in 0..(2^n - 1) {
            use qs = Qubit[n];
            PreparaBase(valore, qs);
            u(qs); Adjoint v(qs);
            Adjoint PreparaBase(valore, qs);
            set ok = CheckAllZero(qs) and ok;
            ResetAll(qs);
        }
        use qs = Qubit[n];
        for q in qs { H(q); }
        u(qs); Adjoint v(qs);
        for q in qs { H(q); }
        set ok = CheckAllZero(qs) and ok;
        ResetAll(qs);
        return ok;
    }

    // Prima annulliamo la preparazione di |-> con Adjoint, poi osserviamo un controllo
    // quantistico in sovrapposizione. Infine confrontiamo il circuito logico a tre qubit
    // con una costruzione sulla catena a-b-c. L’equivalenza viene controllata su basi e
    // sovrapposizione uniforme prima di confrontare i conteggi su |000>.
    operation Lezione() : Unit {
        Titolo("QS05 | Inversa di una preparazione");
        Message("Per annullare X poi H, quali porte applichi e in quale ordine?");
        use q = Qubit();
        PreparaMeno(q);
        Message("Diagnostica prima dell'inversa: stato meno, coefficienti opposti.");
        DumpMachine();
        Adjoint PreparaMeno(q);
        VerificaCondizione(CheckZero(q), "Adjoint applica H poi X e ripristina zero");
        Reset(q);
        MostraConteggi(Campiona(1, PreparazioneEInversa, 64), [1.0,0.0]);
        VerificaCondizione(SonoEquivalenti(1, PreparazioneEInversa, Identita),
            "Preparazione e inversa equivalgono all'identita su tutti gli ingressi");

        Titolo("QS05 | Controlled X su un controllo in sovrapposizione");
        Message("Ordine logico: controllo = qs[0], bersaglio = qs[1]. Parola cb.");
        Message("Previsione: (00 + 10)/sqrt(2) diventa (00 + 11)/sqrt(2).");
        MostraProbabilita([0.5,0.0,0.0,0.5]);
        MostraConteggi(Campiona(2, PreparaBellControllata, 128), [0.5,0.0,0.0,0.5]);
        Message("Il controllo non viene misurato: Controlled agisce coerentemente su entrambi i rami.");

        Titolo("QS05 | Una realizzazione esplicita sulla catena a-b-c");
        Message("Circuito logico: H(a), CX(a,c), CX(c,b). Gli estremi a e c non sono adiacenti.");
        Message("Catena: H(a), SWAP(b,c), CX(a,b), SWAP(b,c), CX(c,b).");
        Message("Ogni SWAP qui e scritto come tre CNOT. Conteggio strutturale: 1 H + 8 CNOT; logico: 1 H + 2 CNOT.");
        Message("Questa e una costruzione spiegata nel codice, non l'output di un ottimizzatore.");
        VerificaCondizione(SonoEquivalenti(3, CircuitoLogico, RealizzazioneCatena),
            "Le due realizzazioni hanno lo stesso operatore logico a meno di fase globale");
        MostraConteggi(Campiona(3, RealizzazioneCatena, 256), [0.5,0.0,0.0,0.0,0.0,0.0,0.0,0.5]);
        Message("La distribuzione su 000 e 111 e un controllo parziale; il test precedente considera anche altri ingressi e le fasi.");
        Message("Il layout finale torna uguale a quello iniziale grazie al secondo SWAP.");
    }

    // ─────────────────────────────────────────────────────────────────────
    // ESERCIZI — prova prima di leggere le soluzioni
    // ─────────────────────────────────────────────────────────────────────

    // Perché tutte le basi, prese da sole, possono non rilevare una differenza di fase?
    // A che cosa serve la prova con lo stato uniforme?

    // Consolidamento
    // Realizza f(x0x1)=1 XOR x0 con qs[0]=x0, qs[1]=x1, qs[2]=y. Scrivi la tabella
    // dell’oracolo per y=0 e y=1. Controlla che x1 sia conservato.
    operation EsercizioConsolidamento() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Consolidamento: spazio da completare; nessun esperimento eseguito.");
    }

    // Variante
    // Confronta I e Z prima su |0>, poi su |+>. Confronta stati e probabilità. Aggiungi
    // infine H: quale prova permette di distinguere le due operazioni?
    operation EsercizioVariante() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Variante: spazio da completare; nessun esperimento eseguito.");
    }


    // ─────────────────────────────────────────────────────────────────────
    // VERIFICHE — che cosa controlliamo
    // ─────────────────────────────────────────────────────────────────────

    // Si confrontano le due realizzazioni su tutte le basi e sulla sovrapposizione
    // uniforme. Il test deve anche distinguere I da Z: questo evita di confondere
    // probabilità uguali e operatori uguali. Se un controllo fallisce, l’esecuzione si
    // interrompe con una descrizione del punto da rivedere.
    operation Verifiche() : Unit {
        Titolo("QS05 | Verifiche deterministiche");
        VerificaCondizione(SonoEquivalenti(1, PreparazioneEInversa, Identita), "U aggiunto composto con U equivale a I");
        VerificaCondizione(SonoEquivalenti(3, CircuitoLogico, RealizzazioneCatena),
            "Instradamento sulla catena: equivalenza per ogni ingresso");
        VerificaCondizione(not SonoEquivalenti(1, Identita, PortaZ), "Il controllo rileva la differenza di fase fra I e Z");
        for valore in 0..3 {
            use qs = Qubit[2];
            PreparaBase(valore, qs);
            Controlled X([qs[0]], qs[1]);
            let controllo = Bit(valore,0,2);
            let bersaglio = Bit(valore,1,2);
            let atteso = 2*controllo + ((controllo + bersaglio) % 2);
            VerificaCondizione(Indice(MisuraERipristina(qs)) == atteso, "Tabella completa di Controlled X");
        }
        for valore in 0..7 {
            use qs = Qubit[3];
            PreparaBase(valore, qs);
            OracoloComplemento(qs); OracoloComplemento(qs);
            Adjoint PreparaBase(valore, qs);
            VerificaCondizione(CheckAllZero(qs), "Applicare due volte l'oracolo ripristina ogni base");
            ResetAll(qs);
        }
    }

    // ─────────────────────────────────────────────────────────────────────
    // UN CAMPIONE PER HISTOGRAM
    // ─────────────────────────────────────────────────────────────────────

    // Restituisce una singola parola misurata nell’ordine logico del file. Histogram
    // ripete questa operazione tramite Main e raccoglie le parole; qui non stampiamo il
    // dump dello stato.
    operation CampioneGrafico() : Result[] {
        use qs = Qubit[3];
        CircuitoLogico(qs);
        return MisuraERipristina(qs);
    }

    // ─────────────────────────────────────────────────────────────────────
    // SOLUZIONI — consolidamento e variante
    // ─────────────────────────────────────────────────────────────────────

    // Il termine costante richiede X sul bersaglio; x0 richiede una
    // CNOT da qs[0] a qs[2]. Il bit x1 non viene toccato. Applicare due
    // volte l'oracolo annulla lo XOR per qualunque valore iniziale di y.
    // I e Z coincidono su |0>, ma su |+> producono |+> e |->. Le probabilità
    // in base Z coincidono ancora; una H finale dà invece 0 e 1.

    // I qubit sono nell’ordine x0,x1,y. La X aggiunge il termine costante 1 al bersaglio
    // e la CNOT aggiunge x0: si ottiene y XOR (1 XOR x0), lasciando invariati entrambi
    // gli ingressi. La regola deve valere anche quando y parte da 1, non soltanto quando
    // contiene zero.
    operation OracoloComplemento(qs : Qubit[]) : Unit is Adj + Ctl {
        // x0=qs[0], x1=qs[1], y=qs[2]; y diventa y XOR 1 XOR x0.
        X(qs[2]);
        CNOT(qs[0], qs[2]);
    }

    // Con qs[0] inizialmente zero, la prima H prepara |+>. L’identità lo conserva e la H
    // finale converte la lettura nella base X in una misura computazionale, che darà 0
    // con certezza.
    operation LeggiIInBaseX(qs : Qubit[]) : Unit is Adj + Ctl {
        H(qs[0]);
        Identita(qs);
        H(qs[0]);
    }

    // Con qs[0] inizialmente zero, la sequenza prepara |+>, lo trasforma in |-> con Z e
    // lo porta in |1> con H. Il confronto con LeggiIInBaseX distingue così I e Z, anche
    // se entrambe lasciano |0> invariato.
    operation LeggiZInBaseX(qs : Qubit[]) : Unit is Adj + Ctl {
        H(qs[0]);
        PortaZ(qs);
        H(qs[0]);
    }

    // Il consolidamento prova l’oracolo su tutte le otto basi x0,x1,y e confronta
    // l’uscita con la regola reversibile. La variante mostra perché un solo ingresso non
    // determina un operatore: I e Z coincidono su |0>, ma agiscono diversamente su |+>.
    // I conteggi dopo la H finale e il controllo di equivalenza rendono esplicita questa
    // differenza.
    operation Soluzioni() : Unit {
        Titolo("QS05 | Consolidamento: f(x0 x1) = 1 XOR x0");
        Message("La tabella di f e 1,1,0,0. L'oracolo deve aggiornare anche un bersaglio inizialmente uno.");
        for valore in 0..7 {
            use qs = Qubit[3];
            PreparaBase(valore, qs);
            OracoloComplemento(qs);
            let osservato = Indice(MisuraERipristina(qs));
            let x0 = Bit(valore,0,3);
            let x1 = Bit(valore,1,3);
            let y = Bit(valore,2,3);
            let atteso = 4*x0 + 2*x1 + ((y + 1 + x0) % 2);
            Message($"{Parola(valore,3)} -> {Parola(osservato,3)}; y' = {y} XOR 1 XOR {x0}");
            VerificaCondizione(osservato == atteso, "Interfaccia reversibile corretta");
        }

        Titolo("QS05 | Variante: un solo ingresso non basta");
        use q = Qubit();
        Z(q);
        VerificaCondizione(CheckZero(q), "Z coincide con I sul solo ingresso zero");
        H(q); Z(q);
        Message("Z applicata a piu produce meno: le probabilita nella base Z restano 1/2,1/2.");
        DumpMachine();
        H(q);
        X(q);
        VerificaCondizione(CheckZero(q), "Dopo l'ultima H l'esito era uno, prima della X di verifica");
        Reset(q);
        Message("Lettura dopo H: I sullo stato piu da zero; Z sullo stato piu da uno.");
        MostraConteggi(Campiona(1, LeggiIInBaseX, 64), [1.0,0.0]);
        MostraConteggi(Campiona(1, LeggiZInBaseX, 64), [0.0,1.0]);
        VerificaCondizione(not SonoEquivalenti(1, Identita, PortaZ),
            "I e Z non sono equivalenti, neppure a meno di fase globale");
        Message("Le probabilita su una sola base di misura non ricostruiscono lo stato o l'operatore.");
    }
}
