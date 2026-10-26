// E02_Una_funzione.qs
// Firme e chiamate di funzione
// Pagine: 15.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Un’operation non coincide necessariamente con una porta quantistica. Quadrato è una
// function; Main è un’operation il cui corpo, in questo esempio, usa soltanto dati
// classici.

// Calcolo classico: questa function riceve e restituisce un Int; non può
// chiamare operation.
function Quadrato(n : Int) : Int {
    return n * n;
}
// Main può essere un'operation anche senza allocare qubit o applicare porte.
operation Main() : Int {
    return Quadrato(4);
}

// ESECUZIONE DI RIFERIMENTO
// 16
//
// Quadrato(4) restituisce 16. Una function può chiamare altre function, ma non
// operation; Main può chiamare entrambe.
