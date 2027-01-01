# Manutenzione del sito didattico

La pagina iniziale è [index.html](../index.html). HTML, fogli di stile, JavaScript e caratteri sono locali. Il sito funziona da una copia estratta della repository, anche senza un server. Il browser può limitare il salvataggio dei segnalibri quando si usa un file locale.

## Pubblicazione

A ogni aggiornamento di `main` il flusso [pubblica.yml](../.github/workflows/pubblica.yml) esegue `strumenti/controlla.py`, raccoglie con `strumenti/prepara_sito.py` i soli file richiamati dalla pagina e li pubblica su GitHub Pages. Se un controllo fallisce, resta in linea la versione precedente. Online i collegamenti a sorgenti e notebook aprono GitHub.

## I tre percorsi

La pagina iniziale e l’indice dei moduli raggruppano le dispense in tre aree. La definizione `tracks` in [corso.js](corso.js) alimenta le copertine, l’indice, i collegamenti di ritorno dai moduli e i risultati della ricerca. I numeri dei moduli e gli indirizzi delle lezioni restano invariati.

Il testo di apertura di ciascun modulo è nel campo `introduzione` del relativo oggetto in `catalogo.js`. Per l’inglese si usano `inglese.introduzione` nei Moduli 01–16 e `qml.en` nei Moduli 17–24. Quando cambia un esempio, controllare nelle due lingue i dati iniziali, l’unità di misura e la corrispondenza con la dispensa.

| Area | Moduli | Italiano | English |
| --- | --- | --- | --- |
| Quantum Computing | 01–08 | [Indice](../index.html#moduli/it/qc) | [Outline](../index.html#moduli/en/qc) |
| Quantum Information | 09–16 | [Indice](../index.html#moduli/it/qi) | [Outline](../index.html#moduli/en/qi) |
| Quantum Machine Learning | 17–24 | [Indice](../index.html#moduli/it/qml) | [Outline](../index.html#moduli/en/qml) |

La sfera di Bloch apre il simulatore delle misure di Pauli. La doppia fenditura introduce l’interferenza di M1.08. Le sfere della coppia di Bell rappresentano gli stati ridotti, entrambi massimamente misti. I filamenti fra i due centri evocano le correlazioni. La superficie a sella rappresenta la funzione `f(x,y) = xy/2` della guida QML. Nel simulatore della parità, ai quattro vertici del quadrato il valore è +1/2 per segni uguali e −1/2 per segni opposti.

Le quattro tavole del sito sono disegnate in [TikZ](../Sorgenti/Sito/Percorsi.tex). Gli SVG contengono tracciati vettoriali e si aprono anche senza connessione. Per rigenerarli dalla radice servono pdfLaTeX con TikZ e standalone, pdftocairo e SVGO 4. La compilazione dei moduli e la pubblicazione su GitHub Pages usano i file già presenti.

```sh
set -e
tmp=$(mktemp -d)
pdflatex -halt-on-error -output-directory="$tmp" Sorgenti/Sito/Percorsi.tex
i=0
for nome in bloch qc qi qml; do
  i=$((i+1))
  pdftocairo -f "$i" -l "$i" -svg "$tmp/Percorsi.pdf" "$tmp/$nome.svg"
  svgo --precision=2 "$tmp/$nome.svg" -o "sito/$nome.svg"
done
```

Dopo una modifica, controllare nelle due lingue che ogni area contenga otto moduli, che il cambio di lingua torni alla stessa area e che la ricerca trovi le tre voci. Su uno schermo stretto i collegamenti rapidi precedono le copertine. Le descrizioni accessibili delle immagini si modificano in `corso.js`.

## Dati e navigazione

- [catalogo.js](catalogo.js) contiene moduli, lezioni, letture, guide ed esercizi. L’assegnazione a `window.CORSO` racchiude un oggetto JSON. Conservare le virgolette doppie e omettere le virgole finali.
- [verifiche.js](verifiche.js) contiene le domande con soluzione in italiano di tutti i moduli. La chiave stabile della lezione collega una domanda alla sua soluzione.
- [corso.js](corso.js) compone gli indici, la ricerca e le pagine di studio. Gli indirizzi interni usano frammenti, per esempio `#modulo/1`, `#lezione/M1.08`, `#lezione/M2.29`, `#lezione/M3.09`, `#lezione/M4.14`, `#sorgenti` e `#libri/G`.
- [stile.css](stile.css) definisce l’aspetto del sito. Le licenze dei caratteri sono nella cartella [fonts](../Sorgenti/comune/fonts/).

Le lezioni riportano pagine PDF a partire da 1. Le letture indicano la sezione e le pagine dell’edizione a stampa. Le voci di approfondimento estendono l’argomento. I libri restano indicati in bibliografia.

La pagina `#sorgenti` collega i ventiquattro file per lingua della cartella [Sorgenti](../Sorgenti/) e riporta i comandi di compilazione. Ogni pagina di modulo contiene il rimando al proprio file. Il nome del sorgente si ricava dal numero del modulo.

Il campo `inglese` di ogni modulo contiene il titolo e il PDF dell’edizione inglese. Le due edizioni hanno la stessa numerazione, quindi le pagine di argomento aprono il PDF inglese allo stesso punto.

La [pagina inglese del corso](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#corso/en) conserva la lingua nella barra di navigazione e negli indirizzi di moduli, lezioni, libri, esercizi e sorgenti. Per cambiare lingua si usa il collegamento accanto al titolo. La ricerca accetta sia `M09.04` sia `M9.04`. La richiesta `9:24` apre la pagina 24 del PDF nella lingua corrente. Quando manca il titolo della singola slide il risultato riporta quello dell’argomento.

Per ogni modulo, `inglese.parti` segue l’ordine delle sezioni e `inglese.lezioni` usa gli identificativi italiani. Nei Moduli 01–16 la scheda inglese mostra la domanda e la soluzione contenute in `inglese.lezioni[id].verifica`, insieme ai collegamenti alle singole pagine e alle letture. Per M5.05, M5.07, M5.08 e M5.09 rimane il rimando alla verifica in italiano. Le verifiche italiane restano in `verifiche.js`. Le due lingue condividono il calcolo dei simulatori. Quando si cambia lingua nella stessa lezione si conservano i cursori, le opzioni, il messaggio selezionato, gli errori attivi e lo stato di apertura della soluzione.

Nella [bibliografia](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#libri/en) un libro raggruppa gli argomenti per modulo. Il riferimento che parte dalla lezione contiene il suo identificativo, per esempio `#libri/N/en/M24.20`. La stessa riga in italiano si apre con `#libri/N/it/M24.20`. L’indice distingue le letture di base dagli approfondimenti e collega ciascuna voce alla lezione. Per aggiungere una voce si aggiornano i riferimenti in `letture` o `approfondimenti` della lezione. I due indici vengono costruiti dagli stessi dati.

La pagina `#esercizi/en` accosta le edizioni di ogni dispensa in base al suffisso `_en.pdf`. Per le raccolte A4 il campo `pdfEN` affianca il file italiano. Per ogni attività `problemPDF` e `solutionPDF` indicano i due fogli inglesi. La [procedura di compilazione](../Sorgenti/QK15_A4/) estrae le pagine delle raccolte. Il controllo di pubblicazione confronta i testi di ciascun foglio e dell’appendice con le pagine corrispondenti e verifica le dimensioni A4. Verifica inoltre che le edizioni corrispondano e che i titoli inglesi di sezioni, lezioni e attività siano presenti.

Nei LAB 03 e 04 il campo `notebook` rimanda al quaderno bilingue. Le voci `starterEN` e `notebookEN` aprono rispettivamente la traccia e lo svolgimento in inglese dalle pagine Esercizi e Sorgenti e dalla ricerca. I collegamenti funzionano anche nella copia locale del repository. Prima della pubblicazione, `strumenti/controlla.py` confronta le consegne, i rimandi alle dispense e la struttura delle celle. La verifica numerica si esegue separatamente, con le dipendenze del laboratorio.

I due archivi QK15 inglesi usano `programmiEN`. Le voci `problemNotebook` e `solutionNotebook` aprono i singoli notebook nella pagina dell’attività. Il controllo esegue [notebook_en.py](../Slide/QK15/notebook_en.py) e confronta i file distribuiti negli ZIP con quelli che si leggono su GitHub.

Il campo `parti` raggruppa le lezioni nel sito. Nel Modulo 02 il campo `capitoli` elenca le 31 aperture del PDF. Ogni voce in `titoli` corrisponde a un segnalibro del PDF. La ricerca per numero di pagina accetta sia `321` per tutte le dispense indicizzate, sia `2:321` per il singolo modulo.

Nella lezione **Regola di Born** il grafico usa un qubit puro con ampiezze √(1 − p) ed exp(iφ)√p. Per p = 0,2 e φ = 90° le probabilità di +1 lungo X, Y e Z sono 0,5, 0,9 e 0,8. Agendo sulla sola fase, la previsione per Z resta invariata.

Nel Modulo 03 i titoli dei capitoli indicano argomenti generali. Il campo `inizio` identifica la prima slide del capitolo e il campo `codice` segue l’indice del PDF. Gli identificativi delle lezioni restano invariati. Per aprire il circuito di Deutsch usare `#lezione/M3.09`. Il simulatore calcola le quattro ampiezze reali nella base ordinata 00, 01, 10, 11. Il passo 0 mostra l’ingresso, il passo 1 le due Hadamard, il passo 2 l’azione dell’oracolo e il passo 3 la ricombinazione.

Per il controllo del circuito provare le quattro funzioni a un bit. Con il bersaglio in |−⟩ la probabilità di leggere 1 coincide con f(0) ⊕ f(1). Con il bersaglio in |+⟩ è sempre nulla.

Nel Modulo 04 i 15 argomenti conservano gli identificativi da M4.01 a M4.15. Il campo `capitoli` elenca le 13 sezioni e l’appendice. La ricerca `4:157` apre la pagina di confronto. Il grafico di `#lezione/M4.14` riporta le probabilità ideali dei due algoritmi per le stringhe 10, 11, 101 e 111. È disponibile anche in M4.08, M4.09 e M4.10.

Per ogni colonna la somma delle probabilità deve essere uno. Per 101, Simon ammette 000, 010, 101 e 111. Per 111 ammette 000, 011, 101 e 110. In entrambi i casi gli esiti ammessi hanno probabilità 1/4.

Nel Modulo 05 i 9 argomenti da M5.01 a M5.09 coprono le 208 pagine del PDF. Le voci di `capitoli` corrispondono agli undici capitoli e all’appendice, che si apre a pagina 201. Il campo `parti` le raggruppa in cinque sezioni per la navigazione. Con la ricerca `5:174` si apre la lettura della misura 614.

Nel Modulo 06 i 14 argomenti da M6.01 a M6.14 coprono le 253 pagine del PDF. Le voci di `capitoli` corrispondono alle 12 aperture della dispensa. Il campo `parti` le raggruppa in sei sezioni per la navigazione. Con la ricerca `6:86` si apre il calcolo della probabilità alla seconda iterazione.

Il grafico di `#lezione/M6.05` è disponibile anche in M6.04, M6.07 e M6.10. Le barre rappresentano le probabilità ideali per k da 0 a 8. Il calcolo usa ampiezze espresse in unità di 1/√N. A ogni passo si cambia il segno delle ampiezze valide e si riflettono tutte le ampiezze rispetto alla nuova media. I valori esatti si confrontano con la [tabella del modulo](../Slide/Modulo_06/Probabilita_Grover.csv). Per una soluzione su otto i primi quattro valori sono 1/8, 25/32, 121/128 e 169/512. Per zero soluzioni tutte le probabilità valgono zero, per otto su otto valgono uno.

Nel Modulo 07 i 18 argomenti da M7.01 a M7.18 coprono 100 pagine. Le quattro aperture di capitolo sono alle pagine 10, 29, 46 e 57. Il sito raggruppa i prerequisiti sotto 00 e divide l’ultimo capitolo tra 04A e 04B. La ricerca `7:65` apre l’esempio di recupero dopo un errore sul qubit centrale.

- In `#lezione/M7.08` e M7.09 verificare che la scelta di ciascuno dei quattro messaggi produca gli stessi due bit in uscita. Alice applica prima la porta X se il secondo bit vale 1, poi Z se il primo vale 1.
- In `#lezione/M7.10` e M7.16 provare le otto combinazioni delle tre inversioni. Il recupero ripristina la parola iniziale per zero o un’inversione. Due o tre inversioni producono lo scambio delle due parole logiche. Confrontare il risultato con le pagine 64 e 67.

Nel Modulo 08 gli argomenti M8.01–M8.30 seguono la numerazione dei notebook L8. I capitoli cominciano alle pagine 3, 16, 29, 42 e 55. La ricerca `8:32` apre il circuito di sindrome.

- In `#lezione/M8.03` portare la fase a zero e confrontare p = 25% con p = 75%. La probabilità di zero passa dal 75% al 25% e la visibilità resta al 50%.
- In `#lezione/M8.11` mantenere p = 10%. Con r = 0%, 50% e 100% il tasso a tre fili deve assumere i valori 2,8%, 6,4% e 10%. Gli argomenti M8.05 e M8.08 aprono lo stesso confronto con errori indipendenti.

## Modulo 09

Le 148 pagine sono ripartite fra M9.01 e M9.26. Gli otto capitoli iniziano alle pagine 2, 19, 37, 57, 77, 97, 115 e 135. La guida e gli esercizi occupano le pagine 146 e 147. I riferimenti W usano le pagine a stampa della seconda edizione di Wilde.

In M9.04 il selettore cambia la separazione α fra i segnali. Il cursore θ ruota la base di misura. Con «Verifica» e lettere equiprobabili, α = 60° e la base ottima θ = −15° dà il 93,301%. «Ripristina» riporta agli stati di pagina 2, condivisi con M9.05, M9.11 e M9.12. Con pesi uguali la base Z dà 82% e quella ottima 90%. Con probabilità iniziale di A pari al 90% i risultati sono 96,4% e circa 96,648%.

## Modulo 10

Le 144 pagine coprono gli argomenti da M10.01 a M10.24. Gli otto capitoli iniziano alle pagine 2, 19, 37, 55, 73, 91, 109 e 127. La guida si trova a pagina 142 e l’indice degli esercizi a pagina 143.

Il simulatore di M10.01, M10.03, M10.05, M10.19 e M10.20 mostra la popolazione eccitata ricevuta da Bob e dall’ambiente. Con p = 50% e γ = 36% controllare i risultati 32% e 18%. Selezionando l’esercizio 1 si ottengono 40,96% e 23,04%. La probabilità del più in X è 88,4%.

## Modulo 11

Le lezioni M11.01–M11.24 coprono le 176 pagine di entrambe le versioni. Gli otto capitoli cominciano alle pagine 2, 23, 45, 67, 89, 111, 133 e 155. Le pagine 174–176 raccolgono la guida, gli esercizi e i riferimenti.

Le lezioni M11.04, M11.05, M11.06 e M11.14 includono il simulatore del canale binario. Con ingressi uniformi e probabilità di inversione del 10%, il guadagno vale circa 0,53100 bit. Il pulsante della pagina 31 porta a 0,41230 bit. L’esercizio 2 porta a 0,21214 bit.

## Modulo 12

Le lezioni M12.01–M12.24 coprono le 146 pagine delle due dispense. Gli otto capitoli iniziano alle pagine 2, 19, 37, 55, 73, 91, 109 e 127. Le ultime tre pagine raccolgono la guida, gli esercizi e le fonti.

Il simulatore compare nelle lezioni M12.03, M12.15, M12.17, M12.18, M12.20 e M12.24. Con quattro segnali e tre qubit, il pulsante “Usa tutti i posti” porta la massa da 0,8192 a 0,896. La fedeltà con il riferimento del codice con sostituzione fissa è il quadrato della massa. Il pulsante “Pagina 138” imposta venti segnali e sedici qubit.

## Modulo 13

Le lezioni M13.01–M13.24 coprono le 136 pagine di ciascuna edizione. Gli otto capitoli iniziano alle pagine 2, 18, 35, 52, 69, 86, 103 e 120. Seguono la guida, gli esercizi e le fonti.

Il simulatore è nelle lezioni M13.12–M13.15, M13.17, M13.18 e M13.20. Con quattro coppie, peso minore 0,2 e due ebit, il protocollo per tipo produce in media 0,2944 ebit per coppia in ingresso. La probabilità di ottenerne almeno due è 0,5888. Nel verso opposto due ebit consentono una fedeltà ottima di 0,7168. Il pulsante “Due copie” riprende la misura del quarto capitolo.

## Modulo 14

Le lezioni M14.01–M14.24 coprono le 154 pagine di ciascuna edizione. Gli otto capitoli iniziano alle pagine 2, 20, 39, 58, 77, 96, 115 e 134. Seguono la guida, gli esercizi e le fonti.

Il simulatore è nelle lezioni M14.03, M14.05, M14.06, M14.08, M14.09, M14.14, M14.18, M14.20 e M14.22–M14.24. Con “Due lettere” si confrontano la misura di Helstrom, il codice di parità e la capacità del canale cq binario puro. Con “Cancellazioni” si distingue la probabilità di ricevere abbastanza equazioni dalla probabilità di poterle risolvere in modo univoco. Le medie si riferiscono a matrici binarie casuali, con elementi indipendenti ed equiprobabili.

## Modulo 15

Le lezioni M15.01–M15.24 coprono le 174 pagine di ciascuna edizione. Gli otto capitoli iniziano alle pagine 2, 22, 43, 64, 85, 106, 127 e 148. Le pagine 166–171 sviluppano il campionamento comune, il converso per codifiche generali e il passaggio a una garanzia uniforme. La guida, gli esercizi e le fonti si trovano alle pagine 172–174.

Il simulatore nelle lezioni M15.02–M15.06, M15.09, M15.11, M15.12, M15.14, M15.18, M15.21 e M15.22 confronta l’errore di Bob e il successo di Eve per un bit uniforme di parità. La lunghezza del blocco varia da 1 a 50. Il parametro p è la probabilità di cancellazione per uso. Le capacità riportate sono asintotiche e senza assistenza.

## Modulo 16

Le lezioni M16.01–M16.24 coprono le 128 pagine di ciascuna edizione. Gli otto capitoli iniziano alle pagine 2, 17, 33, 49, 65, 81, 97 e 113. Seguono la guida, gli esercizi e le fonti.

Il simulatore è nelle lezioni M16.01, M16.03, M16.06–M16.09 e M16.22–M16.24. Su cento usi ideali permette di scegliere le coppie disponibili e la richiesta in bit e qubit. Le barre ripartiscono gli usi alla massima consegna classica compatibile con la richiesta quantistica. Il testo indica i costi della consegna richiesta.

## Revisione di un modulo

1. Conservare il numero di modulo e gli identificativi delle lezioni ancora valide, così i segnalibri continuano a funzionare. Per un argomento nuovo assegnare una chiave univoca.
2. Aggiornare il percorso del PDF, la lunghezza, gli intervalli contigui delle lezioni e i riferimenti bibliografici. Quando disponibili, aggiungere le parti e l’elenco dei titoli pagina per pagina.
3. Inserire la coppia di stringhe con domanda e soluzione in `verifiche.js` per l’italiano e in `inglese.lezioni[id].verifica` nel catalogo per l’inglese, usando lo stesso identificativo.
4. Controllare rimandi, impaginazione, formule e fonti. Aggiornare lo stato dell’edizione nel catalogo e nei due indici Markdown.
5. Eseguire `python3 strumenti/controlla.py` dalla radice. Con PyMuPDF installato il controllo comprende le pagine dei PDF e i rimandi interni di tutti i moduli.
6. Aprire il sito da una copia pulita, cercare un termine, provare le letture e le verifiche, seguire un collegamento al PDF e tornare alla lezione. Ripetere su uno schermo stretto.

Per una prova locale via HTTP si può usare `python3 -m http.server 8000 --bind 127.0.0.1` nella radice e aprire [il corso in locale](http://127.0.0.1:8000/). Il segnalibro resta nel browser. Nessun dato di studio viene inviato a un server dal codice del sito.

La repository contiene anche archivi storici e materiale di lavoro. Per una distribuzione separata usare solo gli asset e le dispense indicati nel catalogo, rispettando le condizioni di accesso del corso.

## Modulo 17

Le 24 lezioni di [Apprendimento statistico e decisione](../Slide/Modulo_17/README.md) coprono le 120 pagine di entrambe le edizioni. La pagina del modulo collega anche i due notebook. In M17.04 la soglia iniziale è 1 e i quattro vertici sono equiprobabili. Il classificatore affine sbaglia soltanto D, con rischio 25%. La sorgente del Modulo 16 porta il peso di D al 45%. Con vertici bilanciati e inversioni al 10%, il rischio atteso è 30% per la retta e 10% per la regola del prodotto. Il comando Ripristina riporta allo stato iniziale. La simulazione è analitica e funziona anche senza rete.

## Modulo 18

Le 24 lezioni di [Rappresentazione dei dati e algebra lineare](../Slide/Modulo_18/README.md) coprono le 120 pagine delle due edizioni. Gli esperimenti mostrano probabilità teoriche. In M18.05, a fase zero, gli esiti positivi di X, Y e Z hanno probabilità 98%, 50% e 36%. Una fase di 90° porta le prime due al 50% e al 98%. La scala cambia la norma iniziale e lascia fisse le probabilità.

In M18.20, con termine noto (1, 1) e C = 1, il successo ha probabilità 17/32. Impostando C = 0,5 si passa a 17/128. Invertendo il segno della seconda componente del termine noto si inverte la media di X nello stato accettato. Le probabilità condizionate dei due indici rimangono 1/17 e 16/17.

## Modulo 19

Le 24 lezioni di [Kernel quantistici e apprendimento non supervisionato](../Slide/Modulo_19/README.md) coprono le 120 pagine di entrambe le edizioni. I due simulatori mostrano valori analitici del modello ideale. In M19.09, con θ = 45°, t = 0,5 e λ = 0,25, il kernel e il circuito danno circa 0,14645 e la regressione sul prodotto dà 0,125. A 30° sul vertice A i primi due valori diventano 0,2 per il kernel e 0,25 per il circuito.

In M19.18, a 45° i costi della divisione per lati, per diagonali e con un punto isolato sono rispettivamente 1, 3/2 e 7/6. A zero gradi i tre costi sono nulli e la quota di varianza spiegata è indefinita. A 90° i tre costi valgono due e la quota della parità è un terzo.

## Modulo 20

Le 24 lezioni di [Reti neurali quantistiche e apprendimento per rinforzo](../Slide/Modulo_20/README.md) seguono gli stessi intervalli nelle due edizioni. I simulatori calcolano attese ideali in funzione dell’angolo, impostato in gradi per facilitare la selezione dei punti notevoli.

In M20.05, con θ = 45° e η = 0,2, la perdita scende da 0,125 a circa 0,08027 con il passo ordinario e a 0,04660 con quello naturale. Con η = 4 il passo ordinario supera il minimo.

In M20.20, con θ = 60° e senza esplorazione, il premio medio è 0,35 e il gradiente è circa 0,25981. La varianza è 0,25 per b = 0,35 e scende a 0,16 per b = 0,65. A supporto ridotto il pannello segnala che il rapporto logaritmico per l’azione mancante è indefinito.

## Modulo 21

Le 24 lezioni di [Addestrabilità e generalizzazione](../Slide/Modulo_21/README.md) riprendono il gradiente del Modulo 20 e seguono il confronto statistico fino ai dati di Iris.

Nella lezione M21.07 il simulatore scompone la varianza della derivata della parità per rotazioni indipendenti e uniformi su un periodo. A 8 qubit con 400 misure per lato, il rapporto fra il contributo delle misure e quello degli angoli è 0,31875. A 12 qubit sale a 5,11875. Servono almeno 2048 misure per lato per riportarlo sotto uno.

La lezione M21.24 usa i venti punteggi del test prodotti da `verifica.py`. Con soglia zero il kernel riconosce 9 virginica su 10 e tutte le versicolor. Il valore −0,30 corregge l’unico errore su questi dati. Il valore −0,40 introduce due falsi positivi. Il confronto esplorativo richiede un altro campione per la valutazione di una nuova soglia.

## Modulo 22

Le 24 lezioni di [Modelli generativi quantistici](../Slide/Modulo_22/README.md) seguono una distribuzione di quattro stringhe. L’archivio didattico contiene 450 coppie 00, 50 coppie 01, 50 coppie 10 e 450 coppie 11.

In M22.05 il parametro q indica la probabilità di invertire il primo bit. Con q = 0,5 il modello indipendente ha distanza di variazione totale 0,40 e MMD al quadrato 0,16 rispetto all’archivio. Il primo passo di discesa usa la derivata esatta e riporta il risultato alla risoluzione del cursore, pari a 0,001. Con q = 0,1 le due distanze si annullano.

In M22.24 si confrontano due sorgenti equiprobabili con la stessa distribuzione nella base di calcolo, una coerente e una diagonale. Con q = 0,1 la misura completa in base X raggiunge il 77,5%, il circuito inverso il 79,5% e la misura ottima circa l’80,53%. Con q = 0 la sola parità in base X raggiunge il limite di Helstrom del 75%.

## Modulo 23

Le 24 lezioni di [Apprendimento da stati quantistici](../Slide/Modulo_23/README.md) vanno dalla distinzione fra uno stato di Bell e la miscela diagonale alla classificazione delle configurazioni di una catena di Ising. Gli otto capitoli iniziano alle pagine 2, 16, 28, 40, 55, 67, 79 e 98.

Nelle lezioni M23.07, M23.08, M23.11, M23.13 e M23.14 il primo simulatore calcola gli errori standard teorici per XX. Con 900 copie e p = 0,10 si trovano 0,02000, 0,03464 e 0,09638. L’ultima barra usa lo stimatore lineare con peso nove. I conteggi simulati si trovano nei due quaderni.

Nelle lezioni M23.19 e M23.21 il secondo simulatore ripartisce le copie fra misure in Z e in X. La regola confronta tre sorgenti equiprobabili. Il pulsante di ottimizzazione prova tutte le ripartizioni per il numero di copie scelto. Con quattro copie il rischio minimo della regola è 1/12.

## Modulo 24

Le 24 lezioni di [Processi quantistici e vantaggio computazionale](../Slide/Modulo_24/README.md) seguono la stima di un errore di fase dalle prime misure fino al confronto a tempo fissato. I capitoli iniziano alle pagine 2, 16, 28, 40, 55, 67, 79 e 98.

Nelle lezioni M24.08, M24.10, M24.11, M24.12 e M24.24 il primo simulatore calcola l’RMSE teorico della stima del peso di Z. Con 1.200 usi e rumore noto del 3% le barre danno 0,01723 per le sonde locali, 0,00866 per Bell ideale, 0,02027 per la lettura rumorosa diretta e 0,00985 dopo la correzione. La scala segue il valore massimo. La pagina 117 aggiunge il tempo necessario alla calibrazione.

Nelle lezioni M24.19, M24.20 e M24.21 il secondo simulatore confronta una misura di X e una di Y. Il tempo è espresso nelle unità definite a pagina 79. Con peso iniziale 0,90 per A e tempo due, la lettura di X lascia invariato il peso. Quella di Y lo porta a 0,99209 oppure a 0,39253. Al tempo tre la lettura ideale di X identifica la frequenza in una sola prova.

## Percorso di Quantum Machine Learning

Le pagine [in italiano](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#qml) e [in inglese](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#qml/en) usano i dati della proprietà `qml` dei Moduli 17–24. I testi di presentazione e i nomi degli esperimenti sono bilingui. Ogni guida collega indici, simulatori e lezioni nella lingua scelta. Ogni esercizio usa il titolo italiano del catalogo, il titolo inglese dei segnalibri e la pagina successiva per la soluzione.

Per aprire direttamente una sezione si usa `#qml/it/19` oppure `#qml/en/19`. Al posto del numero si può indicare `square` per le quattro previsioni sul quadrato oppure `bell` per i conteggi in due basi. La lezione e la pagina di modulo permettono di risalire al relativo capitolo della guida. Tutti i conteggi dipendono dai dati del catalogo.

### Lezioni e simulatori bilingui

Alle pagine italiane `#modulo/19` e `#lezione/M19.09` corrispondono [Module 19](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#modulo/19/en) e [Predictions on the square](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#lezione/M19.09/en). Il collegamento in alto cambia la lingua senza perdere i parametri del simulatore e la soluzione aperta nella lezione. Il segnalibro salva anche la lingua. La ricerca nelle pagine inglesi riguarda tutti i moduli e accetta titoli, codici come `M19.09` e pagine come `19:36`. La pagina `#qml/en/exercises` mostra gli otto elenchi di esercizi già aperti.

Nei Moduli 17–24 il campo `inglese.lezioni` di `catalogo.js` associa a ciascun identificativo un `titolo` e una `verifica` composta da domanda e soluzione. Intervalli di pagina, fonti e riferimenti sono condivisi con l’italiano. I titoli delle sezioni web sono in `inglese.parti` e quelli delle pagine in `inglese.titoli`. Il controllo di pubblicazione confronta questi ultimi con tutti i segnalibri dei PDF inglesi e verifica che ogni lezione italiana abbia la corrispondente verifica inglese. I quindici simulatori delle lezioni condividono il calcolo fra le due lingue.

The [English guide](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#qml/en) links to the eight QML modules. Each lesson has a short question, a worked solution and links to the corresponding slides and readings. The [exercise index](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#qml/en/exercises) opens all 64 longer exercises with links to the solutions. The [general bibliography](https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#libri/en) groups core and further readings by book and module.

### Verifica degli esempi comuni

Dalla radice della repository, in un ambiente con le dipendenze del Modulo 21, eseguire il comando seguente.

~~~bash
python3 strumenti/verifica_qml.py
~~~

Il [programma](../strumenti/verifica_qml.py) richiama le funzioni degli otto moduli. Controlla la matrice di Gram, i punteggi su 441 ingressi, la precisione della derivata, i test con semi da 2026 a 2045 e le correlazioni di 101 miscele di Bell. Confronta la perdita quadratica media del Modulo 19 con il doppio della perdita del Modulo 21, replica per replica. I tempi dipendono dalla macchina e sono esclusi dal confronto.

Run `python3 strumenti/verifica_qml.py` from the repository root with the dependencies of Module 21. The program checks the Gram matrix, scores on 441 inputs, derivative precision, twenty paired tests and 101 Bell mixtures. It compares the mean squared error in Module 19 with twice the loss in Module 21 on each test set. Timings depend on the machine and are excluded.
