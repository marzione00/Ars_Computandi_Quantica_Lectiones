# Modulo 15 · Comunicazione privata e quantistica

[Dispensa italiana](Modulo_15.pdf) · [English edition](Modulo_15_en.pdf) · [Sorgente italiano](../../Sorgenti/Modulo_15.tex) · [English source](../../Sorgenti/Modulo_15_en.tex)

Quando il canale cancella un qubit su quattro, Bob riceve in media 75 segnali su cento e l’ambiente riceve gli altri 25. Seguiamo dapprima un bit affidato alla parità di due lettere e calcoliamo quanta casualità occorre ad Alice per rendere quasi indistinguibili i messaggi all’uscita dell’ambiente. Quando al posto del bit inviamo metà di una coppia di Bell, dobbiamo conservare anche la fase relativa. Ricostruiamo lo stato con tre porte e stimiamo la fedeltà raggiungibile in mille usi.

When the channel erases one qubit in four, Bob receives 75 signals out of a hundred on average and the environment receives the other 25. We first follow a bit encoded in the parity of two letters and calculate how much randomness Alice needs to make messages nearly indistinguishable at the environment output. Sending half a Bell pair also requires preserving relative phase. We recover the state with three gates and estimate the fidelity achievable in a thousand uses.

| Capitolo | Chapter | Pagine / Pages |
| --- | --- | ---: |
| [Bob e ambiente](Modulo_15.pdf#page=2) | [Bob and the environment](Modulo_15_en.pdf#page=2) | 2–21 |
| [Messaggi privati](Modulo_15.pdf#page=22) | [Private messages](Modulo_15_en.pdf#page=22) | 22–42 |
| [Copertura](Modulo_15.pdf#page=43) | [Covering](Modulo_15_en.pdf#page=43) | 43–63 |
| [Capacità privata](Modulo_15.pdf#page=64) | [Private capacity](Modulo_15_en.pdf#page=64) | 64–84 |
| [Trasmissione quantistica](Modulo_15.pdf#page=85) | [Quantum transmission](Modulo_15_en.pdf#page=85) | 85–105 |
| [Disaccoppiamento](Modulo_15.pdf#page=106) | [Decoupling](Modulo_15_en.pdf#page=106) | 106–126 |
| [Capacità quantistica](Modulo_15.pdf#page=127) | [Quantum capacity](Modulo_15_en.pdf#page=127) | 127–147 |
| [Casi di studio](Modulo_15.pdf#page=148) | [Case studies](Modulo_15_en.pdf#page=148) | 148–165 |
| [Approfondimenti](Modulo_15.pdf#page=166) | [Further details](Modulo_15_en.pdf#page=166) | 166–171 |

La guida alla lettura si trova a pagina 172. A pagina 173 si può scegliere ciascuno degli otto esercizi o aprirne la soluzione. Le fonti si trovano a pagina 174.

The reading guide is on page 172. Page 173 links to all eight exercises and their worked solutions. Page 174 gives sources and conventions.

## Tre percorsi numerici · Three numerical examples

- Ripartiamo dal [canale di cancellazione del Modulo 14](../Modulo_14/Modulo_14.pdf#page=149). Con due usi del canale [ripetizione e parità](Modulo_15.pdf#page=27) danno a Bob lo stesso vantaggio di mezzo bit. Eve però ricava 7/16 di bit nel primo caso e 1/16 nel secondo. Per [quaranta bit privati](Modulo_15.pdf#page=58) vediamo come si scelgono trenta bit casuali e perché il solo confronto fra i tassi non garantisce ancora l’affidabilità del blocco.
- Return to the [erasure channel in Module 14](../Modulo_14/Modulo_14_en.pdf#page=149). Over two uses, [repetition and parity](Modulo_15_en.pdf#page=27) give Bob the same half-bit advantage. Yet Eve obtains 7/16 of a bit in the first case and 1/16 in the second. For [forty private bits](Modulo_15_en.pdf#page=58) we see how to choose thirty random bits and why comparing rates alone cannot establish reliability at this block length.
- Inviamo [metà di una coppia di Bell](Modulo_15.pdf#page=93). Con il 25% di perdite, l’invio diretto e la sostituzione del qubit mancante danno fedeltà 0,8125. Il [codice a quattro qubit](Modulo_15.pdf#page=109) corregge ogni singola cancellazione con [tre CNOT](Modulo_15.pdf#page=115), ma sostituendo il qubit logico [quando le perdite sono almeno due](Modulo_15.pdf#page=123) si ottiene circa 0,80371. Con il 20% di perdite l’ordine si inverte, da [0,85](Modulo_15.pdf#page=105) a [0,8644](Modulo_15.pdf#page=126).
- Send [half a Bell pair](Modulo_15_en.pdf#page=93). At 25% loss, direct transmission with replacement of the missing qubit gives fidelity 0.8125. The [four-qubit code](Modulo_15_en.pdf#page=109) corrects any single erasure with [three CNOT gates](Modulo_15_en.pdf#page=115), but replacing the logical qubit [after two or more losses](Modulo_15_en.pdf#page=123) gives about 0.80371. At 20% loss the ordering reverses, from [0.85](Modulo_15_en.pdf#page=105) to [0.8644](Modulo_15_en.pdf#page=126).
- Per [400 qubit in mille usi](Modulo_15.pdf#page=142) con il 25% di perdite, il calcolo della [coda binomiale](Modulo_15.pdf#page=141) garantisce una fedeltà di entanglement superiore a 0,99545. Restringendo il codice a [399 qubit](Modulo_15.pdf#page=171) si ottiene una distanza di traccia inferiore a 0,09535 per ogni ingresso, anche con riferimento. Tornando a una linea ideale, le [quaranta coppie di Bell](Modulo_15.pdf#page=161) permettono di confrontare 140 bit in cento usi con i [110 bit e 30 qubit del Modulo 16](../Modulo_16/Modulo_16.pdf#page=40).
- For [400 qubits in a thousand uses](Modulo_15_en.pdf#page=142) at 25% loss, the [binomial tail](Modulo_15_en.pdf#page=141) gives an entanglement fidelity above 0.99545. Restricting the code to [399 qubits](Modulo_15_en.pdf#page=171) gives trace distance below 0.09535 for every input, even with a reference. Back on an ideal channel, [forty shared Bell pairs](Modulo_15_en.pdf#page=161) let us compare 140 bits in a hundred uses with [110 bits and 30 qubits in Module 16](../Modulo_16/Modulo_16_en.pdf#page=40).

[Verifica numerica](verifica.py) · [Corso](../../README.md)

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
