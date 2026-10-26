// L14_Test_su_piu_ingressi.qs
// Un test su zero, uno e più
// Pagine: 97, 98.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// CheckZero è riservato alla diagnostica del simulatore. Il programma separa
// preparazione, trasformazione sotto test, inversione della preparazione e controllo
// finale. Eliminando una Z, l’ingresso più diventa meno, e la H di lettura lo porta a
// uno. I casi zero e uno non rilevano quell’errore perché una fase globale non modifica
// lo stato fisico. Fonte per la diagnostica:
// https://learn.microsoft.com/en-us/azure/quantum/testing-debugging

import Std.Diagnostics.*;
operation Main() : Unit {
    // I casi 0, 1 e 2 selezionano rispettivamente zero, uno e più.
    for caso in 0..2 {
        use q = Qubit();
        // La preparazione del caso uno usa X. Il caso zero non richiede porte.
        if caso == 1 { X(q); }
        // Il terzo ingresso è più: permette di rilevare una fase relativa che i soli
        // stati di base non mostrano.
        if caso == 2 { H(q); }
        // Queste due Z sono la trasformazione sotto test, che dovrebbe essere
        // l’identità.
        Z(q);
        Z(q);
        // L’inversa della preparazione riconduce il risultato atteso allo stato zero.
        if caso == 2 { H(q); }
        if caso == 1 { X(q); }
        // CheckZero è diagnostica del simulatore. Legge una proprietà dello stato
        // simulato senza rappresentare una misura fisica disponibile su hardware.
        let ok = CheckZero(q);
        // Il reset rende sicuro il rilascio anche se ok è false. La diagnosi è già stata
        // conservata.
        Reset(q);
        // Il fallimento è basato sul valore letto prima del reset.
        if not ok { fail "Test fallito"; }
        Message($"ingresso {caso}: OK");
    }
}

// ESECUZIONE DI RIFERIMENTO
// ingresso 0: OK
// ingresso 1: OK
// ingresso 2: OK
// ()
//
// I tre test riescono. Togliendo una Z, i casi zero e uno passano ancora, mentre il caso
// più rileva l’errore di fase.
