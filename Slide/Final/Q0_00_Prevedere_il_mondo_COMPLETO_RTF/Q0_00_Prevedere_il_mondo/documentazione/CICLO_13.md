# Q0.00 — ciclo 13

Rinominate le sezioni: **Atto → Parte**. 192 frame, 247 pagine, nessun
overfull, sweep automatico pulito.

---

## Perché Parte e non le altre

Prima di procedere ho verificato quali parole candidate fossero già termini
tecnici dentro il mazzo. Il controllo ha escluso quasi tutte le alternative
espressive:

| parola | usi tecnici nel testo | esito |
|---|---|---|
| fase | 32, differenza di fase | esclusa |
| stato | 28, stato del sistema | esclusa |
| risposta | 28 | esclusa |
| descrizione | 17, livello di descrizione | esclusa |
| momento | 14 | rischiosa |
| livello | 7, livello di descrizione e livelli di energia | esclusa |
| passo | 4, i quattro passi dell'algoritmo | esclusa |
| fenomeno | 12, ed è la parola della domanda guida | esclusa |

Su **fenomeno** c'era anche un ostacolo letterale: la Parte V si intitola *Dal
fenomeno al qubit*, e sarebbe diventata «Fenomeno V — Dal fenomeno al qubit».

Su **livello** l'ostacolo era la Ripresa, dove *salto di livello* è il nome del
secondo parallelismo Prigogine/Haroche.

La conclusione è che le dieci sezioni sono troppo eterogenee perché una parola
piena le descriva tutte: contengono cornici concettuali, fenomeni, costruzioni,
tecniche, una discussione e una sintesi. *Atto* funzionava proprio perché non
significa niente; il difetto era il colore teatrale, non la vaghezza. Serviva
quindi un altro contenitore vuoto.

## Come è andata la sostituzione

78 occorrenze. Non era un find and replace, e le insidie sono state tre.

**Accordo di genere.** «l'atto precedente si è fermato» → «la parte precedente
si è fermata». Quattro participi e un aggettivo sono rimasti al maschile dopo
la prima passata e sono stati corretti a mano.

**Elisioni.** `dell'Atto II` è diventato `dell'Parte II` in trenta punti, due
dei quali dentro la libreria TikZ. Tutte riparate in `della Parte II`,
`nella Parte IV` e simili.

**Collisioni nuove.** *Parte* è una parola comune e la sostituzione ha creato
tre sovrapposizioni sgradevoli, tutte risolte:

- «si reggerà buona parte della parte successiva» → «quasi tutto quello che
  viene dopo»
- «Per una parte lasciamo da parte le particelle» → «Per qualche minuto
  mettiamo via le particelle»
- «La moneta, per parte sua» nella stessa slide di «la parte precedente» → «dal
  canto suo»

Una slide è andata in overflow perché «la parte precedente» è più lunga di
«l'atto precedente»: accorciata di una riga.

## Non toccato

**Ripresa** e **Sintesi** restano come sono. La proposta di rinominare Ripresa
in Discussione, che ti avevo fatto, è ancora sul tavolo e costa una riga.
