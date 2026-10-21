# Serie QK01–QK10 — Notebook per gli studenti

Sono dieci notebook autonomi con:

1. **Guida iniziale alla sintassi Qiskit** relativa agli argomenti di ogni lezione.
2. **Commenti estesi nel codice comune**: import, Statevector, probabilità marginali, copie di circuito, ClassicalRegister, misure con Sampler, diagrammi e istogrammi.
3. **Risultati formattati in modo didattico**: tabelle con ampiezza complessa, calcolo del modulo quadro, probabilità, frequenza campionaria, conteggi teorici attesi e controlli numerici.
4. **Calcoli e circuiti originari preservati**: i test `assert` non sono eliminati.

## Esecuzione

Aprire ciascun file `.ipynb` in JupyterLab, Jupyter Notebook oppure VS Code. Se necessario installare le dipendenze con:

    python -m pip install -r requirements.txt

Poi eseguire tutte le celle nell'ordine. Qiskit non era installato nella sessione di preparazione, quindi **non sono stati creati falsi output delle celle modificate**. I notebook sono validi strutturalmente e la sintassi Python è stata controllata. I risultati numerici dei blocchi solo NumPy possono essere verificati senza Qiskit.

### Come leggere i risultati

Le tabelle mostrano **P teorica**, **N misure**, **N/shot** e **N atteso=N×P**. La frequenza N/shot può differire da P teorica: questo non indica un errore se il campione è finito. I dizionari compatti di Qiskit possono omettere esiti di probabilità quasi nulla; nelle tabelle per registri piccoli questi esiti vengono recuperati con P=0.

### Ordine dei bit

In un registro con n qubit una parola viene rappresentata come `|q_(n-1)...q_0>`, salvo diversa definizione esplicita della misura. Per la funzione `campiona(qc, [2,3], ...)` il primo bit classico registra q2 e il secondo q3: la stringa stampata si legge da sinistra come q3q2.


## Aggiornamenti di questa revisione

- Titoli delle tabelle riferiti alla sezione e al tipo di calcolo, invece di "Esperimento" ripetuto.
- Probabilità scalari `P(0)` e `P(1)` visualizzate correttamente senza trattarle come vettori.
- Liste di stringhe (porte, candidati, risultati di misure) stampate come elenchi, senza etichette ket inappropriate.
- LaTeX della guida introduttiva normalizzato e sintassi delle funzioni comuni spiegata.
- Controlli `assert` accompagnati da un messaggio finale di verifica.

Nessun output Qiskit è stato inventato. Le celle devono essere eseguite nell'ambiente con Qiskit per ottenere risultati aggiornati.
