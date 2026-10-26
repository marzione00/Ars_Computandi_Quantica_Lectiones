// E03_Preparare_uno.qs
// Preparazione dello stato uno
// Pagine: 29.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// La precondizione della preparazione è garantita da use. La certezza dell'esito
// riguarda lo stato prima di MResetZ; il qubit viene poi riportato a zero. Una
// ripetizione di Main rialloca e riprepara la risorsa, anziché continuare dalla misura
// precedente.

import Std.Measurement.*;
operation Main() : Result {
    use q = Qubit();
    // L'ingresso è zero, quindi X prepara uno con certezza.
    X(q);
    // Si restituisce One anche se, dopo la chiamata, il qubit è già tornato a zero.
    return MResetZ(q);
}

// ESECUZIONE DI RIFERIMENTO
// One
//
// One è certo e resta il risultato restituito, anche se il qubit è già tornato a zero.
// Esito classico e stato finale vanno distinti.
