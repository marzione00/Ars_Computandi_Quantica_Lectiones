# Modulo 06 · L’algoritmo di Grover

[Corso](../../README.md) · [Dispense](../README.md) · [Apri il PDF](Modulo_06.pdf) · [Sorgente Beamer](../../Sorgenti/Modulo_06.tex) · [English slides](Modulo_06_en.pdf) · [English TeX](../../Sorgenti/Modulo_06_en.tex)

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · Ars Computandi Quantica

La dispensa segue la ricerca di una stringa a partire dal predicato che riconosce le soluzioni. I calcoli sui singoli candidati precedono la descrizione geometrica nel piano degli stati e la costruzione del circuito. Per seguire il primo esempio servono la regola di Born e l’azione della porta di Hadamard, riprese nel [secondo capitolo](Modulo_06.pdf#page=21).

## Percorso di lettura

Le 253 pagine comprendono la copertina, due pagine di indice, dodici aperture di capitolo e 238 pagine di contenuto. Ogni apertura indica due pagine di approfondimento. I richiami in fondo alle slide raccolgono le formule e le convenzioni usate nel calcolo. Il numero in basso a destra apre la pagina corrispondente della [dispensa precedente](https://github.com/marzione00/Ars_Computandi_Quantica_Lectiones/blob/5fe2a417198b22b13f2069ad0f9c484c4997e3c1/Slide/Modulo_06/Lezione_Grover.pdf).

| Argomento | Vai alla prima pagina | Pagine |
| --- | --- | ---: |
| M6.01 | [Ricerca, predicato e accesso ai dati](Modulo_06.pdf#page=1) | 1–20 |
| M6.02 | [Stati, normalizzazione e probabilità](Modulo_06.pdf#page=21) | 21–41 |
| M6.03 | [Oracoli reversibili e fase](Modulo_06.pdf#page=42) | 42–60 |
| M6.04 | [Ricerca fra quattro candidati](Modulo_06.pdf#page=61) | 61–77 |
| M6.05 | [Ricerca fra otto candidati](Modulo_06.pdf#page=78) | 78–96 |
| M6.06 | [Riflessioni e sottospazi](Modulo_06.pdf#page=97) | 97–122 |
| M6.07 | [Rotazione e primo massimo](Modulo_06.pdf#page=123) | 123–145 |
| M6.08 | [Costruzione del diffusore e dell’oracolo](Modulo_06.pdf#page=146) | 146–160 |
| M6.09 | [Predicato composto e ripristino](Modulo_06.pdf#page=161) | 161–174 |
| M6.10 | [Più soluzioni e casi limite](Modulo_06.pdf#page=175) | 175–191 |
| M6.11 | [Numero di soluzioni ignoto e riavvii](Modulo_06.pdf#page=192) | 192–209 |
| M6.12 | [Amplificazione con preparazione generale](Modulo_06.pdf#page=210) | 210–229 |
| M6.13 | [Costo della ricerca e limiti](Modulo_06.pdf#page=230) | 230–244 |
| M6.14 | [Verifiche ed esercizi conclusivi](Modulo_06.pdf#page=245) | 245–253 |

Sul sito ogni argomento ha una verifica con soluzione e le letture associate. Per riprodurre il calcolo delle [pagine 78–96](Modulo_06.pdf#page=78) apri `index.html`, scegli il Modulo 06 e poi **Confronta le iterazioni**. Lascia una soluzione su otto e confronta le prime quattro barre. Con due soluzioni su otto il massimo si raggiunge già alla prima iterazione.

## Esempi e convenzioni

Il primo esempio cerca `11` fra quattro candidati e raggiunge successo certo con una sola iterazione ideale. L’esempio principale cerca `101` fra otto candidati. La probabilità di successo passa da 1/8 a 25/32, poi a 121/128 e infine scende a 169/512. I calcoli mostrano la media dopo ogni marcatura e distinguono le ampiezze con segno dalle probabilità.

Il predicato `(x2 XOR x1) AND x0` accetta `011` e `101`. Il circuito calcola le condizioni negli ausiliari a e t, applica la fase e ripercorre il calcolo a ritroso. Il testo confronta il caso in cui gli ausiliari vengono ripristinati con quello in cui conservano informazioni sull’ingresso.

Le stringhe sono scritte con il bit più significativo a sinistra. Nei circuiti quel bit corrisponde al filo superiore. L’oracolo di fase è O_f, il diffusore è D = 2|s><s| − I e l’iterazione è G = D O_f, con l’oracolo che agisce per primo. La sequenza di porte H X MCZ X H realizza −D. Il segno è globale nell’iterazione non controllata. Un controllo coerente sul blocco può renderlo relativo.

La geometria usa il piano reale generato dalle componenti valida e non valida del registro. Questo piano non è la sfera di Bloch di un singolo qubit. Gli stati normalizzati delle due componenti richiedono 0 < M < N. I casi M = 0 e M = N vengono trattati separatamente.

Il conteggio vicino al primo picco presuppone M noto. Con M ignoto, la trattazione introduce conteggi casuali, verifica e riavvii, precisando le condizioni della garanzia sul costo atteso. Un tentativo fallito non certifica l’assenza di soluzioni. La sezione sull’amplificazione generale distingue la probabilità iniziale p dalla frazione M/N.

## Esercizi e soluzioni

Le tracce alle pagine 75, 95, 121, 190, 208, 228, 247 e 249 rimandano allo svolgimento nella pagina successiva. Dalla soluzione si può tornare alla traccia. Gli ultimi due problemi riguardano il numero di iterazioni e il costo delle porte.

## Compilazione

Il [sorgente](../../Sorgenti/Modulo_06.tex) usa Beamer in formato 16∶9, il [marchio](../../Sorgenti/comune/marchio.pdf), i caratteri del corso e il file comune [grafici.tex](../../Sorgenti/comune/grafici.tex). Le chiavi dei disegni di questo modulo iniziano con `m06:`. Dalla radice del corso si eseguono i seguenti comandi.

```sh
python3 strumenti/compila.py --modulo 6
python3 strumenti/controlla.py
```

Per la compilazione diretta si usa `latexmk` nella cartella `Sorgenti`, come indicato nella [guida ai sorgenti](../../Sorgenti/README.md).

## Verifiche

- Il [registro delle pagine](Controllo_slide_per_slide.csv) indica titolo, tipo, esito dei controlli automatici e presenza dei richiami per ogni pagina.
- La [tabella delle probabilità](Probabilita_Grover.csv) riporta i valori teorici esatti e decimali. Le frequenze osservate su un dispositivo dipendono anche dal numero di misure e dagli errori sperimentali.
- Il [programma di controllo](verifica_matematica.py) usa la libreria standard di Python. Ricostruisce stati, porte e distribuzioni e confronta le ricorrenze esatte con le formule geometriche. Per ripetere i 341 controlli eseguire `python3 verifica_matematica.py` da questa cartella. Il [rapporto](Rapporto_matematico.json) ne riporta gli esiti.

## Riferimenti

- N. D. Mermin, *Quantum Computer Science: An Introduction*, Cambridge University Press, 2007, capitolo 4. Appunti pubblici dell’autore, capitolo IV · https://mermin.lassp.cornell.edu/qcomp/chap4.pdf
- L. K. Grover, *A fast quantum mechanical algorithm for database search*, STOC 1996 · https://arxiv.org/abs/quant-ph/9605043
- M. Boyer, G. Brassard, P. Høyer, A. Tapp, *Tight bounds on quantum searching*, 1998 · https://arxiv.org/abs/quant-ph/9605034
- C. Zalka, *Grover’s quantum searching algorithm is optimal*, 1999 · https://arxiv.org/abs/quant-ph/9711070
- G. Brassard, P. Høyer, M. Mosca, A. Tapp, *Quantum Amplitude Amplification and Estimation*, 2002 · https://arxiv.org/abs/quant-ph/0005055

Testi, esempi e figure sono elaborazioni didattiche originali. Il pacchetto non riproduce pagine o figure delle opere citate.
