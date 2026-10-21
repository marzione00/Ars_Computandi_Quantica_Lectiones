// QS03 — Registri, CNOT e correlazioni
// Controparte Q# del notebook QK03_notebook_didattico.ipynb.
// Un esercizio completo in un solo file: richiami, lezione, tentativo,
// soluzioni commentate e verifiche. Questo sorgente è autonomo.
//
// Apri QS03.qs in Visual Studio Code con l’estensione Microsoft Quantum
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

namespace QS03 {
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
    // PROBLEMA E LEZIONE — Registri, CNOT e correlazioni
    // ─────────────────────────────────────────────────────────────────────

    // Con due qubit dobbiamo fissare l'ordine dei bit prima di leggere una
    // tabella. Qui qs[0] è a, il bit di sinistra; qs[1] è b. La base logica
    // è 00, 01, 10, 11. Questa convenzione è usata da Bit, Parola e Indice.
    // Il dump del simulatore segue la propria presentazione del registro:
    // la corrispondenza con i nostri array va tenuta esplicita.
    //
    // CNOT(a,b) conserva a e sostituisce b con b XOR a. Sulle quattro basi:
    //     00 -> 00; 01 -> 01; 10 -> 11; 11 -> 10.
    // La CNOT da sola lascia |00> invariato. Per preparare Bell applichiamo
    // prima H ad a: (|00> + |10>)/sqrt(2). La CNOT trasforma poi il secondo
    // termine in |11>. Restano soltanto 00 e 11, ciascuno con probabilità 1/2.
    //
    // La distribuzione congiunta descrive le due cifre insieme. Per trovare
    // P(a=0) sommiamo P(00) e P(01). Per P(b=0 | a=0) dividiamo P(00) per
    // quella somma. Nel campione facciamo lo stesso con i conteggi, purché
    // il denominatore sia diverso da zero.
    //
    // Qui conosciamo la preparazione e lo stato puro di Bell. Se avessimo
    // soltanto i conteggi 00/11, potremmo descriverli anche con una miscela
    // classica: quei conteggi, da soli, non certificano l'entanglement.
    // Prova a prevedere che cosa succede invertendo il verso della CNOT.

    // Corrispondenza con il notebook Qiskit
    // La parola logica è ab. Nel notebook a=q1 e b=q0; qui a=qs[0] e b=qs[1]. Quindi
    // cx(1,0) diventa CNOT(qs[0],qs[1]); la X sul secondo bit logico diventa X(qs[1]).
    // Le tabelle restano ordinate 00,01,10,11. Gli indici dei qubit nei due linguaggi
    // non coincidono: segui i nomi logici.

    // Nel nostro ordine logico, applicare X a qs[0] prepara 10. Questa prova semplice
    // aiuta a riconoscere subito un’inversione dei bit.
    operation BaseDieci(qs : Qubit[]) : Unit is Adj + Ctl {
        X(qs[0]);
    }
    // La H crea i rami 00 e 10. La CNOT lascia fermo 00 e cambia 10 in 11: i due bit
    // risulteranno sempre uguali quando li misuriamo.
    operation Bell(qs : Qubit[]) : Unit is Adj + Ctl {
        H(qs[0]);
        CNOT(qs[0], qs[1]);
    }

    // I nomi dei qubit nel dump dipendono dal registro allocato. Le tabelle stampate con
    // MostraAmpiezze seguono invece sempre l’ordine logico dichiarato nel capitolo.
    operation OsservaPreparazione(prepara : (Qubit[] => Unit)) : Unit {
        use qs = Qubit[2];
        prepara(qs);
        Message("La tabella didattica usa l'ordine logico ab = qs[0],qs[1]. Il dump descrive il registro del simulatore.");
        DumpMachine();
        ResetAll(qs);
    }

    // Prepariamo separatamente tutte e quattro le basi. MisuraERipristina restituisce la
    // parola e rimette i qubit a zero, così il giro successivo parte
    // dall’inizializzazione prevista.
    operation TavolaCnot() : Unit {
        use qs = Qubit[2];
        for ingresso in 0..3 {
            PreparaBase(ingresso, qs);
            CNOT(qs[0], qs[1]);
            let uscita = Indice(MisuraERipristina(qs));
            let a = Bit(ingresso, 0, 2);
            let b = Bit(ingresso, 1, 2);
            let atteso = 2*a + ((a+b) % 2);
            Message($"{Parola(ingresso,2)} → {Parola(uscita,2)}; a={a}, b'=(a+b) mod 2.");
            VerificaCondizione(uscita == atteso, "CNOT conserva a e somma a a b modulo 2");
        }
    }

    // Gli indici 0,1,2,3 rappresentano 00,01,10,11. Sommiamo i primi due conteggi per
    // selezionare a=0. Il controllo sul denominatore evita di assegnare una frequenza
    // condizionata a un gruppo assente dal campione.
    function LeggiCorrelazioni(conteggi : Int[]) : Unit {
        let n = conteggi[0] + conteggi[1] + conteggi[2] + conteggi[3];
        let nA0 = conteggi[0] + conteggi[1];
        let nA1 = conteggi[2] + conteggi[3];
        let pA0 = IntAsDouble(nA0) / IntAsDouble(n);
        let pA1 = IntAsDouble(nA1) / IntAsDouble(n);
        Message($"Frequenze marginali: f(a=0)={pA0}; f(a=1)={pA1}.");
        if nA0 > 0 {
            let cond = IntAsDouble(conteggi[0]) / IntAsDouble(nA0);
            Message($"Frequenza condizionata f(b=0 | a=0)={cond}.");
        } else {
            Message("Il campione non contiene a=0: la frequenza condizionata non è definita.");
        }
        Message($"Stima della media di Z sul primo bit: {pA0-pA1}.");
    }

    // Cominciamo dalla parola 10 per fissare l’ordine dei bit, poi proviamo tutte le
    // basi della CNOT. Prepariamo lo stato di Bell e ricaviamo dallo stesso campione
    // distribuzione congiunta, marginale e condizionata. Questi ultimi calcoli sono
    // classici e lavorano sui conteggi già raccolti.
    operation Lezione() : Unit {
        Titolo("QS03 — 1. Preparazione della parola 10");
        Message("Nella convenzione logica adottata X agisce su qs[0], il bit di sinistra.");
        MostraAmpiezze([(0.0,0.0),(0.0,0.0),(1.0,0.0),(0.0,0.0)]);
        OsservaPreparazione(BaseDieci);
        MostraConteggi(Campiona(2, BaseDieci, 32), [0.0,0.0,1.0,0.0]);

        Titolo("QS03 — 2. Tavola completa della CNOT");
        TavolaCnot();

        Titolo("QS03 — 3. Preparazione di Bell");
        let c = 1.0/Sqrt(2.0);
        Message("H sul primo bit produce (00+10)/sqrt(2); CNOT trasforma 10 in 11.");
        MostraAmpiezze([(c,0.0),(0.0,0.0),(0.0,0.0),(c,0.0)]);
        OsservaPreparazione(Bell);
        let conteggi = Campiona(2, Bell, 256);
        MostraConteggi(conteggi, [0.5,0.0,0.0,0.5]);

        Titolo("QS03 — 4. Congiunta, marginale e condizionata");
        Message("Teoria: P(a=0)=1/2; P(b=0 | a=0)=1; media di Z_a=0.");
        LeggiCorrelazioni(conteggi);
        Message("Ignorare b significa sommare. Conoscere a significa selezionare un ramo e rinormalizzare.");
        Message("La correlazione nei conteggi da sola non prova entanglement: qui conosciamo anche lo stato puro e le sue ampiezze.");
    }

    // ─────────────────────────────────────────────────────────────────────
    // ESERCIZI — prova prima di leggere le soluzioni
    // ─────────────────────────────────────────────────────────────────────

    // Che differenza c’è fra sommare su un bit e condizionare sul suo valore? Quali
    // informazioni mancano nei soli conteggi in base Z?

    // Consolidamento
    // Prepara Bell e applica X a qs[1]. Calcola le parole possibili e le loro
    // probabilità. Spiega come cambia la correlazione.
    operation EsercizioConsolidamento() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Consolidamento: spazio da completare; nessun esperimento eseguito.");
    }

    // Variante
    // Mantieni H su qs[0], ma inverti la CNOT: CNOT(qs[1],qs[0]). Scrivi stato e
    // probabilità. Lo stato è ancora entangled?
    operation EsercizioVariante() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Variante: spazio da completare; nessun esperimento eseguito.");
    }


    // ─────────────────────────────────────────────────────────────────────
    // VERIFICHE — che cosa controlliamo
    // ─────────────────────────────────────────────────────────────────────

    // Si controllano la tavola della CNOT, i supporti delle distribuzioni e le
    // correlazioni. Un esito teoricamente impossibile deve avere conteggio zero. Se un
    // controllo fallisce, l’esecuzione si interrompe con una descrizione del punto da
    // rivedere.
    operation Verifiche() : Unit {
        Titolo("QS03 — Verifiche native Q#");
        TavolaCnot();
        let base = Campiona(2, BaseDieci, 16);
        VerificaCondizione(base[2] == 16, "Il qubit qs[0] è il bit logico di sinistra");
        let bell = Campiona(2, Bell, 128);
        VerificaCondizione(bell[1] == 0 and bell[2] == 0, "Bell ammette soltanto 00 e 11");
        let opposti = Campiona(2, BellOpposti, 128);
        VerificaCondizione(opposti[0] == 0 and opposti[3] == 0, "X sul secondo bit rende gli esiti opposti");
        let invertita = Campiona(2, ControlloInvertito, 128);
        VerificaCondizione(invertita[1] == 0 and invertita[3] == 0, "Con controllo invertito il secondo bit resta zero");
        use qs = Qubit[2];
        // Bell è invariato da H su entrambi i bit: il controllo verifica anche la coerenza della fase.
        Bell(qs);
        H(qs[0]); H(qs[1]);
        CNOT(qs[0], qs[1]); H(qs[0]);
        VerificaCondizione(CheckAllZero(qs), "La fase coerente dello stato di Bell è corretta");
        ResetAll(qs);
        ControlloInvertito(qs);
        H(qs[0]);
        VerificaCondizione(CheckAllZero(qs), "La variante è più sul primo bit e zero sul secondo");
        ResetAll(qs);
        VerificaCondizione(Vicini(0.5+0.0,0.5) and Vicini(0.5/(0.5+0.0),1.0), "Marginale e condizionata teoriche");
        VerificaCondizione(Vicini(0.5-0.5,0.0), "La media teorica di Z sul primo bit è zero");

        // Riprendiamo il controllo della purezza ridotta presente in QK03.
        let coefficientePurezza = 1.0 / Sqrt(2.0);
        let purezzaBell = PurezzaRidottaReale(
            [coefficientePurezza, 0.0, 0.0, coefficientePurezza]);
        let purezzaProdotto = PurezzaRidottaReale(
            [coefficientePurezza, 0.0, coefficientePurezza, 0.0]);
        VerificaCondizione(Vicini(purezzaBell, 0.5),
            "Il primo qubit di Bell ha purezza 1/2");
        VerificaCondizione(Vicini(purezzaProdotto, 1.0),
            "Il primo qubit di |+> tensor |0> ha purezza 1");
    }

    // ─────────────────────────────────────────────────────────────────────
    // UN CAMPIONE PER HISTOGRAM
    // ─────────────────────────────────────────────────────────────────────

    // Restituisce una singola parola misurata nell’ordine logico del file. Histogram
    // ripete questa operazione tramite Main e raccoglie le parole; qui non stampiamo il
    // dump dello stato.
    operation CampioneGrafico() : Result[] {
        use qs = Qubit[2];
        Bell(qs);
        return MisuraERipristina(qs);
    }

    // ─────────────────────────────────────────────────────────────────────
    // SOLUZIONI — consolidamento e variante
    // ─────────────────────────────────────────────────────────────────────

    // X sul secondo bit trasforma 00 in 01 e 11 in 10: otteniamo
    // (|01>+|10>)/sqrt(2), con anticorrelazione. Se invece invertiamo la
    // CNOT lasciando H sul primo bit, il controllo qs[1] resta sempre zero.
    // La CNOT non interviene e lo stato è |+>|0>, un prodotto.

    // Il registro deve partire da |00>. Bell prepara (|00>+|11>)/sqrt(2); X sul secondo
    // qubit sposta i due termini in |01> e |10>. Si mantiene uno stato entangled, con
    // anticorrelazione perfetta nella base computazionale.
    operation BellOpposti(qs : Qubit[]) : Unit is Adj + Ctl {
        Bell(qs);
        X(qs[1]);
    }

    // Partendo da |00>, la H agisce ancora sul primo qubit, ma il controllo della CNOT è
    // il secondo, rimasto in |0>. La CNOT lascia quindi invariato |+>⊗|0>. Il risultato
    // è uno stato prodotto: scambiare controllo e bersaglio cambia l’esperimento.
    operation ControlloInvertito(qs : Qubit[]) : Unit is Adj + Ctl {
        H(qs[0]);
        // Il controllo qs[1] è zero: questa CNOT non si attiva.
        CNOT(qs[1], qs[0]);
    }

    // Prima confrontiamo la previsione per BellOpposti con ampiezze e misure; poi
    // ripetiamo il confronto per la CNOT invertita. Per uno stato puro di due qubit,
    // disponi i coefficienti nella matrice [[a00,a01],[a10,a11]]: lo stato è prodotto se
    // e solo se il determinante è zero. Questo criterio usa le ampiezze dello stato
    // puro, mentre le sole correlazioni dei conteggi non bastano a certificare
    // l’entanglement.
    operation Soluzioni() : Unit {
        let c = 1.0/Sqrt(2.0);
        Titolo("Consolidamento — X sul secondo bit dello stato di Bell");
        Message("00 diventa 01; 11 diventa 10. I due bit sono sempre opposti.");
        MostraAmpiezze([(0.0,0.0),(c,0.0),(c,0.0),(0.0,0.0)]);
        OsservaPreparazione(BellOpposti);
        MostraConteggi(Campiona(2, BellOpposti, 256), [0.0,0.5,0.5,0.0]);

        Titolo("Variante — Scambiare controllo e bersaglio");
        Message("H resta sul primo bit. Con controllo sul secondo bit, il risultato è più ⊗ zero.");
        MostraAmpiezze([(c,0.0),(0.0,0.0),(c,0.0),(0.0,0.0)]);
        OsservaPreparazione(ControlloInvertito);
        MostraConteggi(Campiona(2, ControlloInvertito, 256), [0.5,0.0,0.5,0.0]);
        Message("Bell ha matrice dei coefficienti diag(1,1)/sqrt(2), determinante 1/2: non si fattorizza.");
        Message("La variante ha seconda colonna nulla, determinante zero: è uno stato prodotto.");

        Titolo("QS03 — Purezza del primo qubit: confronto con QK03");
        // Usiamo gli stessi coefficienti teorici mostrati per Bell e per
        // la CNOT invertita. Il dump e i controlli coerenti confrontano
        // separatamente queste previsioni con gli stati del simulatore.
        let coefficientePurezza = 1.0 / Sqrt(2.0);
        let purezzaBell = PurezzaRidottaReale(
            [coefficientePurezza, 0.0, 0.0, coefficientePurezza]);
        let purezzaProdotto = PurezzaRidottaReale(
            [coefficientePurezza, 0.0, coefficientePurezza, 0.0]);
        Message("Bell: rho_a = [[1/2, 0], [0, 1/2]].");
        Message($"Purezza ridotta di Bell = {purezzaBell}; attesa 1/2.");
        Message("Stato prodotto: rho_a = [[1/2, 1/2], [1/2, 1/2]].");
        Message($"Purezza ridotta di |+> tensor |0> = {purezzaProdotto}; attesa 1.");
        Message("Entrambi gli stati congiunti sono puri; cambia lo stato del solo primo qubit.");
        Message("La stessa marginale (1/2, 1/2) non implica la stessa matrice di densità: conta anche la coerenza.");
    }
    // Purezza del primo qubit di uno stato puro a due qubit, con coefficienti
    // reali e normalizzati nell'ordine logico 00, 01, 10, 11.
    // Disponiamo i coefficienti nella matrice C = [[a,b],[c,d]]: la riga
    // identifica il primo bit, la colonna il secondo. Ignorare il secondo
    // qubit significa sommare sulle colonne: rho_a = C C^T.
    // La purezza Tr(rho_a^2) vale 1 per uno stato ridotto puro e 1/2 per
    // lo stato massimamente misto di un qubit. Per il sistema congiunto puro
    // considerato qui, una purezza ridotta minore di 1 rivela entanglement.
    // Con coefficienti complessi servirebbero C C^dagger e |rho01|^2:
    // questa funzione tratta soltanto i coefficienti reali dei nostri esempi.
    // Il calcolo usa le ampiezze teoriche note; non ricava la purezza dai
    // conteggi e non costituisce una tomografia dello stato sperimentale.
    function PurezzaRidottaReale(ampiezze : Double[]) : Double {
        if Length(ampiezze) != 4 {
            fail "Per due qubit occorrono quattro ampiezze reali.";
        }
        let a = ampiezze[0];
        let b = ampiezze[1];
        let c = ampiezze[2];
        let d = ampiezze[3];
        if not Vicini(a*a + b*b + c*c + d*d, 1.0) {
            fail "Le ampiezze devono descrivere uno stato normalizzato.";
        }

        // Le diagonali sono le probabilità marginali del primo bit.
        // Il termine fuori diagonale conserva invece la sua coerenza.
        let rho00 = a*a + b*b;
        let rho01 = a*c + b*d;
        let rho11 = c*c + d*d;

        // rho10 = rho01 per coefficienti reali. Nella traccia del quadrato
        // compaiono quindi due contributi uguali dal termine non diagonale.
        return rho00*rho00 + 2.0*rho01*rho01 + rho11*rho11;
    }

}
