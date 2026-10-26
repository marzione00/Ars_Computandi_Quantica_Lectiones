// E11_Operazione_propria.qs
// Un’operazione definita nel programma
// Pagine: 64.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// La precondizione zero appartiene al contratto della preparazione, non è espressa dal
// tipo Qubit. Passare q non trasferisce una copia dello stato né alloca un altro qubit.

import Std.Measurement.*;
// Contratto della preparazione: q deve iniziare in zero. Alla fine è nello stato
// meno; Unit non significa assenza di effetti.
operation Meno(q : Qubit) : Unit {
    X(q);
    H(q);
}
operation Main() : Result {
    use q = Qubit();
    // La precondizione è soddisfatta dall'allocazione. Passare q non copia lo stato
    // del qubit.
    Meno(q);
    // H trasforma lo stato meno in uno: la misura successiva restituirà One con
    // certezza.
    H(q);
    return MResetZ(q);
}

// ESECUZIONE DI RIFERIMENTO
// One
//
// Main restituisce One: H trasforma meno in uno. Meno modifica la risorsa ricevuta,
// senza allocare né restituire un nuovo qubit.
