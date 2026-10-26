// L11_Contratto_con_Adjoint.qs
// Una prova parametrica dell’inversa
// Pagine: 76.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// La funzione di prova classica equivalente potrebbe ricevere una callback. In Q# il
// tipo esplicita anche la disponibilità della variante aggiunta. Il programma controlla
// due operazioni sullo stato più. Non costituisce da solo una verifica su tutti gli
// ingressi, mentre la composizione matematica U†U = I giustifica il contratto generale.

import Std.Measurement.*;
operation Prova(
    // La caratteristica Adj fa parte del contratto del parametro. Il corpo può
    // usarla senza conoscere op.
    op : (Qubit => Unit is Adj)
) : Result {
    use q = Qubit();
    // La prova parte da una sovrapposizione, non dal solo stato zero.
    H(q);
    // op identifica un valore chiamabile. Qui viene applicato al qubit.
    op(q);
    // Adjoint richiede l’inversa dell’operazione ricevuta come argomento.
    Adjoint op(q);
    // La H finale consente di verificare con certezza il ritorno allo stato più.
    H(q);
    return MResetZ(q);
}
operation Main() : (Result, Result) {
    // X e H vengono passate senza parentesi: il parametro riceve le operazioni, non
    // il risultato delle chiamate.
    return (Prova(X), Prova(H));
}

// ESECUZIONE DI RIFERIMENTO
// (Zero, Zero)
//
// Dopo op e Adjoint op, il qubit torna nello stato più; la H finale lo porta nello stato
// zero. Le due misure restituiscono (Zero, Zero).
