// L13_Precondizioni_classiche.qs
// Una precondizione prima del calcolo
// Pagine: 96.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// I controlli su lunghezze e parametri appartengono al calcolo classico. La
// precondizione evita di interpretare dati non conformi al contratto. Per vedere il ramo
// di errore, togli un elemento al secondo array in Main. Il programma deve fallire prima
// di eseguire il ciclo. Questa funzione sarà utile per esprimere i vincoli di Simon.

function ParitaComune(
    a : Bool[], b : Bool[]
) : Bool {
    // La precondizione viene controllata prima di indicizzare gli array.
    if Length(a) != Length(b) {
        // fail interrompe il programma. Il testo descrive la causa, invece di lasciare
        // emergere un errore di indice.
        fail "Lunghezze diverse";
    }
    mutable p = false;
    for i in 0..Length(a)-1 {
        // and calcola il prodotto dei due bit, != accumula la somma modulo due.
        set p = p != (a[i] and b[i]);
    }
    return p;
}
operation Main() : Bool {
    // Il caso di prova rispetta la precondizione e ha prodotto scalare uguale a uno.
    return ParitaComune([true, true],
                        [false, true]);
}

// ESECUZIONE DI RIFERIMENTO
// true
//
// Il risultato è true: solo il secondo prodotto vale uno. Un ingresso di lunghezza
// diversa arresta il calcolo con un messaggio esplicito.
