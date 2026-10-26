// E26_Misura_intermedia.qs
// L’effetto di una misura intermedia
// Pagine: 94.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Questo errore non impedisce la compilazione o il rilascio. Cambia la distribuzione del
// risultato rispetto alla specifica H seguita da H. La prima misura seleziona zero o
// uno, e la seconda H produce in entrambi i casi probabilità uguali in Z. Non usare la
// variabile r non ricostruisce la coerenza perduta. La correzione consiste
// nell’eliminare l’intera istruzione let r = M(q), lasciando la misura soltanto al
// termine del calcolo. Il campione osservato contiene 31 Zero e 33 One su 64 esecuzioni,
// con seed 23.

import Std.Measurement.*;
operation Main() : Result {
    use q = Qubit();
    // Senza una misura intermedia, due H consecutive dovrebbero riportare il qubit a
    // zero.
    H(q);
    // Il dato r non viene usato, ma M ha già modificato lo stato. Ignorare r non
    // annulla la misura.
    let r = M(q);
    // La seconda H riceve zero o uno, non la sovrapposizione coerente lasciata dalla
    // prima.
    H(q);
    // Entrambi gli esiti hanno probabilità un mezzo. Togliendo la misura intermedia,
    // Zero torna certo.
    return MResetZ(q);
}

// ESECUZIONE DI RIFERIMENTO
// Zero
//
// Zero e One hanno probabilità un mezzo. Rimuovendo la misura intermedia, Zero torna
// certo.
// Campione di 64 esecuzioni, seed 23: {'Zero': 31, 'One': 33}
