// QS07 — Deutsch–Jozsa e la promessa
// Controparte Q# del notebook QK07_notebook_didattico.ipynb.
// Un esercizio completo in un solo file: richiami, lezione, tentativo,
// soluzioni commentate e verifiche. Questo sorgente è autonomo.
//
// Apri QS07.qs in Visual Studio Code con l’estensione Microsoft Quantum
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

namespace QS07 {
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
    // PROBLEMA E LEZIONE — Deutsch–Jozsa e la promessa
    // ─────────────────────────────────────────────────────────────────────

    // Deutsch–Jozsa estende il ragionamento a n bit, con una condizione:
    // la funzione deve essere costante oppure bilanciata. Bilanciata significa
    // che metà degli ingressi dà zero e metà dà uno. La regola di decisione
    // è garantita soltanto per funzioni che rispettano questa promessa.
    //
    // Dopo H sugli ingressi, oracolo e H finali, l'ampiezza di una parola y è
    //     A(y) = (1/2^n) * somma_x (-1)^(f(x) + x·y).
    // Il prodotto x·y e la somma nell'esponente si calcolano modulo 2.
    // Per y=0 restano soltanto i segni della funzione. Se f è bilanciata,
    // metà sono +1 e metà -1: A(0)=0. Se f è costante, P(0)=1.
    //
    // Questo non impone una sola uscita per ogni funzione bilanciata. XOR
    // a due bit dà 11; x0 XOR (x1*x2), nell'ordine logico x0,x1,x2, dà
    // 100, 101, 110 e 111 con probabilità 1/4 ciascuna. In entrambi i casi
    // la parola nulla è assente. Una parola non nulla non ricostruisce f.
    //
    // AmpiezzeDJ calcola ogni somma esplicitamente. ProbabilitaFasi offre
    // un secondo calcolo delle probabilità, da confrontare con il circuito.
    // Enumerare la tabella è utile qui per fare i conti; non è il procedimento
    // con cui l'algoritmo interroga una funzione sconosciuta.
    //
    // Nella variante useremo AND, che non è bilanciata: la probabilità di
    // 00 vale 1/4 e la decisione non è più certa.

    // Corrispondenza con il notebook Qiskit
    // Con n ingressi, il notebook Qiskit legge la parola q_n ... q_1;
    // q0 è il bersaglio. Qui a[j] corrisponde a q_(n-j), mentre b corrisponde
    // a q0. In PreparaDJ questi registri sono qs[0..n-1] e qs[n]. Le parole
    // stampate seguono sempre x0,x1,... da sinistra a destra.

    // L’esempio non lineare richiede tre ingressi. Gli altri esempi di questo capitolo
    // ne usano due.
    function NumeroIngressi(modo : Int) : Int {
        if modo == 2 { return 3; }
        return 2;
    }

    // Le righe sono ordinate secondo la parola logica da sinistra a destra. AND compare
    // appositamente come controesempio alla promessa.
    function TabellaDJ(modo : Int) : Int[] {
        if modo == 0 { return [1, 1, 1, 1]; }
        if modo == 1 { return [0, 1, 1, 0]; }
        if modo == 2 { return [0, 0, 0, 1, 1, 1, 1, 0]; }
        if modo == 3 { return [1, 0, 0, 1]; }
        return [0, 0, 0, 1];
    }

    // Il nome del caso viene stampato prima dei dati, così si può seguire il confronto
    // fra funzioni diverse.
    function NomeDJ(modo : Int) : String {
        return ["costante uno", "XOR a due bit", "x0 XOR (x1*x2)",
                "complemento di XOR", "AND: fuori dalla promessa"][modo];
    }

    // I termini lineari richiedono CNOT; il prodotto x1*x2 richiede una X con due
    // controlli. Tutti i termini vengono sommati al bersaglio con XOR.
    operation OracoloDJ(modo : Int, a : Qubit[], b : Qubit) : Unit is Adj + Ctl {
        if modo == 0 or modo == 3 { X(b); }
        if modo == 1 or modo == 3 {
            CNOT(a[0], b);
            CNOT(a[1], b);
        }
        if modo == 2 {
            CNOT(a[0], b);
            Controlled X([a[1], a[2]], b);
        }
        if modo == 4 { Controlled X([a[0], a[1]], b); }
    }

    // I primi n qubit sono gli ingressi; l’ultimo è il bersaglio in |->. Le H finali
    // agiscono soltanto sugli ingressi.
    operation PreparaDJ(modo : Int, qs : Qubit[]) : Unit is Adj + Ctl {
        let n = NumeroIngressi(modo);
        let a = qs[0..n-1];
        let b = qs[n];
        for q in a { H(q); }
        X(b);
        H(b);
        OracoloDJ(modo, a, b);
        for q in a { H(q); }
    }

    // Per ogni uscita y sommiamo un contributo +1 o -1 da ciascun ingresso x. La
    // normalizzazione 1/2^n comprende le H iniziali e finali. Solo dopo la somma
    // prenderemo il modulo quadro.
    function AmpiezzeDJ(modo : Int) : (Double, Double)[] {
        let n = NumeroIngressi(modo);
        let tabella = TabellaDJ(modo);
        let dimensione = Length(tabella);
        mutable risultato = [];
        for y in 0..dimensione-1 {
            mutable somma = 0.0;
            for x in 0..dimensione-1 {
                let parita = (tabella[x] + ProdottoBinario(x, y, n)) % 2;
                set somma += 1.0 - 2.0 * IntAsDouble(parita);
            }
            set risultato += [(somma / IntAsDouble(dimensione), 0.0)];
        }
        return risultato;
    }

    // Conserviamo le parole misurate sul registro d’ingresso. Il bersaglio non entra
    // nell’indice del conteggio.
    operation CampionaDJ(modo : Int, shots : Int) : Int[] {
        let n = NumeroIngressi(modo);
        mutable campioni = [];
        for _ in 1..shots {
            use qs = Qubit[n+1];
            PreparaDJ(modo, qs);
            let parola = Indice(MisuraERipristina(qs[0..n-1]));
            set campioni += [parola];
            Reset(qs[n]);
        }
        return ContaCampioni(campioni, n);
    }

    // Stampiamo tabella, ampiezze, probabilità e conteggi. La tabella è disponibile
    // perché stiamo costruendo un esempio noto; il circuito usa l’oracolo, non una
    // lettura classica della tabella.
    operation MostraCasoDJ(modo : Int) : Unit {
        Titolo(NomeDJ(modo));
        let n = NumeroIngressi(modo);
        let tabella = TabellaDJ(modo);
        // La classe è ricavata dai valori della tabella, prima di interpretare
        // la misura. Per AND leggeremo tre zeri e un uno, quindi fuori promessa.
        let (classe, zeri, uni) = ClassificaTabellaDJ(tabella);
        Message($"Tabella: {zeri} zeri, {uni} uni; funzione {classe}.");
        for x in 0..Length(tabella)-1 {
            Message($"x={Parola(x,n)} → f(x)={tabella[x]}");
        }
        Message("Ampiezze teoriche: una somma di segni per ogni parola finale y.");
        MostraAmpiezze(AmpiezzeDJ(modo));
        MostraProbabilita(ProbabilitaFasi(tabella));
        use qs = Qubit[n+1];
        PreparaDJ(modo, qs);
        Message("Diagnostica del registro congiunto prima della misura; ultimo qubit = ausiliario.");
        DumpMachine();
        ResetAll(qs);
        MostraConteggi(CampionaDJ(modo, 256), ProbabilitaFasi(tabella));
    }

    // Confrontiamo una costante, XOR a due bit e una funzione bilanciata non lineare a
    // tre bit. Le ampiezze calcolate dalla tabella spiegano il supporto dei conteggi:
    // sotto la promessa, conta la presenza o l’assenza della parola nulla. Le funzioni
    // bilanciate possono distribuire il risultato su più parole non nulle.
    operation Lezione() : Unit {
        for modo in 0..2 { MostraCasoDJ(modo); }
        Message("Sotto la promessa, la parola nulla distingue le due classi. Le altre parole possono essere più di una.");
    }

    // ─────────────────────────────────────────────────────────────────────
    // ESERCIZI — prova prima di leggere le soluzioni
    // ─────────────────────────────────────────────────────────────────────

    // Che cosa garantisce l’assenza della parola nulla? Perché il risultato del caso AND
    // non contraddice il teorema?

    // Consolidamento
    // Usa f(x)=1 XOR x0 XOR x1. Scrivi i segni e calcola tutte e quattro le ampiezze.
    // Confronta stato e probabilità con XOR.
    operation EsercizioConsolidamento() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Consolidamento: spazio da completare; nessun esperimento eseguito.");
    }

    // Variante
    // Usa AND, f(x0x1)=x0*x1. Conta zeri e uni. Calcola ampiezza e probabilità di 00. È
    // ancora possibile decidere con certezza usando la regola di Deutsch–Jozsa?
    operation EsercizioVariante() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Variante: spazio da completare; nessun esperimento eseguito.");
    }


    // ─────────────────────────────────────────────────────────────────────
    // VERIFICHE — che cosa controlliamo
    // ─────────────────────────────────────────────────────────────────────

    // Questa preparazione indipendente serve alle verifiche delle ampiezze. Il confronto
    // dello stato è più informativo del solo confronto dei conteggi.
    operation PreparaRiferimentoDJ(modo : Int, qs : Qubit[]) : Unit is Adj + Ctl {
        let n = NumeroIngressi(modo);
        X(qs[n]);
        H(qs[n]);
        if modo == 1 or modo == 3 {
            X(qs[0]);
            X(qs[1]);
        }
        if modo == 2 {
            X(qs[0]);
            H(qs[1]);
            H(qs[2]);
            Controlled Z([qs[1]], qs[2]);
        }
        if modo == 4 {
            H(qs[0]);
            H(qs[1]);
            Controlled Z([qs[0]], qs[1]);
        }
    }

    // Si controllano bilanciamento, distribuzioni e stati di riferimento. AND viene
    // riconosciuta come caso fuori promessa; non viene classificata come bilanciata solo
    // perché non è costante. Se un controllo fallisce, l’esecuzione si interrompe con
    // una descrizione del punto da rivedere.
    operation Verifiche() : Unit {
        for modo in 0..4 {
            let n = NumeroIngressi(modo);
            let f = TabellaDJ(modo);
            // Verifichiamo anche l'ipotesi del teorema. Il numero di uni atteso
            // è 4,2,4,2,1 per costante, XOR, caso a tre bit, complemento, AND.
            let (classe, zeri, uni) = ClassificaTabellaDJ(f);
            let uniAttesi = [4, 2, 4, 2, 1][modo];
            let classeAttesa = modo == 0 ? "costante" |
                (modo == 4 ? "fuori promessa" | "bilanciata");
            VerificaCondizione(uni == uniAttesi and zeri + uni == Length(f)
                and classe == classeAttesa,
                $"{NomeDJ(modo)}: {zeri} zeri, {uni} uni; classe {classe}.");
            // Verifichiamo l'oracolo su tutti gli ingressi e su entrambi i bersagli.
            for x in 0..Length(f)-1 {
                for y in 0..1 {
                    use qs = Qubit[n+1];
                    PreparaBase(2*x+y, qs);
                    OracoloDJ(modo, qs[0..n-1], qs[n]);
                    let misurato = Indice(MisuraERipristina(qs));
                    VerificaCondizione(misurato == 2*x + ((y+f[x])%2),
                        $"Oracolo {NomeDJ(modo)}, ingresso {Parola(2*x+y,n+1)}.");
                }
            }
            use qs = Qubit[n+1];
            PreparaDJ(modo, qs);
            Adjoint PreparaRiferimentoDJ(modo, qs);
            VerificaCondizione(CheckAllZero(qs),
                $"{NomeDJ(modo)}: stato completo conforme al riferimento, a meno di fase globale.");
            ResetAll(qs);
        }
        VerificaCondizione(Vicini(ProbabilitaFasi(TabellaDJ(0))[0], 1.0), "Costante: P(00)=1.");
        VerificaCondizione(Vicini(ProbabilitaFasi(TabellaDJ(1))[0], 0.0), "XOR: P(00)=0.");
        VerificaCondizione(Vicini(ProbabilitaFasi(TabellaDJ(2))[0], 0.0), "Bilanciata non lineare: P(000)=0.");
        VerificaCondizione(Vicini(ProbabilitaFasi(TabellaDJ(4))[0], 0.25), "Fuori promessa: AND ha P(00)=1/4.");
    }

    // ─────────────────────────────────────────────────────────────────────
    // UN CAMPIONE PER HISTOGRAM
    // ─────────────────────────────────────────────────────────────────────

    // Restituisce una singola parola misurata nell’ordine logico del file. Histogram
    // ripete questa operazione tramite Main e raccoglie le parole; qui non stampiamo il
    // dump dello stato.
    operation CampioneGrafico() : Result[] {
        // Un solo shot per f(x)=x0 XOR (x1*x2); si restituisce soltanto il registro A.
        use qs = Qubit[4];
        PreparaDJ(2, qs);
        let risultato = MisuraERipristina(qs[0..2]);
        Reset(qs[3]);
        return risultato;
    }

    // ─────────────────────────────────────────────────────────────────────
    // SOLUZIONI — consolidamento e variante
    // ─────────────────────────────────────────────────────────────────────

    // Complementare XOR cambia tutti i segni. Lo stato finale
    // diventa -|11>, con la stessa distribuzione di |11>.
    // Per AND i segni sono +,+,+,-. L'ampiezza di 00 è (1+1+1-1)/4=1/2
    // e la probabilità è 1/4. Anche le altre tre parole hanno probabilità
    // 1/4. AND non rispetta la promessa: un singolo esito non offre la
    // decisione certa che avevamo nei casi ammessi.

    // Complementare XOR cambia tutti i segni della funzione: l’esito resta 11 perché
    // cambia soltanto una fase globale. Per AND, invece, la promessa di Deutsch–Jozsa
    // non vale; calcoliamo A(00)=(3-1)/4 e quindi P(00)=1/4. Il controllo sulle quattro
    // probabilità mostra come la regola garantita dalla promessa smetta di decidere la
    // classe con certezza.
    operation Soluzioni() : Unit {
        Titolo("Consolidamento: complemento di XOR");
        Message("Tutti i segni cambiano. Lo stato finale è -|11>, mentre P(11) resta 1.");
        MostraCasoDJ(3);
        Titolo("Variante: AND non soddisfa la promessa");
        Message("AND ha tre zeri e un uno: alpha(00)=(3-1)/4=1/2 e P(00)=1/4.");
        MostraCasoDJ(4);
        let p = ProbabilitaFasi(TabellaDJ(4));
        for probabilita in p {
            VerificaCondizione(Vicini(probabilita, 0.25), "AND: ogni parola ha probabilità 1/4.");
        }
        Message("Un esito non nullo esclude una costante, ma senza la promessa non dimostra che f sia bilanciata.");
    }
    // Contiamo zeri e uni nella tabella nota dell'esempio. Tutti i valori uguali
    // indicano una costante; metà zero e metà uno indicano una bilanciata.
    // Le altre tabelle non rispettano la promessa di Deutsch–Jozsa.
    // Restituiamo la classe e i due conteggi per mostrarne la giustificazione.
    // Questo è un controllo classico didattico: il circuito quantistico usa
    // l'oracolo, senza leggere preventivamente l'intera tabella.
    function ClassificaTabellaDJ(tabella : Int[]) : (String, Int, Int) {
        if Length(tabella) == 0 { fail "La tabella non può essere vuota."; }
        mutable uni = 0;
        for valore in tabella {
            if valore != 0 and valore != 1 { fail "La funzione deve essere booleana."; }
            set uni += valore;
        }
        let zeri = Length(tabella) - uni;
        if uni == 0 or zeri == 0 { return ("costante", zeri, uni); }
        if zeri == uni { return ("bilanciata", zeri, uni); }
        return ("fuori promessa", zeri, uni);
    }

}
