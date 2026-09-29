# Quantum e post-quantum computing — Seminario

Il corso ha una sola versione completa. I quattro PDF e i relativi sorgenti si chiamano `Modulo_01`, `Modulo_02`, `Modulo_03` e `Modulo_04`, senza suffissi di edizione.

## Apertura del modulo 1 e Quantum Lab

Le prime dodici slide collegano l'avvertimento iniziale e la citazione integrale di Feynman al progetto del simulatore, alle attività di laboratorio e alla prima descrizione del moto. Calcolo numerico, incertezza dei dati e ipotesi fisiche occupano tre pagine distinte. La guida alla lettura si trova alla fine del PDF ed è raggiungibile dall'indice, con collegamenti di ritorno.

Nel primo capitolo, dopo la definizione di velocità, tre pagine ricavano la legge del moto uniforme, svolgono le due previsioni con velocità opposte e riproducono l'attività in Quantum Lab. Il confronto viene ampliato variando i parametri e riportando tutti i conti.

Il collegamento pubblico è [Quantum Lab](https://marzione00.github.io/QuantumLab_Public/). Il QR apre questo indirizzo; la navigazione delle sezioni usa i percorsi `#capitolo-1/moto`, `#capitolo-1/loschmidt` e quelli delle attività successive. Per cambiare il dominio, modificare soltanto `\QuantumLabURL` nel preambolo del modulo 1. Le nuove figure sono in fondo a `grafici.tex`, con chiavi `m01:intro:...` e `m01:lab-moto:...`.

La revisione modifica l'apertura e il raccordo con il laboratorio del modulo 1. I sorgenti dei moduli 2–4 conservano esattamente i contenuti del pacchetto ricevuto.

La slide «Un importante avvertimento iniziale» conserva integralmente il titolo, la frase sull’incomprensibilità della meccanica quantistica, il brano della partita a scacchi e l’attribuzione presenti nella pagina 3 del PDF originale dell’autore. Le citazioni devono essere mantenute senza abbreviazioni o parafrasi, salvo sua esplicita richiesta.

## I cinque file TeX

| File | Contenuto da modificare |
| --- | --- |
| `Modulo_01/Modulo_01.tex` | Fenomeni fisici e simulazione |
| `Modulo_02/Modulo_02.tex` | Fondamenti matematici |
| `Modulo_03/Modulo_03.tex` | Circuiti quantistici |
| `Modulo_04/Modulo_04.tex` | Algoritmi quantistici, RSA e Shor |
| `grafici.tex` | Diagrammi TikZ, circuiti e strumenti di disegno |

Ogni modulo contiene preambolo, tema Seminario e contenuti. Il solo input esterno è `../grafici.tex`. Le dipendenze LaTeX e i font appartengono alla distribuzione TeX. Non servono generatori, file di capitolo o singoli file di slide.

## Modificare una slide

1. Aprire il file del modulo e cercare il titolo, oppure `INIZIO CONTENUTI`.
2. I commenti `CAPITOLO` e `SLIDE` delimitano il percorso. Testi, formule, esempi e conclusioni sono nello stesso file, nell'ordine di lettura.
3. Nei moduli 2–4, `\LibroSlide` e `\Lezione` ricevono cinque argomenti: identificativo, titolo, testo, figura e conclusione. Ogni argomento è su righe distinte, con un commento esplicativo. `\RCSlide` separa anche premessa e calcolo.
4. Nel modulo 1 le pagine usano direttamente `\begin{frame}` e `\end{frame}`. `\Sequenza{pagine}{numero passi}` conserva i passaggi necessari del diagramma. Per esempio, `\Sequenza{1,2,3}{3}` mostra tre fasi consecutive; `\Sequenza{3}{1}` conserva soltanto il quadro completo già selezionato. Mantenere questa selezione quando si corregge il testo della slide.
5. Per un disegno cercare in `grafici.tex` la chiave di `\Grafico{...}`, oppure il nome del comando grafico presente nella slide. Etichette e didascalie interne alle figure si modificano insieme al disegno.
6. Conservare identificativi e destinazioni dei collegamenti. Per aggiungere una slide copiare una pagina vicina della stessa composizione, assegnare un identificativo nuovo e inserirla nella sequenza.

Il sorgente non dipende da un generatore: le modifiche manuali vengono compilate direttamente. Tutti i contenuti della versione completa, compresi gli approfondimenti e gli esempi svolti, sono conservati.

## Compilare

Usare pdfLaTeX e una distribuzione TeX Live o MiKTeX completa, con Beamer, TikZ/PGF, Quantikz, AMS/Mathtools, Tcolorbox, Adjustbox, Microtype, Type1cm, Cmap, Babel italiano, QRcode, Palatino, Euler e Helvetica. I pacchetti necessari sono dichiarati nei preamboli. Il QR viene generato da LaTeX come grafica vettoriale: non occorrono immagini esterne, shell escape o programmi per generare le slide.

Entrare nella cartella del modulo ed eseguire il comando **tre volte**, per stabilizzare indici, riferimenti e posizionamenti TikZ:

```sh
cd Modulo_01
pdflatex -interaction=nonstopmode -halt-on-error -file-line-error Modulo_01.tex
```

Per gli altri moduli sostituire `01` con `02`, `03` o `04`. Il risultato è `Modulo_01.pdf`, e analogamente per gli altri moduli. Conservare le quattro cartelle affiancate, con `grafici.tex` nella cartella superiore. I PDF devono rimanere nelle rispettive cartelle perché i rinvii esterni usano quella disposizione. Alcuni lettori PDF nel browser non seguono i collegamenti fra file locali.

Nei pacchetti locale e GitHub è presente un compilatore facoltativo. Dalla cartella generale:

```sh
python3 compila.py
python3 compila.py --modulo 4
```

## I tre archivi

- **Locale**: cinque sorgenti, documentazione, `compila.py` facoltativo e quattro PDF già pronti.
- **Sorgenti**: cinque file TeX e documentazione. Si compila direttamente con pdfLaTeX.
- **GitHub**: sorgenti, documentazione, `compila.py`, `.gitignore` e workflow. Estrarre lo ZIP e collocare il **contenuto** di `Corso_quantum` nella radice del repository, inclusa la cartella `.github`. Il workflow compila tre volte ciascun modulo e raccoglie i quattro PDF nell’artifact `Seminario-PDF`, conservando le cartelle necessarie ai rinvii.

I risultati delle verifiche sono riportati in `VERIFICHE.md`. `AGENTS.md` guida i lavori futuri e `STANDARD_SEMINARIO.md` descrive il tema. Il preambolo è incluso in ciascun modulo: un'eventuale modifica autorizzata al tema deve essere riportata coerentemente nei quattro preamboli.

Autori: Marzio De Corato e Danilo Bruschi, Università degli Studi di Milano. Restano le attribuzioni, i riferimenti e la licenza CC BY-NC-SA 4.0 riportati nel materiale.
