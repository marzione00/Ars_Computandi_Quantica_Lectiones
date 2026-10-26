# L’algoritmo di Grover

Manuale illustrato in formato Beamer, in italiano: 253 pagine, di cui 238 di contenuto, 12 copertine di capitolo e 3 pagine iniziali. Il percorso riprende i prerequisiti quantistici necessari, introduce le definizioni nel testo e le accompagna con esempi numerici. È pensato per la lettura autonoma e per più incontri didattici, non per una sola proiezione integrale.

Ogni pagina di contenuto ha una fascia «Richiami» con le definizioni e le formule usate nel ragionamento corrente. Le spiegazioni, le ipotesi e le soluzioni degli esercizi compaiono nel PDF, senza dipendere dalle note del docente. L’autonomia di lettura si intende lungo il percorso, come in un libro: i richiami aiutano a recuperare concetti già introdotti, senza ripetere ogni volta l’intero capitolo.

## Materiali

- `Lezione_Grover.pdf`: manuale in formato 16:10.
- `Lezione_Grover.tex`: unico sorgente Beamer autonomo. Comprende testo, diagrammi e copertine TikZ, senza immagini esterne.
- `Controllo_slide_per_slide.csv`: registro dell’ispezione individuale di tutte le pagine e dei relativi richiami.
- `Probabilita_Grover.csv`: probabilità teoriche per diversi valori di N, M e numero di iterazioni. Non sono frequenze osservate su un dispositivo.
- `verifica_matematica.py`: controlli numerici indipendenti, con la sola libreria standard di Python.
- `Rapporto_matematico.json`: esito dei 341 controlli automatici.

L’archivio contiene soltanto la versione corrente e i materiali di verifica. Non include file ausiliari di compilazione, immagini di controllo o versioni precedenti.

## Percorso di lettura

| Pagine | Capitolo |
|---|---|
| 1–3 | Titolo e indice |
| 4–20 | Il problema della ricerca |
| 21–41 | Stati e probabilità |
| 42–60 | Oracoli reversibili |
| 61–77 | Quattro candidati |
| 78–96 | Otto candidati |
| 97–122 | Riflessioni e sottospazi |
| 123–145 | La rotazione di Grover |
| 146–174 | Circuiti e ausiliari |
| 175–191 | Più soluzioni |
| 192–209 | Il numero di soluzioni ignoto |
| 210–229 | Amplificazione di ampiezza |
| 230–253 | Costo e uso dell’algoritmo |

Ogni intervallo comprende la copertina del capitolo. L’indice e i segnalibri del PDF permettono di raggiungere le sezioni.

## Esempi e convenzioni

Il primo esempio cerca `11` fra quattro candidati e raggiunge successo certo con una sola iterazione ideale. L’esempio principale cerca `101` fra otto candidati: il successo passa da 1/8 a 25/32, poi a 121/128 e infine scende a 169/512. I calcoli mostrano la media dopo ogni marcatura e distinguono le ampiezze con segno dalle probabilità.

Il predicato `(x2 XOR x1) AND x0` accetta `011` e `101`. Il circuito calcola le condizioni negli ausiliari a e t, applica la fase e ripercorre il calcolo a ritroso. Il testo confronta il caso in cui gli ausiliari vengono ripristinati con quello in cui conservano informazioni sull’ingresso.

Le stringhe sono scritte con il bit più significativo a sinistra; nei circuiti quel bit corrisponde al filo superiore. L’oracolo di fase è O_f, il diffusore è D = 2|s><s| − I e l’iterazione è G = D O_f, con l’oracolo che agisce per primo. La sequenza di porte H X MCZ X H realizza −D. Il segno è globale nell’iterazione non controllata, ma richiede attenzione quando il blocco viene controllato coerentemente.

La geometria usa il piano reale generato dalle componenti valida e non valida del registro. Questo piano non è la sfera di Bloch di un singolo qubit. Gli stati normalizzati delle due componenti richiedono 0 < M < N; i casi M = 0 e M = N vengono trattati separatamente.

Il conteggio vicino al primo picco presuppone M noto. Con M ignoto, la trattazione introduce conteggi casuali, verifica e riavvii, precisando le condizioni della garanzia sul costo atteso. Un tentativo fallito non certifica l’assenza di soluzioni. La sezione sull’amplificazione generale distingue la probabilità iniziale p dalla frazione M/N.

## Compilazione

Occorre una distribuzione LaTeX con XeLaTeX, Beamer, TikZ, Babel con italiano, fontspec, Latin Modern, i pacchetti AMS, booktabs e tabularx. Il carattere principale è Nimbus Sans; il preambolo usa TeX Gyre Heros se Nimbus Sans non è disponibile. Cambiare carattere può modificare gli ingombri e richiede un nuovo controllo dell’impaginazione.

```bash
xelatex -interaction=nonstopmode -halt-on-error Lezione_Grover.tex
xelatex -interaction=nonstopmode -halt-on-error Lezione_Grover.tex
```

La seconda compilazione risolve i riferimenti alle posizioni delle pagine e i segnalibri. Python non è necessario per compilare o modificare il sorgente Beamer.

## Verifiche

```bash
python3 verifica_matematica.py
```

Il programma ricostruisce gli stati, le porte e le distribuzioni indipendentemente dal testo. Usa anche ricorrenze con frazioni esatte e confronti con le formule geometriche. I piccoli esempi consentono verifiche esaustive sui circuiti degli oracoli e sugli ausiliari. La simulazione mediante vettori di stato serve al controllo dei materiali e non costituisce un’implementazione efficiente di Grover su un computer classico.

Alla verifica dei calcoli si aggiungono la lettura di ogni pagina, la misurazione degli ingombri di testo e l’ispezione delle pagine renderizzate. Il registro CSV documenta il controllo sul PDF finale. Il costo delle interrogazioni viene distinto da quello delle porte, della preparazione e dell’accesso ai dati.

## Riferimenti

- N. D. Mermin, *Quantum Computer Science: An Introduction*, Cambridge University Press, 2007, capitolo 4. Appunti pubblici dell’autore, capitolo IV: https://mermin.lassp.cornell.edu/qcomp/chap4.pdf
- L. K. Grover, *A fast quantum mechanical algorithm for database search*, STOC 1996: https://arxiv.org/abs/quant-ph/9605043
- M. Boyer, G. Brassard, P. Høyer, A. Tapp, *Tight bounds on quantum searching*, 1998: https://arxiv.org/abs/quant-ph/9605034
- C. Zalka, *Grover’s quantum searching algorithm is optimal*, 1999: https://arxiv.org/abs/quant-ph/9711070
- G. Brassard, P. Høyer, M. Mosca, A. Tapp, *Quantum Amplitude Amplification and Estimation*, 2002: https://arxiv.org/abs/quant-ph/0005055

Testi, esempi e figure sono elaborazioni didattiche originali. Il pacchetto non riproduce pagine o figure delle opere citate.
