// B01_Parita_classica.qs
// La parità di una selezione di bit
// Pagine: 119.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Questo laboratorio classico fissa la specifica f_s(x) = x·s modulo 2 prima di
// costruire il circuito. Gli operatori su Int hanno una definizione bit a bit, che sui
// valori zero e uno produce il risultato desiderato. In C++ gli operatori corrispondenti
// sono & e ^. La tabella è un riferimento per i test successivi. Fonte:
// https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm

// Precondizione: x e s hanno la stessa lunghezza e ogni elemento vale 0 oppure
// 1. La funzione non alloca qubit e non chiama operazioni.
function Parita(x : Int[], s : Int[]) : Int {
    // p accumula la parità dei prodotti già esaminati. Si parte da zero.
    mutable p = 0;
    for i in 0 .. Length(x) - 1 {
        // &&& calcola AND fra interi. ^^^ calcola XOR: su bit coincide con la somma
        // modulo 2.
        set p = p ^^^ (x[i] &&& s[i]);
    }
    return p;
}
operation Main() : Int[] {
    // Per s = [1, 0, 1], Main costruisce la tabella della parità fra il primo e il
    // terzo bit. Questa è una verifica classica, non il risolutore quantistico.
    let s = [1, 0, 1];
    mutable valori = [];
    // I cicli annidati enumerano 000, 001, 010, 011, 100, 101, 110, 111. La
    // posizione 0 è stampata a sinistra.
    for a in 0 .. 1 {
        for b in 0 .. 1 {
            for c in 0 .. 1 {
                set valori += [Parita([a,b,c], s)];
            }
        }
    }
    // L’operazione Main restituisce la tabella completa come array di interi. In
    // questo esempio il suo corpo svolge soltanto calcolo classico.
    return valori;
}

// ESECUZIONE DI RIFERIMENTO
// [0, 1, 0, 1, 1, 0, 1, 0]
//
// Le otto posizioni corrispondono agli ingressi da 000 a 111. Per s = 101 conta soltanto
// lo XOR fra il primo e il terzo bit.
