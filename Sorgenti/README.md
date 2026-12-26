# Sorgenti TeX del corso

[Corso](../README.md) · [Dispense in PDF](../Slide/README.md) · [Standard grafico](../Slide/STANDARD_ARS_COMPUTANDI_QUANTICA.md) · [Indicazioni editoriali](../Slide/AGENTS.md)

Ogni modulo è un documento LaTeX Beamer autonomo, contenuto in un solo file. La sottocartella `comune` raccoglie ciò che gli otto file condividono.

```text
Sorgenti/
├── Modulo_01.tex … Modulo_08.tex   un file per modulo
├── comune/
│   ├── grafici.tex                 disegni TikZ di tutti i moduli
│   ├── fonts/                      IBM Plex e Chakra Petch, con licenze
│   └── marchio.pdf                 marchio Ars Computandi Quantica
├── latexmkrc                       impostazioni di compilazione
└── README.md
```

| Modulo | Sorgente | Dispensa pubblicata | Pagine | Chiavi dei disegni |
| --- | --- | --- | ---: | --- |
| 01 | [Modulo_01.tex](Modulo_01.tex) | [Fenomeni e simulazione](../Slide/Modulo_01/Modulo_01.pdf) | 519 | `m01:` |
| 02 | [Modulo_02.tex](Modulo_02.tex) | [Fondamenti matematici](../Slide/Modulo_02/Modulo_02.pdf) | 514 | `m02:` |
| 03 | [Modulo_03.tex](Modulo_03.tex) | [Circuiti quantistici](../Slide/Modulo_03/Modulo_03.pdf) | 177 | `m03:` |
| 04 | [Modulo_04.tex](Modulo_04.tex) | [Bernstein–Vazirani e Simon](../Slide/Modulo_04/Modulo_04.pdf) | 179 | `m04:bvs:` |
| 05 | [Modulo_05.tex](Modulo_05.tex) | [Shor e richiami matematici](../Slide/Modulo_05/Modulo_05.pdf) | 208 | `m05:` |
| 06 | [Modulo_06.tex](Modulo_06.tex) | [Ricerca di Grover](../Slide/Modulo_06/Modulo_06.pdf) | 253 | `m06:` |
| 07 | [Modulo_07.tex](Modulo_07.tex) | [Protocolli e correzione degli errori](../Slide/Modulo_07/Modulo_07.pdf) | 100 | `m07:` |
| 08 | [Modulo_08.tex](Modulo_08.tex) | [Rumore e correzione degli errori](../Slide/Modulo_08/Modulo_08.pdf) | 68 | `m08:` |

## Compilare

Occorre una distribuzione TeX recente (TeX Live, MacTeX o MiKTeX) con XeLaTeX e `latexmk`. Tutti i comandi si eseguono da questa cartella.

```sh
latexmk Modulo_05.tex    # un modulo
latexmk                  # tutti i moduli
latexmk -c               # elimina i file ausiliari
```

Il file `latexmkrc` seleziona XeLaTeX e ripete le passate finché indici, rimandi e posizioni delle figure sono stabili. Il PDF compare accanto al sorgente. Conviene cominciare dal Modulo 08, il più breve. Il Modulo 01 richiede qualche minuto.

Senza `latexmk` si eseguono tre passate consecutive. Dopo la prima le figure possono apparire fuori posto, perché le coordinate vengono registrate durante la compilazione.

```sh
xelatex Modulo_05.tex
xelatex Modulo_05.tex
xelatex Modulo_05.tex
```

In un editor come TeXstudio, TeXworks o VS Code si apre il file del modulo. La prima riga indica già XeLaTeX come compilatore, altrimenti lo si sceglie dal menu. pdfLaTeX non legge i caratteri del corso.

### Pacchetti

Le installazioni complete di TeX Live e MacTeX comprendono tutto il necessario. MiKTeX scarica i pacchetti mancanti alla prima compilazione. Su Windows, con MiKTeX, `latexmk` richiede anche un’installazione di Perl. Su Debian e Ubuntu bastano i pacchetti seguenti.

```sh
sudo apt install latexmk texlive-xetex texlive-latex-recommended texlive-latex-extra texlive-pictures texlive-lang-italian lmodern fonts-lmodern
```

I sorgenti caricano `beamer`, `fontspec`, `unicode-math`, `tikz`, `adjustbox`, `booktabs`, `tabularx`, `ragged2e`, `array` e `colortbl`. Le formule usano Latin Modern Math. La sillabazione italiana è attiva quando la distribuzione contiene gli schemi corrispondenti.

### Overleaf

1. Comprimere il contenuto di questa cartella in un file ZIP e caricarlo con *New Project → Upload Project*. Per un solo modulo bastano il file `Modulo_NN.tex` e la cartella `comune`.
2. Nel menu del progetto scegliere **XeLaTeX** come compilatore e il modulo desiderato come documento principale.

I primi due moduli superano le 500 pagine e possono eccedere il tempo di compilazione dei piani gratuiti. In quel caso conviene compilarli sul proprio computer.

### Scaricare la sola cartella

```sh
git clone --depth 1 --filter=blob:none --sparse https://github.com/marzione00/QuantumComputing_CORSO.git
cd QuantumComputing_CORSO
git sparse-checkout set Sorgenti
```

## Modificare una slide

Ogni slide è preceduta da un commento `% SLIDE` con identificativo e titolo. Per trovarla si cerca nel file una frase visibile nella pagina. I disegni richiamati con `\Grafico{m05:…}` sono definiti in `comune/grafici.tex` sotto la stessa chiave, preceduti dal commento `% GRAFICO`. Una modifica all’archivio dei disegni può interessare più moduli.

I PDF prodotti qui sono copie di prova ed esclusi da Git. Per sostituire la dispensa pubblicata si esegue dalla radice della repository il programma che compila in una cartella temporanea e controlla l’esito.

```sh
python3 strumenti/compila.py --modulo 5
python3 strumenti/controlla.py
```

## Licenze

I testi e i disegni sono distribuiti con licenza [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it). I caratteri conservano la licenza SIL Open Font, riportata nella cartella [fonts](comune/fonts/).
