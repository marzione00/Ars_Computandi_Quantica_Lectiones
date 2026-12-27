# Modulo 07 · Protocolli e correzione degli errori

[Corso](../../README.md) · [Dispense](../README.md) · [Apri il PDF](Modulo_07.pdf) · [Sorgente Beamer](../../Sorgenti/Modulo_07.tex) · [English slides](Modulo_07_en.pdf) · [English TeX](../../Sorgenti/Modulo_07_en.tex)

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · Ars Computandi Quantica

La dispensa affronta tre problemi di misura. In BB84 si confrontano le basi e si stimano i disaccordi. Nella codifica superdensa si distinguono quattro stati di Bell. Nella correzione degli errori si legge una sindrome conservando le ampiezze del qubit logico.

## Percorso di lettura

Le [pagine 3–9](Modulo_07.pdf#page=3) riprendono basi, porte e stati di Bell. I quattro capitoli cominciano alle pagine 10, 29, 46 e 57. L’[indice](Modulo_07.pdf#page=2) collega le sezioni e ogni apertura rimanda a due esempi. A pagina 98 si trova la [tabella comparativa dei codici](Modulo_07.pdf#page=98). I riferimenti sono a pagina 100 e le note del sorgente riportano le fonti puntuali.

| Argomento | Vai alla prima pagina | Pagine |
| --- | --- | ---: |
| M7.01 | [Registri, due basi e stati di Bell](Modulo_07.pdf#page=1) | 1–9 |
| M7.02 | [Chiave condivisa e cifratura monouso](Modulo_07.pdf#page=10) | 10–13 |
| M7.03 | [BB84, basi e selezione delle misure](Modulo_07.pdf#page=14) | 14–20 |
| M7.04 | [Disturbo e campionamento](Modulo_07.pdf#page=21) | 21–26 |
| M7.05 | [Versione con coppie entangled](Modulo_07.pdf#page=27) | 27–28 |
| M7.06 | [QKD in una rete di comunicazione](Modulo_07.pdf#page=29) | 29–36 |
| M7.07 | [Perdite, reti e vincoli operativi](Modulo_07.pdf#page=37) | 37–45 |
| M7.08 | [Codifica superdensa](Modulo_07.pdf#page=46) | 46–50 |
| M7.09 | [Stato locale, stato congiunto e informazione](Modulo_07.pdf#page=51) | 51–56 |
| M7.10 | [Codifica a tre qubit e parità](Modulo_07.pdf#page=57) | 57–67 |
| M7.11 | [Errore di fase, errore combinato ed errore continuo](Modulo_07.pdf#page=68) | 68–72 |
| M7.12 | [Osservabili di controllo e sindromi](Modulo_07.pdf#page=73) | 73–76 |
| M7.13 | [Codice a cinque qubit](Modulo_07.pdf#page=77) | 77–82 |
| M7.14 | [Steane e parole logiche](Modulo_07.pdf#page=83) | 83–88 |
| M7.15 | [Codifica e operazioni logiche](Modulo_07.pdf#page=89) | 89–93 |
| M7.16 | [Propagazione e ripristino degli ausiliari](Modulo_07.pdf#page=94) | 94–95 |
| M7.17 | [Codice a nove qubit](Modulo_07.pdf#page=96) | 96–97 |
| M7.18 | [Confronto dei codici e chiusura](Modulo_07.pdf#page=98) | 98–100 |

## Esempi interattivi

Aprire `index.html` dalla radice del corso e scegliere il Modulo 07. Ogni argomento contiene una verifica con soluzione e le letture associate.

- **Codifica due bit** mostra le quattro scelte di Alice e il risultato della decodifica di Bob. Con il messaggio 11 si vede come la CNOT separi la parità dal segno relativo. La Hadamard finale rende leggibile il primo bit.
- **Misura la sindrome** permette di attivare le tre inversioni singolarmente o insieme. Con la sola X sul filo centrale si legge 11. Le inversioni sui fili 2 e 1 producono invece 01, come un errore singolo sul filo 0. La correzione prevista per quell’errore scambia le parole logiche.

## Convenzioni e revisione

Il qubit 0 è a destra nelle stringhe. Gli indici dei controlli si leggono nell’ordine dichiarato accanto a ciascuna tabella. A pagina 69 si usa la convenzione `Y = ZX = iσᵧ`. L’inversa esatta è `XZ`. Il codice di Shor delle pagine 96–97 è il codice a nove qubit per la correzione degli errori.

La revisione conserva la numerazione delle 100 pagine. A pagina 13 la segretezza del cifrario monouso è illustrata con una probabilità condizionata. Alle pagine 21–24 il calcolo usa un modello statistico di disturbo sui dati selezionati. Le pagine 25–26 esplicitano il ruolo dell’unitarietà. Il numero in basso a destra rimanda alla [dispensa precedente](https://github.com/marzione00/Ars_Computandi_Quantica_Lectiones/blob/31b3b6e0907ce1af394486ba48781a21a1286ed0/Slide/Modulo_07/Protocolli_quantistici_revisione_integrale.pdf).

## Compilazione e verifiche

Il [sorgente](../../Sorgenti/Modulo_07.tex) usa Beamer in formato 16∶9, il [marchio](../../Sorgenti/comune/marchio.pdf), i caratteri del corso e il file comune [grafici.tex](../../Sorgenti/comune/grafici.tex). I diagrammi del modulo hanno chiavi che iniziano con `m07:`. Dalla radice del corso si eseguono i seguenti comandi.

```sh
python3 strumenti/compila.py --modulo 7
python3 Slide/Modulo_07/verifica_matematica.py
python3 strumenti/controlla.py
```

Per la compilazione diretta si usa `latexmk` nella cartella `Sorgenti`, come indicato nella [guida ai sorgenti](../../Sorgenti/README.md).

Il [programma di verifica](verifica_matematica.py) usa la libreria standard di Python e ricava dai sorgenti le griglie dei controlli e le tabelle delle pagine 80 e 85. Riproduce inoltre esempi di campionamento, decodifica, misura e recupero. Il [rapporto dei 389 controlli](Rapporto_matematico.json) distingue i gruppi di prove. Il [registro delle 100 pagine](Controllo_slide_per_slide.csv) riepiloga i controlli del PDF.

## Riferimenti

- N. D. Mermin, *Quantum Computer Science: An Introduction*, Cambridge University Press, 2007. Capitoli 1 e 5, §§6.1–6.2 e 6.4, appendice N.
- NATO, Digital Policy Committee, [Position Paper on Quantum Key Distribution](https://www.kyberturvallisuuskeskus.fi/files/media/publication/NATO_Position-QKD.pdf), AC/322-D(2026)0037, 11 agosto 2026, allegato 1. Il secondo capitolo presenta la valutazione della NATO alla data del documento.
- N. J. Cerf e C. Adami, [Negative Entropy and Information in Quantum Mechanics](https://doi.org/10.1103/PhysRevLett.79.5194), *Physical Review Letters* 79, 5194–5197 (1997).
- G. Bowen, [Classical Information Capacity of Superdense Coding](https://doi.org/10.1103/PhysRevA.63.022302), *Physical Review A* 63, 022302 (2001).
