section('Rendere osservabile una fase','La ricombinazione fa contribuire ampiezze diverse allo stesso esito. Il risultato dipende dalle loro fasi relative.',phaseplot(120))
s('Il circuito dell’interferenza',r'''La prima H prepara una combinazione dei due stati di base. P modifica la fase della seconda ampiezza. L'ultima H forma somma e differenza.

Seguiamo lo stesso ingresso $\ket0$ mantenendo il circuito completo come riferimento durante il calcolo.''',wire(['H',r'P(\varphi)','H'],init='0',measure=True),'Le tre operazioni corrispondono alla preparazione, alla modifica di fase e alla ricombinazione già incontrate.')
s('Il primo passaggio',r'''La preparazione produce
\[H\ket0=\frac1{\sqrt2}\binom11=\ket+.\]
Le probabilità di 0 e 1 valgono entrambe 1/2. Il punto sulla sfera si trova sul semiasse X positivo.''',bloch((0,0,1),(1,0,1),180,'Dopo la prima H'),'La combinazione ha una fase relativa definita, che potrà essere modificata dalla porta successiva.')
s('La fase intermedia',r'''La porta P dà
\[P(\varphi)\ket+=\frac1{\sqrt2}\binom1{e^{i\varphi}}.\]
Poiché $|e^{i\varphi}|=1$, le probabilità nella base computazionale restano uguali.

Il punto percorre l'equatore al variare di φ.''',bloch((1,0,0),(0,0,1),120,'Dopo la porta di fase'),'La posizione lungo l’equatore conserva l’informazione che una lettura immediata di Z non rivelerebbe.')
s('La ricombinazione completa',r'''Moltiplicando per la seconda H:
\[\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\frac1{\sqrt2}\binom1{e^{i\varphi}}
=\frac12\binom{1+e^{i\varphi}}{1-e^{i\varphi}}.\]
Le ampiezze finali ricevono entrambe un contributo da ciascuna componente intermedia.''',vectorsum(120),'La prima riga somma i contributi, mentre la seconda sottrae quello che porta la fase.')

s('Il modulo quadro della prima ampiezza',
r'''Scriviamo tutti i termini del prodotto:
\[|1+e^{i\varphi}|^2=(1+e^{i\varphi})(1+e^{-i\varphi})\]
\[=1+e^{-i\varphi}+e^{i\varphi}+e^{i\varphi}e^{-i\varphi}\]
\[=2+2\cos\varphi.\]
Dividendo per 4, che proviene dal fattore $1/2$ nell'ampiezza:
\[p_0=\frac{1+\cos\varphi}{2}=\cos^2\frac\varphi2.\]''',
phaseplot(120),
'La fase compare nelle probabilità attraverso i termini incrociati del modulo quadro.')


s('Il modulo quadro della seconda ampiezza',
r'''Per la seconda ampiezza il prodotto è
\[|1-e^{i\varphi}|^2=(1-e^{i\varphi})(1-e^{-i\varphi})\]
\[=1-e^{-i\varphi}-e^{i\varphi}+e^{i\varphi}e^{-i\varphi}\]
\[=2-2\cos\varphi.\]
Dunque
\[p_1=\frac{1-\cos\varphi}{2}=\sin^2\frac\varphi2.\]
La somma è $(1+\cos\varphi+1-\cos\varphi)/2=1$.''',
vectorsum(120,minus=True),
'I termini incrociati hanno segno opposto nelle due uscite.')

s('La traiettoria geometrica complessiva',r'''La porta intermedia lascia la coordinata Z nulla. L'ultima H scambia le coordinate X e Z:
\[(\cos\varphi,\sin\varphi,0)\longmapsto(0,-\sin\varphi,\cos\varphi).\]
La coordinata Z finale determina
\[p_0=(1+r_z)/2.\]''',bloch((-.5,sqrt(3)/2,0),(1,0,1),180,'La fase diventa una diversa quota'),'La lettura geometrica conduce alla stessa probabilità ottenuta espandendo le ampiezze.')
s('Caso φ = 0',r'''Le due ampiezze intermedie hanno la stessa fase:
\[\frac12\binom{1+1}{1-1}=\binom10.\]
La prima uscita raccoglie contributi concordi; nella seconda si cancellano.

Il risultato della misura è 0 con certezza.''',bars(['$0$','$1$'],[1,0],title='Fase nulla'),'La porta intermedia è l’identità e le due Hadamard si elidono.')
s('Caso φ = π',r'''Il fattore di fase vale $e^{i\pi}=-1$:
\[\frac12\binom{1-1}{1+1}=\binom01.\]
La cancellazione si sposta sulla prima uscita. La misura restituisce 1 con certezza, coerentemente con $HZH=X$.''',bars(['$0$','$1$'],[0,1],title='Mezzo ciclo di fase'),'I contributi hanno la stessa grandezza dei precedenti, ma la fase cambia l’esito della loro somma.')

s('Caso φ = π/2',
r'''Con $e^{i\pi/2}=i$ otteniamo
\[\ket{\psi_f}=\frac12\binom{1+i}{1-i}.\]
Entrambi i moduli quadri valgono $(1+1)/4=1/2$. Per le coordinate:
\[c_0^*c_1=\frac{(1-i)^2}{4}=\frac{-2i}{4}=-\frac i2.\]
Quindi $r_x=0$, $r_y=-1$ e $r_z=1/2-1/2=0$. Il punto finale è $-Y$.''',
bloch((0,1,0),(1,0,1),180,'L’ultima H porta +Y in −Y'),
'La distribuzione uniforme in una base non implica una perdita di coerenza.')


s('Esempio: φ = 2π/3',
r'''Usiamo $e^{2\pi i/3}=-1/2+i\sqrt3/2$:
\[c_0=\frac{1-1/2+i\sqrt3/2}{2}=\frac{1+i\sqrt3}{4},\]
\[c_1=\frac{1+1/2-i\sqrt3/2}{2}=\frac{3-i\sqrt3}{4}.\]
I moduli quadri sono
\[|c_0|^2=\frac{1^2+(\sqrt3)^2}{16}=\frac14,\]
\[|c_1|^2=\frac{3^2+(-\sqrt3)^2}{16}=\frac34.\]''',
phaseplot(120),
'Il calcolo diretto dei moduli coincide con cos²(π/3) e sin²(π/3).',key='interferenza-numerica')


s('La misura di X attraverso H',
r'''Se $\ket\psi=a\ket0+b\ket1$, allora
\[\braket{+}{\psi}=\frac{a+b}{\sqrt2},\qquad\braket{-}{\psi}=\frac{a-b}{\sqrt2}.\]
Sono le due componenti di $H\ket\psi$. Applicare H e misurare Z permette quindi di misurare X sullo stato preparato.''',
wire(['H'],measure=True),
r'''Gli esiti 0 e 1 vengono interpretati come + e −. Lo stato lasciato dall’apparato è precisato in \hyperlink{misura-convenzioni}{Gli esiti e lo stato lasciato dalla lettura}.''')


s('Probabilità e stato dopo la misura',
r'''Per una misura proiettiva con esito j:
\[p_j=\|P_j\ket\psi\|^2,\qquad\ket{\psi_j}=\frac{P_j\ket\psi}{\sqrt{p_j}}.\]
L'aggiornamento è definito per gli esiti con probabilità non nulla. Il denominatore normalizza il ramo selezionato.''',
branch(.25,'0','1'),
r'''Richiamo alla misura proiettiva del \href{../riferimenti/Modulo_02_Fondamenti_matematici.pdf}{Modulo 2, p. 213}. Il diagramma anticipa il caso numerico seguente.''')


s('Esempio: il ramo con esito 0',
r'''Per $\varphi=2\pi/3$, la proiezione sul primo stato di base dà
\[P_0\ket{\psi_f}=\frac{1+i\sqrt3}{4}\ket0,\qquad p_0=\frac14.\]
Dividiamo per $\sqrt{p_0}=1/2$:
\[\ket{\psi_0}=\frac{(1+i\sqrt3)/4}{1/2}\ket0
=\frac{1+i\sqrt3}{2}\ket0.\]
Il coefficiente è $\cos(\pi/3)+i\sin(\pi/3)=e^{i\pi/3}$. Lo stato fisico del ramo è dunque $\ket0$.''',
branch(.25,'0','1','Proiezione e normalizzazione'),
'Ogni ramo ha uno stato normalizzato; le probabilità descrivono quanto spesso viene selezionato.')
s('Esempio: il ramo con esito 1',
r'''La seconda proiezione dà
\[P_1\ket{\psi_f}=\frac{3-i\sqrt3}{4}\ket1,\qquad p_1=\frac34.\]
Questa volta $\sqrt{p_1}=\sqrt3/2$, quindi
\[\ket{\psi_1}=\frac{3-i\sqrt3}{2\sqrt3}\ket1
=\left(\frac{\sqrt3}{2}-\frac i2\right)\ket1.\]
Il fattore è $e^{-i\pi/6}$ e ha modulo uno. Il ramo normalizzato rappresenta $\ket1$; viene selezionato con probabilità $3/4$.''',
branch(.25,'0','1','Entrambi i rami sono normalizzati'),
r'''La probabilità del ramo e la norma del suo stato normalizzato sono quantità differenti.''')

s('Ripetere la stessa misura',r'''Dopo aver ottenuto 0, lo stato è $\ket0$ e una nuova misura di Z restituisce ancora 0.

La conclusione presuppone che fra le due misure non venga inserita una trasformazione che modifichi lo stato. Applicando H prima della seconda lettura, le probabilità tornano uguali.''',wire(['H'],init='0',measure=True),'Il qubit può rimanere disponibile dopo la misura, insieme al registro classico dell’esito.')

s('Le frequenze di molte esecuzioni',
r'''Con n preparazioni indipendenti, la frequenza $\hat p_0$ fluttua attorno a $p_0$. Dal modello binomiale del secondo modulo:
\[\sigma_{\hat p_0}=\sqrt{\frac{p_0(1-p_0)}n}.\]
Per $p_0=1/4$ e $n=10\,000$:
\[\sigma_{\hat p_0}=\sqrt{\frac{(1/4)(3/4)}{10\,000}}
=\sqrt{\frac3{160\,000}}\simeq0{,}00433.\]
Si tratta di circa 0,43 punti percentuali di frequenza.''',
bars(['$0$','$1$'],[.25,.75],title='Distribuzione prevista'),
'Il numero di ripetizioni controlla le fluttuazioni statistiche intorno alle probabilità del modello.')


s('Che cosa determina una lettura della fase',
r'''La prima serie dà $\cos\varphi=2p_0-1$ e lascia indistinguibili φ e $-\varphi$.

In una seconda serie aggiungiamo la fase nota $-\pi/2$. Poiché
\[\cos(\varphi-\pi/2)=\cos\varphi\cdot0+\sin\varphi\cdot1,\]
la nuova probabilità è $p'_0=(1+\sin\varphi)/2$. Quindi
\[\sin\varphi=2p'_0-1.\]
Le due coordinate individuano il punto dell'equatore.''',
bloch((1,0,0),(0,0,1),120,'Due letture complementari'),
'Ogni serie richiede nuove preparazioni identiche. Non si ricavano due esiti incompatibili dalla stessa copia.')
s('Esempio: ricostruire il punto dell’equatore',
r'''Per la fase $2\pi/3$ le probabilità teoriche sono
\[p_0=\frac14,\qquad p'_0=\frac{2+\sqrt3}{4}.\]
Le due ricostruzioni danno
\[\cos\varphi=2\frac14-1=-\frac12,\]
\[\sin\varphi=2\frac{2+\sqrt3}{4}-1=\frac{\sqrt3}{2}.\]
Il punto appartiene al secondo quadrante e identifica $\varphi=2\pi/3$, modulo $2\pi$.''',
bloch((-.5,sqrt(3)/2,0),title='Le due letture individuano il quadrante'),
r'''Con frequenze sperimentali finite, entrambe le coordinate sono stime soggette a fluttuazioni.''')

s('Come cambia la probabilità per un piccolo angolo',
r'''Confrontiamo le fasi $\varphi$ e $\varphi+\varepsilon$:
\[\Delta p_0=\frac{\cos(\varphi+\varepsilon)-\cos\varphi}{2}\]
\[=\frac{\cos\varphi(\cos\varepsilon-1)-\sin\varphi\sin\varepsilon}{2}.\]
Per un piccolo angolo in radianti, $\sin\varepsilon\simeq\varepsilon$; lo scarto $\cos\varepsilon-1$ è di ordine quadratico e si trascura nella prima approssimazione. Quindi
\[\Delta p_0\simeq-\frac{\sin\varphi}{2}\varepsilon.\]''',
small_angle_picture(),
r'''Sul cerchio unitario un piccolo arco ha lunghezza $\varepsilon$ e la sua altezza è circa $\varepsilon$. Inoltre $1-\cos\varepsilon=2\sin^2(\varepsilon/2)\simeq\varepsilon^2/2$.''',
key='piccola-variazione')
s('Dalla variazione della probabilità a quella della fase',
r'''La pendenza locale $dp_0/d\varphi=-\sin\varphi/2$ è il limite del rapporto fra i due incrementi, quando l'intervallo si restringe.
Nell'approssimazione lineare, anche le deviazioni standard sono legate da questo fattore:
\[\sigma_{\hat p_0}\simeq\left|\frac{dp_0}{d\varphi}\right|\sigma_{\hat\varphi}.\]
Se la pendenza è diversa da zero, possiamo dividere:
\[\sigma_{\hat\varphi}\simeq\frac{\sigma_{\hat p_0}}{|dp_0/d\varphi|}.\]''',
error_slope(),
r'''La tangente traduce una piccola incertezza verticale nella corrispondente incertezza orizzontale.''',
key='pendenza-locale')


s('La precisione nel modello ideale',
r'''Per $0<\varphi<\pi$, calcoliamo prima
\[p_0(1-p_0)=\frac{(1+\cos\varphi)(1-\cos\varphi)}4
=\frac{\sin^2\varphi}{4}.\]
Quindi $\sigma_{\hat p_0}=|\sin\varphi|/(2\sqrt n)$. Dividendo per il modulo della pendenza:
\[\sigma_{\hat\varphi}\simeq
\frac{|\sin\varphi|/(2\sqrt n)}{|\sin\varphi|/2}=\frac1{\sqrt n}.\]
Il risultato è in radianti e vale nel regime in cui l'approssimazione locale è adeguata.''',
error_slope(),
r'''Agli estremi la pendenza si annulla; vicino agli estremi e con campioni finiti questa approssimazione richiede un controllo separato.''')

s('Quando un altro registro conserva il percorso',r'''Finora i contributi che ricombiniamo appartengono allo stesso sistema e raggiungono gli stessi stati finali.

Se un secondo qubit conserva un'informazione sul percorso, dovremo seguire le ampiezze della coppia. Il prodotto tensoriale diventa lo strumento per descrivere questa situazione.''',ampgrid(('c_{00}','c_{01}','c_{10}','c_{11}')),'Il passaggio ai registri richiede una rappresentazione congiunta degli stati e delle operazioni.')
