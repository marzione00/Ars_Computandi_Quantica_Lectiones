// QS02 — Ampiezze, fase e interferenza
// Controparte Q# del notebook QK02_notebook_didattico.ipynb.
// Un esercizio completo in un solo file: richiami, lezione, tentativo,
// soluzioni commentate e verifiche. Questo sorgente è autonomo.
//
// Apri QS02.qs in Visual Studio Code con l’estensione Microsoft Quantum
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

namespace QS02 {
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
    // PROBLEMA E LEZIONE — Ampiezze, fase e interferenza
    // ─────────────────────────────────────────────────────────────────────

    // Con una sola misura nella base computazionale non vediamo tutte le
    // differenze fra due stati. |+> e |->, per esempio, danno entrambi 0 e 1
    // con probabilità 1/2. Una porta successiva può rendere visibile il segno.
    //
    // Segui prima H,H: H|+> = |0>. Poi inserisci Z fra le due H. Z trasforma
    // |+> in |-> e la H finale porta a |1>. È l'interferenza fra ampiezze
    // a cambiare il risultato. Le due H sono porte, non due misurazioni.
    //
    // Possiamo sostituire Z con R1(phi), la matrice diagonale (1, exp(i*phi)).
    // Dopo H,R1(phi),H le ampiezze sono
    //     a0 = (1 + exp(i*phi))/2,
    //     a1 = (1 - exp(i*phi))/2.
    // Scrivendo exp(i*phi) = cos(phi) + i*sin(phi), otteniamo
    //     P(0) = (1 + cos(phi))/2,
    //     P(1) = (1 - cos(phi))/2 = sin(phi/2)^2.
    // La sola R1 cambia la fase; l'ultima H combina di nuovo le componenti.
    //
    // La seconda famiglia di esempi usa Ry(theta). Partendo da zero le ampiezze
    // sono cos(theta/2) e sin(theta/2): controlla il semiangolo quando fai i
    // conti. Lo stato (2, i)/sqrt(5) serve a riprendere il modulo quadro di
    // un numero complesso. Le sue probabilità sono 4/5 e 1/5.
    //
    // Nel richiamo, MostraConteggi distingue frequenza e probabilità teorica.
    // Con più shot ci aspettiamo fluttuazioni più piccole, non un'uguaglianza
    // esatta in ogni campione.

    // Corrispondenza con il notebook Qiskit
    // Un solo qubit: q0 in Qiskit corrisponde a qs[0] in Q#. La porta p(phi) del
    // notebook è R1(phi, qs[0]): entrambe lasciano |0> invariato e moltiplicano |1> per
    // exp(i*phi). La porta ry(theta) corrisponde a Ry(theta, qs[0]).

    // H prepara |+>. Un solo shot restituisce 0 oppure 1; non restituisce la coppia
    // delle ampiezze.
    operation SingolaH(qs : Qubit[]) : Unit is Adj + Ctl {
        H(qs[0]);
    }
    // Le due H combinano di nuovo le stesse componenti: l’ampiezza di |1> si annulla. Il
    // ritorno a zero è deterministico.
    operation DoppiaH(qs : Qubit[]) : Unit is Adj + Ctl {
        H(qs[0]);
        H(qs[0]);
    }
    // Z cambia il segno della componente |1>. La seconda H combina componenti di segno
    // opposto e lascia soltanto |1>. Togliendo Z si torna al caso precedente.
    operation HZH(qs : Qubit[]) : Unit is Adj + Ctl {
        H(qs[0]);
        Z(qs[0]);
        H(qs[0]);
    }

    // phi è un dato classico che regola la porta di fase. R1 moltiplica l’ampiezza di
    // |1> per exp(i*phi). Con phi=pi ritroviamo H,Z,H; con phi=0 ritroviamo H,H.
    operation Interferometro(phi : Double, qs : Qubit[]) : Unit is Adj + Ctl {
        H(qs[0]);
        // R1 lascia zero invariato e moltiplica l'ampiezza di uno per exp(i phi).
        R1(phi, qs[0]);
        H(qs[0]);
    }

    // Ry(theta) prepara cos(theta/2)|0> + sin(theta/2)|1>. Per la probabilità di 1 va
    // elevato al quadrato il seno del semiangolo.
    operation Rotazione(theta : Double, qs : Qubit[]) : Unit is Adj + Ctl {
        Ry(theta, qs[0]);
    }

    // Scegliamo theta affinché tan(theta/2)=1/2: i moduli sono nel rapporto 2:1.
    // R1(pi/2) moltiplica poi la seconda componente per i. Si ottiene
    // (2|0>+i|1>)/sqrt(5).
    operation AmpiezzaImmaginaria(qs : Qubit[]) : Unit is Adj + Ctl {
        Ry(2.0 * ArcTan(0.5), qs[0]);
        R1(PI() / 2.0, qs[0]);
    }

    // Ogni coppia memorizza parte reale e immaginaria. Questi coefficienti vengono dal
    // prodotto delle matrici H,R1,H, prima di qualsiasi campionamento.
    function AmpiezzeInterferometro(phi : Double) : (Double, Double)[] {
        return [((1.0 + Cos(phi)) / 2.0, Sin(phi) / 2.0),
                ((1.0 - Cos(phi)) / 2.0, -Sin(phi) / 2.0)];
    }

    // I moduli quadri delle due ampiezze si semplificano in queste espressioni reali. Le
    // probabilità sommano a uno per qualunque phi.
    function ProbabilitaInterferometro(phi : Double) : Double[] {
        return [(1.0 + Cos(phi)) / 2.0, (1.0 - Cos(phi)) / 2.0];
    }

    // Usiamo il dump per confrontare il calcolo con lo stato simulato. Il campione di
    // misure viene generato separatamente, ripetendo la preparazione.
    operation OsservaPreparazione(prepara : (Qubit[] => Unit)) : Unit {
        use q = Qubit[1];
        prepara(q);
        DumpMachine();
        Reset(q[0]);
    }

    // Gli esperimenti passano da una e due H a H,Z,H, poi a una fase variabile fra le H.
    // Riprendiamo quindi il modulo quadro con lo stato (2,i)/sqrt(5) e con alcune
    // rotazioni Ry. Prima di leggere i conteggi, confronta le ampiezze previste: gli
    // esiti certi e quelli casuali vengono da somme diverse degli stessi contributi.
    operation Lezione() : Unit {
        let c = 1.0 / Sqrt(2.0);
        Titolo("QS02 — 1. Una H: probabilità e frequenze");
        MostraAmpiezze([(c, 0.0), (c, 0.0)]);
        OsservaPreparazione(SingolaH);
        MostraConteggi(Campiona(1, SingolaH, 256), [0.5, 0.5]);
        Message("128 occorrenze per esito è una media teorica, non un vincolo sul campione.");

        Titolo("QS02 — 2. Due H: cancellazione delle ampiezze");
        Message("Ampiezza di zero: (1+1)/2 = 1. Ampiezza di uno: (1-1)/2 = 0.");
        OsservaPreparazione(DoppiaH);
        MostraConteggi(Campiona(1, DoppiaH, 128), [1.0, 0.0]);

        Titolo("QS02 — 3. H–Z–H: la fase relativa cambia l'esito");
        Message("Prima dell'ultima H: [1,-1]/sqrt(2). Dopo: [0,1].");
        OsservaPreparazione(HZH);
        MostraConteggi(Campiona(1, HZH, 128), [0.0, 1.0]);

        Titolo("QS02 — 4. Fase pi/2 tra due H");
        let phi = PI() / 2.0;
        MostraAmpiezze(AmpiezzeInterferometro(phi));
        OsservaPreparazione(Interferometro(phi, _));
        MostraConteggi(Campiona(1, Interferometro(phi, _), 256), ProbabilitaInterferometro(phi));

        Titolo("QS02 — 5. Stato [2,i]/sqrt(5)");
        Message("Ry sceglie i moduli nel rapporto 2:1. R1(pi/2) introduce la fase immaginaria.");
        MostraAmpiezze([(2.0 / Sqrt(5.0), 0.0), (0.0, 1.0 / Sqrt(5.0))]);
        OsservaPreparazione(AmpiezzaImmaginaria);
        MostraConteggi(Campiona(1, AmpiezzaImmaginaria, 256), [0.8, 0.2]);

        Titolo("QS02 — 6. Una famiglia di rotazioni Ry");
        for theta in [0.0, PI()/4.0, PI()/2.0, PI()] {
            let a = Cos(theta / 2.0);
            let b = Sin(theta / 2.0);
            Message($"theta={theta}: ampiezze reali ({a}, {b}).");
            MostraConteggi(Campiona(1, Rotazione(theta, _), 512), [a*a, b*b]);
        }
        Message("I coefficienti usano il semiangolo; le probabilità sono i loro quadrati.");
    }

    // ─────────────────────────────────────────────────────────────────────
    // ESERCIZI — prova prima di leggere le soluzioni
    // ─────────────────────────────────────────────────────────────────────

    // In quale punto la fase diventa osservabile nelle probabilità? Perché Ry usa
    // theta/2 nelle ampiezze?

    // Consolidamento
    // Inserisci R1(pi/3) fra due H. Calcola le due ampiezze complesse e le probabilità.
    // Confrontale con 512 shot, distinguendo conteggi medi attesi e osservati.
    operation EsercizioConsolidamento() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Consolidamento: spazio da completare; nessun esperimento eseguito.");
    }

    // Variante
    // Confronta le fasi +pi/3 e -pi/3. Quali componenti delle ampiezze cambiano? La
    // misura in base computazionale distingue i due stati?
    operation EsercizioVariante() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Variante: spazio da completare; nessun esperimento eseguito.");
    }


    // ─────────────────────────────────────────────────────────────────────
    // VERIFICHE — che cosa controlliamo
    // ─────────────────────────────────────────────────────────────────────

    // Si confrontano le formule delle probabilità con il circuito e si controllano i
    // casi deterministici. Il confronto numerico ammette piccoli errori di
    // arrotondamento. Se un controllo fallisce, l’esecuzione si interrompe con una
    // descrizione del punto da rivedere.
    operation Verifiche() : Unit {
        Titolo("QS02 — Verifiche native Q#");
        let dueH = Campiona(1, DoppiaH, 32);
        let hzh = Campiona(1, HZH, 32);
        VerificaCondizione(dueH[0] == 32 and hzh[1] == 32, "HH e HZH hanno esiti deterministici opposti");
        let phi = PI()/3.0;
        let amp = AmpiezzeInterferometro(phi);
        let coniugate = AmpiezzeInterferometro(-phi);
        for k in 0..1 {
            let (re, im) = amp[k];
            let (reC, imC) = coniugate[k];
            VerificaCondizione(Vicini(re, reC) and Vicini(im, -imC), "Le fasi opposte coniugano le ampiezze");
            VerificaCondizione(Vicini(re*re + im*im, ProbabilitaInterferometro(phi)[k]),
                "La formula della probabilità coincide con il modulo quadro");
        }
        VerificaCondizione(Vicini(ProbabilitaInterferometro(phi)[0], 0.75), "La fase pi/3 dà P(0)=3/4");
        let attese = [0.0, (2.0-Sqrt(2.0))/4.0, 0.5, 1.0];
        let angoli = [0.0, PI()/4.0, PI()/2.0, PI()];
        for k in 0..3 {
            let s = Sin(angoli[k]/2.0);
            VerificaCondizione(Vicini(s*s, attese[k]), "Probabilità delle rotazioni Ry dal semiangolo");
        }
        // Due realizzazioni indipendenti: H R1(phi) H = exp(i phi/2) Rx(phi).
        // Il controllo accetta la fase globale, che non cambia lo stato fisico.
        use q = Qubit[1];
        for angolo in [PI()/2.0, phi, -phi] {
            Interferometro(angolo, q);
            Rx(-angolo, q[0]);
            VerificaCondizione(CheckZero(q[0]), "Interferometro e Rx concordano a meno di fase globale");
            Reset(q[0]);
        }
        let t = 2.0 * ArcTan(0.5);
        VerificaCondizione(Vicini(Cos(t/2.0), 2.0/Sqrt(5.0)) and Vicini(Sin(t/2.0), 1.0/Sqrt(5.0)), "Ry prepara il rapporto 2:1");
        AmpiezzaImmaginaria(q);
        R1(-PI()/2.0, q[0]);
        Ry(-t, q[0]);
        VerificaCondizione(CheckZero(q[0]), "Il controllo recupera lo stato iniziale dopo rotazione e fase");
        Reset(q[0]);
    }

    // ─────────────────────────────────────────────────────────────────────
    // UN CAMPIONE PER HISTOGRAM
    // ─────────────────────────────────────────────────────────────────────

    // Restituisce una singola parola misurata nell’ordine logico del file. Histogram
    // ripete questa operazione tramite Main e raccoglie le parole; qui non stampiamo il
    // dump dello stato.
    operation CampioneGrafico() : Result[] {
        use qs = Qubit[1];
        Interferometro(PI()/3.0, qs);
        return MisuraERipristina(qs);
    }

    // ─────────────────────────────────────────────────────────────────────
    // SOLUZIONI — consolidamento e variante
    // ─────────────────────────────────────────────────────────────────────

    // Per phi=pi/3 le ampiezze sono 3/4+i*sqrt(3)/4 e
    // 1/4-i*sqrt(3)/4. I moduli quadri valgono 3/4 e 1/4: su 512 shot
    // le medie attese sono 384 e 128. Invertire phi coniuga le ampiezze:
    // cambiano i segni delle parti immaginarie, ma non le probabilità.
    // Gli stati restano distinguibili con altre osservabili.

    // Sostituiamo phi=pi/3 nelle ampiezze dell’interferometro: i moduli quadri sono 3/4
    // e 1/4. Su 512 shot i valori medi dei conteggi sono 384 e 128, con fluttuazioni da
    // un campione all’altro. Per la variante confrontiamo phi e -phi: le ampiezze
    // diventano coniugate, ma questa misura conserva le stesse probabilità.
    operation Soluzioni() : Unit {
        Titolo("Consolidamento — Fase pi/3");
        let phi = PI()/3.0;
        Message("alpha0 = 3/4 + i sqrt(3)/4; alpha1 = 1/4 - i sqrt(3)/4.");
        MostraAmpiezze(AmpiezzeInterferometro(phi));
        MostraConteggi(Campiona(1, Interferometro(phi, _), 512), [0.75, 0.25]);
        Message("Conteggi medi attesi: 384 e 128. I conteggi osservati possono differire.");

        Titolo("Variante — Fasi opposte");
        for angolo in [phi, -phi] {
            Message($"Fase {angolo}: osserva il segno delle parti immaginarie.");
            MostraAmpiezze(AmpiezzeInterferometro(angolo));
            OsservaPreparazione(Interferometro(angolo, _));
            MostraConteggi(Campiona(1, Interferometro(angolo, _), 512), ProbabilitaInterferometro(angolo));
        }
        Message("Le ampiezze sono coniugate. Le probabilità restano 3/4 e 1/4: questa base di misura non distingue i due stati.");
    }
}
