# LAB 04 · Primitive algoritmiche in codice

**Marzio De Corato e Danilo Bruschi** · Dipartimento di Informatica “Giovanni Degli Antoni” · Università degli Studi di Milano

[Italiano](Lab_04.pdf) · [English](Lab_04_en.pdf) · [Notebook IT/EN](lab01_21_primitive_algoritmi_espliciti.ipynb) · [TeX italiano](../../Sorgenti/Lab_04.tex) · [English TeX](../../Sorgenti/Lab_04_en.tex) · [Verifiche](VERIFICA.md)

Nel [LAB 03](../Lab_03/README.md) abbiamo confrontato modelli attraverso le frequenze. Qui seguiamo le ampiezze passo dopo passo e calcoliamo le distribuzioni previste prima di eseguire il codice.

Le due dispense seguono lo [standard Ars Computandi Quantica](../STANDARD_ARS_COMPUTANDI_QUANTICA.md) e hanno le stesse 26 pagine. L’indice a pagina 2 collega le sezioni. A pagina 25 i cinque numeri rimandano alle derivazioni delle attività del quaderno.

## Corrispondenza con la dispensa QA14

| Pagine originali | Nuove pagine | Contenuto |
| --- | --- | --- |
| 1–2 | 1–4 | Autori, titolo, indice e cinque porte dell’emblema |
| 3–4 | 3–5 | Preparazione con Hadamard, prodotto matriciale e probabilità |
| 5–6 | 8–9, 12–16 | Oracolo, stati intermedi di Deutsch e marginale del primo qubit |
| 7–8 | 10–11 | Ritorno di fase e otto verifiche vettoriali |
| 9–10 | 20–24 | Decomposizione del teletrasporto e tabella delle correzioni |
| 11 | 6–7, 17–19, 25 | Non clonazione, base di Bell, codifica superdensa e cinque attività |
| Fonti | 26 | Provenienza, documentazione e ambiente di prova |

I commenti prima delle slide indicano le righe del [sorgente QA14](https://github.com/marzione00/Ars_Computandi_Quantica_Lectiones/blob/03553f5c8b61220e43d9b907040907132b8babad/Slide/OLD/pacchetto_revisionato_QA14_1/pacchetto_revisionato_QA14/sorgenti/moduli/LAB_04_primitive_codice.tex). I quattro listati conservano l’originale, compreso il commento italiano nella correzione del teletrasporto. Il secondo listato continua a pagina 14 dopo la definizione dell’oracolo a pagina 9. Il quaderno mantiene il nome richiamato dalla dispensa e sviluppa le cinque attività in celle indipendenti. La copia storica rimane in `Slide/OLD`.

## Uso del quaderno

Dalla radice della repository, in un ambiente Python 3.12 dedicato, eseguire i comandi seguenti.

```sh
python -m pip install -r Slide/Lab_04/requirements.txt
python Slide/Lab_04/verifica.py
jupyter lab Slide/Lab_04/lab01_21_primitive_algoritmi_espliciti.ipynb
```

Il quaderno contiene le uscite di un’esecuzione locale. Per ciascuna cella calcolare prima il risultato previsto e poi confrontarlo con gli esiti delle asserzioni. Il codice di calcolo richiede solo NumPy.

**English.** Run the commands above from the project root using Python 3.12. The five notebook cells run independently. Work out the prediction before running each cell. The leftmost qubit is most significant and matrix products act from right to left.

## Compilazione

Dalla radice, `python strumenti/compila.py --lab 4 --lingua tutte` ricompila entrambe le versioni. Dalla cartella `Sorgenti` usare `latexmk Lab_04.tex` e `latexmk Lab_04_en.tex`.

[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) · I caratteri conservano le proprie licenze.
