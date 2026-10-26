// L05_Due_misure_consecutive.qs
// Due misure consecutive dello stesso qubit
// Pagine: 36.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// La casualità della prima misura non rende indipendenti tutte le letture successive.
// Senza trasformazioni intermedie, ripetere la misura nella stessa base riproduce il
// primo risultato. L’esempio chiarisce perché il ciclo di conteggio deve includere la
// preparazione dello stato a ogni prova.

import Std.Measurement.*;
operation Main()
: (Result, Result, Bool) {
    use q = Qubit();
    // La sovrapposizione viene preparata una sola volta.
    H(q);
    // La prima misura proietta il qubit in uno stato della base Z.
    let prima = M(q);
    // La seconda misura usa la stessa base. Il reset avviene dopo aver prodotto il
    // secondo esito.
    let seconda = MResetZ(q);
    // L’uguaglianza tra risultati è un confronto fra dati classici.
    return (prima, seconda,
            prima == seconda);
}

// ESECUZIONE DI RIFERIMENTO
// (One, One, true)
//
// I due Result possono essere entrambi Zero oppure entrambi One. Il confronto finale dà
// sempre true nel modello ideale.
