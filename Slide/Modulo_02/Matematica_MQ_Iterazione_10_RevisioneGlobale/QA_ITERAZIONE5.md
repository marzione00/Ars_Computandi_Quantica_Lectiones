# QA — Iterazione 5, Capitolo 4

## Controlli editoriali
- 15 esercizi `MQ4.01`–`MQ4.15` presenti.
- 15 diagrammi TikZ interni agli esercizi, oltre ai diagrammi di apertura/chiusura capitolo.
- Nessun riferimento LaTeX non risolto.
- Nessun warning `Overfull` o `Underfull` nel log finale del capitolo.
- Preflight PDF superato: file apribile, non cifrato, contenuto testuale nativo.
- Controllo visivo effettuato sulle 64 pagine renderizzate; rifinito il diagramma finale di MQ4.15 per evitare sovrapposizioni e rappresentare correttamente l'angolo rispetto all'asse z.

## Controlli matematici indipendenti
I risultati chiave sono stati ricontrollati con algebra simbolica indipendente:
- MQ4.01: spettro `2,3`, traccia `5`, determinante `6`.
- MQ4.02: spettro `1,3`, autovettori ortogonali lungo `(1,-1)` e `(1,1)`.
- MQ4.04: spettro di `sigma_y` pari a `±1` e autovettori complessi corretti a fattore di fase vicino.
- MQ4.05: spettro `1,3` e ortogonalità hermitiana.
- MQ4.06: `U^T A U = diag(5,0)` e `U^T U=I`.
- MQ4.07: spettro `1,4` e prodotto hermitiano nullo tra gli autovettori scelti.
- MQ4.09: `A=3P_+ + P_-`, `P_+P_-=0`.
- MQ4.10: `U^† sigma_x U=diag(1,-1)` e coincidenza fra azione diretta e via base propria.
- MQ4.12: energie `E0±V`.
- MQ4.13: `(b·sigma)^2=|b|^2 I` e spettro `a±|b|`.
- MQ4.14: coefficienti `(1±i)/2`, ricostruzione dello stato e valore `psi^†Apsi=2`.
- MQ4.15: `M^2=I`, verifica simbolica degli autovettori di metà angolo e dei proiettori `P_±=(I±M)/2`.
