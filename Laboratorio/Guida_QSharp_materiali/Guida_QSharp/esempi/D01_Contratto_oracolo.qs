// D01_Contratto_oracolo.qs
// Il bersaglio può partire da uno
// Pagine: 102, 103.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Per f(x)=x il contratto reversibile è U_f|x,y>=|x,y XOR x>. Verificare soltanto y=0
// lascerebbe non controllata metà della tabella. Queste quattro prove verificano
// l’azione sui vettori di base ma, considerate soltanto come misure, non escludono fasi
// relative spurie. La definizione CNOT giustifica anche l’azione coerente. Fonte:
// https://learn.microsoft.com/en-us/azure/quantum/concepts-oracles

import Std.Measurement.*;
operation Oracolo(x : Qubit, y : Qubit) : Unit
is Adj + Ctl {
    // Questa è la trasformazione quantistica. Il controllo x resta invariato e il
    // bersaglio riceve y XOR x.
    CNOT(x, y);
}
operation Main() : Unit {
    // Il doppio ciclo è controllo classico. a e b scelgono i quattro stati di base
    // da sottoporre al test.
    for a in 0..1 {
        for b in 0..1 {
            // Ogni iterazione alloca due qubit nello stato zero. Non riutilizziamo lo stato
            // della prova precedente.
            use (x, y) = (Qubit(), Qubit());
            // I valori classici a e b decidono quali porte X applicare per preparare
            // l’ingresso.
            if a == 1 { X(x); }
            if b == 1 { X(y); }
            Oracolo(x, y);
            // MResetZ restituisce la misura precedente al reset, poi prepara il qubit per il
            // rilascio.
            let rx = MResetZ(x);
            let ry = MResetZ(y);
            // Message formatta dati classici. Non legge direttamente le ampiezze dello
            // stato.
            Message($"x={a}, y={b}: [{rx}, {ry}]");
        }
    }
}

// ESECUZIONE DI RIFERIMENTO
// x=0, y=0: [Zero, Zero]
// x=0, y=1: [Zero, One]
// x=1, y=0: [One, One]
// x=1, y=1: [One, Zero]
// ()
//
// Il primo risultato ripete x. Il secondo vale y XOR x: quando il bersaglio parte da
// uno, l’oracolo deve rispettare lo stesso contratto.
