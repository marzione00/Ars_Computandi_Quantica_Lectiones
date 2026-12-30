# QK15 · Controlli delle edizioni italiana e inglese

I materiali di partenza si trovano in `Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni`. I 110 file corrispondono alla revisione `2177223`. Anche il confronto dei 108 file elencati nel manifesto SHA-256 ha dato esito positivo. La cartella originale rimane invariata.

## Contenuto e impaginazione

| Verifica | Esito |
| --- | --- |
| Raccolta A4 originale | 16 pagine, cinque esercizi guidati e dieci esperimenti |
| Soluzionario A4 originale | 20 pagine con le risposte alle 30 domande di discussione |
| Problemi in slide | 48 pagine in ciascuna lingua. Tre pagine introduttive e tre pagine per attività |
| Svolgimenti in slide | 69 pagine in ciascuna lingua. Tre introduttive, 51 di svolgimento e 15 di discussione |
| Consegne | 68 richieste numerate, 30 voci di materiale da consegnare, 30 domande |
| Calcoli e tabelle | Confrontati con il testo originale. Le 19 tabelle italiane conservano i dati e l’ordine delle righe |
| Struttura | Identificativi, figure, pagine e destinazioni interne corrispondenti fra le lingue |
| PDF | 48 segnalibri e 221 collegamenti interni per raccolta. 69 segnalibri e 305 collegamenti interni per soluzionario |
| Compilazione | Tre passaggi XeLaTeX in cartelle pulite. Nessuno sforamento, glifo mancante, rinvio irrisolto o destinazione duplicata nei log finali |
| Resa | Rendering di 234 pagine, ispezione delle anteprime e controllo del testo entro i margini della pagina |
| Sito in locale | Esercizi e Sorgenti a 390, 860 e 1366 pixel di larghezza. Verificate le 60 destinazioni delle slide per le singole attività e i rinvii ai PDF A4 originali |

I riferimenti QK01–QK10 sono nella testata. La previsione iniziale comune ai dieci esperimenti è nella guida a pagina 3 e nelle singole tracce dei notebook. La domanda di partenza, il protocollo, i comandi e il materiale da consegnare restano associati al codice originario. Ogni svolgimento rimanda alle due risposte corrispondenti in appendice.

## Precisazioni editoriali

- **G01 e L01.** La freccia in tabella indica l’ordine temporale. Nei prodotti matriciali agisce prima il fattore a destra.
- **G05.** Il periodo incognito e la parola misurata hanno ruoli diversi. In generale possono coincidere come stringhe, se il prodotto scalare binario della stringa con se stessa è nullo.
- **L05.** Il controllo dell’equivalenza usa la stessa notazione per gli operatori prima e dopo la compilazione e tiene conto del layout.
- **L06.** La formula con il fattore del bersaglio descrive lo stato congiunto.
- **L10.** I conteggi raccolti dal notebook sono risultati di simulazione. La media prevista per ogni parola ammessa è 64 su 256 ripetizioni.

## Verifica dei notebook

I due archivi hanno 15 notebook ciascuno. Sono conservate tutte le celle originali. Le celle aggiunte sono in Markdown e contengono indicazioni di lettura, istruzioni in inglese e rinvii alle slide.

| Python | Qiskit | NumPy | Matplotlib | Esito |
| --- | --- | --- | --- | --- |
| 3.12.16 | 2.5.0 | 2.5.4 | 3.10.8 | 30 notebook completati, 143 celle di codice |
| 3.12.16 | 2.6.3 | 2.5.5 | 3.10.8 | 30 notebook completati, 143 celle di codice |

Dopo la verifica degli originali, i notebook estratti dagli ZIP sono stati validati con `nbformat` ed eseguiti in sequenza con un kernel IPython nello stesso processo, azzerando lo spazio dei nomi tra notebook. Le tracce contengono 15 celle iniziali e 68 spazi di lavoro con commenti. I 15 notebook risolti contengono 60 celle di codice. Tutte le asserzioni eseguite sono passate, comprese le prove di equivalenza di L05 con il layout ai livelli 0 e 3. I test riguardano simulazioni ideali locali. L’interfaccia grafica di Jupyter e l’hardware quantistico esulano dalle prove.

## English summary

The two problem sets have 48 slides each. The two solution sets have 69 slides each, including 15 pages of discussion answers. All 68 tasks and 30 questions retain their activity codes. Both notebook archives preserve the original cells. The English additions guide the work and point to the slides. All 30 notebooks ran with Qiskit 2.5.0 and 2.6.3 on a local ideal simulator. Each run checked 143 code cells, including the commented spaces for student work. The original A4 sheets remain available in Italian.

## Edizione inglese dei notebook QK15

I due archivi con suffisso `_en.zip` contengono 15 tracce e 15 svolgimenti. La prova locale con Python 3.12.16, Qiskit 2.5.0, NumPy 2.6.0 e Matplotlib 3.10.8 ha riguardato entrambe le edizioni, in ambienti di esecuzione separati per ciascun notebook e con il backend grafico Agg.

- `nbformat` ha validato i 30 file inglesi. Le 83 celle delle tracce comprendono i 68 spazi di lavoro. Le 60 celle degli svolgimenti comprendono 15 inizializzazioni e 45 blocchi di calcolo.
- A parità di seme, i 191 risultati restituiti da `ampiezze`, `probabilita` e `campiona` negli svolgimenti inglesi corrispondono a quelli degli originali. Nel caso L05 si controllano anche gli operatori, tenendo conto del layout.
- La pubblicazione esegue `python Slide/QK15/notebook_en.py`. Il programma controlla gli identificativi, i rinvii ai PDF, la sintassi Python, la separazione fra tracce e soluzioni e la corrispondenza dei file negli archivi. La simulazione con Qiskit è una prova separata.

The English archives keep student tasks separate from worked solutions. The publication check compares all individual files with the distributed copies. Numerical comparisons were run separately on the ideal simulator with the versions listed above.
