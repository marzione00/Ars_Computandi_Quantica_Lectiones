section('Un programma completo','Seguiamo lo stato ricorrente attraverso preparazione, ricombinazione, accoppiamento e due misure successive.',bell())
s('La sequenza da eseguire',r'''Da 00 prepariamo il primo qubit in $(2,i)^T/\sqrt5$. Applichiamo S e H, quindi una CNOT con controllo sul primo qubit.

Misuriamo il primo in Z e, successivamente, il secondo in X. Calcoleremo sia gli stati condizionati sia le probabilità delle quattro coppie di esiti.''',circ([[r'\lstick{$\ket0$}',r'\gate{R_y(\theta)}',r'\gate{S}',r'\gate{S}',r'\gate{H}',r'\ctrl{1}',r'\meter{}',r'\qw',r'\qw'],[r'\lstick{$\ket0$}',r'\qw',r'\qw',r'\qw',r'\qw',r'\targ{}',r'\qw',r'\gate{H}',r'\meter{}']],'Preparazione, trasformazione e lettura',width=13),'La prima S appartiene alla preparazione; la seconda è l’operazione che precede la ricombinazione.',wide=True)

s('Preparazione del primo qubit',
r'''Scegliamo $\theta=2\arctan(1/2)$, per cui
\[\cos(\theta/2)=2/\sqrt5,\qquad\sin(\theta/2)=1/\sqrt5.\]
Applicando $R_y(\theta)$ e poi S:
\[\ket0\mapsto\frac{2\ket0+\ket1}{\sqrt5}\mapsto\frac{2\ket0+i\ket1}{\sqrt5}.\]
Il secondo qubit rimane in 0.''',
bloch((0,.8,.6),title='Preparazione completata'),
r'''Il calcolo dell’angolo e dei due coefficienti è svolto in \hyperlink{angolo-ricorrente}{Verificare la preparazione dello stato ricorrente}. Il secondo fattore rimane in 0.''')


s('La seconda S e la ricombinazione',
r'''La S moltiplica per i la seconda ampiezza:
\[S\frac1{\sqrt5}\binom2i=\frac1{\sqrt5}\binom2{i^2}
=\frac1{\sqrt5}\binom2{-1}.\]
La H forma somma e differenza:
\[\frac1{\sqrt{10}}\binom{2+(-1)}{2-(-1)}
=\frac1{\sqrt{10}}\binom13.\]
Prima della CNOT il registro è $(\ket{00}+3\ket{10})/\sqrt{10}$.''',
bloch((-.8,0,.6),(1,0,1),180,'Lo stato prima dell’accoppiamento'),
'La fase modificata dalla seconda S determina il rapporto 1:3 fra le ampiezze dopo H.')

s('La trasformazione congiunta',r'''CNOT lascia 00 invariato e porta 10 in 11:
\[\ket\Psi=\frac{\ket{00}+3\ket{11}}{\sqrt{10}}.\]
Il determinante delle ampiezze è
\[\det C=\frac1{\sqrt{10}}\frac3{\sqrt{10}}-0=\frac3{10}.\]
Il registro è entangled.''',ampgrid((r'1/\sqrt{10}','0','0',r'3/\sqrt{10}')),'La norma rimane (1+9)/10 = 1, mentre la fattorizzabilità è cambiata.')
s('La prima misura: probabilità dei rami',r'''Il proiettore dell'esito 0 dà
\[(P_0\otimes\I)\ket\Psi=\frac{\ket{00}}{\sqrt{10}},\qquad p_A(0)=\frac1{10}.\]
Per l'esito 1:
\[(P_1\otimes\I)\ket\Psi=\frac{3\ket{11}}{\sqrt{10}},\qquad p_A(1)=\frac9{10}.\]''',branch(.1),'Le probabilità si ottengono dalla norma quadra di ciascun vettore proiettato.')
s('La prima misura: stati normalizzati',r'''Nel ramo 0 dividiamo per $\sqrt{1/10}$:
\[\frac{\ket{00}/\sqrt{10}}{1/\sqrt{10}}=\ket{00}.\]
Nel ramo 1 dividiamo per $\sqrt{9/10}$:
\[\frac{3\ket{11}/\sqrt{10}}{3/\sqrt{10}}=\ket{11}.\]
Il secondo qubit è quindi 0 oppure 1, condizionatamente all'esito del primo.''',branch(.1),'Gli stati normalizzati descrivono i singoli rami. I pesi 1/10 e 9/10 restano necessari per le previsioni complessive.')

s('La seconda misura nel ramo 0',
r'''Dopo il primo esito 0, il secondo qubit è in $\ket0$. La H dà
\[H\binom10=\frac1{\sqrt2}\binom{1\cdot1+1\cdot0}{1\cdot1-1\cdot0}
=\frac1{\sqrt2}\binom11.\]
Etichettiamo + la lettura 0 e − la lettura 1. Le probabilità condizionate sono
\[P(+\mid A=0)=|1/\sqrt2|^2=\frac12,\]
\[P(-\mid A=0)=|1/\sqrt2|^2=\frac12.\]''',
wire(['H'],init='0',measure=True),
r'''L’apparato H seguito dalla lettura di Z realizza le probabilità di X; dopo la lettura lascia il secondo qubit in 0 oppure 1.''')


s('La seconda misura nel ramo 1',
r'''Dopo il primo esito 1, il secondo qubit è in $\ket1$. La H dà
\[H\binom01=\frac1{\sqrt2}\binom{1\cdot0+1\cdot1}{1\cdot0-1\cdot1}
=\frac1{\sqrt2}\binom1{-1}.\]
I moduli quadri forniscono
\[P(+\mid A=1)=|1/\sqrt2|^2=\frac12,\]
\[P(-\mid A=1)=|-1/\sqrt2|^2=\frac12.\]
La differenza di segno non modifica queste probabilità.''',
wire(['H'],init='1',measure=True),
'L’uguaglianza delle probabilità riguarda la misura scelta e non identifica i due stati.')


s('La distribuzione delle coppie di esiti',
r'''Moltiplichiamo probabilità del primo ramo e probabilità condizionata:
\[P(0,+)=P(0,-)=\frac1{10}\frac12=\frac1{20},\]
\[P(1,+)=P(1,-)=\frac9{10}\frac12=\frac9{20}.\]
La somma è $(1+1+9+9)/20=1$.''',
probability_grid(('1/20','1/20','9/20','9/20'),title='Prima misura Z, seconda X'),
r'''Le righe indicano l’esito della prima misura, le colonne quello della seconda. Le etichette corrispondono direttamente alle coppie calcolate.''')

s('Il risultato che il simulatore deve riprodurre',r'''Su molte esecuzioni ci aspettiamo circa il 10\% di primi esiti 0 e il 90\% di primi esiti 1. In ciascun gruppo, la lettura X del secondo qubit si divide in parti uguali.

Il calcolo ha seguito ampiezze e fasi fino alla misura, quindi proiezioni e probabilità condizionate. Queste operazioni determinano la distribuzione da confrontare con i dati.''',bars(['$0+$','$0-$','$1+$','$1-$'],[.05,.05,.45,.45],title='Distribuzione finale'),'La simulazione del circuito collega il programma, la trasformazione dello stato e la statistica degli esiti.')

s('Riferimenti per il percorso',
r'''N. David Mermin, \emph{Quantum Computer Science: An Introduction}, Cambridge University Press, 2007.

Capitolo 1: operazioni reversibili, circuiti, misura e preparazione. Capitolo 2, §§2.2--2.3: Deutsch e qubit ausiliari. §2.6: costruzione della Toffoli.

Appendici B e C: trasformazioni a un qubit, rotazioni e rappresentazione degli stati.''',
wire(['U_1','U_2'],measure=True),
'Le convenzioni del corso sono dichiarate nel testo. Le figure e gli svolgimenti sono stati ricostruiti per questo percorso.',
key='riferimenti')
s('Riferimenti per i risultati generali',
r'''\href{https://arxiv.org/abs/quant-ph/9503016}{A. Barenco et al., \emph{Elementary gates for quantum computation} (1995).}
Decomposizioni delle operazioni controllate e universalità esatta.

\href{https://arxiv.org/abs/quant-ph/9906054}{P. O. Boykin et al., \emph{On Universal and Fault-Tolerant Quantum Computing} (1999).}
Universalità di un catalogo finito di porte.

\href{https://arxiv.org/abs/quant-ph/9807006}{D. Gottesman, \emph{The Heisenberg Representation of Quantum Computers} (1998).}
Simulazione classica della famiglia generata da H, S e CNOT.''',
wire(['H','S'],measure=True),
r'''Questi riferimenti riguardano i teoremi dichiarati come assunti nel percorso, distinti dalle costruzioni svolte in dettaglio.''')

s('Collegamenti ai moduli precedenti',r'''\href{../riferimenti/Modulo_01_Simulare_il_mondo.pdf}{\textcolor{corsoRosso}{Modulo 1 · Simulare il mondo}}

Preparazioni, interferenza, sfera di Bloch e ruolo dell'ambiente.

\href{../riferimenti/Modulo_02_Fondamenti_matematici.pdf}{\textcolor{corsoRosso}{Modulo 2 · Fondamenti matematici}}

Prodotti tensoriali, operatori, probabilità e regola di Born.

\hyperlink{indice}{\textcolor{corsoRosso}{Indice del modulo sui circuiti}}''',bloch((0,.8,.6),title='Lo stato che collega i moduli'),'Nel pacchetto completo i PDF precedenti sono nella cartella riferimenti. I rimandi locali richiedono di conservarne la struttura.')
