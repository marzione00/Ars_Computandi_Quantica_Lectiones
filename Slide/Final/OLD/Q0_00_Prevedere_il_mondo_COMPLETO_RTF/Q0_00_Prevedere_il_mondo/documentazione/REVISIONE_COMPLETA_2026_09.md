# Revisione completa del linguaggio

La revisione segue il registro delle otto slide campione approvate: italiano divulgativo di tono accademico, frasi concrete, titoli informativi e terminologia introdotta nel contesto.

Sono stati riesaminati titoli, testi introduttivi, capoversi, domande di passaggio, riquadri ed etichette dei diagrammi in tutte le 192 slide. I testi delle otto slide campione sono stati conservati. Le relative figure condivise recepiscono la revisione delle diciture applicata all'intera presentazione.

## Struttura conservata

Restano invariati il numero e l'ordine dei frame, i modelli di slide, le suddivisioni in sezioni, i comandi LaTeX, gli argomenti che richiamano i grafici e le specifiche degli overlay. Nei file TikZ sono state sostituite soltanto diciture testuali; coordinate, tracciati, colori, dimensioni e animazioni sono conservati.

Il file `sorgenti/common/preambolo_slide.tex` è identico all'originale. In `preambolo_Q0.tex` cambiano soltanto le intestazioni visibili: «Osservazione», «Risultati», «Questioni aperte» ed «Esempio». I nomi delle macro restano quelli del progetto ricevuto.

## Precisioni introdotte nella formulazione

- **Determinismo e previsione, slide 5–45.** Distinzione fra evoluzione determinata e previsione accessibile; ruolo delle condizioni iniziali e della dinamica nella descrizione statistica; condizioni necessarie per i ritorni di Poincaré.
- **Onde e particelle singole, slide 46–88.** Fase relativa, diffrazione da una fenditura e interferenza fra due cammini; esplicitazione dell'ipotesi di indipendenza nel modello classico confrontato con la doppia fenditura. La probabilità è ricavata dal quadrato della lunghezza dell'ampiezza risultante.
- **Qubit e algoritmi, slide 89–123.** Distinzione fra superficie della sfera, miscele ed esiti della misura; proprietà delle porte ideali; schema delle quattro fasi presentato come modello illustrativo. Il vantaggio dipende dall'algoritmo, dal problema e dalle risorse considerate.
- **Correlazioni, slide 124–140.** Una correlazione perfetta per una singola scelta di misura ammette anche una spiegazione classica. Il confronto di Bell richiede più scelte di misura e ipotesi esplicite di località e indipendenza delle scelte dalla preparazione.
- **Decoerenza, slide 141–155.** Distinzione fra statistiche locali e descrizione congiunta; perdita di interferenza separata dal problema del singolo esito. La correzione degli errori utilizza informazioni sulle alterazioni senza leggere direttamente lo stato logico. I requisiti di refrigerazione sono riferiti alle piattaforme appropriate.
- **Confronto finale, slide 156–185.** L'eco recupera componenti reversibili dello sfasamento. Nella cancellazione quantistica condizionata, le frange emergono nei gruppi selezionati mediante il confronto dei risultati; la distribuzione complessiva rimane priva di frange. Le tesi di Prigogine sono attribuite all'autore e distinte dalla descrizione usuale. Il confronto fra strutture dissipative e refrigerazione è circoscritto alle condizioni operative.

## Riferimenti utilizzati

I numeri indicano prima le pagine a stampa, poi le pagine del PDF allegato.

- Serge Haroche e Jean-Michel Raimond, *Exploring the Quantum: Atoms, Cavities, and Photons*: §2.2.2, pp. 36–39 (PDF 47–50), informazione sul cammino; §2.4, pp. 59–67 (PDF 70–78), entanglement, descrizioni locali e cancellazione quantistica; §2.5, pp. 74–76 (PDF 85–87), tempi di decoerenza e stati puntatore; §6.1.1, pp. 299–302 (PDF 310–313), perdita di visibilità e procedure di recupero.
- Ilya Prigogine, con Isabelle Stengers, *The End of Certainty*: pp. 23–25 (PDF 37–39), reversibilità e descrizioni macroscopiche; pp. 48–53 (PDF 62–67), confronto fra problema del tempo e problema della misura; pp. 78–80 (PDF 92–94), evoluzione delle correlazioni.
- Ilya Prigogine e Isabelle Stengers, *Tra il tempo e l'eternità*: pp. 113–115 (PDF 107–109), correlazioni prodotte dagli urti e loro ruolo nella discussione dell'irreversibilità.
- Per il riferimento storico della slide 135: [comunicato ufficiale del Nobel per la fisica 2022](https://www.nobelprize.org/prizes/physics/2022/press-release/), relativo ad Alain Aspect, John F. Clauser e Anton Zeilinger.

La formulazione dei testi è nuova; i riferimenti sostengono i passaggi concettuali verificati.

## Controllo del risultato

Compilazione completata su 247 pagine. Tutte le pagine, comprese le fasi degli overlay, sono state ispezionate; le pagine interessate dalle successive abbreviazioni sono state ricontrollate. Il controllo finale non rileva testi fuori pagina o nella fascia del piè di pagina, né avvisi di contenuto eccedente gli spazi di composizione. Il confronto dei sorgenti è disponibile in `MODIFICHE_TESTUALI.diff`.
