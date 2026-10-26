// L08_Ordine_delle_porte.qs
// Due ordini, due esiti in base X
// Pagine: 52.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// XH e HX indicano operatori diversi: nella notazione matriciale la trasformazione più a
// destra agisce per prima. Il programma evita l’ambiguità scrivendo direttamente
// l’ordine temporale. Il test è sensibile alla fase relativa perché la misura è
// preceduta da H.

import Std.Measurement.*;
operation Main() : Result[] {
    mutable esiti = [];
    // Il valore del flag decide l’ordine delle porte, senza misure intermedie.
    for xPrima in [true, false] {
        use q = Qubit();
        // Quando il flag è true, X precede la H comune ai due casi.
        if xPrima { X(q); }
        H(q);
        // Quando il flag è false, X segue la H. Il bersaglio è già nello stato più.
        if not xPrima { X(q); }
        // La stessa trasformazione di lettura rende confrontabili i due esperimenti.
        H(q);
        set esiti += [MResetZ(q)];
    }
    // L’ordine degli esiti segue quello dei valori [true, false] del ciclo.
    return esiti;
}

// ESECUZIONE DI RIFERIMENTO
// [One, Zero]
//
// [One, Zero] identifica lo stato meno nel primo caso e lo stato più nel secondo, grazie
// alla H finale.
