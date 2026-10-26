// D03_Deutsch_quattro_funzioni.qs
// Un risolutore per quattro oracoli
// Pagine: 109, 110, 111.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Per una funzione da un bit a un bit, le possibilità sono quattro: due costanti e due
// bilanciate. Il risultato misura f(0) XOR f(1), non l’intera tabella di verità. Nel
// modello delle interrogazioni, Deutsch richiede una chiamata a U_f, contro due
// valutazioni classiche per una risposta deterministica certa. Il costo di costruire o
// sintetizzare l’oracolo è una questione separata. Gli oracoli espliciti nel file sono
// casi di prova, non informazioni lette dal risolutore. Fonte:
// https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm

import Std.Measurement.*;
// I quattro oracoli sono casi di prova. Tutti rispettano lo stesso contratto,
// anche se le funzioni classiche non sono invertibili.
operation SempreZero(x : Qubit, y : Qubit)
: Unit is Adj + Ctl {}
operation SempreUno(x : Qubit, y : Qubit)
// Questa occorrenza appartiene a Negazione, che realizza y XOR (1 XOR x). La X
// seguita da CNOT rispetta il contratto su ogni stato di base.
: Unit is Adj + Ctl { X(y); }
operation Identita(x : Qubit, y : Qubit)
: Unit is Adj + Ctl { CNOT(x, y); }
operation Negazione(x : Qubit, y : Qubit)
: Unit is Adj + Ctl {
    X(y);
    CNOT(x, y);
}
operation Deutsch(
    // Il parametro è un valore chiamabile di tipo operation. Il risolutore riceve
    // soltanto questo accesso a f.
    oracle : ((Qubit, Qubit) => Unit)
) : Result {
    use (x, y) = (Qubit(), Qubit());
    // x parte da zero. H prepara la sovrapposizione uniforme dei due ingressi.
    H(x);
    // X porta y in uno. La H successiva prepara meno, autostato di X con autovalore
    // -1.
    X(y);
    // Nel risolutore, X seguita da H ha preparato y nello stato meno.
    H(y);
    // Unica interrogazione di f. Il bersaglio meno converte la risposta in una fase
    // relativa sul registro di ingresso.
    oracle(x, y);
    H(x);
    // La H precedente converte la parità f(0) XOR f(1) nel valore misurato.
    let esito = MResetZ(x);
    // Il bersaglio non contiene l’esito cercato. Lo ripristiniamo soltanto per
    // rilasciare la risorsa.
    Reset(y);
    return esito;
}
operation Main() : Unit {
    // L’array e il ciclo appartengono al test classico: selezionano quale oracolo
    // passare al medesimo risolutore.
    let oracoli = [SempreZero, SempreUno,
                   Identita, Negazione];
    let nomi = ["0", "1", "x", "1 xor x"];
    for i in 0..3 {
        // Ogni chiamata esegue un nuovo esperimento e interroga una volta il proprio
        // oracolo.
        let r = Deutsch(oracoli[i]);
        Message($"f(x)={nomi[i]}: {r}");
    }
}

// ESECUZIONE DI RIFERIMENTO
// f(x)=0: Zero
// f(x)=1: Zero
// f(x)=x: One
// f(x)=1 xor x: One
// ()
//
// Zero identifica una funzione costante. One identifica una funzione bilanciata, con un
// solo accesso all’oracolo per ciascuna chiamata di Deutsch.
