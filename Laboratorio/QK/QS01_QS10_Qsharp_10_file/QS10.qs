// QS10 — Simon con tre bit e sistemi su GF(2)
// Controparte Q# del notebook QK10_notebook_didattico.ipynb.
// Un esercizio completo in un solo file: richiami, lezione, tentativo,
// soluzioni commentate e verifiche. Questo sorgente è autonomo.
//
// Apri QS10.qs in Visual Studio Code con l’estensione Microsoft Quantum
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

namespace QS10 {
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
    // PROBLEMA E LEZIONE — Simon con tre bit e sistemi su GF(2)
    // ─────────────────────────────────────────────────────────────────────

    // Con tre bit una misura non nulla di solito non basta. Ogni parola y
    // fornisce un'equazione y0*s0 XOR y1*s1 XOR y2*s2 = 0. Dobbiamo capire
    // quante equazioni indipendenti abbiamo raccolto.
    //
    // L'esempio f(x0x1x2)=(x0 XOR x2, x1, 0) ha periodo 101. Le coppie sono
    // {000,101}, {001,100}, {010,111}, {011,110}. La misura di A può dare
    // 000, 010, 101 o 111, ciascuna con probabilità 1/4. Si può ricavare
    // la stessa previsione da y·101=0, cioè y0=y2.
    //
    // Su GF(2) la somma di righe è XOR. Se, per esempio, osserviamo 101
    // e 111, possiamo sostituire la seconda riga con 111 XOR 101 = 010.
    // Le equazioni diventano s0 XOR s2=0 e s1=0. Le soluzioni sono 000
    // e 101; la promessa s!=000 lascia soltanto 101.
    //
    // Con rango r, il sistema omogeneo a tre incognite ha 2^(3-r) soluzioni,
    // di cui 2^(3-r)-1 non nulle. Rango 0 lascia sette candidati, rango 1
    // ne lascia tre, rango 2 ne lascia uno. Ripetere una riga non aumenta
    // il rango. Neppure 000 aggiunge un vincolo.
    //
    // Il codice svolge due conti separati: filtra i candidati e riduce la
    // matrice con XOR. Confrontiamo poi i risultati. Le righe sono quelle
    // del campione effettivo; le sequenze costruite per la variante sono
    // indicate come esempi. Rileggi RangoGf2 nel richiamo, poi segui RiduciGf2
    // per vedere anche la forma ridotta e le colonne di pivot.

    // Corrispondenza con il notebook Qiskit
    // La mappa rispetto al notebook Qiskit è a[0]=q5, a[1]=q4,
    // a[2]=q3 e b[0]=q2, b[1]=q1, b[2]=q0. Leggiamo A come x0x1x2:
    // MisuraERipristina(a) dà questo ordine; nel notebook la lista [3,4,5]
    // produceva la parola q5q4q3. I due registri logici coincidono.

    // Il primo bit di B raccoglie uno XOR; il secondo conserva un bit dell’ingresso; il
    // terzo resta zero. Le due scelte hanno periodi diversi, ma entrambe rispettano la
    // promessa due-a-uno.
    operation OracoloSimon3(a : Qubit[], b : Qubit[], esercizio : Bool) : Unit is Adj + Ctl {
        CNOT(a[0], b[0]);
        if esercizio {
            CNOT(a[1], b[0]);
            CNOT(a[2], b[1]); // f(x)=(x0 XOR x1, x2, 0), periodo 110.
        } else {
            CNOT(a[2], b[0]);
            CNOT(a[1], b[1]); // f(x)=(x0 XOR x2, x1, 0), periodo 101.
        }
    }

    // In Q# ^^^ indica lo XOR fra interi. I pesi 4 e 2 ricompongono la parola di uscita
    // nel nostro ordine logico.
    function TabellaSimon3(esercizio : Bool) : Int[] {
        mutable tabella = [];
        for x in 0..7 {
            let x0 = Bit(x, 0, 3);
            let x1 = Bit(x, 1, 3);
            let x2 = Bit(x, 2, 3);
            let fx = esercizio ? 4*(x0 ^^^ x1)+2*x2 | 4*(x0 ^^^ x2)+2*x1;
            set tabella += [fx];
        }
        return tabella;
    }

    // Presentiamo i candidati come parole di tre bit, conservando gli zeri iniziali.
    function CandidatiInParole(candidati : Int[], n : Int) : String {
        mutable testo = "";
        for i in 0..Length(candidati)-1 {
            if i > 0 { set testo += ", "; }
            set testo += Parola(candidati[i], n);
        }
        return testo;
    }

    // Ogni uno di y seleziona un’incognita s_j. La parola 000 produce 0=0, che è vera
    // per ogni candidato.
    function Equazione3(y : Int) : String {
        mutable testo = "";
        for j in 0..2 {
            if Bit(y, j, 3) == 1 {
                if testo != "" { set testo += " XOR "; }
                set testo += $"s{j}";
            }
        }
        return testo == "" ? "0 = 0" | testo + " = 0";
    }

    // Il denominatore sqrt(8*numero) combina la normalizzazione del ramo con le tre H.
    // Sommiamo i contributi con segno prima di ricavare le probabilità.
    function RamoDopoH3(tabella : Int[], uscita : Int) : (Double, Double)[] {
        mutable numero = 0;
        for fx in tabella { if fx == uscita { set numero += 1; } }
        if numero == 0 { fail "Il ramo richiesto ha probabilità nulla."; }
        mutable ampiezze = [];
        for y in 0..7 {
            mutable valore = 0.0;
            for x in 0..7 {
                if tabella[x] == uscita {
                    set valore += ProdottoBinario(x, y, 3) == 0 ? 1.0 | -1.0;
                }
            }
            set ampiezze += [(valore / Sqrt(8.0*IntAsDouble(numero)), 0.0)];
        }
        return ampiezze;
    }

    // La sequenza restituita conserva l’ordine delle misure. Questo permette di
    // osservare quando compare un nuovo vincolo, cosa che un semplice dizionario di
    // conteggi non registra.
    operation CampioniSimon3(shots : Int, esercizio : Bool) : Int[] {
        mutable campioni = [];
        for _ in 1..shots {
            use a = Qubit[3];
            use b = Qubit[3];
            for q in a { H(q); }
            OracoloSimon3(a, b, esercizio);
            for q in a { H(q); }
            set campioni += [Indice(MisuraERipristina(a))];
            ResetAll(b);
        }
        return campioni;
    }

    // Conserviamo una riga soltanto se restringe i candidati. In questo sistema omogeneo
    // ciò corrisponde ad aggiungere un vincolo indipendente. L’insieme iniziale
    // comprende tutte e sette le parole non nulle.
    function InferisciPeriodo3(campioni : Int[], mostraPassi : Bool) : (Int[], Int[]) {
        mutable candidati = [1, 2, 3, 4, 5, 6, 7];
        mutable vincoli = [];
        for y in campioni {
            let nuovi = FiltraCandidati(candidati, y, 3);
            if Length(nuovi) < Length(candidati) {
                set vincoli += [y];
                if mostraPassi {
                    Message($"y={Parola(y, 3)} -> {Equazione3(y)}; candidati: {CandidatiInParole(nuovi, 3)}");
                }
            }
            set candidati = nuovi;
        }
        return (candidati, vincoli);
    }

    // Cerchiamo un uno nella colonna corrente e portiamo quella riga nella posizione del
    // pivot. Poi facciamo XOR con le altre righe che hanno un uno nella stessa colonna.
    // Non dividiamo: su GF(2) l’unico pivot non nullo è 1.
    function RiduciGf2(righe : Int[], n : Int) : (Int[], Int[]) {
        mutable matrice = righe;
        mutable pivot = [];
        mutable prossimaRiga = 0;
        for colonna in 0..n-1 {
            // Le righe precedenti hanno già un pivot. Cerchiamo il primo
            // 1 disponibile nelle altre; -1 significa che non lo abbiamo trovato.
            mutable scelta = -1;
            for r in prossimaRiga..Length(matrice)-1 {
                if scelta == -1 and Bit(matrice[r], colonna, n) == 1 { set scelta = r; }
            }
            if scelta >= 0 {
                // Lo scambio porta il nuovo pivot subito sotto i precedenti.
                // Cambia l'ordine delle equazioni, non le loro soluzioni.
                let temporanea = matrice[prossimaRiga];
                set matrice w/= prossimaRiga <- matrice[scelta];
                set matrice w/= scelta <- temporanea;
                // Eliminiamo questa colonna da TUTTE le altre righe,
                // anche sopra il pivot: otteniamo la forma ridotta. Lo XOR
                // realizza la somma di equazioni modulo due, con 1 XOR 1 = 0.
                for r in 0..Length(matrice)-1 {
                    if r != prossimaRiga and Bit(matrice[r], colonna, n) == 1 {
                        set matrice w/= r <- matrice[r] ^^^ matrice[prossimaRiga];
                    }
                }
                // La colonna identifica la variabile dipendente di questa
                // equazione. Un pivot nuovo aggiunge una riga indipendente.
                set pivot += [colonna];
                set prossimaRiga += 1;
            }
        }
        return (matrice, pivot);
    }

    // Dal numero di pivot ricaviamo il rango. Con tre incognite restano 3-rango
    // variabili libere. La soluzione nulla appartiene sempre al sistema e viene esclusa
    // solo dalla promessa di Simon.
    function MostraSistema3(vincoli : Int[]) : Unit {
        let (ridotta, pivot) = RiduciGf2(vincoli, 3);
        Message("Sistema ridotto su GF(2):");
        for riga in ridotta {
            if riga != 0 { Message($"{Parola(riga, 3)} : {Equazione3(riga)}"); }
        }
        let rango = Length(pivot);
        let libere = 3-rango;
        let nonNulle = (2 ^ libere)-1;
        Message($"Rango {rango}; variabili libere {libere}; soluzioni non nulle {nonNulle}.");
        let soluzioni = SoluzioniSistema3(vincoli);
        Message($"Soluzioni ricavate assegnando le variabili libere: {CandidatiInParole(soluzioni, 3)}");
        if rango == 2 {
            Message("La promessa s != 000 lascia un solo periodo.");
        } elif rango == 3 {
            // Tre vincoli indipendenti lasciano soltanto s=000. Non è un caso
            // di pochi dati: i vincoli sono incompatibili con il periodo non nullo.
            Message("Resta soltanto 000: i dati sono incompatibili con la promessa di Simon.");
        } else {
            Message("Il sistema non determina ancora un solo periodo non nullo.");
        }
    }

    // Assegniamo tutti i valori alle variabili libere. Nella forma ridotta ogni riga
    // determina poi il proprio pivot. Il risultato contiene anche zero, così possiamo
    // distinguere la soluzione del sistema dall’applicazione della promessa.
    function SoluzioniSistema3(vincoli : Int[]) : Int[] {
        let (ridotta, pivot) = RiduciGf2(vincoli, 3);
        // Le colonne prive di pivot si possono assegnare liberamente;
        // saranno poi le equazioni a fissare le altre componenti di s.
        mutable libere = [];
        for colonna in 0..2 {
            mutable ePivot = false;
            for p in pivot { if p == colonna { set ePivot = true; } }
            if not ePivot { set libere += [colonna]; }
        }
        mutable soluzioni = [];
        // Con k variabili libere ci sono 2^k assegnazioni. Le proviamo
        // tutte, compresa quella nulla, senza imporre ancora la promessa s!=0.
        for assegnazione in 0..(2 ^ Length(libere))-1 {
            mutable s = 0;
            for j in 0..Length(libere)-1 {
                if Bit(assegnazione, j, Length(libere)) == 1 {
                    // La colonna logica 0 è il bit sinistro, di peso 4;
                    // le colonne 1 e 2 hanno pesi 2 e 1. Accendiamo quel bit.
                    set s = s ^^^ (2 ^ (2-libere[j]));
                }
            }
            // In forma ridotta ogni colonna pivot ha un solo 1.
            // Se i bit già assegnati danno parità dispari, poniamo il pivot
            // a 1 per ottenere parità zero; gli altri pivot non ne risentono.
            for r in 0..Length(pivot)-1 {
                if ProdottoBinario(ridotta[r], s, 3) == 1 {
                    set s = s ^^^ (2 ^ (2-pivot[r]));
                }
            }
            set soluzioni += [s];
        }
        return soluzioni;
    }

    // La tabella mostra quattro coppie di ingressi. Lo XOR fra gli elementi di ciascuna
    // coppia deve essere lo stesso periodo.
    operation EsperimentoOracolo3() : Unit {
        Titolo("1. Oracolo a tre bit: quattro coppie di collisione");
        let tabella = TabellaSimon3(false);
        for x in 0..7 {
            use a = Qubit[3];
            use b = Qubit[3];
            PreparaBase(x, a);
            OracoloSimon3(a, b, false);
            let fx = Indice(MisuraERipristina(b));
            Message($"{Parola(x, 3)} -> {Parola(fx, 3)}");
            VerificaCondizione(fx == tabella[x], "Tabella classica e oracolo coincidono");
            ResetAll(a);
        }
        Message("Coppie: {000,101}, {001,100}, {010,111}, {011,110}; XOR = 101.");
    }

    // Ogni uscita possibile di B ha probabilità 1/4. I rami possono avere segni diversi;
    // la marginale di A si ottiene sommando le loro probabilità pesate.
    operation EsperimentoRami3() : Unit {
        Titolo("2. Rami e distribuzione marginale di A");
        let tabella = TabellaSimon3(false);
        for b in [0, 2, 4, 6] {
            Message($"Ramo B={Parola(b, 3)}, P(B)=1/4: ampiezze normalizzate dopo H su A");
            MostraAmpiezze(RamoDopoH3(tabella, b));
        }
        Message("I segni possono cambiare; la distribuzione è uguale in tutti i rami.");
        MostraProbabilita(ProbabilitaSimon(tabella));
    }

    // Dopo la tabella e il calcolo dei rami, raccogliamo 256 misure di A. Il filtro
    // estrae i vincoli utili e i candidati; la riduzione su GF(2) mostra poi rango,
    // pivot e variabili libere dello stesso sistema. L’inferenza usa i dati realmente
    // raccolti e segnala quando non bastano a determinare un unico periodo.
    operation Lezione() : Unit {
        EsperimentoOracolo3();
        EsperimentoRami3();
        let campioni = CampioniSimon3(256, false);
        MostraConteggi(ContaCampioni(campioni, 3), ProbabilitaSimon(TabellaSimon3(false)));
        Titolo("3. Vincoli utili e candidati");
        let (candidati, vincoli) = InferisciPeriodo3(campioni, true);
        if Length(candidati) == 1 {
            Message($"Periodo determinato dal campione: {CandidatiInParole(candidati, 3)}.");
        } else {
            Message($"Campione insufficiente: restano {CandidatiInParole(candidati, 3)}.");
        }
        Titolo("4. Eliminazione sulle equazioni effettivamente raccolte");
        MostraSistema3(vincoli);
        Message("Abbiamo acquisito tutti i 256 shot prima dell'inferenza; il rango descrive i vincoli del campione.");
    }

    // ─────────────────────────────────────────────────────────────────────
    // ESERCIZI — prova prima di leggere le soluzioni
    // ─────────────────────────────────────────────────────────────────────

    // Come distingui una nuova misura da una nuova equazione indipendente? Perché il
    // rango due lascia un solo periodo non nullo?

    // Consolidamento
    // Usa f(x0x1x2)=(x0 XOR x1,x2,0), corrispondente a esercizio=true. Trova collisioni,
    // marginale di A e due vincoli indipendenti. Risolvi il sistema e confrontalo con il
    // filtraggio dei candidati.
    operation EsercizioConsolidamento() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Consolidamento: spazio da completare; nessun esperimento eseguito.");
    }

    // Variante
    // Segui la sequenza costruita 000,101,101,111: non è un nuovo campione. Dopo ogni
    // parola indica equazione, rango e candidati non nulli. Quando diventa unico il
    // periodo?
    operation EsercizioVariante() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Variante: spazio da completare; nessun esperimento eseguito.");
    }


    // ─────────────────────────────────────────────────────────────────────
    // VERIFICHE — che cosa controlliamo
    // ─────────────────────────────────────────────────────────────────────

    // Si confrontano riduzione del sistema, rango ed enumerazione dei candidati. Si
    // provano anche righe nulle e ripetute, in modo da distinguere il numero di misure
    // dal numero di vincoli indipendenti. Se un controllo fallisce, l’esecuzione si
    // interrompe con una descrizione del punto da rivedere.
    operation Verifiche() : Unit {
        Titolo("QS10: oracoli, marginali, vincoli e algebra su GF(2)");
        for esercizio in [false, true] {
            let tabella = TabellaSimon3(esercizio);
            let periodo = esercizio ? 6 | 5;
            for x in 0..7 {
                VerificaCondizione(tabella[x] == tabella[x ^^^ periodo], "Collisione con il compagno XOR");
                mutable multiplicita = 0;
                for fx in tabella { if fx == tabella[x] { set multiplicita += 1; } }
                VerificaCondizione(multiplicita == 2, "La funzione rispetta la promessa due-a-uno");
                for inizialeB in 0..7 {
                    use a = Qubit[3];
                    use b = Qubit[3];
                    PreparaBase(x, a);
                    PreparaBase(inizialeB, b);
                    OracoloSimon3(a, b, esercizio);
                    let uscitaB = Indice(MisuraERipristina(b));
                    let uscitaA = Indice(MisuraERipristina(a));
                    if uscitaA != x or uscitaB != (inizialeB ^^^ tabella[x]) {
                        fail "L'oracolo non realizza (A,B)->(A,B XOR f(A)).";
                    }
                }
            }
            let p = ProbabilitaSimon(tabella);
            for y in 0..7 {
                let attesa = ProdottoBinario(y, periodo, 3) == 0 ? 0.25 | 0.0;
                VerificaCondizione(Vicini(p[y], attesa), "Marginale teorica di Simon a tre bit");
            }
            for b in [0, 2, 4, 6] {
                let ramo = RamoDopoH3(tabella, b);
                for y in 0..7 {
                    let (re, im) = ramo[y];
                    if not Vicini(re*re + im*im, p[y]) { fail "Distribuzione del ramo inattesa."; }
                }
            }
            let campioni = CampioniSimon3(64, esercizio);
            for y in campioni {
                if ProdottoBinario(y, periodo, 3) != 0 { fail "Misura fuori dal supporto teorico."; }
            }
            let (candidati, vincoli) = InferisciPeriodo3(campioni, false);
            mutable contienePeriodo = false;
            for s in candidati { if s == periodo { set contienePeriodo = true; } }
            VerificaCondizione(contienePeriodo, "Il periodo vero sopravvive al filtraggio");
            VerificaCondizione(Length(candidati) == (2 ^ (3-RangoGf2(vincoli, 3)))-1,
                "Rango e numero dei candidati coincidono anche per un campione incompleto");
        }
        // Verifiche deterministiche: nessuna dipendenza dalla fortuna del campionamento.
        let sequenza = [0, 5, 5, 7];
        let ranghiAttesi = [0, 1, 1, 2];
        let numeriAttesi = [7, 3, 3, 1];
        mutable righe = [];
        mutable candidati = [1, 2, 3, 4, 5, 6, 7];
        for i in 0..3 {
            set righe += [sequenza[i]];
            set candidati = FiltraCandidati(candidati, sequenza[i], 3);
            let (ridotta, pivot) = RiduciGf2(righe, 3);
            VerificaCondizione(Length(pivot) == ranghiAttesi[i] and RangoGf2(righe, 3) == ranghiAttesi[i],
                "Le due implementazioni di rango concordano");
            VerificaCondizione(Length(candidati) == numeriAttesi[i], "Numero di candidati previsto a ogni passo");
            for s in 0..7 {
                mutable prima = true;
                mutable dopo = true;
                for r in righe { if ProdottoBinario(r, s, 3) != 0 { set prima = false; } }
                for r in ridotta { if ProdottoBinario(r, s, 3) != 0 { set dopo = false; } }
                if prima != dopo { fail "La riduzione ha cambiato l'insieme delle soluzioni."; }
            }
            let dalSistema = SoluzioniSistema3(righe);
            VerificaCondizione(Length(dalSistema) == Length(candidati)+1,
                "Il nucleo del sistema comprende i candidati e la soluzione zero");
            for s in dalSistema {
                for r in righe {
                    if ProdottoBinario(r, s, 3) != 0 { fail "Soluzione del sistema non valida."; }
                }
            }
        }
        VerificaCondizione(candidati[0] == 5, "Periodo finale della sequenza illustrativa: 101");
        let (ridotta, pivot) = RiduciGf2([5, 7], 3);
        VerificaCondizione(Length(pivot) == 2 and ridotta[0] == 5 and ridotta[1] == 2,
            "Riduzione 101,111 -> 101,010");
        // Un sistema di rango pieno ha solo la soluzione nulla.
        // Queste righe sono un controesempio costruito, non misure dell'oracolo.
        let soloZero = SoluzioniSistema3([4, 2, 1]);
        VerificaCondizione(Length(soloZero) == 1 and soloZero[0] == 0,
            "I vincoli 100,010,001 lasciano solo zero e violano la promessa non nulla");
        Message("Tutti i controlli QS10 superati; i conteggi casuali non sono confrontati con valori fissi.");
    }

    // ─────────────────────────────────────────────────────────────────────
    // UN CAMPIONE PER HISTOGRAM
    // ─────────────────────────────────────────────────────────────────────

    // Restituisce una singola parola misurata nell’ordine logico del file. Histogram
    // ripete questa operazione tramite Main e raccoglie le parole; qui non stampiamo il
    // dump dello stato.
    operation CampioneGrafico() : Result[] {
        use a = Qubit[3];
        use b = Qubit[3];
        for q in a { H(q); }
        OracoloSimon3(a, b, false);
        for q in a { H(q); }
        let esiti = MisuraERipristina(a);
        ResetAll(b);
        return esiti;
    }

    // ─────────────────────────────────────────────────────────────────────
    // SOLUZIONI — consolidamento e variante
    // ─────────────────────────────────────────────────────────────────────

    // Per f(x)=(x0 XOR x1,x2,0), invertire insieme x0 e x1 non
    // cambia l'uscita: il periodo è 110. Sono ammesse 000,001,110,111.
    // Per esempio 110 e 111 danno s0 XOR s1=0 e s0 XOR s1 XOR s2=0.
    // Sommando le righe otteniamo s2=0: le soluzioni sono 000 e 110.
    // Nella sequenza costruita 000,101,101,111 i ranghi sono 0,1,1,2 e
    // i candidati non nulli sono rispettivamente 7,3,3,1. L'ultimo vincolo
    // porta al periodo 101. Il secondo 101 non aggiunge informazione.

    // Per f(x)=(x0 XOR x1,x2,0), il consolidamento ricava il periodo 110 dalle
    // collisioni e dal sistema, confrontandolo poi con i vincoli di un campione reale.
    // La variante torna al periodo 101 e usa la sequenza costruita 000,101,101,111.
    // Segui insieme rango e candidati: lo zero e la riga ripetuta non aggiungono
    // equazioni indipendenti; il secondo vincolo indipendente lascia un solo periodo non
    // nullo.
    operation Soluzioni() : Unit {
        Titolo("Consolidamento: f(x)=(x0 XOR x1, x2, 0)");
        let tabella = TabellaSimon3(true);
        Message("Coppie: {000,110}, {001,111}, {010,100}, {011,101}; XOR = 110.");
        let teoria = ProbabilitaSimon(tabella);
        MostraProbabilita(teoria);
        Message("Vincoli indipendenti illustrativi: 001 e 110. Il sistema dà s2=0, s0=s1.");
        MostraSistema3([1, 6]);
        let (previsti, _) = InferisciPeriodo3([1, 6], true);
        VerificaCondizione(Length(previsti) == 1 and previsti[0] == 6,
            "Il sistema illustrativo determina il periodo 110");
        let campioni = CampioniSimon3(256, true);
        MostraConteggi(ContaCampioni(campioni, 3), teoria);
        let (ricavati, vincoli) = InferisciPeriodo3(campioni, true);
        Message($"Candidati dal campione reale: {CandidatiInParole(ricavati, 3)}");
        MostraSistema3(vincoli);

        Titolo("Variante: informazione nuova, rango e candidati");
        Message("Sequenza ILLUSTRATIVA costruita: 000, 101, 101, 111. Non sono nuovi shot.");
        mutable righe = [];
        mutable candidati = [1, 2, 3, 4, 5, 6, 7];
        mutable passo = 0;
        for y in [0, 5, 5, 7] {
            let rangoPrima = RangoGf2(righe, 3);
            set passo += 1;
            set righe += [y];
            let rango = RangoGf2(righe, 3);
            set candidati = FiltraCandidati(candidati, y, 3);
            let novita = rango > rangoPrima ? "sì" | "no";
            Message($"Passo {passo}: y={Parola(y, 3)}, {Equazione3(y)}, nuovo={novita}, rango={rango}, candidati={CandidatiInParole(candidati, 3)}");
            VerificaCondizione(Length(candidati) == (2 ^ (3-rango))-1,
                "Enumerazione e formula 2^(n-rango)-1 coincidono");
        }
        MostraSistema3(righe);
        VerificaCondizione(Length(candidati) == 1 and candidati[0] == 5,
            "Il secondo vincolo indipendente determina 101");
    }
}
