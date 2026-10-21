# Soluzioni — materiale riservato al docente

Per ciascun codice `G01`–`G05` e `L01`–`L10` trovi:

- `PDF/CODICE_soluzione.pdf`: calcoli da svolgere a mano, tabelle, conclusioni.
- `LaTeX/CODICE_soluzione.tex`: sorgente modificabile della soluzione matematica.
- `Notebook_commentati/CODICE_soluzione_commentata.ipynb`: codice Qiskit/NumPy con commenti approfonditi, una guida ai comandi e spiegazioni prima di ciascun blocco sperimentale.

Inoltre:

- `PDF/Soluzionario_completo.pdf` raccoglie tutti i calcoli teorici e le **30 risposte alle domande finali**.
- `LaTeX/Soluzionario_completo.tex` è il relativo sorgente.
- `VERIFICA_COPERTURA.md` mappa le **68 richieste operative** alle sezioni di soluzione.

**Metodo d'uso dei notebook.** Aprire con VS Code/Jupyter, selezionare un kernel in cui sono presenti Qiskit, NumPy e Matplotlib, quindi eseguire le celle nell'ordine. I commenti spiegano cosa calcola ogni variabile, perché si applica ogni porta e cosa dimostra ciascuna `assert`. Nelle tabelle `N medio=shots×P` è una previsione teorica, mentre `Osservato` è un campione della simulazione ideale, non una misura su hardware reale.

**Limite della verifica:** la sintassi e la matematica sono controllate, ma le celle Qiskit non sono state eseguite nel runtime ufficiale, non installato nell'ambiente di produzione. Prima dell'uso in aula, eseguire `Run All` nella versione di Qiskit prevista dal corso. Per L05, la compilazione è dipendente dalla versione di Qiskit e dal layout.
