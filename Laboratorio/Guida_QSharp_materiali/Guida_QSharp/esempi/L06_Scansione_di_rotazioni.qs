// L06_Scansione_di_rotazioni.qs
// Confronto fra tre angoli di rotazione
// Pagine: 48, 49.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Partendo da zero, Ry(theta) produce One con probabilità sin²(theta/2). La scansione
// rende confrontabili i due casi deterministici e il caso intermedio. I valori del
// terminale dipendono dal campione soltanto quando k vale 1. Il simbolo () finale è il
// risultato Unit di Main.

import Std.Math.*;
import Std.Convert.*;
import Std.Measurement.*;
operation Main() : Unit {
    use q = Qubit();
    // k assume 0, 1 e 2. Gli angoli corrispondenti sono zero, pi greco mezzi e pi
    // greco.
    for k in 0..2 {
        // IntAsDouble converte esplicitamente k. Questo calcolo dell’angolo è
        // interamente classico.
        let theta = IntAsDouble(k)*PI()/2.0;
        // Il contatore viene azzerato per ogni nuovo angolo.
        mutable uno = 0;
        for prova in 1..32 {
            // Ry modifica lo stato del qubit usando l’angolo già calcolato.
            Ry(theta, q);
            // Il reset prepara lo zero per la prova successiva.
            if MResetZ(q) == One {
                set uno += 1;
            }
        }
        // Message scrive dati classici nel terminale. La stringa interpolata include k e
        // il conteggio.
        Message($"k={k}: One={uno}/32");
    }
}

// ESECUZIONE DI RIFERIMENTO
// k=0: One=0/32
// k=1: One=15/32
// k=2: One=32/32
// ()
//
// Per k = 0 e k = 2 l’esito è certo. Per k = 1 la probabilità di One è 1/2 e il
// conteggio varia.
