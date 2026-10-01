# QA - Iterazione 10: revisione matematica globale

## Esito sintetico

- 8 capitoli completi.
- 92 esercizi svolti.
- 92/92 esercizi con struttura didattica completa: Obiettivo, Prerequisiti, Richiamo teorico, Strategia, Percorso guidato, Svolgimento, Controllo, Errore da evitare, Collegamento MQ.
- 92/92 esercizi con almeno un diagramma TikZ; 94 richiami a figure negli esercizi.
- Nessuna etichetta LaTeX duplicata.
- Nessun riferimento indefinito nella compilazione finale.
- Nessun warning `Overfull` o `Underfull` nella compilazione finale.
- Batteria simbolica globale: 42/42 controlli superati.
- PDF finale: 389 pagine, apribile, non cifrato, testo nativo.

## Correzioni matematiche e concettuali introdotte

1. **Diagonalizzazione generale vs unitaria**
   - Corretto il passaggio sulle funzioni di matrici: per una matrice genericamente diagonalizzabile si usa `A=SDS^{-1}` e `f(A)=Sf(D)S^{-1}`.
   - La forma `A=UDU^dagger` viene ora riservata al caso unitariamente diagonalizzabile, in particolare alle matrici hermitiane.

2. **Funzioni di matrici e autovettori**
   - Precisato che ogni autovettore di `A` resta autovettore di `f(A)`, ma gli autospazi di `f(A)` possono ampliarsi quando `f` identifica autovalori distinti.

3. **Uso anticipato della notazione ket**
   - Inserita una nota esplicita nel Capitolo 5: nei problemi dinamici finali il ket e' soltanto un'abbreviazione del vettore colonna; la notazione di Dirac viene formalizzata nel Capitolo 6.

4. **Ket e stato fisico**
   - Corretto il linguaggio geometrico: il ket e' un vettore; per uno stato puro normalizzato, vettori che differiscono per una fase globale rappresentano lo stesso raggio fisico.

5. **Separabilita' a due qubit**
   - Precisato il criterio `det C_psi=0` per stati puri non nulli di due qubit.

6. **Relazione di indeterminazione e quadro di Heisenberg**
   - Esplicitate le ipotesi di stato normalizzato e operatori hermitiani nel formulario.
   - Precisato che `A_H(t)=U^dagger A U` e' scritto nella forma usata nel volume per operatori senza dipendenza temporale esplicita.

7. **Perimetro del corso**
   - Eliminata la formulazione troppo ampia secondo cui il volume coprirebbe tutta la matematica di MQ1.
   - Il volume dichiara ora correttamente di coprire il nucleo algebrico finito-dimensionale; analisi, Fourier, equazioni differenziali e operatori differenziali restano prerequisiti esterni.

8. **Uniformita' terminologica**
   - Corretto `Parseval/completeness` in `Parseval e relazione di completezza`.
   - Corretto il titolo di MQ4.04 in `Autovettori complessi di sigma_y`.
   - Resa piu' precisa la frase sull'ortogonalita' e distinguibilita' quantistica.

9. **Rinforzo grafico**
   - MQ3.05, unico esercizio privo di figura, ora include un diagramma TikZ della decomposizione `M=H+iG`.

## Convenzioni globali aggiunte

Il volume contiene ora una sezione iniziale dedicata a:

- prodotto scalare con convenzione fisica;
- significato di `*`, `T`, `dagger`;
- identita' `I`/`I_n`;
- uso di `H`, `U`, `Delta A`, `otimes`;
- introduzione formale della notazione di Dirac;
- mappa dei prerequisiti fra gli otto capitoli;
- distinzione fra anticipazioni fisiche e risultati matematici.

## QA simbolico globale

Il file `qa_globale.py` ricontrolla indipendentemente identita' chiave degli otto capitoli: coniugazione/interferenza, prodotto hermitiano e Parseval, algebra di Pauli, decomposizione spettrale, esponenziali di matrici, proiettori, stati di Bell e correlazioni.

Esito: **42/42 PASS**. Il dettaglio e' salvato in `QA_GLOBALE_SIMBOLICO.txt`.

## QA PDF

Preflight finale:

- Pages: 389
- Encrypted: False
- Openable: True
- Likely scanned: False
- XFA: False

Sono state renderizzate e controllate le pagine interessate dalle modifiche globali: front matter, nuova mappa dei prerequisiti, MQ3.05, raccordo Capitoli 4-5, notazione anticipata del Capitolo 5, apertura Capitoli 6-8 e chiusura del volume.
