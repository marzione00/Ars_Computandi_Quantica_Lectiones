// QS06 — Le quattro funzioni di Deutsch
// Controparte Q# del notebook QK06_notebook_didattico.ipynb.
// Un esercizio completo in un solo file: richiami, lezione, tentativo,
// soluzioni commentate e verifiche. Questo sorgente è autonomo.
//
// Apri QS06.qs in Visual Studio Code con l’estensione Microsoft Quantum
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

namespace QS06 {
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
    // PROBLEMA E LEZIONE — Le quattro funzioni di Deutsch
    // ─────────────────────────────────────────────────────────────────────

    // Su un bit ci sono quattro funzioni booleane: zero, uno, identità e
    // complemento. Le prime due sono costanti; le altre due sono bilanciate.
    // Deutsch permette di distinguere queste due classi con una chiamata
    // all'oracolo. La tabella completa che stampiamo serve a controllare
    // il calcolo durante la lezione.
    //
    // L'oracolo agisce come |x,y> -> |x, y XOR f(x)>. Prepariamo x in |+>
    // e y in |->. Poiché X|-> = -|->, ogni ramo x acquista il fattore
    // (-1)^f(x). È il passaggio della fase al registro d'ingresso.
    // Dopo l'ultima H le ampiezze dell'ingresso sono
    //     a0 = ((-1)^f(0) + (-1)^f(1))/2,
    //     a1 = ((-1)^f(0) - (-1)^f(1))/2.
    // Per una funzione costante resta 0; per una bilanciata resta 1.
    // Il segno complessivo può cambiare senza cambiare questa misura.
    //
    // Nel programma modo=0,1,2,3 sceglie la funzione. Questo parametro
    // dell'oracolo è diverso da modalita, che sceglie come usare il corso.
    // Si misura soltanto l'ingresso. Il bersaglio viene ripristinato dopo.
    //
    // Segui il caso complemento conservando tutti i segni. Poi chiediti
    // che cosa succede se prepari il bersaglio in |+>, per cui X|+> = |+>.
    // Puoi riprendere ProbabilitaFasi per vedere la stessa somma di segni
    // scritta in forma generale.

    // Corrispondenza con il notebook Qiskit
    // Nel notebook Qiskit x è q1 e l'ausiliario y è q0. Qui gli stessi
    // ruoli sono qs[0]=x e qs[1]=y. La nostra parola xy si legge in questo
    // ordine; cambiano gli indici del programma, non il significato dei bit.

    // L’array contiene f(0),f(1). La tabella serve al calcolo teorico e alla verifica
    // dell’oracolo.
    function TabellaDeutsch(modo : Int) : Int[] {
        if modo == 0 { return [0, 0]; }
        if modo == 1 { return [1, 1]; }
        if modo == 2 { return [0, 1]; }
        return [1, 0];
    }

    // Manteniamo gli stessi indici in nomi, tabelle e circuiti: 0 zero, 1 uno, 2
    // identità, 3 complemento.
    function NomeDeutsch(modo : Int) : String {
        return ["costante zero", "costante uno", "identità", "complemento"][modo];
    }

    // La X introduce il termine costante 1. La CNOT introduce x. Scegliendo entrambe
    // otteniamo y XOR 1 XOR x, che realizza il complemento.
    operation OracoloDeutsch(modo : Int, x : Qubit, y : Qubit) : Unit is Adj + Ctl {
        // L'oracolo conserva x e aggiorna y con XOR, anche quando y parte da uno.
        if modo == 1 or modo == 3 { X(y); }
        if modo == 2 or modo == 3 { CNOT(x, y); }
    }

    // La X prima della H sul bersaglio prepara |->. Se ausiliarioMeno è false, il
    // bersaglio resta invece in |+>: useremo questa scelta per capire perché il
    // trasferimento di fase è necessario.
    operation PreparaDeutsch(modo : Int, ausiliarioMeno : Bool, qs : Qubit[]) : Unit is Adj + Ctl {
        H(qs[0]);
        if ausiliarioMeno { X(qs[1]); }
        H(qs[1]);
        OracoloDeutsch(modo, qs[0], qs[1]);
        // La H finale traduce la differenza dei segni in un esito di misura.
        H(qs[0]);
    }

    // Ogni giro usa due qubit nuovi. Registriamo soltanto x, perché la classificazione è
    // codificata lì. Il reset del bersaglio avviene dopo aver raccolto il risultato.
    operation CampionaDeutsch(modo : Int, ausiliarioMeno : Bool, shots : Int) : Int[] {
        mutable conteggi = [0, 0];
        for _ in 1..shots {
            use qs = Qubit[2];
            PreparaDeutsch(modo, ausiliarioMeno, qs);
            let esito = Indice([MResetZ(qs[0])]);
            set conteggi w/= esito <- conteggi[esito] + 1;
            // Il bersaglio non serve alla decisione. Il reset avviene dopo la misura.
            Reset(qs[1]);
        }
        return conteggi;
    }

    // Proviamo quattro funzioni, due ingressi x e due valori iniziali y: sedici casi. In
    // questo modo controlliamo l’azione reversibile completa dell’oracolo sulle basi.
    operation VerificaTabelleDeutsch() : Unit {
        Titolo("Le quattro funzioni: 16 ingressi dell'oracolo");
        for modo in 0..3 {
            let tabella = TabellaDeutsch(modo);
            for x in 0..1 {
                for y in 0..1 {
                    use qs = Qubit[2];
                    PreparaBase(2*x + y, qs);
                    OracoloDeutsch(modo, qs[0], qs[1]);
                    let risultato = Indice(MisuraERipristina(qs));
                    let atteso = 2*x + ((y + tabella[x]) % 2);
                    VerificaCondizione(risultato == atteso,
                        $"{NomeDeutsch(modo)}: {Parola(2*x+y, 2)} → {Parola(risultato, 2)}");
                }
            }
        }
    }

    // Convertiamo f=0 in +1 e f=1 in -1 con 1-2*f. Somma e differenza dei due segni
    // danno le ampiezze dopo H. Nel vettore conserviamo anche il segno globale.
    operation MostraCasoDeutsch(modo : Int) : Unit {
        Titolo($"Deutsch: {NomeDeutsch(modo)}");
        let f = TabellaDeutsch(modo);
        let s0 = 1.0 - 2.0 * IntAsDouble(f[0]);
        let s1 = 1.0 - 2.0 * IntAsDouble(f[1]);
        let a0 = (s0 + s1) / 2.0;
        let a1 = (s0 - s1) / 2.0;
        Message($"f(0), f(1) = {f}; segni = ({s0}, {s1})");
        Message("Ampiezze teoriche del solo ingresso, con il segno globale conservato:");
        MostraAmpiezze([(a0, 0.0), (a1, 0.0)]);
        use qs = Qubit[2];
        PreparaDeutsch(modo, true, qs);
        Message("Diagnostica dello stato congiunto prima della misura; qs[0]=x, qs[1]=ausiliario.");
        DumpMachine();
        ResetAll(qs);
        // Ogni shot ricrea l'intera preparazione; non misura ripetutamente lo stesso stato.
        MostraConteggi(CampionaDeutsch(modo, true, 128), [a0*a0, a1*a1]);
    }

    // Controlliamo le tabelle reversibili delle quattro funzioni di Deutsch prima di
    // usarle nell’algoritmo. Per ciascun caso confrontiamo i segni trasferiti
    // all’ingresso, le ampiezze dopo H e gli esiti delle misure. La misura individua la
    // classe costante o bilanciata, senza ricostruire tutta la tabella.
    operation Lezione() : Unit {
        VerificaTabelleDeutsch();
        for modo in 0..3 { MostraCasoDeutsch(modo); }
        Message("La misura distingue la classe, non il valore della funzione su un particolare ingresso.");
    }

    // ─────────────────────────────────────────────────────────────────────
    // ESERCIZI — prova prima di leggere le soluzioni
    // ─────────────────────────────────────────────────────────────────────

    // Quale proprietà di |-> produce il segno (-1)^f(x)? Perché i due casi costanti
    // possono avere fasi globali diverse?

    // Consolidamento
    // Per f(x)=1 XOR x scrivi tabella, segni, vettore dopo l’oracolo e vettore dopo H.
    // Conserva la fase globale nel calcolo e spiega perché non cambia la
    // classificazione.
    operation EsercizioConsolidamento() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Consolidamento: spazio da completare; nessun esperimento eseguito.");
    }

    // Variante
    // Ripeti le quattro funzioni preparando il bersaglio in |+>. Lascia invariate le
    // altre porte. Il risultato permette ancora di distinguere le classi?
    operation EsercizioVariante() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Variante: spazio da completare; nessun esperimento eseguito.");
    }


    // ─────────────────────────────────────────────────────────────────────
    // VERIFICHE — che cosa controlliamo
    // ─────────────────────────────────────────────────────────────────────

    // Si controllano le quattro tabelle complete dell’oracolo, le classi finali e il
    // caso con bersaglio in più. Il controllo del bersaglio vale anche quando parte da
    // uno. Se un controllo fallisce, l’esecuzione si interrompe con una descrizione del
    // punto da rivedere.
    operation Verifiche() : Unit {
        VerificaTabelleDeutsch();
        for modo in 0..3 {
            use qs = Qubit[2];
            PreparaDeutsch(modo, true, qs);
            // Trasformiamo lo stato finale atteso in zero senza misurare.
            if modo >= 2 { X(qs[0]); }
            H(qs[1]);
            X(qs[1]);
            VerificaCondizione(CheckAllZero(qs),
                $"{NomeDeutsch(modo)}: stato finale corretto a meno di fase globale.");
            ResetAll(qs);
        }
        for modo in 0..3 {
            use qs = Qubit[2];
            PreparaDeutsch(modo, false, qs);
            VerificaCondizione(CheckZero(qs[0]),
                $"{NomeDeutsch(modo)} con ausiliario più: ingresso certamente zero.");
            ResetAll(qs);
        }
        VerificaCondizione(Vicini(ProbabilitaFasi([1, 0])[1], 1.0),
            "La fase globale del complemento non cambia P(1).");
    }

    // ─────────────────────────────────────────────────────────────────────
    // UN CAMPIONE PER HISTOGRAM
    // ─────────────────────────────────────────────────────────────────────

    // Restituisce una singola parola misurata nell’ordine logico del file. Histogram
    // ripete questa operazione tramite Main e raccoglie le parole; qui non stampiamo il
    // dump dello stato.
    operation CampioneGrafico() : Result[] {
        // Un solo shot di Deutsch per f(x)=x. Il QDK gestisce le ripetizioni del grafico.
        use qs = Qubit[2];
        PreparaDeutsch(2, true, qs);
        let risultato = MisuraERipristina([qs[0]]);
        Reset(qs[1]);
        return risultato;
    }

    // ─────────────────────────────────────────────────────────────────────
    // SOLUZIONI — consolidamento e variante
    // ─────────────────────────────────────────────────────────────────────

    // Per il complemento i segni sono -1,+1. L'ingresso dopo
    // l'oracolo è -|->, e dopo H diventa -|1>. La misura dà 1: la funzione
    // è bilanciata. Con il bersaglio in |+>, X non cambia il suo stato e
    // non trasferisce alcun segno all'ingresso. Le quattro funzioni danno
    // tutte 0: questa preparazione non permette più la classificazione.

    // Per il complemento, i segni (-1,+1) diventano le ampiezze finali (0,-1): il
    // risultato dell’ingresso è 1, indipendentemente dal segno globale. Nella variante
    // prepariamo il bersaglio in |+>, autostato di X con autovalore +1. Nessuna delle
    // quattro funzioni trasferisce allora la propria fase all’ingresso, che restituisce
    // sempre 0 e perde la capacità di distinguere le due classi.
    operation Soluzioni() : Unit {
        Titolo("Consolidamento: complemento e fase globale");
        Message("f=(1,0), segni=(-1,+1), ampiezze finali=(0,-1): lo stato di x è -|1>.");
        MostraAmpiezze([(0.0, 0.0), (-1.0, 0.0)]);
        MostraConteggi(CampionaDeutsch(3, true, 128), [0.0, 1.0]);

        Titolo("Variante: ausiliario nello stato più");
        Message("X|+> = |+>: l'oracolo non trasferisce f nella fase del registro di ingresso.");
        for modo in 0..3 {
            Message(NomeDeutsch(modo));
            let conteggi = CampionaDeutsch(modo, false, 128);
            MostraConteggi(conteggi, [1.0, 0.0]);
            VerificaCondizione(conteggi[0] == 128 and conteggi[1] == 0,
                "Con ausiliario più l'ingresso restituisce sempre zero.");
        }
    }
}
