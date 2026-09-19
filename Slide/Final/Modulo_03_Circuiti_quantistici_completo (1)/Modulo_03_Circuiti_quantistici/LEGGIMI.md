# Modulo 03 · Circuiti quantistici — sorgenti LaTeX

La presentazione revisionata comprende **264 pagine**, organizzate in tre parti e dodici sezioni. Il pacchetto contiene i sorgenti `.tex` già pronti: testi, formule, figure TikZ/Quantikz, copertine e collegamenti si modificano direttamente in LaTeX.

## Aprire e compilare

Estrarre l'intero ZIP. Per leggere le slide aprire `presentazione/Modulo_03_Circuiti_quantistici.pdf`.

Per modificarle, aprire **`sorgenti/Modulo_03_Circuiti_quantistici.tex`** in un editor LaTeX e scegliere **pdfLaTeX**. Con TeXstudio o TeXworks eseguire tre compilazioni del documento principale, affinché numerazione, segnalibri e collegamenti si stabilizzino. I commenti `TeX root` nei file secondari indicano il documento principale agli editor che supportano questa convenzione.

Da terminale, entrare nella cartella `sorgenti` ed eseguire:

```sh
latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=../presentazione Modulo_03_Circuiti_quantistici.tex
```

Il PDF aggiornato viene scritto direttamente in `presentazione`, conservando i rimandi ai moduli precedenti. È disponibile anche un `Makefile`: dalla cartella `sorgenti`, il comando `make` esegue la stessa compilazione, se `make` è installato.

Se latexmk non è disponibile, eseguire **tre volte**:

```sh
pdflatex -interaction=nonstopmode -halt-on-error -output-directory=../presentazione Modulo_03_Circuiti_quantistici.tex
```

La compilazione avviata dall'editor può scrivere il PDF in `sorgenti`: in quel caso copiarlo in `presentazione`, sostituendo il PDF precedente. Le due cartelle sono allo stesso livello, perciò i percorsi relativi dei rimandi funzionano anche dal PDF in `sorgenti`.

Occorre una distribuzione TeX che includa Beamer, TikZ/PGF, Quantikz, tcolorbox, adjustbox, microtype, type1cm, cmap, Helvetica e i pacchetti matematici AMS. La versione consegnata è stata compilata con pdfLaTeX e Quantikz 1.0.1. Tutte le figure sono vettoriali e contenute nei sorgenti; non occorrono programmi di disegno esterni né accesso a Internet per compilarle.

## Organizzazione dei sorgenti

| Percorso in `sorgenti` | Contenuto |
|---|---|
| `Modulo_03_Circuiti_quantistici.tex` | Documento principale: preambolo, copertina e ordine delle parti |
| `indice.tex` | Indice generale ipertestuale |
| `parti/parte_01.tex` … `parte_03.tex` | Copertina e indice di ciascuna parte; inclusione delle sezioni |
| `sezioni/01_…tex` … `12_…tex` | Testi, formule, richiami alle figure e didascalie delle dodici sezioni |
| `figure/sezione_01/` … `sezione_12/` | Figure delle slide, identificate dalla stessa chiave usata nella lezione |
| `figure/copertine/` | Diagrammi delle copertine delle tre parti |
| `stile/preambolo_slide.tex` | Palette, font e componenti comuni del corso |
| `stile/stile_circuiti.tex` | Notazione, impaginazione, copertine e barra di navigazione |

Ogni sezione è autonoma per la modifica editoriale; la compilazione parte sempre dal documento principale, che carica stile, notazione e navigazione. Il PDF comprende tutti i contenuti della revisione, senza una fase preliminare di generazione.

## Modificare una slide

Le slide usano due comandi, definiti nel file di stile: `\Lezione` dispone testo e figura su due colonne; `\Panorama` dedica alla figura l'intera larghezza. Entrambi ricevono cinque argomenti, separati e commentati nei sorgenti:

```tex
\Lezione{chiave-univoca}%
{Titolo della slide}%
{%
Testo della spiegazione e formule.
\[ U\ket\psi = \ket{\psi'} \]
}%
{\input{figure/sezione_01/chiave-univoca}}%
{%
Didascalia che chiarisce il significato del disegno.
}
```

Per cambiare un testo, intervenire nel terzo o nel quinto argomento. Per cambiare il diagramma, aprire il file richiamato dal quarto argomento: vi sono già le istruzioni TikZ o Quantikz complete. Per cambiare l'ordine delle slide, spostare l'intero comando con i suoi cinque argomenti. Conservare le chiavi esistenti, poiché alcuni collegamenti le richiamano; assegnare chiavi nuove e univoche alle slide aggiunte.

`documentazione/INDICE_DEI_SORGENTI.md` associa a ogni pagina il titolo, il file di sezione e quello della figura. È il punto di partenza più rapido per cercare una slide.

## Usare Overleaf

Creare un progetto vuoto e caricare **il contenuto della cartella `sorgenti`**, mantenendo le sue sottocartelle. Impostare `Modulo_03_Circuiti_quantistici.tex` come documento principale e pdfLaTeX come compilatore. Il progetto contiene già tutto ciò che serve a produrre le slide. Dopo aver scaricato il PDF, collocarlo nella cartella `presentazione` del pacchetto per utilizzare i collegamenti locali ai primi due moduli.

## Rimandi e documentazione

La navigazione interna comprende indice generale, indice della parte, copertine, sezioni adiacenti e pagine precedente/successiva. I primi due moduli sono inclusi in `riferimenti`: conservare la struttura del pacchetto. Alcuni visualizzatori web bloccano i rimandi a file locali; un lettore PDF per computer permette di aprirli secondo le proprie impostazioni di sicurezza.

La cartella `documentazione` contiene la mappa delle sezioni, l'esito della revisione, i riferimenti e i risultati dei controlli eseguiti. Il libro di N. David Mermin è citato nelle slide e non viene redistribuito. `CONTINUA_IL_PROGETTO.md` riporta le convenzioni per futuri aggiornamenti.
