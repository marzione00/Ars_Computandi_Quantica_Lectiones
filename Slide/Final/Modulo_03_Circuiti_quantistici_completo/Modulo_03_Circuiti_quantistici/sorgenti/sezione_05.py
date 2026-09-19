section('Comporre e invertire','Seguire due percorsi con lo stesso ingresso permette di capire quando l’ordine cambia la trasformazione e quando una sequenza si semplifica.',bloch((0,0,1),(1,0,1),180,'Composizione delle porte'))
s('La composizione conserva l’unitarietà',r'''Per due matrici unitarie:
\[(VU)^\dagger(VU)=U^\dagger V^\dagger VU\]
\[=U^\dagger\I U=\I.\]
La sequenza ha quindi una matrice unitaria complessiva. Il simulatore può comunque applicare i fattori uno alla volta, conservando il significato dei passaggi.''',wire(['U','V']),'Costruire esplicitamente la matrice totale non è necessario per aggiornare lo stato.')

s('Prima H e poi S',
r'''Partendo da $\ket0$:
\[\ket0\xrightarrow{H}\ket+\xrightarrow{S}\frac{\ket0+i\ket1}{\sqrt2}.\]
Il vettore di Bloch raggiunge prima $+X$ e poi $+Y$. La misura di Y sullo stato finale dà +1 con certezza.''',
bloch((1,0,0),(0,0,1),90,'Il secondo tratto: S'),
'Le probabilità nella base computazionale restano 1/2 e 1/2.')
s('Leggere Y dopo H e S',
r'''Gli autostati di Y sono $\ket{y_\pm}=(\ket0\pm i\ket1)/\sqrt2$. Il loro prodotto con lo stato finale $\ket{y_+}$ dà
\[\braket{y_+}{y_+}=\frac{1+(-i)i}{2}=1,\]
\[\braket{y_-}{y_+}=\frac{1+i\cdot i}{2}=0.\]
I moduli quadri sono quindi $p_{+}=1$ e $p_{-}=0$. Il punto lungo $+Y$ corrisponde a un esito certo della misura di Y.''',
bloch((0,1,0),title='La direzione letta è Y'),
r'''Il coniugato nell’ampiezza di misura determina il segno della componente immaginaria.''')


s('Prima S e poi H',
r'''Nell'ordine opposto:
\[S\ket0=\ket0,\qquad H\ket0=\ket+.\]
Il punto finale è $+X$. Una misura di Y dà ora +1 e −1 con probabilità uguali.

Le due sequenze producono stati diversi, benché la lettura nella base computazionale dia la stessa distribuzione.''',
bloch((0,0,1),(1,0,1),180,'Il secondo tratto: H'),
'Per mostrare l’effetto dell’ordine occorre scegliere una misura sensibile alla differenza fra gli stati.')
s('Leggere Y dopo S e H',
r'''Lo stato finale è ora $\ket+=(\ket0+\ket1)/\sqrt2$. Le ampiezze di misura valgono
\[\braket{y_+}{+}=\frac{1-i}{2},\qquad
\braket{y_-}{+}=\frac{1+i}{2}.\]
Calcolando entrambi i moduli quadri:
\[p_+=\frac{(1+i)(1-i)}4=\frac24=\frac12,\]
\[p_-=\frac{(1-i)(1+i)}4=\frac24=\frac12.\]
L'inversione dell'ordine ha cambiato la distribuzione della misura di Y.''',
bloch((1,0,0),title='Un punto perpendicolare a Y'),
r'''Le misure di Z sui due circuiti erano uguali; questa misura rende osservabile la differenza.''')


s('Rotazioni attorno allo stesso asse',
r'''Per le rotazioni attorno a Z:
\[R_z(\alpha)R_z(\beta)=\diag(e^{-i(\alpha+\beta)/2},e^{i(\alpha+\beta)/2})\]
\[=R_z(\alpha+\beta).\]
La proprietà vale per ogni asse fissato. Gli angoli si sommano e l'ordine dei due fattori è irrilevante.''',
bloch((1,0,0),(0,0,1),135,'Somma di 90 e 45 gradi'),
'Le rotazioni attorno ad assi diversi richiedono invece un confronto esplicito.')
s('Perché gli angoli si sommano su ogni asse',
r'''Per un asse fissato, le due rotazioni hanno gli stessi proiettori $P_+,P_-$. Nel prodotto, i termini misti si annullano perché $P_+P_-=P_-P_+=0$:
\[R_\sigma(\alpha)R_\sigma(\beta)
=e^{-i(\alpha+\beta)/2}P_++e^{i(\alpha+\beta)/2}P_-.\]
Abbiamo usato $P_+^2=P_+$ e $P_-^2=P_-$. L'espressione ottenuta è precisamente $R_\sigma(\alpha+\beta)$.''',
bloch((1,0,0),(0,0,1),135,'Lo stesso asse per entrambe le rotazioni'),
r'''La dimostrazione dipende dalla condivisione dei proiettori, quindi dall’asse fissato.''')


s('Matrici diverse per una fase globale',
r'''Le righe di X selezionano le righe scambiate di Z:
\[XZ=\begin{pmatrix}0+0&0-1\\1+0&0+0\end{pmatrix}
=\begin{pmatrix}0&-1\\1&0\end{pmatrix}.\]
Invertendo l'ordine:
\[ZX=\begin{pmatrix}0+0&1+0\\0-1&0+0\end{pmatrix}
=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.\]
Poiché $ZX=-XZ$, i due ket finali differiscono per un segno comune e rappresentano lo stesso punto.''',
bloch((0,.8,-.6),initial=(0,.8,.6),title='Stato fisico e fase globale'),
'La non commutazione delle matrici non implica sempre una differenza osservabile fra due sequenze isolate.')

s('L’inversa di una sequenza',r'''Se il circuito applica $U_1,U_2,U_3$, la matrice è $U_3U_2U_1$. L'inversa è
\[(U_3U_2U_1)^\dagger=U_1^\dagger U_2^\dagger U_3^\dagger.\]
Nel circuito inverso si applica prima $U_3^\dagger$, poi $U_2^\dagger$, infine $U_1^\dagger$.''',wire([r'U_3^\dagger',r'U_2^\dagger',r'U_1^\dagger']),'Si invertono sia l’ordine delle operazioni sia ciascuna trasformazione.')
s('Esempio: invertire S seguita da H',r'''Avevamo ottenuto $HS\ket\psi=(1,3)^T/\sqrt{10}$. Applicando H:
\[\frac1{\sqrt{20}}\binom{1+3}{1-3}=\frac1{\sqrt5}\binom2{-1}.\]
Poi
\[S^\dagger\frac1{\sqrt5}\binom2{-1}=\frac1{\sqrt5}\binom2i=\ket\psi.\]''',wire(['H',r'S^\dagger']),'Il ritorno presuppone che lo stato non sia stato misurato durante la sequenza.')

s('Coniugare una trasformazione',
r'''La sequenza $V^\dagger,U,V$ ha matrice
\[VUV^\dagger.\]
Le operazioni esterne modificano l'orientamento con cui U agisce sullo stato. Sulla sfera l'asse di rotazione di U viene trasformato dalla rotazione associata a V.''',
wire([r'V^\dagger','U','V']),
'Le matrici coniugate hanno gli stessi autovalori, mentre i loro autovettori vengono trasformati da V.')
s('Come la coniugazione trasforma le direzioni',
r'''Sia $\ket u$ un autovettore di U: $U\ket u=\lambda\ket u$. Applichiamo la matrice coniugata al vettore $V\ket u$:
\[(VUV^\dagger)V\ket u=VU(V^\dagger V)\ket u\]
\[=VU\ket u=V\lambda\ket u=\lambda V\ket u.\]
L'autovalore è rimasto $\lambda$, mentre l'autovettore è stato trasformato da V. Per una rotazione, i due autostati individuano l'asse: la loro trasformazione spiega lo spostamento dell'asse.''',
bloch((1,0,0),(1,0,1),180,'La direzione viene trasformata da V = H'),
r'''L’argomento collega l’identità algebrica al diagramma geometrico.''')


s('Esempio: calcolare HXH',
r'''Il primo prodotto, già svolto, è
\[HX=\frac1{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}.\]
Per il secondo prodotto scriviamo tutti gli elementi:
\[HXH=\frac12\begin{pmatrix}1\cdot1+1\cdot1&1\cdot1+1\cdot(-1)\\-1\cdot1+1\cdot1&-1\cdot1+1\cdot(-1)\end{pmatrix}\]
\[=\frac12\begin{pmatrix}2&0\\0&-2\end{pmatrix}=Z.\]
L'asse X è diventato l'asse Z.''',
bloch((1,0,0),(1,0,1),180,'H trasforma l’asse X nell’asse Z'),
'La figura segue la direzione dell’asse. Il prodotto calcola la porta coniugata.')

s('La stessa identità in senso inverso',r'''Da $HXH=Z$ moltiplichiamo per H a sinistra e a destra:
\[H(HXH)H=HZH.\]
Poiché $H^2=\I$:
\[X=HZH.\]
Un mezzo giro attorno a Z, racchiuso fra due Hadamard, diventa un mezzo giro attorno a X.''',wire(['H','Z','H']),'La relazione permette di collegare una modifica di fase a uno scambio degli esiti.')
s('Una sequenza di cinque porte',r'''Il circuito applica H, X, H, Z, H. La matrice totale è
\[HZHXH=HZ(HXH).\]
Sostituendo $HXH=Z$:
\[HZ^2=H.\]
Le cinque porte hanno quindi la stessa azione della sola Hadamard.''',wire(['H','X','H','Z','H']),'Le cancellazioni vengono giustificate mediante identità, conservando l’ordine dei fattori.')

s('Una rotazione riscritta con un altro asse',
r'''Poniamo $c=\cos(\theta/2)$ e $s=\sin(\theta/2)$. La forma chiusa permette di calcolare
\[HR_z(\theta)H=H(c\I-isZ)H\]
\[=cH^2-isHZH=c\I-isX=R_x(\theta).\]
Per $\theta=\pi/2$, il circuito ruota il polo nord verso $-Y$. L'identità vale per qualsiasi ingresso, perché abbiamo confrontato le matrici complete.''',
bloch((0,0,1),(1,0,0),90,'La rotazione equivalente'),
'L’identità vale per tutti gli stati, perché riguarda l’intera matrice.')


s('La fase di una porta di fase coniugata',
r'''Il primo prodotto e la successiva moltiplicazione per X danno
\[XP(\varphi)=\begin{pmatrix}0&e^{i\varphi}\\1&0\end{pmatrix},\]
\[XP(\varphi)X=\begin{pmatrix}e^{i\varphi}&0\\0&1\end{pmatrix}
=e^{i\varphi}\begin{pmatrix}1&0\\0&e^{-i\varphi}\end{pmatrix}.\]
La porta risultante è $e^{i\varphi}P(-\varphi)$. Il movimento sulla sfera cambia verso; il fattore comune va conservato se il blocco verrà reso controllato.''',
bloch((1,0,0),(0,0,1),-60,'Inversione della rotazione di fase'),
'Una semplificazione algebrica deve distinguere uguaglianza esatta ed equivalenza a meno di fase.')

s('La ricombinazione come circuito',r'''La relazione $HZH=X$ suggerisce un esperimento continuo: sostituire Z con $P(\varphi)$ e variare φ.

Partendo da $\ket0$, le due Hadamard preparano e poi ricombinano le ampiezze. La distribuzione finale permetterà di leggere l'effetto della fase intermedia.''',wire(['H',r'P(\varphi)','H'],init='0',measure=True),'Ritroviamo in forma circuitale il meccanismo di interferenza studiato nel primo modulo.')
