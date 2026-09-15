Q0.00 -- Simulare il mondo: fisica e calcolo
Edizione per studenti di informatica, settembre 2026.

COMPILAZIONE

    latexmk -pdf Q0_00_visuale_100_iter3.tex

Eseguire il comando dalla directory sorgenti. Sono richiesti pdfLaTeX,
Beamer e TikZ. latexmk gestisce i passaggi necessari per gli emblemi
di sezione, che usano remember picture e overlay.

FILE

    Q0_00_visuale_100_iter3.tex     corpo della presentazione, 192 frame
    preambolo_Q0.tex               modelli di frame ed emblemi
    q000_visual100_iter3_tikz.tex  libreria grafica attiva
    q000_visual100_tikz.tex        libreria grafica di base
    common/preambolo_slide.tex     template grafico del corso

NUMERAZIONE

192 frame logici, compreso il frontespizio. Gli overlay producono
247 pagine PDF. La numerazione a piè di pagina conta i frame;
l'ultima slide riporta 192/192.

SILLABAZIONE

Il progetto carica Babel italiano quando il pacchetto è disponibile.
Il PDF incluso conserva le impostazioni del progetto ricevuto.
Su un'installazione con i pattern italiani gli a capo possono variare.

La nota in documentazione/IMPOSTAZIONE_INFORMATICA.md descrive i criteri,
le precisazioni e i riferimenti della revisione.
