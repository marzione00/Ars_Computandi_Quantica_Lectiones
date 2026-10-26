// E16_Operazione_come_argomento.qs
// Un’operazione come argomento
// Pagine: 75.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Il parametro op ha tipo Qubit => Unit: è un valore chiamabile che accetta un
// riferimento a un qubit e restituisce Unit. Main passa X, non X(q), perché il secondo
// produrrebbe il risultato della chiamata. DueVolte non conosce quale operazione
// riceverà. La proprietà X² = I giustifica il risultato di questo esempio, ma due
// applicazioni di un’operazione arbitraria non si annullano. Il tipo del parametro non
// richiede Adj o Ctl: il corpo si limita a invocare op. In C++ questo uso ricorda una
// callback; la firma Q# precisa inoltre che il valore passato è un’operation. Fonte:
// https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/typesystem/operationsandfunctions

import Std.Measurement.*;
operation DueVolte(
    // op è un’operation utilizzabile come valore; il tipo specifica l’argomento
    // Qubit e il ritorno Unit.
    op : (Qubit => Unit), q : Qubit
) : Unit {
    // Le due invocazioni agiscono sulla stessa risorsa. La procedura non alloca
    // altri qubit.
    op(q);
    op(q);
}
operation Main() : Result {
    use q = Qubit();
    // Passiamo X come valore chiamabile, senza applicarla qui a q.
    DueVolte(X, q);
    // Per la scelta op = X, due chiamate si annullano. La proprietà non vale per
    // ogni operation.
    return MResetZ(q);
}

// ESECUZIONE DI RIFERIMENTO
// Zero
//
// Main passa X, senza chiamarla. DueVolte esegue le due chiamate: X² = I, quindi la
// misura restituisce Zero.
