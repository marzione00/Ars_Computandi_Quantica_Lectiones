# Q0.00 — revisione globale

Controllo completo su 192 frame e 247 pagine. Riporto che cosa ho verificato,
che cosa era rotto e che cosa ho corretto.

---

## 1. Compilazione

`latexmk` da zero, tre passaggi. Nessun `Overfull \vbox`, nessun
`Overfull \hbox`, nessun warning di riferimento non risolto.

## 2. Rimandi interni — qui stavano i difetti veri

È il controllo che conta di più, perché il mazzo è stato riorganizzato tre
volte e i rimandi in avanti e all'indietro non si aggiornano da soli. Ho
estratto tutte le occorrenze di «Atto *n*», «atto precedente», «poco fa»,
«appena», «fra due atti» e simili, e ho confrontato ciascuna con la sezione in
cui si trova adesso.

Cinque erano diventate false dopo lo spostamento del blocco sul parallelo
dall'Atto VIII alla Ripresa:

| dov'era | diceva | ora dice |
|---|---|---|
| Atto II, *L'obiezione di Loschmidt* | «nell'ultimo atto la rivedremo identica» | «nella ripresa che chiude la lezione» |
| Atto II, *Guardare in grande* | «Nell'ultimo atto incontreremo» | «Verso la fine della lezione incontreremo» |
| Atto II, *L'obiezione di Loschmidt* | «per la stessa ragione vista qualche slide fa» | «per la stessa ragione vista nell'Atto I» |
| Ripresa, *Perché questo basta* | «La condizione enunciata poco fa» | «La condizione enunciata nell'Atto VIII» |
| Ripresa, *Una struttura già vista* | «quello che abbiamo appena descritto» | riformulata, perché dopo un emblema e una slide introduttiva «appena» non regge |

Le altre trentotto occorrenze sono risultate corrette.

## 3. Catena dei raccordi

Verificata sezione per sezione: tutte e nove le sezioni narrative si chiudono
con una domanda-ponte, e ciascuna ha un filo sull'emblema che riprende la
domanda precedente. La Sintesi chiude con una frase, come previsto.

## 4. Figure

79 figure distinte. Una sola compare tre volte, `\VMappaQubit`, e in due casi
su tre a passi diversi della costruzione: è deliberato. Nessuna figura compare
su due slide consecutive con lo stesso contenuto.

`\VSpinaEvidenza` è definita nella libreria e non usata da nessuna slide.
L'ho lasciata: non pesa e può servire.

## 5. Sweep visivo automatico

Tutte le 247 pagine rasterizzate e analizzate: nessuna pagina quasi vuota,
nessun inchiostro a ridosso dei bordi laterali dentro l'area di testo. Poi
revisione a campione di una pagina su otto, senza collisioni o sovrapposizioni.

## 6. Lingua

- Nessuna delle costruzioni proscritte: «in altre parole», «qui entra in gioco»,
  «il punto chiave», «ed è proprio qui», «non solo… ma anche».
- «a questo punto» compariva due volte: una riscritta, resta la sola occorrenza
  in cui è l'espressione giusta.
- Due antitesi residue del tipo «non è X: è Y» riscritte.
- Nessun trattino lungo in tutto il documento.
- Tredici punti interrogativi su 192 frame, quasi tutti nelle domande-ponte.
- Titoli: 181, nessuno duplicato.
- Accenti: sei residui con apostrofo trovati nei commenti della libreria TikZ e
  corretti. Nel testo visibile non ce n'erano.

## 7. Numeri finali

| | |
|---|---|
| frame | 192 |
| pagine PDF | 247 |
| parole di prosa | circa 15 500 |
| figure TikZ distinte | 79 |
| sezioni | 10, più apertura e sintesi |

## 8. Cosa resta da fare sulla tua macchina

Il solo punto che non posso chiudere qui. La sillabazione italiana è caricata
condizionalmente e questo container non ha i pattern, quindi il PDF allegato è
sillabato all'inglese. Ricompilando da te babel verrà caricato, la
sillabazione cambierà e con essa l'andata a capo di ogni paragrafo: vale la
pena ridare una scorsa alle slide di prosa piena, che sono quelle più vicine al
limite di altezza.
