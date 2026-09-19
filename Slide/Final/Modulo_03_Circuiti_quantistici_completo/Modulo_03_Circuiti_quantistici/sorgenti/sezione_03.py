section('Le operazioni su un qubit','Ogni porta unitaria modifica lo stato conservando i prodotti interni. La sfera rende visibili gli assi e gli angoli delle trasformazioni.',bloch((0,.8,.6),(1,0,0),180,'Azione della porta X'))
s('Una matrice e la sua azione',r'''Per
\[U=\begin{pmatrix}u_{00}&u_{01}\\u_{10}&u_{11}\end{pmatrix},\]
le componenti aggiornate sono
\[c'_0=u_{00}c_0+u_{01}c_1,\qquad c'_1=u_{10}c_0+u_{11}c_1.\]
Ogni riga raccoglie i contributi a una stessa componente finale.''',amplitudes((2/sqrt(5),0),(0,1/sqrt(5))),'L’unitarietà garantisce che uno stato normalizzato rimanga normalizzato.')

s('X scambia le ampiezze',
r'''Il prodotto per X scambia le due componenti:
\[X\binom{c_0}{c_1}=\binom{c_1}{c_0}.\]
Il prodotto che determina le coordinate trasversali diventa
\[(c'_0)^*c'_1=c_1^*c_0=(c_0^*c_1)^*.\]
La parte reale resta uguale e quella immaginaria cambia segno. Inoltre $r'_z=|c_1|^2-|c_0|^2=-r_z$.
\[(r_x,r_y,r_z)\mapsto(r_x,-r_y,-r_z).\]''',
bloch((0,.8,.6),(1,0,0),180,'Mezzo giro attorno a X'),
r'''L’arco rappresenta una rotazione continua che realizza la porta sulla sfera. Il circuito specifica la trasformazione finale.''')


s('Esempio: X sullo stato ricorrente',
r'''Applicando X:
\[c'=\frac1{\sqrt5}\binom{0\cdot2+1\cdot i}{1\cdot2+0\cdot i}
=\frac1{\sqrt5}\binom i2.\]
Le probabilità sono $p'_0=|i|^2/5=1/5$ e $p'_1=2^2/5=4/5$.
\[(c'_0)^*c'_1=\frac{-i}{\sqrt5}\frac2{\sqrt5}=-\frac{2i}5.\]
Quindi $r'_x=0$, $r'_y=-4/5$ e $r'_z=1/5-4/5=-3/5$.''',
bars(['$0$','$1$'],[.2,.8],title='Dopo X'),
'Lo scambio delle ampiezze produce lo scambio delle probabilità nella base computazionale.')


s('Z cambia una fase relativa',
r'''La porta Z produce $c'_0=c_0$, $c'_1=-c_1$. I moduli rimangono invariati, mentre
\[(c'_0)^*c'_1=-c_0^*c_1.\]
Sia la parte reale sia quella immaginaria cambiano segno:
\[r'_x=-r_x,\qquad r'_y=-r_y,\qquad r'_z=r_z.\]
Questa trasformazione è un mezzo giro attorno a Z. Se il punto si trova su uno dei poli, la rotazione lo lascia fermo.''',
bloch((0,.8,.6),(0,0,1),180,'Mezzo giro attorno a Z'),
'La fase cambia quando entrambe le ampiezze sono presenti. Su ciascun polo lo stato fisico resta fermo.')


s('Esempio: Z e la lettura in un’altra base',
r'''La porta Z trasforma $\ket+=(1,1)^T/\sqrt2$ in $\ket-=(1,-1)^T/\sqrt2$.
Nella lettura di X, le ampiezze per l'esito + sono
\[\braket++=\frac{1\cdot1+1\cdot1}{2}=1,\]
\[\braket+-=\frac{1\cdot1+1\cdot(-1)}{2}=0.\]
I moduli quadri danno rispettivamente 1 e 0. Per l'esito − si trovano $\braket-+=0$ e $\braket--=1$.''',
bloch((1,0,0),(0,0,1),180,'Due stati ortogonali'),
'La scelta della misura stabilisce se il cambiamento introdotto dalla porta sia leggibile nelle probabilità.')


s('Y scambia e modifica le fasi',
r'''Per $Y=\left(\begin{smallmatrix}0&-i\\i&0\end{smallmatrix}\right)$:
\[Y\binom{c_0}{c_1}=\binom{-ic_1}{ic_0}.\]
Sullo stato ricorrente:
\[Y\ket\psi=\frac1{\sqrt5}\binom{-i\cdot i}{i\cdot2}
=\frac1{\sqrt5}\binom1{2i}.\]
Poiché $c_0'^*c'_1=2i/5$, si ha $r'=(0,4/5,-3/5)$. Le probabilità sono $1/5$ e $4/5$.''',
bloch((0,.8,.6),(0,1,0),180,'Mezzo giro attorno a Y'),
'La rotazione conserva la componente lungo Y e cambia segno alle altre due.')
s('La geometria della porta Y',
r'''Per un ingresso qualsiasi, il prodotto delle nuove componenti è
\[(-ic_1)^*(ic_0)=(ic_1^*)(ic_0)=-c_1^*c_0.\]
Se $c_0^*c_1=u+iv$, il risultato è $-u+iv$. Pertanto
\[r'_x=-r_x,\quad r'_y=r_y,\quad r'_z=-r_z.\]
La componente lungo Y resta fissa, mentre le due componenti perpendicolari cambiano verso.''',
bloch((0,.8,.6),(0,1,0),180,'Mezzo giro attorno a Y'),
r'''La mappa delle coordinate identifica l’asse e il mezzo giro.''',
key='geometria-y')


s('Le tre porte di Pauli',
r'''Le operazioni X, Y e Z prendono il nome di porte di Pauli. Per ciascuna:
\[\sigma^\dagger=\sigma,\qquad\sigma^2=\I,\qquad\sigma^\dagger\sigma=\I.\]
Sono quindi unitarie e coincidono con la propria inversa. Queste proprietà si verificano sulle matrici definite nelle slide precedenti.''',
wire(['Y','Y']),
r'''Per X il quadrato è già stato svolto. Per Z: diag(1,−1)² = diag(1,1). La verifica di Y segue separatamente.''')


s('Verifica esplicita per Y',
r'''Coniughiamo gli elementi e poi scambiamo righe e colonne:
\[Y^*=\begin{pmatrix}0&i\\-i&0\end{pmatrix},
\qquad (Y^*)^T=\begin{pmatrix}0&-i\\i&0\end{pmatrix}=Y.\]
Nel quadrato, ogni elemento è un prodotto riga-colonna:
\[Y^2=\begin{pmatrix}0+(-i)i&0+0\\0+0&i(-i)+0\end{pmatrix}
=\begin{pmatrix}1&0\\0&1\end{pmatrix}.\]
Segue $Y^\dagger Y=Y^2=\I$.''',
bloch((0,.8,.6),(0,1,0),360,'Due applicazioni di Y'),
'La traiettoria torna al punto di partenza e il prodotto matriciale è esattamente l’identità.')

s('La Hadamard combina le ampiezze',r'''La porta
\[H=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\]
produce una somma e una differenza:
\[H\binom{a}{b}=\frac1{\sqrt2}\binom{a+b}{a-b}.\]
Il fattore $1/\sqrt2$ garantisce la normalizzazione per ingressi normalizzati.''',vectorsum(120),'I due contributi possono rinforzarsi oppure ridursi a seconda della fase relativa.')

s('L’asse della Hadamard',
r'''Scrivendo $H=(X+Z)/\sqrt2$, riconosciamo l'operatore $n\cdot\sigma$ del secondo modulo, con $n=(1,0,1)/\sqrt2$.

Un mezzo giro attorno a n ha matrice
\[R_n(\pi)=\cos(\pi/2)\I-i\sin(\pi/2)n\cdot\sigma=-iH.\]
Il fattore $-i$ è comune alle due ampiezze. H e questa rotazione raggiungono quindi lo stesso punto di Bloch.''',
bloch((0,.8,.6),(1,0,1),180,'Asse intermedio fra X e Z'),
r'''Richiamo: \href{../riferimenti/Modulo_02_Fondamenti_matematici.pdf}{Modulo 2, pp. 196--197}, operatore dell’asse e rotazione.''')
s('Le coordinate trasformate dalla Hadamard',
r'''Poniamo $d_0=(a+b)/\sqrt2$, $d_1=(a-b)/\sqrt2$. Il prodotto è
\[d_0^*d_1=\frac{|a|^2-|b|^2+b^*a-a^*b}{2}.\]
Se $a^*b=u+iv$, allora $b^*a-a^*b=-2iv$ e
\[r'_x=r_z,\qquad r'_y=-r_y.\]
La differenza dei moduli dà
\[r'_z=\frac{|a+b|^2-|a-b|^2}{2}=a^*b+b^*a=r_x.\]''',
bloch((0,.8,.6),(1,0,1),180,'X e Z si scambiano; Y cambia verso'),
r'''La formula verifica sull’intero stato la rotazione attorno alla bisettrice degli assi X e Z.''',
key='coordinate-h')


s('Esempio: H sullo stato ricorrente',
r'''Le due righe danno
\[H\ket\psi=\frac1{\sqrt{10}}\binom{1\cdot2+1\cdot i}{1\cdot2-1\cdot i}
=\frac1{\sqrt{10}}\binom{2+i}{2-i}.\]
Per le probabilità:
\[|2+i|^2=(2+i)(2-i)=4-i^2=5,\]
\[|2-i|^2=(2-i)(2+i)=5.\]
Quindi $p'_0=p'_1=5/10=1/2$.''',
bloch((0,.8,.6),(1,0,1),180,'L’arrivo sull’equatore'),
'Probabilità uguali nella base computazionale corrispondono alla coordinata Z nulla.')
s('Esempio: le coordinate dopo H',
r'''Moltiplichiamo il coniugato della prima ampiezza per la seconda:
\[(c'_0)^*c'_1=\frac{(2-i)(2-i)}{10}\]
\[=\frac{4-4i+i^2}{10}=\frac{3-4i}{10}.\]
Quindi
\[r'_x=2\frac3{10}=\frac35,\quad r'_y=2\frac{-4}{10}=-\frac45,\quad r'_z=0.\]
La quota nulla corrisponde a due esiti equiprobabili in Z.''',
bloch((.6,-.8,0),title='Il punto calcolato dopo H'),
r'''Si ritrova la mappa generale: la prima e la terza coordinata si scambiano, la seconda cambia segno.''',
key='esempio-coordinate-h')


s('Una fase regolabile',
r'''Definiamo
\[P(\varphi)=\begin{pmatrix}1&0\\0&e^{i\varphi}\end{pmatrix}.\]
La prima ampiezza resta invariata; la seconda viene moltiplicata per un numero di modulo uno.

Sulla sfera il punto ruota attorno a Z di un angolo $\varphi$.''',
bloch((0,.8,.6),(0,0,1),60,'Una fase di 60 gradi'),
'La fase relativa cambia senza modificare la coordinata Z e le probabilità associate a quella base.')
s('La fase nelle coordinate della sfera',
r'''La porta P pone $c'_0=c_0$ e $c'_1=e^{i\varphi}c_1$. Se $c_0^*c_1=(r_x+ir_y)/2$, allora
\[(c'_0)^*c'_1=\frac{(\cos\varphi+i\sin\varphi)(r_x+ir_y)}2.\]
Separando parte reale e immaginaria:
\[r'_x=r_x\cos\varphi-r_y\sin\varphi,\]
\[r'_y=r_x\sin\varphi+r_y\cos\varphi,\qquad r'_z=r_z.\]
Sono le coordinate di una rotazione nel piano XY, alla stessa quota.''',
bloch((0,.8,.6),(0,0,1),60,'Rotazione a quota costante'),
r'''Le due ampiezze conservano i moduli, mentre cambia la loro fase relativa.''',
key='coordinate-fase')

s('S e T come casi particolari',r'''Le due porte più ricorrenti sono
\[S=P(\pi/2)=\diag(1,i),\]
\[T=P(\pi/4)=\diag(1,e^{i\pi/4}).\]
S compie un quarto di giro attorno a Z; T un ottavo. I loro angoli si sommano quando le porte vengono applicate in sequenza.''',bloch((1,0,0),(0,0,1),45,'Un ottavo di giro: T'),'Il simbolo T indicherà sempre la porta di fase; la porta a tre qubit verrà chiamata Toffoli.')

s('Esempio: S cambia lo stato ricorrente',
r'''S moltiplica per i la seconda componente:
\[S\ket\psi=\frac1{\sqrt5}\binom{2}{i\cdot i}
=\frac1{\sqrt5}\binom2{-1}.\]
Le probabilità sono ancora $4/5$ e $1/5$.
\[c_0'^*c'_1=\frac2{\sqrt5}\frac{-1}{\sqrt5}=-\frac25.\]
Di conseguenza $r'_x=-4/5$, $r'_y=0$ e $r'_z=4/5-1/5=3/5$.''',
bloch((0,.8,.6),(0,0,1),90,'Prima S, poi la ricombinazione'),
'La fase relativa iniziale era π/2; aggiungendo π/2 diventa π.',
key='esempio-S')

s('Esempio: H dopo S',r'''La trasformazione successiva è
\[HS\ket\psi=\frac1{\sqrt{10}}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\binom2{-1}.\]
Calcolando ogni riga:
\[\frac1{\sqrt{10}}\binom{2-1}{2+1}
=\frac1{\sqrt{10}}\binom13.\]''',bloch((-.8,0,.6),(1,0,1),180,'La ricombinazione con H'),'Il contributo negativo riduce la prima componente e aumenta la seconda.',key='esempio-HS')

s('Le probabilità dopo la ricombinazione',
r'''Dallo stato $(1,3)^T/\sqrt{10}$ ricaviamo
\[p_0=\frac{1^2}{10}=\frac1{10},\qquad p_1=\frac{3^2}{10}=\frac9{10}.\]
La somma è uno. La fase introdotta da S ha modificato il risultato della successiva Hadamard e quindi la distribuzione finale.''',
bars(['$0$','$1$'],[.1,.9],title='Misura dopo S e H'),
'Con la sola H avevamo ottenuto 1/2 e 1/2. L’operazione precedente influenza la ricombinazione.')
s('Esempio: il punto dopo S e H',
r'''Lo stato finale ha ampiezze reali $c_0=1/\sqrt{10}$ e $c_1=3/\sqrt{10}$. Quindi
\[c_0^*c_1=\frac3{10},\qquad r_x=2\frac3{10}=\frac35,\]
\[r_y=0,\qquad r_z=\frac1{10}-\frac9{10}=-\frac45.\]
Il controllo della lunghezza dà $r_x^2+r_y^2+r_z^2=9/25+16/25=1$. La quota negativa corrisponde alla maggiore probabilità dell'esito 1.''',
bloch((.6,0,-.8),title='Lo stato dopo la ricombinazione'),
r'''La sfera e le barre delle probabilità rappresentano aspetti diversi dello stesso risultato.''',
key='coordinate-sh')


s('Inverse e potenze delle porte di fase',
r'''Per matrici diagonali:
\[P(\alpha)P(\beta)=\diag(1,e^{i\alpha}e^{i\beta})=P(\alpha+\beta).\]
Abbiamo usato $e^{i\alpha}e^{i\beta}=e^{i(\alpha+\beta)}$. I casi particolari danno
\[S^2=\diag(1,i^2)=Z,\]\[T^2=\diag(1,e^{i\pi/2})=S.\]
Inoltre $T^8=\diag(1,e^{2\pi i})=\I$.

Per $\beta=-\alpha$, il prodotto delle fasi è $e^0=1$: segue $P^{-1}(\alpha)=P(-\alpha)$.''',
bloch((1,0,0),(0,0,1),-90,'L’inversa di S'),
'Un angolo negativo descrive la rotazione nello stesso asse con verso opposto.')


s('Distinguere stati attraverso una misura',
r'''Confrontiamo $\ket+$ e $S\ket+=(1,i)^T/\sqrt2$. L'ampiezza per l'esito + è
\[\bra+S\ket+=\frac12(1,1)\binom1i=\frac{1+i}{2}.\]
Il suo modulo quadro vale
\[\frac{(1-i)(1+i)}4=\frac{1-i^2}4=\frac12.\]
Per $\ket+$ lo stesso esito è certo. Una lettura + è dunque compatibile con entrambe le preparazioni e non permette di identificarle con certezza.''',
pair_states((1,0,0),(0,1,0),r'$\ket+$',r'$S\ket+$','Stati non ortogonali'),
r'''La lettura − esclude la prima preparazione. Una singola lettura + lascia invece due possibilità.''')

s('Dalle porte note a un angolo qualsiasi',r'''X, Y, Z e H realizzano rotazioni particolari; S e T aggiungono due angoli attorno a Z.

Per preparare uno stato assegnato occorre poter scegliere anche angoli diversi. La forma delle rotazioni permetterà di ricavare quei valori direttamente dalle ampiezze desiderate.''',bloch((0,0,1),(0,1,0),60,'Un punto da raggiungere'),'La preparazione diventa un problema geometrico: scegliere un percorso dal polo allo stato assegnato.')
