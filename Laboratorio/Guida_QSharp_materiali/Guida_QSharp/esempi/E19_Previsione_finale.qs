// E19_Previsione_finale.qs
// La stessa sequenza scritta porta per porta
// Pagine: 85.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// L'esercizio confronta un costrutto del linguaggio con la sua espansione in porte. La
// soluzione, inclusa la variante senza Z, si trova nella slide 86.

import Std.Measurement.*;
operation Main() : Result[] {
    use qs = Qubit[2];
    H(qs[0]);
    // Dopo H sul primo qubit, CNOT prepara la sovrapposizione coerente di zero zero
    // e uno uno.
    CNOT(qs[0],qs[1]);
    // La fase cambia soltanto nella componente uno uno. Togliendo questa riga cambia
    // il risultato finale.
    Z(qs[1]);
    // La seconda CNOT rende fattorizzabile lo stato: il dato è nello stato meno e
    // l’ausiliario nello stato zero.
    CNOT(qs[0],qs[1]);
    // H trasforma il dato da meno a uno. Senza la Z, lo riporterebbe invece a zero.
    H(qs[0]);
    let a = MResetZ(qs[0]);
    let b = MResetZ(qs[1]);
    // Ordine dei risultati: dato, ausiliario. Con Z, la coppia [One, Zero] è certa.
    return [a,b];
}

// ESECUZIONE DI RIFERIMENTO
// [One, Zero]
//
// Con Z: [One, Zero] certo. Senza Z, semplificare prima le CNOT e poi le H.
