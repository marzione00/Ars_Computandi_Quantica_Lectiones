// E14_Inversa_di_Meno.qs
// Adjoint applicato a Meno
// Pagine: 71.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Meno applica X e poi H, dunque il suo operatore è HX. L’operatore aggiunto è XH:
// nell’ordine temporale si esegue prima H, poi X. La composizione (XH)(HX) è l’identità
// su qualunque ingresso, non soltanto sullo zero allocato dal programma. La misura
// finale verifica l’esito previsto per questo ingresso; l’identità generale deriva dalla
// composizione degli operatori. MResetZ prepara infine il rilascio. Fonte:
// https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/expressions/functorapplication

import Std.Measurement.*;
operation Meno(q : Qubit) : Unit
// Le caratteristiche Adj e Ctl dichiarano il supporto per le varianti inversa e
// controllata della sequenza.
is Adj + Ctl {
    X(q);
    H(q);
}
operation Main() : Result {
    use q = Qubit();
    // Da zero, X seguita da H prepara lo stato meno.
    Meno(q);
    // Il compilatore inverte la sequenza: prima H, poi X. Non basta ripetere Meno.
    Adjoint Meno(q);
    // Il qubit è già tornato in zero. MResetZ restituisce Zero e prepara il
    // rilascio.
    return MResetZ(q);
}

// ESECUZIONE DI RIFERIMENTO
// Zero
//
// Zero è certo. Meno applica X, poi H; la sua inversa applica H, poi X. Il qubit torna
// allo stato iniziale senza misure intermedie.
