# LAB 03 · C++ e diagnostica delle misure

**Marzio De Corato e Danilo Bruschi** · Università degli Studi di Milano

[Italiano](Lab_03.pdf) · [English](Lab_03_en.pdf) · [Esercizi svolti · Worked exercises](Lab_03_Esercizi.ipynb) · [TeX italiano](../../Sorgenti/Lab_03.tex) · [English TeX](../../Sorgenti/Lab_03_en.tex) · [Verifiche](VERIFICA.md)

Due programmi possono produrre lo stesso istogramma. Quale dei due può anche prevedere la cancellazione delle ampiezze? Il laboratorio riparte dai circuiti del [LAB 02](../Lab_02/README.md) e confronta i risultati di un bit probabilistico con quelli di una simulazione del vettore di stato.

Le edizioni seguono lo [standard Ars Computandi Quantica](../STANDARD_ARS_COMPUTANDI_QUANTICA.md). Hanno le stesse 94 pagine, gli stessi identificativi e la medesima numerazione degli esercizi. A pagina 2 si trova l’indice. Alle pagine 85 e 86 il numero di ciascun esercizio porta alla soluzione.

## Corrispondenza con l’originale

| Pagine QA14 | Pagine attuali | Contenuto |
| --- | --- | --- |
| 1 | 1–2 | Copertina e indice. L’istogramma di apertura è sviluppato a pagina 3 |
| 2–11 | 3–14 | Bit casuale, ampiezze, costo di una Hadamard, memoria e interferenza |
| 12–34 | 15–32 | Copia, rilettura, reversibilità, interferenza, casualità e valori preassegnati |
| 35–43 | 33–43 | Pauli, rotazioni, Stern–Gerlach e Deutsch in tre ambienti |
| 44–49 | 44–49 | Preparazione, frequenze di campionamento e basi di misura |
| 50–58 | 50–61 | Bell, non clonazione, codifica superdensa, teletrasporto e oracolo di fase |
| 59–60 | 62–66 | Radiazione, effetto fotoelettrico, spettri e onde di materia |
| 61–68 | 67–75 | Deutsch e Deutsch–Jozsa con operazioni NumPy |
| 69–74 | 76–82 | Porte, rotazioni e interferenza della Hadamard |
| 75–76 | 83–84 | Formulario |
| 77–78 | 85–86, 93 | Sei consegne e comandi di esecuzione |
| Aggiunte | 87–92, 94 | Sei soluzioni, fonti e ambiente di verifica |

I commenti prima di ciascuna slide indicano le righe del [sorgente QA14](https://github.com/marzione00/Ars_Computandi_Quantica_Lectiones/blob/03553f5c8b61220e43d9b907040907132b8babad/Slide/OLD/pacchetto_revisionato_QA14_1/pacchetto_revisionato_QA14/sorgenti/moduli/LAB_03_cpp_diagnostica_misure.tex). I due testi riorganizzano le spiegazioni e conservano i 63 blocchi di codice e output, compresi commenti e stringhe in italiano. Le undici figure usano le chiavi `lab03:` nell’archivio comune.

## Notebook in inglese

[Traccia per gli studenti](Lab_03_Starter_en.ipynb) · [Svolgimento con risultati](Lab_03_Esercizi_en.ipynb) · [Originale bilingue](Lab_03_Esercizi.ipynb)

La traccia lascia spazio per le previsioni, il codice e l’interpretazione dei risultati. Le consegne hanno la stessa numerazione nel quaderno svolto, che riporta anche i passaggi matematici e i riferimenti alle pagine della dispensa.

## Esecuzione

Il quaderno bilingue contiene i sei svolgimenti. I riferimenti `lab01_01`, `lab01_02` e analoghi nelle consegne sono i nomi storici dei notebook del capitolo 1. Per i nuovi esercizi basta `Lab_03_Esercizi.ipynb`.

Dalla radice della repository, con Python 3.12 in un ambiente dedicato e un compilatore C++17 compatibile con GCC, eseguire i seguenti comandi.

```sh
python -m pip install -r Slide/Lab_03/requirements.txt
python Slide/Lab_03/verifica.py
jupyter lab Slide/Lab_03/Lab_03_Esercizi.ipynb
```

Il comando predefinito è `g++`. La variabile `CXX` permette di indicare un compilatore alternativo. Eseguire il notebook dall’inizio. Per l’esercizio 6 il budget iniziale di 256 MiB riguarda solo il vettore delle ampiezze. Ridurre `MiB` in caso di memoria limitata. Anche la verifica automatica alloca un vettore fino a 256 MiB.

## English notebooks

Use Python 3.12 and install the dependencies in the [requirements file](requirements.txt) as shown above. Open the [student notebook](Lab_03_Starter_en.ipynb) to record your predictions and complete the code. Use the [worked notebook](Lab_03_Esercizi_en.ipynb) to compare your calculations with the saved outputs. For all six exercises, run the setup cell first. The last exercise invokes a GCC-compatible C++17 compiler and allocates up to 256 MiB for the vector. Reduce `MiB` on a machine with limited free memory. Q# counts and C++ timings can vary between runs.

From the repository root, open the student copy with `jupyter lab Slide/Lab_03/Lab_03_Starter_en.ipynb`.

## Compilazione

Dalla radice, `python strumenti/compila.py --lab 3 --lingua tutte` ricompila entrambe le versioni con XeLaTeX. Dalla cartella `Sorgenti` si possono usare anche `latexmk Lab_03.tex` e `latexmk Lab_03_en.tex`.

[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) · I caratteri conservano le proprie licenze.
