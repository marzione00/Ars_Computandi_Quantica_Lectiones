// QS08 — Bernstein–Vazirani: ritrovare una stringa
// Controparte Q# del notebook QK08_notebook_didattico.ipynb.
// Un esercizio completo in un solo file: richiami, lezione, tentativo,
// soluzioni commentate e verifiche. Questo sorgente è autonomo.
//
// Apri QS08.qs in Visual Studio Code con l’estensione Microsoft Quantum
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

namespace QS08 {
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
    // PROBLEMA E LEZIONE — Bernstein–Vazirani: ritrovare una stringa
    // ─────────────────────────────────────────────────────────────────────

    // Ora sappiamo che f(x)=s·x modulo 2, dove s è una stringa fissa.
    // Vogliamo ritrovare s. Nell'oracolo compare una CNOT per ogni bit uno
    // di s; i bit zero non aggiungono collegamenti al bersaglio.
    //
    // Con gli ingressi in |+> e il bersaglio in |->, il ramo x acquista
    // il segno (-1)^(s·x). Dopo le H finali:
    //     A(y) = (1/2^n) * somma_x (-1)^((s XOR y)·x).
    // Quando y=s tutti i termini valgono +1. Negli altri casi si cancellano
    // a coppie. Nel simulatore ideale la misura restituisce quindi s con
    // certezza, compreso il caso della stringa tutta nulla.
    //
    // Nel codice separiamo chi costruisce l'oracolo da chi lo interroga.
    // Interroga riceve un'operazione e il numero di qubit; non riceve s.
    // L'applicazione parziale OracoloBV(s,n,_,_) fissa i due dati classici
    // e lascia da fornire i registri quantistici. I trattini bassi indicano
    // proprio questi argomenti mancanti.
    //
    // La lezione parte da s=10 e s=101, poi controlla tutte le otto stringhe
    // di tre bit. Il bit a[0] è sempre il più a sinistra. Rileggi Indice:
    // invertire l'ordine della lista di risultati cambia la parola stampata.
    // Per s=110, leggere a[2],a[1],a[0] produce 011.

    // Corrispondenza con il notebook Qiskit
    // Nel notebook Qiskit, con n ingressi, a[j] corrisponde a q_(n-j)
    // e il bersaglio b a q0. La lista Qiskit [1,2,3] stampa q3q2q1;
    // qui MisuraERipristina([a[0],a[1],a[2]]) restituisce già l'ordine logico.
    // Con il segreto 110 entrambe le letture danno 110. Invertendo le rispettive
    // liste si ottiene 011: il circuito è rimasto lo stesso.

    // Il segreto decide quali collegamenti inserire. Il corpo dell’oracolo conserva il
    // registro a e aggiorna il bersaglio con lo XOR dei bit selezionati.
    operation OracoloBV(segreto : Int, n : Int, a : Qubit[], b : Qubit) : Unit is Adj + Ctl {
        for j in 0..n-1 {
            // s_j sceglie la presenza della porta; la CNOT somma x_j al bersaglio.
            if Bit(segreto, j, n) == 1 { CNOT(a[j], b); }
        }
    }

    // Qui conosciamo soltanto l’oracolo ricevuto. La preparazione è la stessa per
    // qualunque segreto: H sugli ingressi, bersaglio in meno, una interrogazione e H
    // finali.
    operation PreparaBV(a : Qubit[], b : Qubit,
        oracolo : ((Qubit[], Qubit) => Unit)) : Unit {
        for q in a { H(q); }
        X(b);
        H(b);
        oracolo(a, b);
        for q in a { H(q); }
    }

    // Il risultato arriva dalla misura di a. Il numero n serve soltanto ad allocare il
    // registro; nessuna istruzione legge il segreto che ha definito l’oracolo.
    operation Interroga(n : Int, oracolo : ((Qubit[], Qubit) => Unit)) : Result[] {
        // L'algoritmo riceve un oracolo, non il segreto usato per costruirlo.
        use a = Qubit[n];
        use b = Qubit();
        PreparaBV(a, b, oracolo);
        let risultato = MisuraERipristina(a);
        Reset(b);
        return risultato;
    }

    // Enumeriamo f(x)=s·x per confrontare a mano i segni. Il prodotto binario
    // restituisce già un valore modulo due.
    function TabellaBV(segreto : Int, n : Int) : Int[] {
        mutable tabella = [];
        for x in 0..(1 <<< n)-1 {
            set tabella += [ProdottoBinario(segreto, x, n)];
        }
        return tabella;
    }

    // Il fattore (-1)^(s·x+x·y) vale sempre +1 quando y=s. Negli altri casi i termini si
    // cancellano. Il ciclo rende esplicita questa cancellazione per ogni y.
    function AmpiezzeBV(segreto : Int, n : Int) : (Double, Double)[] {
        let dimensione = 1 <<< n;
        mutable ampiezze = [];
        for y in 0..dimensione-1 {
            mutable somma = 0.0;
            for x in 0..dimensione-1 {
                let parita = (ProdottoBinario(segreto, x, n) + ProdottoBinario(x, y, n)) % 2;
                set somma += 1.0 - 2.0 * IntAsDouble(parita);
            }
            set ampiezze += [(somma / IntAsDouble(dimensione), 0.0)];
        }
        return ampiezze;
    }

    // Costruiamo prima l’oracolo fissando s e n. La funzione che lo interroga riceve
    // soltanto l’operazione risultante. Ripetere gli shot conferma qui un esito ideale
    // deterministico.
    operation CampionaBV(segreto : Int, n : Int, shots : Int) : Int[] {
        let oracolo = OracoloBV(segreto, n, _, _);
        mutable campioni = [];
        for _ in 1..shots { set campioni += [Indice(Interroga(n, oracolo))]; }
        return ContaCampioni(campioni, n);
    }

    // Il confronto usa lo stesso ordine logico per tabella, ampiezze e misure. Mantieni
    // separata la preparazione del segreto dall’operazione che lo ricostruisce.
    operation MostraCasoBV(segreto : Int, n : Int) : Unit {
        Titolo($"Bernstein–Vazirani: s={Parola(segreto,n)}");
        let f = TabellaBV(segreto, n);
        for x in 0..Length(f)-1 {
            Message($"x={Parola(x,n)}: s·x mod 2={f[x]}");
        }
        Message("Ampiezze teoriche: sommiamo i contributi per ogni parola finale y.");
        MostraAmpiezze(AmpiezzeBV(segreto, n));
        MostraProbabilita(ProbabilitaFasi(f));
        use a = Qubit[n];
        use b = Qubit();
        PreparaBV(a, b, OracoloBV(segreto, n, _, _));
        Message("Diagnostica prima della misura; a[0] è il primo bit logico, b è l'ausiliario.");
        DumpMachine();
        ResetAll(a);
        Reset(b);
        MostraConteggi(CampionaBV(segreto, n, 128), ProbabilitaFasi(f));
    }

    // Ricostruiamo prima i segreti 10 e 101, mostrando tabella, ampiezze e misure. Poi
    // proviamo tutte le otto stringhe di tre bit: ogni risultato deve coincidere con il
    // segreto usato per costruire l’oracolo. Interroga riceve soltanto quell’oracolo e
    // il numero di qubit.
    operation Lezione() : Unit {
        MostraCasoBV(2, 2);
        MostraCasoBV(5, 3);
        Titolo("Tutte le otto stringhe di tre bit");
        for s in 0..7 {
            Message($"Calcolo dei segni per s={Parola(s,3)}");
            MostraAmpiezze(AmpiezzeBV(s, 3));
            let misurato = Indice(Interroga(3, OracoloBV(s, 3, _, _)));
            Message($"Segreto {Parola(s,3)} → parola misurata {Parola(misurato,3)}");
            VerificaCondizione(misurato == s, "La parola è ricavata dalla misura dell'algoritmo.");
        }
    }

    // ─────────────────────────────────────────────────────────────────────
    // ESERCIZI — prova prima di leggere le soluzioni
    // ─────────────────────────────────────────────────────────────────────

    // Quale parte del programma conosce s e quale riceve soltanto l’oracolo? Perché
    // invertire l’ordine della lista restituisce una parola diversa?

    // Consolidamento
    // Ricostruisci s=110. Indica le CNOT, scrivi la tabella e i segni degli otto
    // ingressi. Spiega perché il terzo bit logico termina in zero.
    operation EsercizioConsolidamento() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Consolidamento: spazio da completare; nessun esperimento eseguito.");
    }

    // Variante
    // Per s=110 confronta l’ordine di misura [a[0],a[1],a[2]] con [a[2],a[1],a[0]].
    // Prevedi le due parole e scrivi la corrispondenza con i bit logici.
    operation EsercizioVariante() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Variante: spazio da completare; nessun esperimento eseguito.");
    }


    // ─────────────────────────────────────────────────────────────────────
    // VERIFICHE — che cosa controlliamo
    // ─────────────────────────────────────────────────────────────────────

    // Si controllano tutte le stringhe, l’azione reversibile dell’oracolo e l’ordine dei
    // risultati. La stringa nulla fa parte dei casi ammessi. Se un controllo fallisce,
    // l’esecuzione si interrompe con una descrizione del punto da rivedere.
    operation Verifiche() : Unit {
        for n in 2..3 {
            for s in 0..(1 <<< n)-1 {
                let f = TabellaBV(s, n);
                let p = ProbabilitaFasi(f);
                let ampiezze = AmpiezzeBV(s, n);
                for y in 0..Length(ampiezze)-1 {
                    let (reale, immaginaria) = ampiezze[y];
                    mutable atteso = 0.0;
                    if y == s { set atteso = 1.0; }
                    VerificaCondizione(Vicini(reale, atteso) and Vicini(immaginaria, 0.0),
                        $"Somma delle ampiezze: s={Parola(s,n)}, y={Parola(y,n)}.");
                }
                VerificaCondizione(Vicini(p[s], 1.0), $"Calcolo dei segni: P({Parola(s,n)})=1.");
                for x in 0..(1 <<< n)-1 {
                    for y in 0..1 {
                        use qs = Qubit[n+1];
                        PreparaBase(2*x+y, qs);
                        OracoloBV(s, n, qs[0..n-1], qs[n]);
                        let misurato = Indice(MisuraERipristina(qs));
                        VerificaCondizione(misurato == 2*x + ((y+f[x])%2),
                            $"Oracolo s={Parola(s,n)}, ingresso={Parola(2*x+y,n+1)}.");
                    }
                }
                use a = Qubit[n];
                use b = Qubit();
                PreparaBV(a, b, OracoloBV(s, n, _, _));
                // Togliamo la parola attesa: resta zero soltanto se tutto lo stato è corretto.
                Adjoint PreparaBase(s, a);
                VerificaCondizione(CheckAllZero(a), $"Stato di ingresso finale = |{Parola(s,n)}>.");
                ResetAll(a);
                Reset(b);
                VerificaCondizione(Indice(Interroga(n, OracoloBV(s,n,_,_))) == s,
                    "Misura ideale coerente con il controllo dello stato.");
            }
        }
        Soluzioni();
    }

    // ─────────────────────────────────────────────────────────────────────
    // UN CAMPIONE PER HISTOGRAM
    // ─────────────────────────────────────────────────────────────────────

    // Restituisce una singola parola misurata nell’ordine logico del file. Histogram
    // ripete questa operazione tramite Main e raccoglie le parole; qui non stampiamo il
    // dump dello stato.
    operation CampioneGrafico() : Result[] {
        // Un solo shot con segreto 110, restituito nell'ordine a[0], a[1], a[2].
        return Interroga(3, OracoloBV(6, 3, _, _));
    }

    // ─────────────────────────────────────────────────────────────────────
    // SOLUZIONI — consolidamento e variante
    // ─────────────────────────────────────────────────────────────────────

    // Per s=110 servono CNOT da a[0] e a[1] al bersaglio. Il terzo
    // bit non compare nella funzione, perciò le sue due H si annullano.
    // La parola misurata nell'ordine logico è 110. Se leggiamo la lista
    // al contrario otteniamo 011: è cambiata la corrispondenza fra posizioni
    // e cifre stampate, non la stringa ricostruita dall'algoritmo.

    // Con s=110 l’oracolo usa i primi due ingressi come controlli e il circuito deve
    // ricostruire 110. La variante ripete la stessa preparazione, leggendo poi i qubit
    // nell’ordine inverso: la parola diventa 011 senza cambiare il circuito. La scelta
    // di una stringa non palindroma rende visibile un errore di convenzione che s=101
    // nasconderebbe.
    operation Soluzioni() : Unit {
        Titolo("Consolidamento: s = 110");
        Message("CNOT da a[0] e a[1] verso b; a[2] resta nel fattore più e termina in zero.");
        MostraCasoBV(6, 3);

        Titolo("Variante: cambiare l'ordine della lista di lettura");
        use a = Qubit[3];
        use b = Qubit();
        PreparaBV(a, b, OracoloBV(6, 3, _, _));
        let normale = Indice(MisuraERipristina(a));
        Reset(b);
        PreparaBV(a, b, OracoloBV(6, 3, _, _));
        let inversa = Indice(MisuraERipristina([a[2], a[1], a[0]]));
        Reset(b);
        Message($"Ordine a[0],a[1],a[2] → {Parola(normale,3)}");
        Message($"Ordine a[2],a[1],a[0] → {Parola(inversa,3)}");
        VerificaCondizione(normale == 6 and inversa == 3,
            "110 e 011 descrivono la stessa preparazione letta in due ordini.");
        Message("La stringa 101 è palindroma e avrebbe nascosto l'inversione dell'ordine.");
    }
}
