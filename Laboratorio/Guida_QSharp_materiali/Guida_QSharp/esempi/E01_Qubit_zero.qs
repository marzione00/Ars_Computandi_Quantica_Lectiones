// E01_Qubit_zero.qs
// Il primo qubit
// Pagine: 13.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// L'esempio introduce insieme i due livelli: Qubit identifica una risorsa quantistica,
// Result è un dato classico. MResetZ conserva l'esito precedente al ripristino. Ogni
// file .qs è autonomo: aprirlo in Visual Studio Code con l'estensione Microsoft QDK e
// scegliere Run sopra Main, nel profilo Unrestricted. Non raccogliere più Main nello
// stesso progetto. Run esegue una volta; Histogram ripete l'intero programma. I riquadri
// di terminale sono trascrizioni degli output verificati sul simulatore QDK 1.33.1, non
// schermate dell'editor. Il valore restituito da Main viene mostrato senza richiedere
// Message; DumpMachine produce invece una stampa diagnostica. L'indaco identifica porte
// e controllo quantistico, l'ocra misura e reset, il verde petrolio il calcolo classico
// e il malva la diagnostica del simulatore.

import Std.Measurement.*;
operation Main() : Result {
    // La nuova risorsa parte da zero. q è un riferimento: non contiene ampiezze
    // leggibili.
    use q = Qubit();
    // MResetZ conserva l'esito della misura, poi ripristina il qubit prima del
    // rilascio.
    return MResetZ(q);
}

// ESECUZIONE DI RIFERIMENTO
// Zero
//
// La misura restituisce certamente Zero, perché nessuna porta ha modificato lo stato
// iniziale. Il qubit viene rilasciato alla fine dello scope.
