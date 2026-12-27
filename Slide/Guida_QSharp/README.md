# Q# · Linguaggio e algoritmi

[Guida in italiano](Guida_QSharp.pdf) · [English guide](Guida_QSharp_en.pdf) · [Programmi e note](Guida_QSharp_Esempi.zip) · [Verifiche](VERIFICA.md)

Apri **Indice** a pagina 143 e scegli un capitolo. Nella pagina di apertura, ogni codice porta all’esempio corrispondente. Le prime 142 pagine mantengono la numerazione della guida originale. La pagina 144 raccoglie le fonti principali.

Per iniziare, leggi E01 a pagina 13. Prima di eseguirlo, chiediti che cosa restituirà `MResetZ` e in quale stato si troverà il qubit al rilascio. Ripeti il ragionamento con E03 a pagina 29. Per confrontare i risultati con la [guida a Qiskit](../Guida_Qiskit/README.md), ricorda che qui il qubit 0 compare a sinistra.

| Pagine | Argomento | Topic | Programmi |
| --- | --- | --- | --- |
| 2–11 | Introduzione e prerequisiti | Introduction and prerequisites | |
| 12–23 | Linguaggio e risorse | Language and resources | E01–E02, L01–L03, C++ |
| 24–36 | Stato e misura | State and measurement | E03–E04, L04–L05 |
| 37–53 | Interferenza | Interference | E05–E08, L06–L08 |
| 54–62 | Registri e correlazioni | Registers and correlations | E09–E10, L09–L10 |
| 63–86 | Operazioni composte | Composite operations | E11–E19, L11–L12 |
| 87–98 | Diagnostica e verifica | Diagnostics and verification | E20–E26, F01–F02, L13–L14 |
| 99–104 | Oracoli reversibili | Reversible oracles | D01–D02 |
| 105–116 | Deutsch | Deutsch | D03–D05 |
| 117–125 | Bernstein–Vazirani | Bernstein–Vazirani | B01–B05 |
| 126–142 | Simon | Simon | S01–S06 |
| 143–144 | Indice e fonti | Contents and sources | |

## Esecuzione locale

Estrai [Guida_QSharp_Esempi.zip](Guida_QSharp_Esempi.zip) e apri un singolo file `.qs` in Visual Studio Code con l’estensione Microsoft QDK. Scegli il profilo **Unrestricted** e seleziona **Run** sopra `Main`. Ogni file definisce un proprio punto di ingresso. Le frequenze osservate possono cambiare da un’esecuzione all’altra.

La cartella `esempi` contiene 56 programmi. I due file in `errori` servono a riconoscere una violazione delle regole del linguaggio e un errore al rilascio del qubit. Le pagine 90 e 91 affiancano a F01 e F02 le correzioni E22 ed E23. Il programma `confronto.cpp` a pagina 15 si esegue separatamente.

## English edition

Open **Contents** on page 143 and select a chapter, then an example code. Pages 1–142 follow the original numbering. Page 144 lists selected sources. Read E01 and predict both the result and the state of the qubit at release. Compare your prediction with E03. The guide places qubit 0 on the left.

Extract the example archive and open one `.qs` file at a time in Visual Studio Code with the Microsoft QDK extension. Select **Unrestricted** and choose **Run** above `Main`. Each file has its own entry point. Pages 90 and 91 pair two intentional errors with corrected examples. File names, comments and terminal output retain their original wording. The [English teaching notes](Note_didattiche_en.md) explain each slide and link to its sources.

## Sorgenti e note

[TeX italiano](../../Sorgenti/Guida_QSharp.tex) · [English TeX](../../Sorgenti/Guida_QSharp_en.tex) · [Note in italiano](../../Laboratorio/Guida_QSharp_materiali/Guida_QSharp/Note_didattiche.txt) · [Output commentati](../../Laboratorio/Guida_QSharp_materiali/Guida_QSharp/Output_commentati.txt) · [Materiali originali](../../Laboratorio/Guida_QSharp_materiali/Guida_QSharp/)

Dalla radice della repository si possono compilare e verificare entrambe le edizioni. La compilazione richiede XeLaTeX e il controllo dei PDF richiede PyMuPDF.

```sh
python strumenti/compila.py --guida qsharp --lingua tutte
python Slide/Guida_QSharp/verifica.py
```
