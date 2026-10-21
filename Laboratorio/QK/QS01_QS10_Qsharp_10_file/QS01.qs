// QS01 — Stato, porte X e H, misura
// Controparte Q# del notebook QK01_notebook_didattico.ipynb.
// Un esercizio completo in un solo file: richiami, lezione, tentativo,
// soluzioni commentate e verifiche. Questo sorgente è autonomo.
//
// Apri QS01.qs in Visual Studio Code con l’estensione Microsoft Quantum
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

namespace QS01 {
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
    // PROBLEMA E LEZIONE — Stato, porte X e H, misura
    // ─────────────────────────────────────────────────────────────────────

    // Partiamo da un qubit in |0>. Vogliamo seguire quello che accade alle sue
    // ampiezze quando applichiamo X e H, e confrontare il calcolo con le misure.
    // La base è ordinata come |0>, |1>: il vettore iniziale è quindi (1, 0).
    //
    // X scambia le due componenti: X(a, b) = (b, a).
    // H le combina: H(a, b) = ((a+b)/sqrt(2), (a-b)/sqrt(2)).
    // Perciò X|0> = |1>, mentre HX|0> = (|0> - |1>)/sqrt(2).
    // Nella scrittura HX la porta più a destra agisce per prima. Nel codice
    // trovi invece prima X e poi H, nello stesso ordine dell'esperimento.
    //
    // Un'ampiezza può essere negativa o complessa. La probabilità si ottiene
    // dal suo modulo quadro: per a + bi vale a*a + b*b. I coefficienti 1/sqrt(2)
    // e -1/sqrt(2) danno quindi entrambi probabilità 1/2.
    //
    // Lezione mostra il calcolo, lo stato del simulatore e i conteggi. Sono tre
    // letture dello stesso esperimento. Rileggi MostraAmpiezze e Campiona se
    // non ricordi da dove viene ciascuna colonna della tabella.
    // Prima di eseguire, scrivi quali risultati ti aspetti dopo X e dopo X,H.

    // Corrispondenza con il notebook Qiskit
    // Un solo qubit: q0 nel notebook Qiskit corrisponde a qs[0] in Q#. Le righe 0, 1
    // hanno lo stesso significato nei due esempi.

    // Il registro contiene un solo qubit, qs[0]. X porta |0> in |1>. La preparazione
    // riceve il qubit dal chiamante, che deciderà quando misurarlo.
    operation PreparaX(qs : Qubit[]) : Unit is Adj + Ctl {
        X(qs[0]);
    }

    // Le due istruzioni seguono l’ordine temporale: prima X, poi H. Dopo X siamo in |1>;
    // H produce (|0>-|1>)/sqrt(2). Il segno meno resta nell’ampiezza fino alla misura.
    operation PreparaXH(qs : Qubit[]) : Unit is Adj + Ctl {
        X(qs[0]);
        H(qs[0]);
    }

    // Questa preparazione servirà nella variante: H|0>=|+>. Confrontala con PreparaXH
    // prima di aggiungere un’altra porta.
    operation PreparaH(qs : Qubit[]) : Unit is Adj + Ctl {
        H(qs[0]);
    }

    // Il parametro prepara è un’operazione ricevuta come argomento. La eseguiamo su un
    // qubit nuovo e mostriamo lo stato. DumpMachine è una lettura del simulatore: non fa
    // collassare il qubit come una misura. Il reset finale ne permette il rilascio.
    operation OsservaPreparazione(prepara : (Qubit[] => Unit)) : Unit {
        use qs = Qubit[1];
        prepara(qs);
        // Il dump è una finestra sul simulatore, non una misura fisica.
        DumpMachine();
        Reset(qs[0]);
    }

    // Seguiamo prima X da sola e poi X seguita da H, sempre a partire da |0>. Per
    // ciascuna preparazione leggiamo il calcolo delle ampiezze, il dump del simulatore e
    // infine un campione di misure. Il confronto serve a distinguere il segno del
    // coefficiente dalla probabilità dell’esito.
    operation Lezione() : Unit {
        Titolo("QS01 — Una porta X");
        Message("Quale esito è certo partendo da zero?");
        Message("X [1,0]^T = [0,1]^T. L'ampiezza di zero è nulla.");
        MostraAmpiezze([(0.0, 0.0), (1.0, 0.0)]);
        OsservaPreparazione(PreparaX);
        MostraConteggi(Campiona(1, PreparaX, 64), [0.0, 1.0]);

        Titolo("QS01 — X seguita da H");
        Message("Il segno meno rende meno probabile uno?");
        let c = 1.0 / Sqrt(2.0);
        Message("H X [1,0]^T = [1,-1]^T / sqrt(2).");
        MostraAmpiezze([(c, 0.0), (-c, 0.0)]);
        OsservaPreparazione(PreparaXH);
        MostraConteggi(Campiona(1, PreparaXH, 128), [0.5, 0.5]);
        Message("Il segno scompare nel modulo quadro; i conteggi oscillano attorno a 64 per esito.");
        Message("La somma delle probabilità è 1. Il numero totale di shot è sempre 128.");
    }

    // ─────────────────────────────────────────────────────────────────────
    // ESERCIZI — prova prima di leggere le soluzioni
    // ─────────────────────────────────────────────────────────────────────

    // Sai spiegare perché il segno meno in un’ampiezza non produce una probabilità
    // negativa? Quale porta permette di distinguere |+> e |->?

    // Consolidamento
    // Parti da zero e applica X due volte. Scrivi il vettore dopo ciascun passaggio,
    // calcola X^2 e confronta le probabilità finali con un campione.
    operation EsercizioConsolidamento() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Consolidamento: spazio da completare; nessun esperimento eseguito.");
    }

    // Variante
    // Confronta H e X,H sullo stato zero. Aggiungi una H finale a entrambi e prevedi le
    // distribuzioni prima e dopo questa porta.
    operation EsercizioVariante() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Variante: spazio da completare; nessun esperimento eseguito.");
    }


    // ─────────────────────────────────────────────────────────────────────
    // VERIFICHE — che cosa controlliamo
    // ─────────────────────────────────────────────────────────────────────

    // Si controllano gli esiti certi dopo X e dopo due X, il numero totale di shot e la
    // distinzione dopo la H finale. Nei casi casuali non imponiamo metà esatta degli
    // esiti. Se un controllo fallisce, l’esecuzione si interrompe con una descrizione
    // del punto da rivedere.
    operation Verifiche() : Unit {
        Titolo("QS01 — Verifiche native Q#");
        let x = Campiona(1, PreparaX, 64);
        VerificaCondizione(x[0] == 0 and x[1] == 64, "X rende certo l'esito uno");
        let xx = Campiona(1, DueX, 64);
        VerificaCondizione(xx[0] == 64 and xx[1] == 0, "Due X ripristinano zero");
        let hh = Campiona(1, HSeguitaDaH, 32);
        let xhh = Campiona(1, XHSeguitaDaH, 32);
        VerificaCondizione(hh[0] == 32 and xhh[1] == 32, "H distingue più e meno");
        let casuali = Campiona(1, PreparaXH, 128);
        VerificaCondizione(casuali[0] + casuali[1] == 128, "Conservazione del numero totale di shot");
        // Un'inversione dell'ordine delle porte cambierebbe lo stato e fallirebbe questo controllo.
        use q = Qubit[1];
        PreparaXH(q);
        H(q[0]);
        X(q[0]);
        VerificaCondizione(CheckAllZero(q), "HX seguito da XH è l'identità sullo stato iniziale");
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
        PreparaXH(qs);
        return MisuraERipristina(qs);
    }

    // ─────────────────────────────────────────────────────────────────────
    // SOLUZIONI — consolidamento e variante
    // ─────────────────────────────────────────────────────────────────────

    // Due X danno l'identità: |0> diventa |1> e poi torna a |0>.
    // Nella variante H prepara |+>, mentre X,H prepara |->. Le distribuzioni
    // iniziali coincidono; l'ultima H porta rispettivamente a |0> e |1>.
    // Il segno che non vedevamo nella prima misura cambia quindi l'esito
    // dopo la trasformazione di base.

    // Il chiamante fornisce un registro con un qubit. Due X scambiano due volte le
    // ampiezze, quindi la composizione è l’identità su qualunque stato; su |0> il
    // percorso è |0>, |1>, |0>. La misura resta a carico della procedura che raccoglie i
    // campioni.
    operation DueX(qs : Qubit[]) : Unit is Adj + Ctl {
        X(qs[0]);
        X(qs[0]);
    }

    // Le due H si annullano: H²=I. Partendo da |0>, la prima prepara |+> e la seconda
    // riporta a |0>; il confronto con XHSeguitaDaH mostrerà come leggere la fase
    // relativa.
    operation HSeguitaDaH(qs : Qubit[]) : Unit is Adj + Ctl {
        H(qs[0]);
        H(qs[0]);
    }

    // X e H preparano |-> a partire da |0>. La H finale trasforma |-> in |1>, mentre
    // nello stesso esperimento con |+> si ottiene |0>. Prima di questa ultima porta i
    // due stati davano le stesse probabilità nella base computazionale.
    operation XHSeguitaDaH(qs : Qubit[]) : Unit is Adj + Ctl {
        X(qs[0]);
        H(qs[0]);
        H(qs[0]);
    }

    // Nel consolidamento confrontiamo X²=I con lo stato simulato e con 64 misure. Nella
    // variante aggiungiamo una H alle preparazioni di |+> e |->: gli esiti diventano
    // rispettivamente 0 e 1 con certezza. Il punto da spiegare è il passaggio dal segno
    // di un’ampiezza a una differenza osservabile nei conteggi.
    operation Soluzioni() : Unit {
        Titolo("Consolidamento — Due porte X");
        Message("X^2 = I: il percorso è zero → uno → zero.");
        MostraAmpiezze([(1.0, 0.0), (0.0, 0.0)]);
        OsservaPreparazione(DueX);
        MostraConteggi(Campiona(1, DueX, 64), [1.0, 0.0]);

        Titolo("Variante — Stesse probabilità, stati diversi");
        Message("H prepara più; X poi H prepara meno. Prima dell'ultima H: P(0)=P(1)=1/2 in entrambi i casi.");
        Message("Dopo l'ultima H: più diventa zero, meno diventa uno.");
        MostraConteggi(Campiona(1, HSeguitaDaH, 64), [1.0, 0.0]);
        MostraConteggi(Campiona(1, XHSeguitaDaH, 64), [0.0, 1.0]);
        Message("La misura nella base iniziale non distingueva le due fasi relative; H le rende distinguibili.");
    }
}
