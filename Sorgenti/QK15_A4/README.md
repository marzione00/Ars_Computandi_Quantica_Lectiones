# QK15 · Schede A4 in inglese

Il [sorgente autonomo](QK15_A4_en.tex) raccoglie le 15 schede, le 15 soluzioni e le 30 domande di discussione con risposta. Riprende le attività delle [schede italiane](../../Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/) e i testi delle slide inglesi [dei problemi](../QK15_Problemi_en.tex) e [delle soluzioni](../QK15_Soluzioni_en.tex). I codici G01–G05 e L01–L10 identificano le stesse attività in entrambe le lingue.

Per rigenerare i [33 PDF pubblicati](../../Slide/QK15/A4/), eseguire i comandi seguenti da questa cartella con XeLaTeX, i caratteri Latin Modern e Python con PyMuPDF installati. La seconda compilazione completa i segnalibri.

```sh
xelatex -halt-on-error QK15_A4_en.tex
xelatex -halt-on-error QK15_A4_en.tex
python3 estrai.py
python3 ../../strumenti/controlla.py
```

Il PDF intermedio rimane nella cartella di lavoro. Lo script legge i segnalibri, controlla i codici e crea gli indici cliccabili. Il controllo del sito confronta ogni scheda con il testo della pagina corrispondente e verifica il formato A4.

## English print edition

Compile twice with XeLaTeX in this directory, then run the two Python commands above with PyMuPDF installed. The combined document contains the student worksheets on pages 1–16 and the instructor edition on pages 17–36. The last three pages are also available as a separate discussion booklet. Each individual sheet keeps the page number of its collection.

The [student worksheets](../../Slide/QK15/A4/QK15_Problems_en.pdf) leave room for predictions and recorded results. The [worked solutions](../../Slide/QK15/A4/QK15_Solutions_en.pdf) include the [discussion questions and answers](../../Slide/QK15/A4/QK15_Discussion_en.pdf). Match each problem to its solution and notebook using the activity code.
