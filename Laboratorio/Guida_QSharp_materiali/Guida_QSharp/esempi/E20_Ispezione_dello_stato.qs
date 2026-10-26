// E20_Ispezione_dello_stato.qs
// DumpMachine: lo stato simulato
// Pagine: 88.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// La tabella delle ampiezze è l'output diagnostico di DumpMachine; () è invece il valore
// Unit restituito da Main. La diagnostica accede allo stato interno del simulatore senza
// eseguire una misura fisica. DumpMachine è una function che produce un effetto
// osservabile nel terminale: la categoria function non implica, dunque, assenza di ogni
// effetto osservabile.

import Std.Diagnostics.*;
operation Main() : Unit {
    use q = Qubit();
    H(q);
    // Diagnostica del simulatore, non misura: stampa le ampiezze senza produrre un
    // Result.
    DumpMachine();
    // DumpMachine non ripristina il qubit. Reset lo prepara al rilascio; Main
    // restituisce Unit, cioè ().
    Reset(q);
}

// ESECUZIONE DI RIFERIMENTO
//  Basis |        Amplitude | Probability |    Phase
//  -------------------------------------------------
//    |0⟩ |   0.7071+0.0000𝑖 |    50.0000% |   0.0000
//    |1⟩ |   0.7071+0.0000𝑖 |    50.0000% |   0.0000
// 
// ()
//
// La tabella riporta ampiezze e probabilità; () è il valore Unit di Main. L'ispezione
// non corrisponde a una misura su hardware.
