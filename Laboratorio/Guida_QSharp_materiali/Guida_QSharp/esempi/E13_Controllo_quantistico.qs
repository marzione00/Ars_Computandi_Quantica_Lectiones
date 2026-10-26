// E13_Controllo_quantistico.qs
// CNOT e Controlled X
// Pagine: 69.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Il primo argomento di Controlled X è un array con il solo controllo; qs[1] resta
// l'argomento originario di X, cioè il bersaglio. Nessuna misura governa la porta.
// L'equivalenza con CNOT riguarda la trasformazione coerente, non soltanto la
// distribuzione degli esiti mostrata.

import Std.Measurement.*;
operation Main() : Result[] {
    use qs = Qubit[2];
    H(qs[0]);
    // L’array contiene i controlli e l’ultimo argomento è il bersaglio. La porta
    // agisce senza misurare il controllo.
    Controlled X([qs[0]],qs[1]);
    // Con un solo controllo, Controlled X coincide con CNOT: qui ha preparato uno
    // stato di Bell.
    let a = MResetZ(qs[0]);
    let b = MResetZ(qs[1]);
    // L'ordine restituito è controllo, bersaglio; i due esiti concordano.
    return [a,b];
}

// ESECUZIONE DI RIFERIMENTO
// [One, One]
//
// Il circuito prepara lo stato di Bell. Le coppie [One, One] e [Zero, Zero] hanno
// probabilità 1/2. Le misure avvengono dopo la porta controllata.
// Campione di 64 esecuzioni, seed 23: {'[One, One]': 37, '[Zero, Zero]': 27}
