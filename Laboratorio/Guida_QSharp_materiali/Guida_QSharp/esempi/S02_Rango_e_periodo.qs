// S02_Rango_e_periodo.qs
// Rango e sostituzione all’indietro
// Pagine: 132.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// L’esempio insegna l’algebra prima del campionamento. L’inserimento mantiene una forma
// a scala, non necessariamente ridotta. Periodo ricostruisce una soluzione del sistema
// omogeneo con sostituzione all’indietro. Con una sola variabile libera la soluzione non
// nulla è unica. Il limite n<=30 del laboratorio evita problemi di codifica Int. Fonte:
// https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm

function Bit(v : Int, i : Int) : Int {
    return (v >>> i) &&& 1;
}
function Testo(v : Int, n : Int) : String {
    mutable testo = "";
    for i in 0..n - 1 {
        set testo += $"{Bit(v, i)}";
    }
    return testo;
}
function Parita(v : Int, n : Int) : Int {
    mutable p = 0;
    for i in 0..n - 1 {
        set p = p ^^^ Bit(v, i);
    }
    return p;
}
// CALCOLO CLASSICO. base[c] contiene una riga con pivot nella colonna c, oppure
// zero se manca il pivot. L’ordine delle colonne è crescente.
function Inserisci(
    riga : Int, base : Int[]
) : (Int[], Bool) {
    // La riga candidata viene ridotta. Il parametro base è un valore immutabile: b
    // riceve una copia logica aggiornabile.
    mutable r = riga;
    mutable b = base;
    for c in 0..Length(b) - 1 {
        if Bit(r, c) == 1 {
            if b[c] == 0 {
                // Quando manca il pivot, la riga ridotta è indipendente. La nuova base viene
                // restituita al chiamante.
                set b w/= c <- r;
                return (b, true);
            }
            // Sommare la riga del pivot modulo due annulla la colonna c della candidata.
            set r = r ^^^ b[c];
        }
    }
    // Una riga ridotta a zero non aumenta il rango. Questo include sia 000 sia
    // combinazioni di righe precedenti.
    return (b, false);
}
function Rango(base : Int[]) : Int {
    mutable r = 0;
    for riga in base {
        if riga != 0 { set r += 1; }
    }
    return r;
}
// Precondizione: rango n-1 e promessa di un periodo non nullo. Il nucleo
// contiene allora soltanto zero e il periodo cercato.
function Periodo(base : Int[]) : Int {
    let n = Length(base);
    if Rango(base) != n - 1 {
        fail "Il periodo richiede rango n-1.";
    }
    mutable libero = 0;
    for c in 0..n - 1 {
        if base[c] == 0 { set libero = c; }
    }
    // L’unica variabile libera viene fissata a uno. La scelta zero produrrebbe la
    // soluzione nulla, esclusa dalla promessa.
    mutable s = 1 <<< libero;
    // Sostituzione all’indietro: le colonne con indice maggiore sono già risolte. Se
    // la parità della riga è uno, si accende il suo pivot.
    for c in n - 1..-1..0 {
        if base[c] != 0 {
            if Parita(base[c] &&& s, n) == 1 {
                set s = s ^^^ (1 <<< c);
            }
        }
    }
    return s;
}
operation Main() : Unit {
    mutable base = [0, size = 3];
    for y in [0, 2, 5, 7] {
        let (nuova, ok) = Inserisci(y, base);
        set base = nuova;
        let stato = ok ? "accolto" | "scartato";
        Message($"y={Testo(y, 3)} {stato}, rango={Rango(base)}");
    }
    Message($"periodo={Testo(Periodo(base), 3)}");
}

// ESECUZIONE DI RIFERIMENTO
// y=000 scartato, rango=0
// y=010 accolto, rango=1
// y=101 accolto, rango=2
// y=111 scartato, rango=2
// periodo=101
// ()
//
// 000 non aggiunge vincoli. Anche 111 è dipendente: si ottiene facendo XOR di 010 e 101.
// Il rango resta due.
