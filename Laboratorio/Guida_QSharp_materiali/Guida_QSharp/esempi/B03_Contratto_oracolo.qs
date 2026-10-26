// B03_Contratto_oracolo.qs
// Il contratto dell’oracolo su sedici ingressi
// Pagine: 121.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Il banco di prova controlla la tabella classica della trasformazione, con y
// inizialmente sia zero sia uno. Un test di base con misura finale non rivela tutte le
// fasi: l’esatta realizzazione unitaria segue qui anche dalla conoscenza delle CNOT
// usate. I test interferometrici del risolutore completano il controllo funzionale.

import Std.Measurement.*;
operation Oracolo101(
    x : Qubit[], y : Qubit
) : Unit is Adj + Ctl {
    CNOT(x[0], y);
    CNOT(x[2], y);
}
operation Main() : Int {
    // Il contatore riguarda casi di test deterministici, non campioni statistici.
    mutable passati = 0;
    // Enumeriamo tutti gli ingressi di base, incluso il bersaglio inizialmente in
    // uno.
    for a in 0 .. 1 {
        for b in 0 .. 1 {
            for c in 0 .. 1 {
                for t in 0 .. 1 {
                    // Ogni iterazione alloca un nuovo registro. Tutti i qubit vengono misurati con
                    // reset prima di uscire dall’iterazione.
                    use x = Qubit[3];
                    use y = Qubit();
                    let bits = [a, b, c];
                    for i in 0 .. 2 {
                        if bits[i] == 1 { X(x[i]); }
                    }
                    if t == 1 { X(y); }
                    Oracolo101(x, y);
                    // L’espressione classica è la specifica del test, indipendente dalle porte
                    // dell’oracolo.
                    let atteso = t ^^^ a ^^^ c;
                    let ry = MResetZ(y);
                    // Verifichiamo anche il registro di ingresso: non basta controllare soltanto y.
                    mutable uguale = true;
                    for i in 0 .. 2 {
                        let r = MResetZ(x[i]);
                        set uguale = uguale and
                            ((r == One) == (bits[i] == 1));
                    }
                    // Il fallimento è esplicito e segue le misure con reset, così non lascia risorse
                    // non ripristinate.
                    if not uguale or
                        ((ry == One) != (atteso == 1)) {
                        fail "Contratto dell'oracolo violato";
                    }
                    set passati += 1;
                }
            }
        }
    }
    // I sedici test verificano l’azione sui valori della base. Da soli non escludono
    // fasi indesiderate dipendenti da x.
    return passati;
}

// ESECUZIONE DI RIFERIMENTO
// 16
//
// 16 significa che tutti i casi superano i controlli: x resta invariato e il bersaglio
// vale t XOR a XOR c.
