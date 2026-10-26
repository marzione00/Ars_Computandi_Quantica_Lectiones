// E05_Due_Hadamard.qs
// Due Hadamard consecutive
// Pagine: 40.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// L'identità H² = I vale per ogni ingresso; il programma ne mostra il caso con ingresso
// zero. MResetZ interviene solo dopo le due porte. Una misura fra le due H cambierebbe
// il calcolo e invaliderebbe questa semplificazione.

import Std.Measurement.*;
operation Main() : Result {
    use q = Qubit();
    // Le due H sono consecutive: nessuna misura seleziona un esito fra le due porte.
    H(q);
    H(q);
    // H è la propria inversa. Il qubit è tornato a zero, quindi Zero è certo.
    return MResetZ(q);
}

// ESECUZIONE DI RIFERIMENTO
// Zero
//
// Zero è certo nel modello ideale. Prima della misura, i contributi all'ampiezza di uno
// si cancellano; quelli di zero si sommano.
