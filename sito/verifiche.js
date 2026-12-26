// Le chiavi coincidono con gli identificativi delle lezioni in catalogo.js.
window.VERIFICHE = {
  "M1.01": [
    "Due modelli assegnano la stessa posizione a una pallina agli istanti 0 s e 1 s. Quale misura può distinguerli?",
    "Calcola la posizione prevista da ciascun modello a un istante intermedio. Se le previsioni differiscono più dell’incertezza della misura, rileva la posizione a quell’istante."
  ],
  "M1.02": [
    "Una pallina parte da ferma da 1 m con accelerazione di 1 m/s². Con un passo di Eulero esplicito di 0,5 s, quale posizione ottieni?",
    "Il primo passo usa la velocità iniziale, quindi x₁ = 1 m. La soluzione esatta vale 1 + ½ · 1 · 0,5² = 1,125 m. Lo scarto è 0,125 m."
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
  ]
};
