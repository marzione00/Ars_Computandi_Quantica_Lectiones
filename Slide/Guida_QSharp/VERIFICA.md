# Guida a Q# · Verifica della corrispondenza

La guida italiana di partenza si trova in `Laboratorio/Guida_QSharp_materiali/Guida_QSharp/`. I 65 file del pacchetto di partenza coincidono per contenuto con i file della repository alla revisione `99edfa4`. La cartella originaria rimane invariata.

## Contenuto e impaginazione

| Controllo | Esito |
| --- | --- |
| Pagine 1–142 | Stessa sequenza di copertina, introduzione e dieci capitoli in entrambe le lingue |
| Pagine aggiunte | Indice a pagina 143 e fonti a pagina 144 |
| Testi, tabelle e formule | Confrontati con il sorgente italiano. Uniformati segni, decimali, istruzioni per VS Code e richiami agli esercizi |
| Note del relatore | 142 note originali italiane con un chiarimento aggiunto sui colori a pagina 13. Le 142 note inglesi conservano gli stessi 24 indirizzi distinti |
| Codice e terminale | Le 654 righe di codice e le 106 righe di terminale coincidono con il sorgente italiano in entrambe le edizioni |
| Elementi grafici | 142 voci condivise nell’archivio TikZ, una per pagina originale |
| Compilazione | Tre passaggi XeLaTeX in cartelle pulite per ciascuna lingua. Nessuno sforamento segnalato, glifo mancante o riferimento irrisolto |
| PDF | 144 pagine, 144 segnalibri e 667 collegamenti interni per lingua. Controllo delle destinazioni e dei limiti del testo, rendering di tutte le pagine |
| Sito locale | Verificati i percorsi dei PDF, TeX e ZIP nelle sezioni Esercizi e Sorgenti a 390 e 1366 pixel di larghezza |

## Esecuzione dei programmi

Le prove automatiche hanno usato il simulatore locale del QDK tramite Python 3.12.16 con il profilo `Unrestricted`. Le esecuzioni in aula possono avvenire direttamente nell’editor. Le prove automatiche riguardano il simulatore e non coprono l’interfaccia di Visual Studio Code o dispositivi fisici.

| Versione del QDK | Programmi corretti | Diagnostiche attese |
| --- | --- | --- |
| 1.33.1 | 56 su 56 | 2 su 2 |
| 1.35.0 | 56 su 56 | 2 su 2 |

Per 55 programmi il controllo confronta le stampe e il valore restituito da `Main` con la trascrizione inclusa nel file. I semi sono 23 per la serie generale e 5 per S05. Cambiando seme o versione, i campioni possono variare.

Per E20 il simulatore espone il vettore di stato attraverso l’interfaccia Python. La guida conserva la tabella originale di `DumpMachine`. Il controllo ha verificato entrambe le ampiezze pari a $1/\sqrt{2}$, le probabilità pari a $1/2$, le fasi nulle e il valore di ritorno `Unit`.

F01 genera `Qdk.Qsc.CallableLimits.OpCall` durante la compilazione. F02 genera `Qdk.Qsc.Eval.ReleasedQubitNotZero` durante l’esecuzione. Il confronto indipendente `confronto.cpp`, compilato con `g++ -std=c++17 -Wall -Wextra -pedantic`, stampa `16`.

## Ripetere i controlli

Dalla radice della repository, `python Slide/Guida_QSharp/verifica.py` confronta i sorgenti, gli identificativi, gli estratti, i riferimenti e gli allegati. Con PyMuPDF e i due PDF disponibili controlla anche i segnalibri e le destinazioni interne. Il pacchetto degli esempi include `verifica_esempi.py` e le istruzioni per eseguire le prove in un ambiente Python dedicato.

## English summary

The two editions retain the original page numbers, code, output, notes and references. The contents and selected sources occupy pages 143 and 144. The local QDK simulator passed all 56 examples and produced both intended diagnostics in versions 1.33.1 and 1.35.0. E20 was checked numerically because the Python interface returns a state vector. The C++ example printed 16. The tests cover local simulation only. See `LEGGIMI.md` in the example archive for instructions.
