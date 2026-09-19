# Istruzioni per continuare questo modulo

## Obiettivo e pubblico

Corso «Quantum e Post-Quantum Computing», per studenti di informatica. Il modulo segue l'introduzione alla simulazione quantistica e i fondamenti matematici. Il problema conduttore consiste nel descrivere un programma che aggiorna ampiezze e fasi, così da prevedere la distribuzione degli esiti.

La lezione richiede teoria, esempi svolti e interpretazione geometrica. I passaggi di un calcolo devono rimanere ricostruibili dal materiale. La prosa è accademica, scorrevole e precisa; evitare slogan, riepiloghi ripetitivi e formule retoriche del tipo «non X ma Y». Le transizioni spiegano quale problema richiede il concetto successivo.

## Template

Conservare formato 16:9, fondo bianco, titoli rossi, testo scuro, diagrammi blu/verde e geometria vettoriale. Il tema Matrix appartiene ai laboratori web e non deve essere trasferito automaticamente alle slide. Ogni sezione ha una copertina con un diagramma significativo. Conservare i comandi di navigazione e i relativi controlli.

## Sorgenti da modificare

La fonte editoriale è il progetto LaTeX nella cartella `sorgenti`. Aprire il file principale `Modulo_03_Circuiti_quantistici.tex`; modificare le lezioni in `sezioni`, i diagrammi in `figure`, l'ordine delle sezioni in `parti` e il template in `stile`. Testo, formule e coordinate dei diagrammi sono già presenti nei file `.tex` e costituiscono la versione da mantenere.

Questo progetto deve rimanere direttamente modificabile e compilabile in LaTeX. Non introdurre generatori Python né file da rigenerare. La struttura dei sorgenti risponde a una richiesta esplicita del docente.

Dopo una modifica, compilare il file principale, controllare i calcoli interessati, leggere la prosa nel contesto e ispezionare le pagine risultanti. Verificare copertine, indici, comandi di navigazione e rimandi semantici. Gli esiti storici dei controlli si trovano in `documentazione/verifiche`; devono essere aggiornati quando si eseguono nuove verifiche, senza presentarli come validazione automatica di modifiche successive.

## Convenzioni scientifiche

- Base a due qubit: 00, 01, 10, 11; il primo fattore è il qubit più significativo.
- Il circuito si legge da sinistra a destra; nel prodotto matriciale agisce prima il fattore a destra.
- Rotazioni: R_sigma(theta) = exp(-i theta sigma/2).
- Il ket ricorrente è (2,i)/sqrt(5), con coordinate di Bloch (0,4/5,3/5).
- La sfera descrive lo stato di un singolo qubit. Una coppia entangled richiede ampiezze congiunte e correlazioni; due sfere locali non ne ricostruiscono lo stato.
- La vista della sfera è ortografica e mantiene la stessa orientazione in tutto il modulo. Evitare viste che proiettino lo stato principale quasi al centro del disegno, senza una spiegazione.
- Distinguere una fase globale dell'intero registro da una fase applicata a un solo ramo di controllo.
- Le statistiche ZZ e XX del confronto fra Bell e miscela distinguono quelle preparazioni; non costituiscono da sole una dimostrazione di una disuguaglianza di Bell.
- La stima della fase include ambiguità del coseno, necessità di nuove preparazioni e limiti dell'approssimazione locale vicino agli estremi.
- Deutsch assume accesso coerente all'oracolo. Il vantaggio dichiarato riguarda il numero di interrogazioni per una risposta esatta.
- La decomposizione elementare della Toffoli contiene sei CNOT, quattro T, tre T-dagger e due H. La verifica scientifica della revisione ha ricostruito la matrice dal circuito disegnato.

## Riferimento

N. David Mermin, *Quantum Computer Science: An Introduction*, Cambridge University Press, 2007. I capitoli e le appendici pertinenti sono indicati nella slide dei riferimenti. Non includere il PDF del libro in pacchetti destinati agli studenti.

## Ambito

Questo archivio riguarda il modulo di slide sui circuiti. Il sito dei laboratori, il relativo deployment e i moduli precedenti sono progetti separati. I due PDF precedenti sono allegati soltanto per la consultazione attraverso i rimandi locali.

## Vincoli consolidati dalla revisione didattica

La versione revisionata comprende 264 pagine, con 244 slide di contenuto. Per aggiornare testi o disegni partire dai sorgenti sezionali inclusi in questo pacchetto; non ricostruire la lezione dai precedenti archivi di 220 pagine.

- Per l’esponenziale delle rotazioni usare il metodo spettrale già costruito nel modulo 2. Un metodo diverso richiede l’introduzione dei suoi strumenti.
- Per ogni nuovo esempio mostrare ampiezze, moduli quadri e coordinate geometriche pertinenti. In una misura, seguire tutti i rami con probabilità non nulla.
- Una H seguita dalla lettura di Z realizza le probabilità di X, etichettando 0 come + e 1 come −. Lo stato fisico lasciato è 0 oppure 1; un’ulteriore H lo converte nell’autostato di X. Conservare questa distinzione.
- Nei diagrammi che confrontano preparazioni alternative usare etichette dirette; le legende prima/dopo spettano alle trasformazioni.
- I progetti di porte controllate devono dichiarare prima le condizioni sui due settori del controllo, poi i fattori e le loro verifiche.
- I pedici 1–7 nel circuito Toffoli identificano le porte di fase. Non cambiano le matrici T e T inversa. In una verifica matriciale quei pedici vanno interpretati soltanto come etichette.
- I risultati generali assunti sono dichiarati esplicitamente: decomposizione di Eulero, universalità esatta e approssimata, simulabilità della famiglia H/S/CNOT. Non presentare un esempio come dimostrazione di uno di questi teoremi.
- Conservare le chiavi semantiche dei rimandi interni. Dopo inserimenti di pagine, aggiornare anche la mappa e la corrispondenza con l’audit.
- Se uno svolgimento non entra in una pagina, separare i passaggi; evitare di ridurre sistematicamente i caratteri.

I file `documentazione/REGISTRO_REVISIONE.md` e `CORRISPONDENZA_PAGINE.json` collegano l’audit precedente alla versione consegnata. I diagrammi della revisione sono conservati nei file `.tex` delle cartelle `sorgenti/figure/sezione_01` … `sezione_12`.
