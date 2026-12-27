# Verifica del quaderno avanzato 03

## Conservazione del materiale

L’archivio contiene il quaderno italiano della raccolta del 5 novembre 2026 in `Originale/03_fourier_periodi_fasi.ipynb`. Il file coincide byte per byte con la sorgente del corso e ha impronta SHA-256 `5ad0328bb0ba78ba92767d9259620a2a7b0a322bee6f223e2abc72f9e377f67d`. Il quaderno, la lettura HTML e i requisiti della raccolta sono rimasti invariati.

Le due copie di lavoro conservano le 22 celle, di cui 15 di testo e 7 di codice, con gli stessi identificativi e la stessa figura allegata. L’inglese traduce spiegazioni, didascalia, intestazioni, messaggi ed esercizi con svolgimenti. La tabella di previsione conserva tutte le cifre originali.

Le celle sono numerate da 1, includendo il testo. Nella cella 13 sono stati aggiunti controlli sulle ampiezze complesse delle due preparazioni. Nella cella 17 il confronto con la somma di Fourier controlla le otto probabilità della fase 1/3, la normalizzazione e il massimo. Le istruzioni originali precedono le aggiunte.

## Simulazione e confronto indipendente

Il notebook originale e le due copie di lavoro sono stati validati con nbformat 5.11.1 ed eseguiti separatamente in un kernel IPython in processo, con uno spazio dei nomi vuoto a ogni avvio. In ciascun quaderno le sette celle di codice hanno completato l’esecuzione, comprese le asserzioni. Le copie di lavoro sono distribuite senza output.

L’ambiente delle prove comprende Python 3.12.16, Qiskit 2.2.3, NumPy 2.5.5, pandas 2.2.3, Matplotlib 3.10.8, pylatexenc 2.10 e ipykernel 7.4.0. Si tratta di simulazioni ideali su vettore di stato. Le probabilità sono state ricavate dalle ampiezze senza campionamento.

La convenzione del corso usa l’esponente positivo. Per confrontare i coefficienti del circuito con un calcolo indipendente abbiamo usato `np.fft.ifft` con normalizzazione ortonormale per la trasformata diretta e `np.fft.fft` con la stessa normalizzazione per l’inversa. Da uno a quattro qubit, lo scarto assoluto massimo fra elementi delle matrici è inferiore a 2 × 10⁻¹⁶. Per ogni dimensione è stata verificata anche l’unitarietà. La richiesta di zero qubit solleva `ValueError`.

| Prova | Risultato verificato |
| --- | --- |
| Ingressi pari | Le componenti 000 e 100 hanno ampiezza +1/√2 ciascuna |
| Ingressi dispari | Le stesse componenti hanno ampiezze +1/√2 e −1/√2 |
| Fase 3/8 | Il registro completo è 1011 e i tre controlli restituiscono 011 con probabilità uno |
| Fase 1/3 | P(011) ≈ 0,687838 e P(010) ≈ 0,174940. La somma dei due pesi è circa 0,862778 |
| Esercizio 1 | La preparazione con H sul solo filo 2 dà dopo Fourier gli esiti 000, 010, 100 e 110, ciascuno di peso 1/4 |
| Esercizio 2 | Per la fase 5/8 il registro completo è 1101 e i controlli restituiscono 101 con probabilità uno |

Per entrambe le fasi del confronto, le ampiezze sui quattro fili coincidono con il prodotto del bersaglio in stato 1 e dell’inversa di Fourier applicata ai controlli. Tutte le probabilità delle due colonne a pagina 26 sono state confrontate con la tabella della cella 20. Per la fase 1/3 è stata verificata anche l’espressione con il rapporto dei seni. I valori esposti a sei decimali sommano a 1,000001 per effetto dell’arrotondamento. La somma dei valori calcolati prima dell’arrotondamento è uno entro la precisione numerica.

La trasformata a tre qubit contiene tre H, tre CP e uno SWAP, con profondità 6. Entrambi i circuiti di stima includono sei H, sei CP, una X e uno SWAP, con profondità 10. I conteggi provengono da `count_ops()` e `depth()` prima della compilazione per uno specifico dispositivo.

## Presentazioni e catalogo

Le due presentazioni sono state compilate in cartelle pulite con tre passaggi di XeLaTeX. I log finali sono privi di errori, testo fuori margine, caratteri mancanti, riferimenti indefiniti e destinazioni duplicate. Le sole dipendenze TeX locali sono il sorgente della singola lingua e `comune/grafici.tex`.

Ogni PDF ha 36 pagine, 36 segnalibri e 161 collegamenti interni. I documenti condividono 16 figure, identificativi e destinazioni. Il controllo visivo ha riguardato le 72 pagine. Il controllo del catalogo ha riguardato gli esercizi e le dispense di laboratorio. Le sezioni Esercizi e Sorgenti sono state provate localmente in Chromium a larghezze di 390 e 1366 pixel.

## English

Both working notebooks passed all seven code cells and both exercise checks in local simulation with Qiskit 2.2.3. The Fourier circuit was compared with an independent, orthonormal NumPy transform using the course’s positive sign convention. All entries in the comparison table agree at six decimal places. For phase 1/3 the displayed probabilities sum to 1.000001 because each entry is rounded separately. The original Italian file remains unchanged in the `Originale` folder.

Run `python Slide/Avanzati_03/verifica.py` from the project root for structural checks on the notebook archive, slide sources and any compiled PDFs. Run the notebooks separately to repeat the simulations.
