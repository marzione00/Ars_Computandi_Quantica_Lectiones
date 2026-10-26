// S04_Un_campione_di_Simon.qs
// Una misura produce un vincolo
// Pagine: 137.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Per l’oracolo del laboratorio, il simulatore ideale può produrre 000, 010, 101 o 111,
// ciascuno con probabilità un quarto. Il campione 000 è ammesso e non impone alcun
// vincolo aggiuntivo. L’ordine grafico è x0,x1,x2. Fonte:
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
operation Oracolo(
    x : Qubit[], v : Qubit[]
) : Unit is Adj + Ctl {
    CNOT(x[0], v[0]);
    CNOT(x[2], v[0]);
    CNOT(x[1], v[1]);
}
// INTERFACCIA DEL CAMPIONATORE. Riceve la larghezza e un’operazione-oracolo.
// Nessun parametro contiene il periodo.
operation Campione(
    n : Int,
    uf : ((Qubit[], Qubit[]) => Unit)
) : Int {
    use x = Qubit[n];
    // Il registro di uscita nasce in |0...0>. Non viene preparato in |->: questo
    // circuito non usa il phase kickback di Deutsch e Bernstein–Vazirani.
    use v = Qubit[n];
    for q in x { H(q); }
    // Una chiamata all’oracolo per campione. I registri possono diventare entangled.
    uf(x, v);
    for q in x { H(q); }
    // CALCOLO CLASSICO. Si prepara l’accumulatore dei risultati. L’intero è una
    // codifica, non lo stato quantistico.
    mutable y = 0;
    for i in 0..n - 1 {
        // MISURA. Il bit i dell’intero y conserva il risultato ottenuto sul qubit x[i].
        if MResetZ(x[i]) == One {
            set y = y ||| (1 <<< i);
        }
    }
    // Il secondo registro non serve più. Il reset ne consente il rilascio dopo la
    // misura del primo registro.
    ResetAll(v);
    return y;
}
operation Main() : Unit {
    let y = Campione(3, Oracolo);
    Message($"campione y={Testo(y, 3)}");
}

// ESECUZIONE DI RIFERIMENTO
// campione y=101
// ()
//
// La stringa misurata soddisfa y·s=0. Per n > 2, nemmeno un campione non nullo determina
// da solo il periodo.
