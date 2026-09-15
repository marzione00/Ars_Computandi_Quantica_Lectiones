# Revisione della presentazione Q0.00 — nota di lavoro

Documento di accompagnamento: che cosa non funzionava nell'iterazione 3
e che cosa è stato cambiato nell'iterazione 4.

---

## 1. Diagnosi della versione ricevuta

### Struttura

- 92 slide su 100 usavano lo stesso identico template `\VContentFrame`:
  titolo, una frase, figura centrata, box rosa "Idea da portare via".
  L'effetto "cento slide tutte uguali" al massimo grado.
- Nessun overlay Beamer in tutto il deck. Nessuna figura veniva costruita
  durante la spiegazione.
- Le figure occupavano circa 3 cm su 7,2 cm di altezza disponibile.

### Collisioni e bug

- `\parteemblema` ancorava la figura a `current page.center` con
  xshift −3,8 cm mentre il titolo partiva a 6,75 cm dal bordo sinistro.
  Ogni emblema più largo di nove centimetri finiva dentro il titolo
  dell'Atto. Visibile su Atto I e Atto IV.
- Testo fuori dai nodi in `\VThreeActions`, `\VGoodBadInterference`,
  `\VAlgorithmFitVisual`.
- `\VScreenShots{1}`, `{2}` e `{3}` erano indistinguibili a schermo: lo
  schermo era una linea sottile e i punti avevano raggio 1–2 pt. Era la
  sequenza centrale della lezione.

### Ripetizioni

Punto interrogativo decorativo 7 volte, `\VArrowAdd` 5, `\VOneVsTwoSlits` 4,
`\VQubitCompass` 4. Le slide 47–48 e 79–80 usavano figure identiche
consecutive. 47 figure distinte in tutto.

### Grammatica cromatica

Il rosso significava contemporaneamente cammino B, impatto sullo schermo,
risultante della somma di frecce e accento tipografico dei titoli.

### Buchi narrativi

- La doppia fenditura non mostrava mai l'accumulazione progressiva: il
  pattern compariva già fatto.
- Nessun confronto esplicito fra previsione classica e dato sperimentale.
- L'entanglement era tre slide che riciclavano figure della sezione
  algoritmi.
- Mancava il confronto diretto moneta/qubit, che è il fraintendimento
  numero uno del pubblico non specialista.
- La decoerenza arrivava senza che la coerenza fosse stata prima
  presentata come risorsa consumabile.

---

## 2. Interventi

### Grammatica visiva

Convenzione cromatica stabile per tutta la lezione, dichiarata alla terza
slide e mai violata:

| colore | significato |
|---|---|
| blu (`pianoFisico`) | alternativa A, primo cammino |
| verde (`pianoTeorico`) | alternativa B, secondo cammino, ricombinazione |
| rosso (`corsoRosso`) | ciò che si osserva: impatti, esiti, risultante |
| ocra (`pianoCodice`) | informazione: ignoranza classica, tracce ambientali |

Oggetti ricorrenti con significato fisso: pallina piena = evento singolo,
nube di puntini = insieme di possibilità, freccia spessa = evoluzione,
onda = contributo dotato di fase, due linee parallele = alternative ancora
coerenti, barra verticale = schermo, puntino ocra = traccia nell'ambiente.

### Libreria TikZ

Riscritta. 61 figure distinte, disegnate su un riquadro utile di circa
13 × 5,6 cm invece dei 7 × 3 cm precedenti. Riutilizzo massimo di una
figura: 3 volte, e nei due casi ricorrenti a passi diversi della
costruzione.

### Modelli di frame

Sei invece di uno, per variare il ritmo:

- `\Vf` figura grande con una riga di introduzione (il più frequente)
- `\Vfi` come sopra, con il box "Da portare via" — 15 volte invece di 92
- `\Vmuta` slide silenziosa, solo titolo e figura
- `\Vfrase` una sola frase grande al centro
- `\Vdomanda` il problema lasciato aperto dalla sezione precedente
- `\Vsnodo` due colonne: quello che abbiamo, quello che manca

Bilancio finale: 77 frame con componente grafica significativa, 23 frame
tipografici che danno respiro.

### Overlay

Circa trenta frame costruiti a passi. I principali:

- l'apparato della doppia fenditura montato pezzo per pezzo
- l'accumulazione degli impatti: 1 → 12 → 56 → oltre 200 eventi, con le
  frange che compaiono da sole
- previsione classica sovrapposta al dato sperimentale, con evidenziazione
  delle zone in cui due fenditure danno meno particelle di una
- l'interferometro che si trasforma in circuito, con le linee di
  corrispondenza fra apparato e porte
- la somma delle frecce nelle tre configurazioni

Sono state aggiunte le varianti `\Vfp` e `\Vfip`, che fissano il passo di
una figura. Servono perché un frame che ripete la costruzione dall'inizio
anticipa la risposta della slide successiva: era il caso della mappa del
qubit e delle due colonne di esiti nell'entanglement.

### Aggiunte narrative

- confronto esplicito previsione classica / dato sperimentale
- slide dedicata al perché la somma delle probabilità è sbagliata
- anatomia della freccia: lunghezza e direzione ricevono il loro nome
- confronto diretto moneta coperta / qubit, e una slide sull'errore più
  comune (il qubit come moneta che gira)
- entanglement ricostruito come preparazione comune → esiti singoli
  imprevedibili → confronto delle due colonne → dove sta l'informazione
- slide su quello che l'entanglement non fa (nessuna trasmissione di
  messaggi)
- coerenza presentata come risorsa consumabile prima di introdurre la
  decoerenza
- confine classico/quantistico legato all'isolamento, non alla taglia

### Lingua

Rilettura completa. Niente "in altre parole", "a questo punto", "qui entra
in gioco", "il punto chiave", "la vera domanda". Le antitesi del tipo
"non è X: è Y" sono state riscritte. Sei punti interrogativi in tutta la
presentazione, tutti sulle slide di domanda. Gli accenti sono stati
convertiti dalla forma con apostrofo (`e'`, `piu'`, `perche'`) a quella
corretta. Aggiunto `\frenchspacing`: in italiano dopo il punto va uno
spazio solo.

---

## 3. Verifiche finali

- Compilazione pulita: nessun `Overfull \vbox`, nessun `Overfull \hbox`.
- Prima lettura, solo i titoli in sequenza: la storia si segue.
- Seconda lettura, solo le figure: la sequenza visiva regge da sola.
- Terza lettura, la lingua: vedi sopra.
- 101 frame, 149 pagine PDF. La numerazione a piè di pagina conta i frame.

## 4. Punti su cui potresti volere un secondo giro

- Il numero di pagine PDF (149) supera le 100 per via degli overlay. Se
  preferisci cento pagine effettive posso ridurre i passi di costruzione,
  ma si perde la comparsa progressiva delle frange, che è il momento
  migliore della lezione.
- La sillabazione italiana è caricata in modo condizionale. Sulla tua
  installazione verrà caricata davvero: vale la pena ricompilare e
  ricontrollare la giustificazione, che qui non ho potuto verificare con i
  pattern corretti.
- L'Atto VII sull'entanglement è il più corto (7 frame). Se in aula lo
  trovi compresso, la sequenza delle colonne regge bene due o tre slide in
  più.
