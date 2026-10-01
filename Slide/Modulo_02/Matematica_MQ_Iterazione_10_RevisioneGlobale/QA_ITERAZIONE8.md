# QA - Iterazione 8, Capitolo 7

## Controllo matematico indipendente

Sono stati ricontrollati con algebra simbolica o calcolo matriciale indipendente:

- `MQ7.01`: prodotto tensoriale `(1,i)^T tensor (2,-1)^T = (2,-1,2i,-i)^T` e norma quadrata `10`;
- `MQ7.03`: costruzione a blocchi di `A tensor B` e azione su `|01>`;
- `MQ7.04`: proprieta' del prodotto misto e commutatore nullo fra operatori locali su fattori distinti;
- `MQ7.05`: matrici `sigma_x tensor I` e `I tensor sigma_x` e relative permutazioni della base;
- `MQ7.06`: normalizzazione dello stato prodotto e determinante nullo della matrice dei coefficienti;
- `MQ7.07` e `MQ7.08`: determinanti `0` e `1/2` nei casi separabile e Bell;
- `MQ7.09`: azione di `sigma_z tensor sigma_z` sugli stati `Phi+` e `Psi+` con autovalori `+1` e `-1`;
- `MQ7.10`: ortonormalita' della base di Bell e verifica `U_Bell^dagger U_Bell = I_4`;
- `MQ7.11`: `det C(theta) = cos(theta) sin(theta) = (1/2) sin(2 theta)`;
- `MQ7.12`: `H tensor I`, azione della CNOT, `CNOT^2 = I_4` e generazione di `Phi+` a partire da `|00>`.

## Controllo LaTeX/PDF

- Capitolo 7: 47 pagine.
- Volume progressivo Capitoli 1--7: 334 pagine.
- Nessun `Overfull` o `Underfull` nei log finali del Capitolo 7 e del volume progressivo.
- Nessun riferimento indefinito dopo i passaggi finali di compilazione.
- Preflight PDF: file apribili, non cifrati, testo vettoriale, formato B5 invariato.
- Controllo visivo eseguito sui render del capitolo e sulle pagine di transizione Capitolo 6 -> Capitolo 7 del volume progressivo.

## Scelte didattiche

Il capitolo non introduce matrici densita' o traccia parziale. L'obiettivo resta la padronanza del prodotto tensoriale per stati puri, operatori locali, separabilita' e primi stati entangled, preparando il Capitolo 8 sugli operatori in notazione bra-ket.
