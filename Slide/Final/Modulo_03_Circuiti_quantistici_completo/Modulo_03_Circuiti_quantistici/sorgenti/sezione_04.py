section('Preparare uno stato assegnato','Le coordinate del punto da raggiungere determinano gli angoli di due rotazioni successive.',bloch((0,0,1),(0,1,0),60,'Preparazione lungo un meridiano'))

s('Rotazioni di angolo continuo',
r'''Per un asse di Pauli $\sigma$ definiamo
\[R_\sigma(\theta)=e^{-i\theta\sigma/2}.\]
Nel secondo modulo abbiamo calcolato le funzioni di una matrice attraverso i suoi autovalori e proiettori. Riprendiamo quel metodo: gli autovalori di $\sigma$ sono $+1$ e $-1$, ai quali corrispondono
\[P_+=\frac{\I+\sigma}{2},\qquad P_-=\frac{\I-\sigma}{2}.\]''',
bloch((0,0,1),(0,1,0),60,'Angolo geometrico θ'),
r'''Richiamo al metodo spettrale del \href{../riferimenti/Modulo_02_Fondamenti_matematici.pdf}{Modulo 2, pp. 97--101}. Il segno nell’esponente fissa il verso della rotazione.''')


s('I due proiettori della rotazione',
r'''Poiché $\sigma^2=\I$, i due proiettori soddisfano
\[P_+P_-=\frac{(\I+\sigma)(\I-\sigma)}4
=\frac{\I-\sigma^2}4=0.\]
Inoltre
\[P_++P_-=\I,\qquad P_+-P_-=\sigma.\]
La funzione esponenziale agisce sui due autovalori:
\[R_\sigma(\theta)=e^{-i\theta/2}P_++e^{i\theta/2}P_-.\]''',
spectral_phases(),
r'''Le due componenti lungo gli autovettori acquistano fasi opposte.''')


s('Dalle fasi alla matrice di rotazione',
r'''Sostituiamo i proiettori nell'esponenziale:
\[R_\sigma(\theta)=e^{-i\theta/2}\frac{\I+\sigma}2
+e^{i\theta/2}\frac{\I-\sigma}2.\]
Raccogliendo i coefficienti di $\I$ e di $\sigma$:
\[=\frac{e^{-i\theta/2}+e^{i\theta/2}}2\I
+\frac{e^{-i\theta/2}-e^{i\theta/2}}2\sigma.\]
La formula di Eulero dà rispettivamente $\cos(\theta/2)$ e $-i\sin(\theta/2)$.''',
spectral_phases(),
r'''Il calcolo usa la decomposizione spettrale e l’esponenziale complesso già introdotti.''')

s('La forma chiusa della rotazione',r'''Sommando i due contributi:
\[R_\sigma(\theta)=\cos\frac\theta2\,\I-i\sin\frac\theta2\,\sigma.\]
Per $\theta=0$ si ottiene $\I$. Per $\theta=\pi$:
\[R_\sigma(\pi)=-i\sigma.\]
La porta di Pauli e questa rotazione differiscono per una fase globale sul qubit isolato.''',bloch((0,.8,.6),(1,0,0),180,'Un caso particolare: θ = π'),'La fase globale deve essere trattata con attenzione quando la trasformazione viene resa controllata.')

s('La rotazione attorno a Y',
r'''Abbreviamo $c=\cos(\theta/2)$ e $s=\sin(\theta/2)$. Sostituendo Y:
\[R_y=c\begin{pmatrix}1&0\\0&1\end{pmatrix}
-is\begin{pmatrix}0&-i\\i&0\end{pmatrix}.\]
Gli elementi fuori diagonale sono $(-i)(-i)s=-s$ e $(-i)i s=s$, perciò
\[R_y(\theta)=\begin{pmatrix}c&-s\\s&c\end{pmatrix},\quad
R_y(\theta)\binom10=\binom cs.\]
Le ampiezze dell'uscita sono reali.''',
bloch((0,0,1),(0,1,0),60,'Rotazione lungo il meridiano XZ'),
'L’angolo polare sulla sfera è θ; quello nei coefficienti è θ/2.')


s('La rotazione attorno a Z',
r'''Con $c=\cos(\varphi/2)$ e $s=\sin(\varphi/2)$:
\[R_z=c\I-isZ=\begin{pmatrix}c-is&0\\0&c+is\end{pmatrix}.\]
La formula di Eulero dà
\[R_z(\varphi)=\diag(e^{-i\varphi/2},e^{i\varphi/2}).\]
Moltiplicando entrambi gli elementi diagonali per $e^{i\varphi/2}$:
\[e^{i\varphi/2}R_z=\diag(1,e^{i\varphi})=P(\varphi).\]
Il fattore comune non cambia il punto di Bloch.''',
bloch((sqrt(3)/2,0,.5),(0,0,1),60,'Rotazione lungo un parallelo'),
'P e Rz hanno la stessa azione sul punto di Bloch, pur essendo matrici diverse.')


s('La rotazione attorno a X',
r'''La sostituzione di X dà
\[R_x(\theta)=\begin{pmatrix}\cos(\theta/2)&-i\sin(\theta/2)\\-i\sin(\theta/2)&\cos(\theta/2)\end{pmatrix}.\]
Per $\theta=\pi/2$, seno e coseno valgono $1/\sqrt2$:
\[R_x(\pi/2)\binom10=\frac1{\sqrt2}\binom1{-i}.\]
Poiché $c_0^*c_1=-i/2$ e i moduli sono uguali, si ha $r=(0,-1,0)$: il polo nord raggiunge $-Y$.''',
bloch((0,0,1),(1,0,0),90,'Un quarto di giro attorno a X'),
'Il segno della componente immaginaria segue la convenzione scelta nell’esponenziale.')

s('Perché compare metà dell’angolo',r'''Per lo stato prodotto da $R_y(\theta)$:
\[r_x=2\cos\frac\theta2\sin\frac\theta2=\sin\theta,\]
\[r_y=0,\qquad r_z=\cos^2\frac\theta2-\sin^2\frac\theta2=\cos\theta.\]
Le coordinate descrivono una rotazione geometrica di θ. Il fattore due emerge dalle relazioni fra ampiezze e coordinate.''',bloch((0,0,1),(0,1,0),60,'Ampiezze e coordinate della sfera'),'Tutti i ket che differiscono per una fase globale corrispondono allo stesso punto della sfera.')

s('Il punto da raggiungere',
r'''Scelta una fase globale che renda la prima ampiezza reale e non negativa, uno stato puro si scrive
\[\ket\chi=\cos\frac\theta2\ket0+e^{i\varphi}\sin\frac\theta2\ket1.\]
Con $0\le\theta\le\pi$, il modulo della prima ampiezza determina θ. La differenza fra le fasi determina φ, modulo $2\pi$, quando entrambe le componenti sono non nulle.''',
bloch((sqrt(3)/4,.75,.5),title='Lo stato assegnato'),
'Ai poli la fase della componente nulla non definisce una direzione azimutale distinta.')

s('Due operazioni per la preparazione',r'''Prima applichiamo $R_y(\theta)$:
\[\ket0\longmapsto\cos\frac\theta2\ket0+\sin\frac\theta2\ket1.\]
Poi applichiamo $P(\varphi)$:
\[\longmapsto\cos\frac\theta2\ket0+e^{i\varphi}\sin\frac\theta2\ket1.\]
Questa scelta produce esattamente il ket assegnato.''',wire([r'R_y(\theta)',r'P(\varphi)'],init='0'),'Sostituendo P con Rz si ottiene lo stesso stato fisico, con una fase globale aggiuntiva.')
s('Esempio: ricavare i due angoli',r'''Vogliamo preparare
\[\ket\chi=\frac{\sqrt3}{2}\ket0+\frac{e^{i\pi/3}}2\ket1.\]
Da $\cos(\theta/2)=\sqrt3/2$ segue
\[\theta/2=\pi/6,\qquad\theta=\pi/3.\]
La fase relativa è già esplicita: $\varphi=\pi/3$.''',bloch((sqrt(3)/4,.75,.5),title='Obiettivo: θ = φ = π/3'),'Le probabilità richieste sono 3/4 e 1/4, mentre la fase relativa vale π/3.')
s('Esempio: il primo prodotto',r'''Con $\theta=\pi/3$:
\[R_y(\pi/3)=\begin{pmatrix}\sqrt3/2&-1/2\\1/2&\sqrt3/2\end{pmatrix}.\]
Il prodotto per $\ket0$ seleziona la prima colonna:
\[R_y(\pi/3)\binom10=\binom{\sqrt3/2}{1/2}.\]
Le probabilità hanno già i valori desiderati.''',bloch((0,0,1),(0,1,0),60,'Prima la coordinata polare'),'La fase relativa è ancora nulla: il punto appartiene al meridiano XZ.')
s('Esempio: il secondo prodotto',r'''Ora moltiplichiamo per P:
\[\begin{pmatrix}1&0\\0&e^{i\pi/3}\end{pmatrix}\binom{\sqrt3/2}{1/2}
=\binom{\sqrt3/2}{e^{i\pi/3}/2}.\]
Poiché $e^{i\pi/3}=1/2+i\sqrt3/2$, la seconda componente è $1/4+i\sqrt3/4$.
La norma quadra vale $3/4+1/4=1$.''',bloch((sqrt(3)/2,0,.5),(0,0,1),60,'Poi la fase relativa'),'La seconda rotazione conserva la quota e raggiunge l’azimut assegnato.')

s('Verificare le coordinate dell’arrivo',
r'''Moltiplichiamo le ampiezze ottenute:
\[c_0^*c_1=\frac{\sqrt3}{2}\left(\frac14+i\frac{\sqrt3}4\right)
=\frac{\sqrt3}{8}+i\frac38.\]
Quindi $r_x=2\sqrt3/8=\sqrt3/4$, $r_y=2(3/8)=3/4$ e $r_z=3/4-1/4=1/2$.

Il controllo della lunghezza dà
\[\|r\|^2=\frac3{16}+\frac9{16}+\frac14=1.\]''',
bloch((sqrt(3)/4,.75,.5),title='Coordinate calcolate dalle ampiezze'),
'Il risultato algebrico coincide con il punto raggiunto dalle due rotazioni.')


s('Preparare lo stato del modulo precedente',
r'''Per $(2,i)^T/\sqrt5$:
\[\tan\frac\theta2=\frac{|c_1|}{|c_0|}=\frac12,\qquad\varphi=\frac\pi2.\]
Si sceglie quindi
\[\theta=2\arctan(1/2),\qquad P(\varphi)=S.\]
La sequenza $R_y(\theta)$, S prepara esattamente lo stato ricorrente.''',
wire([r'R_y(\theta)','S'],init='0'),
'Un dato astratto del secondo modulo diventa ora il risultato di un circuito di preparazione.')
s('Verificare la preparazione dello stato ricorrente',
r'''Poniamo $\alpha=\theta/2=\arctan(1/2)$. Il triangolo con cateti 2 e 1 ha ipotenusa $\sqrt5$, perciò
\[\cos\alpha=\frac2{\sqrt5},\qquad\sin\alpha=\frac1{\sqrt5}.\]
Le due operazioni danno
\[R_y(\theta)\ket0=\frac1{\sqrt5}\binom21,\]
\[S\frac1{\sqrt5}\binom21=\frac1{\sqrt5}\binom2i.\]
Ritroviamo le ampiezze assegnate.''',
ratio_triangle(),
r'''Il rapporto dei cateti determina il rapporto fra i moduli delle ampiezze.''',
key='angolo-ricorrente')


s('Un giro e due giri',
r'''Per un giro completo sostituiamo $\theta=2\pi$:
\[R_\sigma(2\pi)=\cos\pi\,\I-i\sin\pi\,\sigma=-\I.\]
Per due giri:
\[R_\sigma(4\pi)=\cos2\pi\,\I-i\sin2\pi\,\sigma=\I.\]
Il punto di Bloch torna alla posizione iniziale in entrambi i casi. Dopo un solo giro il ket ha acquisito un segno comune; ne seguiremo l'effetto quando la rotazione sarà controllata da un altro qubit.''',
bloch((0,.8,.6),(1,0,0),360,'Un giro completo sulla sfera'),
r'''Le due matrici sono diverse, pur rappresentando lo stesso punto finale per ogni qubit isolato.''')

s('Raggiungere un punto e trasformare tutti i punti',r'''Preparare uno stato fissa l'azione del circuito sul solo ingresso $\ket0$.

Specificare una porta richiede invece di descriverne l'azione su un'intera base. Due circuiti possono preparare lo stesso stato da $\ket0$ e agire diversamente su altri ingressi.''',wire([r'R_y(\theta)',r'P(\varphi)'],init='0'),'Per confrontare due porte dovremo verificare la trasformazione complessiva, oltre a un singolo esempio.')
