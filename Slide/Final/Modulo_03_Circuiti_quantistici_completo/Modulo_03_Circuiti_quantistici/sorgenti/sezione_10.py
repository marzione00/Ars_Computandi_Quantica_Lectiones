part(3,'III · Costruzione dei circuiti e algoritmi','Componiamo operazioni elementari, specifichiamo una funzione reversibile e usiamo l’interferenza per ricavare una proprietà dei suoi valori.',deutsch())
section('Costruire operazioni più complesse','Le decomposizioni permettono di esprimere una trasformazione assegnata mediante porte più semplici, conservandone l’azione e le fasi necessarie.',wire([r'R_z(\delta)',r'R_y(\beta)',r'R_z(\alpha)']))

s('La trasformazione generale di un qubit',
r'''Usiamo il teorema di decomposizione di Eulero: ogni unitaria a un qubit può essere scritta come
\[U=e^{i\gamma}R_z(\alpha)R_y(\beta)R_z(\delta).\]
La fase globale aggiunge un parametro ai tre della rotazione. Nel circuito l'ordine è $R_z(\delta)$, $R_y(\beta)$, $R_z(\alpha)$.

Assumiamo il risultato generale e svolgiamo il prodotto, la scelta degli angoli per H e la verifica della porta ottenuta.''',
wire([r'R_z(\delta)',r'R_y(\beta)',r'R_z(\alpha)']),
r'''La dimostrazione generale del teorema è un approfondimento; le sue applicazioni qui usate vengono calcolate esplicitamente.''')

s('Il prodotto delle prime due rotazioni',r'''Poniamo $c=\cos(\beta/2)$, $s=\sin(\beta/2)$. Allora
\[R_y(\beta)R_z(\delta)=\begin{pmatrix}c&-s\\s&c\end{pmatrix}\begin{pmatrix}e^{-i\delta/2}&0\\0&e^{i\delta/2}\end{pmatrix}\]
\[=\begin{pmatrix}ce^{-i\delta/2}&-se^{i\delta/2}\\se^{-i\delta/2}&ce^{i\delta/2}\end{pmatrix}.\]
La moltiplicazione a destra assegna una fase a ciascuna colonna.''',bloch((0,0,1),(0,1,0),60,'Il tratto attorno a Y'),'La figura illustra la rotazione centrale. Il prodotto matriciale conserva anche le fasi delle colonne.')
s('Il prodotto completo di Eulero',r'''Moltiplicando a sinistra per $R_z(\alpha)$ otteniamo
\[\begin{pmatrix}
ce^{-i(\alpha+\delta)/2}&-se^{-i(\alpha-\delta)/2}\\
se^{i(\alpha-\delta)/2}&ce^{i(\alpha+\delta)/2}
\end{pmatrix}.\]
La prima riga acquisisce $e^{-i\alpha/2}$, la seconda $e^{i\alpha/2}$. Il fattore $e^{i\gamma}$ moltiplica poi tutti gli elementi.''',bloch((sqrt(3)/2,0,.5),(0,0,1),60,'Il tratto finale attorno a Z'),'Confrontando questa matrice con U si ricavano modulo e fasi dei coefficienti.')
s('Scegliere gli angoli per la Hadamard',
r'''Tutti gli elementi di H hanno modulo $1/\sqrt2$: scegliamo quindi $\cos(\beta/2)=\sin(\beta/2)=1/\sqrt2$, ossia $\beta=\pi/2$.

Possiamo porre $\alpha=0$ e chiedere che il rapporto fra gli elementi della prima riga sia 1:
\[\frac{-e^{i\delta/2}}{e^{-i\delta/2}}=-e^{i\delta}=1.\]
Una scelta è $\delta=\pi$. L'elemento in alto a sinistra diventa $-i/\sqrt2$; per ottenere $1/\sqrt2$ scegliamo $e^{i\gamma}=i$.''',
wire([r'R_z(\pi)',r'R_y(\pi/2)']),
r'''La successiva moltiplicazione verifica anche gli altri elementi, senza dedurli dal solo confronto dei moduli.''')

s('Esempio: la decomposizione di H',
r'''Con $\beta=\pi/2$, $\delta=\pi$ e $\alpha=0$:
\[R_y(\pi/2)R_z(\pi)
=\frac{-i}{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix}\]
\[=\frac{-i}{\sqrt2}\begin{pmatrix}1\cdot1+(-1)\cdot0&1\cdot0+(-1)(-1)\\1\cdot1+1\cdot0&1\cdot0+1\cdot(-1)\end{pmatrix}\]
\[=\frac{-i}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}=-iH.\]
Il fattore $e^{i\pi/2}=i$ restituisce esattamente H.''',
bloch((0,.8,.6),(1,0,1),180,'La stessa Hadamard'),
'La sequenza di rotazioni e la rotazione attorno all’asse intermedio descrivono la stessa porta a meno della fase indicata.')

s('Quando una fase globale diventa relativa',r'''Sul solo bersaglio, U e $e^{i\gamma}U$ producono lo stesso stato fisico.

Le versioni controllate sono però
\[CU=\diag(\I,U),\]
\[C(e^{i\gamma}U)=\diag(\I,e^{i\gamma}U).\]
Il secondo blocco ha una fase diversa dal primo: sul registro questa fase è relativa.''',circ([[r'\lstick{$A$}',r'\ctrl{1}',r'\qw'],[r'\lstick{$B$}',r'\gate{e^{i\gamma}U}',r'\qw']],'Una fase condizionata'),'La decomposizione di una porta controllata deve conservare anche la fase globale della porta di partenza.')

s('Esempio: controllare il segno meno',
r'''La matrice controllata è $C(-\I)=\diag(1,1,-1,-1)=Z\otimes\I$. Agendo su $\ket+\ket0$:
\[\frac{\ket{00}+\ket{10}}{\sqrt2}\longmapsto
\frac{\ket{00}-\ket{10}}{\sqrt2}=\ket-\ket0.\]
Per leggere X applichiamo H al controllo:
\[H\ket-=\frac12\binom{1-1}{1+1}=\ket1.\]
Senza la porta controllata, $H\ket+=\ket0$. La misura distingue i due circuiti con certezza.''',
bloch((1,0,0),(0,0,1),180,'Il controllo acquisisce la fase'),
'L’esempio spiega perché una fase eliminata troppo presto può cambiare il circuito composto.')

s('Le condizioni da imporre ai due rami',
r'''Cerchiamo un circuito che applichi C, una X controllata, B, una seconda X controllata e infine A.

Se il controllo vale 0, le due X non agiscono e il bersaglio deve ricevere $ABC=\I$.

Se il controllo vale 1, la sequenza deve dare $AXBXC=e^{-i\gamma}U$. Una porta $P(\gamma)$ sul controllo completerà il fattore di fase. Le due condizioni guidano la scelta dei tre fattori.''',
circ([[r'\qw',r'\ctrl{1}',r'\qw',r'\ctrl{1}',r'\gate{P(\gamma)}',r'\qw'],[r'\gate{C}',r'\targ{}',r'\gate{B}',r'\targ{}',r'\gate{A}',r'\qw']],'Due comportamenti da realizzare'),
r'''Prima fissiamo l’azione richiesta su ciascun settore del controllo; poi costruiamo i fattori.''')

s('Tre fattori per una porta controllata',
r'''Scriviamo $U=e^{i\gamma}R_z(\alpha)R_y(\beta)R_z(\delta)$ e definiamo
\[A=R_z(\alpha)R_y(\beta/2),\]
\[B=R_y(-\beta/2)R_z(-(\alpha+\delta)/2),\]
\[C=R_z((\delta-\alpha)/2).\]
Mostreremo che $ABC=\I$ e $AXBXC=e^{-i\gamma}U$.''',
wire(['C','B','A']),
'I nomi A, B e C indicano porte a un qubit. Il loro ordine nel circuito è inverso a quello nel prodotto.')

s('La verifica di ABC',r'''Nel prodotto le due rotazioni adiacenti attorno a Y si cancellano:
\[ABC=R_z(\alpha)R_z(-(\alpha+\delta)/2)R_z((\delta-\alpha)/2).\]
L'angolo totale vale
\[\alpha-\frac{\alpha+\delta}{2}+\frac{\delta-\alpha}{2}=0.\]
Pertanto $ABC=R_z(0)=\I$.''',bloch((1,0,0),(0,0,1),0,'Ritorno allo stesso punto'),'Questo è il comportamento richiesto quando il controllo vale zero.')
s('Verificare XYX e XZX',
r'''La moltiplicazione a sinistra per X scambia le righe:
\[XY=\begin{pmatrix}i&0\\0&-i\end{pmatrix},\qquad XZ=\begin{pmatrix}0&-1\\1&0\end{pmatrix}.\]
Moltiplicando a destra si scambiano le colonne:
\[XYX=\begin{pmatrix}0&i\\-i&0\end{pmatrix}=-Y,\]
\[XZX=\begin{pmatrix}-1&0\\0&1\end{pmatrix}=-Z.\]
Le due operazioni invertono il verso degli assi Y e Z.''',
bloch((0,0,1),(1,0,0),180,'Z diventa −Z'),
r'''La verifica matriciale stabilisce il segno da usare nelle rotazioni coniugate.''')

s('Il cambio di segno degli angoli',
r'''Per $\sigma=Y$ oppure Z, abbiamo $X\sigma X=-\sigma$. Nella forma chiusa della rotazione:
\[XR_\sigma(t)X=X\left(\cos\frac t2\I-i\sin\frac t2\sigma\right)X\]
\[=\cos\frac t2\I+i\sin\frac t2\sigma=R_\sigma(-t).\]
L'ultima uguaglianza usa $\cos(-t/2)=\cos(t/2)$ e $\sin(-t/2)=-\sin(t/2)$.''',
bloch((1,0,0),(0,0,1),-60,'L’asse Z cambia verso'),
'Queste relazioni permettono di far attraversare una X alle rotazioni mantenendo il controllo delle fasi.')


s('La verifica di AXBXC',
r'''Poniamo $q=(\alpha+\delta)/2$. Inserendo $X^2=\I$ fra i due fattori di B:
\[XBX=(XR_y(-\beta/2)X)(XR_z(-q)X)\]
\[=R_y(\beta/2)R_z(q).\]
Moltiplicando per A e C:
\[AXBXC=R_z(\alpha)R_y(\beta/2)R_y(\beta/2)\]
\[\hspace{6mm}R_z(q)R_z((\delta-\alpha)/2).\]
Gli angoli si sommano a $\beta$ e a $q+(\delta-\alpha)/2=\delta$, dando $e^{-i\gamma}U$.''',
wire(['C','X','B','X','A']),
'Gli angoli delle due coppie adiacenti si sommano rispettivamente a β e δ.')


s('Il circuito della U controllata',
r'''Sul bersaglio applichiamo C, CNOT, B, CNOT, A. Sul controllo inseriamo $P(\gamma)$.

Con controllo 0 il bersaglio riceve $ABC=\I$. Con controllo 1 riceve $AXBXC=e^{-i\gamma}U$ e la fase sul controllo completa il fattore mancante.''',
circ([[r'\qw',r'\ctrl{1}',r'\qw',r'\ctrl{1}',r'\gate{P(\gamma)}',r'\qw'],[r'\gate{C}',r'\targ{}',r'\gate{B}',r'\targ{}',r'\gate{A}',r'\qw']],'Due CNOT e porte a un qubit'),
'Il circuito realizza CU su ogni ingresso grazie alla linearità.')
s('La fase corretta su un controllo sovrapposto',
r'''Per un controllo $u\ket0+v\ket1$ e un bersaglio $\ket\psi$, le porte sul bersaglio danno
\[u\ket0\ket\psi+ve^{-i\gamma}\ket1U\ket\psi.\]
La porta $P(\gamma)$ moltiplica il secondo termine per $e^{i\gamma}$:
\[u\ket0\ket\psi+ve^{i\gamma}e^{-i\gamma}\ket1U\ket\psi\]
\[=u\ket0\ket\psi+v\ket1U\ket\psi.\]
Si ottiene l'azione di CU anche quando il controllo è in sovrapposizione.''',
circ([[r'\qw',r'\ctrl{1}',r'\qw',r'\ctrl{1}',r'\gate{P(\gamma)}',r'\qw'],[r'\gate{C}',r'\targ{}',r'\gate{B}',r'\targ{}',r'\gate{A}',r'\qw']],'La fase del secondo settore viene compensata'),
r'''La verifica tiene conto della fase relativa fra i due valori del controllo.''')
s('Esempio: costruire una rotazione controllata',
r'''Scegliamo $U=R_y(\pi/2)$, dunque $\alpha=\delta=\gamma=0$ e $\beta=\pi/2$. I fattori diventano
\[A=R_y(\pi/4),\quad B=R_y(-\pi/4),\quad C=\I.\]
Con controllo 0:
\[AB=R_y(\pi/4-\pi/4)=\I.\]
Con controllo 1, usando $XR_y(-\pi/4)X=R_y(\pi/4)$:
\[AXBX=R_y(\pi/4)R_y(\pi/4)=R_y(\pi/2).\]''',
circ([[r'\ctrl{1}',r'\qw',r'\ctrl{1}',r'\qw',r'\qw'],[r'\targ{}',r'\gate{R_y(-\pi/4)}',r'\targ{}',r'\gate{R_y(\pi/4)}',r'\qw']],'Un quarto di giro condizionato'),
r'''In questo esempio la fase γ è nulla, quindi non occorre una porta di fase sul controllo.''')
s('Esempio: la rotazione controllata su +0',
r'''Il ramo con controllo 0 lascia il bersaglio in 0. Nel ramo con controllo 1:
\[R_y(\pi/2)\ket0=\frac1{\sqrt2}\binom11=\ket+.\]
Applicando la linearità all'ingresso $\ket+\ket0$:
\[CU\ket+\ket0=\frac{\ket{00}}{\sqrt2}
+\frac{\ket{10}+\ket{11}}2.\]
Le quattro probabilità sono $1/2,0,1/4,1/4$, la cui somma vale uno.''',
ampgrid((r'1/\sqrt2','0','1/2','1/2')),
r'''Il medesimo circuito conserva il primo ramo e ruota il bersaglio nel secondo.''')

s('La porta Toffoli',r'''La Toffoli ha due controlli e un bersaglio:
\[\ket{a,b,c}\longmapsto\ket{a,b,c\oplus ab}.\]
Il bersaglio viene invertito quando entrambi i controlli valgono 1. Gli stati 110 e 111 si scambiano, mentre gli altri sei rimangono invariati.''',circ([[r'\lstick{$a$}',r'\ctrl{2}',r'\qw'],[r'\lstick{$b$}',r'\ctrl{1}',r'\qw'],[r'\lstick{$c$}',r'\targ{}',r'\qw']],'Due controlli per una negazione'),'Con c = 0 il bersaglio contiene AND(a,b), mentre i due ingressi vengono conservati.')

s('Una radice quadrata di X',
r'''Poniamo $V=HSH$. Il primo prodotto è
\[SH=\frac1{\sqrt2}\begin{pmatrix}1&1\\i&-i\end{pmatrix}.\]
Moltiplicando per H a sinistra:
\[V=\frac12\begin{pmatrix}1\cdot1+1\cdot i&1\cdot1+1\cdot(-i)\\1\cdot1-1\cdot i&1\cdot1-1\cdot(-i)\end{pmatrix}\]
\[=\frac12\begin{pmatrix}1+i&1-i\\1-i&1+i\end{pmatrix}.\]''',
bloch((0,0,1),(1,0,0),90,'V: un quarto di giro attorno a X'),
r'Esattamente, $V=e^{i\pi/4}R_x(\pi/2)$. ')
s('Verificare il quadrato e la fase di V',
r'''Usando $H^2=\I$ e $S^2=Z$:
\[V^2=HS(HH)SH=HS^2H=HZH=X.\]
Per riconoscere il movimento geometrico:
\[e^{i\pi/4}R_x(\pi/2)
=\frac{1+i}{2}\begin{pmatrix}1&-i\\-i&1\end{pmatrix}\]
\[=\frac12\begin{pmatrix}1+i&1-i\\1-i&1+i\end{pmatrix}=V.\]
Il quarto di giro attorno a X è accompagnato dalla fase globale indicata, che va conservata nella versione controllata.''',
bloch((0,0,1),(1,0,0),90,'V e la rotazione attorno a X'),
r'''La verifica collega la matrice, il suo quadrato e il punto finale sulla sfera.''')

s('Costruire Toffoli con V controllata',r'''Applichiamo sul bersaglio V controllata da b, poi $V^\dagger$ controllata da $a\oplus b$, infine V controllata da a.

Due CNOT fra i controlli producono temporaneamente $a\oplus b$ e ripristinano b. Il bersaglio riceve
\[V^{\,b-(a\oplus b)+a}.\]''',circ([[r'\qw',r'\ctrl{1}',r'\qw',r'\ctrl{1}',r'\ctrl{2}',r'\qw'],[r'\ctrl{1}',r'\targ{}',r'\ctrl{1}',r'\targ{}',r'\qw',r'\qw'],[r'\gate{V}',r'\qw',r'\gate{V^\dagger}',r'\qw',r'\gate{V}',r'\qw']],'Costruzione con una radice di X',inputs=('a','b','c')),'Le porte sul bersaglio sono potenze della stessa V e i loro esponenti si sommano.')

s('Verificare i quattro valori dei controlli',
r'''Calcoliamo l'esponente $E=b-(a\oplus b)+a$ in tutti i casi:
\[\begin{array}{cc|c|c}a&b&a\oplus b&E\\\hline
0&0&0&0-0+0=0\\0&1&1&1-1+0=0\\
1&0&1&0-1+1=0\\1&1&0&1-0+1=2
\end{array}\]
Quindi $E=2ab$ e il bersaglio riceve $V^0=\I$ nei primi tre casi, $V^2=X$ nell'ultimo. I due controlli sono stati ripristinati.''',
mapping((0,1,2,3),title='I controlli restano invariati'),
'Sostituendo ciascuna V controllata con due CNOT si ottiene una prima decomposizione con otto CNOT.')


s('Una decomposizione con sei CNOT',
r'''Una costruzione più breve usa sei CNOT, sette porte T o $T^\dagger$ e due Hadamard. Verifichiamo prima la parte diagonale compresa fra le Hadamard, seguendo le fasi sui valori della base.''',
circ([[r'\qw',r'\qw',r'\qw',r'\ctrl{2}',r'\qw',r'\qw',r'\qw',r'\ctrl{2}',r'\qw',r'\ctrl{1}',r'\gate{T_{6}}',r'\ctrl{1}',r'\qw',r'\qw'],[r'\qw',r'\ctrl{1}',r'\qw',r'\qw',r'\qw',r'\ctrl{1}',r'\qw',r'\qw',r'\gate{T_{5}}',r'\targ{}',r'\gate{T^\dagger_{7}}',r'\targ{}',r'\qw',r'\qw'],[r'\gate{H}',r'\targ{}',r'\gate{T^\dagger_{1}}',r'\targ{}',r'\gate{T_{2}}',r'\targ{}',r'\gate{T^\dagger_{3}}',r'\targ{}',r'\gate{T_{4}}',r'\qw',r'\qw',r'\qw',r'\gate{H}',r'\qw']],'Toffoli in porte elementari',width=13,inputs=('a','b','c')),
r'''I pedici numerano i sette contributi di fase; non modificano il tipo di porta T oppure T inversa.''',
key='toffoli',
wide=True)


s('Le fasi accumulate sul bersaglio',
r'''Fra le due H, chiamiamo c il valore del bersaglio nella base. Le prime quattro CNOT lo trasformano in
\[c\oplus b,\quad c\oplus b\oplus a,\quad c\oplus a,\quad c.\]
Una T applicata al valore z aggiunge $+z\pi/4$ alla fase; una $T^\dagger$ aggiunge $-z\pi/4$. Le porte 1--4 danno quindi, in unità di $\pi/4$,
\[\underbrace{-(c\oplus b)}_1+\underbrace{(c\oplus b\oplus a)}_2
\underbrace{-(c\oplus a)}_3+\underbrace{c}_4.\]''',
steps([r'1: $c\oplus b$, $T^\dagger$',r'2: $c\oplus b\oplus a$, $T$',r'3: $c\oplus a$, $T^\dagger$',r'4: $c$, $T$']),
'Dopo queste quattro CNOT il valore del bersaglio è tornato a c.')


s('Le fasi accumulate sui controlli',
r'''La porta 5 aggiunge b. La CNOT fra i controlli porta il secondo in $a\oplus b$; le porte 6 e 7 aggiungono rispettivamente a e $-(a\oplus b)$. L'ultima CNOT ripristina b.

Sommando i contributi delle sette porte:
\[\begin{aligned}E={}&\underbrace{a}_6+\underbrace{b}_5+\underbrace{c}_4
-\underbrace{(a\oplus b)}_7\\
&-\underbrace{(a\oplus c)}_3-\underbrace{(b\oplus c)}_1
+\underbrace{(a\oplus b\oplus c)}_2.
\end{aligned}\]
I valori della base sono ripristinati; resta il fattore $e^{i\pi E/4}$.''',
circ([[r'\ctrl{1}',r'\gate{T}',r'\ctrl{1}',r'\qw'],[r'\targ{}',r'\gate{T^\dagger}',r'\targ{}',r'\qw']],'Il contributo dei controlli'),
'Tutti e tre i valori della base sono ripristinati; rimane soltanto la fase.')

s('Dallo XOR di due bit allo XOR di tre',
r'''Per bit a e b, l'identità $a\oplus b=a+b-2ab$ si verifica sui quattro ingressi: dà 0,1,1,0 nell'ordine 00,01,10,11.

Poniamo $d=a\oplus b$. Allora
\[d\oplus c=d+c-2dc\]
\[=(a+b-2ab)+c-2(a+b-2ab)c\]
\[=a+b+c-2ab-2ac-2bc+4abc.\]
Abbiamo così espresso anche lo XOR triplo mediante somme e prodotti ordinari dei bit.''',
steps([r'$d=a+b-2ab$',r'$d\oplus c=d+c-2dc$',r'Sostituzione ed espansione']),
r'''Le operazioni a destra sono aritmetiche ordinarie; gli ingressi restano limitati a 0 e 1.''')

s('La fase complessiva è quella di CCZ',
r'''Abbreviamo $s=a+b+c$ e $q=ab+ac+bc$. La somma degli XOR a coppie è $2s-2q$, mentre lo XOR triplo è $s-2q+4abc$. Sostituendo:
\[E=s-(2s-2q)+(s-2q+4abc)\]
\[=(1-2+1)s+(2-2)q+4abc=4abc.\]
La fase vale $e^{i\pi E/4}=e^{i\pi abc}$: è $+1$ se $abc=0$ e $-1$ se $abc=1$. Questa è la porta CCZ.''',
phase_grid(),
'La parte fra le due Hadamard è una Z controllata da entrambi i qubit.')

s('Le due H completano la Toffoli',r'''Se $ab=0$, la parte centrale è l'identità sul bersaglio e le due H danno $H^2=\I$.

Se $ab=1$, la parte centrale è Z e si ha $HZH=X$.

Il circuito coincide quindi esattamente con la Toffoli, senza una fase residua dipendente dall'ingresso.''',circ([[r'\qw',r'\ctrl{2}',r'\qw',r'\qw'],[r'\qw',r'\ctrl{1}',r'\qw',r'\qw'],[r'\gate{H}',r'\gate{Z}',r'\gate{H}',r'\qw']],'Da CCZ a Toffoli'),'La verifica simbolica spiega il circuito oltre al confronto numerico delle matrici.')

s('Universalità esatta',
r'''Le porte arbitrarie a un qubit, insieme alla CNOT, consentono di realizzare ogni unitaria su un registro finito.

Il risultato è un teorema di decomposizione. La famiglia disponibile è continua, perché gli angoli delle porte a un qubit possono variare.

Le costruzioni precedenti ne illustrano alcuni casi concreti.''',
wire([r'U_1',r'U_2',r'U_3']),
r'''Teorema assunto: \href{https://arxiv.org/abs/quant-ph/9503016}{Barenco et al., Elementary gates for quantum computation (1995)}. L’esistenza non garantisce una decomposizione breve.''')


s('Universalità con un insieme finito',
r'''Assumiamo un secondo risultato di universalità: con $\{H,T,\CNOT\}$ si può approssimare ogni trasformazione del registro, a meno della fase globale complessiva, con precisione assegnata.

La dimostrazione dell'approssimazione richiede un argomento ulteriore. Il fatto che le sequenze finite di un alfabeto finito siano numerabili spiega soltanto perché non possano rappresentare esattamente tutte le unitarie della famiglia continua.''',
bloch((1,0,0),(0,0,1),45,'Un insieme discreto di istruzioni'),
r'''Teorema assunto: \href{https://arxiv.org/abs/quant-ph/9906054}{Boykin et al., On Universal and Fault-Tolerant Quantum Computing (1999)}.''')


s('Le risorse da contare',
r'''Il numero di porte conta le operazioni. La \emph{profondità} conta invece i livelli successivi, raggruppando nello stesso livello le porte che possono essere eseguite contemporaneamente su qubit distinti.

Nell'esempio, H e S iniziali occupano il primo livello; la CNOT il secondo; la H finale il terzo. Abbiamo quattro porte e profondità tre, assumendo che ogni porta occupi un livello.''',
depth_picture(),
r'''Il confronto richiede di dichiarare le porte disponibili, la possibilità di operazioni simultanee e il modello dei tempi.''')
s('Quando il tipo di porta modifica il costo',
r'''Due circuiti con lo stesso numero di porte possono richiedere risorse diverse, perché il dispositivo realizza direttamente soltanto alcune operazioni e le altre devono essere scomposte.

Anche le procedure di protezione dagli errori possono assegnare costi diversi ai vari tipi di porta. Perciò un confronto riporta separatamente numero di qubit, operazioni a uno e più qubit, profondità e ripetizioni della misura.''',
steps(['Qubit disponibili','Porte realizzate direttamente','Livelli successivi','Ripetizioni della preparazione']),
r'''Le risorse si valutano rispetto a un modello di macchina e a una precisione richiesti.''')


s('La simulazione dipende anche dalla struttura',
r'''Il vettore di stato generale contiene $2^n$ ampiezze. Un teorema di simulazione stabilisce però che i circuiti di H, S e CNOT, con ingresso $\ket0^{\otimes n}$ e misure di Pauli, ammettono una descrizione classica più compatta.

In questo risultato, \emph{efficiente} significa che il costo cresce al più come un polinomio nel numero di qubit e di operazioni. Assumiamo il teorema senza sviluppare qui l'algoritmo che lo dimostra; il circuito di Bell appartiene a questa famiglia.''',
bell(),
r'''Risultato assunto: \href{https://arxiv.org/abs/quant-ph/9807006}{Gottesman, The Heisenberg Representation of Quantum Computers (1998)}. L’entanglement da solo non determina il costo.''')

