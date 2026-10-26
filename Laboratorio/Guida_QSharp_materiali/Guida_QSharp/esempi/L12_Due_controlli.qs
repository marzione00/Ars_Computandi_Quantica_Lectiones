// L12_Due_controlli.qs
// Controlled con due controlli
// Pagine: 73, 74.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Con due controlli, Controlled X realizza una porta di Toffoli. Le quattro preparazioni
// di base permettono di verificarne l’azione classica reversibile. La linearità ne
// estende l’azione agli stati in sovrapposizione. Main chiama Prova per ciascuna coppia
// booleana.

import Std.Measurement.*;
// a e b sono dati classici con cui prepariamo i casi di prova.
operation Prova(a : Bool, b : Bool)
: Result {
    use qs = Qubit[3];
    // La preparazione porta il primo controllo a uno soltanto se a è true.
    if a { X(qs[0]); }
    // Il secondo controllo viene preparato indipendentemente dal primo.
    if b { X(qs[1]); }
    // Controlled usa un array di qubit. Non misura i controlli e non applica uno XOR
    // dei loro valori.
    Controlled X([qs[0], qs[1]], qs[2]);
    // Il bersaglio inizialmente zero rivela se la X controllata ha agito.
    let r = MResetZ(qs[2]);
    // I controlli vengono ripristinati prima del rilascio. Questo reset avviene dopo
    // la prova.
    Reset(qs[0]);
    Reset(qs[1]);
    return r;
}
operation Main() : Unit {
    // Il programma visita esplicitamente le quattro coppie booleane.
    for (a, b) in [(false, false),
                   (false, true),
                   (true, false),
                   (true, true)] {
        let r = Prova(a, b);
        // Il terminale riporta i dati di preparazione e il Result del bersaglio.
        Message($"{a}, {b}: {r}");
    }
}

// ESECUZIONE DI RIFERIMENTO
// false, false: Zero
// false, true: Zero
// true, false: Zero
// true, true: One
// ()
//
// La tabella delle quattro preparazioni verifica la congiunzione dei controlli. La
// stessa operazione è definita anche su sovrapposizioni.
