// E21_Verifica_dello_stato.qs
// CheckZero: verificare prima del reset
// Pagine: 89.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// CheckZero è un'operation diagnostica che restituisce Bool; non una misura che produce
// Result. Come le altre primitive diagnostiche, dipende dall'accesso allo stato interno
// del simulatore. Il controllo deve precedere Reset: una postcondizione verificata dopo
// un'azione che la forza a essere vera non prova la correttezza della trasformazione
// precedente.

import Std.Diagnostics.*;
operation Main() : Bool {
    use q = Qubit();
    H(q);
    H(q);
    // Controlliamo lo stato prima di Reset: dopo il ripristino il test non
    // verificherebbe più le due H.
    let ok = CheckZero(q);
    // Reset prepara il rilascio anche se una modifica del circuito fa fallire il
    // controllo; non cambia il Bool già salvato.
    Reset(q);
    // ok è un Bool diagnostico: true e false non sono i valori Zero e One del tipo
    // Result.
    return ok;
}

// ESECUZIONE DI RIFERIMENTO
// true
//
// true conferma che il qubit è in zero. Bool è distinto da Result; eseguire il controllo
// dopo Reset verificherebbe solo il ripristino.
