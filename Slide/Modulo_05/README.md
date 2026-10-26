# L’algoritmo di Shor

Manuale illustrato in formato Beamer, in italiano: 270 pagine, di cui 255 di contenuto, 12 copertine di capitolo e 3 pagine iniziali. Le pagine di contenuto comprendono 14 note algebriche facoltative. Il testo si rivolge a lettori con formazione informatica, senza presupporre conoscenze di teoria dei numeri. È pensato per la lettura autonoma e per un percorso didattico distribuito su più incontri, non per la proiezione integrale in una sola lezione.

Le definizioni sono introdotte nel testo, accompagnate da esempi numerici e riprese, quando servono, nella fascia «Richiami» a fondo pagina. Questa fascia compare su ogni pagina di contenuto; non sostituisce la spiegazione principale. Le soluzioni degli esercizi e i passaggi necessari al ragionamento sono visibili nel PDF, non affidati a note del docente.

Le pagine «Nota facoltativa · Connessione algebrica» offrono una seconda lettura attraverso la teoria dei gruppi. Ogni pagina introduce le proprie definizioni, le applica a un esempio numerico e le accompagna con un diagramma TikZ. Il collegamento «Riprendi il testo» salta l’intero blocco di note e raggiunge la successiva pagina del percorso principale, che rimane indipendente da questi approfondimenti.

## Materiali

- `Lezione_Shor.tex`: sorgente Beamer autonomo, con tutte le figure e le copertine in TikZ. Non richiede immagini esterne né i programmi usati per prepararlo.
- `Lezione_Shor.pdf`: versione impaginata in formato 16:10.
- `Controllo_slide_per_slide.csv`: registro di verifica delle 270 pagine. Distingue la nuova ispezione individuale dal confronto con le pagine già verificate, il cui corpo rimane identico.
- `Probabilita_Shor.csv`: distribuzioni marginali teoriche per i casi Q = 16, r = 4 e Q = 1024, r = 6. Non sono frequenze sperimentali.
- `verifica_matematica.py`: verifiche numeriche indipendenti, con la sola libreria standard di Python.
- `verifiche/figures.py`: generatore delle figure e delle loro probabilità, usato anche per il confronto numerico indipendente. Non è necessario per compilare il documento.
- `verifiche/rapporto_matematico.json`: esito dei 132 controlli matematici, inclusi tre confronti con le distribuzioni del generatore grafico.
- `verifica_algebra.py`: 378 controlli degli esempi delle note, con la sola libreria standard di Python.
- `verifiche/rapporto_algebra.json`: esito dei controlli su gruppi, classi laterali, RSA, resti e caratteri di Fourier.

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
| 4–14 | Il problema di Shor |
| 15–33 | Divisori e coprimalità |
| 34–56 | Congruenze e inversi |
| 57–81 | Potenze e ordine |
| 82–104 | La costruzione di RSA |
| 105–117 | Il periodo e i fattori |
| 118–140 | La funzione nei registri |
| 141–166 | Fasi e Fourier |
| 167–189 | Il periodo nelle probabilità |
| 190–208 | Ricostruire l’ordine |
| 209–240 | La realizzazione dei circuiti |
| 241–270 | L’algoritmo completo |

Ogni intervallo di capitolo comprende la relativa copertina. L’indice iniziale e i segnalibri del PDF permettono di raggiungere le sezioni.

## Note algebriche facoltative

| Pagina | Nota | Ripresa del testo |
|---|---|---|
| 51 | Un insieme con un’operazione di gruppo | 53 |
| 52 | Il gruppo degli invertibili modulo 15 | 53 |
| 63 | Il sottogruppo percorso dalle potenze | 64 |
| 78 | Le classi laterali di un sottogruppo | 80 |
| 79 | Il conteggio delle classi e il teorema di Lagrange | 80 |
| 94 | La cifratura come automorfismo degli invertibili | 95 |
| 98 | Un residuo descritto mediante due resti | 99 |
| 111 | Le radici di uno e i due segni | 112 |
| 139 | Le coppie di Simon come classi di un sottogruppo | 142 |
| 140 | Il periodo come sottogruppo degli esponenti | 142 |
| 157 | I caratteri del gruppo ciclico | 159 |
| 158 | Le fasi compatibili con un periodo | 159 |
| 165 | Due operazioni sugli stessi otto indici | 166 |
| 181 | La finestra finita e il gruppo degli esponenti | 182 |

Nelle note sulla periodicità si distinguono il gruppo additivo degli esponenti interi, il gruppo moltiplicativo dei residui invertibili e il gruppo ciclico del registro finito. Quando il periodo non divide la dimensione del registro, la funzione troncata non costituisce un problema esatto di sottogruppo nascosto su quel gruppo ciclico. Il confronto fra Hadamard e QFT mantiene inoltre distinte le operazioni XOR e somma con riporto.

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
python3 verifica_algebra.py
```

Il programma esegue 132 controlli se trova `verifiche/figures.py`, come nell’archivio distribuito; senza il generatore grafico esegue i 129 controlli indipendenti. Gli esempi piccoli consentono controlli esaustivi: tutti i messaggi RSA modulo 55, tutti gli ingressi della base computazionale per circuiti QFT da uno a quattro qubit e numerose identità modulari. Questi test non costituiscono un’implementazione efficiente di Shor per numeri grandi.

Il controllo editoriale ha riguardato ogni pagina, compresi testo visibile, definizioni, formule, figure, didascalie e richiami. Al controllo numerico si sono aggiunti la misurazione degli ingombri di TeX, la verifica delle aree di testo nel PDF e l’ispezione individuale delle pagine renderizzate. L’autonomia di lettura si intende lungo il percorso: una pagina può usare concetti sviluppati prima, che vengono richiamati localmente quando necessari.

Per l’integrazione algebrica sono state ispezionate individualmente tutte le nuove pagine e le pagine modificate. Un confronto raster, che esclude soltanto la numerazione nel piè di pagina, verifica che le altre pagine conservino l’aspetto della versione già controllata. I rimandi delle note sono verificati anche nel PDF.

## Riferimenti

Il riferimento espositivo principale è N. David Mermin, *Quantum Computer Science: An Introduction*, Cambridge University Press, 2007, capitolo 3 e appendici pertinenti. La progressione è stata ampliata con prerequisiti aritmetici, calcoli e spiegazioni originali. È disponibile anche il capitolo pubblico degli appunti di Mermin: https://mermin.lassp.cornell.edu/qcomp/chap3.pdf

P. W. Shor, *Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer*, SIAM Journal on Computing 26, 1484–1509, 1997: https://arxiv.org/abs/quant-ph/9508027

R. Jozsa, *Quantum factoring, discrete logarithms and the hidden subgroup problem*, Computing in Science & Engineering 3(2), 34–43, 2001; preprint del 2000: https://arxiv.org/abs/quant-ph/0012084

Testi, esempi e figure sono elaborazioni didattiche originali; il pacchetto non riproduce pagine o figure del libro.
