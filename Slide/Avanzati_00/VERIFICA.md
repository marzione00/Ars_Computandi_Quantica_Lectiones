# Verifica del quaderno avanzato 00

## Materiale e corrispondenza

La copia italiana nell’archivio coincide byte per byte con `00_stati_porte_misure.ipynb` del 5 novembre 2026. La sua impronta SHA-256 è `1047e706f7b274762dfec5e5927a02f98406392967e3e71bb4b138146f7a854f`. Il file HTML originale, il quaderno italiano e i requisiti della raccolta restano invariati nella repository.

Ciascun notebook comprende 18 celle di testo e 10 di codice. L’edizione inglese conserva ordine, identificativi, figura allegata, istruzioni Python e valori numerici. Messaggi, intestazioni e stringhe descrittive sono tradotti. Lo script `verifica.py` confronta la struttura sintattica delle celle dopo aver riportato le sole diciture tradotte alla forma originale. Il confronto non esegue il codice.

## Esecuzione locale

Entrambi i quaderni sono stati validati con nbformat 5.11.1 ed eseguiti in ordine con kernel IPython in processo, ripartendo da uno spazio dei nomi vuoto. Le 20 celle di codice hanno completato l’esecuzione, inclusi i controlli `assert`. Le copie distribuite non contengono output salvati.

La simulazione su CPU ha usato Python 3.12.16, Qiskit 2.2.3, NumPy 2.5.5, pandas 2.2.3, Matplotlib 3.10.8, pylatexenc 2.10, Jinja2 3.1.6 e ipykernel 7.4.0. Il seme è `20261105`. I conteggi dipendono dall’ambiente e dal seme. Le probabilità sono previsioni del circuito ideale.

| Prova | Risultato verificato in entrambe le lingue |
| --- | --- |
| Preparazione | Ampiezze 0,6 e 0,8i. Probabilità 0,36 e 0,64 |
| 1000 prove | 373 zeri e 627 uni. Somma delle frequenze pari a uno |
| Due Hadamard | Stato finale 0 con probabilità uno |
| Fase relativa | In base computazionale entrambi gli stati danno ½ e ½. Dopo H si distingue il segno con certezza |
| Registro di tre qubit | `001`, `010` e `100` con valori 1, 2 e 4 |
| Coppia di Bell | Su 1024 prove, 520 volte `00` e 504 volte `11` |
| Registro classico | Gli stessi conteggi in `meas`, nessun esito discordante |
| Traccia parziale | Matrice ridotta di Bob uguale a I/2 |
| Esercizi | Verifiche aggiuntive dei due vettori finali. HZH produce 1 da 0. X sul qubit 0 della coppia produce `01` e `10` con uguale probabilità |

## Presentazioni e catalogo

Le due presentazioni sono state compilate tre volte con XeLaTeX da cartelle pulite. I log finali sono privi di errori, segnalazioni di testo fuori margine, caratteri mancanti, riferimenti indefiniti e destinazioni duplicate. Le sole dipendenze TeX locali sono il sorgente di ciascuna lingua e `comune/grafici.tex`.

Ogni PDF ha 30 pagine, 30 segnalibri e 136 collegamenti interni. I due documenti hanno gli stessi identificativi, dieci figure condivise e le stesse destinazioni interne. Il controllo ha incluso la resa delle 60 pagine, l’indice e i ritorni dagli esercizi. Le sezioni Esercizi e Sorgenti del sito sono state provate localmente in Chromium a larghezze di 390 e 1366 pixel. Il controllo del catalogo ha riguardato gli esercizi e le dispense di laboratorio.

## English

Both notebooks ran locally with Qiskit 2.2.3. All 20 code cells completed and both versions produced the same samples. These are simulation results. Each PDF has 30 pages, 30 bookmarks, and 136 internal links. The checks cover the exercise and guide catalog, the new presentations, and the two notebooks. Run `python Slide/Avanzati_00/verifica.py` from the project root to repeat the structural checks. Run the notebooks separately to repeat the simulations.

