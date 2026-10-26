// E18_Calcolo_e_inversione.qs
// Calcolo e inversione con within e apply
// Pagine: 84.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// L'ordine temporale è U, V, U inversa; il prodotto che agisce sul ket si scrive invece
// U inversa per V per U. All'uscita dal costrutto, il registro è meno zero: la H
// successiva sul dato produce uno zero. Il codice dentro within deve supportare
// l'inversione. Il costrutto non è un reset automatico.

import Std.Measurement.*;
operation Main() : Result[] {
    use qs = Qubit[2];
    H(qs[0]);
    // Q# eseguirà questo blocco e, dopo apply, ne eseguirà automaticamente
    // l'inversa.
    within {
        CNOT(qs[0],qs[1]);
    } apply {
        // La Z sull'ausiliario cambia la fase relativa del registro congiunto.
        Z(qs[1]);
    }
    // Qui è già avvenuta la CNOT inversa: l'ausiliario è zero, il dato è nello stato
    // meno.
    H(qs[0]);
    let a = MResetZ(qs[0]);
    let b = MResetZ(qs[1]);
    // La H finale rende la fase osservabile: One sul dato, Zero sull'ausiliario.
    return [a,b];
}

// ESECUZIONE DI RIFERIMENTO
// [One, Zero]
//
// [One, Zero] è certo: dato in uno, ausiliario in zero.
