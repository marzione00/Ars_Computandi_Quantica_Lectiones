# Matrice di copertura — QK15

Confronto delle **68 richieste operative** delle 15 tracce originali con le soluzioni LaTeX/PDF e i notebook. Le **30 domande di discussione** sono riprodotte e risolte nell’appendice del soluzionario.

**Nota sulla verifica.** La copertura indica dove si trova lo svolgimento. I risultati teorici sono controllati con calcoli NumPy e con una simulazione NumPy indipendente; la prova di compatibilità col runtime Qiskit ufficiale resta necessaria prima della distribuzione.

## G01 — 5 richieste

| Richiesta della traccia | Presente in |
|---|---|
| Matrici H,Z e vettori $H|0\rangle,ZH|0\rangle$ | PDF: Matrici, ampiezze e interferenza; notebook: NumPy |
| Probabilità dei due stati | PDF: Probabilità; notebook: calcolo dei moduli quadri |
| Hadamard finale e verifica con NumPy | PDF: Hadamard finale; notebook: `np.allclose` |
| Quattro circuiti e 32/256 shot | PDF: Circuiti e conteggi; notebook: due campionamenti per circuito |
| Tabella teoria/misure e interpretazione | PDF: Tabella ampiezze/probabilità; notebook: tabella con esiti simulati |

## G02 — 5 richieste

| Richiesta della traccia | Presente in |
|---|---|
| Convenzione bit e regola XOR | PDF: tabella CNOT; notebook: tavola |
| Quattro righe e matrice $4\times4$ | PDF: matrice completa; notebook: `C` |
| $C^2=I$ e quattro ingressi Qiskit | PDF: identità; notebook: `np.allclose`, preparazioni |
| Bell con stati intermedi e probabilità | PDF: evoluzione ket; notebook: `ampiezze` dopo ogni porta |
| 256 shot, condizionata e stato anticorrelato | PDF: probabilità condizionate; notebook: istogrammi, stima empirica |

## G03 — 5 richieste

| Richiesta della traccia | Presente in |
|---|---|
| Tabella Toffoli con ausiliario inizialmente zero | PDF: tavola $t=0$; notebook: matrice NumPy |
| Stato dopo Hadamard sui controlli | PDF: $|\psi_0\rangle$; notebook: stato iniziale |
| Tre trasformazioni CCX,Z,CCX | PDF: quattro stati intermedi; notebook: prodotti T-Z-T |
| Ripristino e riferimento CP(pi) | PDF: fase controllata; notebook: confronto Statevector e Operator |
| Senza uncompute: marginale ausiliario | PDF: probabilità $1/4$ vs 0; notebook: campionamenti |

## G04 — 5 richieste

| Richiesta della traccia | Presente in |
|---|---|
| Tabelle di Deutsch e definizione dell’oracolo | PDF: tavola a un bit; notebook: funzioni |
| Preparazione del bersaglio e dell’ingresso | PDF: phase kickback; notebook: x/h/cx |
| Misura q1 con 128 shot | PDF: previsione 0/1; notebook: `tabella` |
| Deutsch--Jozsa costante e XOR | PDF: quattro valori $f(a,b)$; notebook: circuiti q2,q1,q0 |
| Tabella classe/misura/decisione | PDF: tabella riassuntiva; notebook: confronto stampato |

## G05 — 5 richieste

| Richiesta della traccia | Presente in |
|---|---|
| BV s=101 e tabella otto ingressi | PDF: tabella f_s; notebook: prodotti modulo 2 |
| Oracolo BV, bersaglio meno e misura A | PDF: registro e oracolo; notebook: CNOT e 128 shot |
| Collisioni Simon a 2 bit | PDF: coppie; notebook: tavola |
| Vincoli da 128 misure del registro A | PDF: equazioni y.s=0; notebook: misure |
| Candidati e caso di sola parola nulla | PDF: filtro; notebook: esperimento di insufficienza |

## L01 — 4 richieste

| Richiesta della traccia | Presente in |
|---|---|
| Ipotesi su HX e XH | PDF: stati +/-; notebook: vettori |
| Entrambi i circuiti, 64 e 512 shot | PDF: tabella previsione; notebook: 4 distribuzioni |
| Hadamard finale e differenza osservabile | PDF: HHX/HXH; notebook: esiti |
| Tabella e verifica NumPy | PDF: tabella quattro sequenze; notebook: prodotti indipendenti |

## L02 — 4 richieste

| Richiesta della traccia | Presente in |
|---|---|
| Calcolo ampiezza con matrice P(phi) | PDF: derivazione sin^2; notebook: teoria |
| Circuiti con quattro angoli | PDF: tabella valori; notebook: `p(phi,0)` |
| 256 e 1024 shot vs teoria | PDF: medie e deviazioni; notebook: confronto frequenze |
| Grafico teoria/osservato | PDF: interpretazione; notebook: curva e scatter |

## L03 — 4 richieste

| Richiesta della traccia | Presente in |
|---|---|
| Tavole CNOT nei due versi | PDF: due tavole; notebook: quattro ingressi ciascuno |
| Bell e variante anticorrelata | PDF: vettori; notebook: circuiti |
| 256 shot, marginali e condizionate | PDF: formule; notebook: valori campionari e grafici |
| Discussione entanglement | PDF: criterio stati puri e limite dati Z; notebook: determinante |

## L04 — 4 richieste

| Richiesta della traccia | Presente in |
|---|---|
| Ipotesi marginale dopo prima CCX | PDF: calcolo 1/4; notebook: stato intermedio |
| Stati con e senza uncompute | PDF: vettori; notebook: `ampiezze` |
| Circuito CP(pi) | PDF: fase -1 nel ramo 11; notebook: riferimento |
| Verifica completa e commento segni | PDF: confronto ket; notebook: `np.allclose` |

## L05 — 5 richieste

| Richiesta della traccia | Presente in |
|---|---|
| Circuito logico a tre qubit | PDF: stati intermedi; notebook: diagramma |
| Transpile base u,cx e topologia lineare | PDF: effetto del routing; notebook: `transpile` |
| Livelli 0/3, SWAP e layout | PDF: parametri dipendenti dal compilatore; notebook: metriche e layout |
| Confronto Operator con layout | PDF: criterio unitario; notebook: `Operator.from_circuit`, `.equiv` |
| Distribuzione su 000 e differenza fra controlli | PDF: P(000)=P(111)=1/2; notebook: due campioni |

## L06 — 4 richieste

| Richiesta della traccia | Presente in |
|---|---|
| Tabelle f0,f1,f2,f3 | PDF: quattro tabelle in una; notebook: confronto |
| Quattro oracoli | PDF: X, CX o identità; notebook: costruzione |
| Bersaglio meno, H finale, 128 shot | PDF: fase dei rami; notebook: campionamenti |
| Tabella XOR classe e spiegazione fase | PDF: risultati esatti; notebook: confronto fasi |

## L07 — 5 richieste

| Richiesta della traccia | Presente in |
|---|---|
| Due funzioni a tre bit | PDF: definizioni; notebook: funzione classica |
| Entrambe bilanciate | PDF: tabella 8 ingressi; notebook: 4 zeri e 4 uni |
| Oracoli CX e CCX | PDF: gate list; notebook: circuiti |
| Hadamard e 256 shot di A | PDF: somme di interferenza; notebook: distribuzioni |
| Parole osservabili e promessa | PDF: supporto e p(000)=0; notebook: Walsh e test |

## L08 — 4 richieste

| Richiesta della traccia | Presente in |
|---|---|
| Funzione per costruire oracle(s) | PDF: definizione f_s; notebook: `crea_oracolo` |
| Procedura cieca senza leggere s | PDF: modello teorico; notebook: `interroga(oracle)` |
| Otto stringhe, 1 e 128 shot | PDF: tabella completa; notebook: loop automatico |
| Check ricostruzione e bit a sinistra | PDF: convenzione; notebook: assert e stampa mappa |

## L09 — 4 richieste

| Richiesta della traccia | Presente in |
|---|---|
| Due funzioni, collisioni e periodi | PDF: tabelle e coppie; notebook: gruppi |
| Simon misura solo A per 128 shot | PDF: registri; notebook: tabella e istogrammi |
| Parole ammesse e vincoli | PDF: y.s=0; notebook: controlli dot2 |
| Enumera candidati, anche un solo esito | PDF: filtri; notebook: singolo shot e caso 00 |

## L10 — 5 richieste

| Richiesta della traccia | Presente in |
|---|---|
| Due oracoli 2-a-1 di periodi 101/110 | PDF: funzioni; notebook: costruzione |
| Quattro coppie per oracolo | PDF: tabelle e collisioni; notebook: assert XOR |
| Simon A e distribuzioni 256 shot | PDF: supporto e 64 attesi; notebook: `campiona` |
| Matrice e eliminazione GF(2) | PDF: due sistemi e soluzioni; notebook: XOR su righe misurate |
| Una sola misura non nulla vs tutte | PDF: 3 candidati vs 1; notebook: verifica rango e filtri |

## Esito dei controlli

- 15 file sorgente LaTeX individuali e 15 PDF compilati senza errori.
- 1 fascicolo unico LaTeX/PDF con indice e appendice che risponde alle 30 domande.
- 15 notebook validati nel formato e compilati sintatticamente.
- Le asserzioni di tutti i 15 notebook sono state eseguite in un ambiente di controllo NumPy che riproduce idealmente le porte usate; non è una verifica su Qiskit installato.
- I conteggi non deterministici sono lasciati alle esecuzioni reali dei notebook; nei PDF compaiono solo medie e probabilità teoriche.
- Il routing e la profondità di L05 dipendono dal compilatore e non sono precompilati o inventati.
