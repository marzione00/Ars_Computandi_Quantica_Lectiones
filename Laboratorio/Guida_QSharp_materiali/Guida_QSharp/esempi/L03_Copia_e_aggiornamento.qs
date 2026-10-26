// L03_Copia_e_aggiornamento.qs
// Aggiornare un array senza alias
// Pagine: 18.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// La semantica degli array è per valore. L’implementazione può evitare copie fisiche
// inutili, ma ciò non altera il comportamento del programma. Il confronto con C++
// riguarda gli effetti osservabili, non una particolare strategia di allocazione. Prova
// a cambiare l’indice 1 in 0. Fonte:
// https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/expressions/copyandupdateexpressions

operation Main() : (Int[], Int[]) {
    // Il valore iniziale è un array di tre interi.
    let iniziale = [0, 0, 0];
    // L’assegnazione trasferisce il valore dell’array, non introduce un alias
    // modificabile visibile nel linguaggio.
    mutable modificato = iniziale;
    // w/= esprime copia e aggiornamento, seguiti dalla riassegnazione. Il primo
    // array resta [0, 0, 0].
    set modificato w/= 1 <- 7;
    // Restituiamo entrambi i valori per rendere osservabile la distinzione.
    return (iniziale, modificato);
}

// ESECUZIONE DI RIFERIMENTO
// ([0, 0, 0], [0, 7, 0])
//
// Solo l’elemento di indice 1 del secondo array diventa 7. Questo comportamento non è
// quello di due puntatori C++ alla stessa memoria.
