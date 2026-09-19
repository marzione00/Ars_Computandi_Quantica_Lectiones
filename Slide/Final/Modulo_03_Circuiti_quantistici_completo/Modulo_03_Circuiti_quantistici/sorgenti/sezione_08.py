section('Costruire e misurare l’entanglement','Le correlazioni si leggono nelle distribuzioni congiunte. Le ampiezze permettono di distinguere uno stato entangled da una preparazione separata.',ampgrid(('1/2','0','0','1/2'),probs=True))
s('Il criterio di fattorizzabilità',r'''Disponiamo le ampiezze nella matrice
\[C=\begin{pmatrix}c_{00}&c_{01}\\c_{10}&c_{11}\end{pmatrix}.\]
Uno stato prodotto ha $c_{jk}=a_jb_k$, quindi C ha rango uno. Per uno stato normalizzato:
\[\ket\Psi\text{ prodotto}\quad\Longleftrightarrow\quad\det C=0.\]''',ampgrid(),'Il criterio vale per stati puri di due qubit. Le distribuzioni di probabilità non sostituiscono le ampiezze in questa verifica.')

s('Perché il determinante si annulla',
r'''Se $\ket\Psi=(a\ket0+b\ket1)\otimes(c\ket0+d\ket1)$, le quattro ampiezze sono $ac,ad,bc,bd$. Quindi
\[C=\begin{pmatrix}ac&ad\\bc&bd\end{pmatrix},\]
\[\det C=(ac)(bd)-(ad)(bc)=abcd-abcd=0.\]
Abbiamo dimostrato che ogni stato prodotto ha determinante nullo. Per usare il criterio in entrambi i sensi, dobbiamo anche ricostruire i fattori quando il determinante si annulla.''',
ampgrid(('ac','ad','bc','bd')),
r'''La condizione riguarda le ampiezze complesse del vettore puro.''')
s('Dal determinante nullo ai due fattori',
r'''Scriviamo $C=\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)$ e supponiamo $a\ne0$. Da $ad-bc=0$ segue $d=cb/a$. Posto $t=b/a$:
\[\binom bd=t\binom ac,\qquad
C=\binom ac\begin{pmatrix}1&t\end{pmatrix}.\]
Le ampiezze sono dunque quelle di $u\otimes w$, con $u=(a,c)^T$ e $w=(1,t)^T$.

Se $a=0$ e $c\ne0$, la condizione $-bc=0$ impone $b=0$; scegliendo $t=d/c$ si ottiene la stessa fattorizzazione.''',
ampgrid(('u_0w_0','u_0w_1','u_1w_0','u_1w_1')),
r'''Le colonne proporzionali consentono di estrarre una direzione comune.''')
s('Il caso della colonna nulla e la normalizzazione',
r'''Se la prima colonna è nulla, la seconda deve essere non nulla, perché lo stato è normalizzato. In questo caso
\[C=\binom bd\begin{pmatrix}0&1\end{pmatrix},\]
\[\ket\Psi=(b\ket0+d\ket1)\otimes\ket1.\]
Per una fattorizzazione $u\otimes w$, la norma soddisfa $1=\|u\|^2\|w\|^2$. Dividendo i fattori per le rispettive norme si conserva il prodotto, poiché $\|u\|\|w\|=1$.

Otteniamo così due vettori normalizzati.''',
ampgrid(('0','b','0','d')),
r'''I casi considerati esauriscono tutte le matrici non nulle con determinante zero.''')
s('Esempio: ricostruire due fattori complessi',
r'''Consideriamo $C=\left(\begin{smallmatrix}1&2\\i&2i\end{smallmatrix}\right)/\sqrt{10}$. Il determinante è $(2i-2i)/10=0$ e la seconda colonna è il doppio della prima.
\[\ket\Psi=\frac1{\sqrt{10}}\binom1i\otimes\binom12.\]
Le norme dei due vettori al numeratore sono $\sqrt2$ e $\sqrt5$, il cui prodotto è $\sqrt{10}$. Pertanto
\[\ket\Psi=\frac{\ket0+i\ket1}{\sqrt2}\otimes
\frac{\ket0+2\ket1}{\sqrt5}.\]''',
ampgrid((r'1/\sqrt{10}',r'2/\sqrt{10}',r'i/\sqrt{10}',r'2i/\sqrt{10}')),
r'''Il prodotto dei fattori normalizzati ricostruisce le quattro ampiezze nell’ordine assegnato.''')

s('Esempio: uno stato che si fattorizza',r'''Per
\[\ket A=\frac{\ket{00}+\ket{10}}{\sqrt2}\]
si ha
\[\det C=\frac1{\sqrt2}\,0-0\,\frac1{\sqrt2}=0.\]
Raccogliendo il secondo fattore:
\[\ket A=\frac{\ket0+\ket1}{\sqrt2}\otimes\ket0.\]''',ampgrid((r'1/\sqrt2','0',r'1/\sqrt2','0')),'Il secondo qubit è nello stato 0 indipendentemente dal risultato di una misura sul primo.')

s('Esempio: lo stato di Bell',
r'''Per
\[\ket{\Phi^+}=\frac{\ket{00}+\ket{11}}{\sqrt2}\]
si ottiene
\[\det C=\frac1{\sqrt2}\frac1{\sqrt2}-0=\frac12.\]
Il determinante non nullo esclude una descrizione mediante due vettori di stato separati.''',
ampgrid((r'1/\sqrt2','0','0',r'1/\sqrt2')),
r'''Le previsioni per ciascun qubit si ricavano dal vettore congiunto. Due vettori puri separati non bastano a ricostruire questo stato.''')


s('Gli altri tre stati di Bell',
r'''Applicando lo stesso circuito H sul primo qubit e CNOT agli altri ingressi:
\[\ket{01}\mapsto\ket{\Psi^+}=\frac{\ket{01}+\ket{10}}{\sqrt2},\]
\[\ket{10}\mapsto\ket{\Phi^-}=\frac{\ket{00}-\ket{11}}{\sqrt2},\]
\[\ket{11}\mapsto\ket{\Psi^-}=\frac{\ket{01}-\ket{10}}{\sqrt2}.\]''',
bell(),
'I quattro stati sono ortonormali perché il circuito unitario trasforma una base ortonormale in un’altra.')
s('Esempio: la preparazione di Ψ+',
r'''Partiamo da $\ket{01}=\ket0\otimes\ket1$. La prima operazione dà
\[(H\otimes\I)\ket{01}=\frac{\ket0+\ket1}{\sqrt2}\otimes\ket1
=\frac{\ket{01}+\ket{11}}{\sqrt2}.\]
La CNOT lascia 01 invariato e trasforma 11 in 10:
\[\frac{\ket{01}+\ket{11}}{\sqrt2}\longmapsto
\frac{\ket{01}+\ket{10}}{\sqrt2}=\ket{\Psi^+}.\]''',
ampgrid(('0',r'1/\sqrt2',r'1/\sqrt2','0')),
r'''Le due componenti finali corrispondono a esiti opposti nella base computazionale.''')
s('Esempio: la preparazione di Φ−',
r'''Partiamo da $\ket{10}$. H trasforma il primo fattore in $\ket-=(\ket0-\ket1)/\sqrt2$:
\[(H\otimes\I)\ket{10}=\frac{\ket{00}-\ket{10}}{\sqrt2}.\]
La CNOT lascia 00 invariato e trasforma 10 in 11:
\[\frac{\ket{00}-\ket{10}}{\sqrt2}\longmapsto
\frac{\ket{00}-\ket{11}}{\sqrt2}=\ket{\Phi^-}.\]
Il segno negativo resta associato al secondo termine.''',
ampgrid((r'1/\sqrt2','0','0',r'-1/\sqrt2')),
r'''La differenza rispetto a Φ+ è una fase relativa della coppia.''')

s('Esempio: la preparazione di Ψ−',r'''Partendo da 11:
\[(H\otimes\I)\ket{11}=\frac{\ket{01}-\ket{11}}{\sqrt2}.\]
La CNOT lascia 01 invariato e porta 11 in 10:
\[\CNOT\frac{\ket{01}-\ket{11}}{\sqrt2}=\frac{\ket{01}-\ket{10}}{\sqrt2}.\]''',ampgrid(('0',r'1/\sqrt2',r'-1/\sqrt2','0')),'La fase negativa resta associata alla componente trasformata dalla porta.')

s('Correlazione nella base computazionale',
r'''Per $\Phi^+$, i moduli quadri sono
\[p_{00}=p_{11}=|1/\sqrt2|^2=\tfrac12,\quad p_{01}=p_{10}=0.\]
Sommando le probabilità compatibili con ciascun esito locale:
\[p_A(0)=\tfrac12+0=\tfrac12,\quad p_A(1)=0+\tfrac12=\tfrac12,\]
\[p_B(0)=\tfrac12+0=\tfrac12,\quad p_B(1)=0+\tfrac12=\tfrac12.\]
I due esiti coincidono in ogni prova, sebbene ciascuna lettura locale sia casuale.''',
ampgrid(('1/2','0','0','1/2'),probs=True),
'Le marginali uniformi descrivono ciascun elenco di esiti; la congiunta descrive il loro accordo.')


s('Anticorrelazione nella stessa base',
r'''Per $\Psi^+$ e $\Psi^-$, i due segni possibili dell'ampiezza 10 hanno lo stesso modulo:
\[p_{01}=|1/\sqrt2|^2=\tfrac12,\quad p_{10}=|\pm1/\sqrt2|^2=\tfrac12.\]
Le altre due probabilità sono nulle. Le marginali valgono
\[p_A(0)=0+\tfrac12,\quad p_A(1)=\tfrac12+0,\]
\[p_B(0)=0+\tfrac12,\quad p_B(1)=\tfrac12+0.\]
Confrontando le due letture si trova sempre un risultato opposto.''',
ampgrid(('0','1/2','1/2','0'),probs=True),
'Una X sul secondo qubit trasforma Φ+ in Ψ+ e scambia correlazione con anticorrelazione nella base Z.')


s('Cambiare base a entrambi i qubit',
r'''La prima componente si trasforma secondo
\[(H\otimes H)\ket{00}=\frac{\ket0+\ket1}{\sqrt2}\otimes
\frac{\ket0+\ket1}{\sqrt2}\]
\[=\tfrac12(\ket{00}+\ket{01}+\ket{10}+\ket{11}).\]
Per la seconda componente:
\[(H\otimes H)\ket{11}=\frac{\ket0-\ket1}{\sqrt2}\otimes
\frac{\ket0-\ket1}{\sqrt2}\]
\[=\tfrac12(\ket{00}-\ket{01}-\ket{10}+\ket{11}).\]''',
ampgrid(('1/2','1/2','1/2','1/2'),'Contributi dal termine 00'),
'I termini vanno sommati come ampiezze prima di calcolare i moduli quadri.')


s('La correlazione dopo il cambio di base',
r'''Sommiamo i due vettori, conservando il fattore iniziale $1/\sqrt2$:
\[(H\otimes H)\ket{\Phi^+}
=\frac1{2\sqrt2}\begin{pmatrix}1+1\\1-1\\1-1\\1+1\end{pmatrix}
=\frac1{\sqrt2}\begin{pmatrix}1\\0\\0\\1\end{pmatrix}.\]
I moduli quadri sono $1/2,0,0,1/2$. Con le etichette della misura di X:
\[p_{++}=p_{--}=\tfrac12,\quad p_{+-}=p_{-+}=0.\]''',
probability_grid(('1/2','0','0','1/2'),('++','+-','-+','--'),'Misura di X su entrambi'),
'Le etichette 0 e 1 dopo H corrispondono agli esiti + e − della misura di X sullo stato precedente.')


s('Il segno relativo cambia la correlazione',
r'''Per $\Phi^-$ sottraiamo gli stessi vettori:
\[\frac1{2\sqrt2}\begin{pmatrix}1-1\\1-(-1)\\1-(-1)\\1-1\end{pmatrix}=\frac1{\sqrt2}\begin{pmatrix}0\\1\\1\\0\end{pmatrix}.\]
Quindi $p_{+-}=p_{-+}=1/2$ e $p_{++}=p_{--}=0$. In X gli esiti sono opposti; in Z rimangono uguali. La scelta della base rende visibile il segno relativo.''',
probability_grid(('0','1/2','1/2','0'),('++','+-','-+','--'),'Misura di X su Φ−'),
'La relazione fra gli esiti dipende sia dalla preparazione sia dalle basi scelte.')


s('Confronto con una miscela di preparazioni',
r'''Prepariamo 00 oppure 11, ciascuno con probabilità $1/2$. Dopo H su entrambi, i vettori appena calcolati hanno quattro ampiezze di modulo $1/2$: ogni preparazione dà quattro probabilità $1/4$.

Per ciascuna coppia di esiti $j,k\in\{+,-\}$, la miscela dà
\[p_{jk}=\tfrac12\,p_{jk|00}+\tfrac12\,p_{jk|11}
=\tfrac12\tfrac14+\tfrac12\tfrac14=\tfrac14.\]
La distribuzione uniforme differisce da quella di $\Phi^+$ nella stessa base.''',
probability_grid(('1/4','1/4','1/4','1/4'),('++','+-','-+','--'),'La miscela letta nella base X'),
'Il confronto distingue queste due preparazioni. Da solo non esclude ogni modello classico a variabili condivise.')


s('Misurare soltanto il primo qubit',
r'''Per $\Phi^+$, il ramo con esito 0 è
\[(P_0\otimes\I)\ket{\Phi^+}=\frac{\ket{00}}{\sqrt2},\qquad p_0=\frac12.\]
Dividendo per $\sqrt{p_0}=1/\sqrt2$ resta $\ket{00}$.

Il ramo con esito 1 è
\[(P_1\otimes\I)\ket{\Phi^+}=\frac{\ket{11}}{\sqrt2},\qquad p_1=\frac12.\]
La divisione per $1/\sqrt2$ lascia $\ket{11}$. Entrambi i rami sono stati normalizzati.''',
branch(),
'Gli stati finali sono condizionati all’esito effettivamente registrato.')


s('Le previsioni senza conoscere l’esito',
r'''Chi dispone soltanto del secondo qubit, senza conoscere la prima lettura, deve considerare entrambi i rami:
\[p_B(0)=\tfrac12\cdot1+\tfrac12\cdot0=\tfrac12,\]
\[p_B(1)=\tfrac12\cdot0+\tfrac12\cdot1=\tfrac12.\]
La misura sul primo qubit non permette di scegliere quale ramo verrà registrato. Le probabilità locali del secondo rimangono quindi quelle precedenti alla misura.''',
bars(['$0$','$1$'],[.5,.5],title='Secondo qubit, esito non noto'),
'La previsione condizionata e quella mediata sugli esiti rispondono a domande diverse.')


s('Riconoscere uno stato di Bell',
r'''Per $\Phi^+$, la CNOT porta 11 in 10:
\[\frac{\ket{00}+\ket{11}}{\sqrt2}\longmapsto
\frac{\ket{00}+\ket{10}}{\sqrt2}=\ket+\ket0.\]
La H sul primo qubit completa l'inversione:
\[H\ket+=\frac12\binom{1+1}{1-1}=\ket0.\]
Il registro diventa $\ket{00}$. La successiva misura identifica con certezza questo ingresso, purché si sappia che appartiene alla base di Bell.''',
bell('inverse'),
'L’identificazione certa presuppone che l’ingresso sia uno dei quattro stati ortogonali della base.')
s('Il circuito inverso su Ψ+',
r'''La CNOT lascia 01 invariato e trasforma 10 in 11:
\[\ket{\Psi^+}\longmapsto\frac{\ket{01}+\ket{11}}{\sqrt2}
=\ket+\ket1.\]
H sul primo fattore dà
\[\frac12\binom{1+1}{1-1}\otimes\ket1=\ket0\ket1.\]
La lettura finale è quindi 01 con certezza.''',
bell('inverse'),
r'''La seconda uscita distingue Ψ+ da Φ+.''')
s('Il circuito inverso su Φ−',
r'''La CNOT porta 11 in 10, conservando il segno:
\[\ket{\Phi^-}\longmapsto\frac{\ket{00}-\ket{10}}{\sqrt2}
=\ket-\ket0.\]
H sul primo fattore dà
\[\frac12\binom{1-1}{1+1}\otimes\ket0=\ket1\ket0.\]
La lettura finale è 10. Il segno relativo si è trasformato nel valore del primo bit.''',
bell('inverse'),
r'''Il primo bit finale distingue i segni + e − della base di Bell.''')
s('Il circuito inverso su Ψ−',
r'''La CNOT lascia 01 invariato e porta 10 in 11:
\[\ket{\Psi^-}\longmapsto\frac{\ket{01}-\ket{11}}{\sqrt2}
=\ket-\ket1.\]
H sul primo fattore dà
\[\frac12\binom{1-1}{1+1}\otimes\ket1=\ket1\ket1.\]
La lettura finale è 11. Sono così verificati entrambi i passaggi per tutti e quattro gli ingressi.''',
bell('inverse'),
r'''Il circuito unitario converte la base di Bell nella base computazionale.''')

s('Le quattro uscite del circuito inverso',r'''Le corrispondenze sono
\[\Phi^+\mapsto00,\qquad\Psi^+\mapsto01,\]
\[\Phi^-\mapsto10,\qquad\Psi^-\mapsto11.\]
Seguono invertendo le quattro preparazioni già calcolate.

I due bit finali distinguono tutti i casi, conservando l'informazione sui segni relativi.''',mapping((0,1,2,3),labels=(r'\Phi^+',r'\Psi^+',r'\Phi^-',r'\Psi^-'),title='Quattro ingressi ortogonali',outlabels=('00','01','10','11')),'La misura congiunta richiede il circuito di trasformazione della base di Bell.')
s('Una misura locale lungo una direzione qualsiasi',
r'''Scegliamo un esito locale $\ket u=a\ket0+b\ket1$, con $|a|^2+|b|^2=1$. Per $\Phi^+$ e $\Phi^-$ la proiezione sul primo qubit dà
\[(\bra u\otimes\I)\ket{\Phi^\pm}
=\frac{a^*\ket0\pm b^*\ket1}{\sqrt2}.\]
La probabilità è la norma quadra:
\[p(u)=\frac{|a^*|^2+|\pm b^*|^2}{2}=\frac12.\]
L'esito ortogonale ha probabilità $1-p(u)=1/2$. La conclusione vale per ogni direzione scelta.''',
ampgrid((r'1/\sqrt2','0','0',r'\pm1/\sqrt2')),
r'''Scambiando i fattori, la stessa verifica vale per il secondo qubit e per entrambi i segni della coppia.''')

s('Due sfere non descrivono l’intero registro',
r'''Gli stati $\Phi^+$ e $\Phi^-$ hanno le stesse statistiche locali: ogni qubit, misurato lungo un qualunque asse, dà esiti equiprobabili.

Le loro correlazioni nella base di X sono invece diverse. Una descrizione che conservi soltanto dati locali perde quindi una parte dell'informazione del registro.''',
ampgrid((r'1/\sqrt2','0','0',r'-1/\sqrt2')),
'Per questo le figure del registro mostrano ampiezze e probabilità congiunte, oltre alle eventuali rappresentazioni locali.')

s('Un’estensione a tre qubit',r'''Una H e due CNOT producono
\[\ket{000}\mapsto\frac{\ket{000}+\ket{100}}{\sqrt2}\]
\[\mapsto\frac{\ket{000}+\ket{110}}{\sqrt2}\mapsto\frac{\ket{000}+\ket{111}}{\sqrt2}.\]
È lo stato GHZ. Nella base computazionale compaiono soltanto 000 e 111, ciascuno con probabilità 1/2.''',circ([[r'\lstick{$\ket0$}',r'\gate{H}',r'\ctrl{1}',r'\qw',r'\qw'],[r'\lstick{$\ket0$}',r'\qw',r'\targ{}',r'\ctrl{1}',r'\qw'],[r'\lstick{$\ket0$}',r'\qw',r'\qw',r'\targ{}',r'\qw']],'Preparazione dello stato GHZ'),'Il numero delle ampiezze cresce, mentre la descrizione mediante poche porte può rimanere breve.')
