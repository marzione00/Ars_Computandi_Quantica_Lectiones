// D02_Ancilla_e_fase.qs
// Una parità calcolata nell’ausiliario
// Pagine: 104.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Il blocco within calcola nell’ausiliario la parità dei due dati: su ciascun ingresso
// di base a passa da zero a x[0] XOR x[1]. La porta Z imprime il segno (-1)^(x[0] XOR
// x[1]). L’inversione del calcolo ausiliario conserva la fase impressa da apply e
// riporta a in zero. Poiché il segno si fattorizza in (-1)^x[0] per (-1)^x[1], i dati
// inizialmente nello stato più-più diventano meno-meno. Le due H finali producono
// uno-uno. La misura completa restituisce [One, One, Zero]. Questa costruzione estende
// il precedente esempio a un bit e anticipa la parità lineare usata da
// Bernstein–Vazirani. Non copia uno stato quantistico arbitrario: il calcolo della
// parità correla temporaneamente i registri. Questo esempio usa un’ancilla di lavoro
// inizialmente zero. Nel circuito di Deutsch useremo invece un bersaglio preparato in
// meno, che rimane separabile dopo l’oracolo. Fonte:
// https://learn.microsoft.com/en-us/azure/quantum/concepts-oracles

import Std.Measurement.*;
operation Main() : Result[] {
    // I due qubit di dati e il qubit ausiliario vengono allocati nello stato zero. x
    // è un array di riferimenti, non un array di ampiezze.
    use x = Qubit[2];
    use a = Qubit();
    // Il ciclo è controllo classico che applica una porta quantistica a ogni qubit.
    // Le prime due H preparano una sovrapposizione dei quattro ingressi.
    for q in x { H(q); }
    // Q# esegue il blocco within, poi apply, infine l’inversa di within.
    // L’inversione ripristina l’ausiliario senza misurarlo.
    within {
        // Nel singolo ramo di base, la prima CNOT aggiunge x[0] all’ausiliario mediante
        // XOR.
        CNOT(x[0], a);
        // La seconda CNOT aggiunge x[1]: l’ausiliario contiene la parità x[0] XOR x[1]
        // di ciascun ramo. I registri sono ora correlati. Non abbiamo copiato uno stato
        // arbitrario.
        CNOT(x[1], a);
    } apply {
        // I rami con parità dispari acquistano il segno meno. Le CNOT inverse cancellano
        // il risultato ausiliario ma conservano il segno (-1) elevato alla parità.
        Z(a);
    }
    for q in x { H(q); }
    // Le due H finali convertono lo stato meno di ciascun dato in uno. Le misure dei
    // dati restituiscono quindi [One, One].
    let r0 = MResetZ(x[0]);
    let r1 = MResetZ(x[1]);
    // L’ausiliario è già in zero prima del reset. MResetZ ne verifica il valore e
    // consente il rilascio.
    let ra = MResetZ(a);
    // L’ordine dell’output è esplicito: prima x[0], poi x[1], infine l’ausiliario.
    return [r0, r1, ra];
}

// ESECUZIONE DI RIFERIMENTO
// [One, One, Zero]
//
// L’inversa di within ripristina l’ausiliario. La fase sui dati dà i due One;
// l’ausiliario dà Zero.
