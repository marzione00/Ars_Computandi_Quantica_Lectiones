# Qiskit — Circuiti e algoritmi

Presentazione Beamer di 152 slide: un'introduzione di dieci pagine e dieci sezioni,
con 58 programmi
Python autonomi. Non occorrono account cloud o credenziali. Gli esempi usano
simulazione ideale locale: le frequenze riportate non descrivono un dispositivo
fisico rumoroso.

## Esecuzione

Aprire questa cartella in Visual Studio Code. Nel terminale:

```sh
python -m venv .venv
```

Attivazione su Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Attivazione su macOS e Linux:

```sh
source .venv/bin/activate
```

Installazione ed esempio iniziale:

```sh
python -m pip install -r requirements.txt
python esempi/E01_primo_circuito.py
```

Se il sistema usa `python3` come comando, sostituire `python` con `python3`.
I file ripetono intenzionalmente import e configurazione, così ciascuno può
essere letto ed eseguito senza dipendere dagli altri. Le slide mostrano estratti
esplicitamente indicati, mentre i file contengono i programmi completi.

## Ambiente e risultati

Ambiente verificato: Python 3.12.14, Qiskit 2.5.0 e
Qiskit Aer 0.17.2. Le versioni delle dipendenze sono fissate nel file
requirements.txt. L'ambiente Python deve essere compatibile con questi pacchetti.
La versione di Python e la piattaforma possono influire sulla disponibilità dei
pacchetti binari.

Gli output nelle slide provengono dall'esecuzione dei file allegati. Ogni esempio
probabilistico dichiara il numero di shot e il seed usato. Un seed consente di
ripetere un campione nello stesso ambiente, ma non costituisce una proprietà
dell'algoritmo né garantisce gli stessi conteggi con versioni diverse.

I qubit e i bit classici sono indicizzati da zero. Nei conteggi del percorso
scelto, il bit classico di indice zero compare a destra. Se una misura cambia
la corrispondenza fra qubit e bit classici, anche l'interpretazione cambia.
Le stringhe dei risultati non vanno invertite senza conoscere tale mappatura.

## Controlli

```sh
python verifica_esempi.py
```

Il controllo riesegue tutti i programmi e verifica le proprietà specificate.
Non richiede l'identità dei conteggi casuali. La lettura dello stato simulato,
quando presente, serve alla diagnostica e non sostituisce le misure previste
dagli algoritmi. Il risolutore di Simon restituisce un esito di insufficienza
quando il limite di tentativi non permette di raccogliere abbastanza vincoli.

## Sorgente della presentazione

Il file Guida_Qiskit.tex è autosufficiente e contiene le figure TikZ.
Compilarlo due volte con XeLaTeX. Occorrono Beamer, fontspec, babel italiano,
TikZ e i font Nimbus Sans e DejaVu Sans Mono (con alternative nel preambolo).
Le note per il docente si trovano anche in Note_didattiche.md. Per stampare
le note Beamer si può sostituire `hide notes` con `show notes` nel sorgente.

## Indice degli esempi

| Sezione | File | Slide | Argomento |
| --- | --- | --- | --- |
| 01 | esempi/E01_primo_circuito.py | 13–14 | Un primo esperimento completo |
| 01 | esempi/E02_parita_classica.py | 15–16 | Una funzione sui bit classici |
| 01 | esempi/E03_istruzioni.py | 17–18 | Le istruzioni contenute nel circuito |
| 01 | esempi/E04_ciclo_costruzione.py | 19–20 | Un ciclo durante la costruzione |
| 01 | esempi/E05_scelta_python.py | 21–22 | Una scelta nota prima dell’esecuzione |
| 01 | esempi/E06_funzione_costruttrice.py | 23–24 | Preparare un qubit da un bit classico |
| 02 | esempi/E07_misura_zero.py | 27–28 | La misura dello stato iniziale |
| 02 | esempi/E08_misura_uno.py | 29–30 | La porta X prima della misura |
| 02 | esempi/E09_hadamard_conteggi.py | 31–32 | Probabilità e frequenze dopo Hadamard |
| 02 | esempi/E10_due_misure.py | 33–34 | Due misure senza trasformazioni intermedie |
| 02 | esempi/E11_reset_dopo_misura.py | 35–36 | Il reset fra due misure |
| 02 | esempi/E12_rotazioni_ry.py | 37–38 | Un angolo determina la probabilità |
| 03 | esempi/E13_due_hadamard.py | 41–42 | Due Hadamard consecutive |
| 03 | esempi/E14_fase_relativa.py | 43–44 | Una fase relativa cambia l’uscita |
| 03 | esempi/E15_ordine_x_h.py | 45–46 | L’ordine delle porte X e H |
| 03 | esempi/E16_base_x.py | 47–48 | La misura degli stati più e meno |
| 03 | esempi/E17_misura_intermedia.py | 49–50 | Una misura fra le due Hadamard |
| 04 | esempi/E18_ordine_bit.py | 53–54 | Indici dei qubit e stringhe dei risultati |
| 04 | esempi/E19_mappa_misure.py | 55–56 | La destinazione classica della misura |
| 04 | esempi/E20_tabella_cnot.py | 57–58 | Controllo e bersaglio della CNOT |
| 04 | esempi/E21_bell_z.py | 59–60 | Le correlazioni dello stato di Bell |
| 04 | esempi/E22_bell_x.py | 61–62 | La stessa coppia nella base X |
| 04 | esempi/E23_bell_e_miscela.py | 63–64 | Bell e miscela classica |
| 05 | esempi/E24_alias_e_copia.py | 67–68 | Due nomi possono indicare lo stesso circuito |
| 05 | esempi/E25_funzione_costruttrice.py | 69–70 | Preparare un registro da una lista |
| 05 | esempi/E26_compose.py | 71–72 | Composizione e modifica sul posto |
| 05 | esempi/E27_circuito_inverso.py | 73–74 | L'inversa di una sequenza unitaria |
| 05 | esempi/E28_porta_controllata.py | 75–76 | Una porta controllata costruita da un circuito |
| 05 | esempi/E29_parametri.py | 77–78 | Una descrizione, più valori del parametro |
| 06 | esempi/E30_controllo_classico.py | 82–83 | Una correzione dopo la misura |
| 06 | esempi/E31_reset_locale.py | 84–85 | Reset di un qubit correlato |
| 06 | esempi/E32_diagnostica_fase.py | 86–87 | Ispezione delle ampiezze con Statevector |
| 06 | esempi/E33_test_di_fase.py | 88–89 | Un test che rileva gli errori di fase |
| 06 | esempi/E34_base_di_porte.py | 90–91 | Una diversa base di porte |
| 06 | esempi/E35_connettivita.py | 92–93 | Il costo della connettività |
| 06 | esempi/E36_sampler_v2.py | 94–95 | Campionamento con una primitiva V2 |
| 07 | esempi/E37_contratto_oracolo.py | 99–100 | Il contratto di un oracolo |
| 07 | esempi/E38_oracolo_due_volte.py | 101–102 | Due applicazioni dello stesso oracolo |
| 07 | esempi/E39_fase_oracolo.py | 103–104 | Il bersaglio nello stato meno e la fase relativa |
| 07 | esempi/E40_calcolo_e_cancellazione.py | 105–106 | La cancellazione coerente dell’ausiliario |
| 08 | esempi/E41_deutsch_problema.py | 110–111 | Le quattro funzioni di Deutsch |
| 08 | esempi/E42_deutsch_oracoli.py | 112–113 | Una costruzione per tutti gli oracoli |
| 08 | esempi/E43_deutsch_risolutore.py | 114–115 | Il circuito di Deutsch |
| 08 | esempi/E44_deutsch_bersaglio.py | 116–117 | Una preparazione che cambia la risposta |
| 08 | esempi/E45_deutsch_jozsa.py | 118–119 | Deutsch–Jozsa e la promessa sulla funzione |
| 09 | esempi/E46_bv_parita_classica.py | 122–123 | La famiglia delle parità nascoste |
| 09 | esempi/E47_bv_oracolo.py | 124–125 | La parità come circuito reversibile |
| 09 | esempi/E48_bv_verifica_oracolo.py | 126–127 | Una verifica completa sulla base |
| 09 | esempi/E49_bv_risolutore.py | 128–129 | Il recupero della stringa nascosta |
| 09 | esempi/E50_bv_tutti_i_segreti.py | 130–131 | Un test per tutte le stringhe di tre bit |
| 10 | esempi/E51_prodotto_binario.py | 136–137 | Il prodotto scalare sui bit |
| 10 | esempi/E52_rango_binario.py | 138–140 | L’indipendenza dei vincoli |
| 10 | esempi/E53_promessa_simon.py | 141–142 | Le coppie che condividono un’uscita |
| 10 | esempi/E54_oracolo_simon.py | 143–144 | Un oracolo reversibile a sei qubit |
| 10 | esempi/E55_campione_simon.py | 145–146 | Un campione del sottospazio ortogonale |
| 10 | esempi/E56_raccolta_vincoli.py | 147–148 | Campioni ripetuti e crescita del rango |
| 10 | esempi/E57_risolutore_simon.py | 149–150 | Il risolutore con un criterio di arresto |
| 10 | esempi/E58_dati_insufficienti.py | 151–152 | L’esito quando i dati non bastano |
