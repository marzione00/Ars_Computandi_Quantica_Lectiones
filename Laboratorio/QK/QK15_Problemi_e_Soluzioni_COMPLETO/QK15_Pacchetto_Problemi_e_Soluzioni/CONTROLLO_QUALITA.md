# Controllo qualità del pacchetto QK15

**Struttura controllata:** `Problemi/` per gli studenti, `Soluzioni/` per il docente. Ogni attività G01–G05 e L01–L10 dispone di traccia PDF/LaTeX, notebook traccia, soluzione PDF/LaTeX e notebook commentato.

- Attività: **15** (5 guidate + 10 laboratori, nessun punteggio assegnato).
- Tracce in notebook: **15**; soluzioni in notebook: **15**.
- Fascicolo delle tracce: **16 pagine**.
- Fascicolo delle soluzioni: **20 pagine**, con appendice delle 30 domande di discussione.
- Requisiti analitici: matrice di copertura delle 68 richieste nel file `Soluzioni/VERIFICA_COPERTURA.md`.
- Revisione del commento: **537 commenti generici sostituiti** da spiegazioni riferite alle operazioni; guide sui comandi e introduzioni matematiche specifiche per ciascuna attività; commenti tecnici e spiegazione della verifica prima di ogni blocco sperimentale.

**Test eseguiti:**

1. Validazione `nbformat` e compilazione sintattica di tutte le celle Python di 30 notebook: **superate**.
2. Esecuzione delle 15 soluzioni sotto un **simulatore di controllo NumPy** (non il runtime ufficiale Qiskit): **15/15 superate, 0 errori di calcolo o `assert`**. Il controllo comprende le porte X, H, Z, P, Ry, CNOT, Toffoli, CP, i vettori di stato e il campionamento ideale. La fase di compilazione con layout fisico non è simulata fedelmente dalla verifica NumPy.
3. Integrità dei PDF e resa grafica della prima, di una pagina intermedia e dell'ultima pagina dei due fascicoli: **controllate**.
4. Integrità ZIP, nomi dei 15 abbinamenti e completezza della struttura: **controllate**.

**Limite importante:** Qiskit non è installato nell'ambiente di preparazione; le celle non sono state realmente eseguite con Qiskit. Prima dell'utilizzo in aula è necessario eseguire `Run All` nel kernel Qiskit del corso, soprattutto per la verifica di `transpile`, `Operator.from_circuit` e della mappatura del layout in L05. Non vengono spacciati conteggi attesi per output realmente simulati con Qiskit.
