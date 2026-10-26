// E08_Rotazione.qs
// Una rotazione con angolo π/3
// Pagine: 47.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// La function PI appartiene a Std.Math; calcolare theta non modifica risorse
// quantistiche. Ry riceve invece il parametro classico e il riferimento al qubit. Per
// theta uguale a pi greco su tre, l'ampiezza di uno è un mezzo, da cui la probabilità un
// quarto.

import Std.Math.*;
import Std.Measurement.*;
operation Main() : Result {
    // PI() è una function classica. L'angolo risultante è un Double espresso in
    // radianti.
    let theta = PI()/3.0;
    use q = Qubit();
    // Con ingresso zero e angolo pi/3, Ry produce probabilità 1/4 di osservare One.
    Ry(theta,q);
    // Un singolo esito non stima la probabilità: occorre ripetere l'intero
    // programma.
    return MResetZ(q);
}

// ESECUZIONE DI RIFERIMENTO
// One
//
// One ha probabilità 1/4. Nel campione compare 14 volte su 64: la frequenza osservata
// può differire dalla probabilità teorica.
// Campione di 64 esecuzioni, seed 23: {'One': 14, 'Zero': 50}
