// B05_Famiglia_di_oracoli.qs
// Lo stesso risolutore per otto segreti
// Pagine: 124, 125.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Il file verifica tutte le otto stringhe di tre bit, compresa 000. L’ordine di stampa è
// sempre s[0], s[1], s[2]. Il risolutore usa una interrogazione quantistica per istanza,
// mentre un algoritmo classico deterministico esatto richiede n interrogazioni nel caso
// peggiore. Questo confronto riguarda l’accesso a un oracolo: non dimostra che costruire
// e simulare il circuito richieda tempo costante. Fonte:
// https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm

import Std.Measurement.*;
// Il parametro s appartiene al costruttore dell’oracolo. Ogni elemento vale zero
// o uno e la lunghezza coincide con quella di x.
operation OracoloParita(
    s : Int[], x : Qubit[], y : Qubit
) : Unit is Adj + Ctl {
    for i in 0 .. Length(s) - 1 {
        // La condizione legge un bit classico del circuito da costruire. La CNOT,
        // invece, agisce coerentemente sul qubit x[i].
        if s[i] == 1 { CNOT(x[i], y); }
    }
}
// Il risolutore è identico a quello del file B04: riceve soltanto n e oracle.
operation RicavaStringa(
    n : Int,
    oracle : ((Qubit[], Qubit) => Unit)
) : Result[] {
    use x = Qubit[n];
    use y = Qubit();
    for q in x { H(q); }
    X(y);
    H(y);
    // Un’unica chiamata all’oracolo per ciascuna istanza. Il ciclo sui segreti
    // appartiene al banco di prova, non alla ricerca di una singola stringa.
    oracle(x, y);
    for q in x { H(q); }
    mutable risultati = [];
    for q in x {
        set risultati += [MResetZ(q)];
    }
    Reset(y);
    return risultati;
}
// Questa funzione converte risultati già misurati in cifre, in ordine crescente
// di indice. Non osserva direttamente qubit.
function ComeTesto(r : Result[]) : String {
    mutable testo = "";
    for bit in r {
        set testo += bit == One ? "1" | "0";
    }
    return testo;
}
operation Main() : Unit {
    for a in 0 .. 1 {
        for b in 0 .. 1 {
            for c in 0 .. 1 {
                // Il banco di prova conosce s perché deve preparare l’istanza e verificarne
                // l’esito.
                let s = [a, b, c];
                // L’applicazione parziale fissa s e lascia da fornire registro x e bersaglio y.
                // Il segreto non è un parametro di RicavaStringa.
                let oracle = OracoloParita(s, _, _);
                let r = RicavaStringa(3, oracle);
                let trovato = ComeTesto(r);
                // La prima colonna è il dato del banco di prova. La seconda proviene dalle
                // misure.
                Message($"{a}{b}{c} -> {trovato}");
                for i in 0 .. 2 {
                    // Un confronto bit a bit fa fallire esplicitamente il test se il risultato non
                    // coincide con il segreto.
                    if (r[i] == One) != (s[i] == 1) {
                        fail "La stringa non coincide";
                    }
                }
            }
        }
    }
}

// ESECUZIONE DI RIFERIMENTO
// 000 -> 000
// 001 -> 001
// 010 -> 010
// 011 -> 011
// 100 -> 100
// 101 -> 101
// 110 -> 110
// 111 -> 111
// ()
//
// Ogni riga confronta il segreto del test con la stringa misurata. Il caso 110 rende
// visibile un’eventuale inversione degli indici, che 101 non rileverebbe.
