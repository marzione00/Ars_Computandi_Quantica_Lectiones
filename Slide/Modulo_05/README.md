# L’algoritmo di Shor

Manuale illustrato in formato Beamer, in italiano: 256 pagine, di cui 241 di contenuto, 12 copertine di capitolo e 3 pagine iniziali. Il testo si rivolge a lettori con formazione informatica, senza presupporre conoscenze di teoria dei numeri. È pensato per la lettura autonoma e per un percorso didattico distribuito su più incontri, non per la proiezione integrale in una sola lezione.

Le definizioni sono introdotte nel testo, accompagnate da esempi numerici e riprese, quando servono, nella fascia «Richiami» a fondo pagina. Questa fascia compare su ogni pagina di contenuto; non sostituisce la spiegazione principale. Le soluzioni degli esercizi e i passaggi necessari al ragionamento sono visibili nel PDF, non affidati a note del docente.

## Materiali

- `Lezione_Shor.tex`: sorgente Beamer autonomo, con tutte le figure e le copertine in TikZ. Non richiede immagini esterne né i programmi usati per prepararlo.
- `Lezione_Shor.pdf`: versione impaginata in formato 16:10.
- `Controllo_slide_per_slide.csv`: registro del controllo individuale delle 256 pagine; riporta anche i richiami associati alle pagine di contenuto.
- `Probabilita_Shor.csv`: distribuzioni marginali teoriche per i casi Q = 16, r = 4 e Q = 1024, r = 6. Non sono frequenze sperimentali.
- `verifica_matematica.py`: verifiche numeriche indipendenti, con la sola libreria standard di Python.
- `verifiche/figures.py`: generatore delle figure e delle loro probabilità, usato anche per il confronto numerico indipendente. Non è necessario per compilare il documento.
- `verifiche/rapporto_matematico.json`: esito dei 132 controlli matematici, inclusi tre confronti con le distribuzioni del generatore grafico.

L’archivio contiene soltanto la versione corrente e i materiali di verifica; sono esclusi file ausiliari di compilazione e versioni precedenti.

## Compilazione

Occorre una distribuzione LaTeX con XeLaTeX, Beamer, TikZ, Babel con italiano, fontspec, Latin Modern, i pacchetti matematici AMS, booktabs e tabularx. Il carattere principale è Nimbus Sans; se non è disponibile, il preambolo usa TeX Gyre Heros. Un cambiamento di carattere richiede comunque un nuovo controllo degli ingombri.

```bash
xelatex -interaction=nonstopmode -halt-on-error Lezione_Shor.tex
xelatex -interaction=nonstopmode -halt-on-error Lezione_Shor.tex
```

La seconda compilazione risolve i riferimenti alle posizioni delle pagine e i segnalibri. Le figure restano vettoriali e modificabili nel sorgente. Il documento non contiene spiegazioni essenziali nascoste nelle note del relatore.

## Percorso di lettura

| Pagine | Capitolo |
|---|---|
| 1–3 | Titolo e indice |
| 4–14 | Il problema di Shor e il raccordo con Simon |
| 15–33 | Divisori e coprimalità |
| 34–54 | Congruenze e inversi |
| 55–76 | Potenze e ordine |
| 77–97 | La costruzione di RSA |
| 98–109 | Il periodo e i fattori |
| 110–130 | La funzione nei registri |
| 131–153 | Fasi e Fourier |
| 154–175 | Il periodo nelle probabilità |
| 176–194 | Ricostruire l’ordine |
| 195–226 | La realizzazione dei circuiti |
| 227–256 | L’algoritmo completo, esercizi e riferimenti |

Ogni intervallo di capitolo comprende la relativa copertina. L’indice iniziale e i segnalibri del PDF permettono di raggiungere le sezioni.

## Esempi e convenzioni

- RSA: N = 55, e = 3, d = 27, messaggio m = 7, cifrato c = 13. L’esempio riguarda la primitiva aritmetica, non uno schema completo per cifrare dati reali.
- Primo caso Fourier: N = 15, a = 2, r = 4, Q = 16. La finestra ridotta serve a mostrare un periodo che la divide esattamente; non sostituisce la scelta generale della precisione.
- Esempio principale: N = 21, a = 2, r = 6, Q = 1024. I campioni 171, 341 e 512 illustrano la ricostruzione razionale e la possibile perdita di fattori del denominatore.
- La QFT usa il segno positivo nell’esponente. Il bit più significativo è in alto nei circuiti e a sinistra nelle stringhe. Gli scambi finali rendono esplicito l’ordine dell’uscita.
- La selezione del registro della funzione è un passaggio esplicativo, non un requisito operativo. Probabilità condizionate e distribuzione marginale sono distinte.
- Il test a^R mod N = 1 certifica un multiplo dell’ordine, non necessariamente il minimo. L’algoritmo finale verifica i candidati senza richiedere la fattorizzazione preventiva di R.

## Verifiche

```bash
python3 verifica_matematica.py
```

Il programma esegue 132 controlli se trova `verifiche/figures.py`, come nell’archivio distribuito; senza il generatore grafico esegue i 129 controlli indipendenti. Gli esempi piccoli consentono controlli esaustivi: tutti i messaggi RSA modulo 55, tutti gli ingressi della base computazionale per circuiti QFT da uno a quattro qubit e numerose identità modulari. Questi test non costituiscono un’implementazione efficiente di Shor per numeri grandi.

Il controllo editoriale ha riguardato ogni pagina, compresi testo visibile, definizioni, formule, figure, didascalie e richiami. Al controllo numerico si sono aggiunti la misurazione degli ingombri di TeX, la verifica delle aree di testo nel PDF e l’ispezione individuale delle pagine renderizzate. L’autonomia di lettura si intende lungo il percorso: una pagina può usare concetti sviluppati prima, che vengono richiamati localmente quando necessari.

## Riferimenti

Il riferimento espositivo principale è N. David Mermin, *Quantum Computer Science: An Introduction*, Cambridge University Press, 2007, capitolo 3 e appendici pertinenti. La progressione è stata ampliata con prerequisiti aritmetici, calcoli e spiegazioni originali. È disponibile anche il capitolo pubblico degli appunti di Mermin: https://mermin.lassp.cornell.edu/qcomp/chap3.pdf

P. W. Shor, *Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer*, SIAM Journal on Computing 26, 1484–1509, 1997: https://arxiv.org/abs/quant-ph/9508027

Testi, esempi e figure sono elaborazioni didattiche originali; il pacchetto non riproduce pagine o figure del libro.
