# QK15 · 15 problemi con Qiskit

[Problemi in italiano](QK15_Problemi.pdf) · [Problems in English](QK15_Problemi_en.pdf) · [Notebook da completare](QK15_Problemi_Notebook.zip)

[Soluzionario in italiano](QK15_Soluzioni.pdf) · [Worked solutions in English](QK15_Soluzioni_en.pdf) · [Notebook commentati](QK15_Soluzioni_Notebook.zip)

[15 starter notebooks in English](QK15_Problemi_Notebook_en.zip) · [15 worked notebooks in English](QK15_Soluzioni_Notebook_en.zip) · [Individual notebooks](Notebooks_EN/)

[Student worksheets A4](A4/QK15_Problems_en.pdf) · [Worked solutions A4](A4/QK15_Solutions_en.pdf) · [Discussion A4](A4/QK15_Discussion_en.pdf)

Le cinque attività guidate G01–G05 e i dieci esperimenti L01–L10 seguono i quaderni QK01–QK10. Le due lingue hanno la stessa numerazione. Dall’indice a pagina 2 scegli il codice della traccia, poi apri il notebook corrispondente. **Consegna** riunisce i materiali richiesti e le due domande. Nel soluzionario **Risposte** apre la discussione e **Svolgimento** ritorna ai calcoli della stessa attività.

Per assegnare i problemi distribuisci i PDF delle tracce e lo ZIP dei notebook da completare. Il soluzionario e i notebook commentati sono separati.

| Codice | Attività | Problemi | Svolgimento | Risposte | Passaggi |
| --- | --- | ---: | ---: | ---: | ---: |
| G01 | Dalle porte alle probabilità | 4–6 | 4–7 | 55 | 5 |
| G02 | Tabella della CNOT e stato di Bell | 7–9 | 8–11 | 56 | 5 |
| G03 | Calcolo reversibile e ripristino | 10–12 | 12–15 | 57 | 5 |
| G04 | Dal problema di Deutsch a Deutsch–Jozsa | 13–15 | 16–18 | 58 | 5 |
| G05 | Stringa nascosta e vincoli su GF(2) | 16–18 | 19–21 | 59 | 5 |
| L01 | Ordine delle porte: un test di interferenza | 19–21 | 22–24 | 60 | 4 |
| L02 | Interferometro a fase variabile | 22–24 | 25–27 | 61 | 4 |
| L03 | Direzione della CNOT e correlazioni | 25–27 | 28–30 | 62 | 4 |
| L04 | Uncompute e fase | 28–30 | 31–34 | 63 | 4 |
| L05 | Compilazione: costo e correttezza | 31–33 | 35–38 | 64 | 5 |
| L06 | Deutsch: catalogo dei quattro oracoli | 34–36 | 39–41 | 65 | 4 |
| L07 | Deutsch–Jozsa: funzione lineare e non lineare | 37–39 | 42–44 | 66 | 5 |
| L08 | Bernstein–Vazirani: tutte le stringhe | 40–42 | 45–47 | 67 | 4 |
| L09 | Simon a due bit: periodi e campioni | 43–45 | 48–50 | 68 | 4 |
| L10 | Simon a tre bit: rango e recupero del periodo | 46–48 | 51–54 | 69 | 5 |

## Esecuzione locale

Estrai uno ZIP in una cartella dedicata e installa le dipendenze in un ambiente Python separato con `python -m pip install -r requirements.txt`. Apri un notebook alla volta con Jupyter o VS Code. Per una prova riproducibile, le [verifiche](VERIFICA.md) riportano le versioni usate. I file conservano le celle, i commenti e le stampe dei notebook italiani. Le aggiunte in inglese illustrano i passaggi da svolgere o i controlli da eseguire.

I nuovi archivi con suffisso `_en.zip` contengono i notebook interamente in inglese. Per distribuire solo le tracce usa [l’archivio per gli studenti](QK15_Problemi_Notebook_en.zip). I file inglesi mantengono i nomi delle funzioni richiamate nelle schede A4.

## English

Page 2 links to all activities. The same page numbers apply to both languages. In the table, the last four columns give the worksheet pages, solution pages, discussion page, and number of tasks. Use **Submission** to find the required work and questions. In the solutions, **Answers** opens the discussion and **Solution** returns to the calculations.

Extract the notebook archive and install its requirements in a dedicated Python environment with `python -m pip install -r requirements.txt`. Open each notebook with a fresh kernel. Choose the `_en.zip` archives for English explanations, comments and output labels. The two original archives still contain the Italian cells and their English guidance. The [English index](Notebooks_EN/) pairs every notebook with its worksheet and solution.

To rebuild the English archives after editing a notebook, run `python Slide/QK15/notebook_en.py --build` from the repository root. Omit `--build` to check that both archives match the individual files.

## Fonti e compilazione

[Problemi A4](../../Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Problemi/PDF/Raccolta_completa.pdf) · [Soluzioni A4](../../Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/Soluzionario_completo.pdf) · [Appendice A4](../../Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/Appendice_domande.pdf) · [Matrice delle 68 richieste](../../Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/VERIFICA_COPERTURA.md)

[Sorgente problemi IT](../../Sorgenti/QK15_Problemi.tex) · [Problems EN](../../Sorgenti/QK15_Problemi_en.tex) · [Sorgente soluzioni IT](../../Sorgenti/QK15_Soluzioni.tex) · [Solutions EN](../../Sorgenti/QK15_Soluzioni_en.tex)

Dalla radice della repository, con XeLaTeX e PyMuPDF installati, esegui i due comandi seguenti.

```sh
python strumenti/compila.py --qk15 tutto --lingua tutte
python Slide/QK15/verifica.py
```
