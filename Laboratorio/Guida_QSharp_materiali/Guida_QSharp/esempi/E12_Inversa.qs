// E12_Inversa.qs
// Adjoint e rotazione inversa
// Pagine: 67.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Adjoint è un funtore del linguaggio e richiede la caratteristica Adj. Non genera
// l'inversa di una misura o di un reset. Nelle definizioni proprie il supporto va
// dichiarato e implementato o generato ove consentito.

import Std.Math.*;
import Std.Measurement.*;
operation Main() : Result {
    let theta = PI()/3.0;
    use q = Qubit();
    Ry(theta,q);
    // Adjoint inverte Ry mantenendo lo stesso argomento theta; non bisogna negarlo
    // una seconda volta.
    Adjoint Ry(theta,q);
    // Le due rotazioni si annullano coerentemente. Zero è certo per questo ingresso.
    return MResetZ(q);
}

// ESECUZIONE DI RIFERIMENTO
// Zero
//
// Zero è certo: Adjoint Ry(theta, q) equivale a Ry(-theta, q). Le rotazioni si annullano
// senza misura intermedia.
