// S06_Simon_senza_vincoli.qs
// Il limite dei tentativi
// Pagine: 141.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Questo test controlla il contratto di fallimento. Il programma deve distinguere
// risultato valido e dati insufficienti. Con n=3 anche un limite di un tentativo è
// sempre insufficiente, perché una riga può aumentare il rango al massimo di uno. Nei
// controlli interni di validazione il risolutore è stato provato con 40 inizializzazioni
// del generatore casuale e un limite di 16 tentativi. Il periodo è stato controllato
// soltanto quando il flag segnalava successo. Questi controlli non fanno parte del file
// didattico S06. Fonte:
// https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm

import Std.Measurement.*;
import Std.Intrinsic.*;
// CALCOLO CLASSICO. Codifica delle righe: il bit i è la colonna i. Testo stampa
// gli indici in ordine crescente.
function Bit(v : Int, i : Int) : Int {
    return (v >>> i) &&& 1;
}
function Testo(v : Int, n : Int) : String {
    mutable testo = "";
    for i in 0..n - 1 {
        set testo += $"{Bit(v, i)}";
    }
    return testo;
}
function Parita(v : Int, n : Int) : Int {
    mutable p = 0;
    for i in 0..n - 1 {
        set p = p ^^^ Bit(v, i);
    }
    return p;
}
// ELIMINAZIONE DI GAUSS IN GF(2). Una riga indipendente aggiunge un pivot; una
// combinazione delle precedenti si riduce a zero.
function Inserisci(
    riga : Int, base : Int[]
) : (Int[], Bool) {
    mutable r = riga;
    mutable b = base;
    for c in 0..Length(b) - 1 {
        if Bit(r, c) == 1 {
            if b[c] == 0 {
                set b w/= c <- r;
                return (b, true);
            }
            set r = r ^^^ b[c];
        }
    }
    return (b, false);
}
function Rango(base : Int[]) : Int {
    mutable r = 0;
    for riga in base {
        if riga != 0 { set r += 1; }
    }
    return r;
}
// RICOSTRUZIONE CLASSICA. La precondizione rango n-1 assicura un’unica variabile
// libera. Si sceglie la soluzione non nulla.
function Periodo(base : Int[]) : Int {
    let n = Length(base);
    if Rango(base) != n - 1 {
        fail "Il periodo richiede rango n-1.";
    }
    mutable libero = 0;
    for c in 0..n - 1 {
        if base[c] == 0 { set libero = c; }
    }
    // La variabile libera vale uno. Procedendo a ritroso, ogni pivot annulla la
    // parità della propria equazione.
    mutable s = 1 <<< libero;
    for c in n - 1..-1..0 {
        if base[c] != 0 {
            if Parita(base[c] &&& s, n) == 1 {
                set s = s ^^^ (1 <<< c);
            }
        }
    }
    return s;
}
// ORACOLO DI PROVA. Solo questa procedura definisce la funzione nascosta. Il
// risolutore non può ispezionarne il corpo o leggerne il periodo.
operation Oracolo(
    x : Qubit[], v : Qubit[]
) : Unit is Adj + Ctl {
    CNOT(x[0], v[0]);
    CNOT(x[2], v[0]);
    CNOT(x[1], v[1]);
}
// CIRCUITO QUANTISTICO. Una chiamata all’oracolo genera una riga y ortogonale al
// periodo. Entrambi i registri vengono ripristinati prima del rilascio.
operation Campione(
    n : Int,
    uf : ((Qubit[], Qubit[]) => Unit)
) : Int {
    use x = Qubit[n];
    // Il registro di uscita parte da zero, senza porte X o H di preparazione.
    use v = Qubit[n];
    for q in x { H(q); }
    uf(x, v);
    for q in x { H(q); }
    mutable y = 0;
    for i in 0..n - 1 {
        if MResetZ(x[i]) == One {
            set y = y ||| (1 <<< i);
        }
    }
    ResetAll(v);
    return y;
}
// RISOLUTORE. Presuppone un oracolo di Simon con periodo non nullo. Il banco di
// prova garantisce la promessa; il solo rango non la verifica.
operation Risolvi(
    n : Int, uf : ((Qubit[], Qubit[]) => Unit),
    limite : Int, mostra : Bool
) : (Bool, Int) {
    // Per questa codifica compatta si ammettono da 2 a 30 bit. Un limite zero è
    // lecito e serve a verificare l’uscita senza dati.
    if n < 2 or n > 30 or limite < 0 {
        fail "Servono 2 <= n <= 30 e limite >= 0.";
    }
    mutable base = [0, size = n];
    mutable tentativi = 0;
    // Il ciclo termina quando ci sono n-1 vincoli indipendenti oppure si esaurisce
    // il limite di chiamate.
    while Rango(base) < n - 1 and tentativi < limite {
        let y = Campione(n, uf);
        // Il rango conta l’informazione nuova, non il numero totale delle misure. Le
        // righe nulle o dipendenti vengono scartate.
        let (nuova, indipendente) = Inserisci(y, base);
        set base = nuova;
        set tentativi += 1;
        // TRACCIA CLASSICA. Queste stampe descrivono campioni già misurati. Non
        // ispezionano ampiezze nascoste.
        if mostra {
            let stato = indipendente ? "accolto" | "scartato";
            let bits = Testo(y, n);
            let r = Rango(base);
            Message($"{tentativi}: y={bits} {stato}, rango={r}");
        }
    }
    // Con pochi vincoli non si restituisce un periodo inventato. Il flag false
    // distingue il risultato assente dall’intero segnaposto zero.
    if Rango(base) < n - 1 { return (false, 0); }
    return (true, Periodo(base));
}
operation Main() : Unit {
    // TEST DEL CASO LIMITE. Il terzo argomento fissa a zero il limite di tentativi:
    // non viene interrogato l’oracolo. Risolvi restituisce (false, 0); il valore s è
    // un segnaposto, non un periodo.
    let (ok, s) = Risolvi(3, Oracolo, 0, true);
    if ok {
        Message($"periodo={Testo(s, 3)}");
    } else {
        Message("Vincoli insufficienti: nessuna risposta.");
    }
}

// ESECUZIONE DI RIFERIMENTO
// Vincoli insufficienti: nessuna risposta.
// ()
//
// Il programma segnala l’assenza di un risultato. Il valore numerico restituito insieme
// a false è soltanto un segnaposto e non va interpretato come periodo.
