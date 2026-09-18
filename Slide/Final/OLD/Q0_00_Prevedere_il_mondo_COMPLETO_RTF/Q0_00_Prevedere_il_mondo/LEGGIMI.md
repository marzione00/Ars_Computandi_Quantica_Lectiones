# Q0.00 — Simulare il mondo: fisica e calcolo

Presentazione per studenti di informatica, dedicata alla costruzione dei modelli di simulazione: 192 slide logiche, 247 pagine PDF comprese le animazioni progressive.

## Contenuto

- `Q0_00_Prevedere_il_mondo.pdf`: presentazione compilata.
- `sorgenti/`: progetto LaTeX completo, con template e diagrammi TikZ.
- `documentazione/IMPOSTAZIONE_INFORMATICA.md`: percorso della versione attuale, precisazioni e riferimenti.
- `documentazione/`: documentazione delle revisioni precedenti, conservata come storico.
- `versione_ricevuta/`: archivio di partenza già presente nel pacchetto ricevuto.

## Compilazione

Dalla directory `sorgenti`:

```sh
latexmk -pdf Q0_00_visuale_100_iter3.tex
```

Il progetto usa pdfLaTeX, Beamer e TikZ. `latexmk` gestisce i passaggi necessari per i riferimenti e gli emblemi di sezione, che usano `remember picture, overlay`.

Il template carica Babel italiano quando disponibile. Il PDF incluso è stato compilato nell'ambiente di lavoro con le impostazioni del progetto ricevuto. Su un'installazione dotata dei pattern italiani, la sillabazione può produrre a capo differenti.

## Sorgenti

| File | Contenuto |
|---|---|
| `Q0_00_visuale_100_iter3.tex` | Corpo della presentazione |
| `preambolo_Q0.tex` | Modelli di slide, emblemi e riquadri |
| `q000_visual100_iter3_tikz.tex` | Libreria grafica attiva |
| `q000_visual100_tikz.tex` | Libreria grafica di base |
| `common/preambolo_slide.tex` | Template grafico del corso, identico all'originale |

## Sequenza

| Sezione | Slide |
|---|---|
| Apertura | 1–4 |
| I. La simulazione classica | 5–21 |
| II. La simulazione statistica | 22–45 |
| III. Onde e interferenza | 46–62 |
| IV. L'interferenza di particelle singole | 63–88 |
| V. Il qubit | 89–106 |
| VI. Il calcolo quantistico | 107–123 |
| VII. Entanglement e correlazioni | 124–140 |
| VIII. Decoerenza e ambiente | 141–155 |
| Ripresa. Reversibilità e irreversibilità | 156–185 |
| Sintesi | 186–192 |

La numerazione a piè di pagina segue le slide logiche. Gli overlay producono più pagine PDF per alcune slide, senza alterarne l'ordine.
