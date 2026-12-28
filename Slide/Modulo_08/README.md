# Modulo 08 · Rumore e correzione degli errori

[Corso](../../README.md) · [Dispense](../README.md) · [Apri il PDF](Modulo_08.pdf) · [Sorgente Beamer](../../Sorgenti/Modulo_08.tex) · [English slides](Modulo_08_en.pdf) · [English TeX](../../Sorgenti/Modulo_08_en.tex)

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · Ars Computandi Quantica

Un qubit preparato in una sovrapposizione e una miscela possono dare gli stessi risultati in una base e distinguersi in un’altra. La dispensa parte da questo esempio, introduce i canali di rumore e confronta le prestazioni di una memoria con e senza correzione.

## Percorso di lettura

L’[indice](Modulo_08.pdf#page=2) collega cinque capitoli. Ogni apertura propone due esempi. La pagina [68](Modulo_08.pdf#page=68) raccoglie i riferimenti e permette di tornare ai calcoli e ai circuiti.

1. [Stati e canali di rumore](Modulo_08.pdf#page=3) · Matrice densità, visibilità, maggioranza e concatenazione.
2. [Dimensione e profondità](Modulo_08.pdf#page=16) · Fedeltà, correlazioni, durata e costo della simulazione.
3. [Circuiti e misure](Modulo_08.pdf#page=29) · Estrazione delle parità, conteggio delle porte e interpretazione dei campioni.
4. [Verifica dei modelli](Modulo_08.pdf#page=42) · Confronti controllati, errori di fase, normalizzazione e ambiente.
5. [Memoria e caratterizzazione](Modulo_08.pdf#page=55) · Codice a nove qubit, tempo di coerenza e verifica di una simulazione.

## Dalla serie L8 alle pagine del corso

Gli identificativi indicano la corrispondenza tematica. Ogni argomento del sito contiene una domanda con soluzione e i rimandi alle edizioni a stampa. Le note del sorgente identificano il notebook di riferimento.

| Serie | Argomento | Vai alla prima pagina | Pagine |
| --- | --- | --- | ---: |
| L8-01 | M8.01 | [Dal vettore alla matrice densità](Modulo_08.pdf#page=1) | 1–5 |
| L8-02 | M8.02 | [I canali di rumore](Modulo_08.pdf#page=6) | 6–7 |
| L8-03 | M8.03 | [Decoerenza e visibilità](Modulo_08.pdf#page=8) | 8–9 |
| L8-04 | M8.04 | [La codifica e le due parità](Modulo_08.pdf#page=10) | 10–11 |
| L8-05 | M8.05 | [Il vantaggio della correzione](Modulo_08.pdf#page=12) | 12–13 |
| L8-06 | M8.06 | [Soglia e costo della concatenazione](Modulo_08.pdf#page=14) | 14–15 |
| L8-07 | M8.07 | [Fedeltà e purezza](Modulo_08.pdf#page=16) | 16–18 |
| L8-08 | M8.08 | [La dimensione del blocco](Modulo_08.pdf#page=19) | 19–20 |
| L8-09 | M8.09 | [Il numero di livelli](Modulo_08.pdf#page=21) | 21–22 |
| L8-10 | M8.10 | [Rumore e profondità utile](Modulo_08.pdf#page=23) | 23–24 |
| L8-11 | M8.11 | [Errori correlati](Modulo_08.pdf#page=25) | 25–26 |
| L8-12 | M8.12 | [Memoria e traiettorie del simulatore](Modulo_08.pdf#page=27) | 27–28 |
| L8-13 | M8.13 | [Dalla previsione al campione](Modulo_08.pdf#page=29) | 29–31 |
| L8-14 | M8.14 | [Il circuito di sindrome](Modulo_08.pdf#page=32) | 32–33 |
| L8-15 | M8.15 | [Il costo della correzione in porte](Modulo_08.pdf#page=34) | 34–35 |
| L8-16 | M8.16 | [La stessa misura in tre notazioni](Modulo_08.pdf#page=36) | 36–37 |
| L8-17 | M8.17 | [Le risorse di una memoria logica](Modulo_08.pdf#page=38) | 38–39 |
| L8-18 | M8.18 | [Il resoconto di una simulazione](Modulo_08.pdf#page=40) | 40–41 |
| L8-19 | M8.19 | [Il ramo di controllo](Modulo_08.pdf#page=42) | 42–44 |
| L8-20 | M8.20 | [Codice di correzione e modello di rumore](Modulo_08.pdf#page=45) | 45–46 |
| L8-21 | M8.21 | [Una sindrome che rivela il dato](Modulo_08.pdf#page=47) | 47–48 |
| L8-22 | M8.22 | [La normalizzazione di un canale](Modulo_08.pdf#page=49) | 49–50 |
| L8-23 | M8.23 | [Il significato della soglia](Modulo_08.pdf#page=51) | 51–52 |
| L8-24 | M8.24 | [Decoerenza e ambiente](Modulo_08.pdf#page=53) | 53–54 |
| L8-25 | M8.25 | [Il codice di Shor a nove qubit](Modulo_08.pdf#page=55) | 55–57 |
| L8-26 | M8.26 | [Misure del tempo di coerenza](Modulo_08.pdf#page=58) | 58–59 |
| L8-27 | M8.27 | [Dieci cicli di misura](Modulo_08.pdf#page=60) | 60–61 |
| L8-28 | M8.28 | [Il collaudo del simulatore](Modulo_08.pdf#page=62) | 62–63 |
| L8-29 | M8.29 | [Calcolo, simulazione e misura](Modulo_08.pdf#page=64) | 64–65 |
| L8-30 | M8.30 | [La relazione conclusiva](Modulo_08.pdf#page=66) | 66–68 |

## Convenzioni ed esempi

- A [pagina 11](Modulo_08.pdf#page=11) numeriamo i fili da sinistra a destra con 0, 1, 2 e leggiamo le parità delle coppie 01 e 12. Nella [tabella del Modulo 07](../Modulo_07/Modulo_07.pdf#page=64) i fili erano numerati 2, 1, 0 e le coppie erano 21 e 10. In entrambi i moduli leggiamo prima la coppia di sinistra. Per la parola `100` la sindrome è quindi sempre `10`, sebbene il filo su cui intervenire si chiami ora 0 e prima si chiamasse 2.
- A [pagina 25](Modulo_08.pdf#page=25) la propagazione al vicino porta l’errore per filo dal 10% al 14%. A [pagina 26](Modulo_08.pdf#page=26) usiamo invece un’unica estrazione per tutti i fili in metà delle prove. L’errore per filo resta al 10% e quello logico passa dal 2,8% al 6,4%. Le [pagine 65–67](Modulo_08.pdf#page=65) riprendono il confronto contando le inversioni simultanee.
- [Pagine 30–31](Modulo_08.pdf#page=30) distinguono fra coppie di porte richieste e porte rumorose effettivamente eseguite. Le frequenze esemplificative e le durate ipotetiche sono indicate nel testo.
- Per L8-17 e L8-27 il bilancio è un esercizio autonomo su una memoria a tre qubit. Le [pagine 38–39](Modulo_08.pdf#page=38) confrontano il numero di ausiliari e le [pagine 60–61](Modulo_08.pdf#page=60) calcolano il costo di dieci cicli.
- Le [pagine 56–57](Modulo_08.pdf#page=56) distinguono i controlli di bit e di fase del codice a nove qubit. Gli ultimi due argomenti riguardano il confronto fra dati e previsioni e la relazione sulla memoria.

## Esempi interattivi

Aprire `index.html` dalla radice del corso e scegliere il Modulo 08.

- **Visibilità e fase** in M8.03. Fissare la fase a zero e aumentare l’errore di fase dal 25% al 75%. Osservare la posizione del massimo.
- **Confronta le maggioranze** in M8.05, M8.08 e M8.11. Fissare l’errore locale al 10% e confrontare blocchi di uno, tre e cinque fili con diverse frequenze di errore comune.

## Compilazione e verifiche

Il sorgente usa XeLaTeX e Beamer in formato 16∶9, caratteri del corso, il [marchio](../../Sorgenti/comune/marchio.pdf) e i disegni TikZ con prefisso `m08:` nell’[archivio comune](../../Sorgenti/comune/grafici.tex). I comandi si eseguono dalla radice del corso.

```sh
python3 strumenti/compila.py --modulo 8
python3 Slide/Modulo_08/verifica_matematica.py
python3 strumenti/controlla.py
```

Il [programma di verifica](verifica_matematica.py) usa la libreria standard di Python. Il [rapporto dei 337 controlli](Rapporto_matematico.json) comprende i canali, la maggioranza, la concatenazione, i 27 errori di Pauli su un solo filo del codice a nove qubit e i valori riportati in cinque tabelle. Il [registro delle 68 pagine](Controllo_slide_per_slide.csv) riepiloga i controlli del PDF.

## Letture

- M. A. Nielsen e I. L. Chuang, *Quantum Computation and Quantum Information*, §§2.4, 8.2–8.3, capitoli 9–10.
- N. D. Mermin, *Quantum Computer Science*, capitolo 5 e appendice N.
