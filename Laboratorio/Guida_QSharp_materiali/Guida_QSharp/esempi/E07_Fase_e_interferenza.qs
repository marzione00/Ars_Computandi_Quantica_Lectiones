// E07_Fase_e_interferenza.qs
// La fase relativa nella misura finale
// Pagine: 44.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// La sequenza H, Z, H equivale a X su qualunque stato, ma questo programma verifica
// soltanto l'ingresso zero. Il percorso dello stato è zero, più, meno, uno; non si
// eseguono misure fra le porte. La fase relativa introdotta da Z determina il risultato
// finale.

import Std.Measurement.*;
operation Main() : Result {
    use q = Qubit();
    H(q);
    // Z cambia la fase relativa dello stato preparato, ma lascia invariate le
    // probabilità nella base Z.
    Z(q);
    // H rende distinguibile quella fase: lo stato meno viene trasformato in uno.
    H(q);
    // L'esito One è certo; il reset finale prepara soltanto il rilascio della
    // risorsa.
    return MResetZ(q);
}

// ESECUZIONE DI RIFERIMENTO
// One
//
// One è certo. Senza Z si otterrebbe Zero: l'ultima H distingue stati che, misurati
// direttamente in Z, avrebbero le stesse probabilità.
