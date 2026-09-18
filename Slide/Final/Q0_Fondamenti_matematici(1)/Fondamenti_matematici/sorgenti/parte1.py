part(1,'I · Vettori e trasformazioni','Dalle ampiezze alle coordinate, dalle coordinate alle operazioni che un simulatore deve eseguire.',basisfig())
slide('Dalle figure della prima lezione ai numeri',r'''La polarizzazione ci ha permesso di confrontare preparazioni, trasformazioni e misure. La sfera di Bloch ne ha raccolto le relazioni geometriche.

Ora vogliamo calcolare gli esiti anche quando gli angoli non sono quelli dei casi più semplici.

Servono numeri che conservino modulo e fase, vettori che raccolgano le ampiezze e operazioni che le trasformino.''',sphere(60,25),r'La geometria rimane il riferimento mentre costruiamo il linguaggio del calcolo.')
slide('Che cosa deve conservare una descrizione',r'''Due preparazioni possono dare gli stessi conteggi in una misura e risultati diversi dopo una trasformazione.

Per questo conservare soltanto le probabilità iniziali non basta.

Descriveremo prima le ampiezze, poi le loro trasformazioni e infine la regola che produce le probabilità.''',amplitudes(),r'I simboli di Dirac entreranno nella terza parte, quando vettori e prodotti saranno già familiari.')
slide('Quale geometria stiamo guardando?',r'''Un piano cartesiano rappresenta vettori reali a due componenti. Un piano complesso rappresenta una sola componente complessa.

Per due componenti complesse useremo due piani, oppure una rappresentazione dello stato sulla sfera di Bloch quando avremo introdotto le sue coordinate.

Le didascalie indicheranno sempre quale spazio è rappresentato.''',amplitudes((.6,.3),(.2,-.4),r'Due componenti complesse'),r'Un diagramma piano di un esempio reale non pretende di rappresentare tutto lo spazio complesso.')
section('Numeri complessi','Le ampiezze hanno modulo e fase. Un punto del piano permette di conservare entrambe le informazioni.',complexfig(2,1),'complessi')
slide('Una nuova coordinata per la fase',r'''Definiamo $i$ mediante $i^2=-1$. Un numero complesso ha la forma
\[z=a+ib,\qquad a,b\in\R.\]
La parte reale è $a$; la parte immaginaria è il numero reale $b$.

Nel piano, $z$ è il punto $(a,b)$. Per esempio $2+i$ corrisponde a $(2,1)$.''',complexfig(2,1,'$2+i$'),r'Le due coordinate descrivono un solo numero complesso.')
slide('Somma: si sommano le componenti',r'''Per $z=a+ib$ e $w=c+id$,
\[z+w=(a+c)+i(b+d).\]
\textbf{Esempio.} Con $z=2+i$, $w=-1+2i$:
\[\begin{aligned}z+w&=(2-1)+i(1+2)\\&=1+3i.\end{aligned}\]
La somma è la diagonale del parallelogramma.''',plane([(2,1,'$z$',B),(-1,2,'$w$',G),(1,3,'$z+w$',R)],4,('\\Re','\\Im'),[((2,1),(1,3),G),((-1,2),(1,3),B)]),r'Si può traslare la freccia di $w$ sulla punta di $z$, mantenendone lunghezza e direzione.')
slide('Prodotto: sviluppare e usare $i^2=-1$',r'''Si moltiplicano i binomi:
\[\begin{aligned}(a+ib)(c+id)&=ac+iad+ibc+i^2bd\\&=(ac-bd)+i(ad+bc).\end{aligned}\]
\textbf{Esempio.}
\[\begin{aligned}(3-2i)(1+4i)&=3+12i-2i-8i^2\\&=3+10i+8\\&=11+10i.\end{aligned}\]''',complexfig(11,10,'$zw$'),r'Il segno del termine reale $-bd$ deriva direttamente da $i^2=-1$.')
slide('Coniugio: una riflessione nel piano',r'''Il coniugato di $z=a+ib$ è
\[z^*=a-ib.\]
Per $z=3-2i$ si ottiene $z^*=3+2i$.
\[\begin{aligned}zz^*&=(3-2i)(3+2i)\\&=9+6i-6i-4i^2\\&=9+4=13.\end{aligned}\]
Il prodotto è reale e non negativo.''',complexfig(3,-2,'$z$',True),r'Il coniugio cambia il segno della coordinata verticale e conserva la distanza dall’origine.')
slide('Modulo e normalizzazione',r'''La distanza dall'origine è
\[|z|=\sqrt{a^2+b^2},\qquad |z|^2=zz^*.\]
Per $z=3-2i$:
\[|z|=\sqrt{9+4}=\sqrt{13}.\]
Il numero $u=z/|z|$ ha modulo uno:
\[|u|^2=\frac{|z|^2}{13}=1.\]
Si conserva la direzione e si cambia la lunghezza.''',complexfig(3,-2,'$z$'),r'$z^2$ e $|z|^2$ sono operazioni diverse: $(3-2i)^2=5-12i$, mentre $|3-2i|^2=13$.')
slide('Divisione: rendere reale il denominatore',r'''Per $w\ne0$ moltiplichiamo sopra e sotto per $w^*$:
\[\frac zw=\frac{zw^*}{|w|^2}.\]
\textbf{Esempio.}
\[\begin{aligned}\frac{1+2i}{2-i}&=\frac{(1+2i)(2+i)}{(2-i)(2+i)}\\&=\frac{2+i+4i+2i^2}{4+1}\\&=\frac{5i}{5}=i.\end{aligned}\]
Controllo: $i(2-i)=2i-i^2=1+2i$.''',complexfig(0,1,'$i$'),r'La divisione è possibile perché $|w|^2>0$ quando $w\ne0$.')
slide('Forma polare: distanza e angolo',r'''Per $z\ne0$ poniamo $r=|z|$ e scegliamo un argomento $\theta$:
\[a=r\cos\theta,\qquad b=r\sin\theta.\]
La formula di Eulero dà
\[e^{i\theta}=\cos\theta+i\sin\theta,\]
quindi
\[z=r e^{i\theta}.\]
Gli angoli che differiscono di $2\pi$ rappresentano lo stesso punto.''',phasecircle(60),r'Il modulo descrive la distanza; l’argomento descrive la fase. Per $z=0$ l’argomento non è definito.')
slide('Esempio: riconoscere il quadrante',r'''Sia $z=1-i\sqrt3$.
\[r=\sqrt{1^2+(-\sqrt3)^2}=\sqrt4=2.\]
Le coordinate hanno segni $+$ e $-$: il punto è nel quarto quadrante.
\[\cos\theta=\frac12,\quad\sin\theta=-\frac{\sqrt3}{2}.\]
Possiamo scegliere $\theta=-\pi/3$, quindi
\[z=2e^{-i\pi/3}.\]''',complexfig(1,-sqrt(3),'$1-i\\sqrt3$'),r'Il rapporto fra le coordinate da solo non distingue quadranti opposti.')
slide('Prodotti e potenze diventano rotazioni',r'''In forma polare,
\[r_1e^{i\theta_1}r_2e^{i\theta_2}=r_1r_2e^{i(\theta_1+\theta_2)}.\]
Per $z=2e^{-i\pi/3}$:
\[\begin{aligned}z^3&=2^3e^{-i\pi}\\&=8\,[\cos(-\pi)+i\sin(-\pi)]\\&=8(-1+0i)=-8.\end{aligned}\]
Il modulo diventa $8$; l'angolo viene triplicato.''',complexfig(-8,0,'$z^3=-8$'),r'Moltiplicare per un numero di modulo uno produce una rotazione senza dilatazione.')
slide('Esempio: le quattro radici di uno',r'''Cerchiamo $z^4=1$. Scriviamo $z=re^{i\theta}$:
\[r^4=1\Rightarrow r=1,\qquad4\theta=2k\pi.\]
Per $k=0,1,2,3$:
\[\theta=0,\frac\pi2,\pi,\frac{3\pi}2.\]
Le radici sono $1,i,-1,-i$.

Elevandole alla quarta si ritrova sempre $1$; per $k=4$ ricomincia lo stesso elenco.''',plane([(1,0,'$1$',B),(0,1,'$i$',G),(-1,0,'$-1$',R),(0,-1,'$-i$',O)],1.5,('\\Re','\\Im'),grid=False),r'Le radici sono equidistanti sulla circonferenza unitaria.')
section('Vettori, basi e coordinate','Una sola ampiezza è un numero. Per descrivere più alternative dobbiamo raccogliere più ampiezze.',basisfig(),'basi')
slide('Vettori e combinazioni lineari',r'''Un vettore di $\C^n$ raccoglie $n$ numeri complessi. Somma e prodotto per uno scalare agiscono su ogni componente.
\[\alpha v+\beta w=\begin{pmatrix}\alpha v_1+\beta w_1\\\vdots\\\alpha v_n+\beta w_n\end{pmatrix}.\]
Nel caso reale a due componenti, la somma si costruisce traslando le frecce.''',plane([(2,0,'$v$',B),(0,1,'$w$',G),(2,1,'$v+w$',R)],3),r'Nel caso complesso ciascuna componente possiede a sua volta modulo e fase.')
slide('Esempio: costruire una combinazione',r'''Siano $v=(1,1)^T$, $w=(1,-1)^T$.
\[\begin{aligned}2v-w&=2\begin{pmatrix}1\\1\end{pmatrix}-\begin{pmatrix}1\\-1\end{pmatrix}\\&=\begin{pmatrix}2-1\\2-(-1)\end{pmatrix}\\&=\begin{pmatrix}1\\3\end{pmatrix}.\end{aligned}\]
Si raddoppia $v$ e si aggiunge il vettore opposto a $w$.''',plane([(2,2,'$2v$',B),(-1,1,'$-w$',G),(1,3,'$2v-w$',R)],4,segments=[((2,2),(1,3),G)]),r'La costruzione geometrica segue lo stesso ordine della somma per componenti.')
slide('Indipendenza: nessuna direzione superflua',r'''I vettori $v_1,\ldots,v_m$ sono indipendenti se
\[\sum_k c_kv_k=0\quad\Rightarrow\quad c_k=0\ \text{per ogni }k.\]
Se uno dei vettori si ottiene dagli altri, l'elenco è dipendente.

Per esempio $v_3=v_1+v_2$ produce la relazione non banale $v_1+v_2-v_3=0$.''',plane([(2,0,'$v_1$',B),(0,1.5,'$v_2$',G),(2,1.5,'$v_3$',R)],3),r'L’indipendenza riguarda l’intero elenco, non soltanto coppie di vettori.')
slide('Esempio: indipendenza risolvendo le equazioni',r'''Per $b_1=(1,1)^T$, $b_2=(1,-1)^T$ imponiamo
\[c_1b_1+c_2b_2=0.\]
Le due componenti danno
\[c_1+c_2=0,\qquad c_1-c_2=0.\]
Sommando: $2c_1=0$, quindi $c_1=0$.

Dalla prima: $c_2=-c_1=0$. I due vettori sono indipendenti.''',basisfig((0,0)),r'Due direzioni indipendenti generano tutto il piano reale; gli stessi vettori formano anche una base di $\C^2$ sugli scalari complessi.')
slide('Base: rappresentare ogni vettore una sola volta',r'''Una base è un elenco indipendente che genera lo spazio. Nella base $B=(b_1,\ldots,b_n)$,
\[v=c_1b_1+\cdots+c_nb_n.\]
La colonna $[v]_B=(c_1,\ldots,c_n)^T$ contiene le coordinate.

Se esistessero due scritture diverse, sottraendole otterremmo una relazione di dipendenza. Le coordinate sono quindi uniche.''',basisfig((3,-1)),r'Il vettore è l’oggetto; le coordinate sono la sua descrizione nella base scelta.')
slide('Esempio: coordinate nella base delle diagonali',r'''Scriviamo $v=(3,-1)^T$ nella base $b_1=(1,1)^T$, $b_2=(1,-1)^T$:
\[\begin{pmatrix}3\\-1\end{pmatrix}=\begin{pmatrix}c_1+c_2\\c_1-c_2\end{pmatrix}.\]
Sommando le equazioni: $2c_1=2$, dunque $c_1=1$.

Sottraendo: $2c_2=4$, dunque $c_2=2$.
\[[v]_B=\begin{pmatrix}1\\2\end{pmatrix}.\]''',basisfig((3,-1)),r'Controllo: $(1,1)^T+2(1,-1)^T=(3,-1)^T$.')
slide('Dimensione e sottospazi',r'''Il sottospazio generato da $v_1,\ldots,v_m$ contiene tutte le loro combinazioni lineari.

La dimensione è il numero di vettori di una base. In $\C^n$:
\[\dim\C^n=n.\]
Più di $n$ vettori sono dipendenti; meno di $n$ non possono generare tutto lo spazio.

Un vettore non nullo genera una retta complessa.''',plane([(1,1,'$v$',R),(2,2,'$2v$',B),(-1,-1,'$-v$',G)],3),r'La figura mostra i multipli reali di $v$; i multipli complessi appartengono alla retta complessa generata da $v$.')
slide('Esempio: tre vettori in tre dimensioni',r'''Poniamo i vettori nelle colonne:
\[M=\begin{pmatrix}1&0&1\\0&1&1\\1&1&0\end{pmatrix}.\]
Prima $R_3\leftarrow R_3-R_1$, poi $R_3\leftarrow R_3-R_2$:
\[M\longrightarrow\begin{pmatrix}1&0&1\\0&1&1\\0&1&-1\end{pmatrix}\longrightarrow\begin{pmatrix}1&0&1\\0&1&1\\0&0&-2\end{pmatrix}.\]
Tre pivot: tre colonne indipendenti, quindi una base di $\C^3$.''',vectors3(),r'Le operazioni di riga sono invertibili e conservano le relazioni di dipendenza fra le colonne.')
section('Prodotto interno e ortogonalità','Per misurare lunghezze e proiezioni occorre un prodotto compatibile con i coefficienti complessi.',projection(),'interno')
slide('Il prodotto interno complesso',r'''Adottiamo la convenzione
\[\langle u,v\rangle=u^\dagger v=\sum_k u_k^*v_k.\]
È lineare in $v$, antilineare in $u$:
\[\langle\alpha u,\beta v\rangle=\alpha^*\beta\langle u,v\rangle.\]
Inoltre
\[\langle v,u\rangle=\langle u,v\rangle^*,\quad\langle v,v\rangle\ge0.\]
L'ultimo valore si annulla soltanto per $v=0$.''',amplitudes((1,0),(0,1),r'$v=(1,i)^T$'),r'Il coniugio rende la somma $\langle v,v\rangle=\sum_k|v_k|^2$ reale e non negativa.')
slide('Esempio: perché serve il coniugio',r'''Per $v=(1,i)^T$, la somma dei quadrati sarebbe
\[1^2+i^2=1-1=0.\]
Il vettore però non è nullo. Il prodotto corretto dà
\[\begin{aligned}\langle v,v\rangle&=1^*1+i^*i\\&=1+(-i)i\\&=1-i^2=2.\end{aligned}\]
La norma è $\|v\|=\sqrt2$.''',amplitudes((1,0),(0,1),r'$1$ e $i$: due moduli unitari'),r'I due contributi alla norma quadra sono entrambi positivi.')
slide('Esempio: un prodotto interno completo',r'''Siano $u=(1+i,2)^T$, $v=(3,1-2i)^T$.
\[\begin{aligned}\langle u,v\rangle&=(1-i)3+2(1-2i)\\&=3-3i+2-4i\\&=5-7i.\end{aligned}\]
Scambiando i vettori:
\[\begin{aligned}\langle v,u\rangle&=3(1+i)+(1+2i)2\\&=3+3i+2+4i=5+7i.\end{aligned}\]''',complexfig(5,-7,r'$\langle u,v\rangle$',True),r'Lo scambio degli argomenti produce il coniugato, come richiede la definizione.')
slide('Norma, normalizzazione e ortogonalità',r'''La norma indotta dal prodotto interno è
\[\|v\|=\sqrt{\langle v,v\rangle}.\]
Se $v\ne0$, il vettore $e=v/\|v\|$ ha norma uno.

Due vettori sono ortogonali se $\langle u,v\rangle=0$.

Una base ortonormale soddisfa $\langle e_j,e_k\rangle=\delta_{jk}$. In essa:
\[v=\sum_k\langle e_k,v\rangle e_k.\]''',ketplane(35),r'In una base ortonormale i prodotti interni restituiscono direttamente le coordinate.')
slide('Esempio: normalizzare e verificare',r'''Con $v=(1,i)^T$ poniamo
\[e_1=\frac1{\sqrt2}\begin{pmatrix}1\\i\end{pmatrix},\quad e_2=\frac1{\sqrt2}\begin{pmatrix}1\\-i\end{pmatrix}.\]
Le norme quadre valgono $(1+1)/2=1$.
\[\begin{aligned}\langle e_1,e_2\rangle&=\frac12[1+(-i)(-i)]\\&=\frac12(1-1)=0.\end{aligned}\]
I due vettori formano una base ortonormale.''',amplitudes((1/sqrt(2),0),(0,-1/sqrt(2)),r'$e_2=(1,-i)^T/\sqrt2$'),r'Il segno della fase della seconda componente rende i due vettori ortogonali.')
slide('Proiezione e residuo',r'''Per un versore $e$, la componente di $v$ lungo $e$ è
\[p=\langle e,v\rangle e.\]
Il residuo è $w=v-p$. Verifichiamo:
\[\begin{aligned}\langle e,w\rangle&=\langle e,v\rangle-\langle e,v\rangle\langle e,e\rangle\\&=\langle e,v\rangle-\langle e,v\rangle=0.\end{aligned}\]
La scomposizione $v=p+w$ è ortogonale.''',projection(2),r'Il prodotto interno fissa quanto sottrarre; il residuo non contiene più la direzione $e$.')
slide('Gram–Schmidt: costruire assi ortonormali',r'''Da vettori indipendenti $v_1,\ldots,v_m$ costruiamo:
\[e_1=\frac{v_1}{\|v_1\|}.\]
Al passo $k$ sottraiamo le componenti già note:
\[w_k=v_k-\sum_{j<k}\langle e_j,v_k\rangle e_j.\]
Poi normalizziamo:
\[e_k=\frac{w_k}{\|w_k\|}.\]
L'indipendenza garantisce $w_k\ne0$.''',projection(3),r'La procedura conserva lo spazio generato e cambia la scelta della base.')
slide('Esempio reale: sottrarre la componente',r'''Siano $v_1=(1,1)^T$, $v_2=(2,0)^T$.
\[\|v_1\|=\sqrt2,\qquad e_1=\frac1{\sqrt2}(1,1)^T.\]
\[\langle e_1,v_2\rangle=\frac{2+0}{\sqrt2}=\sqrt2.\]
La proiezione è $\sqrt2e_1=(1,1)^T$.
\[w_2=(2,0)^T-(1,1)^T=(1,-1)^T.\]''',projection(2),r'Il segmento della figura che collega la proiezione a $v_2$ rappresenta il residuo $w_2$.')
slide('Esempio reale: normalizzare il residuo',r'''Dal passo precedente $w_2=(1,-1)^T$.
\[\|w_2\|=\sqrt{1+1}=\sqrt2,\quad e_2=\frac1{\sqrt2}(1,-1)^T.\]
Verifichiamo entrambi i requisiti:
\[\|e_2\|^2=\frac{1+1}{2}=1,\]
\[\langle e_1,e_2\rangle=\frac{1-1}{2}=0.\]
I due nuovi assi sono perpendicolari e unitari.''',projection(3),r'Lo stesso procedimento funziona con componenti complesse, rispettando il coniugio.')
slide('Esempio complesso: proiezione e residuo',r'''Siano $v_1=(1,i)^T$, $v_2=(1,0)^T$.
\[e_1=\frac1{\sqrt2}(1,i)^T.\]
\[\langle e_1,v_2\rangle=\frac{1\cdot1+(-i)\cdot0}{\sqrt2}=\frac1{\sqrt2}.\]
\[\begin{aligned}w_2&=\begin{pmatrix}1\\0\end{pmatrix}-\frac12\begin{pmatrix}1\\i\end{pmatrix}\\&=\begin{pmatrix}1/2\\-i/2\end{pmatrix}.\end{aligned}\]''',amplitudes((.5,0),(0,-.5),r'$w_2=(1,-i)^T/2$'),r'La figura mostra le due componenti complesse del residuo, ciascuna nel proprio piano.')
slide('Esempio complesso: norma e controllo finale',r'''Per $w_2=(1/2,-i/2)^T$,
\[\|w_2\|^2=\frac14+\frac14=\frac12.\]
Quindi
\[e_2=\sqrt2\,w_2=\frac1{\sqrt2}(1,-i)^T.\]
\[\langle e_1,e_2\rangle=\frac12[1+(-i)(-i)]=0.\]
La norma di entrambi è uno: la base è ortonormale.''',amplitudes((1/sqrt(2),0),(0,-1/sqrt(2)),r'$e_2=\sqrt2\,w_2$'),r'Normalizzare modifica i moduli delle componenti senza modificarne le fasi.')
slide('Cauchy–Schwarz e disuguaglianza triangolare',r'''La lunghezza della proiezione non supera quella del vettore:
\[|\langle u,v\rangle|\le\|u\|\,\|v\|.\]
L'uguaglianza vale per vettori linearmente dipendenti.

Inoltre
\[\|u+v\|\le\|u\|+\|v\|.\]
Per $u=(1+i,2)$ e $v=(3,1-2i)$:
\[|\langle u,v\rangle|^2=74\le6\cdot14=84.\]''',ketplane(35),r'Per vettori normalizzati il modulo quadro del prodotto interno appartiene all’intervallo $[0,1]$.')
section('Matrici e trasformazioni lineari','Conoscere l’immagine dei vettori di base permette di trasformare qualsiasi vettore.',gridmat(2,-1,1,3),'matrici')
slide('Linearità e costruzione della matrice',r'''Una trasformazione $T$ è lineare se
\[T(\alpha v+\beta w)=\alpha T(v)+\beta T(w).\]
Per $v=\sum_k c_ke_k$,
\[T(v)=\sum_k c_kT(e_k).\]
Le coordinate di $T(e_k)$ costituiscono la colonna $k$ della matrice. Occorre fissare una base nel dominio e una nel codominio.''',gridmat(2,-1,1,3),r'La griglia trasformata è costruita dalle immagini dei due assi.')
slide('Esempio: dalla legge alle colonne',r'''Consideriamo $T(x,y)=(2x-y,x+3y)$.
\[T(1,0)=(2,1),\qquad T(0,1)=(-1,3).\]
Le immagini diventano le colonne:
\[A=\begin{pmatrix}2&-1\\1&3\end{pmatrix}.\]
Per $(x,y)^T$,
\[A\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}2x-y\\x+3y\end{pmatrix}.\]''',gridmat(2,-1,1,3),r'Il prodotto matrice-vettore ricostruisce la legge di partenza.')
slide('Esempio: trasformare un vettore',r'''Applichiamo $A$ a $v=(2,1)^T$:
\[\begin{aligned}Av&=\begin{pmatrix}2&-1\\1&3\end{pmatrix}\begin{pmatrix}2\\1\end{pmatrix}\\&=\begin{pmatrix}2\cdot2-1\cdot1\\1\cdot2+3\cdot1\end{pmatrix}\\&=\begin{pmatrix}3\\5\end{pmatrix}.\end{aligned}\]
Equivalentemente, $Av=2Ae_1+Ae_2$.''',plane([(2,1,'$v$',B),(3,5,'$Av$',R)],6),r'Le due letture, per righe e per colonne, danno lo stesso vettore.')
slide('Comporre due trasformazioni',r'''Il prodotto $AB$ applica prima $B$, poi $A$:
\[v\longmapsto Bv\longmapsto A(Bv).\]
L'elemento $(i,j)$ è
\[(AB)_{ij}=\sum_k A_{ik}B_{kj}.\]
La riga di $A$ incontra la colonna di $B$. L'ordine dei fattori può cambiare il risultato.''',steps(['$v$','$Bv$','$A(Bv)=(AB)v$']),r'Il fattore più a destra agisce per primo.')
slide('Esempio: il prodotto $AB$',r'''Usiamo $A=\bigl(\begin{smallmatrix}2&-1\\1&3\end{smallmatrix}\bigr)$ e $B=\bigl(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\bigr)$.
\[\begin{aligned}(AB)_{11}&=2\cdot0-1\cdot1=-1,\\(AB)_{12}&=2\cdot1-1\cdot0=2,\\(AB)_{21}&=1\cdot0+3\cdot1=3,\\(AB)_{22}&=1\cdot1+3\cdot0=1.\end{aligned}\]
\[AB=\begin{pmatrix}-1&2\\3&1\end{pmatrix}.\]''',gridmat(-1,2,3,1,'$AB$'),r'La griglia mostra la composizione completa: prima lo scambio degli assi, poi $A$.')
slide('Esempio: invertire l’ordine, $BA$',r'''Ora è $B$ a fornire le righe:
\[\begin{aligned}(BA)_{11}&=0\cdot2+1\cdot1=1,\\(BA)_{12}&=0\cdot(-1)+1\cdot3=3,\\(BA)_{21}&=1\cdot2+0\cdot1=2,\\(BA)_{22}&=1\cdot(-1)+0\cdot3=-1.\end{aligned}\]
\[BA=\begin{pmatrix}1&3\\2&-1\end{pmatrix}\ne AB.\]''',gridmat(1,3,2,-1,'$BA$'),r'Lo scambio nell’ordine produce immagini diverse degli stessi vettori di base.')
slide('Determinante e inversa',r'''Per una matrice $2\times2$,
\[A=\begin{pmatrix}a&b\\c&d\end{pmatrix},\quad\det A=ad-bc.\]
Se $\det A\ne0$,
\[A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}.\]
Nel piano reale, $|\det A|$ è il fattore con cui cambiano le aree. Un determinante nullo segnala la perdita di una direzione.''',gridmat(2,-1,1,3,r'$\det A=7$'),r'L’identità $I$ lascia ogni vettore invariato; l’inversa soddisfa $A^{-1}A=AA^{-1}=I$.')
slide('Esempio: calcolare e verificare l’inversa',r'''Per $A=\bigl(\begin{smallmatrix}2&-1\\1&3\end{smallmatrix}\bigr)$:
\[\det A=2\cdot3-(-1)\cdot1=7.\]
\[A^{-1}=\frac17\begin{pmatrix}3&1\\-1&2\end{pmatrix}.\]
\[\begin{aligned}AA^{-1}&=\frac17\begin{pmatrix}6+1&2-2\\3-3&1+6\end{pmatrix}\\&=\frac17\begin{pmatrix}7&0\\0&7\end{pmatrix}=I.\end{aligned}\]''',gridmat(3/7,1/7,-1/7,2/7,'$A^{-1}$'),r'L’inversa ricostruisce le coordinate precedenti alla trasformazione.')
slide('Invertire una composizione',r'''Per matrici invertibili:
\[(AB)^{-1}=B^{-1}A^{-1}.\]
Infatti
\[\begin{aligned}(AB)(B^{-1}A^{-1})&=A(BB^{-1})A^{-1}\\&=AIA^{-1}=I.\end{aligned}\]
Il determinante soddisfa
\[\det(AB)=\det A\det B,\quad\det A^{-1}=\frac1{\det A}.\]''',steps(['Prima $B$','Poi $A$','Ritorno: prima $A^{-1}$','Poi $B^{-1}$']),r'Per annullare due operazioni successive si comincia dall’ultima eseguita.')
section('Aggiunto, hermitiane e unitarie','Il coniugio distingue gli operatori che descrivono osservabili da quelli che trasformano reversibilmente gli stati.',phasecircle(60),'aggiunto')
slide('Trasposta, coniugata e aggiunta',r'''Per $A=(A_{ij})$ definiamo
\[(A^T)_{ij}=A_{ji},\quad(A^*)_{ij}=A_{ij}^*,\]
\[A^\dagger=(A^T)^*.\]
L'aggiunta scambia righe e colonne e coniuga i coefficienti.
\[(AB)^\dagger=B^\dagger A^\dagger.\]
Per matrici reali, $A^\dagger=A^T$.''',steps(['Colonna di coefficienti','Trasposizione: riga','Coniugio di ogni coefficiente','Riga aggiunta']),r'L’asterisco indica qui il coniugio elemento per elemento; il pugnale indica l’aggiunto.')
slide('Esempio: tre operazioni diverse',r'''Sia $A=\bigl(\begin{smallmatrix}1&2+i\\3-i&4i\end{smallmatrix}\bigr)$.
\[A^T=\begin{pmatrix}1&3-i\\2+i&4i\end{pmatrix},\]
\[A^*=\begin{pmatrix}1&2-i\\3+i&-4i\end{pmatrix},\]
\[A^\dagger=\begin{pmatrix}1&3+i\\2-i&-4i\end{pmatrix}.\]
Per esempio $(A^\dagger)_{12}=(A_{21})^*=3+i$.''',complexfig(3,-1,'$A_{21}$',True),r'Il coniugio riflette il coefficiente nel piano complesso; la trasposizione ne cambia la posizione nella matrice.')
slide('L’aggiunto e il prodotto interno',r'''L'aggiunto è caratterizzato da
\[\langle u,Av\rangle=\langle A^\dagger u,v\rangle.\]
Nelle coordinate ortonormali:
\[\begin{aligned}\langle A^\dagger u,v\rangle&=(A^\dagger u)^\dagger v\\&=u^\dagger(A^\dagger)^\dagger v\\&=u^\dagger Av.\end{aligned}\]
Questa identità permette di trasferire un operatore da un argomento all'altro.''',steps(['$v\\ \\mapsto\\ Av$','$u^\\dagger Av$','$u\\ \\mapsto\\ A^\\dagger u$','Stesso prodotto interno']),r'Il trasferimento richiede l’aggiunto: non basta usare la stessa matrice.')
slide('Matrici hermitiane',r'''Una matrice è hermitiana se
\[H^\dagger=H.\]
La diagonale è reale; gli elementi simmetrici rispetto alla diagonale sono coniugati:
\[H=\begin{pmatrix}a&z\\z^*&d\end{pmatrix},\qquad a,d\in\R.\]
Per esempio $\bigl(\begin{smallmatrix}3&1+i\\1-i&2\end{smallmatrix}\bigr)$ è hermitiana.''',complexfig(1,1,'$H_{12}$',True),r'Le osservabili del modello finito saranno descritte da matrici hermitiane.')
slide('Matrici unitarie',r'''Una matrice quadrata è unitaria se
\[U^\dagger U=I,\qquad U^{-1}=U^\dagger.\]
Conserva tutti i prodotti interni:
\[\begin{aligned}\langle Uu,Uv\rangle&=u^\dagger U^\dagger Uv\\&=u^\dagger v=\langle u,v\rangle.\end{aligned}\]
In particolare $\|Uv\|=\|v\|$. Le colonne di $U$ formano una base ortonormale.''',gridmat(0,-1,1,0,'Esempio reale: rotazione'),r'Le evoluzioni di un sistema isolato e le porte ideali del corso sono unitarie.')
slide('Esempio: verificare l’unitarietà',r'''Consideriamo
\[U=\frac1{\sqrt2}\begin{pmatrix}1&i\\i&1\end{pmatrix},\quad U^\dagger=\frac1{\sqrt2}\begin{pmatrix}1&-i\\-i&1\end{pmatrix}.\]
\[U^\dagger U=\frac12\begin{pmatrix}1+(-i)i&i-i\\-i+i&(-i)i+1\end{pmatrix}.\]
Poiché $(-i)i=-i^2=1$,
\[U^\dagger U=\frac12\begin{pmatrix}2&0\\0&2\end{pmatrix}=I.\]''',amplitudes((1/sqrt(2),0),(0,1/sqrt(2)),r'Prima colonna di $U$'),r'Le due colonne hanno norma uno e prodotto interno nullo.')
slide('Esempio: trasformazione e norma conservata',r'''Applichiamo la stessa $U$ a $v=(1,0)^T$:
\[Uv=\frac1{\sqrt2}\begin{pmatrix}1\cdot1+i\cdot0\\i\cdot1+1\cdot0\end{pmatrix}=\frac1{\sqrt2}\begin{pmatrix}1\\i\end{pmatrix}.\]
\[\|Uv\|^2=\frac{|1|^2+|i|^2}{2}=1=\|v\|^2.\]
Il ritorno dà
\[U^\dagger Uv=\frac12\begin{pmatrix}1+(-i)i\\-i+i\end{pmatrix}=\begin{pmatrix}1\\0\end{pmatrix}.\]''',amplitudes((1/sqrt(2),0),(0,1/sqrt(2)),r'$Uv=(1,i)^T/\sqrt2$'),r'La norma è conservata anche quando il vettore acquista una componente immaginaria.')
slide('Classi di operatori e loro intersezioni',r'''\textbf{Hermitiana:} $H^\dagger=H$.

\textbf{Unitaria:} $U^\dagger U=I$.

\textbf{Proiettore ortogonale:} $P^2=P=P^\dagger$.

Tutte appartengono alla classe delle matrici normali, $A^\dagger A=AA^\dagger$, diagonalizzabili in una base ortonormale.

Le classi possono sovrapporsi: $I$ appartiene a tutte e tre.''',steps(['Hermitiane: spettro reale','Unitarie: norma conservata','Proiettori: componenti selezionate']),r'Hermitiana non significa unitaria: $\operatorname{diag}(2,1)$ è hermitiana e cambia alcune norme.')
section('Autovalori e autovettori','Alcune direzioni non vengono mescolate dalla trasformazione. In quelle direzioni il calcolo si riduce a uno scalare.',eigenfig(),'autovalori')
slide('Direzioni invarianti',r'''Un vettore $v\ne0$ è un autovettore di $A$ se
\[Av=\lambda v.\]
Lo scalare $\lambda$ è il suo autovalore. La condizione equivale a
\[(A-\lambda I)v=0.\]
Per una matrice quadrata deve quindi valere
\[\det(A-\lambda I)=0.\]''',eigenfig(),r'Nel caso complesso la retta generata dall’autovettore è una retta complessa.')
slide('Esempio: costruire il polinomio caratteristico',r'''Usiamo $H=\bigl(\begin{smallmatrix}3&1+i\\1-i&2\end{smallmatrix}\bigr)$.
\[\begin{aligned}\det(H-\lambda I)&=(3-\lambda)(2-\lambda)\\&\quad-(1+i)(1-i)\\&=6-5\lambda+\lambda^2-2\\&=\lambda^2-5\lambda+4.\end{aligned}\]
Il discriminante è $25-4\cdot4=9$.
\[\lambda=\frac{5\pm3}{2}\quad\Rightarrow\quad4,1.\]''',spectrum(),r'Il prodotto $(1+i)(1-i)=2$ è un modulo quadro: il polinomio ha coefficienti reali.')
slide('Esempio: autovettore per $\\lambda=4$',r'''Risolviamo $(H-4I)v=0$:
\[-x+(1+i)y=0\quad\Rightarrow\quad x=(1+i)y.\]
Con $y=1$, scegliamo $v_1=(1+i,1)^T$.
\[\|v_1\|^2=|1+i|^2+1=2+1=3.\]
\[u_1=\frac1{\sqrt3}\begin{pmatrix}1+i\\1\end{pmatrix}.\]
La seconda riga conferma: $(1-i)(1+i)-2=2-2=0$.''',amplitudes((1/sqrt(3),1/sqrt(3)),(1/sqrt(3),0),r'$u_1$: autovalore $4$'),r'Un autovettore si può moltiplicare per qualsiasi scalare non nullo; scegliamo norma uno.')
slide('Esempio: autovettore per $\\lambda=1$',r'''Da $(H-I)v=0$:
\[2x+(1+i)y=0.\]
Scegliamo $y=2$, quindi $x=-1-i$.
\[\|v_2\|^2=|-1-i|^2+4=2+4=6.\]
\[u_2=\frac1{\sqrt6}\begin{pmatrix}-1-i\\2\end{pmatrix}.\]
\[\langle u_1,u_2\rangle=\frac{(1-i)(-1-i)+2}{\sqrt{18}}=0.\]''',amplitudes((-1/sqrt(6),-1/sqrt(6)),(2/sqrt(6),0),r'$u_2$: autovalore $1$'),r'Il numeratore del prodotto interno è $-2+2=0$: gli autovettori sono ortogonali.')
slide('Perché gli autovalori hermitiani sono reali',r'''Siano $Hv=\lambda v$ e $H^\dagger=H$.
\[\langle v,Hv\rangle=\lambda\langle v,v\rangle.\]
Ma, usando l'aggiunto,
\[\langle v,Hv\rangle=\langle Hv,v\rangle=\lambda^*\langle v,v\rangle.\]
Sottraendo,
\[(\lambda-\lambda^*)\|v\|^2=0.\]
Poiché $v\ne0$, segue $\lambda=\lambda^*\in\R$.''',complexfig(2,0,r'$\lambda\in\mathbb R$'),r'L’argomento usa insieme hermitianità, antilinearità e norma positiva.')
slide('Autovalori distinti, direzioni ortogonali',r'''Siano $Hu=\lambda u$ e $Hv=\mu v$.
\[\langle u,Hv\rangle=\mu\langle u,v\rangle,\]
\[\langle Hu,v\rangle=\lambda\langle u,v\rangle.\]
Per l'hermitianità i due membri sono uguali:
\[(\mu-\lambda)\langle u,v\rangle=0.\]
Se $\lambda\ne\mu$, allora $\langle u,v\rangle=0$.''',plane([(1,1,'$u$',B),(1,-1,'$v$',G)],2),r'La figura mostra un esempio reale; la dimostrazione vale anche nello spazio complesso.')
slide('Degenerazione: un intero autospazio',r'''Per $D=\operatorname{diag}(2,2,5)$,
\[D(a,b,0)^T=2(a,b,0)^T.\]
L'autospazio di $2$ ha dimensione due:
\[E_2=\operatorname{span}\{e_1,e_2\}.\]
Il proiettore corrispondente è
\[P_2=\operatorname{diag}(1,1,0).\]
L'esito è uno, ma le direzioni che lo realizzano sono più di una.''',plane([(1,0,'$e_1$',B),(0,1,'$e_2$',G),(1.5,1,'$(a,b,0)$',R)],2.5),r'La figura rappresenta il piano $z=0$, autospazio associato all’autovalore $2$.')
slide('Quando una base propria non esiste',r'''La molteplicità algebrica conta le radici del polinomio; quella geometrica conta le direzioni dell'autospazio.

Per $N=\bigl(\begin{smallmatrix}0&1\\0&0\end{smallmatrix}\bigr)$,
\[\det(N-\lambda I)=\lambda^2.\]
Ma $Nv=(y,0)^T=0$ impone $y=0$: una sola direzione indipendente.

$N$ non è diagonalizzabile. Per le hermitiane questo difetto non si verifica.''',gridmat(0,1,0,0,'$N(x,y)=(y,0)$'),r'Il vettore $(1,0)^T$ genera tutti gli autovettori non nulli di $N$.')
section('Diagonalizzazione e spettro','Nella base propria le componenti evolvono separatamente. I proiettori permettono di scrivere questa separazione senza scegliere coordinate.',eigenfig(),'spettro')
slide('Teorema spettrale in dimensione finita',r'''Ogni matrice hermitiana ammette una base ortonormale di autovettori.

Raccogliendoli nelle colonne di $U$:
\[HU=UD,\qquad U^\dagger U=I.\]
Moltiplicando a sinistra per $U^\dagger$:
\[U^\dagger HU=D.\]
Equivalentemente $H=UDU^\dagger$.''',eigenfig(),r'Il teorema garantisce l’esistenza della base; i calcoli precedenti mostrano come trovarla negli esempi.')
slide('Le componenti proprie si trasformano separatamente',r'''Scriviamo $v=c_1u_1+c_2u_2$. Per linearità,
\[\begin{aligned}Hv&=c_1Hu_1+c_2Hu_2\\&=\lambda_1c_1u_1+\lambda_2c_2u_2.\end{aligned}\]
In coordinate proprie:
\[[Hv]_U=\begin{pmatrix}\lambda_1&0\\0&\lambda_2\end{pmatrix}\begin{pmatrix}c_1\\c_2\end{pmatrix}.\]
Gli zeri fuori diagonale esprimono l'assenza di mescolamento.''',eigenfig(),r'Il disegno usa coefficienti reali per rendere visibile l’azione sulle due direzioni proprie.')
slide('Proiettori spettrali',r'''Per un autovettore normalizzato $u_k$,
\[P_k=u_ku_k^\dagger,\qquad P_kv=u_k\langle u_k,v\rangle.\]
Per un autospazio degenere si sommano i proiettori di una sua base ortonormale.
\[P_jP_k=\delta_{jk}P_k,\qquad\sum_kP_k=I.\]
Indicizzando gli autovalori distinti,
\[H=\sum_k\lambda_kP_k.\]''',projection(2),r'Il proiettore conserva la componente nell’autospazio e annulla le componenti ortogonali.')
slide('Esempio: costruire il primo proiettore',r'''Per $u_1=(1+i,1)^T/\sqrt3$:
\[P_1=\frac13\begin{pmatrix}1+i\\1\end{pmatrix}\begin{pmatrix}1-i&1\end{pmatrix}.\]
Ogni elemento è un prodotto:
\[\begin{aligned}P_1&=\frac13\begin{pmatrix}(1+i)(1-i)&1+i\\1-i&1\end{pmatrix}\\&=\frac13\begin{pmatrix}2&1+i\\1-i&1\end{pmatrix}.\end{aligned}\]''',spectrum((4,1),(2/3,1/3)),r'Per il vettore $e_1=(1,0)^T$, i pesi $\|P_1e_1\|^2$ e $\|P_2e_1\|^2$ sono $2/3$ e $1/3$.')
slide('Esempio: secondo proiettore e completezza',r'''Con $u_2=(-1-i,2)^T/\sqrt6$,
\[P_2=\frac16\begin{pmatrix}2&-2-2i\\-2+2i&4\end{pmatrix}.\]
Portiamo anche $P_1$ al denominatore $6$:
Gli elementi fuori diagonale si annullano: $(2+2i)+(-2-2i)=0$ e il suo coniugato vale zero.
\[P_1+P_2=\frac16\begin{pmatrix}4+2&0\\0&2+4\end{pmatrix}=I.\]
La somma ricostruisce ogni vettore.''',steps(['$v$','$P_1v$ e $P_2v$','$P_1v+P_2v=v$']),r'Il segno globale scelto per un autovettore non cambia il suo proiettore.')
slide('Esempio: separare e ricomporre un vettore',r'''Per $e_1=(1,0)^T$:
\[P_1e_1=\frac13\begin{pmatrix}2\\1-i\end{pmatrix},\quad P_2e_1=\frac13\begin{pmatrix}1\\-1+i\end{pmatrix}.\]
Le componenti sommano a $(1,0)^T$. Applicando gli autovalori:
\[\begin{aligned}He_1&=4P_1e_1+P_2e_1\\&=\frac13\begin{pmatrix}8+1\\4-4i-1+i\end{pmatrix}\\&=\begin{pmatrix}3\\1-i\end{pmatrix}.\end{aligned}\]''',amplitudes((.75,0),(.25,-.25),r'$He_1=(3,1-i)^T$ (scala comune)'),r'Il risultato coincide con la prima colonna di $H$.')
slide('Traccia, determinante e molteplicità',r'''Nella base propria le quantità si leggono sulla diagonale:
\[\Tr H=\sum_k\lambda_k\dim E_k,\]
\[\det H=\prod_k\lambda_k^{\dim E_k}.\]
Per autovalori $4$ e $1$, entrambi semplici:
\[\Tr H=4+1=5,\qquad\det H=4\cdot1=4.\]
Nel caso degenere $\operatorname{diag}(2,2,5)$, la traccia è $2+2+5=9$.''',bars(['$2$','$5$'],[2/3,1/3],'Frazioni di dimensione: $2/3$, $1/3$'),r'La traccia conta gli autovalori con molteplicità, non soltanto i loro valori distinti.')
section('Cambio di base e commutatori','Cambiare coordinate e trasformare un vettore sono operazioni diverse. L’ordine delle trasformazioni ha invece conseguenze sul risultato.',basisfig(),'cambio')
slide('La matrice che cambia le coordinate',r'''Le colonne di $S$ sono i nuovi vettori di base scritti nella vecchia base $E$.
\[[v]_E=S[v]_B,\qquad[v]_B=S^{-1}[v]_E.\]
Per una trasformazione:
\[[A]_B=S^{-1}[A]_ES.\]
Se entrambe le basi sono ortonormali, $S^{-1}=S^\dagger$.''',blocks('basis'),r'Il vettore e la trasformazione rimangono gli stessi; cambiano le loro coordinate.')
slide('Esempio: coordinate su assi a $45^\\circ$',r'''Usiamo $b_+=(1,1)^T/\sqrt2$, $b_-=(1,-1)^T/\sqrt2$:
\[S=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix},\qquad S^{-1}=S.\]
Per $v=(2,1)^T$:
\[[v]_B=S^\dagger v=\frac1{\sqrt2}\begin{pmatrix}2+1\\2-1\end{pmatrix}=\begin{pmatrix}3/\sqrt2\\1/\sqrt2\end{pmatrix}.\]
La ricostruzione è $v=(3/\sqrt2)b_++(1/\sqrt2)b_-$.''',basisfig(normalized=True),r'Qui $45^\circ$ è l’angolo degli assi nel piano dei vettori reali.')
slide('Esempio: la stessa rotazione in due basi',r'''Per $R=\bigl(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\bigr)$:
\[RS=\frac1{\sqrt2}\begin{pmatrix}-1&1\\1&1\end{pmatrix}.\]
\[\begin{aligned}S^\dagger RS&=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}-1&1\\1&1\end{pmatrix}\\&=\frac12\begin{pmatrix}0&2\\-2&0\end{pmatrix}\\&=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.\end{aligned}\]''',gridmat(0,-1,1,0,'Rotazione fisica di $90^\\circ$'),r'Le matrici differiscono perché la seconda base ha orientazione opposta; la trasformazione geometrica è una sola.')
slide('Commutatore: confrontare i due ordini',r'''Definiamo
\[[A,B]=AB-BA.\]
Se il commutatore è nullo, i due ordini coincidono su ogni vettore.
\[[A,B]=-[B,A],\]
\[[A,B+C]=[A,B]+[A,C],\]
\[[A,BC]=[A,B]C+B[A,C].\]
Per hermitiane, commutare equivale ad ammettere una base comune di autovettori.''',steps(['$v$','$ABv$ oppure $BAv$','Differenza: $[A,B]v$']),r'Avere qualche autovettore comune è una condizione più debole dell’avere una base comune.')
slide('Esempio: commutatore di $X$ e $Z$',r'''Poniamo $X=\bigl(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\bigr)$, $Z=\bigl(\begin{smallmatrix}1&0\\0&-1\end{smallmatrix}\bigr)$.
\[XZ=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad ZX=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.\]
Sottraendo elemento per elemento:
\[[X,Z]=\begin{pmatrix}0-0&-1-1\\1-(-1)&0-0\end{pmatrix}=\begin{pmatrix}0&-2\\2&0\end{pmatrix}.\]''',plane([(0,1,'$XZe_1$',B),(0,-1,'$ZXe_1$',G),(0,2,'$[X,Z]e_1$',R)],3),r'I due ordini mandano $e_1$ in direzioni opposte.')
slide('Esempio: una forma quadratica hermitiana',r'''Per $H=\bigl(\begin{smallmatrix}3&1+i\\1-i&2\end{smallmatrix}\bigr)$ e $v=(1,1)^T/\sqrt2$:
\[Hv=\frac1{\sqrt2}\begin{pmatrix}4+i\\3-i\end{pmatrix}.\]
\[\begin{aligned}v^\dagger Hv&=\frac12[(4+i)+(3-i)]\\&=\frac72.\end{aligned}\]
Le parti immaginarie si cancellano. Il risultato è compreso fra gli autovalori $1$ e $4$.''',masses([1,4],[1/6,5/6]),r'Per un vettore normalizzato, la forma quadratica è una media pesata degli autovalori.')
section('Nucleo, immagine e rango','Una trasformazione può cancellare alcune direzioni. Nucleo e immagine descrivono ciò che si perde e ciò che rimane.',rankfig(),'rango')
slide('Le direzioni annullate e quelle raggiunte',r'''Per $A:\C^n\to\C^m$,
\[\ker A=\{v:Av=0\},\]
\[\operatorname{Im}A=\{Av:v\in\C^n\}.\]
Il rango è $\dim\operatorname{Im}A$.

Il teorema del rango afferma
\[\dim\ker A+\operatorname{rank}A=n.\]
La dimensione di partenza si divide fra nucleo e direzioni indipendenti trasmesse.''',rankfig(),r'Nel disegno l’intero piano collassa sull’asse orizzontale.')
slide('Esempio geometrico: una direzione cancellata',r'''Sia $A=\bigl(\begin{smallmatrix}1&1\\0&0\end{smallmatrix}\bigr)$.
\[A(x,y)^T=(x+y,0)^T.\]
Per il nucleo imponiamo $x+y=0$:
\[\ker A=\operatorname{span}\{(1,-1)^T\}.\]
L'immagine è l'asse orizzontale:
\[\operatorname{Im}A=\operatorname{span}\{(1,0)^T\}.\]
Le dimensioni danno $1+1=2$.''',rankfig(),r'Tutti i vettori che differiscono per un elemento del nucleo hanno la stessa immagine.')
slide('Esempio $3\\times3$: risolvere $Av=0$',r'''Consideriamo $A=\bigl(\begin{smallmatrix}1&2&3\\2&4&6\\1&1&1\end{smallmatrix}\bigr)$.

La seconda equazione è doppia della prima. Restano
\[x+2y+3z=0,\qquad x+y+z=0.\]
Sottraendo: $y+2z=0$, quindi $y=-2z$.

Sostituendo nella seconda:
\[x-2z+z=0\quad\Rightarrow\quad x=z.\]''',nullspace3(),r'La presenza di un parametro libero corrisponde a una direzione nel nucleo.')
slide('Esempio $3\\times3$: nucleo, rango e controllo',r'''Abbiamo $v=z(1,-2,1)^T$, dunque
\[\ker A=\operatorname{span}\{(1,-2,1)^T\}.\]
\[\dim\ker A=1\quad\Rightarrow\quad\operatorname{rank}A=3-1=2.\]
Il controllo diretto dà
\[A\begin{pmatrix}1\\-2\\1\end{pmatrix}=\begin{pmatrix}1-4+3\\2-8+6\\1-2+1\end{pmatrix}=0.\]''',nullspace3(),r'Il minore delle righe 1,3 e colonne 1,2 vale $1\cdot1-2\cdot1=-1\ne0$: il rango è almeno due.')
section('Prodotto tensoriale','Per descrivere due sistemi occorre assegnare un’ampiezza a ogni coppia di alternative.',joint(('a c','a d','b c','b d'),'amp'),'tensoriale')
slide('La base delle coppie',r'''Se il primo spazio ha base $(e_1,\ldots,e_m)$ e il secondo $(f_1,\ldots,f_n)$, la base composta è
\[\{e_j\otimes f_k:1\le j\le m,\ 1\le k\le n\}.\]
Ci sono $mn$ coppie:
\[\dim(H_A\otimes H_B)=mn.\]
Due spazi a due dimensioni danno quattro coordinate. Per $N$ fattori binari sono $2^N$.''',joint(('e_0\\otimes f_0','e_0\\otimes f_1','e_1\\otimes f_0','e_1\\otimes f_1'),'amp'),r'La tabella rappresenta indici e ampiezze; non è un disegno dello spazio a quattro dimensioni.')
slide('Esempio: espandere il prodotto di due vettori',r'''Per $u=(1,2)^T$ e $v=(3,-1)^T$:
\[u\otimes v=\begin{pmatrix}1\cdot3\\1\cdot(-1)\\2\cdot3\\2\cdot(-1)\end{pmatrix}=\begin{pmatrix}3\\-1\\6\\-2\end{pmatrix}.\]
L'ordine è $(00,01,10,11)$.
\[\|u\otimes v\|^2=9+1+36+4=50,\]
\[\|u\|^2\|v\|^2=(1+4)(9+1)=50.\]''',joint(('3','-1','6','-2'),'amp'),r'Il controllo della norma verifica i moduli, ma non rileva uno scambio nell’ordine delle componenti.')
slide('Quando quattro coefficienti si fattorizzano',r'''Un vettore $(a,b,c,d)^T$ è un prodotto se
\[\begin{pmatrix}a&b\\c&d\end{pmatrix}=\begin{pmatrix}u_0\\u_1\end{pmatrix}\begin{pmatrix}v_0&v_1\end{pmatrix}.\]
La matrice dei coefficienti ha rango al più uno:
\[ad-bc=0.\]
Per un vettore non nullo questa condizione è anche sufficiente.''',joint(('a','b','c','d'),'amp'),r'La fattorizzazione riguarda le ampiezze, incluse le loro fasi.')
slide('Esempio: un prodotto e un non prodotto',r'''Per $w=(1,2,3,6)^T$:
\[ad-bc=1\cdot6-2\cdot3=0,\]
\[w=(1,3)^T\otimes(1,2)^T.\]
Per $z=(1,0,0,1)^T/\sqrt2$:
\[ad-bc=\frac12-0=\frac12\ne0.\]
Il secondo vettore non è un prodotto di due vettori.''',joint(('1/\\sqrt2','0','0','1/\\sqrt2'),'amp'),r'Nella terza parte questa proprietà algebrica descriverà uno stato puro entangled.')
slide('Prodotto di Kronecker e operazioni locali',r'''Per matrici $2\times2$,
\[A\otimes B=\begin{pmatrix}A_{00}B&A_{01}B\\A_{10}B&A_{11}B\end{pmatrix}.\]
Vale
\[(A\otimes B)(u\otimes v)=(Au)\otimes(Bv).\]
In particolare $A\otimes I$ agisce sul primo fattore.

Il prodotto è bilineare e soddisfa $(A\otimes B)(C\otimes D)=AC\otimes BD$.''',joint(('A_{00}B','A_{01}B','A_{10}B','A_{11}B'),'amp'),r'Ogni cella della figura è un blocco matriciale, non un singolo coefficiente.')
slide('Esempio: scambiare soltanto il primo fattore',r'''Con $X=\bigl(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\bigr)$,
\[X\otimes I=\begin{pmatrix}0&0&1&0\\0&0&0&1\\1&0&0&0\\0&1&0&0\end{pmatrix}.\]
\[(X\otimes I)\begin{pmatrix}a\\b\\c\\d\end{pmatrix}=\begin{pmatrix}c\\d\\a\\b\end{pmatrix}.\]
Si scambiano le due righe della tabella delle ampiezze, lasciando invariato il secondo indice.''',joint(('c','d','a','b'),'amp'),r'Le operazioni sul secondo fattore, $I\otimes X$, scambiano invece le colonne.')
section('Funzioni di matrici','Una base propria trasforma potenze ed esponenziali di matrici in calcoli sui singoli autovalori.',eigenfig(),'funzioni')
slide('Dalle potenze al calcolo funzionale',r'''Per una matrice hermitiana $A=\sum_k\lambda_kP_k$,
\[A^2=\sum_{j,k}\lambda_j\lambda_kP_jP_k=\sum_k\lambda_k^2P_k.\]
Ripetendo il ragionamento,
\[A^m=\sum_k\lambda_k^mP_k.\]
Per una funzione definita sullo spettro poniamo
\[f(A)=\sum_k f(\lambda_k)P_k.\]''',steps(['Autospazi: invariati','$\\lambda_k\\mapsto f(\\lambda_k)$','$f(A)=\\sum_kf(\\lambda_k)P_k$']),r'Si applica la funzione agli autovalori, non ai singoli elementi della matrice.')
slide('Esempio: il quadrato per due vie',r'''Per $H=\bigl(\begin{smallmatrix}3&1+i\\1-i&2\end{smallmatrix}\bigr)$,
\[H^2=16P_1+P_2.\]
Nel prodotto diretto, l’elemento $(1,2)$ è $3(1+i)+2(1+i)=5(1+i)$; quello $(2,1)$ è il suo coniugato.
\[H^2=\begin{pmatrix}9+2&5(1+i)\\5(1-i)&2+4\end{pmatrix}\]
\[=\begin{pmatrix}11&5+5i\\5-5i&6\end{pmatrix}.\]
Coincide con $16P_1+P_2$.''',spectrum((16,1),(2/3,1/3)),r'I pesi delle componenti non cambiano; sono cambiati gli autovalori, da $4,1$ a $16,1$.')
slide('Esempio: esponenziale di $X$',r'''Per $X=\bigl(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\bigr)$ gli autovalori sono $\pm1$.
\[P_+=\frac{I+X}{2},\qquad P_-=\frac{I-X}{2}.\]
\[\begin{aligned}e^{i\theta X}&=e^{i\theta}P_++e^{-i\theta}P_-\\&=\frac{e^{i\theta}+e^{-i\theta}}2I\\&\quad+\frac{e^{i\theta}-e^{-i\theta}}2X.\end{aligned}\]''',phasecircle(60),r'Le due direzioni proprie acquistano fasi opposte.')
slide('Esempio: ricomporre seni e coseni',r'''Dalle formule di Eulero:
\[e^{i\theta X}=\cos\theta\,I+i\sin\theta\,X.\]
Quindi
\[e^{i\theta X}=\begin{pmatrix}\cos\theta&i\sin\theta\\i\sin\theta&\cos\theta\end{pmatrix}.\]
Per $\theta=\pi/4$, $\cos\theta=\sin\theta=1/\sqrt2$: ritroviamo la matrice unitaria già verificata.

Per $\theta=\pi/2$ si ottiene $iX$.''',amplitudes((1/sqrt(2),0),(0,1/sqrt(2)),r'$e^{i\pi X/4}e_0$'),r'L’esponenziale immaginario di una hermitiana è unitario perché i suoi autovalori hanno modulo uno.')
section('Un problema di algebra completo','Raccogliamo spettro, proiettori e forme quadratiche nello stesso calcolo. I risultati passeranno poi alla probabilità.',spectrum((3,-1),(.5,.5)),'integrato1')
slide('Il problema: una matrice e un vettore',r'''Siano
\[M=\begin{pmatrix}1&-2i\\2i&1\end{pmatrix},\qquad v=\begin{pmatrix}1\\0\end{pmatrix}.\]
Cerchiamo spettro, proiettori, $v^\dagger Mv$ e $v^\dagger M^2v$.

La diagonale è reale e $(-2i)^*=2i$, dunque $M^\dagger=M$.''',amplitudes((1,0),(0,0),r'$v=(1,0)^T$'),r'I pesi sugli autospazi anticipano il collegamento con la probabilità della seconda parte.')
slide('Esempio completo: spettro di $M$',r'''\[\begin{aligned}\det(M-\lambda I)&=(1-\lambda)^2-(-2i)(2i)\\&=(1-\lambda)^2-4.\end{aligned}\]
Quindi $1-\lambda=\pm2$: $\lambda_1=3$, $\lambda_2=-1$.

Per $3$: $-2x-2iy=0\Rightarrow x=-iy$.

Per $-1$: $2x-2iy=0\Rightarrow x=iy$.
\[u_1=\frac1{\sqrt2}(-i,1)^T,\quad u_2=\frac1{\sqrt2}(i,1)^T.\]''',spectrum((3,-1),(.5,.5)),r'Le norme sono uno e $u_1^\dagger u_2=(i^2+1)/2=0$.')
slide('Esempio completo: i due proiettori',r'''\[P_1=\frac12\begin{pmatrix}-i\\1\end{pmatrix}\begin{pmatrix}i&1\end{pmatrix}=\frac12\begin{pmatrix}1&-i\\i&1\end{pmatrix},\]
\[P_2=\frac12\begin{pmatrix}i\\1\end{pmatrix}\begin{pmatrix}-i&1\end{pmatrix}=\frac12\begin{pmatrix}1&i\\-i&1\end{pmatrix}.\]
\[P_1+P_2=\frac12\begin{pmatrix}2&0\\0&2\end{pmatrix}=I.\]
La ricomposizione dà $3P_1-P_2=M$.''',steps(['$v$','$P_1v+P_2v$','$3P_1v-P_2v=Mv$']),r'La selezione delle componenti e la loro moltiplicazione per gli autovalori sono operazioni distinte.')
slide('Esempio completo: proprietà dei proiettori',r'''Poniamo $B=\bigl(\begin{smallmatrix}1&-i\\i&1\end{smallmatrix}\bigr)$, quindi $P_1=B/2$.
\[B^2=\begin{pmatrix}1+(-i)i&-i-i\\i+i&i(-i)+1\end{pmatrix}=2B.\]
Allora $P_1^2=B^2/4=B/2=P_1$.
\[P_1P_2=\frac14\begin{pmatrix}1+(-i)(-i)&i-i\\i-i&i^2+1\end{pmatrix}=0.\]
Entrambi i proiettori sono hermitiani.''',projection(2),r'Proiettare due volte sulla stessa componente equivale a proiettare una volta; passare a quella ortogonale dà zero.')
slide('Esempio completo: calcolo diretto',r'''\[Mv=\begin{pmatrix}1\\2i\end{pmatrix},\qquad v^\dagger Mv=1.\]
Il quadrato è
\[M^2=\begin{pmatrix}1+4&-2i-2i\\2i+2i&4+1\end{pmatrix}=\begin{pmatrix}5&-4i\\4i&5\end{pmatrix}.\]
Quindi $M^2v=(5,4i)^T$ e
\[v^\dagger M^2v=5.\]''',amplitudes((.25,0),(0,.5),r'$Mv=(1,2i)^T$ (scala comune)'),r'Il prodotto con $v^\dagger=(1,0)$ seleziona la prima componente.')
slide('Esempio completo: controllo spettrale',r'''I coefficienti di $v$ nella base propria sono
\[u_1^\dagger v=\frac{i}{\sqrt2},\qquad u_2^\dagger v=\frac{-i}{\sqrt2}.\]
I moduli quadri sono entrambi $1/2$.
\[v^\dagger Mv=3\cdot\frac12-1\cdot\frac12=1,\]
\[v^\dagger M^2v=9\cdot\frac12+1\cdot\frac12=5.\]
I due pesi sono positivi e sommano a uno.''',masses([-1,3],[.5,.5]),r'Abbiamo ottenuto una media pesata. La parte successiva ne studia il significato probabilistico.')
