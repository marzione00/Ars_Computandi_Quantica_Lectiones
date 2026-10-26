// E06_Ripristino_intermedio.qs
// Un reset fra due Hadamard
// Pagine: 41.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// La trasformazione complessiva non è H². Reset porta a zero qualunque ingresso e non
// conserva le ampiezze necessarie alla cancellazione coerente.

import Std.Measurement.*;
operation Main() : Result {
    use q = Qubit();
    H(q);
    // Reset interrompe l'evoluzione coerente. La H successiva riceve zero, non la
    // sovrapposizione precedente.
    Reset(q);
    H(q);
    // Entrambi gli esiti hanno probabilità 1/2: le due H separate dal reset non si
    // annullano.
    return MResetZ(q);
}

// ESECUZIONE DI RIFERIMENTO
// Zero
//
// Zero ha probabilità 1/2; senza Reset sarebbe certo.
// Campione di 64 esecuzioni, seed 23: {'Zero': 31, 'One': 33}
