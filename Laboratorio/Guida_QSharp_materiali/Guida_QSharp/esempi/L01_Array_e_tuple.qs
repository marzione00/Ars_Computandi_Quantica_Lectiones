// L01_Array_e_tuple.qs
// Array, cicli e tuple
// Pagine: 16.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Main è una operation perché costituisce il punto di ingresso, ma il suo corpo usa
// soltanto dati e calcolo classici. L’array contiene elementi omogenei, mentre una tupla
// può riunire componenti di tipi diversi. Qui entrambi sono Int. L’iterazione su dati
// non richiede un indice. Fonte per i cicli:
// https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/expressions/iterations

operation Main() : (Int, Int) {
    // dati contiene valori Int. Gli indici, quando servono, iniziano da zero.
    let dati = [2, 4, 6];
    // mutable permette di riassegnare il nome somma. I valori dell’array restano
    // invariati.
    mutable somma = 0;
    // for visita direttamente gli elementi, come un range-based for in C++.
    for valore in dati {
        // Questa riassegnazione è calcolo classico, anche se compare dentro una
        // operation.
        set somma += valore;
    }
    // La tupla conserva sia il numero di elementi sia la somma.
    let riepilogo = (Length(dati), somma);
    // La destrutturazione assegna i due componenti ai nomi n e totale.
    let (n, totale) = riepilogo;
    return (n, totale);
}

// ESECUZIONE DI RIFERIMENTO
// (3, 12)
//
// (3, 12) contiene la lunghezza e la somma. Nessuna istruzione alloca qubit.
