// E04_Un_esito.qs
// Una singola misura
// Pagine: 32.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Uno shot comprende l'intera chiamata di Main: allocazione, preparazione, misura e
// rilascio. Il risultato mostrato è una realizzazione possibile. Per stimare le
// probabilità occorre ripetere questa preparazione, non limitarsi a rimisurare il qubit
// già collassato.

import Std.Measurement.*;
operation Main() : Result {
    use q = Qubit();
    // Da zero, H prepara probabilità 1/2 per ciascun esito di una misura in Z.
    H(q);
    // Il risultato è un singolo campione: un altro Run può dare l'altro esito.
    return MResetZ(q);
}

// ESECUZIONE DI RIFERIMENTO
// One
//
// Questa esecuzione ha dato One. Anche Zero ha probabilità 1/2. Per stimare la
// distribuzione occorre ripetere la preparazione e la misura.
// Campione di 64 esecuzioni, seed 23: {'One': 37, 'Zero': 27}
