// B04_Ricavare_101.qs
// Il risolutore riceve lunghezza e oracolo
// Pagine: 123.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Per una parità lineare, il segno (-1)^(s·x) si fattorizza sui singoli bit. Ogni qubit
// di ingresso diventa quindi più se s_i = 0, meno se s_i = 1. La seconda H converte
// questi stati rispettivamente in zero e uno. La promessa sul tipo di funzione è
// essenziale. Fonte:
// https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm

import Std.Measurement.*;
// Questa definizione appartiene all’istanza del problema. Il risolutore si
// limita a invocarla.
operation Oracolo101(
    x : Qubit[], y : Qubit
) : Unit is Adj + Ctl {
    CNOT(x[0], y);
    CNOT(x[2], y);
}
// Precondizione: n positivo e oracle della forma |x,y> -> |x,y XOR (s·x)>. Il
// risolutore non riceve s come dato classico.
operation RicavaStringa(
    n : Int,
    oracle : ((Qubit[], Qubit) => Unit)
) : Result[] {
    use x = Qubit[n];
    use y = Qubit();
    // La prima serie di H prepara una sovrapposizione uniforme sugli ingressi.
    for q in x { H(q); }
    // X seguita da H prepara il bersaglio nello stato meno, necessario per
    // trasferire la parità alla fase.
    X(y);
    H(y);
    // Questa è l’unica interrogazione all’oracolo. La costruzione del suo circuito è
    // un costo distinto.
    oracle(x, y);
    for q in x { H(q); }
    // Dopo la seconda serie di H, il registro contiene la stringa s nella base
    // computazionale.
    mutable risultati = [];
    for q in x {
        set risultati += [MResetZ(q)];
    }
    // Il bersaglio è ancora nello stato meno. Il reset ne prepara il rilascio, dopo
    // che la stringa è stata misurata.
    Reset(y);
    return risultati;
}
operation Main() : Result[] {
    // Main sceglie l’istanza e passa il nome dell’operazione, senza invocarla
    // anticipatamente.
    return RicavaStringa(3, Oracolo101);
}

// ESECUZIONE DI RIFERIMENTO
// [One, Zero, One]
//
// Il risultato è [One, Zero, One]. Il modello ideale rende deterministico l’esito,
// purché l’oracolo realizzi una parità lineare.
