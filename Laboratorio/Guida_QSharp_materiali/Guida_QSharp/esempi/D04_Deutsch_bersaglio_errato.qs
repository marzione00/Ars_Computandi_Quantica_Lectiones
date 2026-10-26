// D04_Deutsch_bersaglio_errato.qs
// Il bersaglio nello stato più per f(x) = x
// Pagine: 112, 113.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// X|meno>=-|meno>, mentre X|più>=|più>. Nel secondo caso l’oracolo non lascia alcun
// segno dipendente da x. Le due H applicate al registro di ingresso si annullano e
// producono Zero. Il codice compila e rispetta le regole di rilascio dei qubit, ma non
// risolve il problema: è un errore nella preparazione dello stato. Fonte:
// https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm

import Std.Measurement.*;
// preparaMeno è un parametro classico dell’esperimento, non un controllo
// quantistico.
operation Prova(preparaMeno : Bool)
: Result {
    use (x, y) = (Qubit(), Qubit());
    H(x);
    // Con true, X seguita da H prepara meno. Con false rimane la sola H, che prepara
    // più.
    if preparaMeno { X(y); }
    H(y);
    // L’oracolo della funzione identità è identico nelle due prove. Non contiene un
    // ramo condizionale sul parametro classico.
    CNOT(x, y);
    H(x);
    // La misura riguarda x. Con il bersaglio più, il circuito restituisce
    // erroneamente Zero anche per la funzione bilanciata identità.
    let r = MResetZ(x);
    Reset(y);
    return r;
}
operation Main() : Unit {
    // Il test confronta due esecuzioni complete, ciascuna con qubit nuovi e una sola
    // interrogazione dell’oracolo.
    let corretto = Prova(true);
    let errato = Prova(false);
    Message($"bersaglio meno: {corretto}");
    Message($"bersaglio piu:  {errato}");
}

// ESECUZIONE DI RIFERIMENTO
// bersaglio meno: One
// bersaglio piu:  Zero
// ()
//
// Con meno il risultato è One, come previsto per f(x)=x. Con più compare Zero: il
// bersaglio resta invariato sotto X e non introduce alcuna fase relativa.
