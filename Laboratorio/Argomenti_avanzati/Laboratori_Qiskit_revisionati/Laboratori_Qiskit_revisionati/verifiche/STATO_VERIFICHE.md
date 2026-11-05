# Verifiche dell’edizione riveduta

## Esecuzione e calcolo di riferimento

Il controllo distingue tre livelli, poiché la corretta sintassi del programma, l’esattezza dei calcoli teorici e l’esecuzione delle chiamate Qiskit richiedono prove differenti.

| Controllo | Risultato | Ambito |
|---|---|---|
| Formato Jupyter | 12 file validi | Struttura delle celle, metadati e allegati |
| Sintassi Python | 118 celle valide | Analisi e compilazione delle istruzioni |
| Calcolo matriciale di riferimento | 358 controlli superati | Protocolli, codici, probabilità ed entropie degli esempi originari |
| Calcolo dei passaggi aggiunti | 36 controlli superati | Preparazioni periodiche, elaborazione di Shor, BB84, parità, porte di Steane e blocco di Shor |
| Esecuzione del laboratorio 06 | 6 celle eseguite in un nuovo interprete | Modelli classici; risultati conservati nel file |
| Esecuzione Qiskit | Da effettuare per 11 quaderni | Il pacchetto è assente e l’installazione ha incontrato un errore di risoluzione della rete |

Le 394 verifiche matematiche sono implementazioni indipendenti in NumPy. Esse confermano le previsioni dei casi controllati, mentre il comportamento delle interfacce Qiskit resta da collaudare mediante i quaderni. I file 00–05 e 07–11 conservano pertanto celle prive di risultati di esecuzione; le tabelle stampate nel testo sono contrassegnate come previsioni o valori teorici.

## Riproduzione delle prove

I programmi `verifica_numpy.py` e `verifica_revisione.py`, presenti in questa cartella, salvano i rispettivi risultati JSON accanto al sorgente. Lo script `esegui_tutti.py`, nella cartella principale, esegue invece i quaderni con un nuovo interprete Jupyter per ciascun file e registra lo stato di ogni prova.

Il controllo strutturale finale è conservato in `controllo_strutturale.json`; gli esiti matematici sono in `risultati_riferimento.json` e `risultati_revisione.json`.

## Ambiente del laboratorio classico

La prova del quaderno 06 è stata svolta con Python 3.13.5, usando le versioni riportate nella tabella.

| Pacchetto | Versione |
|---|---|
| numpy | 2.3.5 |
| pandas | 2.2.3 |
| matplotlib | 3.10.8 |
| nbformat | 5.10.4 |
| nbclient | 0.10.4 |
| ipykernel | 7.2.0 |

Per i quaderni quantistici viene proposto Qiskit 2.2.3, la cui installazione rimane da verificare nell’ambiente di esecuzione dello studente.
