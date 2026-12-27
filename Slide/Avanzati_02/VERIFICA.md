# Verifica del quaderno avanzato 02

## Conservazione del materiale

Il file `Originale/02_grover_ausiliari_uncompute.ipynb` nell’archivio coincide byte per byte con il quaderno italiano della raccolta del 5 novembre 2026. La sua impronta SHA-256 è `5a1b784ff72281f889466279ebe169126c1dea25de7a49b62143c42e528c865b`. Il notebook, la lettura HTML e i requisiti della raccolta sono rimasti invariati.

Entrambe le copie di lavoro conservano le 23 celle nell’ordine originale, con gli stessi identificativi e la stessa figura allegata. Ci sono 16 celle di testo e 7 di codice per lingua. L’edizione inglese traduce spiegazioni, didascalia, intestazioni, messaggi ed esercizi con i relativi svolgimenti. Il confronto della struttura del codice tiene conto delle diciture tradotte.

## Ordine dei qubit e segni intermedi

La cella 2 chiarisce il passaggio dalla formula con i dati per primi alla stringa di Qiskit `t a x₂ x₁ x₀`. Per esempio, il candidato `101` entra come `00101` e il verificatore produce `11101`. Dopo la porta Z e l’inversa del verificatore, la componente torna a `00101` con segno negativo.

Nella prova con Qiskit 2.2.3 il diffusore ha fase globale π. Dopo le due chiamate dirette a `evolve` del notebook originale, i vettori intermedi `pulito` e `sporco` riletti in memoria risultavano moltiplicati per −1. La differenza massima in valore assoluto tra i coefficienti prima e dopo la chiamata era 2/√8 per entrambi. La fase globale lascia invariate le probabilità e le matrici densità.

Nelle copie di lavoro la cella 13 spiega perché conservare i due vettori. La cella 14 applica `evolve` a copie indipendenti e confronta i vettori intermedi con i valori salvati prima della diffusione. La differenza massima misurata è zero in entrambi i casi. La numerazione include le celle di testo e parte da 1.

## Simulazione locale

L’originale e i due quaderni di lavoro sono stati validati con nbformat 5.11.1 ed eseguiti separatamente, in ordine, in un kernel IPython in processo. Tutte le celle di codice e le asserzioni sono state eseguite con successo. Le copie di lavoro sono distribuite senza output.

L’ambiente delle prove comprende Python 3.12.16, Qiskit 2.2.3, NumPy 2.5.5, pandas 2.2.3, Matplotlib 3.10.8, pylatexenc 2.10 e ipykernel 7.4.0. Le probabilità sono state calcolate dal vettore di stato senza campionamento.

| Grandezza | Con ripristino | Senza ripristino |
| --- | ---: | ---: |
| Probabilità di una soluzione prima del diffusore | 1/4 | 1/4 |
| Probabilità di ausiliari in 00 prima del diffusore | 1 | 1/2 |
| Purezza dei dati prima del diffusore | 1 | 3/8 |
| Probabilità di 011 dopo il diffusore | 1/2 | 3/16 |
| Probabilità di 101 dopo il diffusore | 1/2 | 3/16 |
| Probabilità complessiva di successo dopo il diffusore | 1 | 3/8 |
| Porte CX e CCX | 4 e 3 | 2 e 2 |
| Profondità logica | 15 | 10 |

Per gli otto ingressi sono stati verificati i valori del predicato e le etichette a cinque bit. Le ampiezze ottenute col simulatore sono state confrontate con la riflessione calcolata per ciascun prefisso ausiliario. Senza ripristino le probabilità da 000 a 111 sono (1, 1, 3, 3, 3, 3, 1, 1)/16. Per la purezza sono state confrontate la matrice ridotta ottenuta con `partial_trace` e quella ricostruita dalle ampiezze. Entrambi i circuiti contano anche 11 porte H, 6 porte X e una Z. I conteggi comprendono la preparazione, l’oracolo e il diffusore prima della compilazione per uno specifico dispositivo.

Per il primo esercizio è stata verificata l’identità della matrice 32 × 32 di V†V e il ritorno alla preparazione uniforme. Per il secondo è stato verificato il passaggio da |00101⟩ a −|00101⟩. Il segno è globale per un ingresso singolo e relativo rispetto ai candidati scartati nella sovrapposizione.

## Presentazioni e catalogo

Le due presentazioni sono state compilate con tre passaggi di XeLaTeX in cartelle pulite. I log finali sono privi di errori, testo fuori margine, caratteri mancanti, riferimenti indefiniti e destinazioni duplicate. Le due edizioni condividono 13 figure, identificativi di pagina e destinazioni. Ogni PDF ha 34 pagine, 34 segnalibri e 152 collegamenti interni. Il controllo visivo ha riguardato tutte le pagine.

Il controllo del catalogo ha riguardato gli esercizi e le dispense di laboratorio. Le sezioni Esercizi e Sorgenti sono state provate localmente in Chromium a larghezze di 390 e 1366 pixel. I collegamenti del modulo puntano ai rispettivi file.

Dalla radice del progetto, `python Slide/Avanzati_02/verifica.py` controlla i notebook, i sorgenti e i PDF presenti. Per ripetere le simulazioni occorre eseguire le celle dei notebook.

## English

Both working notebooks passed all seven code cells and both exercise checks in local simulation with Qiskit 2.2.3. After one iteration the probability of measuring either 011 or 101 is 100% with uncomputation and 37.5% without it. Evolving copies keeps the original amplitude signs available for inspection. The unchanged Italian notebook is in the `Originale` folder.

Run `python Slide/Avanzati_02/verifica.py` from the project root to check the notebook archive, slide sources and any compiled PDFs. Run the notebooks separately to repeat the simulations.
