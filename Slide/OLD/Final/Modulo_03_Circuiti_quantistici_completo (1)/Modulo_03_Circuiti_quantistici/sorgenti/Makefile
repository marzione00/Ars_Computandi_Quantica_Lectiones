# Eseguire dalla cartella sorgenti. Richiede latexmk e pdfLaTeX.
.PHONY: pdf clean
pdf:
	latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=../presentazione Modulo_03_Circuiti_quantistici.tex

# Rimuove i file ausiliari della compilazione; conserva il PDF.
clean:
	latexmk -c -outdir=../presentazione Modulo_03_Circuiti_quantistici.tex
