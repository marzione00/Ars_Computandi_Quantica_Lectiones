// F01_Chiamata_vietata.qs
// Le function non possono chiamare operation
// Pagine: 90.
// ESEMPIO INTENZIONALMENTE ERRATO. Il fallimento è parte del test.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Il file contiene un errore intenzionale. Il compilatore segnala
// Qdk.Qsc.CallableLimits.OpCall perché X compare nel corpo di una function. Ricevere un
// parametro Qubit non autorizza una function a invocare operation. Il file viene
// rifiutato prima di eseguire Main. La correzione consiste nel dichiarare Inverti come
// operation, come mostra E22_Chiamata_corretta.qs.

// Errore intenzionale: questa dichiarazione rende Inverti una function.
function Inverti(q:Qubit):Unit {
    // X è un’operation. Una function non può chiamarla, anche se riceve un Qubit.
    X(q);
}
// Il compilatore rifiuta il file prima di eseguire Main.
operation Main() : Unit {
    use q = Qubit();
    Inverti(q);
    Reset(q);
}

// DIAGNOSTICA ATTESA
// functions cannot call operations
//
// Sostituire function con operation nella dichiarazione di Inverti.
