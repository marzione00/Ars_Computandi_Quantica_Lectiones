// E10_Stato_di_Bell.qs
// Misure locali su uno stato di Bell
// Pagine: 60.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// La prima misura condiziona lo stato dell'altro qubit. Il reset del qubit già misurato
// non modifica l'esito classico conservato, né altera questa previsione sulla seconda
// misura.

import Std.Measurement.*;
operation Main() : Result[] {
    use qs = Qubit[2];
    H(qs[0]);
    // Su questo ingresso, CNOT prepara uno stato di Bell: non due stati individuali
    // separabili.
    CNOT(qs[0],qs[1]);
    // La prima misura è casuale, ma condiziona lo stato dell'altro qubit allo stesso
    // esito.
    let a = MResetZ(qs[0]);
    let b = MResetZ(qs[1]);
    // Solo [Zero, Zero] e [One, One] sono possibili, ciascuno con probabilità 1/2.
    return [a,b];
}

// ESECUZIONE DI RIFERIMENTO
// [One, One]
//
// Solo [One, One] e [Zero, Zero] sono possibili, con probabilità 1/2. Ogni esito locale
// resta casuale; la coppia è correlata.
// Campione di 64 esecuzioni, seed 23: {'[One, One]': 37, '[Zero, Zero]': 27}
