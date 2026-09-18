part(3,'III · Stati e misura','Vettori e probabilità ora descrivono lo stesso esperimento: preparare uno stato, trasformarlo e misurare un’osservabile.',sphere())
section('Dal vettore al ket','Il vettore non dipende dalla base scelta per scriverlo. La notazione di Dirac rende esplicita questa distinzione.',sphere(),'ket')
slide('Lo stesso oggetto, una notazione diversa',r'''Indichiamo un vettore con $\ket\psi$. In una base ortonormale $\{\ket0,\ket1\}$,
\[\ket\psi=c_0\ket0+c_1\ket1\quad\longleftrightarrow\quad\begin{pmatrix}c_0\\c_1\end{pmatrix}.\]
Il ket è il vettore; la colonna è la sua rappresentazione nella base scelta.

In questa parte lavoriamo in dimensione finita e descriviamo anzitutto stati puri.''',amplitudes(),r'Un cambio di base cambia la colonna, mentre il ket rimane lo stesso oggetto.')
slide('Esempio ricorrente: normalizzare lo stato',r'''Partiamo da $\ket v=2\ket0+i\ket1$.
\[\|v\|^2=|2|^2+|i|^2=4+1=5.\]
Dividendo per $\sqrt5$:
\[\ket\psi=\frac{2\ket0+i\ket1}{\sqrt5}.\]
Controllo:
\[\|\psi\|^2=\frac45+\frac15=1.\]
Questo stato ricorrerà nei calcoli successivi.''',amplitudes(),r'Le due ampiezze hanno moduli $2/\sqrt5$ e $1/\sqrt5$ e differenza di fase $\pi/2$.',key='stato-ricorrente')
slide('Fase globale e stato fisico',r'''I ket normalizzati $\ket\psi$ ed $e^{i\gamma}\ket\psi$ rappresentano lo stesso stato puro.

Per ogni vettore di prova $\ket u$:
\[\braket{u}{e^{i\gamma}\psi}=e^{i\gamma}\braket u\psi,\]
\[|e^{i\gamma}\braket u\psi|^2=|\braket u\psi|^2.\]
Il fattore comune scompare nel modulo quadro. La fase globale non sposta il punto sulla sfera.''',sphere(),r'Lo stato puro corrisponde a una direzione complessa, non a un singolo rappresentante normalizzato.')
slide('La fase relativa distingue gli stati',r'''Consideriamo
\[\ket+=\frac{\ket0+\ket1}{\sqrt2},\qquad\ket-=\frac{\ket0-\ket1}{\sqrt2}.\]
Non esiste un unico fattore che cambi il segno della sola seconda componente lasciando ferma la prima.
\[\braket+-=\frac12(1-1)=0.\]
I due stati sono ortogonali.''',sphere_antipodes(),r'Sulla sfera, $\ket+$ è sul semiasse $+X$ e $\ket-$ sul semiasse opposto.')
slide('Ricavare i due angoli della sfera',r'''Dopo aver eliminato la fase globale, possiamo scegliere
\[c_0=\cos\frac\theta2,\qquad c_1=e^{i\phi}\sin\frac\theta2.\]
La normalizzazione è automatica:
\[|c_0|^2+|c_1|^2=\cos^2\frac\theta2+\sin^2\frac\theta2=1.\]
Con $0\le\theta\le\pi$, $0\le\phi<2\pi$, otteniamo tutti gli stati puri di un qubit.''',sphere(60,40),r'Ai poli una delle componenti è nulla e l’angolo azimutale non distingue stati diversi.')
slide('Coordinate di Bloch dalle ampiezze',r'''Per $\ket\psi=(c_0,c_1)^T$ normalizzato:
\[\begin{aligned}r_x&=2\Re(c_0^*c_1),\\r_y&=2\Im(c_0^*c_1),\\r_z&=|c_0|^2-|c_1|^2.\end{aligned}\]
Sostituendo la parametrizzazione:
\[r=(\sin\theta\cos\phi,\sin\theta\sin\phi,\cos\theta).\]
Per uno stato puro $\|r\|=1$.''',sphere(60,40),r'Gli assi della sfera descrivono proprietà dello stato e non direzioni spaziali del campo elettrico.')
slide('Dagli angoli alle coordinate di Bloch',r"""Moltiplichiamo le due ampiezze:
\[c_0^*c_1=\cos\frac\theta2\sin\frac\theta2e^{i\phi}=\frac12\sin\theta\,e^{i\phi}.\]
Prendendo parte reale e immaginaria:
\[r_x=\sin\theta\cos\phi,\quad r_y=\sin\theta\sin\phi.\]
La differenza dei moduli quadri dà
\[r_z=\cos^2\frac\theta2-\sin^2\frac\theta2=\cos\theta.\]
Quindi $\|r\|^2=\sin^2\theta(\cos^2\phi+\sin^2\phi)+\cos^2\theta=1$.""",sphere(60,40),r'Le identità di duplicazione spiegano la comparsa del mezzo angolo nelle ampiezze.')
slide('Esempio: lo stato ricorrente sulla sfera',r'''Con $c_0=2/\sqrt5$ e $c_1=i/\sqrt5$,
\[c_0^*c_1=\frac{2i}{5}.\]
Quindi
\[r_x=0,\qquad r_y=\frac45,\qquad r_z=\frac45-\frac15=\frac35.\]
Il controllo dà
\[\|r\|^2=0+\frac{16}{25}+\frac9{25}=1.\]
La fase relativa è $\phi=\pi/2$.''',sphere(),r'Lo stato giace nel piano $YZ$, con coordinata verticale $3/5$.')
slide('Polarizzazione: due angoli da non confondere',r'''Per una polarizzazione lineare inclinata di $\alpha$ rispetto a H, con $0\le\alpha\le\pi/2$,
\[\ket\psi=\cos\alpha\ket H+\sin\alpha\ket V.\]
Identificando H con $\ket0$ e V con $\ket1$:
\[r=(\sin2\alpha,0,\cos2\alpha).\]
L'angolo sulla sfera è $\theta=2\alpha$.

A $45^\circ$ nella polarizzazione corrispondono $90^\circ$ sulla sfera.''',spherepair(),r'Le polarizzazioni ortogonali H e V occupano punti antipodali sulla sfera.',key='angoli-bloch')
section('Bra e prodotto interno','Un bra applicato a un ket restituisce un numero complesso. Il suo modulo quadro entrerà nelle probabilità.',blocks(),'bra')
slide('Dal ket al bra',r'''Al ket $\ket\psi$ associamo il funzionale lineare $\bra\psi$.

In una base ortonormale:
\[\ket\psi\leftrightarrow\begin{pmatrix}c_0\\c_1\end{pmatrix},\quad\bra\psi\leftrightarrow\begin{pmatrix}c_0^*&c_1^*\end{pmatrix}.\]
Il passaggio da ket a bra è antilineare:
\[a\ket\phi+b\ket\psi\ \longmapsto\ a^*\bra\phi+b^*\bra\psi.\]''',blocks(),r'Il bra è lineare nell’argomento su cui agisce; è la corrispondenza ket-bra a coniugare gli scalari.')
slide('Esempio: costruire il bra e controllare la norma',r'''Per lo stato ricorrente,
\[\bra\psi=\frac1{\sqrt5}\begin{pmatrix}2&-i\end{pmatrix}.\]
\[\begin{aligned}\braket\psi\psi&=\frac15[2\cdot2+(-i)i]\\&=\frac15(4+1)=1.\end{aligned}\]
Il segno della seconda componente cambia perché $i^*=-i$.''',amplitudes((2/sqrt(5),0),(0,-1/sqrt(5)),r'Coefficienti del bra: $2,-i$'),r'Usare la sola trasposta darebbe $(4+i^2)/5=3/5$, che non è la norma quadra.')
slide('Esempio: una sovrapposizione fra due stati',r'''Sia $\ket\phi=\ket+=(\ket0+\ket1)/\sqrt2$.
\[\begin{aligned}\braket\phi\psi&=\frac1{\sqrt{10}}[1\cdot2+1\cdot i]\\&=\frac{2+i}{\sqrt{10}}.\end{aligned}\]
Il modulo quadro è
\[|\braket\phi\psi|^2=\frac{2^2+1^2}{10}=\frac12.\]
Il risultato è reale soltanto dopo aver preso il modulo quadro.''',complexfig(2/sqrt(10),1/sqrt(10),r'$\braket\phi\psi$'),r'Il prodotto interno è un’ampiezza complessa; non è già una probabilità.')
slide('Le coordinate come prodotti interni',r'''Per una base ortonormale $\{\ket k\}$,
\[\braket jk=\delta_{jk}.\]
Se $\ket\psi=\sum_kc_k\ket k$, allora
\[\braket j\psi=\sum_kc_k\braket jk=c_j.\]
Quindi
\[\ket\psi=\sum_k\braket k\psi\ket k.\]
È la stessa regola delle coordinate ortonormali della parte I.''',ketplane(35),r'Il diagramma è nel piano dei coefficienti reali; la formula vale anche per coefficienti complessi.')
slide('Esempio: cambiare base allo stato ricorrente',r'''Nella base $\{\ket+,\ket-\}$:
\[c_+=\frac{2+i}{\sqrt{10}},\qquad c_-=\frac{2-i}{\sqrt{10}}.\]
Ricostruiamo la prima componente:
\[\frac{c_++c_-}{\sqrt2}=\frac4{\sqrt{20}}=\frac2{\sqrt5}.\]
La seconda è
\[\frac{c_+-c_-}{\sqrt2}=\frac{2i}{\sqrt{20}}=\frac i{\sqrt5}.\]''',amplitudes((2/sqrt(10),1/sqrt(10)),(2/sqrt(10),-1/sqrt(10)),r'Coordinate nella base $+,-$'),r'Le nuove coordinate hanno entrambe modulo quadro $1/2$, ma fasi diverse.')
slide('Ortogonalità sul piano e sulla sfera',r'''Per due stati puri con vettori di Bloch $r,s$ separati da un angolo $\gamma$,
\[|\braket\phi\psi|^2=\frac{1+r\cdot s}{2}=\cos^2\frac\gamma2.\]
Per punti antipodali, $\gamma=\pi$ e la sovrapposizione è zero.

Per assi perpendicolari, $\gamma=\pi/2$ e il modulo quadro è $1/2$.''',sphere_antipodes(),r'Non si legge l’ortogonalità dei ket come perpendicolarità dei raggi di Bloch: gli stati ortogonali sono antipodali.')
slide('Ricavare la sovrapposizione sulla sfera',r"""Siano $\psi=(c_0,c_1)^T$ e $\phi=(d_0,d_1)^T$. Espandiamo il modulo quadro:
\[\begin{aligned}|\braket\phi\psi|^2&=|d_0^*c_0+d_1^*c_1|^2\\&=|d_0|^2|c_0|^2+|d_1|^2|c_1|^2\\&\quad+2\Re(d_0^*d_1c_0c_1^*).\end{aligned}\]
Dalla normalizzazione e da $r_z=|c_0|^2-|c_1|^2$:
\[|c_0|^2=\frac{1+r_z}{2},\quad|c_1|^2=\frac{1-r_z}{2}.\]
Per $d_0,d_1$ si usano le stesse formule con $s_z$.""",sphere_antipodes(),r'La sfera conserva anche i prodotti interni in modulo, non soltanto le probabilità nella base $0,1$.')
slide('Completare il calcolo della sovrapposizione',r"""I termini con i moduli sommano a
\[\frac{(1+s_z)(1+r_z)+(1-s_z)(1-r_z)}4=\frac{1+s_zr_z}{2}.\]
Poiché $d_0^*d_1=(s_x+is_y)/2$ e $c_0c_1^*=(r_x-ir_y)/2$, il termine incrociato è
\[2\Re\frac{(s_x+is_y)(r_x-ir_y)}4=\frac{s_xr_x+s_yr_y}{2}.\]
Sommando:
\[|\braket\phi\psi|^2=\frac{1+r\cdot s}{2}=\frac{1+\cos\gamma}{2}=\cos^2\frac\gamma2.\]""",sphere_antipodes(),r'Per stati puri $\|r\|=\|s\|=1$; per questo il loro prodotto scalare è $\cos\gamma$.')
section('Prodotto diadico e proiettori','Invertendo l’ordine di bra e ket si costruisce un operatore. I proiettori estraggono una componente dello stato.',projection(),'proiettori')
slide('Due ordini, due risultati',r'''Un bra seguito da un ket dà uno scalare:
\[\braket\phi\psi\in\C.\]
Un ket seguito da un bra dà un operatore:
\[\ket\psi\bra\phi:\mathcal H\to\mathcal H.\]
Su un terzo vettore agisce così:
\[(\ket\psi\bra\phi)\ket\chi=\braket\phi\chi\ket\psi.\]
Il risultato è nella direzione di $\ket\psi$.''',blocks('outer'),r'Il controllo del tipo del risultato aiuta a riconoscere un ordine di moltiplicazione sbagliato.')
slide('Esempio: prodotto diadico completo',r'''Con $\ket\psi=(2,i)^T/\sqrt5$ e $\ket\phi=(1,1)^T/\sqrt2$:
\[\ket\psi\bra\phi=\frac1{\sqrt{10}}\begin{pmatrix}2\\i\end{pmatrix}\begin{pmatrix}1&1\end{pmatrix}\]
\[=\frac1{\sqrt{10}}\begin{pmatrix}2\cdot1&2\cdot1\\i\cdot1&i\cdot1\end{pmatrix}=\frac1{\sqrt{10}}\begin{pmatrix}2&2\\i&i\end{pmatrix}.\]
La traccia è $(2+i)/\sqrt{10}=\braket\phi\psi$.''',joint(('2','2','i','i'),'amp'),r'La tabella mostra i coefficienti prima del fattore comune $1/\sqrt{10}$.')
slide('Il proiettore su uno stato',r'''Per $\ket u$ normalizzato,
\[P_u=\ket u\bra u.\]
\[P_u\ket\psi=\braket u\psi\ket u.\]
Le proprietà seguono direttamente:
\[P_u^2=\ket u\braket uu\bra u=P_u,\]
\[P_u^\dagger=P_u,\qquad\Tr P_u=\braket uu=1.\]
Per $u$ non normalizzato bisogna dividere per $\braket uu$.''',ketplane(35),r'La proiezione è un vettore generalmente più corto; la sua norma contiene l’informazione sul peso della componente.')
slide('Esempio: proiettore dello stato ricorrente',r'''\[P_\psi=\frac15\begin{pmatrix}2\\i\end{pmatrix}\begin{pmatrix}2&-i\end{pmatrix}=\frac15\begin{pmatrix}4&-2i\\2i&1\end{pmatrix}.\]
Verifichiamo l'idempotenza:
\[P_\psi^2=\frac1{25}\begin{pmatrix}16+4&-8i-2i\\8i+2i&4+1\end{pmatrix}\]
\[=\frac1{25}\begin{pmatrix}20&-10i\\10i&5\end{pmatrix}=P_\psi.\]
La traccia è $(4+1)/5=1$.''',sphere(),r'Il proiettore individua lo stesso stato puro indipendentemente dalla fase globale del ket.')
slide('Completezza e ricostruzione',r'''Per una base ortonormale:
\[\sum_k\ket k\bra k=I.\]
Applicandola a un ket:
\[\sum_k\ket k\braket k\psi=\ket\psi.\]
Per un qubit:
\[P_0=\begin{pmatrix}1&0\\0&0\end{pmatrix},\quad P_1=\begin{pmatrix}0&0\\0&1\end{pmatrix}.\]
$P_0+P_1=I$ e $P_0P_1=0$.''',ketplane(35),r'Le componenti ortogonali ricostruiscono il vettore; i loro moduli quadri ricostruiscono la norma quadra.')
section('Operatori e trasformazioni del qubit','Le matrici già studiate diventano operazioni su stati. Manteniamo distinta l’azione fisica da un cambio di coordinate.',sphere(60,35),'operatori')
slide('Scrivere un operatore in notazione di Dirac',r'''Inseriamo due volte l'identità:
\[A=IAI=\sum_{j,k}\ket j\bra jA\ket k\bra k.\]
Definendo $A_{jk}=\bra jA\ket k$,
\[A=\sum_{j,k}A_{jk}\ket j\bra k.\]
I coefficienti dipendono dalla base; l'operatore no.

L'aggiunto soddisfa $(\ket\psi\bra\phi)^\dagger=\ket\phi\bra\psi$.''',joint(('A_{00}','A_{01}','A_{10}','A_{11}'),'amp'),r'Gli elementi della tabella pesano gli operatori elementari $\ket j\bra k$.')
slide('Le tre matrici di Pauli',r'''\[X=\begin{pmatrix}0&1\\1&0\end{pmatrix}=\ket0\bra1+\ket1\bra0,\]
\[Y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}=-i\ket0\bra1+i\ket1\bra0,\]
\[Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}=\ket0\bra0-\ket1\bra1.\]
Sono hermitiane e unitarie; il loro quadrato è $I$.''',sphere(60,35),r'Gli autostati di ciascuna Pauli occupano i poli dell’asse corrispondente sulla sfera.')
slide('Esempio: applicare $Y$ allo stato ricorrente',r'''Per via matriciale:
\[\begin{aligned}Y\ket\psi&=\frac1{\sqrt5}\begin{pmatrix}0&-i\\i&0\end{pmatrix}\begin{pmatrix}2\\i\end{pmatrix}\\&=\frac1{\sqrt5}\begin{pmatrix}(-i)i\\2i\end{pmatrix}\\&=\frac1{\sqrt5}\begin{pmatrix}1\\2i\end{pmatrix}.\end{aligned}\]
La norma quadra è $(1+4)/5=1$.''',amplitudes((1/sqrt(5),0),(0,2/sqrt(5)),r'$Y\psi=(1,2i)^T/\sqrt5$'),r'La trasformazione cambia lo stato e conserva la normalizzazione.')
slide('Esempio: lo stesso calcolo con bra e ket',r'''Usiamo $\braket1\psi=i/\sqrt5$ e $\braket0\psi=2/\sqrt5$:
\[\begin{aligned}Y\ket\psi&=(-i\ket0\bra1+i\ket1\bra0)\ket\psi\\&=-i\frac{i}{\sqrt5}\ket0+i\frac2{\sqrt5}\ket1\\&=\frac1{\sqrt5}\ket0+\frac{2i}{\sqrt5}\ket1.\end{aligned}\]
Il risultato coincide con quello matriciale.''',amplitudes((1/sqrt(5),0),(0,2/sqrt(5)),r'Stesso stato, seconda via di calcolo'),r'La notazione di Dirac rende visibili i coefficienti selezionati da ciascun bra.')
slide('Hadamard: scambiare due basi',r'''Definiamo
\[H=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}.\]
Le colonne danno $H\ket0=\ket+$ e $H\ket1=\ket-$.
\[H^2=\frac12\begin{pmatrix}1+1&1-1\\1-1&1+1\end{pmatrix}=I.\]
Quindi $H\ket+=\ket0$, $H\ket-=\ket1$.

Qui $H$ indica Hadamard, non una hermitiana generica.''',sphere(90,0,r'$H\ket0=\ket+$'),r'Applicare la porta trasforma lo stato; riscriverne le coordinate in una nuova base non lo trasforma.')
slide('Esempio: una porta di fase',r'''La matrice
\[S=\begin{pmatrix}1&0\\0&i\end{pmatrix}\]
lascia la prima ampiezza invariata e moltiplica la seconda per $i$.
\[S\ket+=\frac1{\sqrt2}\begin{pmatrix}1\\i\end{pmatrix}=\ket{y+}.\]
La fase relativa passa da $0$ a $\pi/2$; i moduli delle due ampiezze non cambiano.''',sphere_rotation(),r'Sulla sfera, il punto passa da $+X$ a $+Y$ mediante una rotazione attorno a $Z$.')
slide('L’operatore che fissa l’asse di rotazione',r"""Poniamo $\sigma=(X,Y,Z)$ e scegliamo un versore reale $n$. Allora
\[N=n\cdot\sigma=\begin{pmatrix}n_z&n_x-in_y\\n_x+in_y&-n_z\end{pmatrix}.\]
Nel quadrato, i termini diagonali valgono $n_z^2+(n_x-in_y)(n_x+in_y)=\|n\|^2=1$.

Fuori diagonale:
\[n_z(n_x-in_y)+(n_x-in_y)(-n_z)=0.\]
L'altro elemento è il coniugato, dunque
\[N^2=I.\]""",sphere_rotation(65,0,90),r'Il caso disegnato usa $n=(0,0,1)$, quindi $N=Z$. La formula vale per ogni asse unitario.')
slide('Le porte come rotazioni sulla sfera',r'''A meno di una fase globale, una unitaria a un qubit si scrive
\[R_n(\alpha)=e^{-i\alpha(n\cdot\sigma)/2}.\]
Poiché $(n\cdot\sigma)^2=I$ per $\|n\|=1$,
\[R_n(\alpha)=\cos\frac\alpha2I-i\sin\frac\alpha2(n\cdot\sigma).\]
Il vettore di Bloch ruota di $\alpha$ attorno a $n$.

Per $\alpha=2\pi$, il ket cambia segno e il punto ritorna dov'era.''',sphere_rotation(65,0,90),r'La figura mostra una rotazione di $90^\circ$ attorno a $Z$. Una riflessione nel piano dei coefficienti reali può rappresentare una rotazione di mezzo giro sulla sfera: sono spazi diversi.')
section('Autostati e decomposizione spettrale','L’operatore determina i valori possibili di una misura. I suoi autospazi individuano le preparazioni con esito certo.',spectrum((1,-1),(.9,.1)),'autostati')
slide('Autostati: la stessa equazione già studiata',r'''In notazione di Dirac:
\[A\ket{u_k}=\lambda_k\ket{u_k}.\]
Per $A$ hermitiana, gli autovalori sono reali e si può scegliere una base ortonormale di autostati.

Per $Z$:
\[Z\ket0=+\ket0,\qquad Z\ket1=-\ket1.\]
I valori dell'osservabile sono $+1$ e $-1$, distinti dalle etichette degli stati $0$ e $1$.''',sphere(0,0,r'$0$'),r'I risultati di una misura sono autovalori; gli stati sono vettori.')
slide('Esempio: autostati di $Y$',r'''Il polinomio caratteristico è
\[\det(Y-\lambda I)=\lambda^2-(-i)i=\lambda^2-1.\]
Per $\lambda=+1$: $-c_0-ic_1=0$. Scegliendo $c_1=i$, si ottiene $c_0=1$.

Per $\lambda=-1$: $c_0-ic_1=0$. Scegliendo $c_1=-i$, si ottiene $c_0=1$.
\[\ket{y\pm}=\frac{\ket0\pm i\ket1}{\sqrt2}.\]''',sphere(90,90,r'$y+$'),r'I due autostati sono i punti antipodali sull’asse $Y$.')
slide('Esempio: proiettori e spettro di $Y$',r'''\[P_+=\ket{y+}\bra{y+}=\frac12\begin{pmatrix}1&-i\\i&1\end{pmatrix},\]
\[P_-=\ket{y-}\bra{y-}=\frac12\begin{pmatrix}1&i\\-i&1\end{pmatrix}.\]
La somma è $I$; la differenza è
\[P_+-P_-=\frac12\begin{pmatrix}0&-2i\\2i&0\end{pmatrix}=Y.\]''',spectrum((1,-1),(.5,.5)),r'Lo spettro assegna $+1$ al primo autospazio e $-1$ al secondo; i pesi della figura si riferiscono alla preparazione $\ket0$.')
slide('Esempio: costruire un’osservabile dai risultati',r'''Vogliamo il valore $2$ su $\ket+$ e il valore $0$ su $\ket-$.
\[A=2\ket+\bra++0\ket-\bra-.\]
\[A=2\cdot\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}=\begin{pmatrix}1&1\\1&1\end{pmatrix}.\]
Controlliamo:
\[A(1,1)^T=2(1,1)^T,\qquad A(1,-1)^T=0.\]''',gridmat(1,1,1,1,'$A=2P_+$'),r'Il piano dei coefficienti reali mostra una direzione conservata e amplificata, e una direzione annullata.')
slide('Spettro degenere e traccia',r'''In generale, sommando sugli autovalori distinti,
\[A=\sum_k\lambda_kP_k.\]
Se $E_k$ ha dimensione $d_k$:
\[P_k=\sum_{j=1}^{d_k}\ket{u_{kj}}\bra{u_{kj}},\qquad\Tr P_k=d_k.\]
Quindi
\[\Tr A=\sum_k\lambda_kd_k.\]
Per $\operatorname{diag}(2,2,5)$ si ottiene $2\cdot2+5\cdot1=9$.''',steps(['Valore $2$: due direzioni','Valore $5$: una direzione','Traccia: $2+2+5=9$']),r'Gli esiti distinti di una misura proiettiva possono essere meno della dimensione dello spazio.')
section('Regola di Born','Lo stato determina i pesi degli autospazi. Da questi pesi segue una distribuzione di probabilità ordinaria.',bars(['$+1$','$-1$'],[.9,.1]),'born')
slide('Dalle componenti alle probabilità',r'''Per uno stato puro normalizzato e una misura proiettiva di $A=\sum_k\lambda_kP_k$,
\[P(\lambda_k)=\|P_k\ket\psi\|^2=\bra\psi P_k\ket\psi.\]
Se l'autovalore è semplice:
\[P(\lambda_k)=|\braket{u_k}{\psi}|^2.\]
Questa è la regola di Born: collega la preparazione alle probabilità osservabili.''',ketplane(35),r'La regola è un postulato fisico. L’algebra ne verifica la coerenza con la normalizzazione.')
slide('Perché i pesi sommano a uno',r'''Ogni peso è una norma quadra, quindi è non negativo.

Usando la completezza:
\[\begin{aligned}\sum_kP(\lambda_k)&=\sum_k\bra\psi P_k\ket\psi\\&=\bra\psi\left(\sum_kP_k\right)\ket\psi\\&=\bra\psi I\ket\psi=1.\end{aligned}\]
Le componenti ortogonali ricostruiscono la norma quadra iniziale.''',ketplane(35),r'La somma uno dipende da due condizioni: stato normalizzato e misura completa.')
slide('Esempio: misura di $Z$',r'''Per $\ket\psi=(2\ket0+i\ket1)/\sqrt5$,
\[\braket0\psi=\frac2{\sqrt5},\qquad\braket1\psi=\frac i{\sqrt5}.\]
Quindi
\[P_Z(+1)=\left|\frac2{\sqrt5}\right|^2=\frac45,\]
\[P_Z(-1)=\left|\frac i{\sqrt5}\right|^2=\frac15.\]
La somma è $(4+1)/5=1$.''',bars(['$+1$','$-1$'],[.8,.2],'Misura di $Z$'),r'I pesi dipendono dai moduli delle componenti nella base di misura scelta.')
slide('Esempio: misura di $X$',r'''Gli autostati di $X$ sono $\ket+$ e $\ket-$.
\[\braket+\psi=\frac{2+i}{\sqrt{10}},\qquad\braket-\psi=\frac{2-i}{\sqrt{10}}.\]
\[P_X(+1)=\frac{|2+i|^2}{10}=\frac{4+1}{10}=\frac12,\]
\[P_X(-1)=\frac{|2-i|^2}{10}=\frac{4+1}{10}=\frac12.\]
La preparazione è la stessa della misura di $Z$.''',bars(['$+1$','$-1$'],[.5,.5],'Misura di $X$'),r'Cambiando osservabile cambia la base in cui si calcolano le componenti.')
slide('Esempio: misura di $Y$',r'''I bra degli autostati sono $(1,\mp i)/\sqrt2$.
\[\begin{aligned}\braket{y+}{\psi}&=\frac{2+(-i)i}{\sqrt{10}}=\frac3{\sqrt{10}},\\\braket{y-}{\psi}&=\frac{2+i\cdot i}{\sqrt{10}}=\frac1{\sqrt{10}}.\end{aligned}\]
Quindi
\[P_Y(+1)=\frac9{10},\qquad P_Y(-1)=\frac1{10}.\]''',bars(['$+1$','$-1$'],[.9,.1],'Misura di $Y$'),r'Il coniugio nel bra converte la fase relativa in un diverso bilanciamento delle probabilità.')
slide('Esempio: una misura con degenerazione',r'''Siano $A=\operatorname{diag}(2,2,5)$ e
\[\ket\chi=\frac13(1,2,2)^T.\]
La norma quadra è $(1+4+4)/9=1$.
\[P_2\ket\chi=\frac13(1,2,0)^T,\quad P_5\ket\chi=\frac13(0,0,2)^T.\]
Le probabilità sono
\[P(2)=\frac{1+4}{9}=\frac59,\qquad P(5)=\frac49.\]''',bars(['$2$','$5$'],[5/9,4/9],'Due esiti, tre dimensioni'),r'Per l’esito 2 si sommano i pesi di entrambe le direzioni del suo autospazio.')
slide('Esempio: Born e polarizzazione lineare',r'''Una preparazione lineare a $\alpha$ e un analizzatore a $\beta$ hanno coefficienti reali.
\[\begin{aligned}\braket\beta\alpha&=\cos\beta\cos\alpha+\sin\beta\sin\alpha\\&=\cos(\alpha-\beta).\end{aligned}\]
Quindi $P=\cos^2(\alpha-\beta)$.

Per $\alpha=30^\circ$, $\beta=0$:
\[P=\left(\frac{\sqrt3}{2}\right)^2=\frac34.\]''',ketplane(30),r'È la stessa dipendenza osservata nella lezione precedente, ora ricavata dal prodotto interno.')
section('Misura e aggiornamento dello stato','Il risultato seleziona un autospazio. Per prevedere una seconda misura occorre conoscere anche lo stato che rimane.',sphere(0,0,r'$0$'),'misura')
slide('Proiezione e rinormalizzazione',r'''Per una misura proiettiva ideale, ottenuto l'esito $\lambda_k$ con probabilità non nulla,
\[\ket{\psi'}=\frac{P_k\ket\psi}{\sqrt{P(\lambda_k)}}.\]
La prima operazione seleziona la componente; la divisione la riporta a norma uno.

Per un autovalore semplice lo stato risultante è l'autostato corrispondente, a meno di fase globale.''',steps(['$\\ket\\psi$','$P_k\\ket\\psi$','$\\|P_k\\ket\\psi\\|^2=P(\\lambda_k)$','$\\ket{\\psi\\prime}=P_k\\ket\\psi/\\sqrt{P(\\lambda_k)}$']),r'La formula descrive l’aggiornamento condizionato al risultato osservato, per il modello ideale di misura adottato.')
slide('Esempio: dopo l’esito $+1$ di $Y$',r'''Abbiamo $\braket{y+}{\psi}=3/\sqrt{10}$.
\[P_+\ket\psi=\ket{y+}\braket{y+}{\psi}=\frac3{\sqrt{10}}\ket{y+}.\]
La norma è $3/\sqrt{10}$. Quindi
\[\ket{\psi'}=\frac{(3/\sqrt{10})\ket{y+}}{3/\sqrt{10}}=\ket{y+}.\]
Una nuova misura di $Y$ dà $+1$ con probabilità uno.''',sphere(90,90,r'$y+$'),r'La ripetibilità vale se la seconda misura è immediata e non intervengono altre trasformazioni.')
slide('Esempio: aggiornamento dentro un autospazio',r'''Riprendiamo $A=\operatorname{diag}(2,2,5)$ e $\chi=(1,2,2)^T/3$.

Dopo l'esito $2$:
\[\ket{\chi'}=\frac{(1,2,0)^T/3}{\sqrt{5/9}}=\frac1{\sqrt5}(1,2,0)^T.\]
La misura conserva la combinazione delle prime due componenti.
\[A\ket{\chi'}=2\ket{\chi'}.\]''',plane([(1,0,'$e_1$',B),(0,1,'$e_2$',G),(1,2,'$(1,2,0)$',R)],3),r'L’esito degenere seleziona un sottospazio, senza scegliere necessariamente un singolo vettore della base.')
slide('Esempio: preparare $\\ket0$ e misurare $Z$',r'''Partiamo da $\ket0$. Poiché
\[Z\ket0=+\ket0,\]
la prima misura dà $+1$ con certezza e lascia lo stato $\ket0$.

Ripetendo subito $Z$:
\[P(+1)=|\braket00|^2=1,\]
\[P(-1)=|\braket10|^2=0.\]
Inseriamo ora una misura diversa fra le due.''',sphere(0,0,r'$0$'),r'Questo è il riferimento con cui confrontare la sequenza $Z\to X\to Z$.')
slide('Esempio: inserire una misura di $X$',r'''Scriviamo
\[\ket0=\frac{\ket++\ket-}{\sqrt2}.\]
La misura di $X$ dà due possibilità:
\[P_X(+1)=\frac12,\quad\ket{\psi'}=\ket+,\]
\[P_X(-1)=\frac12,\quad\ket{\psi'}=\ket-.\]
I due risultati preparano stati diversi da $\ket0$.''',tree(['$X:+1$','$X:-1$','$Z:+1$','$Z:-1$','$Z:+1$','$Z:-1$']),r'Entrambi i rami successivi di misura di $Z$ hanno probabilità condizionata $1/2$.')
slide('Esempio: chiudere la sequenza $Z\\to X\\to Z$',r'''Da $\ket\pm$:
\[|\braket0\pm|^2=|\braket1\pm|^2=\frac12.\]
Per la probabilità totale:
\[\begin{aligned}P(Z{=}+1)&=P(X{=}+1)\frac12+P(X{=}-1)\frac12\\&=\frac12\frac12+\frac12\frac12=\frac12.\end{aligned}\]
Anche $P(Z=-1)=1/2$.

Senza la misura intermedia, il risultato sarebbe rimasto certo.''',bars(['$+1$','$-1$'],[.5,.5],'Ultima misura di $Z$'),r'La distribuzione finale mostra l’effetto della misura intermedia sullo stato.')
slide('Condizionamento classico e misura quantistica',r'''Il condizionamento classico aggiorna una distribuzione dopo un'informazione.

La misura proiettiva aggiorna lo stato mediante un proiettore, e ciò cambia in generale le previsioni per osservabili diverse.

La sola somiglianza fra ``selezionare e normalizzare'' non rende equivalenti le due descrizioni. La sequenza appena calcolata mostra perché occorre specificare anche quale misura è stata eseguita.''',steps(['Informazione ottenuta','Osservabile misurata','Stato condizionato','Probabilità delle misure successive']),r'Una discussione dei modelli classici alternativi richiede ipotesi ulteriori; non segue dalla sola formula di aggiornamento.')
section('Valori medi e dispersioni quantistiche','La distribuzione degli esiti si studia con gli strumenti della probabilità. Il formalismo offre anche una via diretta, senza diagonalizzare.',sphere(),'medieq')
slide('Derivare il valore medio',r'''Dalla regola di Born:
\[\begin{aligned}\langle A\rangle_\psi&=\sum_k\lambda_kP(\lambda_k)\\&=\sum_k\lambda_k\bra\psi P_k\ket\psi\\&=\bra\psi\left(\sum_k\lambda_kP_k\right)\ket\psi\\&=\bra\psi A\ket\psi.\end{aligned}\]
Il calcolo diretto usa matrice e stato; la via spettrale usa esiti e probabilità.''',masses([-1,1],[.1,.9]),r'Il valore medio è una proprietà della coppia stato-osservabile, non del solo spettro.')
slide('Esempio: media di $Y$ per due vie',r'''Sappiamo che $Y\psi=(1,2i)^T/\sqrt5$.
\[\begin{aligned}\bra\psi Y\ket\psi&=\frac15(2,-i)\begin{pmatrix}1\\2i\end{pmatrix}\\&=\frac15[2+(-i)(2i)]\\&=\frac{2+2}{5}=\frac45.\end{aligned}\]
Dalla distribuzione:
\[\langle Y\rangle=(+1)\frac9{10}+(-1)\frac1{10}=\frac45.\]''',masses([-1,1],[.1,.9]),r'Il baricentro si trova in $4/5$, vicino all’esito più probabile $+1$.')
slide('Esempio: varianza e scarto di $Y$',r'''Poiché $Y^2=I$,
\[\langle Y^2\rangle=\braket\psi\psi=1.\]
\[(\Delta Y)^2=1-\left(\frac45\right)^2=1-\frac{16}{25}=\frac9{25}.\]
\[\Delta Y=\frac35.\]
Dalla distribuzione, lo stesso momento secondo è
\[(+1)^2\frac9{10}+(-1)^2\frac1{10}=1.\]''',masses([-1,1],[.1,.9],True),r'La dispersione è diversa da zero perché lo stato non è un autostato di $Y$.')
slide('Esempio: le tre componenti della sfera',r'''Per lo stato ricorrente:
\[\langle X\rangle=0,\quad\langle Y\rangle=\frac45,\quad\langle Z\rangle=\frac35.\]
Poiché $X^2=Y^2=Z^2=I$,
\[\Delta X=1,\quad\Delta Y=\sqrt{1-16/25}=\frac35,\]
\[\Delta Z=\sqrt{1-9/25}=\frac45.\]
Il vettore dei valori medi è proprio $r=(0,4/5,3/5)$.''',sphere(),r'La geometria della sfera raccoglie le medie delle tre misure; le dispersioni si ricavano dalle stesse coordinate.')
slide('Quando una misura è certa',r'''Per $a=\langle A\rangle$,
\[\begin{aligned}(\Delta A)^2&=\bra\psi(A-aI)^2\ket\psi\\&=\|(A-aI)\ket\psi\|^2.\end{aligned}\]
La varianza è zero se e solo se
\[(A-aI)\ket\psi=0.\]
Quindi lo stato è un autostato di $A$.

In presenza di degenerazione può essere qualsiasi vettore normalizzato dell'autospazio selezionato.''',bars(['$a_1$','$a_2$','$a_3$'],[0,1,0]),r'Esito certo significa concentrazione su un valore, non necessariamente su un unico vettore della base.')
section('Osservabili incompatibili','Le basi di misura possono essere diverse. Il commutatore e le dispersioni descrivono aspetti distinti di questa incompatibilità.',uncertainty(),'incompatibili')
slide('Compatibilità e base comune',r'''Due osservabili hermitiane in dimensione finita ammettono una base comune di autostati se e solo se
\[[A,B]=0.\]
Nella base comune entrambi gli operatori sono diagonali, quindi $AB=BA$.

Per misure proiettive ideali con proiettori commutanti, le probabilità congiunte non dipendono dall'ordine.''',steps(['Base propria comune','Entrambe le matrici diagonali','$AB=BA$','Proiettori commutanti']),r'Due operatori che non commutano possono comunque condividere qualche autovettore in dimensione maggiore di due.')
slide('Derivare il limite di Robertson',r'''Poniamo $\widetilde A=A-\langle A\rangle I$ e $\widetilde B=B-\langle B\rangle I$.

Cauchy–Schwarz applicata a $\widetilde A\psi$ e $\widetilde B\psi$ dà
\[\Delta A\Delta B\ge|\bra\psi\widetilde A\widetilde B\ket\psi|.\]
Per ogni complesso $z$, $|z|\ge|\Im z|$.

La parte immaginaria del prodotto è
\[\Im\langle\widetilde A\widetilde B\rangle=\frac{\langle[A,B]\rangle}{2i}.\]''',complexfig(1,1,'$z$'),r'Si passa dal modulo di un numero complesso al modulo della sua componente immaginaria.')
slide('Il limite dipende dalla preparazione',r'''Otteniamo
\[\Delta A\Delta B\ge\frac12|\langle[A,B]\rangle_\psi|.\]
Il membro di destra dipende dallo stato.

Può annullarsi anche se gli operatori non commutano: in quel caso questa disuguaglianza non fornisce un limite positivo.

Le dispersioni riguardano serie di misure su copie preparate nello stesso stato.''',uncertainty(),r'Robertson riguarda la dispersione intrinseca nella preparazione; non è una formula per l’errore dello strumento.')
slide('Esempio: calcolare $[Y,Z]$',r'''\[YZ=\begin{pmatrix}0&i\\i&0\end{pmatrix},\qquad ZY=\begin{pmatrix}0&-i\\-i&0\end{pmatrix}.\]
Sottraendo:
\[\begin{aligned}[Y,Z]&=\begin{pmatrix}0&i-(-i)\\i-(-i)&0\end{pmatrix}\\&=\begin{pmatrix}0&2i\\2i&0\end{pmatrix}=2iX.\end{aligned}\]
Il limite diventa
\[\Delta Y\Delta Z\ge|\langle X\rangle|.\]''',sphere(90,0,r'$+$'),r'Per questa coppia, è la coordinata $X$ dello stato a determinare il limite inferiore di Robertson.')
slide('Esempio: saturazione nello stato $\\ket+$',r'''Per $\ket+=(1,1)^T/\sqrt2$:
\[\langle X\rangle=1,\qquad\langle Y\rangle=\langle Z\rangle=0.\]
Poiché $Y^2=Z^2=I$,
\[\Delta Y=\sqrt{1-0}=1,\quad\Delta Z=1.\]
Quindi
\[\Delta Y\Delta Z=1=|\langle X\rangle|.\]
L'uguaglianza vale per questa preparazione.''',sphere(90,0,r'$+$'),r'Il valore 1 non è un limite universale per tutti gli stati.')
slide('Esempio: lo stesso limite in un altro stato',r'''Nello stato $\ket{y+}$,
\[\langle Y\rangle=1,\quad\langle Z\rangle=0,\quad\langle X\rangle=0.\]
Quindi
\[\Delta Y=0,\quad\Delta Z=1,\quad\Delta Y\Delta Z=0.\]
Robertson dà $0\ge0$.

L'incompatibilità di $Y$ e $Z$ rimane, ma non impone un prodotto sempre maggiore o uguale a uno.''',sphere(90,90,r'$y+$'),r'Per Pauli diverse nessuno stato è autostato di entrambe, anche quando il limite di Robertson è nullo.')
slide('Una lettura geometrica per $X$ e $Z$',r'''Per un qubit, $r_x^2+r_y^2+r_z^2\le1$.
\[\begin{aligned}(\Delta X)^2+(\Delta Z)^2&=(1-r_x^2)+(1-r_z^2)\\&=2-r_x^2-r_z^2\\&\ge1.\end{aligned}\]
Le due dispersioni non possono annullarsi insieme.

La frontiera $(\Delta X)^2+(\Delta Z)^2=1$ corrisponde agli stati puri nel piano $XZ$.''',uncertainty(),r'Questo vincolo sulla somma è specifico delle osservabili di Pauli e completa la lettura del prodotto di Robertson.')
section('Sistemi composti','Le quattro ampiezze descrivono la coppia. Non sempre possono essere ricostruite a partire da due stati separati.',joint(('1/\\sqrt2','0','0','1/\\sqrt2'),'amp'),'composti')
slide('La notazione per due sistemi',r'''Scriviamo
\[\ket a\otimes\ket b=\ket{ab}.\]
Per due qubit scegliamo l'ordine
\[\ket{00},\ket{01},\ket{10},\ket{11}.\]
Un vettore generale è
\[\ket\Psi=a\ket{00}+b\ket{01}+c\ket{10}+d\ket{11}.\]
La normalizzazione richiede $|a|^2+|b|^2+|c|^2+|d|^2=1$.''',joint(('a','b','c','d'),'amp'),r'Una cella per ogni coppia di alternative, con un’ampiezza complessa in ciascuna cella.')
slide('Esempio: uno stato prodotto',r'''Prepariamo $\ket+\otimes\ket1$.
\[\begin{aligned}\ket+\otimes\ket1&=\frac1{\sqrt2}(\ket0+\ket1)\otimes\ket1\\&=\frac1{\sqrt2}(\ket{01}+\ket{11}).\end{aligned}\]
La colonna è $(0,1,0,1)^T/\sqrt2$.

Nella base scelta gli esiti 01 e 11 hanno probabilità $1/2$; il secondo qubit dà sempre 1.''',joint(('0','1/\\sqrt2','0','1/\\sqrt2'),'amp'),r'La tabella delle ampiezze si fattorizza nel prodotto della colonna del primo sistema e della riga del secondo.')
slide('Esempio: uno stato che non si fattorizza',r'''Consideriamo
\[\ket\Phi=\frac{\ket{00}+\ket{11}}{\sqrt2}.\]
Se fosse $(u_0\ket0+u_1\ket1)\otimes(v_0\ket0+v_1\ket1)$, avremmo
\[u_0v_0=\frac1{\sqrt2},\qquad u_1v_1=\frac1{\sqrt2},\]
\[u_0v_1=0,\qquad u_1v_0=0.\]
Il primo prodotto impone $u_0,v_0\ne0$. I due zeri impongono $u_1=v_1=0$, in contraddizione con l'ultimo prodotto.''',joint(('1/\\sqrt2','0','0','1/\\sqrt2'),'amp'),r'Per stati puri, l’impossibilità di fattorizzare il vettore definisce l’entanglement.')
slide('Esempio: misurare il primo qubit',r'''Sul primo fattore il proiettore è $P_0\otimes I$.
\[(P_0\otimes I)\ket\Phi=\frac1{\sqrt2}\ket{00}.\]
La probabilità è $1/2$; dividendo per $\sqrt{1/2}$ rimane $\ket{00}$.

L'altro esito ha probabilità $1/2$ e lascia $\ket{11}$.

La distribuzione del secondo qubit, senza conoscere il primo esito, resta $1/2,1/2$.''',correlatedtree(),r'La previsione condizionata sul secondo sistema cambia; questo non permette di inviare un segnale scegliendo l’esito casuale.')
slide('Esempio: la stessa coppia nella base $+,-$',r'''Usiamo $\ket0=(\ket++\ket-)/\sqrt2$ e $\ket1=(\ket+-\ket-)/\sqrt2$.
\[\ket{00}=\frac12(\ket{++}+\ket{+-}+\ket{-+}+\ket{--}),\]
\[\ket{11}=\frac12(\ket{++}-\ket{+-}-\ket{-+}+\ket{--}).\]
Sommando e dividendo per $\sqrt2$:
\[\ket\Phi=\frac{\ket{++}+\ket{--}}{\sqrt2}.\]''',joint(('1/\\sqrt2','0','0','1/\\sqrt2'),'amp',labels=('+','-')),r'Anche nella nuova base gli esiti sono uguali con certezza; le etichette di riga e colonna ora sono $+,-$.')
slide('Esempio: distinguere correlazione ed entanglement',r'''Una sorgente classica che sceglie $\ket{00}$ oppure $\ket{11}$ con probabilità $1/2$ riproduce le statistiche di $\ket\Phi$ nella base $0,1$.

Nella base $+,-$, da ciascuno dei due stati prodotto ogni coppia ha probabilità $1/4$.
\[P(++ )=\frac12\frac14+\frac12\frac14=\frac14.\]
Lo stesso vale per $+-, -+, --$.

Per $\ket\Phi$, invece, i pesi sono $(1/2,0,0,1/2)$.''',joint(('1/4','1/4','1/4','1/4'),labels=('+','-')),r'Una sola base di misura non basta a distinguere queste due preparazioni. La tabella mostra la miscela nella base $+,-$.')
section('Un esperimento calcolato dall’inizio alla fine','Stato, operatore, spettro, probabilità e aggiornamento: ogni risultato diventa il dato del passaggio successivo.',sphere(),'finale')
slide('Il problema conclusivo',r'''Siano
\[A=\begin{pmatrix}1&1-i\\1+i&0\end{pmatrix},\qquad\ket\psi=\frac1{\sqrt5}\begin{pmatrix}2\\i\end{pmatrix}.\]
Calcoliamo gli esiti possibili, le loro probabilità, media e dispersione; infine lo stato dopo l'esito maggiore.

Verifichiamo ogni quantità anche attraverso una seconda via quando disponibile.''',sphere(),r'Lo stato è quello già usato: cambia l’osservabile, quindi cambia la base di misura.')
slide('Passo 1: hermitianità e polinomio',r'''La diagonale è reale e gli elementi fuori diagonale sono coniugati: $A^\dagger=A$.
\[\begin{aligned}\det(A-\lambda I)&=(1-\lambda)(-\lambda)-(1-i)(1+i)\\&=\lambda^2-\lambda-2\\&=(\lambda-2)(\lambda+1).\end{aligned}\]
Gli esiti possibili sono
\[\lambda_1=2,\qquad\lambda_2=-1.\]''',spectrum((2,-1)),r'Gli autovalori dipendono dall’operatore. Per ricavare le probabilità occorrono anche gli autostati e la preparazione.')
slide('Passo 2: primo autostato',r'''Per $\lambda_1=2$ la prima riga di $(A-2I)u=0$ dà
\[-u_0+(1-i)u_1=0.\]
Scegliamo $u_1=1$, quindi $u_0=1-i$.
\[\|(1-i,1)^T\|^2=2+1=3.\]
\[\ket{u_1}=\frac1{\sqrt3}\begin{pmatrix}1-i\\1\end{pmatrix}.\]
Controllo della seconda riga: $(1+i)(1-i)-2=0$.''',amplitudes((1/sqrt(3),-1/sqrt(3)),(1/sqrt(3),0),r'Autostato dell’esito $2$'),r'Il coniugio determina il segno della componente immaginaria nel futuro bra.')
slide('Passo 3: secondo autostato',r'''Per $\lambda_2=-1$:
\[2u_0+(1-i)u_1=0.\]
Con $u_1=2$, otteniamo $u_0=-1+i$.
\[\ket{u_2}=\frac1{\sqrt6}\begin{pmatrix}-1+i\\2\end{pmatrix}.\]
Il prodotto interno è
\[\braket{u_1}{u_2}=\frac{(1+i)(-1+i)+2}{\sqrt{18}}=\frac{-2+2}{\sqrt{18}}=0.\]''',amplitudes((-1/sqrt(6),1/sqrt(6)),(2/sqrt(6),0),r'Autostato dell’esito $-1$'),r'Le norme sono uno e gli autostati sono ortogonali: la base di misura è completa.')
slide('Passo 4: i proiettori',r'''\[P_1=\frac13\begin{pmatrix}1-i\\1\end{pmatrix}\begin{pmatrix}1+i&1\end{pmatrix}\]
\[=\frac13\begin{pmatrix}2&1-i\\1+i&1\end{pmatrix},\]
\[P_2=\frac16\begin{pmatrix}-1+i\\2\end{pmatrix}\begin{pmatrix}-1-i&2\end{pmatrix}\]
\[=\frac16\begin{pmatrix}2&-2+2i\\-2-2i&4\end{pmatrix}.\]
Ogni elemento è un prodotto colonna-riga.''',blocks('outer'),r'I proiettori saranno usati sia per le probabilità sia per lo stato successivo alla misura.')
slide('Passo 5: completezza e ricostruzione',r'''Con denominatore 6, gli elementi fuori diagonale sono $(2-2i)+(-2+2i)=0$ e il suo coniugato.
\[P_1+P_2=\frac16\begin{pmatrix}4+2&0\\0&2+4\end{pmatrix}=I.\]
Per $2P_1-P_2$, fuori diagonale troviamo $(4-4i)-(-2+2i)=6-6i$ e il suo coniugato.
\[2P_1-P_2=\frac16\begin{pmatrix}8-2&6-6i\\6+6i&4-4\end{pmatrix}\]
\[=\begin{pmatrix}1&1-i\\1+i&0\end{pmatrix}=A.\]''',steps(['$P_1+P_2=I$','Due componenti complete','$A=2P_1-P_2$']),r'Completezza e ricostruzione controllano segni e normalizzazioni.')
slide('Passo 6: ampiezze degli esiti',r'''Il primo bra è $(1+i,1)/\sqrt3$:
\[\braket{u_1}{\psi}=\frac{2(1+i)+i}{\sqrt{15}}=\frac{2+3i}{\sqrt{15}}.\]
Il secondo è $(-1-i,2)/\sqrt6$:
\[\braket{u_2}{\psi}=\frac{2(-1-i)+2i}{\sqrt{30}}=\frac{-2}{\sqrt{30}}.\]
I numeri ottenuti sono ancora ampiezze.''',complexfig(2/sqrt(15),3/sqrt(15),r'$\braket{u_1}{\psi}$'),r'Il modulo dell’ampiezza, non la sua sola parte reale, determina la probabilità.')
slide('Passo 7: probabilità',r'''Prendiamo i moduli quadri:
\[P(2)=\frac{|2+3i|^2}{15}=\frac{4+9}{15}=\frac{13}{15},\]
\[P(-1)=\frac{|-2|^2}{30}=\frac4{30}=\frac2{15}.\]
Controllo:
\[P(2)+P(-1)=\frac{13+2}{15}=1.\]''',bars(['$-1$','$2$'],[2/15,13/15]),r'La distribuzione è sbilanciata verso l’esito 2, ma entrambi gli esiti sono possibili.')
slide('Passo 8: media e momento secondo',r'''Usiamo la distribuzione appena ottenuta:
\[\begin{aligned}\langle A\rangle&=2\frac{13}{15}-1\frac2{15}\\&=\frac{26-2}{15}=\frac85.\end{aligned}\]
\[\begin{aligned}\langle A^2\rangle&=2^2\frac{13}{15}+(-1)^2\frac2{15}\\&=\frac{52+2}{15}=\frac{18}{5}.\end{aligned}\]''',masses([-1,2],[2/15,13/15]),r'Il valore medio $8/5=1{,}6$ è compreso fra $-1$ e $2$.')
slide('Passo 9: dispersione',r'''\[\begin{aligned}(\Delta A)^2&=\frac{18}{5}-\left(\frac85\right)^2\\&=\frac{90-64}{25}=\frac{26}{25}.\end{aligned}\]
Quindi $\Delta A=\sqrt{26}/5\simeq1{,}02$.
Verifica dagli scarti:
\[\frac{13}{15}\left(2-\frac85\right)^2+\frac2{15}\left(-1-\frac85\right)^2\]
\[=\frac{13\cdot4+2\cdot169}{375}=\frac{390}{375}=\frac{26}{25}.\]''',masses([-1,2],[2/15,13/15],True),r'Il calcolo dagli scarti conferma $26/25$.')
slide('Passo 10: controllo matriciale della media',r'''Il prodotto matrice-vettore è
\[A\ket\psi=\frac1{\sqrt5}\begin{pmatrix}2+(1-i)i\\2(1+i)\end{pmatrix}=\frac1{\sqrt5}\begin{pmatrix}3+i\\2+2i\end{pmatrix}.\]
Quindi
\[\begin{aligned}\bra\psi A\ket\psi&=\frac15[2(3+i)+(-i)(2+2i)]\\&=\frac15(6+2i-2i+2)=\frac85.\end{aligned}\]''',amplitudes((.6,.2),(.4,.4),r'$A\psi$: componenti in scala comune'),r'Le parti immaginarie si cancellano, come previsto per una forma quadratica hermitiana.')
slide('Passo 11: controllo del momento secondo',r'''Moltiplicando $A$ per sé stessa:
\[A^2=\begin{pmatrix}1+2&1-i\\1+i&2\end{pmatrix}=\begin{pmatrix}3&1-i\\1+i&2\end{pmatrix}.\]
\[A^2\ket\psi=\frac1{\sqrt5}\begin{pmatrix}6+(1-i)i\\2(1+i)+2i\end{pmatrix}=\frac1{\sqrt5}\begin{pmatrix}7+i\\2+4i\end{pmatrix}.\]
\[\bra\psi A^2\ket\psi=\frac{2(7+i)-i(2+4i)}5=\frac{18}{5}.\]''',steps(['$A^2$','$A^2\\ket\\psi$','$\\bra\\psi A^2\\ket\\psi=18/5$']),r'Anche il secondo momento coincide con il valore ottenuto dalla distribuzione.')
slide('Passo 12: lo stato dopo l’esito maggiore',r'''Ottenuto l'esito 2:
\[P_1\ket\psi=\frac{2+3i}{\sqrt{15}}\ket{u_1}.\]
La norma è $\sqrt{13/15}$. Dividendo:
\[\ket{\psi'}=\frac{2+3i}{\sqrt{13}}\ket{u_1}.\]
Il prefattore ha modulo uno: lo stato fisico è quello di $\ket{u_1}$.

Una seconda misura di $A$ restituisce 2 con certezza e ha dispersione nulla.''',amplitudes((1/sqrt(3),-1/sqrt(3)),(1/sqrt(3),0),r'Stato finale: $u_1$ a meno di fase'),r'La normalizzazione dello stato proiettato e l’irrilevanza della fase globale intervengono entrambe nell’ultimo passaggio.')
slide('Il calcolo ora descrive un esperimento',r'''La geometria individua componenti e trasformazioni. L'algebra consente di calcolarle. La probabilità permette di confrontare la previsione con molte ripetizioni.

Nel simulatore, ogni misura richiede due risultati: la distribuzione degli esiti e lo stato condizionato all'esito estratto.

Gli esempi della prima lezione possono ora essere ricostruiti con gli strumenti sviluppati qui.''',steps(['Preparare $\\ket\\psi$','Trasformare con $U$','Calcolare i pesi di Born','Estrarre l’esito e aggiornare']),r'Il formalismo collega una preparazione concreta alle statistiche delle misure successive.')
slide('Riferimenti per proseguire',r'''\textbf{Algebra lineare.} Gilbert Strang, \emph{Introduction to Linear Algebra}: basi, ortogonalità, autovalori e diagonalizzazione.

\textbf{Probabilità.} Joseph K. Blitzstein e Jessica Hwang, \emph{Introduction to Probability}: distribuzioni, condizionamento e variabili congiunte.

\textbf{Formalismo quantistico.} John Preskill, \href{https://www.preskill.caltech.edu/ph219/chap2_15.pdf}{\emph{Lecture Notes for Ph219/CS219}, capitolo 2}: stati, osservabili, misura e sistemi composti.''',sphere(),r'Convenzioni del modulo: prodotto interno lineare nel secondo argomento; basi ortonormali; misure proiettive ideali.')
