// Le chiavi coincidono con gli identificativi delle lezioni in catalogo.js.
window.VERIFICHE = {
  "M1.01": [
    "Due modelli assegnano la stessa posizione a una pallina agli istanti 0 s e 1 s. Quale misura può distinguerli?",
    "Calcola la posizione prevista da ciascun modello a un istante intermedio. Se le previsioni differiscono più dell’incertezza della misura, rileva la posizione a quell’istante."
  ],
  "M1.02": [
    "Una pallina parte da ferma dalla posizione x₀ = 1 m con accelerazione costante di 1 m/s². Calcola la posizione dopo un passo di Eulero esplicito di 0,5 s e confrontala con la soluzione esatta.",
    "Nel primo passo entra la velocità iniziale, quindi x₁ = 1 + 0 · 0,5 = 1 m. A 0,5 s la posizione esatta è 1 + ½ · 1 · 0,5² = 1,125 m. Lo scarto è 0,125 m. A pagina 38 ricorre lo stesso scarto, ma a 1 s e con quattro passi di 0,25 s."
  ],
  "M1.03": [
    "Due traiettorie uniformi partono dalla stessa posizione. Se le velocità differiscono di 0,02 m/s, quanto distano dopo 5 s?",
    "La separazione cresce come |Δv| t. A 5 s vale 0,10 m."
  ],
  "M1.04": [
    "Lanci 100 volte una moneta equilibrata. Qual è il numero atteso di teste? Qual è la deviazione standard se i lanci sono indipendenti?",
    "La media è 100 · ½ = 50. La varianza è 100 · ½ · ½ = 25 e la deviazione standard vale 5 teste."
  ],
  "M1.05": [
    "Tre particelle distinguibili scelgono in modo indipendente fra due metà equiprobabili di un recipiente. Quanto è probabile trovarne due a sinistra?",
    "Le configurazioni equiprobabili sono otto. Le tre scelte della particella a destra danno tre configurazioni favorevoli. La probabilità è 3/8."
  ],
  "M1.06": [
    "Quanto varia l’entropia di Boltzmann se la molteplicità raddoppia?",
    "Per S = kᵦ ln Ω, la differenza vale kᵦ ln(2Ω) − kᵦ ln Ω = kᵦ ln 2."
  ],
  "M1.07": [
    "Un’oscillazione ha periodo 8 ms. A quale intervallo di tempo corrisponde un quarto di ciclo?",
    "Dividendo il periodo per quattro si ottengono 2 ms, equivalenti a una variazione di fase di π/2."
  ],
  "M1.08": [
    "A quale sfasamento si annulla la somma di due onde coerenti di pari ampiezza? Verifica il risultato con il cursore.",
    "A 180° le due onde assumono valori opposti in ogni istante. L’intensità relativa è cos²(90°) = 0. A 90° vale invece 1/2."
  ],
  "M1.09": [
    "Nell’esperimento di Young, cosa accade alla distanza fra le frange se raddoppia la distanza fra le fenditure?",
    "Per piccoli angoli, a lunghezza d’onda λ e distanza dallo schermo L fissate, l’interfrangia vale λL/d. Raddoppiando d si dimezza."
  ],
  "M1.10": [
    "Un fotone alla volta raggiunge lo schermo. Come si può ricostruire la distribuzione delle posizioni?",
    "Si divide lo schermo in intervalli, si contano gli arrivi in ciascuno e si divide ogni conteggio per il numero totale di eventi. Le frequenze stimano le probabilità dei singoli intervalli."
  ],
  "M1.11": [
    "Il massimo e il minimo dei conteggi, misurati per tempi uguali, valgono 90 e 10. Quanto vale la visibilità?",
    "V = (90 − 10)/(90 + 10) = 0,80. Se ogni misura comprende lo stesso fondo, occorre stimarlo e sottrarlo per ricavare il contrasto del solo segnale."
  ],
  "M1.12": [
    "Un fotone con polarizzazione lineare a 30° da H entra in un analizzatore H/V ideale. Quali sono le probabilità delle due uscite?",
    "La proiezione su H vale cos 30°. Il suo modulo al quadrato dà 3/4. L’uscita V ha probabilità 1/4."
  ],
  "M1.13": [
    "Quale distribuzione si ottiene misurando lungo z uno stato puro che punta lungo x sulla sfera di Bloch?",
    "L’angolo tra stato e asse di misura è π/2. Le probabilità sono cos²(π/4) e sin²(π/4), entrambe pari a 1/2."
  ],
  "M1.14": [
    "Che polarizzazione produce una lamina a quarto d’onda ideale se le componenti lineari iniziali sui suoi assi sono uguali e in fase?",
    "Il ritardo relativo di π/2 rende circolare la polarizzazione. Il verso dipende dall’asse lento e dalla convenzione di osservazione."
  ],
  "M1.15": [
    "Un interferometro bilanciato dà sempre l’uscita A a fase relativa nulla. Quali probabilità si hanno con fase π/2?",
    "Le probabilità ideali sono cos²(φ/2) e sin²(φ/2). Con φ = π/2 si ottiene 1/2 a ciascuna uscita."
  ],
  "M1.16": [
    "Come distingui lo stato (H + V)/√2 da una miscela in parti uguali di H e V?",
    "Misura nella base diagonale. Lo stato puro dà sempre la diagonale positiva. La miscela dà le due diagonali con uguale probabilità."
  ],
  "M1.17": [
    "Due qubit indipendenti danno 0 con probabilità 0,6 e 0,3. Qual è la probabilità di leggere 01, nell’ordine indicato?",
    "Si moltiplicano le probabilità dei due eventi richiesti. Il risultato è 0,6 · (1 − 0,3) = 0,42."
  ],
  "M1.18": [
    "Lo stato (00 + 11)/√2 e la miscela equiprobabile di 00 e 11 danno gli stessi conteggi nella base computazionale. Che cosa cambia se entrambi si misurano nella base X?",
    "Per lo stato puro si osservano solo esiti concordi, ++ e −−. Per la miscela le quattro coppie hanno probabilità 1/4 ciascuna."
  ],
  "M1.19": [
    "In un interferometro bilanciato ideale, le due alternative lasciano stati ambientali ortogonali. Che visibilità resta se si ignora l’ambiente?",
    "Il prodotto interno degli stati ambientali è nullo. Si annulla quindi il termine di interferenza nella probabilità locale e la visibilità vale zero."
  ],
  "M1.20": [
    "In un modello con V(t) = exp(−t/τ), quale frazione di visibilità resta a t = τ?",
    "Resta exp(−1), circa il 36,8% del valore iniziale. Il tempo τ caratterizza il decadimento del contrasto in questo modello."
  ],
  "M1.21": [
    "Sapere che due particelle su quattro sono a sinistra permette di ricostruire quali siano?",
    "Sono possibili sei coppie di particelle distinguibili. Per ripristinare la configurazione serve anche l’identità delle particelle, oltre alle altre variabili dello stato."
  ],
  "M1.22": [
    "Una simulazione produce 400 prove indipendenti con probabilità di successo 1/2. Quale oscillazione tipica ti aspetti nel numero di successi?",
    "Il conteggio medio è 200 e la deviazione standard è √(400 · 1/2 · 1/2) = 10. In frequenza corrisponde a 0,025."
  ],
  "M1.23": [
    "Quali informazioni servono per trasformare un’operazione su un qubit in un comando fisico?",
    "Occorre identificare il supporto fisico, i due livelli scelti, il canale di controllo e la calibrazione che associa i parametri del segnale alla trasformazione desiderata."
  ],
  "M1.24": [
    "In uno ione intrappolato, che differenza c’è fra lo stato interno e il moto?",
    "Lo stato interno descrive i livelli dell’ione usati per codificare il qubit. Il moto descrive l’oscillazione nella trappola. Un impulso opportuno può accoppiare i due gradi di libertà."
  ],
  "M1.25": [
    "Un impulso risonante produce una rotazione di π in 20 μs. Quanto dura una rotazione di π/2 a parità di ampiezza e forma rettangolare?",
    "Nel modello risonante l’angolo è proporzionale alla durata dell’impulso. Bastano 10 μs."
  ],
  "M1.26": [
    "Perché alla fine di una porta fra ioni interessa lo stato del moto collettivo?",
    "Se il moto conserva informazioni diverse per le alternative logiche, resta correlato ai qubit. Ignorarlo può ridurre la coerenza dello stato logico."
  ],
  "M1.27": [
    "Due dispositivi eseguono lo stesso circuito. Devono applicare gli stessi impulsi?",
    "Ogni piattaforma traduce le porte nelle proprie operazioni native. Frequenze, durate e canali dipendono dalla tecnologia e dalle calibrazioni."
  ],
  "M1.28": [
    "Perché in un transmon è utile che le frequenze delle transizioni 0→1 e 1→2 siano diverse?",
    "La separazione permette a un impulso con banda sufficientemente stretta di agire soprattutto sui due livelli logici, limitando la popolazione del livello 2."
  ],
  "M1.29": [
    "Due atomi vicini sono in regime di blocco di Rydberg. Che cosa accade alla seconda eccitazione?",
    "L’interazione sposta l’energia dello stato doppiamente eccitato. Se lo spostamento supera la larghezza della transizione pilotata, la doppia eccitazione è fortemente soppressa."
  ],
  "M1.30": [
    "Come si può leggere uno spin con un sensore di carica?",
    "Si prepara una condizione nella quale il passaggio di un elettrone dipende dallo spin. Il sensore registra la variazione di carica associata al passaggio."
  ],
  "M1.31": [
    "Due rivelatori registrano eventi a distanza di 3 ns. Li conti come coincidenza se il criterio è |Δt| ≤ 2 ns?",
    "No. Lo scarto supera la soglia. Con una soglia di 4 ns la stessa coppia verrebbe inclusa."
  ],
  "M1.32": [
    "Le alternative HH e VV hanno pesi uguali. Basta questa informazione per stabilire se la sorgente è coerente?",
    "I pesi fissano i conteggi nella base H/V. Per osservare il contributo della fase relativa occorre anche una misura in una base che ricombini H e V."
  ],
  "M1.33": [
    "Per lo stato (HH + VV)/√2, qual è la probabilità che i due analizzatori diagonali registrino entrambi +?",
    "I due contributi all’ampiezza sono 1/(2√2) ciascuno. La somma è 1/√2 e il suo modulo al quadrato vale 1/2."
  ],
  "M1.34": [
    "Se la fase relativa fra HH e VV passa da 0 a π, che cosa accade alla coincidenza ++ nella base diagonale?",
    "Una delle due ampiezze cambia segno. Per pesi uguali e sovrapposizione perfetta si cancellano e la probabilità di ++ scende a zero."
  ],
  "M1.35": [
    "Nella conversione parametrica, un fotone di pompa a 405 nm produce due fotoni di uguale frequenza. Quali lunghezze d’onda hanno nel vuoto?",
    "La frequenza di ciascuno è metà di quella della pompa per conservazione dell’energia. Nel vuoto le due lunghezze d’onda valgono quindi 810 nm."
  ],
  "M1.36": [
    "Due alternative producono impulsi in intervalli temporali disgiunti. Qual è la sovrapposizione temporale nel modello ideale?",
    "In ogni istante almeno una delle ampiezze è nulla. L’integrale del prodotto fra l’una e il complesso coniugato dell’altra vale zero."
  ],
  "M1.37": [
    "Due flussi indipendenti danno 10 000 e 20 000 conteggi al secondo. Quante coincidenze accidentali al secondo prevedi con una finestra di larghezza totale 10 ns?",
    "Nel limite di bassa occupazione il tasso è circa R₁R₂Δt. Si ottiene 10⁴ · 2 · 10⁴ · 10⁻⁸ = 2 coincidenze al secondo."
  ],
  "M1.38": [
    "Una porta introduce una sovrarotazione di 0,5° sempre sullo stesso asse. Qual è lo scarto angolare dopo dieci applicazioni consecutive?",
    "Le rotazioni sullo stesso asse si sommano. Lo scarto sistematico raggiunge 5° in assenza di altri errori."
  ],
  "M1.39": [
    "In una codifica a ripetizione su tre bit si legge 010. Se al massimo un bit è cambiato, quale posizione è errata?",
    "Il secondo bit differisce da entrambi i vicini. I due confronti di parità localizzano l’errore centrale. Il modello considera solo inversioni di bit."
  ],
  "M1.40": [
    "Per confrontare il costo di due algoritmi quale grandezza conviene fissare prima?",
    "Fissa la dimensione dell’ingresso e specifica la risorsa conteggiata, per esempio le interrogazioni alla stessa funzione. Se il risultato è probabilistico, fissa anche la probabilità minima di successo."
  ],
  "M1.41": [
    "Due processori hanno lo stesso numero di qubit fisici. Quali altri dati servono per confrontarli su uno specifico circuito?",
    "Servono almeno connettività, operazioni native, errori di porta e lettura, tempi di coerenza e durata del circuito compilato. Il confronto richiede lo stesso criterio di successo."
  ],
  "M1.42": [
    "Quali strumenti matematici del modulo successivo permettono di riscrivere il calcolo delle ampiezze in una nuova base?",
    "Rivedi vettori complessi, prodotto interno, basi ortonormali e matrici unitarie. Le nuove coordinate sono i prodotti interni con i vettori della nuova base."
  ],
  "M2.01": [
    "Il vettore con ampiezze 0,6 e 0,8i è normalizzato? Qual è la probabilità del secondo esito?",
    "I moduli al quadrato valgono 0,36 e 0,64. La somma è 1, quindi il vettore è normalizzato. La probabilità del secondo esito è 0,64."
  ],
  "M2.02": [
    "Scrivi z = 1 − i√3 in forma polare e calcola z³.",
    "Il modulo è √(1 + 3) = 2. Poiché il punto si trova nel quarto quadrante e ha argomento −π/3, la forma polare è z = 2 exp(−iπ/3). Elevando al cubo si ottiene z³ = 8 exp(−iπ) = −8."
  ],
  "M2.03": [
    "Quali coordinate ha v = (2, 1) nella base ortonormale b₊ = (1, 1)/√2, b₋ = (1, −1)/√2?",
    "I prodotti interni con b₊ e b₋ valgono rispettivamente 3/√2 e 1/√2. Ricostruendo il vettore si ottiene (3/2, 3/2) + (1/2, −1/2) = (2, 1)."
  ],
  "M2.04": [
    "Calcola ⟨v,v⟩ per v = (1, i). Da dove verrebbe il risultato errato zero?",
    "Si coniugano le componenti del primo vettore. Si usa quindi la riga (1, −i). Si ottiene 1 + (−i)i = 2. Usando la sola trasposta si avrebbe 1 + i² = 0."
  ],
  "M2.05": [
    "Una trasformazione lineare T manda e₁ in (1, 2) ed e₂ in (−1, 3). Quanto vale T(2, −1)?",
    "Le immagini dei vettori di base formano le colonne della matrice. Si calcola 2T(e₁) − T(e₂) = (2, 4) − (−1, 3) = (3, 1)."
  ],
  "M2.06": [
    "La matrice U = diag(1, i) è hermitiana? È unitaria?",
    "L’aggiunto U† = diag(1, −i) differisce da U. Il prodotto U†U è l’identità perché (−i)i = 1. U è unitaria e non è hermitiana."
  ],
  "M2.07": [
    "Trova gli autovalori della matrice con righe (3, 1+i) e (1−i, 2). Controlla la somma.",
    "Il determinante di A − λI vale (3 − λ)(2 − λ) − 2 = (λ − 1)(λ − 4). La somma degli autovalori, 1 + 4 = 5, coincide con la traccia."
  ],
  "M2.08": [
    "Sia A = 4P + Q con P e Q proiettori ortogonali fra loro e P + Q = I. Come calcoli A³ senza moltiplicare tre matrici?",
    "I termini misti si annullano perché PQ = QP = 0. Le potenze di un proiettore coincidono con il proiettore. Quindi A³ = 64P + Q."
  ],
  "M2.09": [
    "Per X che scambia e₁ ed e₂ e Z = diag(1, −1), quanto vale [X,Z]e₁?",
    "Prima Z e poi X danno e₂. Prima X e poi Z danno −e₂. La differenza XZe₁ − ZXe₁ vale 2e₂. In particolare i due operatori non commutano."
  ],
  "M2.10": [
    "Per T(x,y,z) = (x+y, 2x+2y), determina rango e dimensione del nucleo.",
    "L’immagine è la retta generata da (1, 2). Il rango è 1. Il nucleo contiene tutti i vettori (t, −t, s) e ha dimensione 2. La somma delle dimensioni è 3."
  ],
  "M2.11": [
    "Calcola (1, i) ⊗ (2, −1) nell’ordine 00, 01, 10, 11. Quale coefficiente corrisponde a 10?",
    "Il primo blocco è 1 · (2, −1), il secondo i · (2, −1). Il risultato è (2, −1, 2i, −i). Per 10 si prende la seconda voce del primo fattore e la prima del secondo, cioè 2i."
  ],
  "M2.12": [
    "Se X² = I, quale matrice si ottiene per exp(−iπX/2)?",
    "Nella serie esponenziale le potenze pari di X danno I e quelle dispari danno X. Ne segue exp(−itX) = cos(t)I − i sin(t)X. Per t = π/2 resta −iX."
  ],
  "M2.13": [
    "La matrice M ha righe (1, −2i) e (2i, 1). Verifica che (1, i) sia un autovettore e trova l’altro autovalore.",
    "M(1, i)ᵀ = (1 + 2, 2i + i)ᵀ = 3(1, i)ᵀ. La traccia vale 2, dunque l’altro autovalore è 2 − 3 = −1."
  ],
  "M2.14": [
    "Lancia un dado equo. Quanto vale la probabilità che esca un numero pari oppure maggiore di 4?",
    "Gli eventi sono {2, 4, 6} e {5, 6}. L’unione contiene quattro esiti perché 6 appartiene a entrambi. La probabilità è 4/6 = 2/3."
  ],
  "M2.15": [
    "Una variabile X vale 2 con probabilità 1/4 e 0 altrimenti. Calcola media e varianza.",
    "La media è 2/4 = 1/2. Il secondo momento è 4/4 = 1. Sottraendo il quadrato della media si ottiene Var(X) = 1 − 1/4 = 3/4."
  ],
  "M2.16": [
    "In quattro prove indipendenti la probabilità di successo è 1/3 a ogni prova. Quanto è probabile ottenere esattamente due successi?",
    "Ci sono sei scelte per le posizioni dei due successi. Ogni sequenza ha probabilità (1/3)²(2/3)² = 4/81. Pertanto P(K = 2) = 24/81 = 8/27."
  ],
  "M2.17": [
    "In 400 prove di Bernoulli indipendenti si osservano 216 successi. Calcola la frequenza e stima il suo errore standard.",
    "La frequenza è f = 216/400 = 0,54. L’errore standard stimato è √[f(1 − f)/400] ≈ 0,025. A parità di f, per dimezzarlo occorre quadruplicare il numero di prove."
  ],
  "M2.18": [
    "Una sorgente emette un segnale nel 20% delle prove. Il rivelatore scatta con probabilità 0,9 in presenza del segnale e 0,1 in sua assenza. Se scatta, quanto è probabile che il segnale ci sia?",
    "La probabilità di segnale e scatto vale 0,2 × 0,9 = 0,18. Quella di scatto senza segnale è 0,8 × 0,1 = 0,08. Per Bayes il risultato è 0,18/0,26 = 9/13."
  ],
  "M2.19": [
    "Due variabili binarie X e Y hanno probabilità congiunte 0,4 per 00, 0,1 per 01, 0,2 per 10 e 0,3 per 11. Sono indipendenti?",
    "Sommando le celle si ottengono P(X = 1) = 0,5 e P(Y = 1) = 0,4. Il loro prodotto è 0,2, diverso da P(11) = 0,3. L’indipendenza è esclusa."
  ],
  "M2.20": [
    "La funzione f(s) = cs² su [0, 1] è nulla fuori dall’intervallo. Determina c e la probabilità che s sia al più 1/2.",
    "L’integrale di cs² fra 0 e 1 vale c/3. La normalizzazione impone c = 3. Integrando fino a 1/2 si ottiene (1/2)³ = 1/8."
  ],
  "M2.21": [
    "Per due ampiezze gaussiane reali con lo stesso σ, il prodotto interno vale γ = exp[−d²/(8σ²)]. Calcola γ e il suo modulo quadro quando i centri distano 2σ.",
    "L’esponente vale −4σ²/(8σ²) = −1/2. Quindi γ ≈ 0,607. Il modulo quadro è exp(−1) ≈ 0,368."
  ],
  "M2.22": [
    "Per i 1000 impulsi di pagina 314, con probabilità 0,003 per impulso, calcola la probabilità di almeno un conteggio e confrontala con l’approssimazione di Poisson di media 3.",
    "Nella binomiale la probabilità di zero conteggi è 0,997¹⁰⁰⁰, quindi quella di almeno un conteggio è 1 − 0,997¹⁰⁰⁰ ≈ 0,95044. Con la Poisson di media 3 la probabilità di zero è exp(−3). Per complemento otteniamo 1 − exp(−3) ≈ 0,95021."
  ],
  "M2.23": [
    "Normalizza il ket 2|0⟩ + i|1⟩. Qual è la fase relativa della seconda ampiezza rispetto alla prima?",
    "La norma è √(4 + 1) = √5. Dividendo per √5 si ottiene (2|0⟩ + i|1⟩)/√5. Il rapporto fra la seconda e la prima ampiezza è i/2 e ha argomento π/2."
  ],
  "M2.24": [
    "Per |ψ⟩ = (2|0⟩ + i|1⟩)/√5 scrivi il bra e calcola il vettore di Bloch.",
    "Il bra è (2⟨0| − i⟨1|)/√5. Per ampiezze a e b, il prodotto a* b vale 2i/5. Il doppio della parte reale e della parte immaginaria dà x = 0 e y = 4/5. Infine z = |a|² − |b|² = 3/5."
  ],
  "M2.25": [
    "P = |+⟩⟨+| con |+⟩ = (|0⟩ + |1⟩)/√2. Quanto valgono P|0⟩ e P²|0⟩?",
    "Il prodotto ⟨+|0⟩ vale 1/√2. Si ottiene P|0⟩ = |+⟩/√2. Una seconda applicazione lascia il vettore invariato perché ⟨+|+⟩ = 1."
  ],
  "M2.26": [
    "Applica H, poi Z, poi H al ket |0⟩. Qual è il risultato?",
    "H prepara |+⟩. Z cambia il segno della componente lungo |1⟩, dando |−⟩. L’ultima H trasforma |−⟩ in |1⟩. Il prodotto HZH agisce come X."
  ],
  "M2.27": [
    "Con Rₓ(θ) = exp(−iθX/2), trova Rₓ(π/2)|0⟩ e indica l’asse di Bloch risultante.",
    "I coefficienti di I e X sono 1/√2 e −i/√2. Si ottiene (|0⟩ − i|1⟩)/√2. La fase relativa −π/2 e i pesi uguali collocano il vettore lungo −Y."
  ],
  "M2.28": [
    "Y ha righe (0, −i) e (i, 0). Verifica che (1, i)ᵀ/√2 abbia autovalore +1 e scrivi il proiettore corrispondente.",
    "La prima componente del prodotto è (−i)i/√2 = 1/√2 e la seconda è i/√2. Il prodotto esterno con il bra dà P₊ = (I + Y)/2, con righe (1, −i)/2 e (i, 1)/2."
  ],
  "M2.29": [
    "Sul ket (2|0⟩ + i|1⟩)/√5 si misura, su copie distinte, X, Y oppure Z. Quanto vale la probabilità di +1 per ciascuna scelta?",
    "Il vettore di Bloch è (0, 4/5, 3/5). Per ciascun asse la probabilità di +1 è (1 + r)/2, dove r è la componente lungo quell’asse. Si ricavano 1/2 per X, 9/10 per Y e 4/5 per Z."
  ],
  "M2.30": [
    "Misuri Z sullo stato (2|0⟩ + i|1⟩)/√5 e ottieni −1. Qual è lo stato dopo la misura? È possibile ottenere subito dopo +1 misurando di nuovo Z?",
    "La proiezione è i|1⟩/√5 e ha norma 1/√5. Lo stato condizionato è i|1⟩, equivalente a |1⟩ a meno di una fase globale. Senza evoluzione intermedia la probabilità di +1 è zero."
  ],
  "M2.31": [
    "Misurando Y si osserva +1 con probabilità 9/10 e −1 con probabilità 1/10. Quanto valgono la media e la varianza?",
    "La media vale 9/10 − 1/10 = 4/5. Poiché i due esiti hanno quadrato 1, il secondo momento vale 1. La varianza è 1 − 16/25 = 9/25."
  ],
  "M2.32": [
    "Prepara |+⟩, misura Z e trascura l’esito. Con quale probabilità una misura successiva di X restituisce +1?",
    "La misura di Z produce |0⟩ o |1⟩ con uguale probabilità. Su ciascuno dei due stati P(X = +1) = 1/2. La media pesata vale 1/2. Una misura diretta di X su |+⟩ avrebbe dato +1 con certezza."
  ],
  "M2.33": [
    "Nello stato (|00⟩ + |11⟩)/√2 si misurano entrambi i qubit nella base computazionale. Quanto valgono P(primo = 0) e P(secondo = 0 dato primo = 0)?",
    "Gli unici esiti possibili, 00 e 11, hanno peso 1/2. Il primo qubit vale 0 nella metà delle prove. Fra le prove in cui vale 0, il secondo vale sempre 0. La probabilità condizionata è 1."
  ],
  "M2.34": [
    "Una sorgente prepara |0⟩ e |1⟩ con uguale probabilità. Come distingui questa miscela dallo stato puro |+⟩, se la misura di Z dà le stesse frequenze attese?",
    "La miscela ha matrice densità I/2. La misura di X su molte copie dà +1 con frequenza attesa 1/2 per la miscela e 1 per lo stato puro |+⟩."
  ],
  "M2.35": [
    "Dopo la traccia parziale si ottiene ρ con righe (1, γ)/2 e (γ, 1)/2. Per γ = 1/2, qual è la purezza?",
    "I due elementi diagonali di ρ² valgono (1 + γ²)/4. La loro somma è Tr(ρ²) = (1 + γ²)/2 = 5/8. Il valore inferiore a 1 indica uno stato misto."
  ],
  "M2.36": [
    "L’osservabile A con righe (1, 1−i) e (1+i, 0) ha autovalori 2 e −1. Sullo stato (2, i)ᵀ/√5 si trova P(2) = 13/15. Calcola media e varianza.",
    "P(−1) = 2/15. La media è (26 − 2)/15 = 8/5. Il secondo momento vale (52 + 2)/15 = 18/5. Sottraendo (8/5)² si ottiene 26/25."
  ],
  "M2.37": [
    "Un circuito prepara |0⟩ e applica H, poi S = diag(1, i). Quale prodotto descrive la sequenza? Quale esito è certo se si misura Y?",
    "L’operazione più vicina al ket agisce per prima. Si calcola SH|0⟩ = (|0⟩ + i|1⟩)/√2, autostato di Y con autovalore +1. La misura dà +1 con certezza."
  ],
  "M3.01": [
    "Il circuito prepara |0⟩, applica X e poi H. Quale matrice agisce sul ket iniziale? Con quali probabilità si misurano 0 e 1?",
    "Il prodotto è HX. La porta X trasforma |0⟩ in |1⟩. La seconda colonna di H dà (|0⟩ − |1⟩)/√2. Entrambi i coefficienti hanno modulo quadro 1/2."
  ],
  "M3.02": [
    "Applica H allo stato (2|0⟩ + i|1⟩)/√5. Come si verifica che le probabilità dei due esiti sono uguali?",
    "Le due righe di H danno (2 + i)/√10 e (2 − i)/√10. I numeratori sono coniugati e il loro modulo quadro vale 4 + 1 = 5. Ogni esito ha quindi probabilità 5/10."
  ],
  "M3.03": [
    "Un circuito applica H, poi Z, poi X. In quale ordine devi applicare le porte per annullarlo?",
    "Il circuito ha matrice XZH. La sua inversa è H†Z†X† = HZX. Si applicano X, Z e infine H. Il prodotto complessivo HZXXZH si riduce a HZZH e quindi all’identità."
  ],
  "M3.04": [
    "Per lo stato (|0⟩ + exp(iφ)|1⟩)/√2, calcola la probabilità di 0 dopo H quando φ = 2π/3. Che cosa cambia se moltiplichi lo stato iniziale per i?",
    "L’ampiezza di 0 è (1 + exp(iφ))/2. Il modulo quadro è (1 + cos φ)/2 = (1 − 1/2)/2 = 1/4. Il fattore globale i si conserva su entrambe le uscite e non modifica i pesi."
  ],
  "M3.05": [
    "Nella base 00, 01, 10, 11, applica H ⊗ I allo stato |01⟩. Quali posizioni della colonna diventano non nulle?",
    "Il primo qubit passa da |0⟩ a |+⟩. Il secondo resta |1⟩. Il risultato è (|01⟩ + |11⟩)/√2, con colonna (0, 1, 0, 1)ᵀ/√2. Gli indici a partire da zero sono 1 e 3."
  ],
  "M3.06": [
    "Dopo H sul primo filo e CNOT dal primo al secondo, con ingresso |00⟩, calcola P(11), P(primo = 1) e P(secondo = 1 dato primo = 1).",
    "Dopo H si ha (|00⟩ + |10⟩)/√2. La CNOT manda |10⟩ in |11⟩. I due esiti 00 e 11 hanno probabilità 1/2. Le prime due probabilità richieste valgono 1/2. Il rapporto (1/2)/(1/2) dà probabilità condizionata 1."
  ],
  "M3.07": [
    "Confronta l’azione di Toffoli su |110⟩ e |111⟩. Dove compare AND quando il bersaglio parte da 1?",
    "Con entrambi i controlli a 1, il bersaglio cambia valore. Le due stringhe vengono scambiate. Per t = 1, l’uscita del terzo filo è 1 ⊕ ab, il complemento di AND."
  ],
  "M3.08": [
    "Applica Toffoli a (3|010⟩ + 4i|110⟩)/5. Qual è la probabilità di misurare 1 sul terzo filo? Qual è lo stato condizionato?",
    "Il risultato è (3|010⟩ + 4i|111⟩)/5. Il peso di 1 è 16/25. La proiezione ha norma 4/5. Dividendo per questa norma si ottiene i|111⟩, equivalente a |111⟩ a meno della fase globale."
  ],
  "M3.09": [
    "Nell’algoritmo di Deutsch scegli f(0) = 1 e f(1) = 0. Quali sono le ampiezze del primo qubit prima e dopo l’ultima H, con l’ausiliario in |−⟩?",
    "I segni sono −1 e +1. Il primo qubit è (−|0⟩ + |1⟩)/√2 = −|−⟩. L’ultima H dà −|1⟩, quindi la misura restituisce 1 con certezza e la funzione è bilanciata."
  ],
  "M3.10": [
    "Ripeti Deutsch per f(x) = x preparando il bersaglio in |+⟩ prima dell’oracolo. La misura del primo filo distingue ancora le due classi?",
    "X|+⟩ = |+⟩. Entrambi i rami conservano lo stesso fattore, quindi il primo filo resta in |+⟩. La H finale dà |0⟩ anche per la funzione identità. Il risultato è lo stesso per tutte le funzioni."
  ],
  "M3.11": [
    "La funzione f(x₁,x₂,x₃) = x₁ ⊕ (x₂x₃) è bilanciata? Qual è la probabilità di misurare 000 in Deutsch–Jozsa?",
    "A ogni coppia fissata (x₂,x₃) corrispondono due valori opposti di f, ottenuti cambiando x₁. Quattro ingressi danno 0 e quattro danno 1. L’ampiezza di 000 è (4 − 4)/8 = 0, quindi anche la probabilità è zero."
  ],
  "M3.12": [
    "Come può essere reversibile l’oracolo U_f se la funzione f è costante?",
    "L’oracolo conserva l’argomento x e aggiorna il bersaglio y con y ⊕ f(x). Ripetendo l’operazione, y ⊕ f(x) ⊕ f(x) = y. Ogni vettore di base ritorna al punto di partenza e per linearità lo stesso vale per ogni stato."
  ],
  "M3.13": [
    "Il controllo è (2|0⟩ + i|1⟩)/√5. Come cambia dopo una CNOT se il bersaglio è |+⟩ oppure |−⟩?",
    "Nel primo caso X ha autovalore +1 sul bersaglio e il controllo resta invariato. Nel secondo l’autovalore è −1 e il controllo diventa (2|0⟩ − i|1⟩)/√5. In entrambi i casi i pesi nella base di calcolo sono 4/5 e 1/5."
  ],
  "M3.14": [
    "Esegui Toffoli, Z sul terzo qubit e ancora Toffoli sull’ingresso (3|010⟩ + 4|110⟩)/5. Quale fase rimane sui dati?",
    "Il termine |010⟩ resta invariato. Il termine |110⟩ passa a |111⟩, acquista il fattore −1 e ritorna a −|110⟩. Il risultato è [(3|01⟩ − 4|11⟩)/5] ⊗ |0⟩. L’ausiliario è separato dai dati."
  ],
  "M3.15": [
    "Nella convenzione del modulo il filo superiore è il primo bit. Qual è l’indice di |101⟩ nella base a tre qubit? Come si legge la stessa stringa all’uscita del registro A di Deutsch–Jozsa?",
    "L’indice a partire da zero è 1 × 4 + 0 × 2 + 1 = 5. L’OR dei tre bit vale 1. Sotto la promessa del problema, una stringa diversa da 000 identifica la classe bilanciata."
  ],
  "M4.01": [
    "Per una parità su due bit, f(10) = 1 e f(01) = 0. Quale valore assume f(11)?",
    "I due ingressi isolano s₁ = 1 e s₀ = 0. Quindi s = 10 e f(11) = 1 ⊕ 0 = 1."
  ],
  "M4.02": [
    "Con s = 11, quali segni compaiono dopo l’oracolo nell’ordine 00, 01, 10, 11? Quale esito si misura dopo le Hadamard?",
    "La parità vale 0, 1, 1, 0. I segni sono +, −, −, +. Coincidono con quelli della riga 11 di H ⊗ H. Gli altri prodotti scalari si annullano e la misura dà 11."
  ],
  "M4.03": [
    "Per s = 101, come cambia il segno dell’ampiezza passando da 001 a 011? E da 001 a 101?",
    "Il bit centrale ha coefficiente zero. Sia 001 sia 011 hanno segno negativo. In 101 i bit esterni valgono entrambi uno, quindi la parità è zero e il segno è positivo."
  ],
  "M4.04": [
    "Una CNOT ha controllo sul qubit di sinistra. Qual è l’uscita su 01 se si applica H a entrambi i qubit prima e dopo la CNOT?",
    "La coniugazione scambia controllo e bersaglio. Il qubit di destra vale uno, quindi inverte quello di sinistra. L’uscita è 11."
  ],
  "M4.05": [
    "Con s = 011, come si distingue b = 1 da b = 0 nella famiglia affine?",
    "Nel circuito di Bernstein–Vazirani le ampiezze finali di 011 sono −1 e +1. Entrambi i moduli quadri valgono uno. Un’interrogazione su 000 con il bersaglio a zero restituisce b."
  ],
  "M4.06": [
    "Quante interrogazioni classiche esatte servono per una parità di cinque bit? Quante Hadamard esterne usa il circuito quantistico?",
    "Le 32 stringhe possibili richiedono almeno cinque risposte binarie. Interrogare i cinque vettori di base basta. Il circuito usa una chiamata e 5 + 1 + 5 = 11 Hadamard."
  ],
  "M4.07": [
    "Nel problema di Simon su due bit, f(01) = f(11). Quanto vale s? Qual è il compagno di 00?",
    "Poiché gli ingressi sono distinti, s = 01 ⊕ 11 = 10. Il compagno di 00 è 00 ⊕ 10 = 10."
  ],
  "M4.08": [
    "Per s = 10, l’esito B = 0 seleziona 00 e 10. Quali probabilità si ottengono su A dopo le Hadamard?",
    "La coppia normalizzata è (|00⟩ + |10⟩)/√2. Le ampiezze di 10 e 11 si cancellano. Restano 00 e 01, entrambi con probabilità 1/2."
  ],
  "M4.09": [
    "Per s = 11, omettere la misura di B modifica la probabilità di leggere 11 in A?",
    "La probabilità resta 1/2. I due valori di B individuano stati ortogonali. Per A = 11 si sommano i moduli quadri 1/4 + 1/4."
  ],
  "M4.10": [
    "Le misure sono 000, 010, 010 e 111. Quali righe sono indipendenti e quale stringa determinano?",
    "Le righe 010 e 111 impongono s₁ = 0 e s₂ ⊕ s₁ ⊕ s₀ = 0. Rimangono 000 e 101. La promessa esclude 000 e determina s = 101."
  ],
  "M4.11": [
    "Perché sostituire le etichette 00, 01, 10 e 11 con quattro stringhe distinte di tre bit lascia invariata la distribuzione di A?",
    "La codifica conserva le coppie. Per ogni coppia le Hadamard agiscono sugli stessi ingressi. I quattro stati di B rimangono ortogonali, quindi le probabilità si sommano come prima."
  ],
  "M4.12": [
    "Per s = 101, qual è la probabilità di raggiungere rango due entro tre prove indipendenti?",
    "Fra le 64 sequenze equiprobabili, una contiene solo 000 e 3 × 7 contengono un unico tipo di esito non nullo. Le altre 42 hanno rango due. La probabilità è 42/64 = 21/32."
  ],
  "M4.13": [
    "Fra otto ingressi si estraggono tre valori distinti a caso. Qual è la probabilità di completare almeno una coppia di Simon?",
    "Per evitare una coppia, la seconda estrazione ha sei scelte su sette e la terza quattro su sei. La probabilità di evitare la coppia è 4/7. Il complemento vale 3/7."
  ],
  "M4.14": [
    "Qual è la probabilità di leggere direttamente 101 nei due circuiti quando s = 101? Che cosa cambia per s = 111?",
    "Bernstein–Vazirani restituisce s con probabilità uno in entrambi i casi. Per Simon, 101 · 101 = 0 modulo due e la probabilità di 101 è 1/4. Invece 111 · 111 = 1 modulo due, quindi la probabilità di 111 è zero."
  ],
  "M4.15": [
    "Nella coppia normalizzata 001, 100, quale ampiezza ha l’esito 101 dopo le tre Hadamard?",
    "I prodotti binari 001 · 101 e 100 · 101 valgono entrambi uno. Ogni contributo vale −1/4. L’ampiezza totale è −1/2 e la probabilità condizionata alla coppia è 1/4."
  ],
  "M5.01": [
    "Una funzione sugli interi assume in ordine i valori A, B, C, A, B, C e prosegue nello stesso modo. Uno spostamento di sei unità conserva tutti i valori. Sei è il periodo minimo?",
    "Anche uno spostamento di tre unità conserva i valori. Gli spostamenti di una e di due unità li modificano. Il periodo minimo è quindi 3 e 6 ne è un multiplo."
  ],
  "M5.02": [
    "Trova l’inverso di 7 modulo 40 con le divisioni di Euclide e controlla il risultato.",
    "Si ha 40 = 5 · 7 + 5, 7 = 5 + 2 e 5 = 2 · 2 + 1. Risalendo le divisioni si ottiene 1 = 3 · 40 − 17 · 7. Il resto di −17 modulo 40 è 23. Il controllo dà 7 · 23 = 161 = 4 · 40 + 1."
  ],
  "M5.03": [
    "Determina l’ordine di 2 modulo 21 e usalo per calcolare 2¹³ modulo 21.",
    "Le potenze successive danno i resti 2, 4, 8, 16, 11 e 1. L’ordine è 6. Poiché 13 = 2 · 6 + 1, il resto di 2¹³ coincide con quello di 2¹ e vale 2."
  ],
  "M5.04": [
    "Con la chiave pubblica N = 55, e = 3 cifra il messaggio 8. Verifica che d = 27 lo restituisce.",
    "Da 8³ = 512 = 9 · 55 + 17 si ottiene il cifrato 17. La potenza 17²⁷ ha resto 3 modulo 5 e resto 8 modulo 11. Fra 0 e 54 soltanto 8 soddisfa entrambe le condizioni."
  ],
  "M5.05": [
    "Il cifrato 13 ha periodo 20 modulo 55 e l’esponente pubblico è 3. Quale esponente permette di decifrarlo senza conoscere i fattori di 55?",
    "Serve l’inverso di 3 modulo 20. Vale 7, perché 3 · 7 = 21 = 20 + 1. Si calcola quindi 13⁷ modulo 55 e si ottiene il messaggio 7."
  ],
  "M5.06": [
    "Una successione di 32 campioni ha un impulso ogni quattro posizioni, a partire da 0. Quali coefficienti della trasformata discreta sono diversi da zero? Che cosa cambia se gli impulsi partono da 1?",
    "La distanza fra le frequenze è 32/4 = 8. I coefficienti non nulli hanno indici 0, 8, 16 e 24. La traslazione modifica le fasi dei coefficienti e conserva i loro moduli."
  ],
  "M5.07": [
    "Con Q = 4096 e N = 55 si misura y = 614. Quale periodo suggerisce la frazione y/Q? Come si controlla per la base 13?",
    "Tra le frazioni con denominatore minore di 55, 3/20 dista da 614/4096 meno di 1/(2Q). Il candidato è 20. Si verifica che 13²⁰ ha resto 1 modulo 55. I resti di 13¹⁰ e 13⁴ sono 34 e 16, quindi nessun divisore proprio di 20 è un periodo."
  ],
  "M5.08": [
    "Il circuito calcola 13ˣ modulo 55 a partire dal registro dei resti in |1⟩. Quali moltiplicazioni controllate agiscono per x = 5?",
    "In binario 5 = 101. Agiscono i controlli dei bit di peso 1 e 4, associati alle costanti 13 e 13⁴ ≡ 16. Il prodotto 13 · 16 = 208 ha resto 43 modulo 55."
  ],
  "M5.09": [
    "La base 12 ha ordine 4 modulo 55. Ricava i fattori di 55 dal resto a metà del periodo.",
    "Il resto di 12² = 144 è 34. I massimi comuni divisori di 33 e 35 con 55 valgono 11 e 5. Il loro prodotto è 55."
  ],
  "M6.01": [
    "Fra otto candidati uno solo è valido. Qual è la probabilità di trovarlo con due estrazioni uniformi? Considera i casi con e senza reinserimento.",
    "Con reinserimento, la probabilità di due insuccessi è (7/8)². Il successo vale quindi 1 − 49/64 = 15/64. Senza reinserimento, dopo il primo insuccesso restano sette candidati, di cui sei non validi. Si ottiene 1 − (7/8)(6/7) = 1/4."
  ],
  "M6.02": [
    "Verifica la normalizzazione dello stato con ampiezze −3/5 e 4/5. Inverti il segno della prima ampiezza e confronta le probabilità di leggere 0 prima e dopo una Hadamard.",
    "In entrambi i casi 9/25 + 16/25 = 1. Nella base di calcolo P(0) = 9/25. Dopo H occorre sommare le ampiezze prima di elevarne il modulo al quadrato. Con il segno negativo si ha (−3 + 4)²/50 = 1/50, con quello positivo (3 + 4)²/50 = 49/50."
  ],
  "M6.03": [
    "L’oracolo XOR riceve una stringa x con f(x) = 1. Quale effetto ha su un bersaglio preparato in |−⟩? Che cosa accade con |+⟩?",
    "Lo XOR con 1 scambia |0⟩ e |1⟩. Lo scambio inverte il segno di |−⟩ e lascia invariato |+⟩. Con |−⟩, in una sovrapposizione di ingressi, il segno distingue le componenti valide dalle altre."
  ],
  "M6.04": [
    "Fra quattro candidati è valido soltanto 11. Quali sono le ampiezze dopo la prima diffusione?",
    "Dopo la marcatura le ampiezze sono 1/2, 1/2, 1/2, −1/2. La media è 1/4. Sottraendo ogni ampiezza dal doppio della media si ottengono 0, 0, 0, 1. La misura restituisce 11 con certezza."
  ],
  "M6.05": [
    "Fra otto candidati è valido soltanto 101. Dopo due iterazioni la sua ampiezza è 11/(8√2), dopo tre è 13/(16√2). Conviene eseguire la terza iterazione?",
    "I quadrati dei moduli valgono 121/128 e 169/512. A denominatore comune si confrontano 484/512 e 169/512. La terza iterazione riduce la probabilità di successo di 315/512."
  ],
  "M6.06": [
    "P è un proiettore ortogonale. Perché due applicazioni di R = 2P − I restituiscono lo stato iniziale?",
    "Espandendo il prodotto si trova R² = 4P² − 4P + I. Poiché P² = P, i primi due termini si cancellano. La componente ortogonale all’immagine di P cambia segno due volte."
  ],
  "M6.07": [
    "L’angolo iniziale è θ e ogni iterazione aggiunge 2θ. Come si individua il primo massimo della probabilità di successo?",
    "Dopo k iterazioni l’angolo è (2k + 1)θ. La prima direzione di successo certo si trova a π/2. Per 0 < θ < π/2 il valore continuo di k è π/(4θ) − 1/2. Si confrontano i due interi adiacenti. Per una soluzione su otto il valore continuo è circa 1,67 e si sceglie 2."
  ],
  "M6.08": [
    "La sequenza H X MCZ X H, con H e X applicate a tutti i fili, realizza D oppure −D?",
    "La porta MCZ cambia il segno della stringa di tutti 1. Le X spostano il cambio di segno sulla stringa di tutti 0. Le Hadamard danno I − 2|s⟩⟨s| = −D. Il segno è globale se il blocco agisce su tutto lo stato. In un circuito controllato può diventare relativo."
  ],
  "M6.09": [
    "Quali stringhe soddisfano (x₂ ⊕ x₁) ∧ x₀? Perché si inverte il calcolo sugli ausiliari dopo la marcatura?",
    "Occorrono x₀ = 1 e due bit superiori diversi. Le stringhe sono 011 e 101. Il calcolo inverso riporta gli ausiliari allo stesso stato per tutti gli ingressi. Restano così le fasi relative necessarie all’interferenza nel registro dei candidati."
  ],
  "M6.10": [
    "Sei candidati su otto sono validi. Come cambia la probabilità di successo dopo la prima iterazione?",
    "La probabilità iniziale è 6/8 = 3/4. Scrivendo c = 1/√8, dopo la marcatura la media è (2c − 6c)/8 = −c/2. La diffusione assegna a ciascuna soluzione l’ampiezza −c − (−c) = 0. Il successo scende a zero."
  ],
  "M6.11": [
    "Per una soluzione su otto si sceglie k uniformemente fra 0, 1, 2 e 3. Qual è la probabilità di successo di un tentativo?",
    "La media è (1/8 + 25/32 + 121/128 + 169/512)/4 = (64 + 400 + 484 + 169)/2048 = 1117/2048. Anche in presenza di una soluzione è possibile fallire. Un singolo insuccesso lascia aperta la questione dell’esistenza di soluzioni."
  ],
  "M6.12": [
    "Una preparazione assegna alle due soluzioni pesi 1/20 e 3/20. Quanto vale la probabilità iniziale di successo? Come si ripartiscono gli esiti se il tentativo riesce?",
    "Il peso totale è 4/20 = 1/5. Dividendo i due pesi per 1/5 si ottengono 1/4 e 3/4. L’amplificazione ideale conserva la direzione della componente valida e quindi queste proporzioni quando la probabilità di successo è positiva."
  ],
  "M6.13": [
    "Un tentativo usa due interrogazioni per la ricerca e una per la verifica. Se riesce con probabilità 121/128, quante interrogazioni occorrono in media fino al primo successo?",
    "Con riavvii indipendenti il numero medio di tentativi è il reciproco della probabilità di successo, ossia 128/121. Il costo medio è quindi 3 × 128/121 = 384/121 interrogazioni, circa 3,17."
  ],
  "M6.14": [
    "Il calcolo del predicato costa 120 porte e la sua inversione altrettante. La marcatura costa una porta, la diffusione 40 e la preparazione iniziale 10. Quanto costano tre iterazioni?",
    "Ogni oracolo richiede 120 + 1 + 120 = 241 porte. Aggiungendo la diffusione si ottengono 281 porte per iterazione. La preparazione si esegue una sola volta, quindi il totale è 10 + 3 × 281 = 853 porte."
  ],
  "M7.01": [
    "Il circuito applica H al primo qubit e poi una CNOT dal primo al secondo. Quale stato di Bell si ottiene partendo da 10?",
    "La Hadamard trasforma |10⟩ in (|00⟩ − |10⟩)/√2. La CNOT lascia invariato il primo termine e manda |10⟩ in |11⟩. Lo stato finale è (|00⟩ − |11⟩)/√2. Con il circuito inverso si legge di nuovo 10."
  ],
  "M7.02": [
    "Due messaggi di otto bit e uno di dodici vengono cifrati con un one-time pad. Quanti bit di chiave servono?",
    "Ogni bit di messaggio consuma un bit di chiave nuovo e uniforme. Servono 8 + 8 + 12 = 28 bit segreti, indipendenti dai messaggi e tra loro. Il conteggio riguarda la sola cifratura."
  ],
  "M7.03": [
    "Nella tabella di pagina 19, quali bit rimangono dopo il confronto pubblico delle posizioni 3 e 8?",
    "Le basi coincidono alle posizioni 2, 3, 5 e 8 e danno 1010. Eliminando i bit pubblicati delle posizioni 3 e 8 restano i due 1 delle posizioni 2 e 5. È una sequenza candidata che richiede ancora la valutazione di sicurezza."
  ],
  "M7.04": [
    "In un modello con errori indipendenti e probabilità di disaccordo 1/4, qual è la probabilità di osservare almeno un disaccordo in dieci confronti?",
    "La probabilità di dieci accordi è (3/4)¹⁰ ≈ 0,05631. Il complemento vale circa 0,94369, ossia il 94,37%. Il risultato dipende dal modello e dalla dimensione del campione."
  ],
  "M7.05": [
    "Alice e Bob condividono (|00⟩ + |11⟩)/√2 e misurano entrambi nella base H. Quali sono le probabilità dei quattro esiti?",
    "La trasformazione H ⊗ H lascia invariata la coppia. Le ampiezze di 00 e 11 sono 1/√2, quelle di 01 e 10 sono nulle. Si ottiene quindi 1/2, 0, 0, 1/2 nell’ordine 00, 01, 10, 11."
  ],
  "M7.06": [
    "Una rete usa un segreto distinto per ogni coppia di sedi. Quanti segreti richiedono sei sedi? Che cosa cambia se se ne aggiunge una?",
    "Con sei sedi ogni sede ha cinque interlocutori. Dividendo per due per contare ogni coppia una sola volta si ottiene 6 × 5/2 = 15. La settima sede introduce altre sei coppie e il totale passa a 21."
  ],
  "M7.07": [
    "Una rete collega A a B mediante due tratte e un nodo fidato T. La verifica dei soli terminali A e B basta a valutare la riservatezza dell’intero percorso?",
    "Anche T gestisce le chiavi delle tratte A–T e T–B. La valutazione deve quindi comprendere la custodia delle chiavi e il controllo degli accessi nel sito intermedio. La disponibilità delle tratte richiede una verifica separata."
  ],
  "M7.08": [
    "Alice vuole trasmettere 01 usando la coppia di pagina 49. Quale operazione esegue e che cosa misura Bob?",
    "Il secondo bit vale 1 e il primo vale 0. Alice applica soltanto X al qubit a. La coppia diventa (|01⟩ + |10⟩)/√2. La CNOT di Bob produce |+⟩|1⟩ e la Hadamard sul primo qubit restituisce |01⟩."
  ],
  "M7.09": [
    "Due bit classici uguali ed equiprobabili e una coppia di Bell hanno la stessa entropia locale. Quanto vale l’entropia condizionata nei due casi?",
    "In entrambi i casi S(B) = 1 bit. La miscela classica ha entropia congiunta 1 bit e quindi S(A|B) = 0. La coppia di Bell è pura, ha entropia congiunta 0 e quindi S(A|B) = −1 bit."
  ],
  "M7.10": [
    "La sindrome è 11. Quale correzione si applica nel codice a tre qubit, assumendo al massimo un’inversione?",
    "Le due coppie adiacenti hanno parità dispari. Il qubit 1 è l’unico comune ai due controlli. La porta X₁ riporta 010 in 000 e 101 in 111 conservando i coefficienti delle due componenti."
  ],
  "M7.11": [
    "Per la rotazione della pagina 71, con ε = π/6, quali sindromi si osservano e con quali probabilità?",
    "Il ramo identità ha peso cos²(π/6) = 3/4 e produce 00. Il ramo X₁ ha peso sin²(π/6) = 1/4 e produce 11. La somma è 1. Nel secondo ramo si applica X₁."
  ],
  "M7.12": [
    "Un controllo S soddisfa S² = I e S|ψ⟩ = −|ψ⟩. Quali sono le probabilità dei due risultati della misura?",
    "Applicando (I + S)/2 si ottiene il vettore nullo. Con (I − S)/2 si ritrova |ψ⟩. I risultati 0 e 1 hanno probabilità rispettivamente 0 e 1. Si normalizza soltanto il ramo con probabilità positiva."
  ],
  "M7.13": [
    "Nel codice a cinque qubit, Y₂ anticommuta con M₀, M₁ e M₃. Qual è la sindrome? Quale porta ripristina esattamente lo stato?",
    "Nell’ordine M₀, M₁, M₂, M₃ si legge 1101. La convenzione del modulo è Y = ZX, perciò l’inversa è XZ. Il prodotto (X₂Z₂)(Z₂X₂) vale I."
  ],
  "M7.14": [
    "Nel codice di Steane si leggono sM = 110 e sN = 000. Quale errore singolo è compatibile con queste letture?",
    "La colonna 110 identifica il qubit 5. Si attivano soltanto i controlli di tipo X, che rivelano il cambio di fase Z₅. Applicare Z₅ una seconda volta ripristina lo stato."
  ],
  "M7.15": [
    "Come agisce Z applicata a ciascuno dei sette qubit del codice di Steane sullo stato α|0L⟩ + β|1L⟩?",
    "Un’etichetta di peso w riceve il fattore (−1)ʷ. Le etichette della prima parola hanno peso pari e quelle della seconda peso dispari. Si ottiene α|0L⟩ − β|1L⟩."
  ],
  "M7.16": [
    "Una CNOT ha controllo a e bersaglio b. Se prima della porta si applica Z a b, quale operazione equivalente si trova dopo la porta?",
    "Sul vettore |x,y⟩ il fattore iniziale è (−1)ʸ. Dopo la porta i bit sono x e x ⊕ y. Applicando Z a entrambi si ottiene lo stesso segno, perché x ⊕ (x ⊕ y) = y. L’operazione equivalente è ZₐZᵦ."
  ],
  "M7.17": [
    "Perché un errore Z₁ nel primo blocco del codice a nove qubit può essere corretto anche con Z₀?",
    "Il prodotto Z₀Z₁ è uno stabilizzatore del codice. Su ogni parola logica vale quindi Z₀Z₁|ψL⟩ = |ψL⟩. Le due inversioni di fase sullo stesso blocco hanno azione equivalente sullo spazio del codice."
  ],
  "M7.18": [
    "Quanti qubit fisici per parola e quanti controlli usa ciascuno dei quattro codici studiati?",
    "Il codice di ripetizione usa 3 qubit e 2 controlli. Il codice a cinque qubit ne usa 5 e 4, quello di Steane 7 e 6, quello a nove qubit 9 e 8. Il primo corregge una sola inversione di bit. Gli altri tre correggono un errore arbitrario su un qubit. Gli ausiliari si contano a parte."
  ],
  "M8.01": [
    "Due sorgenti danno zero nel 50% delle letture in Z. Confronta le probabilità previste per |+⟩ e per la miscela I/2 se prima della lettura applichi H. Un solo zero basta per distinguere le sorgenti?",
    "H|+⟩ = |0⟩, quindi la prima sorgente dà sempre zero. Per la seconda, H(I/2)H = I/2 e P(0) = 1/2. Un singolo zero è compatibile con entrambe. In condizioni ideali, un solo uno esclude la prima."
  ],
  "M8.02": [
    "Con depolarizzazione di parametro 0,2, quanto vale la probabilità di leggere uno partendo da zero?",
    "La parte I/2 pesa 0,2 e dà uno nella metà dei casi. La probabilità è 0,1. Con inversioni X di probabilità 0,2 avresti invece 0,2."
  ],
  "M8.03": [
    "Un canale di fase ha p = 0,75. A quale fase si trova il massimo della frangia?",
    "Il coefficiente 1 − 2p vale −0,5. Il massimo si trova a π e vale 0,75. Il minimo è 0,25 e la visibilità è 0,5."
  ],
  "M8.04": [
    "Quali parità danno 100 e 011 se leggi i fili nell’ordine 0, 1, 2?",
    "In entrambe le parole i primi due bit differiscono e gli ultimi due coincidono. La sindrome è 10. Se si ammette una sola inversione, il recupero agisce sul filo di sinistra. Qui è il filo 0, a pagina 64 del Modulo 07 era il filo 2. In entrambi i casi leggiamo prima la parità della coppia a sinistra."
  ],
  "M8.05": [
    "Quanto vale il tasso logico a tre qubit con inversioni indipendenti al 5% e recupero ideale?",
    "I casi sfavorevoli hanno due o tre errori. La somma 3 × 0,05² × 0,95 + 0,05³ dà 0,00725, ossia lo 0,725%."
  ],
  "M8.06": [
    "Con c = 100 e p iniziale pari a 0,001, quale errore prevede il secondo livello?",
    "Il primo livello dà 100 × 0,001² = 0,0001. Il secondo dà 0,000001. Se un blocco contiene sette qubit per livello, il dato occupa 49 qubit."
  ],
  "M8.07": [
    "Un’inversione Z certa agisce su |+⟩. Quali sono la purezza e la fedeltà con l’ingresso?",
    "L’uscita è lo stato puro |−⟩. La purezza vale uno e la fedeltà con |+⟩ vale zero perché i due vettori sono ortogonali."
  ],
  "M8.08": [
    "Quante configurazioni con il minimo numero di guasti fanno fallire la maggioranza su sette fili?",
    "Servono quattro guasti. Si possono scegliere quattro fili fra sette in 35 modi. Il contributo delle sole configurazioni minime è 35p⁴(1 − p)³."
  ],
  "M8.09": [
    "Se l’errore normalizzato iniziale vale 0,5, quanto vale dopo tre livelli quadratici?",
    "Ogni passo raddoppia l’esponente. Dopo tre passi si ottiene 0,5⁸ = 1/256. Per tornare alla probabilità si divide per c."
  ],
  "M8.10": [
    "Con parametro 0,01, quanti passi di depolarizzazione sono compatibili con una fedeltà di almeno 0,90?",
    "Il contrasto deve restare almeno 0,80. La potenza 0,99²² supera 0,80 e quella di esponente 23 è inferiore a 0,80. Sono ammessi al massimo 22 passi."
  ],
  "M8.11": [
    "Con p = 0,1 su ogni filo, metà delle prove usa un unico errore comune. Qual è il tasso logico?",
    "Nei due rami le probabilità sono 0,1 e 0,028. La media è 0,064. Le probabilità locali sono uguali nei due rami."
  ],
  "M8.12": [
    "Quanto spazio richiede una matrice densità piena di 12 qubit a 16 byte per elemento?",
    "Ha 4¹² elementi. Moltiplicando per 16 si ottengono 2²⁸ byte, ossia 256 MiB, prima delle copie di lavoro."
  ],
  "M8.13": [
    "Il circuito conserva cinque coppie XX e due Hadamard, tutte soggette al canale. Quanti passi entrano nella previsione?",
    "Sono 12 passi. Il controllo si esegue sul circuito compilato, perché due X consecutive possono essere eliminate. Con p = 0,01 la previsione per 12 passi è circa 0,9432."
  ],
  "M8.14": [
    "Perché la lettura degli ausiliari conserva la fase tra 010 e 101?",
    "Le due componenti hanno la stessa sindrome 11. Lo stato degli ausiliari è un fattore comune e la misura non distingue i pesi delle parole."
  ],
  "M8.15": [
    "Quante CNOT occorrono per estrarre le due parità e qual è la profondità minima con due ausiliari?",
    "Ogni parità richiede due CNOT. Servono quattro porte in tutto. Il filo centrale partecipa a due porte, quindi servono almeno due strati. Con connettività adeguata bastano due."
  ],
  "M8.16": [
    "Quale esito di parità corrisponde all’autovalore −1 di ZᵢZⱼ?",
    "L’autovalore è (−1)ˢ. Quindi s = 1 e i due bit sono diversi. La verifica deve controllare anche la coerenza del registro dopo la misura."
  ],
  "M8.17": [
    "Qual è il risparmio di qubit se si riusa un solo ausiliario?",
    "Si passa da cinque qubit simultanei a quattro. Restano quattro CNOT di estrazione, ora tutte sullo stesso ausiliario. Tra le letture occorre riportarlo a zero."
  ],
  "M8.18": [
    "Su 200 000 prove con tasso previsto 0,028 si osservano 5 680 errori. Quanto dista il conteggio dall’attesa?",
    "L’attesa è 5 600 e lo scarto tipo binomiale è circa 73,8. Lo scarto di 80 equivale a circa 1,08 deviazioni standard."
  ],
  "M8.19": [
    "Perché scegliere p = 0,5 può nascondere una maggioranza applicata per errore al controllo?",
    "In quel punto la probabilità di errore di un filo e quella della maggioranza coincidono. A p = 0,2 i valori attesi sono invece 0,2 e 0,104."
  ],
  "M8.20": [
    "Qual è la probabilità di un errore logico di fase se p = 0,1 sul codice che corregge X?",
    "Una o tre inversioni di fase hanno effetto logico. La probabilità è 3 × 0,1 × 0,9² + 0,1³ = 0,244. Cambiando base si può proteggere la fase."
  ],
  "M8.21": [
    "Dopo la lettura di un bit di |+⟩ logico, ogni ramo è puro. Basta a concludere che la fase è conservata?",
    "No. Ogni ramo contiene una sola parola logica, con fedeltà 1/2 rispetto al bersaglio. La misura delle parità conserva invece entrambe le componenti."
  ],
  "M8.22": [
    "Che cosa accade se si usa pX al posto di √p X per p = 0,2?",
    "La somma dei prodotti K†K è 0,84 I. La traccia diventa 0,84. Rinormalizzare modificherebbe il peso dell’inversione."
  ],
  "M8.23": [
    "A quale valore interno si incontrano il tasso di errore esatto a tre fili e quello di un solo filo?",
    "La differenza si fattorizza in p(1 − p)(1 − 2p), quindi l’incrocio interno è a 1/2. Il valore 1/3 proviene dal troncamento al secondo ordine."
  ],
  "M8.24": [
    "Se gli stati dell’ambiente hanno sovrapposizione di modulo 0,6, quale purezza resta a un qubit inizialmente bilanciato?",
    "Con popolazioni invariate la purezza è (1 + 0,6²)/2 = 0,68. La visibilità ideale è 0,6."
  ],
  "M8.25": [
    "Quali controlli di segno cambiano dopo una Z sul blocco centrale?",
    "Entrambi i prodotti B₁B₂ e B₂B₃ contengono B₂. I due autovalori diventano −1. I controlli interni di tipo ZZ restano invariati."
  ],
  "M8.26": [
    "Una visibilità esponenziale senza fondo si dimezza in 40 microsecondi. Quanto vale il tempo di coerenza?",
    "Dalla relazione exp(−40/T₂) = 1/2 si ricava T₂ = 40/ln 2, circa 57,7 microsecondi. Più tempi di attesa permettono di controllare il modello."
  ],
  "M8.27": [
    "Quanti bit classici e quante CNOT richiedono dieci cicli con codifica iniziale e conservazione di tutti gli esiti?",
    "Due bit per ciclo danno 20 bit. Alle 40 CNOT delle estrazioni si aggiungono le due della codifica iniziale. Il totale è 42."
  ],
  "M8.28": [
    "Moltiplicando un operatore di Kraus per i si modifica il canale?",
    "Il fattore i compare con il suo coniugato −i nel prodotto con l’aggiunto. Il loro prodotto vale uno. Il canale resta invariato."
  ],
  "M8.29": [
    "Quale dato separa due modelli con lo stesso tasso di errore su ciascun filo?",
    "Conta quante volte i primi due fili sbagliano nella stessa prova. Con p = 0,1 il modello indipendente prevede 0,01 e quello con errore comune nel 50% delle prove prevede 0,055."
  ],
  "M8.30": [
    "Un blocco corretto ha il 2,8% di errori e il controllo il 10%. Quanto vale il vantaggio assoluto?",
    "La differenza è 7,2 punti percentuali. Per interpretarla servono il modello di rumore, la durata, il recupero e, se si tratta di frequenze, il numero di prove per ramo."
  ],
  "M9.01": [
    "Due vettori reali unitari hanno prodotto interno 3/5. Quanto vale la probabilità di proiettare il secondo sul primo?",
    "Si eleva al quadrato il modulo del prodotto interno. Il risultato è 9/25, cioè 0,36."
  ],
  "M9.02": [
    "Fra 680 letture zero ce ne sono 180 dovute a B. Quanto vale il peso di A dopo uno zero?",
    "Restano 680 − 180 = 500 casi A. Il denominatore è il numero di zeri, quindi il peso è 500/680, circa 0,7353."
  ],
  "M9.03": [
    "Se un dispositivo corretto nell’82% dei casi inverte la risposta con probabilità 10%, quanto spesso indovina?",
    "Si conserva il 90% delle risposte corrette e si recupera il 10% degli errori. Il successo vale 0,82 × 0,90 + 0,18 × 0,10 = 0,756."
  ],
  "M9.04": [
    "Per due segnali equiprobabili con angolo di 60° nel piano reale, quale rotazione conviene?",
    "Per α = 60° la base ottima ha angolo θ = (60° − 90°)/2 = −15°. La probabilità di successo è (1 + sin 60°)/2 ≈ 0,9330. Nel simulatore scegli «Verifica» con A al 50%. Se scegli invece gli stati di pagina 2, per i quali cos α = 0,6, la rotazione ottima diventa −18,435° circa e il successo scende al 90%."
  ],
  "M9.05": [
    "Il vettore di misura è (3, −1) diviso per la radice di 10. Quanto pesa l’esito su A?",
    "La proiezione di (1, 0) vale 3 diviso per la radice di 10. Il quadrato è 9/10."
  ],
  "M9.06": [
    "Perché il prodotto interno dello stato (1, i) normalizzato con se stesso vale uno?",
    "Il bra contiene −i. Il prodotto vale (1 + (−i)i)/2 = 1. La semplice trasposizione darebbe zero."
  ],
  "M9.07": [
    "Gli effetti diagonali (0,7, 0) e (0,3, 0,2) sono raggruppati. Quale effetto manca per completare la misura?",
    "L’effetto aggregato ha diagonale (1, 0,2). Sottraendolo dall’identità rimane la diagonale (0, 0,8)."
  ],
  "M9.08": [
    "Per tre stati puri equiprobabili di un qubit, perché la probabilità di successo non supera 2/3?",
    "La probabilità corretta per ciascuna lettera è al più la traccia del suo effetto. La somma delle tracce vale 2 e la media pesa ciascuna lettera per 1/3."
  ],
  "M9.09": [
    "Una differenza fra stati ha autovalori 0,65 e −0,65. Quanto spesso si decide correttamente a pesi uguali?",
    "La norma di traccia è 1,30. La distanza normalizzata è 0,65 e il successo massimo è (1 + 0,65)/2 = 0,825."
  ],
  "M9.10": [
    "Le probabilità sono (0,6, 0,4) e (0,1, 0,9). Quanto vale la variazione totale?",
    "Le due differenze assolute sono 0,5 e 0,5. Si dimezza la somma e si ottiene 0,5."
  ],
  "M9.11": [
    "A ha probabilità 0,9 e l’esito v pesa 0,1 su A e 0,9 su B. Quanto è probabile A dopo v?",
    "I pesi congiunti sono entrambi 0,09. Normalizzando si trova 0,09/0,18 = 0,5."
  ],
  "M9.12": [
    "Con pesi 0,9 e 0,1 e sovrapposizione 0,6, di quanto migliora la misura ottima rispetto alla base Z?",
    "Il massimo è (1 + √0,8704)/2, circa 0,966476. Togliendo 0,964 si ottengono circa 2,476 successi aggiuntivi ogni mille invii."
  ],
  "M9.13": [
    "Con stato A di diagonale (0,8, 0,2), stato B uniforme e probabilità iniziale di A pari a 0,8, quando conviene scegliere B a costo uniforme?",
    "Mai. I pesi congiunti di A sono 0,64 e 0,16. Quelli di B sono 0,10 per entrambi gli esiti."
  ],
  "M9.14": [
    "Due stati puri equiprobabili hanno sovrapposizione in modulo 0,6. Si possono avere il 50% di risposte definitive e nessun errore?",
    "La probabilità di astensione è almeno 0,6. Rimane al massimo 0,4 per le risposte definitive, quindi il 50% è impossibile."
  ],
  "M9.15": [
    "Con fedeltà quadratica 0,51 fra stati puri, quale successo si ottiene con pesi uguali?",
    "La distanza è √(1 − 0,51) = 0,7, quindi il massimo successo è 0,85."
  ],
  "M9.16": [
    "Due stati di un qubit hanno determinanti 0,16 e 0,09 e traccia del prodotto 0,5. Quanto vale la fedeltà?",
    "Alla traccia del prodotto si aggiunge due volte la radice del prodotto dei determinanti. Si ottiene 0,5 + 2 × 0,12 = 0,74."
  ],
  "M9.17": [
    "Se la fedeltà è 0,64, quali estremi ha l’intervallo ammesso per la distanza?",
    "Il limite inferiore è 1 − √0,64 = 0,2. Il superiore è √(1 − 0,64) = 0,6."
  ],
  "M9.18": [
    "Un filtro ha ampiezze di trasmissione 0,9 e 0,6. Quanto trasmette dello stato più?",
    "Le due componenti hanno uguale peso. Il risultato è (0,81 + 0,36)/2 = 0,585."
  ],
  "M9.19": [
    "Un filtro a radice accetta con probabilità almeno 0,9975. Quanto può distare lo stato accettato da quello iniziale?",
    "La probabilità di rifiuto è al più 1 − 0,9975 = 0,0025. La distanza di traccia normalizzata tra stato iniziale e stato accettato è al più √0,0025 = 0,05."
  ],
  "M9.20": [
    "Una coerenza iniziale di 0,5 attraversa due misure di intensità 0,6 con esiti dimenticati. Quanto ne resta?",
    "A ogni passaggio il fattore è √(1 − 0,36) = 0,8. Il valore finale è 0,5 × 0,8 × 0,8 = 0,32."
  ],
  "M9.21": [
    "Tre letture indipendenti a lettera fissata hanno successo 0,9 ciascuna. Quanto vale la probabilità di maggioranza errata?",
    "Si sommano tre errori e due errori in tre posizioni possibili. Il valore è 0,001 + 3 × 0,01 × 0,9 = 0,028."
  ],
  "M9.22": [
    "La distanza iniziale è 0,8. Un quarto dei segnali è sostituito dallo stesso stato, senza flag. Quanto resta della distanza?",
    "Il contributo comune si cancella nella differenza. Rimane 0,75 × 0,8 = 0,6."
  ],
  "M9.23": [
    "Perché una strategia con successo 90% può fornire zero bit?",
    "Se A ha peso 0,9, si può rispondere sempre A. Una risposta costante lascia invariata l’incertezza sulla lettera."
  ],
  "M9.24": [
    "Quale dei due stati |0⟩ e |+⟩ permette di distinguere con certezza l’identità dalla porta X con una sola applicazione?",
    "Con |0⟩ in ingresso, l’identità restituisce |0⟩ e X restituisce |1⟩. Una misura nella base Z distingue i due esiti con certezza. Se si prepara |+⟩, entrambe le operazioni lasciano lo stato invariato."
  ],
  "M9.25": [
    "Con una coppia di Bell, quanto vale il successo contro una sostituzione completa nel 20% degli usi di uno dei due canali equiprobabili?",
    "La distanza 3/4 della sostituzione completa è moltiplicata per 0,2. Il successo è (1 + 0,15)/2 = 0,575."
  ],
  "M9.26": [
    "Uno stato ha fedeltà almeno 0,96 con il riferimento. Quanto spesso si può distinguerlo dal riferimento a pesi uguali?",
    "La distanza è al più √0,04 = 0,2. Il successo è quindi al più 0,6."
  ],
  "M10.01": [
    "Un qubit eccitato decade con probabilità 0,36. Nell’ordine sistema, ambiente, ricava le ampiezze di |10⟩ e |01⟩ con la convenzione di fase della dispensa.",
    "La sopravvivenza ha probabilità 1 − 0,36 = 0,64. Le ampiezze sono √0,64 = 0,8 e √0,36 = 0,6. Lo stato 0,8|10⟩ + 0,6|01⟩ è normalizzato perché 0,8² + 0,6² = 1. Questi valori sono condizionati all’ingresso eccitato."
  ],
  "M10.02": [
    "Perché Bob vede una miscela se la coppia è pura?",
    "Le etichette ambientali 0 e 1 sono ortogonali. Tracciando E il termine incrociato si annulla. La purezza locale vale 0,36² + 0,64² = 0,5392."
  ],
  "M10.03": [
    "Con il più in ingresso, quanto valgono le popolazioni eccitate di B ed E?",
    "La popolazione iniziale è 0,5. Bob ne trattiene 0,64 × 0,5 = 0,32. Il campo riceve 0,36 × 0,5 = 0,18."
  ],
  "M10.04": [
    "Come si verifica la conservazione della traccia?",
    "Somma i prodotti K†K. Le diagonali (1, 0,64) e (0, 0,36) danno insieme (1, 1). Gli elementi fuori diagonale sono nulli."
  ],
  "M10.05": [
    "Che cosa diventa la coerenza 0,2 − 0,3i con decadimento 0,36?",
    "La radice della sopravvivenza è 0,8. Moltiplicando entrambe le componenti si ottiene 0,16 − 0,24i."
  ],
  "M10.06": [
    "Due decadimenti indipendenti del 20% danno una perdita del 40%?",
    "Dopo ogni intervallo resta l’80% di quanto era presente. La sopravvivenza finale è 0,8² = 0,64 e la perdita è il 36%."
  ],
  "M10.07": [
    "Come cambia un vettore di Bloch sotto trasposizione?",
    "L’elemento (x − iy)/2 diventa (x + iy)/2. Cambia segno soltanto y e la lunghezza resta invariata."
  ],
  "M10.08": [
    "Quanto pesa il singoletto dopo la trasposizione parziale della coppia Φ⁺?",
    "Il blocco centrale scambia 01 e 10 e dimezza le ampiezze. Il singoletto cambia segno e ha autovalore −1/2. Una probabilità negativa esclude il canale."
  ],
  "M10.09": [
    "Quanto può pesare la trasposizione nella combinazione con la sostituzione uniforme?",
    "Il singoletto pesa (1 − 3η)/4, quindi η ≤ 1/3. Al bordo bastano I, X e Z con uguale probabilità."
  ],
  "M10.10": [
    "Il canale di un qubit ha una matrice di Choi di traccia uno o due?",
    "Con il vettore non normalizzato la traccia è due. Il vero stato della sonda è J/2. Per verificare la conservazione della traccia controlla che la traccia parziale su B dia l’identità."
  ],
  "M10.11": [
    "Se J ha autovalori 1,64 e 0,36 e due zeri, quanti operatori di Kraus servono al minimo?",
    "Il rango è due. Ogni vettore pesato con la radice dell’autovalore produce un operatore. Un solo vettore darebbe rango al più uno."
  ],
  "M10.12": [
    "Con frequenze positive 0,5 in X e 0,9 in Y, quanto vale la coerenza?",
    "Calcola x = 2 × 0,5 − 1 = 0 e y = 2 × 0,9 − 1 = 0,8. L’elemento in alto a destra vale (x − iy)/2 = −0,4i."
  ],
  "M10.13": [
    "Come prepari una ridotta diagonale con pesi 0,8 e 0,2?",
    "Assegna le ampiezze √0,8 e √0,2 ai vettori 00 e 11. Tracciando il primo registro scompaiono le coerenze fra le due etichette."
  ],
  "M10.14": [
    "Quante dimensioni servono per purificare uno stato con spettro 0,7, 0,2, 0,1 e 0?",
    "I tre pesi positivi richiedono tre etichette ortogonali. Una purificazione con tre termini di Schmidt raggiunge il minimo."
  ],
  "M10.15": [
    "Quanto vale la fedeltà fra lo stato diagonale di pesi 0,8 e 0,2 e I/2?",
    "Allinea le etichette. La somma √0,4 + √0,1 vale 3/√10 e il suo quadrato vale 0,9."
  ],
  "M10.16": [
    "Perché un’isometria da due a quattro dimensioni non è un’unitaria?",
    "Il prodotto V†V è l’identità in due dimensioni. Il prodotto VV† proietta su un sottospazio di dimensione due e ha traccia due invece di quattro."
  ],
  "M10.17": [
    "Con il più in ingresso e decadimento 0,36 quanto pesa il più nella lettura X di E?",
    "Somma le due colonne di ramo e dividi per √2. Ottieni (0,8, 0,4). Il peso vale 0,8² + 0,4² = 0,8."
  ],
  "M10.18": [
    "Se le etichette hanno sovrapposizione reale 0,6, quanto spesso si ritrova il più iniziale?",
    "La coerenza passa da 0,5 a 0,3. Sommandola a 0,5 si ottiene una probabilità di 0,8."
  ],
  "M10.19": [
    "Quale canale descrive E quando il decadimento di Bob è 0,36?",
    "E trattiene il 36% dell’eccitazione. Il suo parametro di decadimento è 1 − 0,36 = 0,64. La coerenza viene moltiplicata per 0,6."
  ],
  "M10.20": [
    "Come puoi ottenere l’uscita di E da quella di Bob con decadimento 0,36?",
    "Il secondo passaggio deve conservare 0,36/0,64 = 0,5625 delle eccitazioni. Imposta il decadimento aggiuntivo a 0,4375."
  ],
  "M10.21": [
    "Con cancellazione 0,25 come riduci 750 dati ricevuti a 250?",
    "Mantieni ciascun dato con probabilità 250/750 = 1/3. Cancella con probabilità 2/3 e conserva gli avvisi già presenti."
  ],
  "M10.22": [
    "Per il decadimento di esempio, quanto vale la fedeltà di entanglement su I/2?",
    "Le tracce degli operatori di Kraus sono 1,8 e 0. La somma dei quadrati divisa per quattro dà 0,81."
  ],
  "M10.23": [
    "Come si passa da 810 successi di Bell su mille alla fedeltà media del qubit?",
    "Stima la fedeltà di entanglement con 0,81. Inserisci il valore in (2 × 0,81 + 1)/3 e ottieni circa 0,87333."
  ],
  "M10.24": [
    "Dopo due applicazioni, cosa distingue la rotazione dalla Z casuale dell’esempio?",
    "La rotazione raddoppia l’angolo e dà (1 + 0,28)/2 = 0,64. In due usi indipendenti si ritrova il segno iniziale con zero inversioni (0,9² = 0,81) oppure con due (0,1² = 0,01). La probabilità totale è 0,81 + 0,01 = 0,82."
  ],
  "M11.01": [
    "Quanto vale l’informazione di un doppio scatto per due rivelatori indipendenti con probabilità 1/4 e 1/8?",
    "La probabilità congiunta è 1/32. Il logaritmo in base due di 32 vale 5, cioè 2 + 3 bit."
  ],
  "M11.02": [
    "Quanto contribuisce la lettera rara all’entropia se compare nel 20% dei casi?",
    "L’informazione della lettera è log₂ 5 ≈ 2,32193 bit. Il suo contributo è 0,2 × 2,32193 ≈ 0,46439 bit."
  ],
  "M11.03": [
    "Due lettere per blocco costano in media 1,56 bit. Quanti bit richiedono 800 lettere in media?",
    "I blocchi sono 800/2 = 400. La lunghezza prevista è 400 × 1,56 = 624 bit, cioè 176 in meno di un bit per lettera."
  ],
  "M11.04": [
    "Su 500 letture zero compaiono 50 errori. Quale entropia resta sulla lettera inviata?",
    "La probabilità di uno è 50/500 = 0,1. L’entropia binaria è circa 0,46900 bit."
  ],
  "M11.05": [
    "Con il 25% di uni e un tasso di errore del 10%, quanto vale l’informazione mutua?",
    "La frequenza di uno in uscita è 0,75 × 0,1 + 0,25 × 0,9 = 0,3. Sottrai h₂(0,1) da h₂(0,3) e ottieni 0,41230 bit circa."
  ],
  "M11.06": [
    "Due inversioni indipendenti con probabilità 0,1 e 0,2 danno quale tasso di errore complessivo?",
    "Conta i casi con una sola inversione. La somma è 0,1 × 0,8 + 0,9 × 0,2 = 0,26."
  ],
  "M11.07": [
    "Perché lo stato puro “più” dà un bit di entropia nella misura Z?",
    "I due esiti hanno peso 1/2. Lo spettro dello stato è invece 1 e 0, quindi l’entropia di von Neumann è zero."
  ],
  "M11.08": [
    "Quali sono gli autovalori di uno stato con raggio di Bloch 0,6?",
    "Dimezza 1 + 0,6 e 1 − 0,6. Ottieni 0,8 e 0,2, con entropia 0,72193 bit circa."
  ],
  "M11.09": [
    "Uno stato con popolazioni 0,5 e coerenza 0,3 perde la coerenza. Di quanto cresce l’entropia?",
    "Lo spettro passa da (0,8 e 0,2) a due pesi uguali. La differenza è 1 − 0,72193 ≈ 0,27807 bit."
  ],
  "M11.10": [
    "Perché la miscela di 00 e 11 e la coppia di Bell si distinguono in X?",
    "Per la coppia Φ⁺ i segni concordano sempre. Per ogni termine della miscela concordano in due casi su quattro, quindi con probabilità 1/2."
  ],
  "M11.11": [
    "Una coppia pura ha coefficienti di Schmidt √0,8 e √0,2. Quanto vale S(A dato B)?",
    "La coppia ha entropia nulla e B ha entropia h₂(0,2). La differenza è circa −0,72193 bit."
  ],
  "M11.12": [
    "Quali pesi ha una coppia Φ⁺ mescolata con il 20% di rumore uniforme?",
    "Il rumore assegna 0,2/4 = 0,05 a ogni direzione di Bell. La prima pesa 0,85 e le altre tre 0,05 ciascuna."
  ],
  "M11.13": [
    "Perché una coppia di Bell ha due bit di informazione mutua?",
    "Le ridotte costano un bit ciascuna e la coppia pura ha entropia zero. Il calcolo è 1 + 1 − 0 = 2."
  ],
  "M11.14": [
    "Quanto si perde con la misura di Helstrom sui due segnali equiprobabili con sovrapposizione 0,6?",
    "La quantità di Holevo è h₂(0,2). La misura dà 1 − h₂(0,1). Sottraendo prima di arrotondare si trova 0,19092 bit circa."
  ],
  "M11.15": [
    "Per la sonda di Bell e un decadimento di 0,36, quali entropie vanno sottratte?",
    "Bob riceve popolazione 0,32 e il campo 0,18. La differenza h₂(0,32) − h₂(0,18) vale circa 0,22430 bit."
  ],
  "M11.16": [
    "Quanto costa in più un modello uniforme per una sorgente di pesi 0,8 e 0,2?",
    "Il modello uniforme assegna un bit a ogni lettera. Sottrai h₂(0,2) e ottieni circa 0,27807 bit per lettera."
  ],
  "M11.17": [
    "Quando raggruppare le lettere conserva la divergenza?",
    "A divergenza finita, per ogni gruppo di peso positivo sotto P le distribuzioni interne dei due modelli devono coincidere. I rapporti dei pesi sono allora costanti nel gruppo."
  ],
  "M11.18": [
    "La stessa lista di autovalori garantisce divergenza zero?",
    "No. Ruotando lo stato diagonale di pesi 0,8 e 0,2 con Hadamard, la divergenza fra lo stato iniziale e quello ruotato è 0,6 bit."
  ],
  "M11.19": [
    "Quanto aggiunge C ad A dato B nella catena con due errori indipendenti?",
    "Fissato B, le probabilità di A e C si fattorizzano. I due termini di rumore si cancellano e l’informazione condizionata è zero."
  ],
  "M11.20": [
    "Due bit equi e indipendenti A e C hanno parità B. Quanto vale l’informazione mutua condizionata a B?",
    "B lascia un bit di incertezza su A. Con B e C ricavi A tramite la parità. La differenza vale un bit."
  ],
  "M11.21": [
    "Una copia in Z della ridotta AB di GHZ ricrea lo stato iniziale?",
    "Ricrea la miscela di 000 e 111 con pesi uguali. La proiezione su GHZ riesce con probabilità 1/2 perché manca la coerenza."
  ],
  "M11.22": [
    "Il gruppo ab pesa 0,75. La moneta di recupero sceglie a con probabilità 0,8. Quali pesi riappaiono?",
    "Moltiplica 0,75 per 0,8 e 0,2. Ottieni 0,60 per a e 0,15 per b."
  ],
  "M11.23": [
    "Come si tratta un autovalore nullo nell’inverso della radice?",
    "Si invertono solo le radici positive. Sulla direzione nulla si pone zero e si completa il canale preparando uno stato fisso per il peso fuori supporto."
  ],
  "M11.24": [
    "Con 0,1 bit di informazione condizionata quale fedeltà quadratica è garantita?",
    "Esiste un recupero con fedeltà almeno 2 elevato a −0,1, cioè circa 0,93303. La garanzia riguarda un recupero opportunamente scelto."
  ],
  "M12.01": [
    "Se Bob conserva solo il secondo lancio e antepone uno zero, quando sbaglia?",
    "Sbaglia sui blocchi 10 e 11. Le probabilità si sommano a 0,16 + 0,04 = 0,20."
  ],
  "M12.02": [
    "Quanto pesano insieme le parole di quattro simboli con due uni se p = 0,2?",
    "Le coppie di posizioni sono 4 × 3 / 2 = 6. Ogni parola pesa 0,8² × 0,2² = 0,0256. La massa è 0,1536."
  ],
  "M12.03": [
    "Quanto guadagniamo passando da cinque a otto parole con tre bit?",
    "Aggiungiamo tre parole da 0,0256. Il guadagno è 0,0768 e il successo raggiunge 0,896."
  ],
  "M12.04": [
    "Se p = 0,2 e tre simboli su dieci sono uni, quanto vale L₁₀?",
    "Il termine di base è −log₂ 0,8. Aggiungiamo 2 × 3/10 e otteniamo circa 0,92193 bit per simbolo."
  ],
  "M12.05": [
    "Con dieci simboli e δ = 0,2, perché ci sono 175 parole nella fascia?",
    "Per la nostra sorgente k va da 1 a 3. Sommiamo 10, 45 e 120 scelte di posizione."
  ],
  "M12.06": [
    "Una stringa di soli zeri è tipica per una moneta equa?",
    "In senso debole sì, perché Lₙ = 1. In senso forte con η = 0,2 la frequenza degli uni deve stare fra 0,4 e 0,6 e qui è nulla."
  ],
  "M12.07": [
    "Quale indice riceve la terza parola con due uni nel dizionario di pagina 40?",
    "I primi dieci indici sono occupati. Partiamo da 10 e aggiungiamo lo scarto 2. Il risultato è 12, cioè 00001100."
  ],
  "M12.08": [
    "Quanto spazio resta dopo aver assegnato 176 parole a una memoria di otto bit?",
    "Ci sono 256 − 176 = 80 posti. Per n = 10 e p = 0,2 i successivi 80 pesi aggiungono circa 0,03355."
  ],
  "M12.09": [
    "Perché un tasso fisso inferiore a H porta l’errore a uno?",
    "Scegliamo δ inferiore a H − R. La massa fuori fascia tende a zero. Il contributo interno è al più 2 elevato a −n(H − R − δ), che tende a zero."
  ],
  "M12.10": [
    "Perché la coerenza media è 0,24?",
    "Il primo proiettore ha elemento misto nullo. Il secondo ha 0,6 × 0,8 = 0,48. La media equiprobabile dà 0,24."
  ],
  "M12.11": [
    "Come si verifica che u e v sono ortogonali?",
    "Moltiplichiamo le componenti di (2,1) e (1,−2) e dividiamo per 5. Il prodotto interno è (2 − 2)/5 = 0."
  ],
  "M12.12": [
    "Ripreparando la sola media, quanto spesso le due etichette discordano?",
    "Le etichette diventano indipendenti. I casi diversi hanno probabilità 0,8 × 0,2 e 0,2 × 0,8. Insieme danno 0,32."
  ],
  "M12.13": [
    "Che cosa rappresentano Tr Π e Tr(Πρₙ)?",
    "La prima traccia conta le direzioni conservate. La seconda ne somma i pesi. A pagina 75 valgono rispettivamente 3 e 0,96."
  ],
  "M12.14": [
    "Quanti qubit bastano per 175 direzioni ortogonali?",
    "Sette qubit offrono 128 posti e otto ne offrono 256. Occorrono otto qubit."
  ],
  "M12.15": [
    "Qual è la massima massa per quattro direzioni su quattro segnali con p = 0,2?",
    "Prendiamo 0000 e tre parole con un uno. Otteniamo 0,4096 + 3 × 0,1024 = 0,7168."
  ],
  "M12.16": [
    "Quali indici conservano la fase relativa dell’esempio a pagina 94?",
    "La mappa manda uuuv in 001 e vuuu in 100. Per linearità il coefficiente i rimane sul secondo termine."
  ],
  "M12.17": [
    "Perché la massa 0,8192 entra due volte nella fedeltà?",
    "La probabilità del ramo e la fedeltà condizionata valgono entrambe q. Il prodotto è q² = 0,67108864. Lo scarto dà zero nel codice scelto."
  ],
  "M12.18": [
    "Perché sul segnale ab il risultato sale da 0,9216 a 0,9472?",
    "Il ramo di scarto pesa 0,04. Lo stato sostitutivo supera il test locale con probabilità 0,64. Si aggiunge 0,0256."
  ],
  "M12.19": [
    "Con q = 0,995 il codice raggiunge una fedeltà di almeno 0,99?",
    "Sì. Elevando 0,995 al quadrato otteniamo 0,990025, che supera la soglia."
  ],
  "M12.20": [
    "Perché il prodotto degli operatori di un ramo ha rango al più M?",
    "Il primo operatore manda il blocco in uno spazio di dimensione M. L’immagine di quello spazio attraverso il secondo operatore ha al più M dimensioni."
  ],
  "M12.21": [
    "Per una sorgente massimamente mista, quale limite otteniamo con m = n − 2?",
    "Ogni direzione pesa 2 elevato a −n. Ne teniamo 2 elevato a n − 2. La massa vale 1/4 e limita superiormente la fedeltà."
  ],
  "M12.22": [
    "Quale peso ha la direzione rara della sorgente di Wilde?",
    "Il determinante è 1/8 e la traccia è uno. La radice minore è (1 − 1/√2)/2, circa 0,14645."
  ],
  "M12.23": [
    "Con due stati equiprobabili di sovrapposizione 0,8, quanto vale il limite?",
    "Gli autovalori sono 0,9 e 0,1. L’entropia binaria del peso minore dà circa 0,46900 qubit per segnale."
  ],
  "M12.24": [
    "Con venti segnali, sedici qubit e p = 0,2, quante direzioni della classe k = 7 entrano?",
    "Dei 65.536 posti, 60.460 sono già occupati. Entrano 5.076 delle 77.520 direzioni. La massa totale è circa 0,91688."
  ],
  "M13.01": [
    "Alice prepara una coppia di Bell e tiene entrambi i qubit. Quanti ebit condivide con Bob?",
    "Zero. Entrambi i qubit sono dalla stessa parte. Dopo aver consegnato un qubit a Bob attraverso un canale ideale, Alice condivide con lui un ebit."
  ],
  "M13.02": [
    "In 1.000 misure in base X quanti esiti discordi ci aspettiamo per Φ⁺ e per la miscela uniforme di 00 e 11?",
    "Per Φ⁺ le ampiezze discordi si cancellano. La miscela assegna invece 1/4 a ciascuno dei due esiti discordi. Otteniamo zero contro 1.000 × 1/2 = 500 in media."
  ],
  "M13.03": [
    "Una fase cambia l’entanglement di una coppia con pesi 0,8 e 0,2? Quanto valgono due copie indipendenti?",
    "Una fase su un termine di Schmidt si elimina localmente. I contributi all’entropia restano 0,25754 e 0,46439. Due copie danno 2 × 0,721928 ≈ 1,44386 ebit."
  ],
  "M13.04": [
    "Bob ottiene il vettore non normalizzato (−0,4 e 0,3). Quanto è probabile il ramo e come lo corregge?",
    "La norma al quadrato vale 0,16 + 0,09 = 0,25. Dividiamo per 0,5 e otteniamo (−0,8 e 0,6). X scambia i termini, Z cambia il segno del secondo. Ritroviamo 0,6 e 0,8."
  ],
  "M13.05": [
    "Con tre ebit, che cosa occorre per teletrasportare tre qubit? E per trasmettere sei bit con codifica superdensa?",
    "Per i tre teletrasporti occorrono 3 × 2 = 6 bit classici. Per i sei bit della codifica superdensa servono tre invii di un qubit. In entrambi i casi le tre coppie vengono consumate."
  ],
  "M13.06": [
    "Perché cambiamo l’ordine di X e Z quando il messaggio è una sovrapposizione di 00 e 11?",
    "XZ = −ZX. Il segno sul solo ramo 11 diventa relativo a 00, quindi altera l’interferenza. Nell’ordine ZX il decodificatore conserva il segno originale di entrambi i termini."
  ],
  "M13.07": [
    "Applica il filtro diagonale (1/2, 1) ai pesi 0,8 e 0,2. Quanto spesso riesce?",
    "Il primo peso è moltiplicato per 1/4 e diventa 0,2. Il secondo resta 0,2. La somma 0,4 è la probabilità di successo. Dopo la divisione entrambi valgono 1/2."
  ],
  "M13.08": [
    "Puoi trasformare con certezza una coppia di Bell in una coppia con pesi 0,8 e 0,2? E nel verso opposto?",
    "Nel primo verso il prefisso 0,5 ≤ 0,8 e le somme totali sono uguali. Nel verso opposto il primo confronto richiederebbe 0,8 ≤ 0,5. Solo il primo verso è deterministico."
  ],
  "M13.09": [
    "Con due copie di pesi 0,8 e 0,2, quanto manca ai filtri indipendenti per raggiungere la probabilità ottima di ottenere almeno un ebit?",
    "I filtri falliscono entrambi con probabilità 0,6² = 0,36. Otteniamo 0,64. La coda dei pesi del blocco vale 1 − 0,64 = 0,36. Dividendo per 0,5 troviamo 0,72, con un vantaggio di 8 punti percentuali."
  ],
  "M13.10": [
    "Perché leggere 01 oppure 10 distrugge la coppia logica?",
    "Le due parole hanno peso 0,16 ciascuna. Sapere soltanto che c’è un uno lascia la sovrapposizione con pesi 0,16/0,32 = 1/2. Conoscere la posizione seleziona un solo termine prodotto."
  ],
  "M13.11": [
    "Quale parte del peso associato a 00 deve restare nel ramo di insuccesso della misura ottima?",
    "I tre rami utili assorbono 0,16 + 0,16 + 0,04 = 0,36 del peso iniziale 0,64. Restano 0,28. Il coefficiente del filtro vale √(0,28/0,64) = √7/4."
  ],
  "M13.12": [
    "Con tre copie e p = 0,2, quale probabilità ha il protocollo per tipo di produrre almeno un ebit?",
    "Le classi con uno e due uni hanno entrambe tre parole. Ciascuna permette di ottenere un ebit con certezza. Le masse si sommano a 0,384 + 0,096 = 0,48."
  ],
  "M13.13": [
    "Con n = 4 e p = 0,2, quanto rende in media la misura del tipo per singolo ingresso?",
    "I tre tipi centrali hanno dimensioni 4, 6 e 4. Danno due ebit ciascuno. La loro probabilità totale è 1 − 0,4096 − 0,0016 = 0,5888. Otteniamo 2 × 0,5888 / 4 = 0,2944 ebit per ingresso."
  ],
  "M13.14": [
    "Su quattro copie l’entanglement iniziale è 2,88771 ebit e dopo il conteggio ne restano in media 1,26745. Quanto costa l’arrotondamento?",
    "Il conteggio costa 2,88771 − 1,26745 = 1,62026 ebit. Le coppie intere valgono 1,1776 ebit in media. L’arrotondamento costa altri 1,26745 − 1,1776 = 0,08985 ebit."
  ],
  "M13.15": [
    "Perché la probabilità di successo scende tanto chiedendo sei ebit invece di cinque su dieci copie con p = 0,2?",
    "La dimensione richiesta sale da 32 a 64. I tipi 2 e 8 hanno dimensione 45 e vengono esclusi. Sottraiamo 0,301989888 e 0,000073728 da 0,6241861632 e otteniamo circa 0,32212."
  ],
  "M13.16": [
    "Perché tre ebit non bastano a preparare esattamente quattro coppie con p = 0,2?",
    "Il rango iniziale è 2³ = 8. Quattro copie con entrambi i pesi positivi hanno rango 2⁴ = 16. Nessun ramo di operazioni locali può farlo salire da 8 a 16."
  ],
  "M13.17": [
    "Con massa 0,8, perché qui troviamo fedeltà 0,8 e nel codice del Modulo 12 trovavamo 0,64?",
    "Possiamo preparare direttamente il vettore troncato e normalizzato. L’ampiezza è √0,8 e il suo quadrato vale 0,8. Il codice con riferimento entrava nel ramo conservato solo con probabilità 0,8 e dava 0,8 × 0,8 = 0,64."
  ],
  "M13.18": [
    "Per quattro coppie con p = 0,2 quali otto direzioni conservi con tre ebit?",
    "Teniamo la parola con zero uni, le quattro con un uno e tre delle sei con due uni. La massa è 0,4096 + 4 × 0,1024 + 3 × 0,0256 = 0,896. I pareggi non cambiano la fedeltà."
  ],
  "M13.19": [
    "Se 20 su 100 simboli sono uni, quante coppie intere fornisce il tipo osservato?",
    "Il logaritmo in base due di C(100,20) è circa 68,86075. Poiché 2⁶⁸ ≤ C(100,20) < 2⁶⁹, possiamo ottenere 68 coppie con certezza in questo ramo."
  ],
  "M13.20": [
    "Può uno stato separabile superare il test per tre ebit con probabilità 0,2?",
    "Tre ebit corrispondono a dimensione 8. Un prodotto passa al più con probabilità 1/8 = 0,125 e una miscela conserva il limite. Quindi 0,2 è impossibile."
  ],
  "M13.21": [
    "Per p = 0,2, tasso 0,6 e margine 0,08, quanto vale l’esponente per copia nel converso della diluizione?",
    "Calcoliamo 0,721928 − 0,6 − 0,08 = 0,041928. È positivo, quindi il termine 2 elevato a −0,041928 n tende a zero. Anche la massa atipica tende a zero."
  ],
  "M13.22": [
    "Se hai 700 ebit e riservi 0,83 ebit per bersaglio, perché ti fermi a 843 copie?",
    "843 × 0,83 = 699,69 richiede 700 ebit interi. Per 844 servirebbero 700,52 e quindi 701 ebit. Il preventivo va poi verificato calcolando la fedeltà del blocco."
  ],
  "M13.23": [
    "Nella codifica superdensa con probabilità 0,1 di inversione di fase, quali risultati sono possibili per il messaggio 11?",
    "L’operatore Z cambia il primo bit. Con probabilità 0,9 Bob legge 11 e con probabilità 0,1 legge 01. Il secondo bit resta uno."
  ],
  "M13.24": [
    "Con quattro invii superdensi e cancellazioni indipendenti di probabilità 1/4, qual è la probabilità di ricevere tutti gli otto bit?",
    "Servono quattro arrivi. Moltiplichiamo le probabilità e otteniamo (3/4)⁴ = 81/256 ≈ 0,31641. Il numero medio di bit letti è invece 4 × 2 × 0,75 = 6."
  ],
  "M14.01": [
    "Alice invia la seconda lettera. Quanto spesso Bob legge zero nella base Z?",
    "L’ampiezza su zero è 0,6. La probabilità è 0,6² = 0,36. Dei 500 invii della seconda lettera ci aspettiamo 180 zeri."
  ],
  "M14.02": [
    "Se Bob legge zero in Z, quanto è probabile che sia partita la seconda lettera con ingresso uniforme?",
    "Tra i 680 zeri attesi ce ne sono 180 dovuti a b. Dividiamo 180 per 680 e otteniamo 9/34, circa 0,26471."
  ],
  "M14.03": [
    "Una lettura binaria simmetrica con errore 0,1 dà 0,9 bit per uso uniforme?",
    "Le 900 risposte corrette attese su 1000 invii corrispondono a una probabilità di successo di 0,9. Per ricavare l’informazione mutua sottraiamo da un bit l’entropia dell’errore e otteniamo 1 − h₂(0,1) ≈ 0,53100 bit per uso."
  ],
  "M14.04": [
    "La matrice media ha traccia uno e determinante 0,16. Quali sono gli autovalori?",
    "Il discriminante vale 1 − 4 × 0,16 = 0,36. La radice è 0,6. Sommando e sottraendo 0,6 da uno e dividendo per due otteniamo 0,8 e 0,2."
  ],
  "M14.05": [
    "Due lettere pure uniformi producono spettro medio 0,8 e 0,2. Quanto vale χ?",
    "Le due entropie condizionate sono nulle. L’entropia della media è 0,25754 + 0,46439 ≈ 0,72193 bit. Questo è anche χ."
  ],
  "M14.06": [
    "Se c = 0,8 e le due lettere pure sono equiprobabili, quanto vale la differenza tra χ e la lettura di Helstrom?",
    "Lo spettro medio è 0,9 e 0,1, mentre l’errore vale 0,2. Sottraiamo 1 − h₂(0,2) da h₂(0,1) e otteniamo circa 0,19092 bit."
  ],
  "M14.07": [
    "Con tre copie, quale errore dà la maggioranza su letture indipendenti di errore 0,1?",
    "Due errori hanno probabilità 3 × 0,1² × 0,9 = 0,027. Tre errori aggiungono 0,001. La somma è 0,028."
  ],
  "M14.08": [
    "Perché ogni entrata fuori diagonale di G vale 0,36 per le lettere del Modulo 09?",
    "Le parole distinte differiscono in due posizioni. Il prodotto interno dei tre fattori è 1 × 0,6 × 0,6 = 0,36. La diagonale vale uno."
  ],
  "M14.09": [
    "La misura di parità con c = 0,8 dà 0,85572 bit per blocco. Supera la lettura individuale di 0,27807 bit per uso?",
    "Dividiamo per tre e otteniamo 0,28524 bit per uso. Il vantaggio rispetto alla lettura singola è circa 0,00717 bit per uso."
  ],
  "M14.10": [
    "Due test diagonali accettano entrambi con certezza la direzione centrale. Come viene ripartito il peso?",
    "La somma vale due su quell’asse. Moltiplicare a sinistra e a destra per 1/√2 lascia a ciascun test un peso pari a 1/2."
  ],
  "M14.11": [
    "Se d = 4 e D = 4096, quanto valgono sette concorrenti nel limite medio di impacchettamento?",
    "Un concorrente pesa al più 4/4096 = 1/1024 prima del fattore quattro. Il termine totale è al più 4 × 7/1024 = 0,02734375."
  ],
  "M14.12": [
    "Su 256 messaggi l’errore medio è 0,03. Quanti possiamo tenere con errore al più 0,06?",
    "Almeno 128. Se più di metà avesse errore sopra 0,06, la media supererebbe 0,03. Dimezzare la lista costa un bit per blocco."
  ],
  "M14.13": [
    "Se la perdita media di ciascun test è al più 0,0001, quale massa resta imponendo perdita individuale al più 0,01 per entrambi?",
    "Per Markov ogni test esclude al più 0,0001/0,01 = 0,01. Sommando le due quote escluse rimane almeno 1 − 0,02 = 0,98."
  ],
  "M14.14": [
    "Perché i conteggi accettati sono da 150 a 250 su mille usi con margine 0,1?",
    "La deviazione informativa è due volte la deviazione della frequenza da 0,2. Dividendo 0,1 per due troviamo l’intervallo da 0,15 a 0,25. Moltiplichiamo per mille."
  ],
  "M14.15": [
    "Quanta correlazione serve per trasmettere 256 messaggi uniformi con errore medio 0,05?",
    "Servono almeno 0,95 × 8 − h₂(0,05) ≈ 7,31360 bit. Gli otto bit iniziali derivano dal logaritmo in base due di 256."
  ],
  "M14.16": [
    "Se due usi congiunti danno χ = 1,4 bit, quale tasso per uso possiamo avvicinare ripetendo i gruppi?",
    "Applichiamo HSW alle lettere di due usi. Dividiamo 1,4 per due e otteniamo 0,7 bit per uso. Il massimo su tutti i gruppi potrebbe essere maggiore."
  ],
  "M14.17": [
    "Con dephasing di probabilità 1/4, quale vantaggio dà la base Z rispetto alla base X per lettere equiprobabili?",
    "La base Z trasmette un bit. In X otteniamo 1 − h₂(1/4) ≈ 0,18872. La differenza è circa 0,81128 bit per uso."
  ],
  "M14.18": [
    "Con perdita 1/4, qual è la probabilità di recupero certo per il codice di parità di tre invii?",
    "Bastano due arrivi. Le probabilità di due e tre arrivi sono entrambe 27/64. Sommiamo e troviamo 54/64 = 0,84375 per la matrice di parità fissata."
  ],
  "M14.19": [
    "Quanto vale I(R;B) sul canale ideale per una coppia pura con pesi 0,8 e 0,2?",
    "La coppia resta pura e le due marginali hanno entropia h₂(0,2). La somma è 2 × 0,721928 ≈ 1,44386 bit."
  ],
  "M14.20": [
    "Per una perdita del 60%, quali sono i tassi limite con e senza assistenza?",
    "La probabilità di arrivo è 1 − 0,6 = 0,4. Senza assistenza la capacità è 0,4 bit per uso. Con coppie illimitate raddoppia a 0,8 bit per uso."
  ],
  "M14.21": [
    "Con due pesi di Schmidt e cento copie, quanto costa per uso il termine dovuto al tipo?",
    "Esistono 101 conteggi. L’entropia è al più log₂ 101 ≈ 6,65821 bit. Dividendo per cento troviamo una perdita al più di circa 0,06658 bit per uso."
  ],
  "M14.22": [
    "Per una matrice binaria casuale con tre righe ricevute e due colonne, quanto vale la probabilità di rango due?",
    "La prima colonna deve evitare lo zero, con probabilità 7/8. La seconda deve evitare due vettori, con probabilità 6/8. Il prodotto è 42/64 = 0,65625."
  ],
  "M14.23": [
    "Perché i due flussi di sessanta bit non richiedono il quadrato della probabilità di recupero?",
    "Usiamo la stessa matrice e la stessa riga per i due bit di ogni qubit. Entrambi i flussi ricevono le stesse righe. Basta un unico test di rango, con probabilità media circa 0,99746."
  ],
  "M14.24": [
    "Con probabilità 0,05 per ciascun errore X, Y, Z, perché l’errore di messaggio differisce da quello sul primo bit?",
    "Tutte e tre le Pauli cambiano il messaggio, per un totale di 0,15. Solo Z e Y cambiano il primo bit. La loro probabilità totale è 0,10."
  ],
  "M15.01": [
    "Se p vale 0,25 e l’ampiezza di uno è 0,8, con quale probabilità il segnale arriva a Eve e vale uno in base Z?",
    "L’ampiezza al quadrato dà 0,64. Moltiplicando per il peso della perdita si trova 0,25 × 0,64 = 0,16."
  ],
  "M15.02": [
    "Con p = 0,1 e lettere ortogonali uniformi, quanta informazione riceve ciascuno?",
    "Bob ha il segnale nel 90% dei casi ed Eve nel 10%. Le informazioni sono 0,9 e 0,1 bit per uso. Il vantaggio è 0,8."
  ],
  "M15.03": [
    "Con quattro usi indipendenti e p = 0,25, quanto spesso Eve vede almeno una lettera?",
    "L’evento complementare ha peso 0,75⁴. Sottraendo da uno troviamo 0,68359375."
  ],
  "M15.04": [
    "Con due usi e p = 0,25 quanto vale l’errore di Bob per la parità?",
    "Le due lettere arrivano con probabilità 9/16. Nei 7/16 restanti Bob sbaglia metà delle volte. L’errore è 7/32."
  ],
  "M15.05": [
    "Due stati equiprobabili hanno distanza di traccia 0,12. Qual è la probabilità di successo ottima?",
    "Per Helstrom si somma uno alla distanza e si dimezza. Otteniamo 1,12/2 = 0,56."
  ],
  "M15.06": [
    "Con quale probabilità q la miscela nella base X coincide con quella nella base Z usando gli stessi pesi?",
    "Con q = 1/2 entrambe valgono I/2. Altrimenti la prima ha termini fuori diagonale diversi da zero."
  ],
  "M15.07": [
    "Quante delle sedici righe di quattro bit contengono esattamente due uni?",
    "Scegliamo due delle quattro posizioni. Le scelte sono 4 × 3 / 2 = 6, di peso complessivo 6/16."
  ],
  "M15.08": [
    "Con D = 128, d = 8 e K = 256 quanto costa il solo campionamento?",
    "Il rapporto D/(Kd) vale 1/16. La radice è 1/4 e il fattore un mezzo dà 1/8."
  ],
  "M15.09": [
    "Se Bob dispone di 0,75 bit per uso, Eve di 0,25 e R = 0,46, quali tassi locali funzionano nella costruzione?",
    "Il tasso deve superare 0,25 e restare sotto 0,75 − 0,46 = 0,29. Ad esempio 0,27 lascia margine su entrambi i lati."
  ],
  "M15.10": [
    "Un alfabeto su cinque ingressi offre 1,8 bit di vantaggio. Quanto vale per uso?",
    "Dividiamo per cinque. I suoi 0,36 bit per uso sono un limite inferiore alla capacità privata."
  ],
  "M15.11": [
    "Con p = 0,2 quale quota dei segnali presenti va conservata per riprodurre Eve?",
    "Bob riceve 0,8. Il filtro conserva 0,2/0,8 = 1/4, così il peso residuo è 0,2."
  ],
  "M15.12": [
    "Con cancellazione al 40% quanti bit pubblici e privati per uso si hanno nei rispettivi compiti?",
    "C vale 1 − 0,4 = 0,6 e P vale 1 − 0,8 = 0,2. Il secondo valore tiene conto anche dell’ambiente."
  ],
  "M15.13": [
    "Una misura Z dimenticata su metà coppia di Bell supera sempre il test di Bell?",
    "Le due componenti 00 e 11 hanno entrambe overlap quadrato 1/2 col bersaglio. La media resta 1/2."
  ],
  "M15.14": [
    "Bob sostituisce un qubit perso con I/2. Se p = 0,4 qual è la fedeltà della coppia?",
    "Il ramo intatto pesa 0,6. La sostituzione supera il test una volta su quattro. Il totale è 0,6 + 0,4/4 = 0,7."
  ],
  "M15.15": [
    "Per q = 0,4 e decadimento 0,36 quali popolazioni eccitate hanno le due uscite?",
    "Bob ha 0,4 × 0,64 = 0,256. Eve ha 0,4 × 0,36 = 0,144. La somma restituisce 0,4."
  ],
  "M15.16": [
    "Quale fedeltà garantisce una distanza dal prodotto di 0,02?",
    "Con la fedeltà al quadrato otteniamo almeno (1 − 0,02)² = 0,9604."
  ],
  "M15.17": [
    "Se manca il terzo portatore, quale filo controlla le prime due porte?",
    "Mettiamo i fili nell’ordine 4, 1, 2. Il quarto controlla le due inversioni. Il primo contiene il risultato."
  ],
  "M15.18": [
    "Con p = 0,1 che peso hanno almeno due perdite su quattro?",
    "Togliamo da uno i casi senza perdite e con una perdita. Resta 1 − 0,6561 − 0,2916 = 0,0523."
  ],
  "M15.19": [
    "Se l’infedeltà è al più 0,0009, quale distanza di traccia possiamo garantire?",
    "Prendiamo la radice dell’infedeltà. La distanza è al più 0,03."
  ],
  "M15.20": [
    "Con b = 8 ed e = 2 quanto vale la purezza media di una colonna ridotta?",
    "Calcoliamo (b + e)/(be + 1) = 10/17, circa 0,58824."
  ],
  "M15.21": [
    "Perché la coda della stima parte da 291 perdite?",
    "La soglia 1000 × (0,25 + 0,04) è 290. Il primo caso escluso è 291."
  ],
  "M15.22": [
    "Perché uno sfasamento Z certo permette un qubit per uso?",
    "Bob applica un’altra Z. Poiché Z al quadrato è l’identità, recupera esattamente lo stato."
  ],
  "M15.23": [
    "Quale secondo smorzamento riproduce Eve per γ = 0,36?",
    "Serve 1 − s = 0,36/0,64 = 0,5625. Il secondo parametro è 0,4375."
  ],
  "M15.24": [
    "Con 60 usi ideali e 20 coppie già condivise quanti bit si inviano usando la codifica superdensa sulle 20 coppie?",
    "Venti usi danno 40 bit e i quaranta restanti altri 40. In tutto sono 80 bit."
  ],
  "M16.01": [
    "Quanti qubit locali possiede Alice se condivide quaranta coppie di Bell con Bob?",
    "Una metà per coppia dà 40 qubit locali. Altri 40 sono in mano a Bob."
  ],
  "M16.02": [
    "Dopo la decodifica Bob ottiene −|11⟩. Calcola la probabilità di leggere 11 e confrontala con quella dello stato |11⟩.",
    "Per il primo stato P(11) = |−1|² = 1. Per il secondo P(11) = |1|² = 1. Il segno moltiplica l’intero stato e rappresenta una fase globale, come nel confronto fra ZX e XZ del Modulo 13, pagina 27."
  ],
  "M16.03": [
    "Come si registra il consumo di otto ebit in venti usi?",
    "La produzione è negativa. E = −8/20 = −0,4 ebit per uso."
  ],
  "M16.04": [
    "Qual è il saldo di una distribuzione seguita da una codifica superdensa?",
    "Una coppia è generata e poi spesa. Si consumano due invii di qubit e si ottengono due bit, per un saldo (2, −2, 0)."
  ],
  "M16.05": [
    "Quale vincolo esclude il vettore (2, −1, 0)?",
    "La somma C + Q + E vale 1. Per le conversioni unitarie deve essere al più zero."
  ],
  "M16.06": [
    "Con due blocchi da quattro usi che consegnano (6, 0) e (4, 2), quali sono i tassi?",
    "Si dividono 10 bit e 2 qubit per 8 usi. I tassi sono 1,25 e 0,25."
  ],
  "M16.07": [
    "Con s = 0,3 dove si incontrano le due rette?",
    "Il tasso classico è 2s = 0,6 e quello quantistico è 1 − s = 0,7."
  ],
  "M16.08": [
    "Per 100 usi, 35 qubit e 15 ebit, quanti bit si inviano al massimo?",
    "Restano 65 usi. Quindici sono densi e cinquanta ordinari. Si ottengono 30 + 50 = 80 bit."
  ],
  "M16.09": [
    "Quante posizioni servono per 33 bit con coppie illimitate?",
    "Sedici posizioni dense portano 32 bit. Ne serve un’altra ordinaria. In tutto sono 17."
  ],
  "M16.10": [
    "Con b = 1 e f = 0,4, quanto vale j?",
    "La semidifferenza è (1 − 0,4)/2 = 0,3 bit."
  ],
  "M16.11": [
    "Con parte classica 0,2 e j = 0,35, quanto può valere C + Q + E?",
    "Per questo insieme il terzo limite è 0,2 + 0,35 = 0,55."
  ],
  "M16.12": [
    "Un blocco di cinque usi produce due qubit e consuma un ebit. Quali sono Q ed E?",
    "Dividiamo per cinque e conserviamo i segni. Q = 0,4 ed E = −0,2."
  ],
  "M16.13": [
    "Con p = 0,25 e λ = 0,4, quanto vale la parte classica?",
    "La frazione classica è 0,6. Moltiplicandola per 0,75 troviamo 0,45 bit per uso."
  ],
  "M16.14": [
    "Con p = 0,25 ed E = 0, quale Q massimo accompagna C = 0,45?",
    "Risolviamo 0,45 + 1,5Q = 0,75. Resta Q = 0,30/1,5 = 0,20."
  ],
  "M16.15": [
    "Con λ = 0,76 e p = 0,25, quanti ebit consuma il punto di partenza per uso?",
    "Il prodotto pλ vale 0,19. Il saldo è E = −0,19."
  ],
  "M16.16": [
    "Con a = 0,2 qual è la probabilità di uno nella seconda lettera?",
    "I pesi della seconda lettera sono invertiti. La probabilità è 1 − 0,2 = 0,8."
  ],
  "M16.17": [
    "Con traccia uno e determinante 0,0324 quanto vale la radice minore?",
    "Il discriminante è 1 − 4 × 0,0324 = 0,8704. La radice minore è (1 − √0,8704)/2 ≈ 0,033524."
  ],
  "M16.18": [
    "Perché il guadagno si annulla ad a = 1/2?",
    "Le due lettere coincidono. C = 0 e le due strategie raggiungono lo stesso estremo quantistico."
  ],
  "M16.19": [
    "Se I(A;B) vale 1,4 e I(A;F) vale 0,6, qual è il punto father?",
    "Si dimezzano i due valori e si indica il consumo con segno negativo. Si ottiene C = 0, Q = 0,7 ed E = −0,3."
  ],
  "M16.20": [
    "Qual è l’informazione mutua di una coppia pura con entropia locale 0,6?",
    "Le due entropie locali coincidono e quella congiunta è nulla. La somma è 1,2 bit."
  ],
  "M16.21": [
    "Per GHZ quanti bit classici servono per copia se si usa il teletrasporto nel protocollo?",
    "Servono 0,5 qubit per copia, ciascuno al costo di due bit. Il costo è un bit per copia."
  ],
  "M16.22": [
    "Con peso 0,9 qual è il valore del punto B?",
    "B consegna 80 bit e 60 qubit. Il valore è 80 + 0,9 × 60 = 134."
  ],
  "M16.23": [
    "Con peso 1,8 quali moltiplicatori danno il limite migliore?",
    "I moltiplicatori sono 0,8 e 0,2. Il limite è 0,8 × 200 + 0,2 × 140 = 188, raggiunto da B."
  ],
  "M16.24": [
    "Con peso 1,5 e un minimo di 105 bit, qual è l’ottimo nel progetto iniziale?",
    "Restano al massimo 35 qubit. Con 40 usi densi, 25 ordinari e 35 quantistici il valore è 105 + 52,5 = 157,5."
  ],
  "M17.01": [
    "Se Alice e Bob misurano Z e leggono 11, calcola la probabilità della preparazione positiva.",
    "Entrambi i segni producono 11 con probabilità 1/2. Si divide 0,9 × 0,5 per 0,5 e si ritrova 0,9."
  ],
  "M17.02": [
    "Calcola la probabilità di due letture negative nella base di X.",
    "Soltanto la preparazione positiva produce due meno. Il peso di D è 0,9 × 1/2 = 0,45."
  ],
  "M17.03": [
    "Per 400 emissioni indipendenti, stima media e deviazione standard degli errori della costante positiva.",
    "Con probabilità di errore 0,1 la media vale 40. La varianza è 400 × 0,1 × 0,9 = 36, quindi la deviazione standard è 6."
  ],
  "M17.04": [
    "Assegna le classi con la regola x₁ + x₂ > 0.",
    "Solo A supera zero. B e C sono sulla frontiera e ricevono il segno negativo, come D."
  ],
  "M17.05": [
    "Determina il margine di D per la retta che isola A.",
    "Il punteggio vale −1 − 1 − 1 = −3 e la classe vera è +1. Il margine vale −3."
  ],
  "M17.06": [
    "Spiega perché la retta che sbaglia soltanto B è ottima per la sorgente.",
    "Almeno un vertice deve essere errato per la contraddizione nell’origine. Il peso minimo è 0,05, proprio il peso di B."
  ],
  "M17.07": [
    "Un classificatore segnala solo A. Calcola precisione e richiamo sulla tabella bilanciata.",
    "A è un positivo vero, D è mancato. La precisione vale 1/1, il richiamo 1/2."
  ],
  "M17.08": [
    "Calcola la specificità della costante positiva se i negativi sono il dieci per cento.",
    "Nessun negativo è riconosciuto. Il rapporto 0/0,1 vale zero. Il denominatore è positivo."
  ],
  "M17.09": [
    "Con costi tre e uno, valuta la regola sempre positiva sulla sorgente.",
    "I soli errori sono falsi positivi e pesano 0,1. Il costo atteso per emissione è 3 × 0,1 = 0,3."
  ],
  "M17.10": [
    "Un classificatore sbaglia il segno ideale su un quarto del quadrato. Valutane il rischio dopo inversioni al 10%.",
    "Sui tre quarti corretti paga 0,1 e sul quarto restante 0,9. La media è 0,075 + 0,225 = 0,30."
  ],
  "M17.11": [
    "Un falso positivo costa due e un falso negativo costa tre. Determina la soglia.",
    "Si confrontano 2(1 − p) e 3p. La prima quantità è inferiore per p > 2/5, quindi la soglia è 0,4."
  ],
  "M17.12": [
    "Se p = 0,9 e si annuncia sempre q = 0,5, calcola il costo medio.",
    "Entrambi gli esiti costano −ln(0,5), quindi la media è ln 2, circa 0,69315 nat."
  ],
  "M17.13": [
    "Trova il punteggio che assegna probabilità positiva 0,8.",
    "Il rapporto fra le probabilità è 0,8/0,2 = 4. Il punteggio vale ln 4, circa 1,38629."
  ],
  "M17.14": [
    "Ripeti il primo passo con ampiezza 0,2.",
    "La derivata in zero è −0,5. Il peso aggiornato è 0 − 0,2 × (−0,5) = 0,1."
  ],
  "M17.15": [
    "Con inversioni al 20% calcola il peso ottimale sul prodotto dei segni ai vertici.",
    "La sigmoide deve valere 0,8. Il peso è ln(0,8/0,2) = ln 4."
  ],
  "M17.16": [
    "Verifica il prodotto scalare fra la prima coordinata e il bersaglio.",
    "Nell’ordine A, B, C, D i contributi sono 1, −1, 1, −1. La somma è nulla."
  ],
  "M17.17": [
    "Calcola il termine misto della matrice di Gram delle colonne 1 e z/2.",
    "Sommiamo 1/2 − 1/2 − 1/2 + 1/2 = 0. Le colonne sono ortogonali."
  ],
  "M17.18": [
    "Per λ = 3 e colonna z/2 trova peso e punteggio in D.",
    "Il peso è 2/(1+3) = 1/2. In D la coordinata è 1/2, quindi il punteggio vale 1/4."
  ],
  "M17.19": [
    "Con quattro regole, ε = 0,1 e δ = 0,05, applica il limite esponenziale.",
    "Occorre arrotondare ln(80)/0,1 per eccesso. Basta quindi un campione di 44 esempi."
  ],
  "M17.20": [
    "Stabilisci la tolleranza uniforme necessaria per garantire eccesso di rischio al più 0,06.",
    "Il confronto usa due volte la tolleranza. Basta scegliere 0,06/2 = 0,03."
  ],
  "M17.21": [
    "Realizza sui punti O, U, V i segni +, −, +.",
    "Con a = 1, b = −1 e c = 1 il punteggio è 1 − 2x₁. Valutato nei tre punti restituisce 1, −1, 1."
  ],
  "M17.22": [
    "Per il modello sul prodotto scegli la penalità della prima replica rumorosa.",
    "Fra 0,557967, 0,554607 e 0,639035 il costo minore è il secondo. La penalità selezionata è 0,01."
  ],
  "M17.23": [
    "Determina il vantaggio osservato del prodotto sulla prima prova rumorosa.",
    "Su ottanta righe il prodotto ne riconosce 69 e la regola affine 42. Lo scarto è 27/80 = 33,75 punti percentuali."
  ],
  "M17.24": [
    "Calcola la probabilità di un prodotto positivo nel vertice B per θ = π/4.",
    "La media vale −1/2. La probabilità cercata è (1 − 1/2)/2 = 1/4."
  ],
  "M18.01": [
    "Scrivi 3 e 4 in due registri senza segno di tre bit, nell’ordine indicato.",
    "Il primo registro contiene 011 e il secondo 100. La stringa complessiva è 011100, da leggere in due blocchi."
  ],
  "M18.02": [
    "Confronta gli stati ottenuti dai vettori (3, 4) e (9, 12).",
    "Le norme sono 5 e 15. Entrambi danno le ampiezze 3/5 e 4/5. Per distinguere le scale bisogna conservare la norma."
  ],
  "M18.03": [
    "Calcola la probabilità dell’indice zero a partire dalla media di Z pari a −0,28.",
    "Se p è la probabilità di zero, 2p − 1 = −0,28. Quindi p = 0,72/2 = 0,36."
  ],
  "M18.04": [
    "Con le ampiezze 0,6 e −0,8 trova la probabilità dell’esito positivo di X.",
    "La somma delle ampiezze è −0,2. Dopo Hadamard il quadrato della prima componente è 0,04/2 = 0,02."
  ],
  "M18.05": [
    "Per fase −π/2 determina le tre medie di Pauli.",
    "Il coseno si annulla e il seno vale −1. Le medie di X, Y, Z sono 0, −0,96 e −0,28."
  ],
  "M18.06": [
    "Con 400 copie e probabilità positiva 0,98 calcola la deviazione standard della media dei segni.",
    "La deviazione della frequenza è √(0,98 × 0,02 / 400) = 0,007. La media dei segni ha deviazione doppia, pari a 0,014."
  ],
  "M18.07": [
    "Nell’intervallo da 10 a 30 °C trova l’angolo di 25 °C e la media di Z.",
    "Il rapporto è 15/20 = 3/4. L’angolo è 3π/4 e il coseno è −√2/2."
  ],
  "M18.08": [
    "Per x = π/2 e β = π/2 calcola la media dopo la sequenza di tre porte.",
    "Il peso della seconda armonica è 1/2. Poiché cos π = −1, la media è 1/2 − 1/2 = 0."
  ],
  "M18.09": [
    "Determina il massimo valore assoluto della frequenza con tre codifiche generate da Y/2.",
    "Ogni differenza di autovalori ha modulo al più uno. La somma di tre differenze ha modulo al più tre. Alcuni coefficienti possono annullarsi."
  ],
  "M18.10": [
    "Applica due volte la lettura del valore 011 alla parola 110.",
    "La prima applicazione produce 101. La seconda ripristina 110. Lo stesso vale per ogni parola iniziale."
  ],
  "M18.11": [
    "Calcola la probabilità di successo per il vettore (3, 4) con limite B = 5.",
    "Il quadrato della norma è 25 e il denominatore è 2 × 25. Il rapporto vale 1/2."
  ],
  "M18.12": [
    "Per il vettore (3, 4, 0, 12) trova la probabilità del primo bit zero.",
    "Il blocco sinistro ha norma 5. Dividiamo 25 per la norma totale al quadrato, 169, ottenendo circa 0,14793."
  ],
  "M18.13": [
    "Con probabilità iniziale 1/4 calcola quella dopo tre iterazioni.",
    "L’angolo iniziale è π/6. Dopo tre iterazioni vale 7π/6 e il quadrato del seno è 1/4."
  ],
  "M18.14": [
    "Per p = 1/2 individua le due fasi in giri e gli esiti esatti su otto punti.",
    "L’angolo è π/4. Le fasi sono 1/4 e 3/4, che corrispondono agli indici 2 e 6."
  ],
  "M18.15": [
    "Per M = 128 conta le applicazioni elementari controllate di Q.",
    "Le potenze richieste vanno da 1 a 64 per raddoppi successivi. La somma è 127. Restano da contare la preparazione e la trasformata inversa."
  ],
  "M18.16": [
    "Ricalcola la seconda componente del termine noto con la colonna z/2.",
    "Ogni prodotto con il segno ideale vale z²/2 = 1/2. Quattro contributi danno due."
  ],
  "M18.17": [
    "Con λ = 3 determina condizionamento e perdita sui dati.",
    "Gli autovalori sono 7 e 4. Il rapporto vale 1,75. La perdita è (3/4)²/2 = 9/32."
  ],
  "M18.18": [
    "Confronta le probabilità di zero nel test interferometrico per z = 1 e z = −1.",
    "I prodotti interni hanno valore ±1/√5. Le probabilità sono circa 0,72361 e 0,27639. Il valore comune della fedeltà è 1/5."
  ],
  "M18.19": [
    "Per gli autovalori 4 e 1 e scala otto scrivi le due parole di fase su tre bit.",
    "Le fasi sono 4/8 e 1/8. Con gli scambi finali della trasformata le parole sono 100 e 001."
  ],
  "M18.20": [
    "Per la soluzione proporzionale a (1, 4) calcola la media di X dopo aver cancellato il registro di fase.",
    "Il prodotto delle ampiezze normalizzate è 4/17. Il doppio della parte reale vale 8/17. Scartando prematuramente il registro si troverebbe zero."
  ],
  "M18.21": [
    "Con C = 1/2 e probabilità di successo 17/128 ricostruisci la norma della soluzione per b = (1, 1).",
    "La norma vale √2 × √(17/128) diviso 1/2. Si ritrova √17/4, la stessa del caso C = 1."
  ],
  "M18.22": [
    "Controlla la norma della colonna ottenuta applicando W allo stato 01.",
    "I due coefficienti sono 1/4 e √15/4. La somma dei quadrati è 1/16 + 15/16 = 1."
  ],
  "M18.23": [
    "Per t = 1/2 determina lo scarto fra il cubico e il reciproco riscalato.",
    "Il cubico dà 13/16, mentre il reciproco vale 1/4. Lo scarto è 9/16. L’interpolazione esatta sui due valori assegnati non si estende all’intervallo."
  ],
  "M18.24": [
    "Trova la seconda riga della matrice di Gram nei quattro vertici e moltiplicala per le etichette.",
    "Per B la riga è (1/2, 1, 1/4, 1/2). La somma con segni alternati secondo le etichette è 1/2 − 1 − 1/4 + 1/2 = −1/4."
  ],
  "M19.01": [
    "Con θ = π/6 calcola il punteggio del circuito in B e D.",
    "I seni dei due estremi valgono ±1/2. In B i segni sono opposti e il prodotto è −1/4, in D sono entrambi negativi e il prodotto è 1/4."
  ],
  "M19.02": [
    "Con θ = π/3 calcola i pesi di 00, 01, 10 e 11 confrontando A e D.",
    "Su ogni filo il peso di zero è 1/4. Moltiplicando i due pesi si ottengono 1/16, 3/16, 3/16 e 9/16, che sommano a uno."
  ],
  "M19.03": [
    "Trova la distanza fra le caratteristiche di A e D quando θ = π/4.",
    "Il kernel è 1/4. Il quadrato della distanza fra i due vettori unitari è 2 − 2/4 = 3/2. La distanza è la radice di 3/2."
  ],
  "M19.04": [
    "Calcola la riga di C per q = 3/4.",
    "C ha A e D come vicini lungo i lati e B sulla diagonale. In ordine A, B, C, D la riga è (3/4, 9/16, 1, 3/4)."
  ],
  "M19.05": [
    "Quale parte della traccia di K spetta alla parità a θ = π/4?",
    "Prima del centraggio il peso è 1/4 su una traccia pari a quattro. La frazione è 1/16. Dopo il centraggio la traccia scende a 7/4 e la frazione sale a 1/7."
  ],
  "M19.06": [
    "A θ = π/3 trova il rapporto fra autovalore massimo e minimo.",
    "Con q = 1/4 i due autovalori estremi sono 25/16 e 9/16. Il loro rapporto è 25/9, circa 2,78."
  ],
  "M19.07": [
    "Con 240 osservazioni trasforma la penalità λ = 0,24 dalla somma alla media degli errori quadratici.",
    "Dividendo tutto il criterio per 240 si porta il coefficiente a 0,24/240 = 0,001. La soluzione resta invariata."
  ],
  "M19.08": [
    "Con θ = π/4 e λ = 3/4 determina il punteggio in A.",
    "L’autovalore di parità è 1/4. La somma con la penalità vale uno, quindi i coefficienti sono y. Moltiplicando per K il punteggio in A è 1/4."
  ],
  "M19.09": [
    "Per θ = π/4 e λ = 1/4 confronta la previsione del kernel e quella sul prodotto nel punto (1/2, −1/2).",
    "Il kernel dà −sin²(π/8), circa −0,14645. Il prodotto diviso per due dà −1/8 = −0,125. Entrambe le previsioni hanno segno negativo."
  ],
  "M19.10": [
    "Calcola il margine geometrico per una normale di norma cinque e minimo prodotto fra classe e punteggio pari a due.",
    "La distanza minima è 2/5 = 0,4. Dividendo normale e intercetta per due si ottiene la stessa distanza, ora con livello minimo uno."
  ],
  "M19.11": [
    "Nel caso a margine rigido verifica il valore del duale per quattro moltiplicatori pari a quattro.",
    "La somma dei moltiplicatori è sedici. Il termine quadratico è 16 volte yᵀKy, cioè sedici. Il duale vale 16 − 16/2 = 8, come il costo primale."
  ],
  "M19.12": [
    "Con C = 2 e punteggio y/2 calcola la somma degli scarti e la sua penalità.",
    "Ciascun prodotto di classe e punteggio è 1/2. I quattro scarti sommano a due e la penalità vale quattro. Sommando metà della norma al quadrato il costo totale sale a sei."
  ],
  "M19.13": [
    "Con 1600 esecuzioni per coppia calcola la deviazione standard della differenza fra lato e diagonale.",
    "Le due serie sono indipendenti. La varianza vale (1/4 + 3/16)/1600 e la deviazione standard è √7/160, circa 0,01654."
  ],
  "M19.14": [
    "Aggiungendo 0,2 alla diagonale dell’esempio di pagina 59, di quanto cambia il minimo autovalore?",
    "Tutti gli autovalori aumentano di 0,2. Il minimo passa da circa −0,177 a 0,023. La nuova diagonale vale 1,2."
  ],
  "M19.15": [
    "Due stringhe differiscono in dodici posizioni. Con θ = π/4 determina il numero medio di ritorni in 4096 prove.",
    "Ciascuna differenza introduce un fattore 1/2. La probabilità è 1/4096, quindi il conteggio atteso è uno. La probabilità di zero ritorni resta circa 0,368."
  ],
  "M19.16": [
    "Calcola il costo della divisione per lati se si usano come centri A e C invece dei centroidi.",
    "I due centri hanno costo zero e i punti B e D contribuiscono con quattro ciascuno. Il totale è otto. Aggiornando i centri alle medie scende a quattro."
  ],
  "M19.17": [
    "Conta le partizioni di quattro punti distinti in due gruppi non vuoti senza ordine.",
    "Si può fissare A nel primo gruppo. Ciascuno degli altri tre punti ha due scelte e va escluso il caso in cui tutti siano con A. Restano 2³ − 1 = 7 partizioni."
  ],
  "M19.18": [
    "Con q = 1/4 confronta i costi per lati e diagonali nello spazio del kernel.",
    "Per lati il costo è 2(1 − 1/4) = 3/2. Per diagonali è 2(1 − 1/16) = 15/8. La differenza fra i costi è 3/8."
  ],
  "M19.19": [
    "Triplicando la prima coordinata del quadrato determina la varianza spiegata dalla prima componente.",
    "La covarianza ha diagonale 9 e 1. La prima componente spiega 9/10, ossia il 90% della varianza totale."
  ],
  "M19.20": [
    "Sul rettangolo di pagina 82 calcola l’errore quadratico totale conservando solo la seconda componente.",
    "Si scarta il primo valore singolare, pari a quattro. Il costo è il suo quadrato, sedici, contro quattro della soluzione ottima."
  ],
  "M19.21": [
    "Per θ = π/4 ricava il prodotto scalare centrato fra A e B.",
    "Dalla voce 1/2 si tolgono due medie di 9/16 e si riaggiunge la media globale di 9/16. Il risultato è −1/16."
  ],
  "M19.22": [
    "Per il rettangolo triplicato lungo il primo asse calcola le popolazioni dello stato di covarianza.",
    "La covarianza ha traccia dieci. Dividendola per dieci si trovano le popolazioni 0,9 e 0,1. La normalizzazione conserva gli autovettori."
  ],
  "M19.23": [
    "Per una popolazione iniziale 1/2 e lo stato del rettangolo calcola la popolazione dopo uno scambio con δ = π/4.",
    "Il commutatore ha diagonale nulla. Seno e coseno al quadrato valgono entrambi 1/2. La nuova popolazione è (0,5 + 0,8)/2 = 0,65."
  ],
  "M19.24": [
    "Con centri in (±1, 0) e t = 0,02 determina se un errore assoluto di 0,03 per distanza al quadrato può invertire l’ordine.",
    "Il divario è 4 × 0,02 = 0,08. La somma degli errori massimi è 0,06. Poiché 0,08 è maggiore di 0,06, il centro di destra rimane il più vicino."
  ],
  "M20.01": [
    "Con quale segno viene classificato il punto (−1, 1) a θ = π/4?",
    "Le due quote di Bloch hanno segni opposti. Il prodotto vale −1/2 e la classe è negativa."
  ],
  "M20.02": [
    "Le probabilità dei due esiti dispari sono entrambe 1/8. Quanto vale la media di ZZ?",
    "La parità dispari pesa 1/4 e quella pari 3/4. Sottraendo i due pesi si trova 1/2."
  ],
  "M20.03": [
    "Dopo la CNOT si misura ZZ. Quale bit in ingresso determina il risultato?",
    "La parità di a e a ⊕ b è b. La media dipende soltanto dal secondo ingresso."
  ],
  "M20.04": [
    "Per f = −0,5, y = −1 e derivata di f pari a −1, quanto vale la derivata della perdita?",
    "Lo scarto è 0,5. Moltiplicandolo per −1 si trova −0,5."
  ],
  "M20.05": [
    "Perché in A i due contributi alla derivata valgono entrambi 0,5 a θ = π/4?",
    "Ogni semidifferenza vale −0,5 e la derivata del relativo angolo vale −1. I due prodotti sommano a uno."
  ],
  "M20.06": [
    "Per il punto (1, 1/2) quali frequenze compaiono nel prodotto di seni?",
    "La formula del prodotto contiene i coseni della differenza e della somma degli argomenti. Le frequenze sono 1/2 e 3/2."
  ],
  "M20.07": [
    "Quale media corrisponde a 77 parità positive su 100 misure?",
    "Le parità negative sono 23. La differenza fra i conteggi è 54 e la media è 0,54."
  ],
  "M20.08": [
    "Perché si scelgono i passi sulle 80 righe centrali del campione?",
    "Le prime 240 alimentano l’addestramento e le ultime 80 servono a stimare la prestazione del modello dopo la selezione."
  ],
  "M20.09": [
    "Perché la perdita può diminuire mentre le decisioni rimangono identiche?",
    "Fra zero e π la scala conserva il segno delle due coordinate nel seno. Cambia la distanza del punteggio dall’etichetta."
  ],
  "M20.10": [
    "Partendo da π/4, quale spostamento produce una derivata −0,5 con passo 0,2?",
    "La variazione è −0,2 per −0,5, cioè 0,1 radianti. L’angolo arriva a circa 0,88540."
  ],
  "M20.11": [
    "Al primo passo di Adam con g = −0,5, quali sono i momenti corretti?",
    "Le medie grezze sono −0,05 e 0,0025. Dividendo per 0,1 e 0,01 si trovano −0,5 e 0,25."
  ],
  "M20.12": [
    "Perché SPSA può dare zero nella direzione (1, −1) sul punto simmetrico?",
    "Le due perturbazioni scambiano le coordinate. Il prodotto di seni rimane invariato e le due perdite coincidono."
  ],
  "M20.13": [
    "Qual è la distanza fra uno stato e lo stesso stato moltiplicato per una fase globale?",
    "Il modulo del prodotto interno è uno. Il suo arcocoseno vale zero."
  ],
  "M20.14": [
    "Qual è la metrica sul punto di coordinate 1/2 e 1/2?",
    "Si sommano i quadrati delle coordinate e si divide per quattro. Risulta 1/8."
  ],
  "M20.15": [
    "Se il circuito dipende solo da a + b, quale incremento di norma minima aumenta la somma di 0,4?",
    "Gli incrementi uguali di 0,2 eliminano la componente lungo (1, −1) e realizzano la somma richiesta."
  ],
  "M20.16": [
    "Con probabilità 1/4 di scegliere uno, quanto vale la probabilità di un premio unitario?",
    "I due rami pesano 0,75 per 0,2 e 0,25 per 0,8. La somma vale 0,35."
  ],
  "M20.17": [
    "Con θ = 0 ed esplorazione uniforme nel 10% dei casi, qual è la probabilità effettiva di scegliere uno?",
    "Il circuito sceglie sempre zero. Il solo contributo è metà di 0,1, cioè 0,05."
  ],
  "M20.18": [
    "Quanto vale il rimpianto atteso in 100 prove a θ = π/3?",
    "La scelta ottima rende in media 0,8, la politica 0,35. Il divario cumulato è 100 per 0,45, ossia 45."
  ],
  "M20.19": [
    "Quale contributo dà l’azione 1 premiata con uno a θ = π/3 senza riferimento?",
    "Il prodotto osservato è √3. Moltiplicando per il peso congiunto 0,2 si trova circa 0,34641 nella media."
  ],
  "M20.20": [
    "Quale riferimento fisso minimizza la varianza del gradiente a θ = π/3?",
    "La varianza vale (b − 0,65)² + 0,16. Il minimo è 0,16 per b = 0,65."
  ],
  "M20.21": [
    "Con premi 0,2 e 1 e sconto 0,9 quali ritorni spettano alle due decisioni?",
    "Il secondo ritorno è 1. Il primo è 0,2 + 0,9 per 1, cioè 1,1."
  ],
  "M20.22": [
    "Una cella contiene 0,40, il bersaglio è 0,92 e il passo è 0,25. Qual è la nuova stima?",
    "La differenza 0,52 viene moltiplicata per un quarto. Sommando 0,13 alla stima iniziale si trova 0,53."
  ],
  "M20.23": [
    "Perché il passo sul parametro condiviso cambia anche l’uscita dell’azione scartata?",
    "Le due uscite dipendono dallo stesso coseno con segni opposti. La loro somma è uno e ogni variazione della prima si ripercuote sulla seconda."
  ],
  "M20.24": [
    "Quante preparazioni occorrono per stimare la derivata di pagina 115 con scarto tipo 0,005?",
    "La varianza è 1,4998 diviso 4S. Servono almeno 14 998 misure per ciascuna delle due configurazioni, ossia 29 996 preparazioni."
  ],
  "M21.01": [
    "La media di una misura con esiti +1 e −1 vale 0,5. Qual è la probabilità di leggere +1?",
    "Se p è la probabilità di +1, la media è p − (1 − p) = 2p − 1. Risolvendo 2p − 1 = 0,5 troviamo p = 0,75. La varianza della singola lettura è 1 − 0,5² = 0,75."
  ],
  "M21.02": [
    "Per una media pari a 0,5, quante prove indipendenti servono per portare l’errore standard strettamente sotto 0,05?",
    "La varianza della media è 0,75/S. Richiedere 0,75/S < 0,0025 equivale a S > 300. Il primo intero ammesso è 301."
  ],
  "M21.03": [
    "Con 297 e 301 esiti positivi su 400 prove per lato, quale derivata si stima?",
    "La differenza fra le due medie va divisa per due. In termini di conteggi rimane (297 − 301)/400 = −0,01. Rispetto alla derivata esatta di +0,01 il verso si è invertito."
  ],
  "M21.04": [
    "Per due rotazioni di angoli π/6 e π/4, quanto vale la derivata del prodotto delle due quote rispetto al primo angolo?",
    "La prima quota contribuisce con −sin(π/6) = −1/2, la seconda con cos(π/4) = 1/√2. Il prodotto vale −1/(2√2), circa −0,354. Misurando solo il primo filo avremmo −0,5."
  ],
  "M21.05": [
    "Con sei angoli uniformi indipendenti su un periodo, quale varianza ha la prima componente del gradiente globale?",
    "La media è nulla. Il quadrato del seno e ciascuno dei cinque coseni al quadrato hanno media 1/2. L’indipendenza dà (1/2)⁶ = 1/64."
  ],
  "M21.06": [
    "Con otto qubit, quanto vale la media del quadrato della norma del gradiente globale nell’esempio a rotazioni indipendenti?",
    "La norma al quadrato è una somma di otto quadrati, ciascuno con media 1/256. La somma vale 8/256 = 1/32. Per sommare le medie non occorre che le componenti siano indipendenti."
  ],
  "M21.07": [
    "Come si scompone la varianza della derivata stimata a otto qubit con 400 prove per traslazione?",
    "La variabilità delle inizializzazioni vale 1/256. La componente dovuta alle misure vale (1 − 1/256)/800. La somma è circa 0,005151. Ripetendo le letture a circuito fisso si osserva soltanto la variabilità condizionata a quel circuito."
  ],
  "M21.08": [
    "Nel modello a prodotto, che cosa accade se si inizializzano tutti gli angoli a zero?",
    "Ogni derivata contiene il seno dell’angolo del filo differenziato. Con tutti gli angoli nulli ogni seno è zero e anche il gradiente è nullo. Un intervallo stretto di ampiezza positiva lascia invece fluttuare le derivate."
  ],
  "M21.09": [
    "Con dodici qubit, qual è il minimo numero di prove per lato affinché la varianza di misura media non superi quella delle inizializzazioni nell’esempio a prodotto?",
    "Il rapporto è 4095/(2S). Perché sia al più uno occorre S almeno pari a 2047,5. Servono quindi 2048 preparazioni per lato, 4096 in totale."
  ],
  "M21.10": [
    "Se in ogni filo la differenza degli angoli è π/2, quanto vale la probabilità di ritorno su quattro fili indipendenti?",
    "Su ciascun filo vale cos²(π/4) = 1/2. Il ritorno dell’intero registro richiede quattro successi e ha probabilità 1/16."
  ],
  "M21.11": [
    "Quante coppie distinte vanno stimate fuori dalla diagonale per 240 ingressi?",
    "La matrice è simmetrica. Per ogni coppia basta uno dei due ordini, quindi le coppie sono 240 × 239 / 2 = 28.680. A 400 prove ciascuna servirebbero 11.472.000 preparazioni."
  ],
  "M21.12": [
    "Nella prima coppia estratta si osservano 344 ritorni su 400. Qual è lo scarto dalla fedeltà esatta di circa 0,875743?",
    "La stima è 344/400 = 0,86. Lo scarto con segno è circa −0,015743. Per le 256 coppie del campione sono state simulate in tutto 102.400 prove."
  ],
  "M21.13": [
    "Una regola ha perso su 8 casi di un test indipendente di 80 esempi. Quale quantità stima 8/80?",
    "Per la perdita di classificazione, 8/80 = 0,1 stima il rischio della regola già scelta. Se si confrontano più regole sullo stesso test per scegliere quella con meno errori, la stima del vincitore risente della selezione."
  ],
  "M21.14": [
    "Dove compare il numero di candidati quando si controllano simultaneamente dieci regole già fissate su 80 esempi di validazione?",
    "Si sommano dieci limiti di probabilità. Imponendo 20 exp(−160u²) = 0,05 si ricava u = √(log(400)/160), circa 0,1935. Le dieci regole possono sbagliare sugli stessi esempi."
  ],
  "M21.15": [
    "Nel termine di scala con quattro porte usate una volta, che cosa cambia passando da 240 a 960 esempi?",
    "Il numero di esempi è al denominatore sotto radice. Il termine scende da circa 0,152 a 0,076. Per un limite sul rischio servono anche le costanti, la confidenza e la perdita empirica."
  ],
  "M21.16": [
    "Nella prima replica quale uso si fa della riga 321?",
    "Le prime 240 righe servono per l’addestramento e le successive 80 per la validazione. La riga 321 apre il test. Il suo esito entra nella valutazione dopo che le scelte sono state fissate."
  ],
  "M21.17": [
    "Perché il prodotto delle coordinate è una caratteristica informativa sul quadrato?",
    "Il segno del prodotto cambia attraversando ciascun asse. Il modello logistico con quella caratteristica dispone quindi della geometria della regola pulita già prima di stimare il coefficiente."
  ],
  "M21.18": [
    "Come si può ottenere lo stesso punteggio leggendo un solo qubit dopo una CNOT?",
    "Sul bersaglio si legge la somma modulo due dei due bit. Il suo segno di Pauli vale +1 se i bit coincidevano e −1 altrimenti. L’attesa è quella del prodotto dei due segni prima della CNOT."
  ],
  "M21.19": [
    "Nel caso rumoroso, quanti errori hanno commesso i circuiti su 1600 esempi e come si confrontano con la regressione sul prodotto?",
    "Ogni circuito classifica correttamente 1459 esempi. Gli errori sono 1600 − 1459 = 141. La regressione sul prodotto ha lo stesso numero di errori, con valori diversi della perdita sui punteggi."
  ],
  "M21.20": [
    "Perché nell’intervallo di Student si usano 19 gradi di libertà?",
    "In ciascuna delle 20 repliche si sottraggono le accuratezze calcolate sugli stessi 80 punti. Si stima la media di queste 20 differenze e rimangono 19 gradi di libertà. L’intervallo è approssimato per differenze discrete."
  ],
  "M21.21": [
    "Nel secondo gruppo di probabilità la media prevista è 0,30504. Come si confronta con le 24 etichette positive fra 239 esempi?",
    "La frequenza osservata è 24/239, circa 0,10042. La previsione media la supera di circa 0,20462. Per il divario medio assoluto questo gruppo pesa 239/1600."
  ],
  "M21.22": [
    "Come viene standardizzata la lunghezza del sepalo del fiore 79?",
    "Si sottrae la media 6,205 cm alla misura 6 cm e si divide per lo scarto tipo di addestramento 0,65280 cm. Il risultato è circa −0,314, senza unità. Entrambi i riferimenti provengono dai 60 fiori di addestramento."
  ],
  "M21.23": [
    "Nel calcolo del kernel per il fiore 101, come può un contributo iniziale di circa +2,69 accompagnarsi a un punteggio negativo?",
    "Il primo termine appartiene a una somma di sessanta. I termini positivi sommano a circa 945,21944 e quelli negativi a −945,49372. Usando i valori prima dell’arrotondamento resta circa −0,27429."
  ],
  "M21.24": [
    "Con soglia zero, quale precisione e quale richiamo ottiene il kernel per la specie virginica?",
    "Nove virginica superano la soglia e una rimane sotto. Nessuna versicolor la supera. La precisione è 9/9 = 1 e il richiamo è 9/10 = 0,9. Una soglia ricavata da questi risultati andrebbe valutata su nuovi fiori."
  ],
  "M22.01": [
    "Su mille coppie osserviamo 450 volte 00 e 50 volte 01. Qual è la frequenza di zero sul primo filo?",
    "I due conteggi comprendono tutte le coppie che iniziano per zero. La somma è 500, quindi la frequenza è 500/1000 = 0,5."
  ],
  "M22.02": [
    "Quale evento distingue l’archivio dal generatore indipendente con lo scarto più grande?",
    "L’accordo riunisce i due scarti positivi. Ha probabilità 0,90 nell’archivio e 0,50 nel modello indipendente. La differenza di 0,40 coincide con la variazione totale."
  ],
  "M22.03": [
    "Se il secondo bit viene invertito rispetto al primo con probabilità 0,25, quanto vale la media del prodotto dei segni?",
    "I segni concordano con probabilità 0,75 e discordano con probabilità 0,25. La media è 0,75 − 0,25 = 0,50. Le probabilità delle stringhe sono 0,375, 0,125, 0,125 e 0,375."
  ],
  "M22.04": [
    "Come agisce la CNOT sulle quattro ampiezze prima del controllo?",
    "Nell’ordine 00, 01, 10, 11 i primi due termini restano fermi e gli ultimi due si scambiano. Da (c, s, c, s)/√2 si passa a (c, s, s, c)/√2."
  ],
  "M22.05": [
    "Quale angolo produce una probabilità di disaccordo di 0,10?",
    "Nell’intervallo da zero a π, il seno del semiangolo è √0,10. L’angolo è circa 0,64350 radianti. Le probabilità delle singole stringhe discordi sono entrambe 0,05."
  ],
  "M22.06": [
    "Perché il circuito inverso riporta la miscela a 00 solo nel 41% dei casi?",
    "La probabilità di partire da x è P(x) e quella di ritorno condizionata a x è ancora P(x). La media è la somma dei quadrati, cioè 2 × 0,45² + 2 × 0,05² = 0,41."
  ],
  "M22.07": [
    "Perché contare i disaccordi è sufficiente per stimare q in questa famiglia?",
    "La probabilità della sequenza contiene q elevato al numero di disaccordi e 1 − q elevato al numero di accordi. Gli altri fattori sono costanti. Il massimo interno è in q = 100/1000 = 0,10."
  ],
  "M22.08": [
    "Quanto costa usare la legge uniforme per codificare esempi estratti dall’archivio?",
    "La perdita uniforme è ln 4, circa 1,38629 nat. Sottraendo l’entropia di 1,01823 nat restano circa 0,36806 nat per coppia."
  ],
  "M22.09": [
    "Con dieci osservazioni e probabilità di inversione 0,10, quanto è probabile che la stima di massima verosimiglianza sia zero?",
    "Devono concordare tutte le coppie. Per indipendenza la probabilità è 0,9 elevato alla decima, circa 0,34868. Uno zero campionario può quindi comparire anche se le inversioni sono possibili."
  ],
  "M22.10": [
    "In quale direzione bisogna proiettare le due medie per ottenere la MMD?",
    "Se le medie sono diverse si normalizza il loro vettore differenza. Il prodotto scalare con questo versore raggiunge la norma della differenza. Se coincidono ogni direzione dà zero."
  ],
  "M22.11": [
    "Quanto vale la MMD al quadrato fra l’archivio e il modello uniforme con il kernel di uguaglianza?",
    "Le collisioni interne valgono 0,41 e 0,25. La collisione mista vale 0,25. Combinandole si trova 0,41 + 0,25 − 2 × 0,25 = 0,16."
  ],
  "M22.12": [
    "Perché la semidifferenza delle perdite non restituisce la derivata a π/3?",
    "Il quadrato introduce una seconda frequenza. Si traslano le probabilità e si moltiplica la loro semidifferenza per 2(q − 0,1). Il risultato è circa 0,12990. La traslazione diretta della perdita darebbe 0,34641."
  ],
  "M22.13": [
    "Quanto vale in media la stima diretta della MMD al quadrato all’ottimo con 400 preparazioni?",
    "Il bersaglio resta fisso. La somma delle varianze delle frequenze è (1 − 0,41)/400 = 0,001475, anche se la discrepanza esatta è nulla."
  ],
  "M22.14": [
    "Con quattro letture, quante coppie ordinate di indici diversi entrano nella stima corretta?",
    "Ci sono quattro scelte per la prima lettura e tre per la seconda, dunque dodici. Gli indici devono differire anche quando le due stringhe sono uguali."
  ],
  "M22.15": [
    "Quante prove servono per vedere almeno una volta una stringa di probabilità 0,05 con probabilità almeno 0,95?",
    "La probabilità di assenza è 0,95 elevato al numero di prove. A 58 il successo è circa 0,94895, a 59 circa 0,95151. Il minimo è 59."
  ],
  "M22.16": [
    "Quale valore di βJ dà un rapporto di nove fra i pesi di 00 e 01?",
    "Il rapporto è exp(2βJ). Prendendo il logaritmo si ricava βJ = ln(9)/2 = ln 3. Le frequenze determinano il prodotto dei parametri."
  ],
  "M22.17": [
    "Quanto vale il primo aggiornamento di u partendo da zero con passo 0,5?",
    "La derivata è tanh(u) − 0,8. A zero vale −0,8. Sottraendo metà della derivata si arriva a u = 0,4 e la correlazione prevista sale a circa 0,37995."
  ],
  "M22.18": [
    "Perché una coppia discorde lascia equiprobabili i due valori dello spin nascosto?",
    "I segni visibili sommano a zero. Entrambi gli esponenti si annullano e i pesi sono uno e uno. Normalizzando si ottiene 1/2 per ciascuno."
  ],
  "M22.19": [
    "Quanto vale la probabilità di zero per il campo con coefficienti 0,8 lungo Z e 0,6 lungo X a β = 1?",
    "La norma del campo è uno. La media di Z vale 0,8 tanh(1), circa 0,60928. La probabilità di zero è (1 + 0,60928)/2, circa 0,80464."
  ],
  "M22.20": [
    "Due modelli con la stessa diagonale possono dare medie diverse di X?",
    "Sì. Il modello trasverso ha due elementi fuori diagonale di circa 0,22848 ciascuno. Sommandoli si ottiene circa 0,45696. Nel modello diagonale entrambi sono nulli."
  ],
  "M22.21": [
    "Perché la traccia semplifica la derivata della funzione di partizione?",
    "La ciclicità permette di accostare i due esponenziali della stessa matrice. Il prodotto è indipendente dalla variabile di integrazione. Nel numeratore di una probabilità visibile può esserci un proiettore che li separa."
  ],
  "M22.22": [
    "Con sorgenti equiprobabili e distanza di variazione totale 0,40, quale successo è raggiungibile?",
    "Il successo ottimo è (1 + 0,40)/2 = 0,70. Si sceglie l’archivio quando i bit concordano e il modello indipendente quando discordano."
  ],
  "M22.23": [
    "Quale probabilità di origine autentica assegna il discriminatore ottimo alla coppia 01 nel confronto con il modello uniforme?",
    "La stringa ha probabilità 0,05 nell’archivio e 0,25 nel generatore. Con sorgenti equiprobabili la probabilità a posteriori è 0,05/(0,05 + 0,25) = 1/6."
  ],
  "M22.24": [
    "Perché sui due esiti negativi in base X conviene scegliere la miscela per q = 0,1?",
    "Il risultato −− ha probabilità 0,20 nello stato puro e 0,25 nella miscela. Con probabilità a priori uguali si sceglie la seconda. Usando i due segni si arriva a 0,775 di successo, contro 0,75 con la sola parità."
  ],
  "M23.01": [
    "Scrivi nella base di calcolo le matrici densità della coppia di Bell Φ⁺ e della miscela equiprobabile di 00 e 11. Individua gli elementi diversi e scegli una misura che ne riveli l’effetto.",
    "Nell’ordine 00, 01, 10, 11 le due matrici hanno diagonale (1/2, 0, 0, 1/2). Gli elementi (00,11) e (11,00) valgono 1/2 per Φ⁺ e zero per la miscela. Tutti gli altri sono nulli. In Z le frequenze coincidono. In X i due rivelatori concordano con probabilità 1 per Φ⁺ e 1/2 per la miscela."
  ],
  "M23.02": [
    "Qual è il successo se la sorgente è equiprobabile e si riceve una sola copia?",
    "Per lo stato puro i segni in X concordano sempre, per la miscela nella metà dei casi. Scegliendo il puro in caso di accordo si ottiene 1/2 + 1/4 = 3/4."
  ],
  "M23.03": [
    "Con sei parità positive, quanto pesa a posteriori la miscela iniziale?",
    "Il rapporto di verosimiglianza fra miscela e puro è 1/64. Con probabilità iniziali uguali la probabilità della miscela diventa 1/65."
  ],
  "M23.04": [
    "Qual è il determinante della matrice con vettore (0,4  −0,2  0,6)?",
    "Il quadrato della norma vale 0,56. Il determinante è (1 − 0,56)/4 = 0,11 e i due autovalori sono positivi."
  ],
  "M23.05": [
    "Quanti coefficienti reali liberi ha uno stato generico di tre qubit?",
    "Ci sono 4³ prodotti di Pauli. Il coefficiente dell’identità è fissato, per cui rimangono 63 parametri."
  ],
  "M23.06": [
    "Come si distingue la sovrapposizione di 00 e i volte 11 dalla miscela uniforme delle stesse stringhe?",
    "Il prodotto XY ha media uno sulla sovrapposizione normalizzata e zero sulla miscela. I tre prodotti con assi uguali non bastano."
  ],
  "M23.07": [
    "Se non compare alcun disaccordo in 100 copie, qual è il limite superiore unilaterale al 95%?",
    "Con probabilità p di disaccordo, la probabilità di zero casi è (1 − p)¹⁰⁰. Uguagliandola a 0,05 si ottiene p = 1 − 0,05^(1/100), circa 0,02951."
  ],
  "M23.08": [
    "Se la misura di Bell restituisce 10, quali segni hanno XX, YY e ZZ?",
    "Il primo bit indica XX negativo e il secondo ZZ positivo. Il prodotto dei due segni cambiato di segno dà YY positivo."
  ],
  "M23.09": [
    "Quale media di XX si osserva se ogni segno si inverte indipendentemente con probabilità 0,05 e la media ideale è 0,8?",
    "Il fattore su ogni filo è 0,9. La media del prodotto scende a 0,9² × 0,8 = 0,648."
  ],
  "M23.10": [
    "Quali autovalori ha la singola stima 3P − I per un proiettore puro su un qubit?",
    "Sull’immagine del proiettore vale 3 − 1 = 2 e sul complemento vale −1. La stima media restituisce lo stato."
  ],
  "M23.11": [
    "Quante volte ci aspettiamo di poter stimare direttamente XIZI in 900 prove con basi casuali indipendenti?",
    "Occorrono due coincidenze. La probabilità è 1/9 e il numero atteso è 100. La scelta degli altri due assi è libera."
  ],
  "M23.12": [
    "Quanto vale la fedeltà quadratica con Φ⁺ per medie 0,8, −0,8 e 1 di XX, YY e ZZ?",
    "Il proiettore di Φ⁺ è (II + XX − YY + ZZ)/4. Inserendo i dati si ottiene (1 + 0,8 + 0,8 + 1)/4 = 0,9."
  ],
  "M23.13": [
    "Perché 111 prodotti positivi e 10 negativi nelle righe XX danno due stime diverse?",
    "La stima lineare divide 9 × 101 per tutte le 900 copie e dà 1,01. Quella condizionata divide 101 per i 121 casi utili e dà circa 0,83471."
  ],
  "M23.14": [
    "Quanto costa dividere in parti uguali 900 copie fra tre basi quando la sola quantità d’interesse è XX?",
    "Si passa da 900 a 300 prodotti utili. Con media 0,8 l’errore standard cresce di un fattore √3, da 0,02 a circa 0,03464."
  ],
  "M23.15": [
    "Come cambia la dimensione del blocco se il peso massimo sale da due a quattro?",
    "A precisione fissata il limite usato è proporzionale a 3 elevato al peso. Si passa da 3.600 a 32.400 righe per blocco, un fattore nove."
  ],
  "M23.16": [
    "Quale stato si conserva per l’ingresso con ampiezze √3/2 su 00 e i/2 su 11?",
    "La CNOT porta 11 in 10 e lascia 00 invariato. Si conserva il primo qubit con le stesse ampiezze e la fase relativa intatta."
  ],
  "M23.17": [
    "Come si sceglie l’angolo del codificatore per cancellare la rotazione della sorgente?",
    "Dopo le due CNOT adiacenti rimane una rotazione di angolo a − θ. Si sceglie θ = a modulo 2π per avere fedeltà media 0,9."
  ],
  "M23.18": [
    "In quale esempio la frequenza degli zeri sovrastima la fedeltà di ricostruzione?",
    "L’ingresso uniforme su 00 e 10 diventa entangled dopo la CNOT. La probabilità dello zero è 1/2 e la fedeltà dopo scarto e decodifica è 1/4."
  ],
  "M23.19": [
    "Quali coppie di valori di M² medio e XXXX medio distinguono le tre sorgenti?",
    "Per GHZ si ottiene (1, 1), per la miscela (1, 0), per il prodotto di quattro stati più (1/4, 1). La sola magnetizzazione media è sempre zero."
  ],
  "M23.20": [
    "Con probabilità esatte di allineamento 0,94 e di parità positiva 0,92, quale limite inferiore segue per la fedeltà?",
    "I due proiettori commutano e il loro prodotto proietta sullo stato GHZ. La fedeltà è almeno 0,94 + 0,92 − 1 = 0,86. Per frequenze finite occorre correggere il limite."
  ],
  "M23.21": [
    "Come si ripartiscono quattro copie fra Z e X per minimizzare l’errore della regola a tre classi?",
    "Con una copia in Z e tre in X le due probabilità di confusione valgono 1/8 ciascuna. Con pesi uguali il rischio è 1/12."
  ],
  "M23.22": [
    "Quanto valgono le energie diagonali di 0011 e 0101 nell’anello di quattro siti?",
    "La prima stringa ha due coppie discordi, la seconda quattro. In unità di J i contributi sono zero e quattro, benché entrambe abbiano magnetizzazione nulla."
  ],
  "M23.23": [
    "Per quattro siti e campo relativo uno, come si ottiene il secondo momento?",
    "La probabilità di allineamento contribuisce con 0,66502909. Il gruppo con magnetizzazione assoluta 1/2 aggiunge 0,25 × 1/4. Si ottiene circa 0,72752909."
  ],
  "M23.24": [
    "A quattro siti i due campi di prova danno 723 e 611 allineamenti su mille. Qual è l’accuratezza bilanciata?",
    "La soglia uno riconosce 723 casi di campo basso e 389 di campo alto. L’accuratezza è 1.112/2.000 = 0,556. Questa prova da sola non localizza una transizione nel limite infinito."
  ],
  "M24.01": [
    "Un errore Z colpisce il secondo qubit della coppia Φ⁺ con probabilità p. Calcola le probabilità di 00 e 11 nella base di calcolo e il valore medio del prodotto XX.",
    "Z cambia il segno relativo delle due ampiezze e trasforma Φ⁺ in Φ⁻. Poiché i moduli sono invariati, P(00) = P(11) = 1/2 per ogni p. Il prodotto XX vale +1 per Φ⁺ e −1 per Φ⁻. La media è (1 − p) − p = 1 − 2p."
  ],
  "M24.02": [
    "Su mille coppie troviamo cento prodotti negativi in base X. Quale probabilità di errore di fase stimiamo?",
    "La media dei prodotti è (900 − 100)/1.000 = 0,8. Nel modello con i soli errori Z questo dà p = (1 − 0,8)/2 = 0,10. Anche una sonda locale nello stato più fornisce la stessa precisione."
  ],
  "M24.03": [
    "Le inversioni in base Z rivelano direttamente il peso dell’errore Z?",
    "La probabilità osservata è pX + pY. Entrambe le operazioni invertono il segno di Z, mentre I e Z lo conservano."
  ],
  "M24.04": [
    "Perché nella formula per il peso di Z compare una sottrazione?",
    "La somma delle inversioni lungo X e Y conta due volte il peso di Z e una volta quelli di X e Y. Sottraendo l’inversione lungo Z rimane il doppio del peso cercato."
  ],
  "M24.05": [
    "Qual è la varianza della stima locale con 400 preparazioni per asse e probabilità di inversione 0,15, 0,25 e 0,20?",
    "Le varianze dei tre indicatori sommano a 0,475. La semisomma con segno richiede una divisione per quattro. La varianza è 0,475/1.600 = 0,000296875."
  ],
  "M24.06": [
    "Come si assegnano le sonde ai tre assi per minimizzare la varianza dell’inversione lineare?",
    "Le numerosità sono proporzionali agli scarti tipo dei singoli indicatori. Per 1.200 usi si possono scegliere 360, 437 e 403 sonde."
  ],
  "M24.07": [
    "Come si riconosce l’errore Y nella misura di Bell?",
    "Sul secondo filo Y porta Φ⁺ in iΨ⁻. La fase globale scompare nel proiettore. Il circuito di lettura restituisce 11."
  ],
  "M24.08": [
    "Quanto vale la covarianza delle frequenze di I e Z su 1.200 usi con memoria ideale?",
    "Le due categorie si escludono a ogni uso. La covarianza vale −0,70 × 0,10/1.200, circa −0,00005833."
  ],
  "M24.09": [
    "Per stimare soltanto la contrazione lungo X, quale delle due sonde ha minore varianza a parità di usi ideali?",
    "Le due strategie danno segni con la stessa distribuzione se tutte le sonde locali misurano X. Con 1.200 usi lo scarto tipo vale circa 0,02062 per entrambe."
  ],
  "M24.10": [
    "Con rumore di fase del 3% in memoria, quanto spesso si legge Z?",
    "Si sommano i casi di Z sul sistema con memoria intatta e di I sul sistema con errore in memoria. Si ottiene 0,97 × 0,10 + 0,03 × 0,70 = 0,118."
  ],
  "M24.11": [
    "Che cosa si perde quando la memoria inverte la fase con probabilità 1/2?",
    "Le frequenze attese di I e Z diventano uguali. Resta identificabile la somma dei pesi, mentre l’inversione della differenza richiederebbe una divisione per zero."
  ],
  "M24.12": [
    "Come cambia la precisione se si stimano gli errori della memoria su un campione separato?",
    "Al primo ordine la varianza include un termine aggiuntivo di circa 0,011856 diviso per il numero di prove di calibrazione. Con 1.200 usi e 400 calibrazioni lo scarto tipo è circa 0,01125."
  ],
  "M24.13": [
    "Quale traccia parziale dello stato di Choi normalizzato deve essere I/2?",
    "Si elimina il qubit in uscita e si conserva il riferimento. La condizione fissa quattro parametri reali sui sedici di una matrice hermitiana di ordine quattro."
  ],
  "M24.14": [
    "Come si separano una rotazione di π/3 e un errore casuale Z di probabilità 1/4?",
    "Preparando lo stato più e misurando Y si ha probabilità positiva circa 0,93301 per la rotazione e 0,5 per la miscela. La sola diagonale di Bell coincide."
  ],
  "M24.15": [
    "Come si ricava la traslazione del vettore di Bloch dalle uscite dei poli Z?",
    "Si calcola la semisomma dei due vettori di uscita. Nel decadimento di ampiezza dell’esempio la componente lungo Z risulta (1 − 0,28)/2 = 0,36."
  ],
  "M24.16": [
    "Che cosa indica il peso −0,10 ricavato da 10, 10 e 40 inversioni su cento prove per asse?",
    "Le frequenze empiriche sono fuori dalla regione fisica del modello di Pauli. Si deve adattare il modello imponendo probabilità non negative e somma unitaria."
  ],
  "M24.17": [
    "Quale radice dell’equazione sul bordo è accettabile?",
    "La radice (4 − √6)/10 è circa 0,155051. L’altra supera 1/2 e renderebbe la terza probabilità di inversione maggiore di uno."
  ],
  "M24.18": [
    "Con medie 0,80 a profondità zero e 0,56 a profondità uno, quanto prevediamo a profondità due?",
    "Il rapporto è 0,70. Con attenuazione esterna stabile e asse invariato la previsione è 0,80 × 0,70² = 0,392."
  ],
  "M24.19": [
    "Come si aggiornano due ipotesi equiprobabili dopo tre segni positivi su quattro in X al tempo uno?",
    "Le verosimiglianze sono 27/64 e 3/64. La probabilità della prima frequenza passa da 1/2 a 27/30 = 0,90."
  ],
  "M24.20": [
    "Quale informazione offre una lettura in Y al tempo due rispetto a una lettura in X?",
    "I coseni coincidono mentre i seni sono opposti. Un segno positivo in Y porta la probabilità della prima ipotesi da 0,90 a circa 0,99209."
  ],
  "M24.21": [
    "Come si separano la frequenza locale e l’accoppiamento di due spin?",
    "Preparando il secondo spin con segni opposti si osservano 1,4 e 0,6 radianti per unità di tempo. La semisomma dà la frequenza 1,0 e la semidifferenza l’accoppiamento 0,4."
  ],
  "M24.22": [
    "Perché la parità sul quadrato richiede un riferimento classico oltre al modello lineare?",
    "Il prodotto delle due coordinate restituisce esattamente la classe. Il fallimento di una frontiera lineare da solo dice poco sul costo della migliore strategia classica ammessa."
  ],
  "M24.23": [
    "Quanti usi sono sufficienti con otto siti, tolleranza 0,10 e probabilità complessiva di fallimento 0,05?",
    "Con memoria ideale il limite simultaneo dà 2.956 usi. La stessa stringa osservata permette di calcolare molti segni, sebbene elencare tutti i risultati richieda 65.535 numeri."
  ],
  "M24.24": [
    "Con 2.400 unità di tempo, 300 calibrazioni e costo tre per coppia, quale strategia è più precisa?",
    "Restano 700 coppie. Con la propagazione al primo ordine lo scarto tipo corretto è circa 0,01434, contro 0,01218 per le sonde locali. Con calibrazione già disponibile il confronto si inverte."
  ]
};
