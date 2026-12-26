# Ars Computandi Quantica

Lo standard delle presentazioni del corso è definito dal [preambolo Beamer del Modulo 01](../Sorgenti/Modulo_01.tex). Il primo modulo costituisce il riferimento per le revisioni successive. I moduli precedenti mantengono il proprio impianto finché si lavora sul loro contenuto.

## Impaginazione

- Usare XeLaTeX, Beamer e il formato 16∶9. Una pagina corrisponde a un fotogramma completo. Se un calcolo ha più passaggi, numerarli e separarli in pagine consecutive.
- Inserire il marchio Ars Computandi Quantica in testata, con il modulo e la parte corrente. In copertina lasciare in evidenza titolo, autori, ateneo e licenza. I materiali per le esercitazioni si trovano sul sito. Nelle slide escludere pannelli di rimando, QR e richiami espliciti al laboratorio.
- Comporre titoli e rubriche in Chakra Petch, testo in IBM Plex Sans, dati e numeri di pagina in IBM Plex Mono. Per la matematica usare Latin Modern Math.
- Il fondo è `#090B0D`. Il testo è `#E4EBF0`, i titoli sono `#F4F9FC`, i collegamenti sono `#35B4FF`. Usare `#F2B648` per dati e annotazioni in evidenza. Associare etichette o tratti distinti alle curve di colore diverso.
- Conservare lo spazio del piè di pagina. Includere etichette, unità e didascalia nell’ingombro misurato della figura prima di adattarla allo spazio disponibile. Se una figura risulta illeggibile, ripartire il contenuto su più pagine.

## Testo e disegni

Ogni titolo indica il fenomeno, l’operazione o il risultato da studiare. Esporre le ipotesi e le grandezze in uso. Per ogni esempio esplicitare dati, formula, sostituzione numerica con unità e interpretazione del risultato. Distinguere le misure sperimentali dalle simulazioni. Conservare attribuzioni e riferimenti puntuali. Eliminare anticipazioni generiche, slogan e domande retoriche.

Usare il file del modulo come sorgente del testo. Le definizioni grafiche riutilizzabili risiedono in [grafici.tex](../Sorgenti/comune/grafici.tex). Le macro di impaginazione sono nel preambolo del modulo.

| Comando | Uso |
| --- | --- |
| `\ApriParte` | Apertura di capitolo con figura e descrizione |
| `\Tavola` | Testo, grafico misurato e fonte |
| `\Svolgimento` | Calcolo a sinistra e figura a destra |
| `\Approfondimento` | Tabelle, esercizi e rimandi |

## Prima della consegna

1. Compilare tre volte da una cartella pulita e controllare il registro finale.
2. Verificare che indice, guida, collegamenti e segnalibri portino alle destinazioni previste.
3. Controllare formule, testi, didascalie, contrasti e numerazione nel PDF. Esaminare in particolare i passaggi in cui cambiano i dati del grafico.
4. Aggiornare le lezioni, le verifiche e le letture nel [catalogo del sito](../sito/README.md). Verificare anche la resa su telefono.
5. Conservare una sola versione corrente. La cronologia Git documenta le modifiche.

Le licenze dei caratteri sono incluse nella cartella [fonts](../Sorgenti/comune/fonts).
