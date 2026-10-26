// E24_Test_prima_del_reset.qs
// Il reset può nascondere un errore
// Pagine: 92.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Il programma restituisce una coppia di Bool. La specifica usata nel test è che il
// calcolo, prima della pulizia, lasci il qubit in zero. X viola questa proprietà.
// CheckZero lo rileva prima del reset, mentre il secondo controllo passa perché Reset ha
// preparato lo stato richiesto. Nel test della trasformazione, prima costituisce l'esito
// della verifica; il reset serve soltanto a consentire il rilascio. Se invece si
// corregge il calcolo rimuovendo X, entrambi i valori diventano true. La coppia evita di
// confondere le due interpretazioni.

import Std.Diagnostics.*;
operation Main() : (Bool, Bool) {
    use q = Qubit();
    // Difetto intenzionale rispetto alla specifica: il calcolo dovrebbe lasciare il
    // qubit in zero.
    X(q);
    // Il controllo prima del reset rileva il difetto: prima vale false.
    let prima = CheckZero(q);
    // Reset forza lo stato a zero e permette un rilascio valido.
    Reset(q);
    // Questo secondo controllo vale true per effetto di Reset, non perché X soddisfi
    // la specifica.
    let dopo = CheckZero(q);
    // L’ordine della coppia è prima del reset, dopo il reset.
    return (prima, dopo);
}

// ESECUZIONE DI RIFERIMENTO
// (false, true)
//
// Il controllo prima del reset rileva il difetto. Quello dopo il reset verifica soltanto
// lo stato imposto dal ripristino.
