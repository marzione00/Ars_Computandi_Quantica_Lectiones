part(2,'II · Registri e informazione condivisa','Le ampiezze della coppia permettono di descrivere operazioni controllate, correlazioni fra esiti e informazioni conservate negli ausiliari.',ampgrid((r'1/\sqrt2','0','0',r'1/\sqrt2')))
section('Operare su un registro','Una porta può agire su un qubit del registro oppure collegare i due fattori. La differenza emerge nell’azione sulle ampiezze congiunte.',bell())
s('La base ordinata della coppia',r'''Useremo sempre l'ordine
\[\ket{00},\quad\ket{01},\quad\ket{10},\quad\ket{11}.\]
Uno stato puro del registro è
\[\ket\Psi=c_{00}\ket{00}+c_{01}\ket{01}+c_{10}\ket{10}+c_{11}\ket{11}.\]
La norma quadra è la somma dei quattro moduli quadri.''',ampgrid(),'Il primo qubit è il fattore a sinistra. La terza componente corrisponde allo stato 10.')
s('Costruire la matrice a blocchi',
r'''Nel prodotto tensoriale, ogni elemento della prima matrice moltiplica l'intera seconda matrice. Perciò
\[H\otimes\I=\frac1{\sqrt2}\begin{pmatrix}1\I&1\I\\1\I&-1\I\end{pmatrix}.\]
Ciascun blocco ha due righe e due colonne. Sostituendo $\I=\left(\begin{smallmatrix}1&0\\0&1\end{smallmatrix}\right)$ si ottiene una matrice con quattro righe e quattro colonne, nell'ordine $00,01,10,11$.''',
ampgrid(('c_{00}','c_{01}','c_{10}','c_{11}')),
r'''I blocchi seguono il primo bit; le posizioni all’interno del blocco seguono il secondo.''')

s('Una porta sul primo qubit',
r'''Per trasformare soltanto il primo fattore usiamo $U\otimes\I$.

Con $U=H$:
\[H\otimes\I=\frac1{\sqrt2}\begin{pmatrix}1&0&1&0\\0&1&0&1\\1&0&-1&0\\0&1&0&-1\end{pmatrix}.\]
Le coppie combinate hanno lo stesso valore del secondo bit.''',
circ([[r'\lstick{$A$}',r'\gate{H}',r'\qw'],[r'\lstick{$B$}',r'\qw',r'\qw']],'H sul primo fattore'),
'H combina 00 con 10 e, separatamente, 01 con 11.')


s('Una porta sul secondo qubit',
r'''Scambiando i fattori del prodotto tensoriale:
\[\I\otimes H=\begin{pmatrix}H&0\\0&H\end{pmatrix}\]
\[=\frac1{\sqrt2}\begin{pmatrix}1&1&0&0\\1&-1&0&0\\0&0&1&1\\0&0&1&-1\end{pmatrix}.\]
I blocchi nulli provengono dagli zeri dell'identità. H combina 00 con 01 e 10 con 11: il primo bit rimane fissato in ciascuna coppia.''',
circ([[r'\lstick{$A$}',r'\qw',r'\qw'],[r'\lstick{$B$}',r'\gate{H}',r'\qw']],'H sul secondo fattore'),
'Il fattore identità conserva il qubit sul quale non interviene la porta.')

s('Esempio: preparare due qubit indipendenti',r'''Da $\ket{00}$ applichiamo H sul primo e X sul secondo:
\[(H\otimes X)\ket{00}=H\ket0\otimes X\ket0\]
\[=\frac{\ket0+\ket1}{\sqrt2}\otimes\ket1
=\frac{\ket{01}+\ket{11}}{\sqrt2}.\]
Il secondo qubit vale 1 con certezza.''',ampgrid(('0',r'1/\sqrt2','0',r'1/\sqrt2')),'Il prodotto tensoriale consente di calcolare separatamente i due fattori finché lo stato è un prodotto.')
s('Porte su fili distinti',r'''Per la regola del prodotto tensoriale:
\[(U\otimes\I)(\I\otimes V)=U\otimes V,\]
\[(\I\otimes V)(U\otimes\I)=U\otimes V.\]
Le due operazioni commutano. L'identità riguarda gli operatori e vale qualunque sia lo stato del registro, anche quando è entangled.''',circ([[r'\gate{U}',r'\qw'],[r'\gate{V}',r'\qw']],'Operazioni su fattori distinti'),'Su uno stato entangled possiamo applicare queste porte termine per termine, usando la linearità.')

s('Esempio completo con un prodotto tensoriale',
r'''Siano $u=(3,4)^T/5$ e $v=(1,i)^T/\sqrt2$. Il loro prodotto è
\[u\otimes v=\frac1{5\sqrt2}(3\cdot1,3\cdot i,4\cdot1,4\cdot i)^T.\]
Calcoliamo separatamente le due operazioni:
\[Hu=\frac1{5\sqrt2}\binom{3+4}{3-4}=\frac1{5\sqrt2}\binom7{-1},\]
\[Xv=\frac1{\sqrt2}\binom{0\cdot1+1\cdot i}{1\cdot1+0\cdot i}
=\frac1{\sqrt2}\binom i1.\]''',
ampgrid((r'7i/10',r'7/10',r'-i/10',r'-1/10')),
'La norma quadra è (49+49+1+1)/100 = 1.')
s('Esempio: ricomporre i due risultati',
r'''Il denominatore del prodotto tensoriale è $(5\sqrt2)(\sqrt2)=10$. Le quattro componenti sono
\[(Hu)\otimes(Xv)=\frac1{10}\begin{pmatrix}7\cdot i\\7\cdot1\\(-1)\cdot i\\(-1)\cdot1\end{pmatrix}
=\frac1{10}\begin{pmatrix}7i\\7\\-i\\-1\end{pmatrix}.\]
La norma quadra è $(49+49+1+1)/100=1$. Le due operazioni locali conservano la normalizzazione.''',
ampgrid((r'7i/10',r'7/10',r'-i/10',r'-1/10')),
r'''Le righe rappresentano tutte le combinazioni delle componenti dei due fattori.''')


s('Verificare lo stesso calcolo con la matrice',
r'''La matrice è
\[H\otimes X=\frac1{\sqrt2}\begin{pmatrix}0&1&0&1\\1&0&1&0\\0&1&0&-1\\1&0&-1&0\end{pmatrix}.\]
Applicandola a $(3,3i,4,4i)^T/(5\sqrt2)$, le quattro righe danno
\[\frac1{10}(3i+4i,3+4,3i-4i,3-4)^T.\]
Si ritrova $(7i,7,-i,-1)^T/10$.''',
ampgrid((r'7i/10',r'7/10',r'-i/10',r'-1/10')),
r'''La costruzione è $H\otimes X=\left(\begin{smallmatrix}X&X\\X&-X\end{smallmatrix}\right)/\sqrt2$. Le quattro righe riproducono i quattro prodotti tensoriali.''')

s('La CNOT sul registro',r'''La CNOT estende la permutazione già studiata:
\[\ket{x,y}\longmapsto\ket{x,y\oplus x}.\]
Per controllo sul primo qubit:
\[\CNOT=\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&1\\0&0&1&0\end{pmatrix}.\]
Il pallino indica il controllo, il bersaglio cerchiato la X condizionata.''',circ([[r'\lstick{$A$}',r'\ctrl{1}',r'\qw'],[r'\lstick{$B$}',r'\targ{}',r'\qw']],'Controllo A, bersaglio B'),'L’azione sugli stati di base definisce per linearità l’azione su tutto il registro.')

s('Il controllo in sovrapposizione',
r'''Su $\ket+\ket0$:
\[\CNOT\frac{\ket{00}+\ket{10}}{\sqrt2}
=\frac{\ket{00}+\ket{11}}{\sqrt2}.\]
Il primo termine resta invariato; nel secondo il bersaglio cambia da 0 a 1.

Le due ampiezze descrivono ora uno stato congiunto.''',
bell(),
r'''Le probabilità di Z sul controllo restano uguali. La nuova relazione fra le ampiezze si manifesta nelle misure congiunte, che studieremo nella prossima sezione.''')


s('Una porta controllata generale',
r'''Per una matrice unitaria U:
\[CU=\ket0\bra0\otimes\I+\ket1\bra1\otimes U.\]
Nella base ordinata:
\[CU=\begin{pmatrix}\I&0\\0&U\end{pmatrix}.\]
I due blocchi distinguono il valore del controllo senza introdurre una misura.''',
circ([[r'\lstick{$A$}',r'\ctrl{1}',r'\qw'],[r'\lstick{$B$}',r'\gate{U}',r'\qw']],'U controllata'),
'Su una sovrapposizione vengono trasformate coerentemente entrambe le componenti del controllo.')
s('Il controllo senza una misura intermedia',
r'''I proiettori sul controllo soddisfano $P_0\ket0=\ket0$, $P_1\ket0=0$ e le relazioni scambiate per $\ket1$. Pertanto
\[CU\ket0\ket\psi=\ket0\ket\psi,\]
\[CU\ket1\ket\psi=\ket1U\ket\psi.\]
Per linearità, su un controllo sovrapposto:
\[CU(a\ket0+b\ket1)\ket\psi
=a\ket0\ket\psi+b\ket1U\ket\psi.\]
Entrambi i termini rimangono nel vettore di stato.''',
circ([[r'\lstick{$A$}',r'\ctrl{1}',r'\qw'],[r'\lstick{$B$}',r'\gate{U}',r'\qw']],'Due settori del medesimo stato'),
r'''Il pallino del controllo indica un’operazione unitaria condizionata al valore della base.''')

s('Un caso in cui CNOT lascia lo stato invariato',r'''Per $\ket+\ket+$ tutte le componenti sono 1/2:
\[\ket+\ket+=\frac12(1,1,1,1)^T.\]
La CNOT scambia le ultime due componenti, che sono uguali. Il risultato coincide con l'ingresso.

Una porta capace di creare entanglement non lo produce per ogni stato iniziale.''',ampgrid(('1/2','1/2','1/2','1/2')),'La proprietà della porta e il risultato ottenuto su uno specifico ingresso vanno distinti.')
s('La fase controllata CZ',r'''La matrice è
\[\CZ=\diag(1,1,1,-1).\]
Cambia segno soltanto alla componente 11. Applicata a $\ket+\ket+$ produce
\[\frac12(\ket{00}+\ket{01}+\ket{10}-\ket{11}).\]
Le quattro probabilità nella base computazionale restano 1/4.''',ampgrid(('1/2','1/2','1/2','-1/2')),'Il segno è una fase relativa del registro, che può influenzare trasformazioni successive.')
s('La simmetria della CZ',r'''La condizione che attiva il segno è $x=y=1$ e rimane invariata scambiando i qubit.
\[\CZ\ket{x,y}=(-1)^{xy}\ket{x,y}.\]
Poiché $xy=yx$:
\[\SWAP\,\CZ\,\SWAP=\CZ.\]
Controllo e bersaglio possono quindi scambiarsi per questa porta.''',circ([[r'\lstick{$A$}',r'\ctrl{1}',r'\qw'],[r'\lstick{$B$}',r'\control{}',r'\qw']],'Una fase simmetrica'),'La simmetria deriva dalla stessa fase assegnata a ciascuna coppia dopo lo scambio dei fattori.')
s('Ricavare CNOT dalla CZ',r'''Applichiamo H sul bersaglio prima e dopo CZ:
\[(\I\otimes H)\CZ(\I\otimes H).\]
Nel blocco del controllo 0 compare $H\I H=\I$; nel blocco del controllo 1 compare $HZH=X$.

La matrice risultante è dunque $\diag(\I,X)=\CNOT$.''',circ([[r'\qw',r'\ctrl{1}',r'\qw',r'\qw'],[r'\gate{H}',r'\control{}',r'\gate{H}',r'\qw']],'Cambio di base sul bersaglio'),'La decomposizione trasferisce al registro l’identità a un qubit già dimostrata.')
s('La SWAP mediante tre CNOT',r'''Seguiamo i valori iniziali $(a,b)$:
\[(a,b)\mapsto(a,b\oplus a)\]
\[\mapsto(a\oplus(b\oplus a),b\oplus a)=(b,b\oplus a)\]
\[\mapsto(b,(b\oplus a)\oplus b)=(b,a).\]
La verifica su tutti gli ingressi della base garantisce l'identità su ogni sovrapposizione.''',circ([[r'\ctrl{1}',r'\targ{}',r'\ctrl{1}',r'\qw'],[r'\targ{}',r'\ctrl{-1}',r'\targ{}',r'\qw']],'Tre operazioni realizzano SWAP'),'Il controllo alterna primo, secondo e primo qubit.')
s('Esempio: seguire gli stati intermedi',r'''Per l'ingresso 01:
\[01\longmapsto01\longmapsto11\longmapsto10.\]
Per l'ingresso 10:
\[10\longmapsto11\longmapsto01\longmapsto01.\]
Per 11 si ottiene $11\mapsto10\mapsto10\mapsto11$; 00 rimane invariato in tutti i passaggi.''',mapping((0,2,1,3),title='Risultato delle tre CNOT'),'Gli stati intermedi confermano la permutazione finale senza assumere che ogni porta scambi direttamente i qubit.')

s('Aggiornare un registro nel simulatore',
r'''Per H sul primo qubit, le quattro nuove componenti sono
\[c'_{00}=\frac{c_{00}+c_{10}}{\sqrt2},\quad c'_{10}=\frac{c_{00}-c_{10}}{\sqrt2},\]
\[c'_{01}=\frac{c_{01}+c_{11}}{\sqrt2},\quad c'_{11}=\frac{c_{01}-c_{11}}{\sqrt2}.\]
Ogni coppia va calcolata usando entrambi i valori precedenti, prima di sovrascriverli. Per CNOT si scambiano soltanto $c_{10}$ e $c_{11}$.

Queste regole eseguono la trasformazione senza memorizzare la matrice globale.''',
ampgrid(('c_{00}','c_{01}','c_{11}','c_{10}')),
'Questa organizzazione diventa importante quando il registro contiene molti qubit.')

s('Riconoscere una descrizione separata',r'''Il circuito di Bell ha prodotto $(\ket{00}+\ket{11})/\sqrt2$.

Per capire se possiamo ancora descrivere separatamente i qubit dobbiamo verificare se esistano due vettori il cui prodotto tensoriale ricostruisca tutte e quattro le ampiezze.''',ampgrid((r'1/\sqrt2','0','0',r'1/\sqrt2')),'La domanda riguarda le ampiezze congiunte e non soltanto le probabilità di ciascun qubit.')
