// E23_Rilascio_corretto.qs
// Il rilascio di un qubit ancora in uno
// Pagine: 91.
// File autonomo: aprire in Visual Studio Code con Microsoft QDK.
// Profilo Unrestricted. Scegliere Run sopra Main.
//
// Dopo X il qubit si trova nello stato uno. Reset lo riporta a zero prima dell’uscita
// dallo scope, consentendo il rilascio. Il programma termina restituendo Unit. In questo
// esempio isolato non occorre preservare coerenza o correlazioni; durante un algoritmo,
// invece, la scelta fra reset e inversione coerente del calcolo dipende dal contratto
// dell’operazione.

operation Main() : Unit {
    use q = Qubit();
    // Dopo X, il qubit si trova in uno.
    X(q);
    // Qui il reset è adatto: non occorre conservare alcuna informazione quantistica.
    Reset(q);
}

// ESECUZIONE DI RIFERIMENTO
// ()
//
// Reset prepara zero prima del rilascio. Il programma termina restituendo Unit.
