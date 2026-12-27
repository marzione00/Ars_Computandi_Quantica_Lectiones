# Avanzati 06 · QKD e gestione delle chiavi

[PDF italiano](Avanzati_06.pdf) · [English PDF](Avanzati_06_en.pdf) · [Notebook IT/EN](Avanzati_06_Notebook.zip) · [Verifiche](VERIFICA.md)

Apri l’indice a pagina 2 e passa a pagina 15. Segui la riserva intervallo per intervallo. Confronta i cinque secondi di interruzione con il fermo prolungato del secondo esercizio. Gli esercizi a pagina 16 rimandano agli svolgimenti alle pagine 17 e 18.

Estrai lo ZIP e segui le istruzioni di `LEGGIMI.md`. Esegui il quaderno italiano o inglese dalla prima cella. In `Originale` trovi una copia integra del quaderno italiano della raccolta. La copia in `Originale` conserva anche i risultati memorizzati. Le copie di lavoro partono con output e contatori azzerati. I dati sono illustrativi e la chiave di esempio è pubblica.

## Corrispondenza tra le pagine e il quaderno

Le celle sono numerate da 1, includendo il testo. I numeri di pagina coincidono in entrambe le lingue.

| Sezione | Section | Pagine / Pages | Celle / Cells |
| --- | --- | ---: | ---: |
| Requisiti del servizio | Service requirements | 3–5 | 1–2 |
| Autenticazione | Authentication | 6–7 | 5–7 |
| Cifrario monouso | One-time pad | 8–9 | 8–10 |
| Attenuazione ottica | Optical attenuation | 10–11 | 11–13 |
| Il nodo fidato | The trusted relay | 12–13 | 14–16 |
| Continuità del servizio | Service continuity | 14–15 | 17–19 |
| Esercizi e soluzioni | Exercises and solutions | 16–18 | 20 |
| Sintesi e riferimenti | Summary and references | 19–20 | 1–2, 21 |
| Guida al quaderno | Notebook guide | 21–22 | 3–4 |

## English · QKD and the key supply

Start with the contents on page 2 and turn to page 15. Track the reserve one interval at a time. Compare the five-second outage with the longer interruption in the second exercise. Page 16 links to the worked solutions on pages 17 and 18.

Extract the archive and follow `LEGGIMI.md`. Run the English notebook from the first cell. The table counts code and text cells from 1. The original course notebook remains intact in `Originale`. The file in `Originale` retains the saved outputs. Both working copies start with cleared outputs and counters. Values are illustrative and the example key is public.

## Materiali originali e sorgenti

[Notebook italiano originale](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/notebook/06_qkd_requisiti_operativi.ipynb) · [Lettura HTML](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/lettura/06_qkd_requisiti_operativi.html) · [Guida alla raccolta](../../Laboratorio/Argomenti_avanzati/Laboratori_Qiskit_revisionati/Laboratori_Qiskit_revisionati/LEGGIMI.md)

[TeX italiano](../../Sorgenti/Avanzati_06.tex) · [English TeX](../../Sorgenti/Avanzati_06_en.tex) · [Grafici condivisi](../../Sorgenti/comune/grafici.tex)

Dalla radice del progetto, con XeLaTeX e PyMuPDF installati, esegui i due comandi seguenti.

```sh
python strumenti/compila.py --avanzato 6 --lingua tutte
python Slide/Avanzati_06/verifica.py
```

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · CC BY-NC-SA 4.0
