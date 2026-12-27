# Verifica del quaderno avanzato 01

## Conservazione del materiale

L’archivio dei notebook include il file italiano del 5 novembre 2026 in `Originale/01_grover_due_e_tre_qubit.ipynb`. La copia coincide byte per byte con la sorgente del corso e ha impronta SHA-256 `ad84d9d2645c046195ff6991e8e04dc16a622bfb242283946518387cadceb13c`. Il quaderno, la pagina HTML e i requisiti della raccolta restano invariati in `Laboratorio/Argomenti_avanzati`.

Le due copie di lavoro mantengono le 23 celle con gli stessi identificativi, nello stesso ordine, e l’immagine allegata. Ci sono 15 celle di testo e 8 di codice per lingua. L’inglese mantiene gli identificatori Python e traduce spiegazioni, messaggi, intestazioni e svolgimenti.

## Segni delle ampiezze

Nella versione originale, con Qiskit 2.2.3 e con l’ordine di base 00, 01, 10, 11, la chiamata `s1.evolve(D2)` ha lasciato nel vettore intermedio `s1` i segni opposti a quelli previsti. Il test sulla probabilità finale era comunque soddisfatto.

| Vettore esaminato | 00 | 01 | 10 | 11 |
| --- | ---: | ---: | ---: | ---: |
| Dopo l’oracolo, prima di applicare il diffusore | ½ | ½ | ½ | −½ |
| Vettore intermedio riletto dopo la chiamata originale | −½ | −½ | −½ | ½ |
| Vettore intermedio riletto dopo la chiamata sulla copia | ½ | ½ | ½ | −½ |
| Stato finale in entrambi i casi, entro la tolleranza numerica | 0 | 0 | 0 | 1 |

La cella 12 dei quaderni di lavoro usa `s1.copy().evolve(D2)` e verifica con `np.allclose` le ampiezze intermedie. La cella 11 ne spiega il motivo. La cella 13 segnala che l’immagine allegata anticipa l’esempio su otto candidati. Le celle sono numerate da 1, includendo il testo.

## Simulazioni

Le copie di lavoro sono state validate con nbformat 5.11.1 ed eseguite in ordine con kernel IPython in processo, ripartendo da uno spazio dei nomi vuoto. Le 16 celle di codice hanno completato l’esecuzione, inclusi gli assert. Nessun output è salvato nelle copie distribuite.

L’ambiente delle prove comprende Python 3.12.16, Qiskit 2.2.3, NumPy 2.5.5, pandas 2.2.3, Matplotlib 3.10.8, pylatexenc 2.10, Jinja2 3.1.6 e ipykernel 7.4.0. I risultati provengono dal simulatore locale. Il campione dipende dal seme e dall’ambiente.

| Controllo | Risultato in entrambe le lingue |
| --- | --- |
| Oracolo per 11 | Diagonale 1, 1, 1, −1 |
| Diffusore su due e tre qubit | Coincidenza con il doppio del proiettore uniforme meno l’identità |
| Una soluzione fra quattro | 11 ha probabilità uno dopo un’iterazione |
| Bersaglio 101 | Da zero a sei iterazioni le probabilità sono 1/8, 25/32, 121/128, 169/512, 25/2048, 4489/8192, 32761/32768 |
| Campione con seme 20261105 | Nell’ordine da 000 a 111 i conteggi sono 19, 10, 19, 17, 14, 1937, 14 e 18. Il totale è 2048 |
| XOR–AND | Solo 011 e 101 hanno probabilità non nulla, pari a ½ ciascuna |
| Esercizio 1 | La marcatura di 01 concentra il risultato all’indice 1 dopo una sola iterazione |
| Esercizio 2 | Una seconda iterazione per XOR–AND rende equiprobabili le otto stringhe. Il successo complessivo vale ¼ |

Per il bersaglio 101 sono stati confrontati il vettore simulato, la formula trigonometrica e il calcolo ricorsivo con frazioni esatte in unità di 1/√8. Le profondità logiche dei circuiti della pagina 27 sono state rilevate con `depth()` e le porte con `count_ops()`, prima della compilazione per uno specifico dispositivo.

## Presentazioni e catalogo

Le due presentazioni sono state compilate tre volte con XeLaTeX da cartelle pulite. I log finali sono privi di errori, segnalazioni di testo fuori margine, caratteri mancanti, riferimenti indefiniti e destinazioni duplicate. Le sole dipendenze TeX locali sono il sorgente della singola lingua e `comune/grafici.tex`.

Ogni PDF ha 34 pagine, 34 segnalibri e 152 collegamenti interni. I documenti condividono 13 figure, identificativi e destinazioni. Il controllo visivo ha riguardato le 68 pagine. Le sezioni Esercizi e Sorgenti del sito sono state provate localmente in Chromium a larghezze di 390 e 1366 pixel. Il controllo del catalogo ha riguardato gli esercizi e le dispense di laboratorio.

## English

Both working notebooks ran locally with Qiskit 2.2.3. All 16 code cells completed. Both editions preserve the signs of the intermediate amplitudes by evolving a copy of the state vector. The unchanged Italian notebook is in the Originale folder. Run `python Slide/Avanzati_01/verifica.py` from the project root for the structural checks and run the notebooks separately to repeat the simulations.

