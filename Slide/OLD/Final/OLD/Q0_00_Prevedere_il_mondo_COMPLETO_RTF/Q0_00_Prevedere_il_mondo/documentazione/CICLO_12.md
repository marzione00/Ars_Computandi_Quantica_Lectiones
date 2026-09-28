# Q0.00 — ciclo 12

Completata la conversione delle figure da tabelle di riquadri a disegni.
Quattordici figure riscritte, dopo le quattro del pilota.

| | prima del ciclo 11 | adesso |
|---|---|---|
| disegni | 44 | 63 |
| misti | 12 | 11 |
| tabelle di riquadri | 23 | 5 |

Le cinque rimaste sono quelle che avevo indicato di lasciare: `VCheckpointUno`,
`VCheckpointDue`, `VQuattroPassi`, `VFinalLadder`, `VQuattroPrevisioni`. Sono
mappe e ricapitolazioni, il loro contenuto è fatto di parole per costruzione, e
trasformarle in disegni le peggiorerebbe.

192 frame, 247 pagine, nessun overfull, nessuna anomalia nello sweep
automatico.

---

## Che cosa è diventato che cosa

**`VDividiRicombina`** — i tre riquadri «dividi», «sfasa», «ricombina» sono
diventati ottica vera: due lamine inclinate per separare e ricombinare, una
lastrina di vetro su un solo braccio per lo sfasamento, e lo schermo con le
frange in fondo. La costruzione a quattro passi è rimasta.

**`VInterferometroCircuito`** — la metà superiore è ora l'apparato disegnato con
le stesse lamine. La metà inferiore resta simbolica, ed è giusto così: il senso
della figura è proprio la corrispondenza fra una cosa fisica e una notazione.

**`VRinforzaCancella`** — era due grandi riquadri di testo. Adesso a sinistra
sei frecce quasi allineate con la risultante lunga disegnata sotto, a destra
nove frecce che si richiudono in un anello e tornano al punto di partenza.
L'anello è la cosa che si ricorda.

**`VUnSoloEsito`** — il riquadro «interferenza» è diventato la somma di frecce
vera e propria.

**`VAmbienteTestimoni`** — i due riquadri con le frasi sono diventati una lente
d'ingrandimento su una traccia sola, che non dice niente, e un fascio di tracce
che convergono su un cammino solo.

**`VVariabiliRobuste`** — a sinistra un manometro, un termometro e la misura del
volume su una scatola di gas; a destra tre sferette con la freccia ai due poli e
quella all'equatore sbarrata.

**`VDueLivelli`** — la traiettoria e la nube disegnate, invece dei due riquadri
con scritto «descrizione individuale» e «descrizione statistica». Nel pannello
instabile la nube ha una struttura a filamenti che quello stabile non ha.

**`VDueParadossi`** — due palline che si urtano per Newton, un pacchetto d'onda
per Schrödinger, il gas che si sparge e lo schermo che passa dalle frange a un
punto solo. Resta un riquadro solo, quello della via d'uscita comune, perché
quella è un'affermazione e non un fenomeno.

**`VStrutturaDissipativa`** — celle di convezione sopra una fiamma a sinistra,
criostato a piani con il chip in fondo a destra.

**`VProteggere`** — il qubit dentro tre schermature concentriche, con
vibrazioni, campi e fotoni che arrivano da fuori.

**`VVantaggioONo`** — a sinistra punti disposti in reticolo e frecce che si
allineano, a destra punti sparsi e frecce che si chiudono su sé stesse.

**`VLeggeNotaPartenzaIgnota`** — la regola come curva netta su una griglia, la
partenza come nube sfocata.

**`VDueAlternativeAstratte`** — tre sistemi reali disegnati: due livelli di un
atomo, due polarizzazioni di un fotone, due versi di una corrente in un anello.

**`VApparato`** — la sorgente da riquadro etichettato a emettitore disegnato.

## Note tecniche

- `\x0` non è un nome di macro valido. Usato `\xc`.
- La catena di frecce che si annulla non si può costruire con `\path let` dentro
  un `\foreach`: le coordinate cumulative vanno precalcolate e scritte esplicite.
- `\draw[->] ... circle` non produce una punta di freccia. Per i rulli di
  convezione ho usato un `arc` di 300 gradi.
