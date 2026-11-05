# Registro della revisione didattica

## Edizione del 5 novembre 2026

La revisione interessa tutti i dodici quaderni, dei quali sono stati riscritti i richiami teorici, i collegamenti fra formule e istruzioni, le interpretazioni dei risultati e gli esercizi. La sequenza conserva gli argomenti e le convenzioni del corso, introducendo gli strumenti generali dopo un primo caso concreto quando il loro uso richiede una nuova astrazione.

| Quaderno | Argomento | Intervento |
|---|---|---|
| 00 | Stati, porte e misure | Il primo calcolo delle probabilità precede le funzioni di impaginazione. Il richiamo iniziale sviluppa linearità, regola di Born, fase relativa e ordine dei registri; le matrici ridotte vengono riprese in un approfondimento successivo. |
| 01 | Grover | La realizzazione dell’oracolo è collegata a HXH=Z, mentre la fase globale del diffusore viene esplicitata prima del confronto con la riflessione rispetto alla media. Gli esempi a quattro e otto candidati mantengono le ampiezze teoriche accanto al codice. |
| 02 | Ripristino degli ausiliari | Il confronto fra successo 1 e successo 3/8 precede l’introduzione della purezza. I settori degli ausiliari spiegano quali contributi interferiscono; la coincidenza numerica fra purezza e successo viene distinta dal significato delle due quantità. |
| 03 | Fourier | Gli stati periodici sono preparati mediante Hadamard e X, così che il vettore NumPy serva come controllo della preparazione. Il testo collega le fasi controllate alla stima esatta di 3/8 e a quella approssimata di 1/3. |
| 04 | Fattorizzazione | Il richiamo comprende aritmetica modulare, ordine e massimi comuni divisori. La lettura 100 viene sviluppata fino alla verifica del multiplo 4 del denominatore 2; una seconda modalità del programma confronta tale elaborazione con il semplice riavvio. |
| 05 | BB84 | La scelta delle basi, la misura condizionata e la selezione della sequenza sono richiamate prima degli esperimenti. Il 25% di errore viene calcolato sommando gli esiti possibili di Eve, mantenendo distinta la sequenza candidata dalla chiave finale del protocollo completo. |
| 06 | Requisiti QKD | Le formule del consumo di chiave, dell’attenuazione e della riserva precedono i modelli. L’autenticazione e il nodo fidato vengono collegati alle rispettive ipotesi; i parametri degli esempi restano identificati come scelte illustrative. |
| 07 | Codifica superdensa | Il recupero dei quattro messaggi precede le matrici densità. Il richiamo e gli esperimenti sviluppano poi traccia parziale, entropia, condizionamento e quantità di Holevo, mentre il teorema generale sulla capacità è raccolto in un approfondimento separato. |
| 08 | Codice a tre qubit | La conservazione delle ampiezze viene dedotta dalle parità comuni alle due componenti logiche. Il percorso principale usa la sindrome misurata; il recupero coerente mediante Toffoli segue come approfondimento, insieme al caso di una rotazione continua. |
| 09 | Codice a cinque qubit | Un controllo ZZ su due dati e un ausiliario introduce la sindrome prima delle funzioni generali. La costruzione mediante proiettori, il caso 1101 e il recupero vengono spiegati in sequenza, prima della verifica completa dei sedici casi. |
| 10 | Steane | La firma h5=110 introduce la localizzazione dell’errore prima degli strumenti generali. Le porte logiche vengono verificate sui due vettori di base e mediante le matrici 2×2, così che la linearità giustifichi l’estensione alle sovrapposizioni. |
| 11 | Codice correttore di Shor | Il primo esperimento prepara un solo blocco G+ e confronta gli effetti di Z sulle tre posizioni. La costruzione a nove qubit segue da questo esempio; le ventotto etichette fisiche e le ventidue sindromi sono raccordate attraverso la degenerazione. |

## Collegamento fra teoria e calcolo

Ogni richiamo iniziale definisce le quantità che verranno utilizzate, mentre i paragrafi che accompagnano le celle ne precisano il ruolo nell’esperimento. Le tabelle numeriche di riferimento sono presentate come previsioni teoriche, affinché rimangano distinguibili dai risultati prodotti durante l’esecuzione. La struttura conserva gli esempi delle dispense e le fonti già indicate, aggiungendo sviluppi algebrici e verifiche numeriche degli stessi casi.

Nei quaderni 09–11 le funzioni che estraggono la sindrome vengono introdotte dopo il meccanismo di misura e un primo esempio, per cui l’interfaccia Python può essere ricondotta a operazioni già descritte. Gli strumenti di impaginazione sono richiudibili nelle pagine HTML e conservati in ciascun quaderno, che rimane autonomo rispetto agli altri file.

## Controlli sul materiale consegnato

Sono stati verificati il formato Jupyter, la sintassi delle celle, la presenza degli allegati grafici e la corrispondenza delle previsioni aggiunte con il calcolo matriciale. Il laboratorio 06 conserva un’esecuzione completa; gli altri undici richiedono il collaudo Qiskit indicato nella guida. Il dettaglio dei controlli è riportato in `verifiche/STATO_VERIFICHE.html`.
