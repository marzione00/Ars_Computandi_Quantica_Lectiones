// D05_Deutsch_Jozsa_due_bit.qs
// Deutsch–Jozsa con due bit
// Pagine: 115, 116.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Il file è specializzato a due ingressi e non pretende di classificare funzioni
// arbitrarie. La funzione AND, per esempio, non è né costante né bilanciata sui quattro
// ingressi: l’esito zero può comparire senza che AND sia costante. Per la parità dei due
// bit il risultato è deterministico [One, One], ma una funzione bilanciata generica non
// deve necessariamente produrre questa stessa stringa. Nel problema promesso basta
// distinguere la stringa tutta zero dalle altre. Fonte:
// https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm

import Std.Measurement.*;
// f(x)=1 è costante. X agisce sul bersaglio indipendentemente dal registro di
// ingresso.
operation Costante(x : Qubit[], y : Qubit)
: Unit is Adj + Ctl { X(y); }
// f(x)=x[0] XOR x[1] è bilanciata. Ogni CNOT aggiunge un bit al bersaglio
// mediante XOR.
operation Parita(x : Qubit[], y : Qubit)
: Unit is Adj + Ctl {
    for q in x { CNOT(q, y); }
}
operation DeutschJozsa(
    // La stessa firma ammette oracoli diversi, purché abbiano due qubit di ingresso
    // e un bersaglio.
    oracle : ((Qubit[], Qubit) => Unit)
) : Result[] {
    use x = Qubit[2];
    use y = Qubit();
    // La prima coppia di H prepara una sovrapposizione dei quattro ingressi.
    for q in x { H(q); }
    // X e H preparano il bersaglio in meno, come nel caso a un solo bit.
    X(y);
    H(y);
    // Questa è l’unica interrogazione dell’oracolo nel risolutore.
    oracle(x, y);
    for q in x { H(q); }
    // L’ordine nell’array è esplicito e coincide con l’ordine logico della guida.
    let esito = [MResetZ(x[0]),
                 MResetZ(x[1])];
    Reset(y);
    return esito;
}
// La classificazione è calcolo classico sui Result già misurati. La conclusione
// richiede la promessa: f deve essere costante oppure bilanciata.
function Categoria(r : Result[]) : String {
    if r[0] == Zero and r[1] == Zero {
        return "costante";
    }
    return "bilanciata";
}
operation Main() : Unit {
    // I due oracoli del test soddisfano la promessa. Il risolutore non riceve la
    // loro categoria in ingresso.
    let a = DeutschJozsa(Costante);
    let b = DeutschJozsa(Parita);
    Message($"f=1:      {a}, {Categoria(a)}");
    Message($"f=x0^x1:  {b}, {Categoria(b)}");
}

// ESECUZIONE DI RIFERIMENTO
// f=1:      [Zero, Zero], costante
// f=x0^x1:  [One, One], bilanciata
// ()
//
// Gli esiti seguono l’ordine [x[0], x[1]]. Sotto la promessa costante o bilanciata,
// [Zero, Zero] identifica il primo caso. La parità produce qui [One, One].
