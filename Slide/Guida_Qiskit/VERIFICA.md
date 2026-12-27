# Guida a Qiskit · Verifica della corrispondenza

La guida italiana di partenza si trova in `Laboratorio/Guida_Qiskit_materiali/Guida_Qiskit/`. I 66 file estratti dal pacchetto di partenza coincidono con i rispettivi file nella repository alla revisione `8e71e0e`. La cartella originaria rimane invariata.

## Contenuto e impaginazione

| Controllo | Esito |
| --- | --- |
| Pagine da 1 a 152 | Stessa sequenza di copertina, introduzione, dieci capitoli, teoria, codice e risultati |
| Pagine aggiunte | Indice interattivo a pagina 153 e fonti a pagina 154 |
| Testi, tabelle e formule | Verificati rispetto ai campi del sorgente italiano, con normalizzazione tipografica di frecce, segni, ket e nome Bernstein–Vazirani |
| Note del relatore | 152 originali italiane conservate nel TeX, 152 in inglese con gli stessi 32 indirizzi distinti |
| Esempi | 58 programmi autonomi, 59 pagine di codice per la divisione di E52, 58 pagine di risultati |
| Estratti e terminali | 544 righe di listato e 240 righe di comandi e risultati invariate nelle due lingue |
| Illustrazioni | 40 voci condivise nell’archivio TikZ, con etichette bilingui. Curve decorative delle aperture alleggerite, grafici numerici ricostruiti con i valori originali |
| Compilazione | Tre passaggi XeLaTeX da cartelle pulite per ciascuna lingua. Nessuno sforamento, glifo mancante o riferimento irrisolto nei log finali |
| PDF | 154 pagine, 154 segnalibri e 860 rinvii interni verificati per lingua. Render di tutte le pagine e controllo dei limiti del testo |
| Catalogo locale | Percorsi dei PDF, TeX e ZIP verificati nelle sezioni Esercizi e Sorgenti con finestre da 390 e 1366 pixel |

## Programmi

Le esecuzioni usano Python 3.12.16 e simulazione locale ideale. Gli esempi non richiedono credenziali.

| Qiskit | Qiskit Aer | NumPy | Risultato |
| --- | --- | --- | --- |
| 2.5.0 | 0.17.2 | 2.5.4 | 58 controlli superati, 58 trascrizioni corrispondenti alle stampe dei programmi |
| 2.6.3 | 0.18.4 | 2.5.5 | 58 controlli superati |

Il confronto testuale riguarda il primo ambiente e ignora la nuova riga finale del terminale. Il secondo verifica le proprietà dichiarate in `controlli.json`. Le frequenze campionate possono dipendere dalla versione del simulatore e dal seme.

Il comando `python verifica_esempi.py` nella cartella estratta esegue le prove numeriche. Il comando `python Slide/Guida_Qiskit/verifica.py` dalla radice verifica gli identificativi, gli estratti, i riferimenti, le figure e lo ZIP. In presenza dei PDF ne verifica anche i segnalibri e i collegamenti interni con PyMuPDF. Nella repository confronta le note italiane, il codice e i file Python con il materiale di partenza.
