// B02_Oracolo_101.qs
// Un oracolo per la stringa 101
// Pagine: 120.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Il circuito realizza il contratto reversibile U_f|x,y> = |x,y XOR f(x)> con f(x) =
// x[0] XOR x[2]. L’annotazione Adj + Ctl è lecita per questa composizione di CNOT. Il
// test usa un ingresso di base per rendere leggibile l’effetto di ciascuna porta. Non è
// ancora l’algoritmo di Bernstein–Vazirani.

import Std.Measurement.*;
// L’oracolo richiede esattamente tre qubit di ingresso e un bersaglio distinto.
// Qui 101 è codificato nelle porte, non passato al risolutore.
operation Oracolo101(
    x : Qubit[], y : Qubit
) : Unit is Adj + Ctl {
    // Ogni bit del segreto uguale a uno introduce una CNOT verso lo stesso
    // bersaglio. Queste porte non misurano i controlli.
    CNOT(x[0], y);
    CNOT(x[2], y);
}
operation Main() : Result[] {
    // Il registro x nasce in 000. Il bersaglio y nasce separatamente in zero.
    use x = Qubit[3];
    use y = Qubit();
    // Prepariamo 100 secondo l’ordine logico x[0], x[1], x[2].
    X(x[0]);
    Oracolo101(x, y);
    // Le misure avvengono dopo l’oracolo. MResetZ conserva ogni esito e riporta il
    // rispettivo qubit in zero.
    let r = [MResetZ(x[0]), MResetZ(x[1]),
             MResetZ(x[2]), MResetZ(y)];
    return r;
}

// ESECUZIONE DI RIFERIMENTO
// [One, Zero, Zero, One]
//
// L’ingresso è x = 100 e y = 0. L’array restituito segue l’ordine x[0], x[1], x[2], y,
// quindi il risultato è 1001.
