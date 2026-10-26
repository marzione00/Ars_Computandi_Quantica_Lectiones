// L04_Conteggi_in_QSharp.qs
// Ripetere l’esperimento in Q#
// Pagine: 34, 35.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Il campione comprende 64 preparazioni indipendenti seguite da misura. La frequenza
// osservata di One si ottiene dividendo il secondo conteggio per 64. Cambiare il numero
// di prove richiede di aggiornare anche il totale usato nel return. Il campione di
// riferimento deriva da una singola esecuzione del simulatore con seed 23; altri
// campioni possono dare conteggi differenti.

import Std.Measurement.*;
operation Main() : (Int, Int) {
    // Una sola risorsa viene riutilizzata per tutti gli esperimenti.
    use q = Qubit();
    mutable uno = 0;
    // Il limite 64 è una scelta classica del numero di prove.
    for prova in 1..64 {
        // H prepara ogni volta lo stato più a partire dallo zero lasciato dal reset
        // precedente.
        H(q);
        // MResetZ restituisce l’esito e prepara nuovamente zero. L’if usa un dato
        // classico.
        if MResetZ(q) == One {
            // L’incremento riguarda un contatore Int, non lo stato del qubit.
            set uno += 1;
        }
    }
    // L’ordine della tupla è dichiarato: prima il numero di Zero, poi quello di One.
    return (64 - uno, uno);
}

// ESECUZIONE DI RIFERIMENTO
// (31, 33)
//
// La tupla contiene i conteggi di Zero e One, in quest’ordine. I valori oscillano fra
// campioni, mentre la probabilità teorica resta 1/2.
