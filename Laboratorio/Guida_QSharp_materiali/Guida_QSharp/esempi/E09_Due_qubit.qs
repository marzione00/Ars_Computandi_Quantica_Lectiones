// E09_Due_qubit.qs
// Due qubit indipendenti
// Pagine: 57.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Le porte locali producono il prodotto di due stati più, con quattro ampiezze uguali a
// un mezzo. Le probabilità congiunte fattorizzano in quelle dei singoli qubit. In questo
// esempio gli esiti delle due chiamate a MResetZ sono statisticamente indipendenti.

import Std.Measurement.*;
operation Main() : Result[] {
    use qs = Qubit[2];
    // Le porte locali preparano uno stato prodotto: i due risultati di misura
    // saranno indipendenti.
    H(qs[0]);
    H(qs[1]);
    // Ogni chiamata conserva l'esito del proprio qubit e lo riporta a zero.
    let a = MResetZ(qs[0]);
    let b = MResetZ(qs[1]);
    // Convenzione esplicita: prima l'esito di qs[0], poi quello di qs[1].
    return [a,b];
}

// ESECUZIONE DI RIFERIMENTO
// [One, Zero]
//
// [One, Zero] significa One sul primo qubit e Zero sul secondo. Le quattro coppie hanno
// tutte probabilità 1/4: i risultati sono indipendenti.
// Campione di 64 esecuzioni, seed 23: {'[One, Zero]': 17, '[One, One]': 20, '[Zero, One]': 13, '[Zero, Zero]': 14}
