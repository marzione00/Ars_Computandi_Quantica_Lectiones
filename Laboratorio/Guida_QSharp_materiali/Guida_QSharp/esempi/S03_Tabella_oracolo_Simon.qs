// S03_Tabella_oracolo_Simon.qs
// Un oracolo con collisioni a coppie
// Pagine: 135.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Per questo f, due ingressi hanno la stessa immagine se e solo se sono uguali oppure
// differiscono per 101. Il circuito unitario conserva x, anche se f non è iniettiva. La
// verifica della tabella appartiene al banco di prova. Il risolutore delle prossime
// pagine non riceve né la tabella né il periodo. Fonte:
// https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm

import Std.Measurement.*;
import Std.Intrinsic.*;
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
// TRASFORMAZIONE QUANTISTICA. Il contratto generale è (x,v) -> (x,v XOR f(x)).
// Qui f(x)=(x0 XOR x2,x1,0). Il qubit v[2] non cambia.
operation Oracolo(
    x : Qubit[], v : Qubit[]
) : Unit is Adj + Ctl {
    // Le prime due CNOT accumulano x0 XOR x2 in v[0]. Non misurano i controlli.
    CNOT(x[0], v[0]);
    CNOT(x[2], v[0]);
    CNOT(x[1], v[1]);
}
operation Main() : Unit {
    // BANCO DI PROVA CLASSICO. Visita tutti gli ingressi di tre bit per controllare
    // l’oracolo, non per risolvere Simon.
    for codice in 0..7 {
        use x = Qubit[3];
        // Ogni uscita parte da zero, perciò dopo l’oracolo contiene f(x).
        use v = Qubit[3];
        for i in 0..2 {
            if Bit(codice, i) == 1 { X(x[i]); }
        }
        Oracolo(x, v);
        mutable valore = 0;
        for i in 0..2 {
            // MISURA. L’uscita di base è deterministica. Ogni risultato viene convertito nel
            // bit corrispondente.
            if MResetZ(v[i]) == One {
                set valore = valore ||| (1 <<< i);
            }
        }
        // L’ingresso del test è ancora uno stato di base. Il reset serve al rilascio
        // dopo aver completato il calcolo.
        ResetAll(x);
        Message($"{Testo(codice, 3)} -> {Testo(valore, 3)}");
    }
}

// ESECUZIONE DI RIFERIMENTO
// 000 -> 000
// 100 -> 100
// 010 -> 010
// 110 -> 110
// 001 -> 100
// 101 -> 000
// 011 -> 110
// 111 -> 010
// ()
//
// Da v = 000 si ottiene f(x) = (x[0] XOR x[2], x[1], 0). Il test visita gli otto
// ingressi e mostra le coppie separate da 101.
