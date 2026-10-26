# Trascrizioni delle esecuzioni

Ambiente: Python 3.12.14, Qiskit 2.5.0, Aer 0.17.2.

## E01. Otto esecuzioni dello stesso circuito

```text
$ python esempi/E01_primo_circuito.py
Conteggi: {'1': 8}
```

La chiave 1 identifica il bit misurato. Il valore 8 conta le esecuzioni che hanno prodotto quel bit. Nel modello ideale la preparazione è deterministica, perciò non compaiono altri esiti.

## E02. La parità di una lista

```text
$ python esempi/E02_parita_classica.py
Dati: [1, 0, 1, 1]
Parita: 1
```

Tre elementi della lista valgono uno, quindi la parità è dispari. L’accumulatore cambia valore per ogni uno incontrato e resta invariato quando incontra uno zero.

## E03. Una descrizione ancora da eseguire

```text
$ python esempi/E03_istruzioni.py
Qubit: 1
Bit classici: 1
Istruzioni: ['h', 'measure']
```

L’output elenca h e measure, insieme al numero di qubit e bit classici. Non contiene ancora un bit misurato: il programma non ha chiamato alcun esecutore.

## E04. Tre inversioni consecutive

```text
$ python esempi/E04_ciclo_costruzione.py
Porte X inserite: 3
Conteggi: {'1': 64}
```

Le tre porte compaiono nel circuito originale. Due inversioni si annullano, mentre la terza porta prepara uno. Il compilatore può semplificare la sequenza conservandone il comportamento.

## E05. Il ramo scelto da Python

```text
$ python esempi/E05_scelta_python.py
Scelta Python: True
Conteggi: {'1': 64}
```

Con prepara_uno uguale a True, Python inserisce X e la misura restituisce sempre uno. Con False il circuito conserverebbe soltanto la misura e restituirebbe sempre zero.

## E06. Lo stesso contratto per due ingressi

```text
$ python esempi/E06_funzione_costruttrice.py
Ingresso 0: {'0': 8}
Ingresso 1: {'1': 8}
```

Per entrambi i valori ammessi in ingresso, il bit misurato coincide con il valore passato a prepara. Ogni gruppo di otto esecuzioni riguarda un circuito costruito appositamente.

## E07. Un esito deterministico

```text
$ python esempi/E07_misura_zero.py
Conteggi: {'0': 64}
```

Tutte le sessantaquattro esecuzioni restituiscono zero. Il numero di ripetizioni modifica il conteggio, mentre la probabilità dell’esito resta uno nel modello ideale usato qui.

## E08. La misura dello stato uno

```text
$ python esempi/E08_misura_uno.py
Conteggi: {'1': 64}
```

La chiave 1 raccoglie tutte le esecuzioni. La misura distingue perfettamente zero e uno nel simulatore ideale; eventuali errori di preparazione o lettura richiederebbero un modello diverso.

## E09. Un campione di sessantaquattro esecuzioni

```text
$ python esempi/E09_hadamard_conteggi.py
Conteggi: {'0': 37, '1': 27}
Frequenza di uno: 0.422
```

I conteggi possono differire anche se le probabilità teoriche sono uguali. La frequenza è una stima ottenuta dal campione. Il seed rende riproducibile questa simulazione nell’ambiente indicato.

## E10. La seconda misura conferma la prima

```text
$ python esempi/E10_due_misure.py
Conteggi: {'00': 37, '11': 27}
```

Compaiono soltanto 00 e 11 perché le due misure concordano. Le stringhe riportano c1 a sinistra e c0 a destra: in questo esempio leggiamo prima il risultato della seconda misura.

## E11. Una nuova preparazione nello stesso circuito

```text
$ python esempi/E11_reset_dopo_misura.py
Conteggi: {'00': 30, '01': 34}
```

Il bit a sinistra è sempre zero perché proviene dalla misura successiva al reset. Il bit a destra conserva l’esito casuale precedente. Il reset non cancella quel dato classico.

## E12. Tre preparazioni con Ry

```text
$ python esempi/E12_rotazioni_ry.py
theta=0: P(1)=0.00, uno=0/64
theta=pi/2: P(1)=0.50, uno=27/64
theta=pi: P(1)=1.00, uno=64/64
```

Gli angoli zero e pi producono esiti deterministici. Per pi/2, la probabilità di uno è un mezzo e il conteggio fluttua. L’angolo entra nella preparazione, mentre il seed riguarda il campionamento.

## E13. L’interferenza ripristina lo stato iniziale

```text
$ python esempi/E13_due_hadamard.py
Conteggi: {'0': 64}
```

Il risultato torna deterministico: tutte le esecuzioni restituiscono zero. Fra le due porte il qubit era in sovrapposizione; la seconda porta ha fatto interferire le ampiezze.

## E14. La sequenza H-Z-H prepara uno

```text
$ python esempi/E14_fase_relativa.py
Conteggi: {'1': 64}
```

La misura finale restituisce sempre uno. Il cambiamento di fase relativa, invisibile a una misura Z immediata, modifica l’interferenza prodotta dalla seconda Hadamard.

## E15. Due sequenze distinguibili nella base X

```text
$ python esempi/E15_ordine_x_h.py
X poi H: {'1': 64}
H poi X: {'0': 64}
```

La lettura distingue le due preparazioni senza ambiguità. X poi H prepara meno, mentre H poi X prepara più. La porta finale appartiene alla misura nella base X.

## E16. La base X distingue gli stati più e meno

```text
$ python esempi/E16_base_x.py
Stato +, misura X: {'0': 64}
Stato -, misura X: {'1': 64}
```

Il bit zero identifica più e il bit uno identifica meno. Sono le etichette classiche dei due esiti della misura X; l’esito della misura viene memorizzato come bit nel registro classico.

## E17. La misura intermedia cambia le statistiche

```text
$ python esempi/E17_misura_intermedia.py
Conteggi: {'00': 12, '01': 15, '10': 18, '11': 19}
```

La misura intermedia proietta il qubit in zero oppure uno. La seconda H dà quindi probabilità uguali ai due esiti finali. La sequenza complessiva non coincide più con H al quadrato.

## E18. La stringa 011 descrive c₂c₁c₀

```text
$ python esempi/E18_ordine_bit.py
Lista [q0, q1, q2]: [1, 1, 0]
Conteggi c2c1c0: {'011': 64}
```

Le 64 esecuzioni restituiscono 011. Il primo carattere è c2, che vale zero. L'ordine dei caratteri cambia la lettura del dato, senza cambiare lo stato preparato.

## E19. La stessa preparazione, due scritture diverse

```text
$ python esempi/E19_mappa_misure.py
diretta: {'01': 64}
scambiata: {'10': 64}
```

01 e 10 sono entrambi corretti: nel primo circuito c0 riceve il valore uno, nel secondo lo riceve c1. La stringa va interpretata insieme alla mappatura dichiarata da measure.

## E20. La tabella completa sui quattro ingressi

```text
$ python esempi/E20_tabella_cnot.py
q1q0=00  c1c0=00
q1q0=01  c1c0=11
q1q0=10  c1c0=10
q1q0=11  c1c0=01
```

Gli ingressi 01 e 11 si scambiano. In entrambi q0 vale uno, quindi cambia q1. Gli altri due ingressi restano invariati: il controllo conserva il proprio valore in tutti i casi.

## E21. Esiti casuali, valori concordi

```text
$ python esempi/E21_bell_z.py
Base Z, 64 esecuzioni: {'00': 38, '11': 26}
Bit uguali: 64/64
```

Il campione contiene soltanto 00 e 11. Le frequenze dei due esiti possono differire, mentre l'uguaglianza dei bit vale in ogni esecuzione. Questa sola misura non distingue Bell da una miscela classica.

## E22. Le correlazioni sopravvivono al cambio di base

```text
$ python esempi/E22_bell_x.py
Base X, 64 esecuzioni: {'00': 38, '11': 26}
0 identifica +; 1 identifica -
```

Anche nella base X compaiono soltanto esiti concordi: due segni più oppure due segni meno. I bit 0 e 1 codificano questi esiti, che vanno interpretati nella base scelta.

## E23. La base X rivela la differenza

```text
$ python esempi/E23_bell_e_miscela.py
Bell, Z: {'00': 0.5, '11': 0.5}
Miscela, Z: {'00': 0.5, '11': 0.5}
Bell, X: {'00': 0.5, '11': 0.5}
Miscela, X: {'00': 0.25, '01': 0.25, '10': 0.25, '11': 0.25}
```

Nella base Z, Bell e la miscela danno le stesse probabilità. In X la miscela ammette anche 01 e 10, ciascuno con probabilità 1/4, mentre Bell conserva esiti concordi. Le probabilità stampate derivano dal modello, senza campionamento.

## E24. L'assegnazione conserva l'identità dell'oggetto

```text
$ python esempi/E24_alias_e_copia.py
a e b sono lo stesso oggetto: True
a e copia sono lo stesso oggetto: False
Porte in a: {'x': 1}
Porte in copia: {'x': 1, 'h': 1}
```

La X aggiunta tramite b compare anche in a. La H aggiunta alla copia rimane soltanto lì. La copia duplica una descrizione classica del circuito: non realizza una copia dello stato di un qubit.

## E25. prepara restituisce un circuito senza misure

```text
$ python esempi/E25_funzione_costruttrice.py
Lista q0, q1, q2: [0, 1, 1]
Risultato c2c1c0: {'110': 64}
```

La lista [0, 1, 1] porta al risultato 110, letto come c2c1c0. La funzione non misura né avvia il simulatore: il chiamante aggiunge questi passaggi dopo avere ottenuto il circuito.

## E26. compose: nuovo circuito o modifica di base

```text
$ python esempi/E26_compose.py
Istruzioni: base, composto = 1 2
Ritorno di compose(inplace=True): None
H, Z, H: {'1': 64}
```

La prima composizione lascia una istruzione in base e ne produce due in composto. La seconda modifica base e restituisce None. Aggiungendo H alla sequenza H, Z otteniamo sempre il risultato 1.

## E27. La composizione restituisce lo stato iniziale

```text
$ python esempi/E27_circuito_inverso.py
U seguita da U inversa: {'0': 64}
Matrice complessiva uguale a I: True
```

Il circuito restituisce sempre 0. Il confronto della matrice complessiva con I controlla inoltre l'identità dell'operatore su tutti gli ingressi, entro le tolleranze numeriche di np.allclose.

## E28. Il controllo resta coerente

```text
$ python esempi/E28_porta_controllata.py
Porta U controllata: {'00': 38, '11': 26}
Qubit della porta: 2
```

La porta controllata occupa due qubit. Con U=X, controllo in |+> e bersaglio in |0>, l'operazione prepara lo stato di Bell Phi+. Il costrutto non consulta un valore Python e non misura il controllo.

## E29. Le frequenze seguono l'angolo assegnato

```text
$ python esempi/E29_parametri.py
theta=0     P(1)=0.00  esiti 1=0/64
theta=pi/2  P(1)=0.50  esiti 1=27/64
theta=pi    P(1)=1.00  esiti 1=64/64
Parametri ancora liberi nel modello: 1
```

Gli estremi producono esiti deterministici. A pi/2 il valore teorico è 1/2, mentre il campione può discostarsene. Il modello conserva un parametro libero perché ogni assegnazione ha creato una copia.

## E30. Dopo la correzione, la misura scritta in c1 dà 0

```text
$ python esempi/E30_controllo_classico.py
Stringhe: c1 c0 (finale, prima misura)
{'00': 30, '01': 34}
Verifica: c1 = 0 in tutte le 64 esecuzioni
```

Il carattere a sinistra è sempre 0, perché rappresenta c1, la misura successiva alla correzione. Le due chiavi distinguono ciò che è accaduto prima, senza sovrascrivere c0.

## E31. Il reset cambia le correlazioni

```text
$ python esempi/E31_reset_locale.py
Stringhe: c1 c0 (misure di q1 e q0)
{'00': 30, '10': 34}
Verifica: q0 = 0; q1 può dare 0 oppure 1
```

Le chiavi 00 e 10 condividono lo zero a destra, associato a q0. Il reset locale prepara q0 in zero, ma lascia q1 in uno stato misto: non riporta l'intero registro all'ingresso.

## E32. Stesse probabilità nella base Z

```text
$ python esempi/E32_diagnostica_fase.py
Stato +: ampiezze [0.707, 0.707]
         P(0), P(1) = [0.5, 0.5]
Stato -: ampiezze [0.707, -0.707]
         P(0), P(1) = [0.5, 0.5]
Stati distinti anche a meno di una fase globale.
```

Il modulo delle ampiezze coincide, quindi anche le probabilità coincidono. Il segno relativo distingue però i due stati: una misura nella base X li separerebbe con certezza.

## E33. Fasi relative e limiti dei test sugli stati di base

```text
$ python esempi/E33_test_di_fase.py
Ingresso 0: Z² conserva=True, Z conserva=True
Ingresso 1: Z² conserva=True, Z conserva=True
Ingresso +: Z² conserva=True, Z conserva=False
```

La versione difettosa supera i test su 0 e 1, perché su ciascuno cambia al massimo una fase globale. L'ingresso + rivela l'errore: i suoi due contributi acquistano una fase relativa.

## E34. La trasformazione resta equivalente

```text
$ python esempi/E34_base_di_porte.py
Prima: {'cx': 1, 'h': 1, 'ry': 1, 't': 1}
Dopo:  {'cx': 1, 'rz': 6, 'sx': 3}
Profondità: 4 -> 10
Equivalenza a meno di fase globale: True
```

Il conteggio e la profondità cambiano perché una porta può richiedere più istruzioni nella base scelta. Il confronto degli operatori conferma l'equivalenza, a meno di una fase globale.

## E35. Gli stati cambiano posizione

```text
$ python esempi/E35_connettivita.py
Mappa iniziale: [0, 1, 2]
Mappa finale:   [1, 0, 2]
Porte CX: 1 -> 4
Equivalenza con layout: True
```

La CX logica diventa quattro CX: tre realizzano uno SWAP. La mappa finale indica dove si trova ciascuno stato logico; il confronto deve tenerne conto per verificare la stessa trasformazione.

## E36. Un BitArray per registro classico

```text
$ python esempi/E36_sampler_v2.py
Registro: esiti
Bit per esecuzione: 2
Numero di esecuzioni: 64
{'00': 31, '11': 33}
```

Il nome del registro identifica il campo esiti nel risultato. Il BitArray conserva i campioni; get_counts li aggrega. Questo esecutore non supporta le misure intermedie usate in precedenza.

## E37. L’aggiornamento del bersaglio: y XOR f(x)

```text
$ python esempi/E37_contratto_oracolo.py
x y | uscita x y
 0 0 |        0 0
 0 1 |        0 1
 1 0 |        1 1
 1 1 |        1 0
```

Le quattro righe verificano entrambi i valori di y. Se y vale uno, l’oracolo può portarlo a zero: la sua uscita è y XOR f(x), non una sovrascrittura con f(x).

## E38. Due applicazioni dell’oracolo danno l’identità

```text
$ python esempi/E38_oracolo_due_volte.py
Ingressi verificati: 8/8
Due chiamate: il registro torna all'ingresso.
```

Ogni ingresso torna invariato dopo due chiamate. Lo XOR con la stessa quantità si cancella, quindi questo oracolo coincide con la propria inversa.

## E39. Il trasferimento di fase produce l’esito 1

```text
$ python esempi/E39_fase_oracolo.py
Misura del dato: {'1': 64}
```

La misura del qubit d’ingresso restituisce 1 in tutte le ripetizioni. Il bersaglio resta nello stato meno e lo stato congiunto rimane fattorizzato.

## E40. Il dato conserva la fase, l’ausiliario torna a zero

```text
$ python esempi/E40_calcolo_e_cancellazione.py
Conteggi c2 c1 c0: {'011': 64}
Ausiliario q2 = 0; dati q1 q0 = 11.
```

La stringa 011 segue l’ordine c2 c1 c0: l’ausiliario vale zero e i due dati valgono uno. La cancellazione ha rimosso il dato temporaneo senza cancellare la fase già introdotta.

## E41. La proprietà cercata è una parità

```text
$ python esempi/E41_deutsch_problema.py
f(0) f(1) | XOR | classe
 0    0   |  0  | costante
 0    1   |  1  | bilanciata
 1    0   |  1  | bilanciata
 1    1   |  0  | costante
```

La colonna XOR contiene la risposta richiesta. Il confronto classico esatto usa due interrogazioni: dopo aver letto un solo valore, restano possibili entrambe le classi.

## E42. Verifica dei quattro oracoli sugli ingressi di base

```text
$ python esempi/E42_deutsch_oracoli.py
Tabella 00: 4 ingressi verificati
Tabella 01: 4 ingressi verificati
Tabella 10: 4 ingressi verificati
Tabella 11: 4 ingressi verificati
Totale: 16/16
```

Ogni oracolo supera quattro test, uno per ciascuna coppia (x,y). I due if del costruttore selezionano invece le porte X e CNOT da inserire nel circuito.

## E43. Un’unica interrogazione per esecuzione

```text
$ python esempi/E43_deutsch_risolutore.py
Tabella 00: {'0': 64}
Tabella 01: {'1': 64}
Tabella 10: {'1': 64}
Tabella 11: {'0': 64}
```

Zero identifica le due funzioni costanti, uno le due bilanciate. Ciascuna esecuzione interroga l’oracolo una volta. I 64 shot ripetono il test e non sono necessari alla risposta ideale.

## E44. Nessun trasferimento di fase con lo stato più

```text
$ python esempi/E44_deutsch_bersaglio.py
Bersaglio piu: {'0': 64}
Bersaglio meno: {'1': 64}
```

Con il bersaglio nello stato più compare zero anche per questa funzione bilanciata. Il circuito non la distingue da una costante, perché X lascia invariato lo stato più.

## E45. L’esito 00 per una funzione fuori promessa

```text
$ python esempi/E45_deutsch_jozsa.py
costante: {'00': 64}
parita: {'11': 64}
AND (fuori promessa): {'00': 19, '01': 17, '10': 9, '11': 19}
```

Costante e parità rispettano la promessa. AND la viola: può produrre 00 pur essendo non costante. Quel risultato perde il significato garantito dall’algoritmo quando manca l’ipotesi.

## E46. Per s=110 contribuiscono x2 e x1

```text
$ python esempi/E46_bv_parita_classica.py
x   f(x)
000   0
001   0
010   1
011   1
100   1
101   1
110   0
111   0
```

Ogni coppia di righe che differisce soltanto in x0 ha lo stesso risultato. La stampa usa l’ordine x2 x1 x0, coerente con la scrittura binaria dell’intero e con le misure successive.

## E47. Il bersaglio accumula i contributi selezionati

```text
$ python esempi/E47_bv_oracolo.py
Ingresso: y=1, x=101
Conteggi y x2 x1 x0: {'0101': 64}
Uscita:   y=0, x=101
```

Con s=110 e x=101, la parità vale uno. Il bersaglio inizialmente a uno passa quindi a zero, mentre il registro dati conserva 101. Il primo bit della stringa è proprio il bersaglio.

## E48. Il contratto vale anche per y uguale a uno

```text
$ python esempi/E48_bv_verifica_oracolo.py
Casi verificati: 16/16
Controllati x, y XOR f(x) e le ampiezze.
```

I sedici confronti verificano la trasformazione su una base dello spazio. Controllando le ampiezze, il test intercetta anche segni indesiderati che i soli conteggi in base Z nasconderebbero.

## E49. Una misura restituisce 110

```text
$ python esempi/E49_bv_risolutore.py
Conteggi: {'110': 1}
Stringa recuperata: 110
Interrogazioni all'oracolo: 1
```

Un solo shot restituisce la stringa 110 nel modello ideale. La conversione in intero conserva il significato dei bit perché le misure collegano qi a ci e la stampa presenta c2 c1 c0.

## E50. Otto istanze, lo stesso risolutore

```text
$ python esempi/E50_bv_tutti_i_segreti.py
Atteso 000, recuperato 000
Atteso 001, recuperato 001
Atteso 010, recuperato 010
Atteso 011, recuperato 011
Atteso 100, recuperato 100
Atteso 101, recuperato 101
Atteso 110, recuperato 110
Atteso 111, recuperato 111
Istanze verificate: 8/8
```

Ogni istanza usa un solo shot. La tabella evidenzia 000, senza CNOT, e 111, con tutti i controlli attivi. I casi 011 e 110 rilevano un’eventuale inversione dell’ordine dei bit.

## E51. Quattro vettori ortogonali a 101

```text
$ python esempi/E51_prodotto_binario.py
y = 000, y.s = 0
y = 010, y.s = 0
y = 101, y.s = 0
y = 111, y.s = 0
001 non soddisfa il vincolo
```

I vettori stampati soddisfano y0 XOR y2 = 0. Il campione y=000 produce l’equazione 0·s=0, vera per ogni candidato s: non elimina alcun periodo possibile.

## E52. Il rango cresce soltanto due volte

```text
$ python esempi/E52_rango_binario.py
111: indipendente, rango 1
000: ridondante, rango 1
111: ridondante, rango 1
101: indipendente, rango 2
Periodo compatibile non nullo: 101
```

Il campione nullo e la seconda occorrenza di 111 lasciano invariato il rango. Le due righe indipendenti bastano a determinare un solo periodo non nullo di tre bit.

## E53. La tabella contiene quattro coppie

```text
$ python esempi/E53_promessa_simon.py
f(000) = 000
f(001) = 001
f(010) = 010
f(011) = 011
f(100) = 001
f(101) = 000
f(110) = 011
f(111) = 010
Promessa verificata su 64 coppie
```

000 e 101 condividono l’uscita 000. Le altre collisioni rispettano lo stesso spostamento XOR. Il controllo sulle 64 coppie esclude collisioni aggiuntive, oltre a verificare quelle richieste.

## E54. Il test comprende tutti i valori dell’ausiliario

```text
$ python esempi/E54_oracolo_simon.py
64 ingressi (x, z): contratto verificato
Dati invariati; uscita aggiornata con XOR
```

Tutti i 64 ingressi di base (x,z) superano il controllo. La funzione classica ha collisioni, mentre la trasformazione congiunta conserva l’ingresso x e rimane reversibile.

## E55. La stringa misurata rappresenta un’equazione

```text
$ python esempi/E55_campione_simon.py
Stringa misurata c2c1c0: 010
Coefficienti [y0,y1,y2]: [0, 1, 0]
Il campione descrive una sola equazione
```

Qiskit restituisce la stringa di misura nell’ordine c2, c1, c0. L’elenco successivo segue invece gli indici crescenti. Il campione 010 impone s1 = 0, lasciando tre periodi non nulli possibili.

## E56. Otto misure non danno otto equazioni indipendenti

```text
$ python esempi/E56_raccolta_vincoli.py
1: 101, nuovo, rango 1
2: 010, nuovo, rango 2
3: 000, ridondante, rango 2
4: 111, ridondante, rango 2
5: 101, ridondante, rango 2
6: 000, ridondante, rango 2
7: 101, ridondante, rango 2
8: 000, ridondante, rango 2
Otto esecuzioni, 2 vincoli indipendenti
```

I primi due campioni del caso mostrato raggiungono rango 2. Gli altri non restringono ulteriormente lo spazio delle soluzioni. Il numero di esecuzioni resta otto, anche se ne bastavano meno.

## E57. Rango 2: ricostruzione del periodo 101

```text
$ python esempi/E57_risolutore_simon.py
Esecuzioni effettuate: 2 su un massimo di 16
Rango raggiunto: 2
Periodo ricostruito: 101
```

Con rango 2 rimane una variabile libera. La promessa di un periodo non nullo seleziona 101 fra le due soluzioni del sistema. Il limite di 16 tentativi non garantisce il successo per ogni campione.

## E58. Nessuna misura, nessun periodo dichiarato

```text
$ python esempi/E58_dati_insufficienti.py
Dati insufficienti
Rango: 0; richiesto: 2
Esecuzioni effettuate: 0
Nessun periodo dichiarato
```

Il programma termina regolarmente e dichiara l’insufficienza dei dati. Restituire 000 sarebbe scorretto: nel caso studiato il periodo nullo è escluso dalla promessa.

