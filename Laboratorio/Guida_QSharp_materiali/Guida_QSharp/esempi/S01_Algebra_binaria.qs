// S01_Algebra_binaria.qs
// XOR e prodotto scalare binario
// Pagine: 129, 130.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Le funzioni elaborano valori classici. XOR realizza la somma in GF(2), AND il prodotto
// componente per componente. Parita completa il prodotto scalare. Tutti i vettori si
// leggono nell’ordine dei bit 0, 1, 2. Fonte Q#:
// https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/statements/variabledeclarationsandreassignments

// CALCOLO CLASSICO. Estrae il bit nella posizione i senza usare qubit.
function Bit(v : Int, i : Int) : Int {
    return (v >>> i) &&& 1;
}
// Stampa da bit 0 a bit n-1. Questa convenzione coincide con l’ordine x[0],
// x[1], x[2] delle slide, non con la scrittura posizionale usuale di un intero.
function Testo(v : Int, n : Int) : String {
    mutable testo = "";
    for i in 0..n - 1 {
        set testo += $"{Bit(v, i)}";
    }
    return testo;
}
// Il prodotto scalare binario di a e b è la parità dei bit di a AND b.
function Parita(v : Int, n : Int) : Int {
    mutable p = 0;
    for i in 0..n - 1 {
        set p = p ^^^ Bit(v, i);
    }
    return p;
}
operation Main() : Unit {
    // Il valore intero 2 rappresenta 010, il valore 5 rappresenta 101. Gli interi
    // servono soltanto come codifica compatta.
    let a = 2;
    let b = 5;
    Message($"a={Testo(a, 3)}, b={Testo(b, 3)}");
    Message($"a XOR b = {Testo(a ^^^ b, 3)}");
    Message($"a.b mod 2 = {Parita(a &&& b, 3)}");
    Message($"b.b mod 2 = {Parita(b &&& b, 3)}");
}

// ESECUZIONE DI RIFERIMENTO
// a=010, b=101
// a XOR b = 111
// a.b mod 2 = 0
// b.b mod 2 = 0
// ()
//
// Il testo segue l’ordine degli indici: a=010, b=101. Anche b·b vale zero, perché 1+1 è
// zero modulo due.
