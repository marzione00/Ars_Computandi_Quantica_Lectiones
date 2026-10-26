// L10_Conteggio_delle_correlazioni.qs
// Contare gli esiti concordi nello stato di Bell
// Pagine: 62.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Questo test controlla la correlazione in Z. Da solo non distingue lo stato di Bell
// dalla miscela classica di 00 e 11. La distinzione richiede anche una misura in
// un’altra base, come mostrato più avanti nella sezione dedicata al controllo coerente.
// Il campione è coerente con la concordanza prevista dal modello ideale; il singolo
// esito resta casuale.

import Std.Measurement.*;
operation Main() : Int {
    mutable concordi = 0;
    for prova in 1..32 {
        // Ogni iterazione usa una nuova coppia inizialmente in zero.
        use qs = Qubit[2];
        H(qs[0]);
        // CNOT, dopo H sul controllo, prepara lo stato di Bell.
        CNOT(qs[0], qs[1]);
        // La prima misura produce un dato classico e condiziona lo stato residuo del
        // secondo qubit.
        let a = MResetZ(qs[0]);
        let b = MResetZ(qs[1]);
        // Il confronto e il conteggio sono classici. I due esiti provengono dalla stessa
        // preparazione.
        if a == b { set concordi += 1; }
    }
    return concordi;
}

// ESECUZIONE DI RIFERIMENTO
// 32
//
// Il risultato è 32. Ogni bit preso isolatamente è casuale, ma la coppia è sempre
// concorde nella base Z.
