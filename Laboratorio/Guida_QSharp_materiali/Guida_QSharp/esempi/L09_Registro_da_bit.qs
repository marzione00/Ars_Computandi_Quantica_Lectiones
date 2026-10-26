// L09_Registro_da_bit.qs
// Preparare un registro da bit classici
// Pagine: 56.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// La stringa logica di questo esempio segue qs[0], qs[1], qs[2]. Il risultato 110 è
// volutamente non palindromo, per rendere evidente un’eventuale inversione dell’ordine.
// Un ordinamento per peso numerico richiederebbe una convenzione aggiuntiva, che qui non
// è necessaria.

import Std.Measurement.*;
operation Main() : Result[] {
    // Il dato classico specifica uno stato della base computazionale.
    let bits = [true, true, false];
    // L’allocazione crea tanti qubit quanti sono i bit da rappresentare, tutti
    // inizialmente zero.
    use qs = Qubit[Length(bits)];
    for i in 0..Length(bits)-1 {
        // L’if legge un Bool noto. Ogni X cambia soltanto il qubit selezionato.
        if bits[i] { X(qs[i]); }
    }
    mutable esiti = [];
    // L’iterazione segue l’ordine del registro qs.
    for q in qs {
        // La misura restituisce un Result e ripristina il singolo qubit.
        set esiti += [MResetZ(q)];
    }
    return esiti;
}

// ESECUZIONE DI RIFERIMENTO
// [One, One, Zero]
//
// [One, One, Zero] significa qs[0] = 1, qs[1] = 1, qs[2] = 0. Qui la sequenza di bit non
// viene interpretata come un intero.
