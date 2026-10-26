// L07_Piu_e_meno_in_base_X.qs
// Distinguere più e meno in base X
// Pagine: 45.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Le due H hanno ruoli diversi, pur essendo la stessa porta. La prima prepara lo stato,
// la seconda sceglie la base in cui leggerlo. La preparazione con negativo=true è X
// seguita da H, quindi produce meno. Togliendo la seconda H, ciascun esperimento diventa
// casuale nella base Z.

import Std.Measurement.*;
operation Main() : Result[] {
    // L’array raccoglie dati classici di tipo Result. Il tipo viene inferito
    // dall’aggiornamento.
    mutable esiti = [];
    // false seleziona più, true seleziona meno. Il flag non è un qubit di controllo.
    for negativo in [false, true] {
        use q = Qubit();
        // Per preparare meno occorre partire da uno prima di applicare H.
        if negativo { X(q); }
        // Questa H conclude la preparazione dello stato.
        H(q);
        // Questa H appartiene alla lettura: converte la base X nella base Z.
        H(q);
        // Ogni esito viene aggiunto all’array dopo la misura con reset.
        set esiti += [MResetZ(q)];
    }
    return esiti;
}

// ESECUZIONE DI RIFERIMENTO
// [Zero, One]
//
// [Zero, One] corrisponde, nell’ordine, a più e meno. In base Z questi due stati
// avrebbero invece le stesse probabilità.
