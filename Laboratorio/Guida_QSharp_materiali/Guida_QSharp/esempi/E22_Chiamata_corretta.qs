// E22_Chiamata_corretta.qs
// Le function non possono chiamare operation
// Pagine: 90.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Inverti è dichiarata operation e può quindi chiamare X. Main alloca un qubit nello
// stato zero, richiama Inverti e ripristina la risorsa con Reset prima del rilascio. Il
// programma termina restituendo Unit, visualizzato come (). La variante
// F01_Chiamata_vietata.qs mostra invece la chiamata non ammessa quando Inverti è
// dichiarata function.

// La dichiarazione operation consente di chiamare X.
operation Inverti(q:Qubit):Unit {
    X(q);
}
operation Main() : Unit {
    use q = Qubit();
    // Inverti modifica lo stato del qubit ricevuto, da zero a uno.
    Inverti(q);
    // Il reset riporta la risorsa a zero prima del rilascio.
    Reset(q);
}

// ESECUZIONE DI RIFERIMENTO
// ()
//
// Inverti è ora un’operation. Il programma ripristina il qubit e termina restituendo
// Unit.
