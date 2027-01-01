# Modulo 01 · Fenomeni e simulazione

[Corso](../../README.md) · [Dispensa completa](Modulo_01.pdf) · [LaTeX Beamer](../../Sorgenti/Modulo_01.tex) · [Compilazione](../../Sorgenti/README.md) · [English slides](Modulo_01_en.pdf) · [English TeX](../../Sorgenti/Modulo_01_en.tex)

Il punto di partenza è la previsione del moto di una pallina. Segui prima l’evoluzione di un singolo stato e poi quella di un insieme di preparazioni. Il confronto con le onde introduce le ampiezze complesse e prepara lo studio della misura di uno o due qubit. Il progetto di simulazione e le piattaforme fisiche applicano questi concetti.

**Per orientarti** apri la [pagina 11](Modulo_01.pdf#page=11) per l’indice e le [pagine 518–519](Modulo_01.pdf#page=518) per la guida. Nel sito ogni argomento ha una domanda di verifica e una soluzione. Se il visualizzatore di GitHub apre la copertina, usa i numeri della tabella nel lettore PDF.

| Capitolo | Argomento | Pagine |
| --- | --- | ---: |
| Apertura | [La costruzione di una previsione](Modulo_01.pdf#page=1) | 1–12 |
| 01 · La simulazione classica | [Stato, posizione, velocità e metodo di Eulero](Modulo_01.pdf#page=13) | 13–45 |
|  | [Ripresa del calcolo e incertezza iniziale](Modulo_01.pdf#page=46) | 46–53 |
| 02 · La simulazione statistica | [Moneta, molecole e distribuzione dei risultati](Modulo_01.pdf#page=54) | 54–67 |
|  | [Configurazioni, molteplicità e conteggi](Modulo_01.pdf#page=68) | 68–83 |
|  | [Entropia, inversione del moto e mescolamento](Modulo_01.pdf#page=84) | 84–95 |
| 03 · Onde e interferenza | [Onde, oscillazioni e campi](Modulo_01.pdf#page=96) | 96–108 |
|  | [Sovrapposizione e intensità](Modulo_01.pdf#page=109) | 109–118 |
|  | [Esperimento di Young](Modulo_01.pdf#page=119) | 119–128 |
| 04 · Interferenza di particelle singole | [Eventi singoli e due fenditure](Modulo_01.pdf#page=129) | 129–148 |
|  | [Visibilità, ampiezze complesse e probabilità](Modulo_01.pdf#page=149) | 149–168 |
| 05 · Stati a due alternative | [Polarizzazione e due uscite](Modulo_01.pdf#page=169) | 169–185 |
|  | [Sfera di Bloch e basi di misura](Modulo_01.pdf#page=186) | 186–194 |
|  | [Ritardatori e polarizzazione ellittica](Modulo_01.pdf#page=195) | 195–225 |
| 06 · Il calcolo quantistico | [Interferometro e calcolo a due vie](Modulo_01.pdf#page=226) | 226–242 |
|  | [Miscela e sovrapposizione](Modulo_01.pdf#page=243) | 243–249 |
| 07 · Due qubit e stati congiunti | [Due qubit, distribuzioni e misure locali](Modulo_01.pdf#page=250) | 250–262 |
|  | [Correlazione classica e stato entangled](Modulo_01.pdf#page=263) | 263–280 |
| 08 · Ambiente e perdita di interferenza | [Ambiente e informazione sul cammino](Modulo_01.pdf#page=281) | 281–293 |
|  | [Perdita di coerenza e scala temporale](Modulo_01.pdf#page=294) | 294–303 |
| 09 · Informazione e irreversibilità | [Informazione, memoria e irreversibilità](Modulo_01.pdf#page=304) | 304–311 |
| 10 · Il progetto di simulazione | [Sintesi e prove su un campione finito](Modulo_01.pdf#page=312) | 312–328 |
| 11 · Realizzazione fisica di un computer quantistico | [Dal programma ai dispositivi](Modulo_01.pdf#page=329) | 329–332 |
|  | [Confinamento degli ioni e livelli interni](Modulo_01.pdf#page=333) | 333–338 |
|  | [Impulsi, fase e lettura dello ione](Modulo_01.pdf#page=339) | 339–348 |
|  | [Moto collettivo e porte fra ioni](Modulo_01.pdf#page=349) | 349–354 |
|  | [Traduzione del circuito in comandi fisici](Modulo_01.pdf#page=355) | 355–364 |
|  | [Chip superconduttori e transmon](Modulo_01.pdf#page=365) | 365–374 |
|  | [Atomi neutri e stati di Rydberg](Modulo_01.pdf#page=375) | 375–378 |
|  | [Spin e lettura elettrica](Modulo_01.pdf#page=379) | 379–380 |
|  | [Sorgente di coppie e rivelazione](Modulo_01.pdf#page=381) | 381–388 |
|  | [Pompa, polarizzazione e miscela](Modulo_01.pdf#page=389) | 389–400 |
|  | [Coppie coerenti e misura in due basi](Modulo_01.pdf#page=401) | 401–424 |
|  | [Fase relativa e coincidenze](Modulo_01.pdf#page=425) | 425–434 |
|  | [Cristalli, conversione parametrica e fase](Modulo_01.pdf#page=435) | 435–454 |
|  | [Ritardi, distinguibilità e contrasto](Modulo_01.pdf#page=455) | 455–474 |
|  | [Conteggi, fondo e coincidenze accidentali](Modulo_01.pdf#page=475) | 475–480 |
|  | [Errori di controllo e ambiente](Modulo_01.pdf#page=481) | 481–484 |
|  | [Ridondanza e sindrome](Modulo_01.pdf#page=485) | 485–494 |
| 12 · Dalla meccanica quantistica al calcolo | [Dalla fisica quantistica ai primi algoritmi](Modulo_01.pdf#page=495) | 495–508 |
|  | [Processori recenti e questioni aperte](Modulo_01.pdf#page=509) | 509–512 |
|  | [Raccordi, bibliografia e istruzioni di lettura](Modulo_01.pdf#page=513) | 513–519 |

## Verifiche numeriche

Il programma [verifica.py](verifica.py) ricostruisce i passi di Eulero di pagina 38, verifica la distribuzione stazionaria di pagina 82 e calcola le probabilità di rivelazione al variare della fase. Eseguire `python3 verifica.py` con Python 3.10 o successivo.

Run `python3 verifica.py` with Python 3.10 or later to check Euler steps, the stationary distribution and polarization measurements.

[Continua con il Modulo 02 · Fondamenti matematici](../Modulo_02/Modulo_02.pdf)
