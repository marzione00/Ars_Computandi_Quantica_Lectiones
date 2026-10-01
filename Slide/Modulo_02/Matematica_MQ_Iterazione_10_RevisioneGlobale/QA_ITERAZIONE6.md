# QA — Iterazione 6, Capitolo 5

## Controlli editoriali
- 10 esercizi `MQ5.01`–`MQ5.10` presenti.
- Diagrammi TikZ/strutturali integrati in tutti i passaggi nei quali aggiungono interpretazione geometrica o dinamica.
- Nessun riferimento LaTeX non risolto nel log finale.
- Nessun warning `Overfull` o `Underfull` nel log finale del capitolo e del volume progressivo.
- Preflight PDF superato: file apribili, non cifrati, contenuto testuale nativo.
- Controllo visivo effettuato sulle 40 pagine renderizzate del capitolo autonomo.
- Verificati in particolare i diagrammi di shear, decomposizione spettrale, oscillazioni di popolazione, fasori e Hamiltoniana orientata.

## Controlli matematici indipendenti
I risultati chiave sono stati ricontrollati con algebra simbolica indipendente:
- MQ5.01: `p(A)=diag(0,5)` per `p(x)=x^3-2x+1` e `A=diag(1,2)`.
- MQ5.02: `N^2=0`, `exp(tN)=I+tN` e legge di composizione esatta.
- MQ5.03: `sin^2(A)+cos^2(A)=I` per `A=diag(0,pi/2)`.
- MQ5.04: unitarietà di `exp(i theta sigma_x)`.
- MQ5.05: `(sin(alpha)sigma_x+cos(alpha)sigma_z)^2=I` e equivalenza fra formula di serie e forma spettrale.
- MQ5.06: formula chiusa di `exp(tA)` per `A=[[2,1],[1,2]]` e derivata in `t=0` uguale ad `A`.
- MQ5.07: quadrato della radice positiva ricostruisce `A=3I+sigma_x`.
- MQ5.08: unitarietà e probabilità complementari `cos^2(Omega t)`, `sin^2(Omega t)`.
- MQ5.09: `P_+(t)+P_-(t)=1` e dipendenza dalla sola fase relativa `Delta E t/hbar`.
- MQ5.10: `M^2=I`, unitarietà di `U(t)` e `P_0(t)+P_1(t)=1` con `P_1=sin^2(theta) sin^2(omega t/2)`.
