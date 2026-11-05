# Laboratori di calcolo quantistico
## Edizione riveduta per lo studio autonomo · 5 novembre 2026

La raccolta comprende dodici laboratori che collegano le definizioni teoriche alla costruzione dei circuiti e alla lettura delle misure. Ogni quaderno si apre con un richiamo dei concetti utilizzati, affinché le formule che precedono il codice permettano di prevedere il risultato dell’esperimento. Le tabelle teoriche rimangono visibili anche quando il programma viene letto senza eseguirlo.

### Lettura e percorsi

Aprendo `INDICE.html` si accede ai singoli laboratori; `LETTURA_COMPLETA.html` riunisce l’intera raccolta in una pagina, nella quale le formule e le figure sono incorporate e possono essere consultate senza collegamento alla rete. I file modificabili, che hanno estensione `.ipynb`, si trovano nella cartella `notebook`.

Il laboratorio 00 introduce le convenzioni comuni. Per studiare gli algoritmi si prosegue con 01–04, mentre il percorso sulla comunicazione comprende 05–07. La correzione degli errori si sviluppa da 08 a 11, passando dal codice di ripetizione alle misure degli stabilizzatori. Poiché ciascun quaderno contiene le proprie definizioni Python, l’esecuzione di un laboratorio richiede soltanto le celle di quel file.

| Quaderno | Argomento | Qubit presenti contemporaneamente |
|---|---|---:|
| 00 | Stati, porte e misure | 1–3 |
| 01 | Grover su due e tre qubit | 2–3 |
| 02 | Grover e ripristino degli ausiliari | 5 |
| 03 | Fourier, periodicità e stima della fase | 3–4 |
| 04 | Fattorizzazione di 15 con Shor | 7 |
| 05 | BB84, campionamento e intercettazione | 1–2 |
| 06 | Requisiti operativi della QKD | Calcolo classico |
| 07 | Codifica superdensa ed entropia | 2 |
| 08 | Correzione a tre qubit | 5 |
| 09 | Codice a cinque qubit | 6 |
| 10 | Codice di Steane | 8 |
| 11 | Codice correttore di Shor | 10 |

### Convenzioni di lettura

Le stringhe dei risultati hanno l’ordine `q[n-1] ... q[0]`, nel quale il qubit 0 corrisponde alla cifra meno significativa. Nei disegni, l’opzione `reverse_bits=True` dispone i fili secondo lo stesso ordine, lasciando invariata l’azione delle porte. Quando un controllo misura un autovalore, il segno +1 è registrato come bit 0 e il segno −1 come bit 1.

Nella correzione degli errori viene conservata la convenzione delle dispense, `Y = ZX`, per cui nel circuito si applica prima X e poi Z. La porta `y` di Qiskit rappresenta invece la matrice di Pauli usuale; il codice impiega esplicitamente X e Z quando occorre seguire la convenzione adottata.

Le celle che raccolgono la formattazione delle tabelle e dei disegni sono contrassegnate come strumenti e risultano richiudibili nelle versioni HTML. Le definizioni che realizzano il procedimento quantistico rimangono invece nel punto in cui vengono introdotti i relativi concetti. Gli esercizi hanno una soluzione espandibile, che consente di confrontare il proprio ragionamento con i passaggi del calcolo.

### Ambiente ed esecuzione

L’ambiente proposto usa Python 3.11 o 3.12 e le interfacce di Qiskit 2.2.3. Il file `requirements.txt` fissa tale versione di Qiskit e gli intervalli delle altre dipendenze. L’esecuzione avviene sul calcolatore locale mediante la simulazione dello stato; il materiale è organizzato per funzionare senza credenziali o servizi remoti.

Da un terminale aperto nella cartella estratta si crea un ambiente separato:

```bash
python -m venv .venv
```

Su macOS o Linux lo si attiva con:

```bash
source .venv/bin/activate
```

Su Windows, usando PowerShell, il comando corrispondente è:

```powershell
.venv\Scripts\Activate.ps1
```

Dopo l’attivazione si installano le dipendenze e si registra l’interprete fra quelli disponibili in Jupyter:

```bash
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
python -m ipykernel install --user --name laboratori-qiskit --display-name "Laboratori Qiskit"
python -m jupyterlab
```

In Jupyter si seleziona l’interprete **Laboratori Qiskit**, quindi si eseguono le celle dall’inizio. Quando si modifica una definizione, riavviare l’interprete ed eseguire tutto il quaderno permette di evitare che le celle successive utilizzino valori rimasti da una prova precedente.

Lo script fornito esegue ogni quaderno in un nuovo processo Jupyter e conserva le copie con i risultati nella cartella `eseguiti`:

```bash
python esegui_tutti.py --kernel laboratori-qiskit
```

Per limitare la prova a un solo quaderno si usa il suo prefisso, per esempio:

```bash
python esegui_tutti.py --kernel laboratori-qiskit --solo 04
```

La cartella `eseguiti` contiene anche il registro JSON della prova, nel quale sono riportati gli eventuali errori insieme al nome del file interessato. I sorgenti nella cartella `notebook` rimangono disponibili come edizione di partenza.

### Stato delle verifiche

Il laboratorio **06** è stato eseguito integralmente in un nuovo interprete e conserva i risultati delle sue sei celle Python. Per gli **undici laboratori Qiskit** è stata verificata la sintassi del codice, mentre l’esecuzione resta da effettuare: il pacchetto era assente e il tentativo di installarlo è fallito durante l’accesso alla rete.

Sono state validate tutte le **118 celle di codice** e la struttura Jupyter dei dodici file. Le previsioni matematiche sono state confrontate con **394 controlli indipendenti in NumPy**, dei quali 36 riguardano i passaggi aggiunti nella revisione. Questo controllo verifica le trasformazioni e i valori di riferimento; il collaudo delle chiamate Qiskit richiede l’esecuzione dei quaderni nell’ambiente indicato.

I risultati dettagliati sono raccolti in `verifiche/STATO_VERIFICHE.html`. I due programmi di verifica matematica possono essere rieseguiti con:

```bash
python verifiche/verifica_numpy.py
python verifiche/verifica_revisione.py
```

### Fonti e ambito

La progressione teorica riprende la presentazione del corso e i capitoli pertinenti di *Quantum Computer Science: An Introduction*, mentre l’approfondimento entropico mantiene i riferimenti a Cerf–Adami e Bowen già introdotti nelle slide. Il laboratorio 06 sviluppa modelli numerici illustrativi dei requisiti discussi nell’allegato NATO AC/322-D(2026)0037; i parametri scelti servono al calcolo e sono distinti dalle valutazioni riportate nella fonte. Ogni quaderno reca in chiusura i propri riferimenti.
