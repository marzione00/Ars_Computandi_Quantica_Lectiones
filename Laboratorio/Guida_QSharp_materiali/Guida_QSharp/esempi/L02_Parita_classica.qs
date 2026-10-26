// L02_Parita_classica.qs
// Una funzione per la parità
// Pagine: 17.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// La parità vale true se il numero di elementi true è dispari. Il caso dell’array vuoto
// restituisce false, coerentemente con la somma vuota. Questa funzione prepara il
// successivo uso delle somme modulo due negli algoritmi. Prova anche [true, true, true]
// e prevedi il risultato prima dell’esecuzione.

// La firma descrive una trasformazione di dati classici, senza accesso a
// operazioni quantistiche.
function Parita(bits : Bool[]) : Bool {
    // L’accumulatore rappresenta la parità del prefisso già visitato.
    mutable dispari = false;
    for bit in bits {
        // != è vero quando i due operandi sono diversi, quindi coincide con lo XOR
        // booleano.
        set dispari = dispari != bit;
    }
    return dispari;
}
operation Main() : (Bool, Bool) {
    // Due true si compensano nella somma modulo due.
    return (Parita([true, true]),
            // Gli elementi false lasciano invariato l’accumulatore.
            Parita([true, false, false]));
}

// ESECUZIONE DI RIFERIMENTO
// (false, true)
//
// (false, true) distingue due bit a uno da un solo bit a uno.
