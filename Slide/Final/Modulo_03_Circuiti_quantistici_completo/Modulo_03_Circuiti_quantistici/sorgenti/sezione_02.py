section('Conservare l’informazione','Una funzione può entrare in un circuito reversibile se il risultato viene scritto conservando i dati necessari a ricostruire l’ingresso.',mapping())

s('Una permutazione degli stati di base',
r'''Una permutazione ricolloca ciascun vettore di base in una posizione diversa. Chiamiamo $p_j$ la colonna che rappresenta l'immagine del vettore j.

Ciascuna colonna contiene un solo 1. Perciò
\[p_j^Tp_j=1,\qquad p_j^Tp_k=0\quad(j\ne k).\]
L'elemento $(j,k)$ di $P^TP$ è proprio $p_j^Tp_k$. Ne segue $P^TP=\I$ e quindi $P^{-1}=P^T$.''',
mapping(),
'La disposizione degli 1 registra la destinazione dei singoli stati di base.')


s('Una negazione reversibile',
r'''La negazione scambia 0 e 1. Applicandola due volte:
\[X^2=\begin{pmatrix}0&1\\1&0\end{pmatrix}
\begin{pmatrix}0&1\\1&0\end{pmatrix}\]
\[=\begin{pmatrix}0\cdot0+1\cdot1&0\cdot1+1\cdot0\\
1\cdot0+0\cdot1&1\cdot1+0\cdot0\end{pmatrix}=\I.\]
Una seconda negazione ricostruisce così l'ingresso a partire dall'uscita.''',
mapping((1,0),('0','1'),'NOT'),
'Essere la propria inversa è una proprietà di X; altre operazioni reversibili hanno un’inversa diversa.')

s('L’informazione cancellata da AND',r'''La funzione AND ha due bit in ingresso e uno in uscita:
\[00\mapsto0,\quad01\mapsto0,\quad10\mapsto0,\quad11\mapsto1.\]
L'uscita 0 è compatibile con tre ingressi. Conoscere il risultato della funzione non permette di stabilire quale sia stato utilizzato.''',mapping((0,0,0,1),('00','01','10','11'),'Confluenza degli ingressi',outlabels=('0','1')),'La perdita di informazione riguarda la funzione con la sola uscita assegnata. Possiamo conservare anche gli ingressi.')
s('Scrivere su un bit ausiliario',r'''Per una funzione booleana $f$ definiamo
\[(x,y)\longmapsto(x,y\oplus f(x)).\]
Il simbolo $\oplus$ indica la somma modulo due. Se $y=0$, l'uscita è $(x,f(x))$.

Il registro x rimane disponibile, mentre il secondo contiene il risultato.''',circ([[r'\lstick{$x$}',r'\gate[2]{U_f}',r'\qw'],[r'\lstick{$y$}',r'\qw',r'\rstick{$y\oplus f(x)$}']],'Una funzione reversibile'),'L’operazione è definita anche quando il bit ausiliario vale 1.')
s('Perché la costruzione si inverte',r'''Applichiamo due volte la stessa regola:
\[y\longmapsto y\oplus f(x)\]
\[\longmapsto y\oplus f(x)\oplus f(x)=y.\]
Poiché $b\oplus b=0$, si recuperano entrambi gli ingressi. La trasformazione è una permutazione degli stati di base.''',circ([[r'\lstick{$x$}',r'\gate[2]{U_f}',r'\gate[2]{U_f}',r'\qw'],[r'\lstick{$y$}',r'\qw',r'\qw',r'\qw']],'Due applicazioni della stessa regola'),'L’inversa usa ancora f, senza richiedere che la funzione f sia invertibile.')
s('Esempio: copiare un bit noto nella base',r'''Con $f(x)=x$ e $y=0$:
\[(0,0)\mapsto(0,0),\qquad(1,0)\mapsto(1,1).\]
Sugli altri ingressi:
\[(0,1)\mapsto(0,1),\qquad(1,1)\mapsto(1,0).\]
La matrice scambia quindi gli ultimi due vettori della base ordinata.''',mapping(),'Questa permutazione diventerà la CNOT. La sua azione sulle sovrapposizioni verrà ricavata per linearità.')
s('La matrice della permutazione',r'''Nell'ordine $00,01,10,11$:
\[P=\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&1\\0&0&1&0\end{pmatrix}.\]
La colonna j contiene l'immagine del j-esimo vettore di base. Gli ultimi due si scambiano, perciò $P^2=\I$.''',ampgrid(('c_{00}','c_{01}','c_{11}','c_{10}'),'Ampiezze dopo la permutazione'),'Il primo fattore è la cifra più significativa: la terza componente corrisponde a 10.')

s('Lo scambio dei due registri',
r'''La SWAP scambia i due bit. Le immagini dei quattro ingressi sono
\[00\mapsto00,\quad01\mapsto10,\]
\[10\mapsto01,\quad11\mapsto11.\]
Scrivendole come colonne, nell'ordine $00,01,10,11$:
\[\SWAP=\begin{pmatrix}1&0&0&0\\0&0&1&0\\0&1&0&0\\0&0&0&1\end{pmatrix}.\]''',
mapping((0,2,1,3),title='Scambio dei due bit'),
'La trasformazione conserva i quattro ingressi e cambia la loro collocazione.')

s('L’ordine può cambiare il risultato',r'''Partiamo da $\ket{01}$. Applicando prima P e poi SWAP:
\[\ket{01}\xrightarrow{P}\ket{01}\xrightarrow{\SWAP}\ket{10}.\]
Nell'ordine opposto:
\[\ket{01}\xrightarrow{\SWAP}\ket{10}\xrightarrow{P}\ket{11}.\]
Le uscite sono diverse, quindi $\SWAP P\ne P\SWAP$.''',mapping((0,2,3,1),title='Prima P, poi SWAP'),'L’ordine conta quando le trasformazioni non commutano; va verificato per le operazioni considerate.')
s('Conservare il risultato e ripristinare gli ausiliari',r'''Un calcolo reversibile può produrre dati intermedi oltre al risultato.

Dopo aver trasferito il risultato in un registro destinato a conservarlo, si può percorrere il calcolo all'indietro per ripristinare gli ausiliari.

Nel caso quantistico dovremo precisare che cosa viene trasferito e quali correlazioni rimangono.''',steps(['Ingresso e ausiliari iniziali','Calcolo del risultato','Trasferimento nel registro di uscita','Inversione del calcolo ausiliario']),'Il trasferimento dei valori della base non costituisce una copia universale di uno stato quantistico.')
s('L’estensione alle ampiezze',r'''La stessa matrice di permutazione agisce su una combinazione lineare:
\[P\sum_j c_j\ket j=\sum_j c_jP\ket j.\]
Le ampiezze vengono ricollocate senza cambiarne i valori. Essendo reale e ortogonale, P è anche unitaria.''',ampgrid(('a','b','d','c'),'Le componenti cambiano posto'),'La permutazione fornisce una prima famiglia di operazioni quantistiche, alla quale si aggiungono trasformazioni più generali.')
s('Un’operazione che combina le componenti',r'''Una matrice unitaria può combinare più ampiezze nella stessa componente di uscita.

La Hadamard, per esempio, calcola
\[\binom{c_0}{c_1}\longmapsto\frac1{\sqrt2}\binom{c_0+c_1}{c_0-c_1}.\]
Per interpretarla dobbiamo seguire anche i segni e le fasi dei contributi.''',vectorsum(180),'La combinazione delle ampiezze prepara il confronto fra calcolo matriciale e geometria dello stato.')
