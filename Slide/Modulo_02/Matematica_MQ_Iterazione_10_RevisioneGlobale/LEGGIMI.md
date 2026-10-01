# Matematica per la Meccanica Quantistica - Iterazione 10

Questa cartella contiene la revisione matematica globale della dispensa completa.

## Stato del progetto

- 8 capitoli completi
- 92 esercizi completamente svolti
- 389 pagine nel volume completo revisionato
- diagrammi TikZ in tutti gli esercizi
- QA strutturale e simbolico globale completato

## File principali

- `MQ_corso.tex`: volume completo revisionato
- `convenzioni.tex`: convenzioni di notazione, prerequisiti e perimetro
- `capitoli/`: otto capitoli
- `esercizi/`: indici e 92 esercizi
- `tikz/stili-geometrici.tex`: stile grafico comune
- `qa_globale.py`: controlli simbolici trasversali
- `QA_ITERAZIONE10.md`: rapporto di revisione
- `pdf/MQ_corso.pdf`: PDF finale compilato

## Compilazione

```bash
python compila.py --full --passes 3
```

La revisione ha corretto in particolare la distinzione fra diagonalizzazione generale e unitaria, l'uso anticipato della notazione ket, la formulazione ket/raggio fisico e il perimetro effettivo del percorso rispetto a un corso completo di Meccanica Quantistica.
