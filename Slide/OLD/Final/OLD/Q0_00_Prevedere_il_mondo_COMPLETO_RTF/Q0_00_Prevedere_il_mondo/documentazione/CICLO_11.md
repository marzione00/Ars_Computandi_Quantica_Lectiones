# Q0.00 — ciclo 11

Pilota della conversione delle figure da tabelle di riquadri a disegni. Quattro
figure riscritte da zero. 192 frame, 247 pagine, nessun overfull.

---

## Il censimento

Ho misurato per ciascuna delle 79 figure il rapporto fra riquadri di testo e
tratti di disegno.

| | figure |
|---|---|
| disegni veri | 44 |
| misti, accettabili | 12 |
| tabelle di riquadri | 23 |

Le 23 si dividono in due gruppi che vanno trattati diversamente.

**Diciotto da ridisegnare**, perché il riquadro nasconde un fenomeno mostrabile:
`VDueIrreversibilita`, `VMoneta`, `VPreparazioneComune`, `VEsitiSingoli`,
`VAmbienteTestimoni`, `VDividiRicombina`, `VInterferometroCircuito`,
`VUnSoloEsito`, `VRinforzaCancella`, `VVariabiliRobuste`, `VDueLivelli`,
`VDueParadossi`, `VStrutturaDissipativa`, `VProteggere`, `VApparato`,
`VVantaggioONo`, `VLeggeNotaPartenzaIgnota`, `VDueAlternativeAstratte`.

**Cinque da lasciare così**: `VCheckpointUno`, `VCheckpointDue`, `VQuattroPassi`,
`VQuattroPrevisioni`, `VFinalLadder`. Non descrivono fenomeni, sono mappe e
ricapitolazioni, e il loro contenuto è fatto di parole per costruzione.

## La regola

Se tutte le parole che stanno dentro il diagramma compaiono già nella prosa
della slide, quel diagramma non sta mostrando niente: o si ridisegna, o si
toglie.

## Le quattro del pilota

**`VDueIrreversibilita`.** Era una tabella 4x2 di riquadri di testo. Adesso le
etichette di riga restano parole nel margine, e ogni cella è una miniatura che
riusa un motivo già visto: una striscia di tre fotogrammi con la freccia del
tempo nei due versi, identica nelle due colonne; la macchia del panettiere che
si assottiglia contro i due binari con le tracce che se ne vanno; le due
scatoline di gas contro lo schermo che passa dalle frange alla banda uniforme;
un asse del tempo con il ritorno fuori dal disegno contro un asse con quattro
ritorni contabili.

Il vantaggio non è solo estetico. La figura è diventata un confronto da
guardare invece che una tabella da leggere, e ogni cella richiama una figura già
incontrata, il che rafforza la grammatica visiva invece di aggiungere forme
nuove. La slide è passata da due colonne a figura piena, perché le miniature
hanno bisogno di spazio.

**`VMoneta`.** Erano tre riquadri ocra con dentro le parole «spinta iniziale»,
«rotazione», «aria e tavolo». Adesso c'è la moneta che parte da una spinta,
percorre una parabola ruotando su sé stessa, incontra qualche voluta d'aria,
rimbalza sul tavolo e si ferma. E c'è la seconda traiettoria, quasi identica,
che finisce con la moneta girata dall'altra parte: la sensibilità alle
condizioni iniziali si vede invece di essere raccontata.

**`VEsitiSingoli`.** Erano due colonne di riquadri con dentro le parole «alto» e
«basso». Adesso sono due colonne di frecce. Si legge in un colpo d'occhio, e al
secondo passo le righe rosse mostrano che le frecce puntano sempre in versi
opposti.

**`VPreparazioneComune`.** Erano cinque riquadri collegati da frecce. Adesso c'è
un lampo da cui partono due particelle che si allontanano, e in fondo ai due
cammini due rivelatori disegnati come quadranti con l'ago. La costruzione a tre
passi è rimasta.

## Un errore che vale la pena annotare

`\x0` non è un nome di macro valido: TeX legge `\x` seguito da `0` e produce un
messaggio poco trasparente. Usavo `\x0` come variabile di `\foreach`. Sostituito
con `\xc`.

## Restano

Quattordici figure da ridisegnare, che proporrei in quattro cicli: il blocco dei
circuiti, quello della Ripresa, quello dell'Atto VIII, e i residui dell'Atto I e
dell'Atto V.
