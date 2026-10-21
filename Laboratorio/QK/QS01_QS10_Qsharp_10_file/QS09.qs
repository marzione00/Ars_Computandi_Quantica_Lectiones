// QS09 — Simon con due bit
// Controparte Q# del notebook QK09_notebook_didattico.ipynb.
// Un esercizio completo in un solo file: richiami, lezione, tentativo,
// soluzioni commentate e verifiche. Questo sorgente è autonomo.
//
// Apri QS09.qs in Visual Studio Code con l’estensione Microsoft Quantum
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

namespace QS09 {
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
    // PROBLEMA E LEZIONE — Simon con due bit
    // ─────────────────────────────────────────────────────────────────────

    // Simon pone una domanda diversa. La funzione ha un periodo XOR non
    // nullo s: f(x)=f(x XOR s). Ogni uscita ha esattamente due preimmagini.
    // Una misura non restituisce in generale s: fornisce una parola y
    // che soddisfa y·s=0 modulo 2.
    //
    // Usiamo A=(x0,x1) e B con due bit. L'esempio f(x0x1)=0x1 ha le
    // collisioni {00,10} e {01,11}, quindi s=10. Dopo l'oracolo, condizionando
    // sul valore di B, A si trova in una coppia normalizzata. Nel primo ramo
    // è (|00>+|10>)/sqrt(2), nel secondo (|01>+|11>)/sqrt(2).
    // Le H finali danno, rispettivamente, (|00>+|01>)/sqrt(2) e
    // (|00>-|01>)/sqrt(2). I segni differiscono, le probabilità coincidono.
    //
    // Non occorre misurare B durante l'algoritmo. Il calcolo per rami aiuta
    // a capire la marginale di A; le ampiezze di rami B diversi non vanno
    // sommate come se appartenessero allo stesso stato di A.
    //
    // Nel caso a due bit, y=00 non esclude nulla. Un solo esito non nullo
    // lascia invece un unico candidato non nullo compatibile. Potremmo però
    // aver raccolto soltanto zeri: il programma deve riconoscere questo caso.
    // InferisciPeriodo2 parte dai tre candidati 01,10,11 e applica soltanto
    // i vincoli misurati. Non gli passiamo il periodo dell'oracolo.
    // Nel richiamo, FiltraCandidati mostra direttamente la condizione y·s=0.

    // Corrispondenza con il notebook Qiskit
    // La mappa rispetto al notebook Qiskit è a[0]=q3, a[1]=q2,
    // b[0]=q1, b[1]=q0. La parola di A è quindi x0x1 in entrambi i casi.
    // MisuraERipristina(a) conserva l'ordine dell'array; nel notebook la lista
    // [2,3] assegnava invece q2 a c0 e q3 a c1, stampando c1c0=q3q2.

    // Nel caso iniziale copiamo x1 nell’ultimo bit di B. Nella variante copiamo x0. Il
    // primo bit di B resta zero quando il registro parte da 00.
    operation OracoloSimon2(a : Qubit[], b : Qubit[], esercizio : Bool) : Unit is Adj + Ctl {
        if esercizio {
            CNOT(a[0], b[1]); // f(x0x1)=0x0, periodo 01.
        } else {
            CNOT(a[1], b[1]); // f(x0x1)=0x1, periodo 10.
        }
    }

    // Le quattro posizioni corrispondono agli ingressi 00,01,10,11. Cambiare esercizio
    // seleziona la seconda funzione del capitolo.
    function TabellaSimon2(esercizio : Bool) : Int[] {
        return esercizio ? [0, 0, 1, 1] | [0, 1, 0, 1];
    }

    // Gli interi 1,2,3 vengono mostrati come 01,10,11. Questa conversione evita di
    // confondere il valore decimale con la parola di bit.
    function CandidatiInParole(candidati : Int[], n : Int) : String {
        mutable testo = "";
        for i in 0..Length(candidati)-1 {
            if i > 0 { set testo += ", "; }
            set testo += Parola(candidati[i], n);
        }
        return testo;
    }

    // Prima contiamo gli ingressi compatibili con l’uscita scelta. Il ramo viene
    // normalizzato con sqrt(numero). Se dopoH è true, sommiamo i segni introdotti dalle
    // H per ciascuna uscita y.
    function RamoSimon2(tabella : Int[], uscita : Int, dopoH : Bool) : (Double, Double)[] {
        mutable numero = 0;
        for fx in tabella { if fx == uscita { set numero += 1; } }
        if numero == 0 { fail "Il ramo richiesto ha probabilità nulla."; }
        mutable ampiezze = [];
        for y in 0..3 {
            mutable valore = 0.0;
            if dopoH {
                for x in 0..3 {
                    if tabella[x] == uscita {
                        set valore += ProdottoBinario(x, y, 2) == 0 ? 1.0 | -1.0;
                    }
                }
                set valore /= Sqrt(4.0 * IntAsDouble(numero));
            } else {
                set valore = tabella[y] == uscita ? 1.0 / Sqrt(IntAsDouble(numero)) | 0.0;
            }
            set ampiezze += [(valore, 0.0)];
        }
        return ampiezze;
    }

    // Questa prova legge f su tutte le basi per costruire la tabella didattica. Il
    // campionamento di Simon viene eseguito separatamente più sotto.
    operation EsperimentoOracolo() : Unit {
        Titolo("1. Oracolo f(x0x1)=0x1: ingressi, uscite e collisioni");
        let tabella = TabellaSimon2(false);
        for x in 0..3 {
            use a = Qubit[2];
            use b = Qubit[2];
            PreparaBase(x, a);
            OracoloSimon2(a, b, false);
            let fx = Indice(MisuraERipristina(b));
            Message($"{Parola(x, 2)} -> {Parola(fx, 2)}");
            VerificaCondizione(fx == tabella[x], "Uscita dell'oracolo sulla base computazionale");
            ResetAll(a);
        }
        Message("Collisioni: {00,10} e {01,11}; in entrambe le coppie lo XOR è 10.");
    }

    // Calcoliamo i due stati condizionati e poi osserviamo il registro congiunto. Il
    // calcolo dei rami non inserisce una misura di B nel successivo circuito di Simon.
    operation EsperimentoRami() : Unit {
        Titolo("2. Due rami condizionati: normalizzazione e segni");
        let tabella = TabellaSimon2(false);
        for b in 0..1 {
            Message($"B={Parola(b, 2)}; P(B)=1/2. Ampiezze del ramo normalizzato:");
            MostraAmpiezze(RamoSimon2(tabella, b, false));
            Message("Dopo H su entrambi i qubit di A:");
            MostraAmpiezze(RamoSimon2(tabella, b, true));
        }
        Message("I rami differiscono per un segno, ma entrambi danno P(A)=(1/2,1/2,0,0).");

        // Il dump osserva lo stato simulato senza effettuare una misura di B.
        use a = Qubit[2];
        use b = Qubit[2];
        for q in a { H(q); }
        OracoloSimon2(a, b, false);
        Message("Diagnostica del registro congiunto prima delle ultime H; non è un campione.");
        DumpMachine();
        ResetAll(a);
        ResetAll(b);
    }

    // Le H finali producono i vincoli nel registro A. Ogni shot conserva una parola
    // completa; soltanto dopo convertiamo la sequenza in conteggi.
    operation CampioniSimon2(shots : Int, esercizio : Bool) : Int[] {
        mutable campioni = [];
        for _ in 1..shots {
            use a = Qubit[2];
            use b = Qubit[2];
            for q in a { H(q); }
            OracoloSimon2(a, b, esercizio);
            for q in a { H(q); }
            // Il risultato conserva l'ordine LOGICO A[0], A[1].
            let y = Indice(MisuraERipristina(a));
            set campioni += [y];
            // La lettura intermedia di B non è necessaria; a fine shot liberiamo B.
            ResetAll(b);
        }
        return campioni;
    }

    // Una riga y elimina i candidati con prodotto scalare dispari. Stampiamo un
    // passaggio solo quando l’insieme si restringe. Un insieme con più elementi segnala
    // informazione insufficiente.
    function InferisciPeriodo2(campioni : Int[], mostraPassi : Bool) : Int[] {
        mutable candidati = [1, 2, 3];
        for y in campioni {
            let nuovi = FiltraCandidati(candidati, y, 2);
            if mostraPassi and Length(nuovi) < Length(candidati) {
                Message($"Vincolo y={Parola(y, 2)}: candidati {CandidatiInParole(nuovi, 2)}");
            }
            set candidati = nuovi;
        }
        return candidati;
    }

    // La tabella dell’oracolo rende visibili le collisioni; i rami condizionati spiegano
    // poi perché le misure di A soddisfano y·s=0. Raccogliamo 256 shot e passiamo al
    // filtro soltanto le parole misurate. Il messaggio finale distingue il caso con un
    // solo candidato da un campione ancora insufficiente.
    operation Lezione() : Unit {
        EsperimentoOracolo();
        EsperimentoRami();
        Titolo("3. Misure di A: teoria e campione finito");
        let teoria = ProbabilitaSimon(TabellaSimon2(false));
        MostraProbabilita(teoria);
        let campioni = CampioniSimon2(256, false);
        MostraConteggi(ContaCampioni(campioni, 2), teoria);
        Titolo("4. Dalle misure ai candidati");
        let candidati = InferisciPeriodo2(campioni, true);
        if Length(candidati) == 1 {
            Message($"Periodo determinato: {CandidatiInParole(candidati, 2)}.");
        } else {
            Message($"Campione insufficiente: restano {CandidatiInParole(candidati, 2)}. Acquisisci altri shot.");
        }
        Message("Il filtro usa soltanto le misure e la promessa s != 00; il periodo non gli viene passato.");
    }

    // ─────────────────────────────────────────────────────────────────────
    // ESERCIZI — prova prima di leggere le soluzioni
    // ─────────────────────────────────────────────────────────────────────

    // Perché 00 è sempre compatibile con ogni candidato? In quale caso un solo esito è
    // già sufficiente con due bit?

    // Consolidamento
    // Sostituisci f con f(x0x1)=0x0. Trova collisioni, rami normalizzati ed esiti
    // ammessi dopo H. Ricava il periodo dai vincoli. Nell’oracolo puoi usare
    // esercizio=true, dopo aver spiegato quale CNOT cambia.
    operation EsercizioConsolidamento() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Consolidamento: spazio da completare; nessun esperimento eseguito.");
    }

    // Variante
    // Segui la sequenza costruita 00,00,01: non è un nuovo campione. Scrivi dopo ogni
    // parola i candidati sopravvissuti e individua quando rimane una sola possibilità.
    operation EsercizioVariante() : Unit {
        // Scrivi prima la previsione e i passaggi del calcolo.
        // Aggiungi il circuito; confronta poi il risultato con la previsione.
        Message("Variante: spazio da completare; nessun esperimento eseguito.");
    }


    // ─────────────────────────────────────────────────────────────────────
    // VERIFICHE — che cosa controlliamo
    // ─────────────────────────────────────────────────────────────────────

    // Si controllano collisioni, normalizzazione dei rami, esiti ammessi e filtraggio
    // dei candidati. Vengono provati anche campioni privi di informazione. Se un
    // controllo fallisce, l’esecuzione si interrompe con una descrizione del punto da
    // rivedere.
    operation Verifiche() : Unit {
        Titolo("QS09: controlli deterministici e proprietà del campione");
        for esercizio in [false, true] {
            let tabella = TabellaSimon2(esercizio);
            let periodo = esercizio ? 1 | 2;
            for x in 0..3 {
                VerificaCondizione(tabella[x] == tabella[x ^^^ periodo], "Collisione con il compagno XOR");
                // La sola uguaglianza con il compagno non basta: anche una
                // funzione costante la soddisferebbe. Contiamo le preimmagini
                // per verificare che ogni uscita raggiunta ne abbia proprio due.
                mutable multiplicita = 0;
                for fx in tabella { if fx == tabella[x] { set multiplicita += 1; } }
                VerificaCondizione(multiplicita == 2,
                    "La funzione rispetta la promessa due-a-uno di Simon");
                // Si controlla l'oracolo anche con B non nullo: è una trasformazione XOR.
                for inizialeB in 0..3 {
                    use a = Qubit[2];
                    use b = Qubit[2];
                    PreparaBase(x, a);
                    PreparaBase(inizialeB, b);
                    OracoloSimon2(a, b, esercizio);
                    let uscitaB = Indice(MisuraERipristina(b));
                    let uscitaA = Indice(MisuraERipristina(a));
                    VerificaCondizione(uscitaA == x and uscitaB == (inizialeB ^^^ tabella[x]),
                        "L'oracolo conserva A e scrive B XOR f(A)");
                }
            }
            let p = ProbabilitaSimon(tabella);
            for y in 0..3 {
                let attesa = ProdottoBinario(y, periodo, 2) == 0 ? 0.5 | 0.0;
                VerificaCondizione(Vicini(p[y], attesa), "Marginale teorica e vincolo di Simon");
            }
            for b in 0..1 {
                let ramo = RamoSimon2(tabella, b, true);
                for y in 0..3 {
                    let (re, im) = ramo[y];
                    VerificaCondizione(Vicini(re*re + im*im, p[y]), "Entrambi i rami hanno la stessa distribuzione");
                }
            }
            let campioni = CampioniSimon2(64, esercizio);
            for y in campioni {
                if ProdottoBinario(y, periodo, 2) != 0 { fail "Esito fuori dal supporto teorico."; }
            }
            let candidati = InferisciPeriodo2(campioni, false);
            mutable contienePeriodo = false;
            for s in candidati { if s == periodo { set contienePeriodo = true; } }
            VerificaCondizione(contienePeriodo, "Il periodo vero sopravvive a tutti i vincoli misurati");
        }
        VerificaCondizione(Length(InferisciPeriodo2([0, 0], false)) == 3,
            "Due parole nulle lasciano tutti i candidati");
        let determinati = InferisciPeriodo2([0, 0, 1], false);
        VerificaCondizione(Length(determinati) == 1 and determinati[0] == 2,
            "La sequenza illustrativa 00,00,01 determina 10");
        Message("Tutti i controlli QS09 superati. Nessun test richiede frequenze campionarie esatte.");
    }

    // ─────────────────────────────────────────────────────────────────────
    // UN CAMPIONE PER HISTOGRAM
    // ─────────────────────────────────────────────────────────────────────

    // Restituisce una singola parola misurata nell’ordine logico del file. Histogram
    // ripete questa operazione tramite Main e raccoglie le parole; qui non stampiamo il
    // dump dello stato.
    operation CampioneGrafico() : Result[] {
        use a = Qubit[2];
        use b = Qubit[2];
        for q in a { H(q); }
        OracoloSimon2(a, b, false);
        for q in a { H(q); }
        let esiti = MisuraERipristina(a);
        ResetAll(b);
        return esiti;
    }

    // ─────────────────────────────────────────────────────────────────────
    // SOLUZIONI — consolidamento e variante
    // ─────────────────────────────────────────────────────────────────────

    // Per f(x)=0x0 le coppie sono {00,01} e {10,11}; il periodo è
    // 01. Le misure ammesse sono 00 e 10. La parola 10 impone s0=0 e,
    // scartando il periodo nullo, lascia 01.
    // La sequenza costruita della variante riguarda invece il caso s=10.
    // I primi due 00 lasciano tutti i candidati. Il successivo 01 impone
    // s1=0, lasciando soltanto 10.

    // Nel consolidamento cambiamo funzione in f(x0x1)=0x0: il periodo è 01 e le misure
    // ammesse di A sono 00 e 10. Calcoliamo i rami, raccogliamo un campione e lasciamo
    // al filtro il compito di restringere i candidati. La variante torna al caso
    // iniziale, con periodo 10: la sequenza costruita 00,00,01 mostra che due zeri non
    // aggiungono informazione e che il vincolo 01 basta a scegliere il candidato non
    // nullo.
    operation Soluzioni() : Unit {
        Titolo("Consolidamento: f(x0x1)=0x0");
        let tabella = TabellaSimon2(true);
        Message("Collisioni: {00,01} e {10,11}; periodo 01.");
        for b in 0..1 {
            Message($"B={Parola(b, 2)}: ramo dopo H su A");
            MostraAmpiezze(RamoSimon2(tabella, b, true));
        }
        let teoria = ProbabilitaSimon(tabella);
        MostraProbabilita(teoria);
        let campioni = CampioniSimon2(256, true);
        MostraConteggi(ContaCampioni(campioni, 2), teoria);
        let candidati = InferisciPeriodo2(campioni, true);
        if Length(candidati) == 1 {
            Message($"Il campione determina il periodo {CandidatiInParole(candidati, 2)}.");
        } else {
            Message($"Questo campione lascia più candidati: {CandidatiInParole(candidati, 2)}.");
        }

        Titolo("Variante: riconoscere un campione ancora insufficiente");
        Message("Sequenza ILLUSTRATIVA costruita: 00, 00, 01. Non sono nuovi shot.");
        mutable restanti = [1, 2, 3];
        mutable passo = 0;
        for y in [0, 0, 1] {
            set passo += 1;
            set restanti = FiltraCandidati(restanti, y, 2);
            Message($"Passo {passo}, y={Parola(y, 2)}: {CandidatiInParole(restanti, 2)}");
        }
        VerificaCondizione(Length(restanti) == 1 and restanti[0] == 2,
            "Il primo vincolo 01 determina 10; gli zeri non eliminano candidati");
    }
}
