# Modulo 16 · Scambi fra risorse di comunicazione

[Dispensa italiana](Modulo_16.pdf) · [English edition](Modulo_16_en.pdf) · [Sorgente italiano](../../Sorgenti/Modulo_16.tex) · [English source](../../Sorgenti/Modulo_16_en.tex)

Quando Alice riserva trenta dei cento invii ai qubit, le quaranta coppie di Bell le permettono di consegnare a Bob 110 bit. Per arrivare ai 120 richiesti si può aumentare la dotazione di coppie oppure prolungare l’uso della linea. A partire dai circuiti calcoliamo quanto costa ciascuna scelta, costruiamo il poligono dei tassi ammissibili e confrontiamo cancellazione e sfasamento. Nel progetto finale ogni offerta è accompagnata da un protocollo e dalla prova che il ricavo è massimo.

When Alice reserves thirty of her hundred transmissions for qubits, forty Bell pairs let her deliver 110 bits to Bob. To reach the requested 120 bits, she can obtain more pairs or use the channel for longer. Starting from the circuits, we work out the cost of each choice, construct the polygon of feasible rates and compare erasure with dephasing. The final project pairs each offer with a protocol and a proof that its revenue is optimal.

| Capitolo | Chapter | Pagine / Pages |
| --- | --- | ---: |
| [Bit, qubit ed ebit](Modulo_16.pdf#page=2) | [Bits, qubits and ebits](Modulo_16_en.pdf#page=2) | 2–16 |
| [Conversioni fra risorse](Modulo_16.pdf#page=17) | [Resource conversions](Modulo_16_en.pdf#page=17) | 17–32 |
| [Il canale ideale](Modulo_16.pdf#page=33) | [The ideal channel](Modulo_16_en.pdf#page=33) | 33–48 |
| [Capacità dinamica](Modulo_16.pdf#page=49) | [Dynamic capacity](Modulo_16_en.pdf#page=49) | 49–64 |
| [Cancellazione](Modulo_16.pdf#page=65) | [Erasure](Modulo_16_en.pdf#page=65) | 65–80 |
| [Sfasamento](Modulo_16.pdf#page=81) | [Dephasing](Modulo_16_en.pdf#page=81) | 81–96 |
| [Protocolli assistiti](Modulo_16.pdf#page=97) | [Assisted protocols](Modulo_16_en.pdf#page=97) | 97–112 |
| [Progetto finale](Modulo_16.pdf#page=113) | [Final project](Modulo_16_en.pdf#page=113) | 113–125 |

La [guida alla lettura](Modulo_16.pdf#page=126) riprende la richiesta iniziale. Dall’[indice degli otto esercizi](Modulo_16.pdf#page=127) si accede ai testi e agli svolgimenti. Chiudono il modulo le [fonti e le convenzioni](Modulo_16.pdf#page=128).

The [reading guide](Modulo_16_en.pdf#page=126) returns to the opening request. The [exercise index](Modulo_16_en.pdf#page=127) links to all eight problems and worked solutions. The module closes with [sources and conventions](Modulo_16_en.pdf#page=128).

## Tre percorsi numerici · Three numerical examples

- Con le [quaranta coppie del Modulo 15](../Modulo_15/Modulo_15.pdf#page=161), la [richiesta di 120 bit e 30 qubit](Modulo_16.pdf#page=37) supera il limite di dieci bit. Per soddisfarla servono almeno [cinquanta coppie in cento usi](Modulo_16.pdf#page=41) oppure [110 usi con quaranta coppie](Modulo_16.pdf#page=42).
- With the [forty pairs from Module 15](../Modulo_15/Modulo_15_en.pdf#page=161), the [request for 120 bits and 30 qubits](Modulo_16_en.pdf#page=37) exceeds the bound by ten bits. Meeting it takes at least [fifty pairs in a hundred uses](Modulo_16_en.pdf#page=41) or [110 uses with forty pairs](Modulo_16_en.pdf#page=42).
- Con il 25% di cancellazioni e 0,3 bit per uso, il massimo tasso quantistico sale da [0,30 senza assistenza](Modulo_16.pdf#page=73) a [0,45](Modulo_16.pdf#page=74), [0,51](Modulo_16.pdf#page=75) e [0,60](Modulo_16.pdf#page=77) qubit per uso quando si possono spendere rispettivamente 0,15, 0,25 e 0,40 ebit per uso.
- At 25% erasures and 0.3 bits per use, the maximum quantum rate rises from [0.30 without assistance](Modulo_16_en.pdf#page=73) to [0.45](Modulo_16_en.pdf#page=74), [0.51](Modulo_16_en.pdf#page=75) and [0.60](Modulo_16_en.pdf#page=77) qubits per use for budgets of 0.15, 0.25 and 0.40 ebits per use respectively.
- Per lo sfasamento, dagli [autovalori dello stato dell’ambiente](Modulo_16.pdf#page=86) ricaviamo un [vantaggio della codifica congiunta](Modulo_16.pdf#page=88) di circa 0,00819 qubit per uso. Su [scala diecimila](Modulo_16.pdf#page=89) il divario fra i tassi corrisponde a circa 82 qubit. Per stabilire il vantaggio su un singolo blocco occorre conoscere anche gli errori dei due codici.
- For dephasing, the [eigenvalues of the environment state](Modulo_16_en.pdf#page=86) give a [joint coding advantage](Modulo_16_en.pdf#page=88) of about 0.00819 qubits per use. [Scaled to ten thousand uses](Modulo_16_en.pdf#page=89), the rate gap corresponds to about 82 qubits. Establishing the gain for a single block also requires the error of each code.

[Verifica numerica](verifica.py) · [Corso](../../README.md)

Marzio De Corato e Danilo Bruschi · Università degli Studi di Milano · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
