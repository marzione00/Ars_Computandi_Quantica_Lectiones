# Manutenzione del sito didattico

La pagina iniziale è [index.html](../index.html). HTML, fogli di stile, JavaScript e caratteri sono locali. Il sito funziona da una copia estratta della repository, anche senza un server. Il browser può limitare il salvataggio dei segnalibri quando si usa un file locale.

## Dati e navigazione

- [catalogo.js](catalogo.js) contiene moduli, lezioni, letture, guide ed esercizi. L’assegnazione a `window.CORSO` racchiude un oggetto JSON. Conservare le virgolette doppie e omettere le virgole finali.
- [verifiche.js](verifiche.js) contiene le domande con soluzione dei moduli 01 e 02. La chiave stabile della lezione collega una domanda alla sua soluzione.
- [corso.js](corso.js) compone gli indici, la ricerca e le pagine di studio. Gli indirizzi interni usano frammenti, per esempio `#modulo/1`, `#lezione/M1.08`, `#lezione/M2.29` e `#libri/G`.
- [stile.css](stile.css) definisce l’aspetto del sito. Le licenze dei caratteri sono nella cartella [fonts](../Slide/Modulo_01/fonts/).

Le lezioni riportano pagine PDF a partire da 1. Le letture indicano la sezione e le pagine dell’edizione a stampa. Le voci di approfondimento estendono l’argomento. I libri restano indicati in bibliografia.

Il campo `parti` raggruppa le lezioni nel sito. Nel Modulo 02 il campo `capitoli` elenca le 31 aperture del PDF. Ogni voce in `titoli` corrisponde a un segnalibro del PDF. La ricerca per numero di pagina accetta sia `321` per tutte le dispense indicizzate, sia `2:321` per il singolo modulo.

Nella lezione **Regola di Born** il grafico usa un qubit puro con ampiezze √(1 − p) ed exp(iφ)√p. Per p = 0,2 e φ = 90° le probabilità di +1 lungo X, Y e Z sono 0,5, 0,9 e 0,8. Agendo sulla sola fase, la previsione per Z resta invariata.

## Revisione di un modulo

1. Conservare il numero di modulo e gli identificativi delle lezioni ancora valide, così i segnalibri continuano a funzionare. Per un argomento nuovo assegnare una chiave univoca.
2. Aggiornare il percorso del PDF, la lunghezza, gli intervalli contigui delle lezioni e i riferimenti bibliografici. Quando disponibili, aggiungere le parti e l’elenco dei titoli pagina per pagina.
3. Inserire in `verifiche.js` una coppia di stringhe con domanda e soluzione per ogni nuova verifica. Il sito le mostra automaticamente.
4. Controllare rimandi, impaginazione, formule e fonti. Aggiornare lo stato dell’edizione nel catalogo e nei due indici Markdown.
5. Eseguire `python3 strumenti/controlla.py` dalla radice. Con PyMuPDF installato il controllo comprende le pagine dei PDF e i rimandi interni dei moduli 01 e 02.
6. Aprire il sito da una copia pulita, cercare un termine, provare le letture e le verifiche, seguire un collegamento al PDF e tornare alla lezione. Ripetere su uno schermo stretto.

Per una prova locale via HTTP si può usare `python3 -m http.server 8000 --bind 127.0.0.1` nella radice e aprire [il corso in locale](http://127.0.0.1:8000/). Il segnalibro resta nel browser. Nessun dato di studio viene inviato a un server dal codice del sito.

La repository contiene anche archivi storici e materiale di lavoro. Per una distribuzione separata usare solo gli asset e le dispense indicati nel catalogo, rispettando le condizioni di accesso del corso.
