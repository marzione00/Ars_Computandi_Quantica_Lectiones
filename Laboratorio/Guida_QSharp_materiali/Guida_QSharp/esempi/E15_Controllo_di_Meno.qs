// E15_Controllo_di_Meno.qs
// La variante controllata di Meno
// Pagine: 72.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Il primo qubit viene preparato in uno, quindi la variante controllata applica Meno al
// bersaglio inizialmente in zero. Il bersaglio diventa meno e la H successiva lo porta
// in uno. Le due misure con reset danno [One, One] con certezza nel modello ideale. Il
// controllo usato qui è uno stato di base, scelto per isolare il contratto della
// chiamata. Controlled non misura il controllo e rimane definito anche su una
// sovrapposizione, come negli esempi precedenti. Il primo argomento è un array di
// controlli, il secondo è l’argomento originario di Meno. Fonte:
// https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/expressions/functorapplication

import Std.Measurement.*;
operation Meno(q : Qubit) : Unit
// Ctl consente di ottenere la variante controllata senza riscrivere il corpo.
is Adj + Ctl {
    X(q);
    H(q);
}
operation Main() : Result[] {
    use qs = Qubit[2];
    // Questo esempio prepara il controllo nello stato uno, senza misurarlo.
    X(qs[0]);
    // Il primo argomento è l’array dei controlli. Il secondo è il bersaglio passato
    // a Meno.
    Controlled Meno([qs[0]], qs[1]);
    // Meno ha preparato meno sul bersaglio. H lo converte nello stato uno.
    H(qs[1]);
    // Le misure avvengono solo dopo la trasformazione controllata e conservano gli
    // esiti prima del reset.
    let c = MResetZ(qs[0]);
    let t = MResetZ(qs[1]);
    // L’array restituito fissa l’ordine logico: controllo, poi bersaglio.
    return [c, t];
}

// ESECUZIONE DI RIFERIMENTO
// [One, One]
//
// La H finale trasforma meno in uno. Il controllo resta uno e non viene misurato prima
// della chiamata. Gli esiti sono [controllo, bersaglio].
