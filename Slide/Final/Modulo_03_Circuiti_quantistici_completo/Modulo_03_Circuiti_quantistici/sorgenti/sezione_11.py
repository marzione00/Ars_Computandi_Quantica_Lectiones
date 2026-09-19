section('Gli oracoli e l’algoritmo di Deutsch','Una funzione reversibile può scrivere una proprietà dei propri valori nelle fasi. La ricombinazione permette di leggerla con una sola interrogazione.',deutsch())
s('La domanda di Deutsch',r'''Una funzione $f:\{0,1\}\to\{0,1\}$ può assumere quattro forme:
\[\begin{array}{c|cc}f&f(0)&f(1)\\\hline 0&0&0\\1&1&1\\x&0&1\\1-x&1&0\end{array}\]
Vogliamo stabilire se i due valori coincidano. La risposta è il bit $f(0)\oplus f(1)$.''',mapping((0,1),('0','1'),'Un esempio: f(x) = x'),'Per un solo bit, le funzioni non costanti assumono 0 e 1 su metà degli ingressi e si chiamano bilanciate.')

s('Perché una lettura classica non basta',
r'''Supponiamo di interrogare f sull'ingresso 0 e di ottenere 0. Rimangono compatibili sia $f(x)=0$ sia $f(x)=x$.

La prima è costante, la seconda bilanciata. Qualunque singola interrogazione lascia questa ambiguità. Per una risposta sempre corretta servono entrambi i valori.''',
possibilities(),
'Il costo considerato è il numero di interrogazioni a una funzione accessibile come scatola chiusa.')

s('L’accesso quantistico alla funzione',r'''Assumiamo disponibile la trasformazione coerente
\[U_f\ket x\ket y=\ket x\ket{y\oplus f(x)}.\]
È l'estensione unitaria della funzione reversibile già introdotta. La stessa U opera sulle combinazioni lineari degli ingressi della base.''',circ([[r'\lstick{$x$}',r'\gate[2]{U_f}',r'\qw'],[r'\lstick{$y$}',r'\qw',r'\rstick{$y\oplus f(x)$}']],'Un’interrogazione coerente'),'Il modello di costo assume questo accesso a Uf. La costruzione fisica dell’oracolo costituisce un problema distinto.')
s('Gli oracoli delle due funzioni costanti',r'''Per $f(x)=0$ il bersaglio resta invariato:
\[U_0=\I\otimes\I.\]
Per $f(x)=1$ viene sempre negato:
\[U_1=\I\otimes X.\]
Entrambe le operazioni sono indipendenti dal valore del primo qubit.''',circ([[r'\lstick{$x$}',r'\qw',r'\qw'],[r'\lstick{$y$}',r'\gate{X}',r'\qw']],'Oracolo della funzione costante 1'),'Le quattro funzioni servono a verificare il procedimento, mentre chi interroga l’oracolo non conosce quale sia stata scelta.')
s('Gli oracoli delle due funzioni bilanciate',r'''Per $f(x)=x$:
\[U_x=\CNOT.\]
Per $f(x)=1-x=1\oplus x$:
\[U_{1-x}=(\I\otimes X)\CNOT.\]
La seconda porta aggiunge la negazione incondizionata al valore già scritto dalla CNOT.''',circ([[r'\lstick{$x$}',r'\ctrl{1}',r'\qw',r'\qw'],[r'\lstick{$y$}',r'\targ{}',r'\gate{X}',r'\qw']],'Oracolo della funzione 1 − x'),'Le matrici sono permutazioni della stessa base ordinata.')
s('Preparare il bersaglio in zero',r'''Con ingresso $\ket+\ket0$, la linearità dà
\[U_f\ket+\ket0=\frac{\ket0\ket{f(0)}+\ket1\ket{f(1)}}{\sqrt2}.\]
Misurando entrambi i registri si legge una delle due coppie. Una singola esecuzione non fornisce i due valori della funzione.''',ampgrid((r'1/\sqrt2','0','0',r'1/\sqrt2'),'Esempio f(x) = x'),'Una sovrapposizione delle possibilità non equivale a un elenco di valori tutti accessibili con una lettura.')
s('Una preparazione utile del bersaglio',r'''Scegliamo invece
\[\ket-=\frac{\ket0-\ket1}{\sqrt2}.\]
La negazione agisce come
\[X\ket-=\frac{\ket1-\ket0}{\sqrt2}=-\ket-.\]
Identità e X lasciano quindi lo stesso stato fisico del bersaglio, con fattori di fase diversi.''',bloch((-1,0,0),title='Il bersaglio nello stato −'),'La fase acquistata dipenderà dall’ingresso del primo registro.')
s('Il ritorno di fase: f(x) = 0',r'''Se $f(x)=0$, l'oracolo non modifica il bersaglio:
\[U_f\ket x\ket-=\ket x\ket-.\]
Il fattore moltiplicativo è $+1=(-1)^0$. Il secondo registro rimane fattorizzato dallo stato del primo.''',wire([],init='-'),'Il valore di x è qui fissato a uno degli ingressi della base.')
s('Il ritorno di fase: f(x) = 1',r'''Se $f(x)=1$, l'oracolo applica X al bersaglio:
\[U_f\ket x\ket-=\ket xX\ket-=-\ket x\ket-.\]
Il fattore è $-1=(-1)^1$. Riunendo i due casi:
\[U_f\ket x\ket-=(-1)^{f(x)}\ket x\ket-.\]''',wire(['X'],init='-'),'Un segno comune sul singolo termine diventerà relativo quando si considereranno ingressi diversi in sovrapposizione.')
s('Il ritorno di fase su una sovrapposizione',r'''Con il primo qubit in $\ket+$:
\[U_f\ket+\ket-=\frac{(-1)^{f(0)}\ket0+(-1)^{f(1)}\ket1}{\sqrt2}\otimes\ket-.\]
Il bersaglio è lo stesso nei due termini e si raccoglie. La funzione ha modificato le fasi delle ampiezze del primo registro.''',bloch((1,0,0),(0,0,1),180,'Il caso dei segni opposti'),'In questa esecuzione dell’algoritmo i due registri rimangono fattorizzati dopo l’oracolo.')
s('Ricavare il segno relativo dei due valori',
r'''Poniamo $a=f(0)$ e $b=f(1)$. Raccogliendo il primo segno, il coefficiente relativo è
\[\frac{(-1)^b}{(-1)^a}=(-1)^{b-a}.\]
Gli esponenti $b-a$ e $a+b$ differiscono per $2a$, perciò danno lo stesso segno. Inoltre $a\oplus b=a+b-2ab$ differisce da $a+b$ per un numero pari. Ne segue
\[(-1)^{b-a}=(-1)^{a+b}=(-1)^{a\oplus b}.\]
Il segno relativo dipende soltanto dal fatto che i due valori coincidano oppure differiscano.''',
probability_grid(('0','1','1','0'),('00','01','10','11'),'Il bit a XOR b','Valori dello XOR per le quattro coppie a,b'),
r'''La fase globale raccolta dipende da f(0); la fase relativa contiene la risposta cercata.''')

s('Due classi di stati del primo registro',
r'''Raccogliamo il segno $(-1)^{f(0)}$:
\[\frac{(-1)^{f(0)}}{\sqrt2}\bigl(\ket0+(-1)^{f(0)\oplus f(1)}\ket1\bigr).\]
Se i valori coincidono, il primo qubit è $\ket+$. Se differiscono, è $\ket-$, in entrambi i casi a meno di un segno globale.''',
pair_states((1,0,0),(-1,0,0),r'$\ket+$',r'$\ket-$','Due possibili risposte dell’oracolo'),
'I due stati possibili sono ortogonali e possono essere identificati senza errore nel modello ideale.')

s('Il circuito completo',r'''Il primo qubit parte da 0, il secondo da 1. Le due H preparano $\ket+\ket-$. Dopo una sola U, una H sul primo qubit converte le alternative $\ket+$ e $\ket-$ in 0 e 1.

La misura finale legge il bit richiesto dal problema.''',deutsch(),'La preparazione del secondo ingresso in 1 può essere ottenuta con X a partire da 0.')
s('La preparazione in quattro componenti',r'''Lo stato iniziale è $\ket{01}=(0,1,0,0)^T$.
\[H\ket0=\frac{\ket0+\ket1}{\sqrt2},\quad H\ket1=\frac{\ket0-\ket1}{\sqrt2}.\]
Espandendo il prodotto:
\[\ket+\ket-=\frac12(\ket{00}-\ket{01}+\ket{10}-\ket{11}).\]''',ampgrid(('1/2','-1/2','1/2','-1/2')),'L’ordine delle componenti è quello adottato in tutto il modulo.')

s('Calcolo per la funzione costante zero',
r'''L'oracolo è l'identità. La H finale combina, a due a due, le componenti con lo stesso secondo bit:
\[\frac1{2\sqrt2}\begin{pmatrix}1+1\\-1-1\\1-1\\-1+1\end{pmatrix}
=\frac1{\sqrt2}\begin{pmatrix}1\\-1\\0\\0\end{pmatrix}.\]
Il primo qubit è 0 con probabilità uno.''',
ampgrid((r'1/\sqrt2',r'-1/\sqrt2','0','0')),
r'''Le marginali sono $p_A(0)=1/2+1/2=1$ e $p_A(1)=0+0=0$. Il secondo qubit resta nello stato −.''')


s('Calcolo per la funzione costante uno',
r'''X sul bersaglio scambia le componenti di ogni coppia:
\[\tfrac12(1,-1,1,-1)^T\mapsto\tfrac12(-1,1,-1,1)^T.\]
Le quattro righe della H finale danno
\[\frac1{2\sqrt2}\begin{pmatrix}-1-1\\1+1\\-1-(-1)\\1-1\end{pmatrix}
=\frac1{\sqrt2}\begin{pmatrix}-1\\1\\0\\0\end{pmatrix}.\]
Le marginali sono $p_A(0)=1/2+1/2=1$ e $p_A(1)=0$.''',
ampgrid((r'-1/\sqrt2',r'1/\sqrt2','0','0')),
'Il risultato differisce dal caso precedente per un segno globale, che questa esecuzione non distingue.')


s('Calcolo per la funzione identità',
r'''La CNOT scambia le ultime due componenti:
\[\tfrac12(1,-1,1,-1)^T\mapsto\tfrac12(1,-1,-1,1)^T.\]
La H sul primo qubit dà
\[\frac1{2\sqrt2}\begin{pmatrix}1-1\\-1+1\\1-(-1)\\-1-1\end{pmatrix}
=\frac1{\sqrt2}\begin{pmatrix}0\\0\\1\\-1\end{pmatrix}.\]
Le marginali sono $p_A(0)=0$ e $p_A(1)=1/2+1/2=1$.''',
ampgrid(('0','0',r'1/\sqrt2',r'-1/\sqrt2')),
'Le ampiezze sono concentrate sulle componenti il cui primo bit è 1.')

s('Funzione negazione: i due passaggi dell’oracolo',
r'''L'oracolo di $f(x)=1-x$ contiene prima CNOT e poi X sul bersaglio. Partendo dalla preparazione comune:
\[\tfrac12(1,-1,1,-1)^T\xrightarrow{\CNOT}\tfrac12(1,-1,-1,1)^T.\]
La X scambia la prima componente con la seconda e la terza con la quarta:
\[\tfrac12(1,-1,-1,1)^T\xrightarrow{\I\otimes X}\tfrac12(-1,1,1,-1)^T.\]
Questo è l'ingresso della H conclusiva.''',
ampgrid(('-1/2','1/2','1/2','-1/2')),
r'''I due scambi sono eseguiti in successione, mantenendo l’ordine delle quattro componenti.''')

s('Calcolo per la funzione negazione',
r'''Le quattro righe della H sul primo qubit agiscono sul vettore appena ottenuto:
\[\frac1{2\sqrt2}\begin{pmatrix}-1+1\\1-1\\-1-1\\1-(-1)\end{pmatrix}
=\frac1{\sqrt2}\begin{pmatrix}0\\0\\-1\\1\end{pmatrix}.\]
Quindi $p_A(0)=0+0=0$ e $p_A(1)=1/2+1/2=1$.

La lettura identifica la classe bilanciata anche per questa funzione.''',
ampgrid(('0','0',r'-1/\sqrt2',r'1/\sqrt2')),
'Le due funzioni bilanciate producono lo stesso stato fisico finale in questo circuito.')

s('Leggere la risposta',r'''I quattro calcoli danno
\[\begin{array}{c|c|c}f&\text{classe}&\text{esito}\\\hline0&\text{costante}&0\\1&\text{costante}&0\\x&\text{bilanciata}&1\\1-x&\text{bilanciata}&1\end{array}\]
Il bit misurato coincide sempre con $f(0)\oplus f(1)$.''',bars(['costante: 0','bilanciata: 1'],[1,1],title='Probabilità della risposta corretta',footer='Due esperimenti distinti'),'Le due barre si riferiscono a classi diverse di oracoli e non costituiscono un’unica distribuzione.')
s('La lettura geometrica dell’algoritmo',r'''Dopo la prima H, il punto del primo qubit è $+X$. L'oracolo lo lascia in $+X$ per le funzioni costanti e lo porta in $-X$ per le bilanciate.

La H finale manda $+X$ al polo nord e $-X$ al polo sud. La misura di Z separa così le due classi.''',bloch((-1,0,0),(1,0,1),180,'Caso bilanciato: −X raggiunge −Z'),'La sfera è utilizzabile perché il primo qubit rimane in uno stato puro separato dal bersaglio.')

s('Il costo e l’informazione ottenuta',
r'''Il circuito usa due qubit, tre Hadamard e una interrogazione, oltre alla preparazione iniziale.

La risposta ideale stabilisce con certezza se $f(0)$ e $f(1)$ coincidano. All'interno di ciascuna classe, la lettura non identifica quale delle due funzioni sia presente: i loro valori rimangono sconosciuti a chi esegue il circuito.

Nel modello classico, una risposta sempre corretta richiede invece due interrogazioni.''',
deutsch(),
'Il vantaggio dimostrato riguarda le interrogazioni nel modello di accesso dichiarato, non ogni costo di realizzazione.')

s('Il problema successivo',r'''Con n bit in ingresso si può porre il problema di Deutsch--Jozsa, promettendo che f sia costante oppure bilanciata su metà degli ingressi.

Occorrerà studiare H su un intero registro e le somme di ampiezze che produce. Il confronto dei costi distinguerà algoritmi esatti e algoritmi che ammettono una probabilità di errore.''',ampgrid((r'(-1)^{f(00)}/2',r'(-1)^{f(01)}/2',r'(-1)^{f(10)}/2',r'(-1)^{f(11)}/2'),'Fasi su un registro di due qubit'),'La promessa sulla funzione appartiene alla definizione del problema e deve essere dichiarata prima del confronto.')
