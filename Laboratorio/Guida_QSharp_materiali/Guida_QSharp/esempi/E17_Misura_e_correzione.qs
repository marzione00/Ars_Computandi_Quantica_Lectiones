// E17_Misura_e_correzione.qs
// Correzione condizionata all'esito
// Pagine: 79.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// M lascia il qubit nello stato di base selezionato. Il confronto r == One produce il
// Bool che governa if: X serve soltanto nel ramo One. La correzione porta entrambi i
// rami a zero, ma non ricostruisce la coerenza precedente alla misura. Il primo esito è
// casuale; l'ultimo è deterministico.

import Std.Measurement.*;
operation Main() : Result {
    use q = Qubit();
    H(q);
    // M produce un dato classico e lascia il qubit nello stato di base
    // corrispondente.
    let r = M(q);
    // if dipende dal Result già ottenuto, non controlla coerentemente un qubit in
    // sovrapposizione.
    if r == One {
        X(q);
    }
    // Entrambi i rami arrivano a zero. La correzione non recupera la sovrapposizione
    // iniziale.
    return MResetZ(q);
}

// ESECUZIONE DI RIFERIMENTO
// Zero
//
// La misura finale dà sempre Zero, benché r sia casuale. Entrambi i rami terminano nello
// stato zero. La sovrapposizione iniziale è perduta.
