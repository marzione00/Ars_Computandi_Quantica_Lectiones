# Q0.00 — cicli 1 e 2

Ciclo 1: impianto discorsivo. Ciclo 2: pilota sull'Atto II.

---

## Ciclo 1 — impianto

Il conflitto da risolvere era geometrico. Prosa su tre o quattro capoversi e
figure da tredici centimetri non stanno sulla stessa pagina 16:9. I modelli
nuovi lo risolvono in due modi, e l'alternanza fra i due è quello che dà il
ritmo.

| modello | contenuto | capienza |
|---|---|---|
| `\Vprosa` | prosa a piena pagina, niente figura | 3–4 capoversi, circa 230 parole |
| `\Vdue` | prosa a sinistra, figura stretta a destra | 2 capoversi |
| `\Vduerov` | figura a sinistra, prosa a destra | 2 capoversi |
| `\Vautoverifica` | domanda, risposta al passo successivo | una per atto |

`\Vdue` e `\Vduerov` differiscono solo per il lato della figura. Servono
entrambi perché due slide a due colonne di fila, con la figura sempre a destra,
producono subito l'effetto gabbia che stiamo cercando di evitare.

Aggiunto il blocco `giaincontrato`, riquadro ocra intitolato *Dove l'avete già
incontrato*. Due righe, mai di più, mai su slide consecutive.

Nota tecnica: nelle colonne strette la figura viene inserita con `\resizebox`
sulla larghezza della colonna e non con una scala fissa, perché le figure della
libreria hanno larghezze diverse e una scala fissa ne faceva traboccare tre.

## Ciclo 2 — pilota sull'Atto II

Da 13 a 21 frame. Circa 1700 parole di prosa dove prima ce n'erano poco più di
duecento.

Distribuzione dei modelli: 7 prosa piena, 6 a due colonne (3 per lato), 2
figura grande con costruzione a passi, 2 frasi tipografiche, 1 autoverifica, 1
snodo, 1 domanda di chiusura, 1 emblema.

### Che cosa è cambiato nel contenuto

L'argomentazione che prima era implicita adesso è scritta. Tre passaggi in
particolare non erano sostenuti dal testo precedente:

- perché il lancio di una moneta e il gas appartengono allo stesso problema,
  cioè legge nota e condizione iniziale ignota;
- perché l'uniformità non è una meta verso cui il sistema tende, ma il luogo in
  cui si finisce per una questione di conteggio;
- che cosa esattamente stiamo assumendo quando diciamo che la probabilità
  misura la nostra ignoranza. La slide *L'ipotesi che non abbiamo mai messo in
  discussione* enuncia l'assunzione per esteso, ed è quella che l'Atto IV
  demolirà. Prima non c'era, e il colpo arrivava senza bersaglio.

### I due richiami informatici dell'atto

Due soli, entrambi di due righe:

- il generatore pseudocasuale, per dire che *casuale* descrive chi guarda e non
  il sistema;
- la compressione con perdita, per la descrizione grossolana.

Nessun codice, nessun modello di calcolo, nessun termine da spiegare.

### Autoverifica

Due scatole con lo stesso gas, una descritta da pressione e temperatura,
l'altra particella per particella. Quale permette di prevedere meglio la
pressione fra un minuto? La risposta è che danno la stessa previsione, e serve
a controllare che il punto dell'atto sia passato.

## Stato

109 frame, 158 pagine PDF, compilazione senza alcun overfull.

## Da decidere prima di proseguire

1. **La densità è quella giusta?** Le slide di prosa piena stanno intorno alle
   230 parole. Posso salire a circa 300 riducendo il corpo a `\footnotesize`,
   oppure scendere a 180 lasciando più aria.
2. **Il rapporto fra prosa piena e due colonne.** Nel pilota è 7 a 6. Spostarlo
   verso le due colonne rende il mazzo più visuale, verso la prosa piena più
   simile a un libro.
3. **L'autoverifica una per atto basta?** Con otto atti sono otto domande. Se
   ne vuoi una ogni tre o quattro slide il mazzo cresce di una ventina di
   frame.

Sugli atti restanti la crescita attesa è la stessa proporzione: da 100 frame
complessivi a circa 165.
