// QS04 — Calcolo reversibile e ausiliari
// Controparte Q# del notebook QK04_notebook_didattico.ipynb.
// Un esercizio completo in un solo file: richiami, lezione, tentativo,
// soluzioni commentate e verifiche. Questo sorgente è autonomo.
//
// Apri QS04.qs in Visual Studio Code con l’estensione Microsoft Quantum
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

namespace QS04 {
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
    // PROBLEMA E LEZIONE — Calcolo reversibile e ausiliari
    // ─────────────────────────────────────────────────────────────────────

    // Un calcolo classico può cancellare informazione. Una porta unitaria
    // deve invece permettere di risalire all'ingresso. Per calcolare AND
    // conserviamo a e b e usiamo un terzo qubit t: t diventa t XOR (a*b).
    // Questa è la Toffoli, scritta qui come Controlled X con due controlli.
    // L'ordine logico è abt = qs[0], qs[1], qs[2].
    //
    // Partendo da |++0>, le quattro parole 000, 010, 100, 110 hanno ampiezza
    // 1/2. La Toffoli cambia soltanto 110 in 111. Z su t dà un segno meno
    // a questo termine. Una seconda Toffoli lo riporta in 110, conservando
    // il segno: l'ausiliario torna a zero, ma il calcolo ha lasciato una fase
    // sui dati. Senza l'ultima Toffoli avremmo P(t=1)=1/4; dopo vale zero.
    //
    // within/apply descrive questi tre passaggi: esegue il blocco within,
    // poi apply, infine l'inversa di within. Nel codice confrontiamo questa
    // scrittura con la sequenza esplicita. Il ripristino resta coerente:
    // non misuriamo il dato temporaneo fra il calcolo e la sua inversa.
    //
    // Reset serve al rilascio dei qubit a fine esperimento. Usarlo al posto
    // dell'uncompute può distruggere le correlazioni che volevamo conservare.
    // Il richiamo MisuraERipristina chiarisce questa differenza.
    //
    // Su t=0 la sequenza CCX,Z,CCX equivale a una CZ sui dati. Su tutto lo
    // spazio a tre qubit realizza anche Z su t: il sottospazio su cui stiamo
    // facendo il confronto deve sempre essere dichiarato.

    // Corrispondenza con il notebook Qiskit
    // La parola logica è abt. Nel notebook a=q2, b=q1, t=q0; qui a=qs[0], b=qs[1],
    // t=qs[2]. La ccx(2,1,0) di Qiskit diventa Controlled X([qs[0],qs[1]],qs[2]).
    // Nell'oracolo XOR gli stessi fili prendono i nomi x0,x1,y. Le parole lette nelle
    // tabelle conservano l'ordine logico del notebook.

    // Controlled X riceve una lista di controlli e un bersaglio. La X su t viene
    // applicata soltanto nel ramo a=b=1. Con t=0 memorizza AND; con t=1 ne inverte il
    // valore.
    operation CalcolaAnd(qs : Qubit[]) : Unit is Adj + Ctl {
        Controlled X([qs[0], qs[1]], qs[2]);
    }

    // Le due H assegnano ampiezza 1/2 ai quattro ingressi dei controlli. La Toffoli
    // calcola poi AND senza misurarli.
    operation PreparaAnd(qs : Qubit[]) : Unit is Adj + Ctl {
        H(qs[0]);
        H(qs[1]);
        CalcolaAnd(qs);
    }

    // Segui in particolare il ramo 110: diventa 111, prende un segno meno e torna in
    // 110. Gli altri tre rami con t inizialmente zero restano positivi.
    operation FaseManuale(qs : Qubit[]) : Unit is Adj + Ctl {
        CalcolaAnd(qs);
        Z(qs[2]);
        Adjoint CalcolaAnd(qs);
    }

    // Q# esegue CalcolaAnd, poi Z, poi Adjoint CalcolaAnd. L’ultima operazione è
    // generata dal costrutto within/apply: non va scritta una seconda volta.
    operation FaseConRipristino(qs : Qubit[]) : Unit is Adj + Ctl {
        within {
            CalcolaAnd(qs);
        } apply {
            Z(qs[2]);
        }
    }

    // La preparazione di |++0> consente di vedere il segno relativo introdotto nel solo
    // ramo 110. Su una singola base il segno sarebbe globale e i conteggi non lo
    // rivelerebbero.
    operation PreparaFase(qs : Qubit[]) : Unit is Adj + Ctl {
        H(qs[0]);
        H(qs[1]);
        FaseConRipristino(qs);
    }

    // Ogni CNOT somma un bit al bersaglio modulo due. Dopo entrambe, y è diventato y XOR
    // a XOR b. Gli ingressi a,b sono conservati.
    operation OracoloXor(qs : Qubit[]) : Unit is Adj + Ctl {
        // Il bersaglio viene aggiornato con XOR, anche quando parte da uno.
        CNOT(qs[0], qs[2]);
        CNOT(qs[1], qs[2]);
    }

    // Partiamo da AND reversibile su |++0>, poi seguiamo il segno introdotto da Z prima
    // e dopo il ripristino dell’ausiliario. Il controllo con CZ conferma che la fase
    // resta sui dati. Nell’ultima parte proviamo l’oracolo XOR su tutte le basi,
    // includendo il bersaglio inizialmente in 1.
    operation Lezione() : Unit {
        Titolo("QS04 | AND reversibile: t diventa t XOR ab");
        Message("Ordine logico: a = qs[0], b = qs[1], t = qs[2]; parola abt.");
        Message("Quali componenti di |++0> cambia la Toffoli?");
        let ampAnd = [(0.5,0.0),(0.0,0.0),(0.5,0.0),(0.0,0.0),
                      (0.5,0.0),(0.0,0.0),(0.0,0.0),(0.5,0.0)];
        Message("Ampiezze teoriche: 000, 010, 100, 111 hanno coefficiente 1/2.");
        MostraAmpiezze(ampAnd);
        let teoriaAnd = [0.25,0.0,0.25,0.0,0.25,0.0,0.0,0.25];
        MostraConteggi(Campiona(3, PreparaAnd, 256), teoriaAnd);
        Message("T=1 soltanto nel contributo ab=11, quindi P(t=1)=1/4.");

        Titolo("QS04 | Calcolo, fase e ripristino coerente");
        use qs = Qubit[3];
        H(qs[0]); H(qs[1]);
        CalcolaAnd(qs); Z(qs[2]);
        Message("Diagnostica del simulatore dopo calcolo e fase: osservare il segno di 111.");
        DumpMachine();
        Adjoint CalcolaAnd(qs);
        Message("Dopo l'inversa del calcolo: il segno meno passa alla componente 110.");
        DumpMachine();
        VerificaCondizione(CheckZero(qs[2]), "L'ausiliario e certamente zero dopo il ripristino");
        MostraAmpiezze([(0.5,0.0),(0.0,0.0),(0.5,0.0),(0.0,0.0),
                       (0.5,0.0),(0.0,0.0),(-0.5,0.0),(0.0,0.0)]);
        // Annulliamo anche la fase sui dati per rilasciare coerentemente tutti i qubit.
        Controlled Z([qs[0]], qs[1]);
        H(qs[0]); H(qs[1]);
        VerificaCondizione(CheckAllZero(qs), "La fase residua coincide con CZ sui dati");
        ResetAll(qs);

        Titolo("QS04 | Oracolo XOR: la tabella completa include y=1");
        for valore in 0..7 {
            use registro = Qubit[3];
            PreparaBase(valore, registro);
            OracoloXor(registro);
            let osservato = Indice(MisuraERipristina(registro));
            let a = Bit(valore, 0, 3);
            let b = Bit(valore, 1, 3);
            let y = Bit(valore, 2, 3);
            let atteso = 4*a + 2*b + ((y + a + b) % 2);
            Message($"{Parola(valore,3)} -> {Parola(osservato,3)}; atteso {Parola(atteso,3)}");
            VerificaCondizione(osservato == atteso, "Ingressi conservati e bersaglio aggiornato con XOR");
        }
        Message("Prova gli esercizi qui sotto; le soluzioni sono nella parte finale di questo file.");
    }

    // ─────────────────────────────────────────────────────────────────────
    // ESERCIZI — prova prima di leggere le soluzioni
    // ─────────────────────────────────────────────────────────────────────

    // Dove finisce il segno introdotto da Z quando l’ausiliario torna a zero? Perché un
    // reset non sostituisce l’inversa del calcolo?

    // Consolidamento
    // Applica Ry(pi/3) e la sua inversa. Scrivi le matrici e il loro prodotto; verifica
    // il ritorno a zero. Fai poi lo stesso per X seguita da H, facendo attenzione
    // all’ordine dell’inversa.
    operation EsercizioConsolidamento() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Consolidamento: spazio da completare; nessun esperimento eseguito.");
    }

    // Variante
    // Confronta CCX,Z e CCX,Z,CCX su |++0>. Segui la posizione del segno meno e calcola
    // P(t=1). Che cosa resta sui dati quando t torna a zero?
    operation EsercizioVariante() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Variante: spazio da completare; nessun esperimento eseguito.");
    }


    // ─────────────────────────────────────────────────────────────────────
    // VERIFICHE — che cosa controlliamo
    // ─────────────────────────────────────────────────────────────────────

    // Si confrontano il ripristino manuale e within/apply. Si controlla anche la fase
    // residua: verificare soltanto che l’ausiliario sia zero perderebbe una parte
    // dell’effetto. Se un controllo fallisce, l’esecuzione si interrompe con una
    // descrizione del punto da rivedere.
    operation Verifiche() : Unit {
        Titolo("QS04 | Verifiche deterministiche");
        for valore in 0..7 {
            use qs = Qubit[3];
            PreparaBase(valore, qs);
            CalcolaAnd(qs);
            let a = Bit(valore, 0, 3);
            let b = Bit(valore, 1, 3);
            let t = Bit(valore, 2, 3);
            let atteso = 4*a + 2*b + ((t + a*b) % 2);
            let ottenuto = Indice(MisuraERipristina(qs));
            VerificaCondizione(ottenuto == atteso, $"Toffoli sull'ingresso {Parola(valore,3)}");
            PreparaBase(valore, qs);
            OracoloXor(qs); OracoloXor(qs);
            Adjoint PreparaBase(valore, qs);
            VerificaCondizione(CheckAllZero(qs), "Due applicazioni dell'oracolo XOR danno l'identita");
            ResetAll(qs);
        }
        // Il test include tutti i rami in sovrapposizione, così rileva errori di fase.
        use qs = Qubit[3];
        for q in qs { H(q); }
        FaseManuale(qs);
        Adjoint FaseConRipristino(qs);
        for q in qs { H(q); }
        VerificaCondizione(CheckAllZero(qs), "Forma manuale e within/apply coincidono sulla sovrapposizione");
        H(qs[0]); H(qs[1]);
        FaseConRipristino(qs);
        VerificaCondizione(CheckZero(qs[2]), "L'ausiliario preparato in zero viene ripristinato");
        Controlled Z([qs[0]], qs[1]);
        H(qs[0]); H(qs[1]);
        VerificaCondizione(CheckAllZero(qs), "La fase relativa sui dati coincide con la previsione");
        ResetAll(qs);
    }

    // ─────────────────────────────────────────────────────────────────────
    // UN CAMPIONE PER HISTOGRAM
    // ─────────────────────────────────────────────────────────────────────

    // Restituisce una singola parola misurata nell’ordine logico del file. Histogram
    // ripete questa operazione tramite Main e raccoglie le parole; qui non stampiamo il
    // dump dello stato.
    operation CampioneGrafico() : Result[] {
        use qs = Qubit[3];
        PreparaAnd(qs);
        return MisuraERipristina(qs);
    }

    // ─────────────────────────────────────────────────────────────────────
    // SOLUZIONI — consolidamento e variante
    // ─────────────────────────────────────────────────────────────────────

    // Ry(-theta) è l'inversa di Ry(theta). Con c=cos(theta/2) e
    // s=sin(theta/2), il prodotto delle matrici ha diagonale c^2+s^2=1 e
    // termini fuori diagonale cs-sc=0. Per X,H l'inversa è H,X.
    // Nella variante il ramo negativo è 111 prima dell'ultima Toffoli e
    // 110 dopo. L'ausiliario torna a zero; la fase condizionata sui dati
    // rimane. Una CZ la annulla e permette un ulteriore controllo.

    // Ry(pi/3) porta |0> in (sqrt(3)/2)|0>+(1/2)|1>. L’operazione riceve un singolo
    // qubit; Adjoint Rotazione applica Ry(-pi/3), che annulla la rotazione su ogni
    // ingresso.
    operation Rotazione(q : Qubit) : Unit is Adj + Ctl {
        Ry(PI()/3.0, q);
    }

    // La sequenza X,H prepara |-> se il qubit parte da |0>. Serve a controllare anche
    // l’ordine dell’inversa: Adjoint applicherà H,X, cominciando dall’ultima porta della
    // preparazione.
    operation PreparazioneXH(q : Qubit) : Unit is Adj + Ctl {
        X(q); H(q);
    }

    // Il registro di tre qubit parte da |000>, nell’ordine a,b,t. Dopo le due H, Toffoli
    // e Z producono (|000>+|010>+|100>-|111>)/2. Qui l’ausiliario è ancora correlato ai
    // dati e P(t=1)=1/4: manca la seconda Toffoli che lo riporterebbe coerentemente a
    // zero.
    operation PreparaSenzaRipristino(qs : Qubit[]) : Unit is Adj + Ctl {
        H(qs[0]); H(qs[1]);
        CalcolaAnd(qs); Z(qs[2]);
    }

    // Il consolidamento verifica una rotazione e la sua inversa sia nel prodotto delle
    // matrici sia sul simulatore. La variante confronta la sequenza con e senza l’ultima
    // Toffoli, poi controlla che l’ausiliario sia tornato a zero e che sui dati sia
    // rimasta la fase di CZ. CheckZero legge lo stato del simulatore; Reset arriva
    // soltanto al termine dell’esperimento.
    operation Soluzioni() : Unit {
        Titolo("QS04 | Consolidamento: una rotazione e la sua inversa");
        let c = Cos(PI()/6.0);
        let s = Sin(PI()/6.0);
        Message($"c=cos(pi/6)={c}; s=sin(pi/6)={s}");
        Message($"Prodotto delle matrici: diagonale c^2+s^2={c*c+s*s}; fuori diagonale cs-sc={c*s-s*c}");
        VerificaCondizione(Vicini(c*c+s*s, 1.0) and Vicini(c*s-s*c,0.0), "Il prodotto delle matrici e l'identita");
        use q = Qubit();
        Rotazione(q);
        Message("Dopo Ry(pi/3): ampiezze teoriche (sqrt(3)/2, 1/2).");
        DumpMachine();
        Adjoint Rotazione(q);
        VerificaCondizione(CheckZero(q), "Adjoint Rotazione riporta il qubit a zero");
        PreparazioneXH(q);
        Adjoint PreparazioneXH(q);
        VerificaCondizione(CheckZero(q), "Per X poi H, l'inversa applica H poi X");
        Reset(q);

        Titolo("QS04 | Variante: omettere l'ultima Toffoli");
        Message("Senza ripristino: -111; con ripristino: -110. Le probabilita sono previste analiticamente.");
        Message("Senza ripristino, P(t=1)=1/4:");
        MostraConteggi(Campiona(3, PreparaSenzaRipristino, 256),
                       [0.25,0.0,0.25,0.0,0.25,0.0,0.0,0.25]);
        Message("Con ripristino, P(t=1)=0:");
        MostraConteggi(Campiona(3, PreparaFase, 256),
                       [0.25,0.0,0.25,0.0,0.25,0.0,0.25,0.0]);
        use dati = Qubit[3];
        PreparaSenzaRipristino(dati);
        VerificaCondizione(not CheckZero(dati[2]), "Prima del ripristino l'ausiliario non e certamente zero");
        CalcolaAnd(dati);
        VerificaCondizione(CheckZero(dati[2]), "Dopo il ripristino l'ausiliario e certamente zero");
        // Una CZ rimuove il segno residuo, confermando la sua presenza coerente.
        Controlled Z([dati[0]], dati[1]);
        H(dati[0]); H(dati[1]);
        VerificaCondizione(CheckAllZero(dati), "La fase -1 sui dati e presente anche dopo l'uncompute");
        ResetAll(dati);
        Message("ResetAll e usato solo alla fine: non sostituisce il ripristino coerente nell'algoritmo.");
    }
}
