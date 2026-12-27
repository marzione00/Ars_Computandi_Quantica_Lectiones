# Qiskit · Circuiti e algoritmi

[Guida in italiano](Guida_Qiskit.pdf) · [English guide](Guida_Qiskit_en.pdf) · [58 programmi Python e note didattiche](Guida_Qiskit_Esempi.zip) · [Verifiche](VERIFICA.md)

La guida prosegue il [LAB 04](../Lab_04/README.md). Parte dalla distinzione fra il programma Python e il circuito che quel programma costruisce. Per ogni esempio, prima di eseguire il file, formula una previsione e individua i bit che leggerai. Confronta poi il risultato con il circuito e con il commento nella pagina successiva.

Le due edizioni conservano la numerazione delle 152 slide originali. Seleziona **Indice** per aprire la pagina 153, poi scegli il capitolo e il codice dell’esempio. **Risultato** porta dall’estratto al terminale. **Codice** riapre l’estratto. E52 si sviluppa su due pagine di codice e una di risultati.

| Pagine | Argomento | Topic | Programmi |
| --- | --- | --- | --- |
| 2–11 | Introduzione e prerequisiti | Introduction and prerequisites | |
| 12–24 | Il circuito come oggetto | The circuit as an object | E01–E06 |
| 25–38 | Misure e risultati | Measurements and results | E07–E12 |
| 39–50 | Interferenza e basi di misura | Interference and measurement bases | E13–E17 |
| 51–64 | Registri e correlazioni | Registers and correlations | E18–E23 |
| 65–78 | Comporre circuiti | Composing circuits | E24–E29 |
| 79–95 | Esecuzione, controllo e verifica | Execution, control, and verification | E30–E36 |
| 96–106 | Oracoli reversibili | Reversible oracles | E37–E40 |
| 107–119 | Deutsch e Deutsch–Jozsa | Deutsch and Deutsch–Jozsa | E41–E45 |
| 120–131 | Bernstein–Vazirani | Bernstein–Vazirani | E46–E50 |
| 132–152 | Simon | Simon | E51–E58 |
| 153–154 | Indice e fonti | Contents and sources | |

## Esecuzione locale

Estrai [Guida_Qiskit_Esempi.zip](Guida_Qiskit_Esempi.zip) e apri un terminale nella cartella estratta. Con Python 3.12 in un ambiente virtuale attivo, esegui i comandi seguenti. Il secondo esegue il primo esempio, il terzo controlla l’intera serie.

```sh
python -m pip install -r requirements.txt
python esempi/E01_primo_circuito.py
python verifica_esempi.py
```

Le simulazioni sono locali e ideali. La guida usa i nomi, i commenti e le stampe dei file originali in entrambe le lingue per consentire il confronto diretto con il terminale.

## English

Open **Contents** on page 153, choose a chapter, and select an example. Predict the result before following **Result** to the terminal transcript. Use **Code** to return to the excerpt. The original 152 pages retain their numbers. Page 154 links to selected sources. The [English teaching notes](Note_didattiche_en.md) include references for individual slides.

Extract the example archive, activate a Python 3.12 virtual environment, and run the commands above in the extracted folder. The examples use local ideal simulation and require no cloud account. File names, comments, and terminal text match the original Italian programs.

## Sorgenti e note

[TeX italiano](../../Sorgenti/Guida_Qiskit.tex) · [English TeX](../../Sorgenti/Guida_Qiskit_en.tex) · [Note in italiano](../../Laboratorio/Guida_Qiskit_materiali/Guida_Qiskit/Note_didattiche.md) · [Output commentati](../../Laboratorio/Guida_Qiskit_materiali/Guida_Qiskit/Output_commentati.md) · [Programmi originali](../../Laboratorio/Guida_Qiskit_materiali/Guida_Qiskit/esempi/)

Dalla radice della repository si possono ricompilare le due dispense e controllare la corrispondenza dei file. Il controllo dei PDF richiede PyMuPDF.

```sh
python strumenti/compila.py --guida qiskit --lingua tutte
python Slide/Guida_Qiskit/verifica.py
```
