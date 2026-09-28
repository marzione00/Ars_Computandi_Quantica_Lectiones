# Simulare il mondo: fisica e calcolo

La presentazione segue la costruzione di una simulazione: scegliere i dati che descrivono il sistema, formulare le regole di evoluzione, calcolare le proprietà osservabili e confrontarle con gli esperimenti. Ogni passaggio introduce le informazioni e le risorse richieste dal modello fisico.

## Percorso

| Slide | Contenuto e collegamento con l'informatica |
|---|---|
| 1–21 | Stato classico, aggiornamento numerico, precisione dei dati e sensibilità alle condizioni iniziali. |
| 22–45 | Gas in due compartimenti, rappresentazione mediante bit, conteggi e distribuzioni; generatori pseudocasuali, ricorrenze e inversione di Loschmidt. |
| 46–62 | Onde, fase relativa e sovrapposizione come preparazione al calcolo delle ampiezze. |
| 63–88 | Doppia fenditura, verifica del modello dei cammini indipendenti, somma delle ampiezze e campionamento degli impatti. |
| 89–106 | Rappresentazione del qubit, trasformazioni dello stato e composizione delle operazioni. |
| 107–123 | Memoria della rappresentazione completa, simulazione classica di un circuito, simulazione mediante un sistema quantistico e costo dell'intera procedura. |
| 124–140 | Stato congiunto, correlazioni e vincoli di Bell formulati attraverso due processi con ingressi locali. |
| 141–155 | Ambiente, descrizioni ridotte, perdita di interferenza, controllo e correzione degli errori. |
| 156–185 | Correlazioni nel gas e nel sistema quantistico, eco, cancellazione quantistica, ricorrenze e interpretazioni dell'irreversibilità. |
| 186–192 | Scelta della rappresentazione, operazioni consentite e confronto fra previsioni e misure. |

## Precisazioni che accompagnano i collegamenti

- Nel gas a due compartimenti, una stringa di bit indica il lato occupato da ciascuna particella. Posizioni e velocità richiedono ulteriori dati. Il conteggio delle assegnazioni viene distinto dalla descrizione completa del microstato.
- Una simulazione deterministica può impiegare numeri pseudocasuali per campionare una distribuzione. Il seme rende ripetibile la sequenza. Il ciclo di uno stato digitale finito e la ricorrenza fisica di Poincaré dipendono da ipotesi differenti, esplicitate nelle slide.
- L'inversione ideale di Loschmidt resta ammessa dalle leggi reversibili. La difficoltà di misurare e controllare un gas macroscopico riguarda la realizzazione fisica. Nel modello, lo stato completo corrente può bastare a determinare l'evoluzione: conservare l'intera storia è un compito ulteriore.
- La simulazione dell'interferenza somma le ampiezze e ne ricava le probabilità prima del campionamento. Il confronto con la doppia fenditura precisa quali ipotesi del modello dei cammini vengono esaminate.
- La rappresentazione completa di uno stato puro generale di più qubit richiede un numero esponenziale di ampiezze. Anche una tabella completa delle probabilità classiche su tutte le stringhe di bit cresce esponenzialmente. Stati e problemi particolari possono ammettere rappresentazioni compatte e metodi efficienti.
- Un simulatore classico centrale può riprodurre le probabilità di una coppia quantistica. Il vincolo di Bell riguarda modelli locali con ipotesi specifiche sugli ingressi e sulla loro indipendenza dalla preparazione.
- L'eco, la selezione di risultati nella cancellazione quantistica e l'inversione fisica di un'interazione vengono descritte come operazioni distinte. Le correlazioni necessarie al recupero devono essere conservate nel modello.
- Le tesi di Prigogine sul ruolo fondamentale dell'irreversibilità sono attribuite all'autore. Il limite di memoria del calcolatore, la descrizione statistica e l'interpretazione delle leggi fisiche mantengono ciascuno il proprio significato.

## Sorgenti e impaginazione

Sono conservati il numero e l'ordine delle 192 slide, le macro dei modelli di pagina, le chiamate ai diagrammi e gli overlay. La revisione interviene sui testi e su alcune etichette grafiche. Coordinate, tracciati, colori e dimensioni dei disegni restano quelli della versione precedente. Il template condiviso `sorgenti/common/preambolo_slide.tex` è identico al file ricevuto.

I documenti delle revisioni precedenti sono conservati come storico. Il PDF nella radice dell'archivio corrisponde ai sorgenti della presente edizione.

## Riferimenti

I tre volumi forniti sostengono i passaggi di fisica. I riferimenti aggiuntivi precisano i collegamenti con la simulazione numerica.

- Serge Haroche e Jean-Michel Raimond, *Exploring the Quantum: Atoms, Cavities, and Photons*, §§2.2.2, 2.4–2.6 e 6.1.1: interferenza, correlazioni, decoerenza, informazione quantistica e recupero della coerenza.
- Ilya Prigogine, con Isabelle Stengers, *The End of Certainty*, pp. 23–25, 48–53 e 78–80: reversibilità, problema della misura e dinamica delle correlazioni.
- Ilya Prigogine e Isabelle Stengers, *Tra il tempo e l'eternità*, pp. 113–115: correlazioni prodotte dagli urti e irreversibilità.
- NIST, [Pseudorandom Number Generator](https://xlinux.nist.gov/dads/HTML/pseudorandomNumberGen.html): determinismo, seme e periodo dei generatori.
- David Tong, [Classical Dynamics, §4.2.3](https://www.damtp.cam.ac.uk/user/tong/dynamics/dynhtml/S4.html): ipotesi del teorema di ricorrenza di Poincaré.
- Dominique Levesque e Nicolas Sourlas, [Calculation of Poincaré Recurrence Time and Irreversibility in Statistical Mechanics](https://arxiv.org/html/2402.12910v1): rappresentazione numerica e inversione della dinamica.
- Guifré Vidal, [Efficient Classical Simulation of Slightly Entangled Quantum Computations](https://arxiv.org/abs/quant-ph/0301063): condizioni che consentono una simulazione classica efficiente.
- Nobel Prize, [comunicato del Nobel per la fisica 2022](https://www.nobelprize.org/prizes/physics/2022/press-release/): esperimenti sulle disuguaglianze di Bell.
