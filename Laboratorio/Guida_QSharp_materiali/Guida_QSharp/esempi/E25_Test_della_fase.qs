// E25_Test_della_fase.qs
// Un test sensibile alla fase
// Pagine: 93.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// La specifica della preparazione è lo stato più, che si ottiene applicando H a zero. Il
// listato include deliberatamente Z: la preparazione effettiva produce meno. Entrambi
// gli stati hanno probabilità un mezzo per ciascun esito in Z. Per distinguerli, il test
// applica H, inversa della preparazione prevista, e verifica lo stato zero sul
// simulatore. Il Bool false rivela il difetto di fase. La correzione del calcolo
// consiste nell’eliminare Z. Questa è una verifica di una specifica preparazione, non
// una dimostrazione dell’identità fra due operazioni su ogni possibile ingresso.

import Std.Diagnostics.*;
operation Main() : Bool {
    use q = Qubit();
    // La preparazione richiesta dalla specifica è H su zero, cioè lo stato più.
    H(q);
    // Difetto intenzionale: Z cambia la fase relativa e prepara lo stato meno.
    Z(q);
    // Il test applica l’inversa della preparazione attesa, H, prima di controllare
    // zero.
    H(q);
    // false rileva la fase errata. Le sole probabilità in Z non l’avrebbero
    // distinta.
    let corretto = CheckZero(q);
    // Il reset prepara il rilascio senza alterare il Bool già calcolato.
    Reset(q);
    return corretto;
}

// ESECUZIONE DI RIFERIMENTO
// false
//
// false rileva la fase relativa errata. Rimuovendo Z, il test della preparazione attesa
// restituisce true.
