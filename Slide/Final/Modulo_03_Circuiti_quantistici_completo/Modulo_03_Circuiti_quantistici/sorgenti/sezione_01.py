part(1,'I · Trasformazioni di un qubit','Descriviamo una sequenza di operazioni e seguiamo come modifica lo stato, le ampiezze e le probabilità della misura.',bloch((0,.8,.6),(0,0,1),90,'Una trasformazione dello stato'))
section('Descrivere un programma quantistico','Le operazioni studiate nel modulo precedente diventano istruzioni ordinate, che un simulatore può eseguire sullo stato.',wire(['S','H']))
s('Il problema che riprendiamo',r'''Conosciamo uno stato iniziale e sappiamo prevedere gli esiti di una misura. Vogliamo ora inserire fra preparazione e lettura una sequenza di operazioni.

Il simulatore deve aggiornare le ampiezze dopo ciascuna istruzione, affinché le probabilità finali conservino gli effetti delle fasi.''',wire(['U_1','U_2'],measure=True),'Ogni prova parte dalla stessa preparazione. La misura restituisce un esito della distribuzione calcolata.')

s('Uno stato già incontrato',
r'''Riprendiamo dal secondo modulo
\[\ket\psi=\frac{2\ket0+i\ket1}{\sqrt5}.\]
Le probabilità nella base computazionale sono
\[p_0=\frac45,\qquad p_1=\frac15.\]
Le coordinate di Bloch sono $r=(0,4/5,3/5)$. La seconda ampiezza ha fase $\pi/2$ rispetto alla prima.''',
bloch((0,.8,.6),title='Lo stato ricorrente'),
r'''Richiamo: \href{../riferimenti/Modulo_02_Fondamenti_matematici.pdf}{Modulo 2, pp. 169--172}. Le coordinate si ricavano dalle ampiezze.''',
key='stato-ricorrente')
s('Ampiezze e coordinate dello stato ricorrente',
r'''Per $c_0=2/\sqrt5$ e $c_1=i/\sqrt5$:
\[c_0^*c_1=\frac2{\sqrt5}\frac i{\sqrt5}=\frac{2i}5.\]
Le coordinate del secondo modulo danno
\[r_x=2\Re(c_0^*c_1)=0,\quad r_y=2\Im(c_0^*c_1)=\frac45,\]
\[r_z=|c_0|^2-|c_1|^2=\frac45-\frac15=\frac35.\]
Dalla quota: $p_0=(1+r_z)/2=4/5$ e $p_1=(1-r_z)/2=1/5$.''',
bloch((0,.8,.6),title='Ampiezze e punto geometrico'),
r'''Queste formule accompagneranno gli esempi, affinché ogni punto rappresentato possa essere verificato.''',
key='coordinate-base')

s('I dati conservati dal simulatore',r'''Per un qubit il simulatore conserva una coppia ordinata di numeri complessi:
\[c=\begin{pmatrix}c_0\\c_1\end{pmatrix}.\]
L'istruzione $U$ aggiorna la coppia secondo
\[c'=Uc.\]
Le probabilità si ricavano dallo stato aggiornato, usando la base della misura scelta.''',amplitudes((2/sqrt(5),0),(0,1/sqrt(5)),r'$c=(2,i)^T/\sqrt5$'),'Conservare soltanto i moduli quadri impedirebbe di prevedere le ricombinazioni successive.')
s('Il circuito come sequenza di istruzioni',r'''Un filo rappresenta il qubit. I riquadri indicano le trasformazioni, mentre il simbolo finale indica la misura.

Il tempo procede da sinistra a destra. Nel circuito a fianco si applica prima $S$, poi $H$, quindi si misura nella base $\{\ket0,\ket1\}$.''',wire(['S','H'],measure=True),'La linea descrive l’ordine delle operazioni; non rappresenta la traiettoria spaziale di una particella.')
s('L’ordine del prodotto',r'''Seguendo il circuito da sinistra a destra:
\[\ket\psi\longmapsto U_1\ket\psi
\longmapsto U_2(U_1\ket\psi).\]
La matrice complessiva è pertanto
\[U=U_2U_1.\]
Il fattore più vicino al ket agisce per primo.''',wire(['U_1','U_2']),'La lettura del circuito e la scrittura del prodotto usano ordini opposti.')

s('Esempio: prima X, poi H',
r'''Partiamo da $\ket0=(1,0)^T$. Ogni riga della matrice produce una nuova componente:
\[X\ket0=\binom{0\cdot1+1\cdot0}{1\cdot1+0\cdot0}=\binom01.\]
La seconda istruzione agisce sul vettore appena ottenuto:
\[H\ket1=\frac1{\sqrt2}\binom{1\cdot0+1\cdot1}{1\cdot0-1\cdot1}
=\frac1{\sqrt2}\binom1{-1}.\]
Il risultato è lo stato $\ket-$.''',
wire(['X','H'],init='0'),
'Il simulatore aggiorna lo stesso vettore due volte, seguendo la sequenza assegnata.')


s('La stessa sequenza sulla sfera',
r'''Il primo passaggio porta il polo nord nel polo sud:
\[\ket0\xrightarrow{X}\ket1.\]
La Hadamard porta poi $\ket1$ in $\ket-$:
\[\ket1\xrightarrow{H}\ket-.\]
Il punto finale è sul semiasse $-X$.''',
pair_states((0,0,-1),(-1,0,0),r'$\ket1$',r'$\ket-$','Il passaggio prodotto da H'),
r'''La figura confronta ingresso e uscita. Ricaveremo nella sezione sulle porte anche l’asse della rotazione.''')


s('La matrice della sequenza',
r'''Costruiamo la matrice che esegue le due istruzioni in un solo prodotto:
\[HX=\frac1{\sqrt2}
\begin{pmatrix}1\cdot0+1\cdot1&1\cdot1+1\cdot0\\
1\cdot0-1\cdot1&1\cdot1-1\cdot0\end{pmatrix}\]
\[=\frac1{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}.\]
La prima colonna dà $HX\ket0=(1,-1)^T/\sqrt2$, come nel calcolo delle due istruzioni separate.''',
mapping((1,0),('0','1'),'X scambia i vettori di base'),
'Moltiplicare a destra per X scambia le colonne della matrice H.')


s('Esiti e ripetizioni',
r'''Per lo stato finale $\ket-=(\ket0-\ket1)/\sqrt2$:
\[p_0=\left|\frac1{\sqrt2}\right|^2=\frac12,\]
\[p_1=\left|\frac{-1}{\sqrt2}\right|^2=\frac{(-1)^2}{2}=\frac12.\]
Ogni esecuzione registra uno dei due esiti. Ripetendo la preparazione e il circuito, le frequenze possono essere confrontate con questa distribuzione.''',
bars(['$0$','$1$'],[.5,.5],title='Misura nella base computazionale'),
'La distribuzione prevista riguarda molte preparazioni identiche, mentre ogni prova registra un solo esito.')


s('Una base diversa per leggere il risultato',
r'''Gli stati $\ket+$ e $\ket-$ danno entrambi probabilità $1/2,1/2$ nella base computazionale.

Per distinguerli applichiamo H prima della lettura:
\[H\ket+=\ket0,\qquad H\ket-=\ket1.\]
La misura risultante corrisponde alla base di X dello stato iniziale.''',
wire(['H'],init='-',measure=True),
r'''La lettura 0 dopo H viene etichettata +, la lettura 1 viene etichettata −. Le etichette descrivono la misura di X sull’ingresso.''')
s('Gli esiti e lo stato lasciato dalla lettura',
r'''Il simbolo di misura del circuito indica una lettura nella base $\ket0,\ket1$. Quando la precede H, interpretiamo il bit 0 come esito $+1$ di X e il bit 1 come esito $-1$.

Dopo la lettura, il qubit rimasto disponibile si trova in $\ket0$ oppure $\ket1$. Se vogliamo lasciarlo nell'autostato di X corrispondente, applichiamo ancora H:
\[\ket0\longmapsto\ket+,\qquad\ket1\longmapsto\ket-.\]''',
wire(['H'],init='0'),
r'''Il cambio di etichetta dell’esito e la trasformazione fisica dello stato sono operazioni distinte.''',
key='misura-convenzioni')

s('Il modello ideale del modulo',r'''Descriviamo le trasformazioni controllate mediante matrici unitarie:
\[U^\dagger U=\I.\]
La misura ha una regola distinta, che assegna probabilità agli esiti e aggiorna lo stato condizionatamente al risultato.

Gli effetti dell'ambiente richiedono una descrizione più generale.''',branch(.5,'0','1','Lettura e aggiornamento'),'L’invertibilità riguarda la parte unitaria del circuito. Non viene attribuita alla misura o all’azzeramento.')

s('Quali operazioni conservano gli ingressi',
r'''Una trasformazione unitaria conserva i prodotti interni:
\[\braket{U\psi}{U\phi}
=\bra\psi U^\dagger U\ket\phi=\braket\psi\phi.\]
In particolare, due stati ortogonali rimangono ortogonali e quindi distinguibili con certezza mediante una misura appropriata.

Nel calcolo classico ritroviamo una condizione più elementare: una funzione invertibile deve assegnare uscite diverse a ingressi diversi.''',
mapping((1,0),('0','1'),'Una corrispondenza invertibile'),
'Il caso classico permette di isolare il ruolo dell’informazione prima di introdurre nuove porte.')

