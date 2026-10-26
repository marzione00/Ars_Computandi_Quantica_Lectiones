// F02_Rilascio_non_valido.qs
// Il rilascio di un qubit ancora in uno
// Pagine: 91.
// ESEMPIO INTENZIONALMENTE ERRATO. Il fallimento è parte del test.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Il file contiene un errore intenzionale. Il programma supera il controllo statico, ma
// X lascia il qubit nello stato uno: il runtime non può rilasciarlo alla fine dello
// scope e segnala Qdk.Qsc.Eval.ReleasedQubitNotZero. Il qubit deve essere riportato a
// zero prima del rilascio. La variante E23_Rilascio_corretto.qs aggiunge Reset per
// soddisfare questo requisito.

operation Main() : Unit {
    // use alloca in zero e lega la durata del qubit allo scope.
    use q = Qubit();
    // X lascia il qubit in uno. Il rilascio alla fine dello scope fallirà.
    X(q);
}

// DIAGNOSTICA ATTESA
// Qubit0 released while not in |0⟩ state
//
// Inserire Reset(q) prima della fine dello scope.
