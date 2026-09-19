section('Utilizzare i qubit ausiliari','Un registro aggiuntivo può conservare informazioni sul calcolo. Il suo ripristino permette di ricombinare contributi che altrimenti rimarrebbero distinguibili.',auxiliary(True))

s('Il confronto fra tre circuiti',
r'''Riprendiamo $H,P(\varphi),H$ e inseriamo un ausiliario inizialmente in $\ket0$.

Confronteremo il circuito originale, quello che registra il valore del primo qubit e quello che rimuove coerentemente tale registrazione prima della ricombinazione.''',
auxiliary(),
r'''Le figure dei passaggi seguenti mostrano separatamente la registrazione e la sua rimozione. In entrambi i casi l’ausiliario resta non misurato.''')

s('La registrazione dopo la prima H',r'''Dopo la preparazione:
\[\ket{00}\xrightarrow{H\otimes\I}\frac{\ket{00}+\ket{10}}{\sqrt2}.\]
La CNOT produce
\[\frac{\ket{00}+\ket{11}}{\sqrt2}.\]
I due valori del primo qubit sono ora associati a stati ortogonali dell'ausiliario.''',ampgrid((r'1/\sqrt2','0','0',r'1/\sqrt2')),'La registrazione crea una correlazione fra i fattori; non duplica uno stato puro arbitrario.')
s('La fase sul registro congiunto',r'''Applicando $P(\varphi)$ al primo qubit:
\[\ket\Psi=\frac{\ket{00}+e^{i\varphi}\ket{11}}{\sqrt2}.\]
Lo stato complessivo rimane puro. La fase è presente nella relazione fra le due ampiezze congiunte.''',ampgrid((r'1/\sqrt2','0','0',r'e^{i\varphi}/\sqrt2')),'La perdita di interferenza locale non significa che il circuito unitario abbia cancellato la fase dallo stato complessivo.')
s('La Hadamard conclusiva',r'''Trasformiamo soltanto il primo fattore:
\[\ket{00}\mapsto\frac{\ket{00}+\ket{10}}{\sqrt2},\]
\[\ket{11}\mapsto\frac{\ket{01}-\ket{11}}{\sqrt2}.\]
Quindi
\[\ket{\Psi_f}=\tfrac12(\ket{00}+e^{i\varphi}\ket{01}+\ket{10}-e^{i\varphi}\ket{11}).\]''',ampgrid(('1/2',r'e^{i\varphi}/2','1/2',r'-e^{i\varphi}/2')),'I contributi all’esito 0 del primo qubit terminano su due stati diversi dell’ausiliario.')

s('La probabilità locale dopo la registrazione',
r'''Per l'esito 0 del primo qubit sommiamo le probabilità di 00 e 01:
\[p_A(0)=\left|\frac12\right|^2+\left|\frac{e^{i\varphi}}2\right|^2
=\frac14+\frac14=\frac12.\]
Per l'esito 1 sommiamo quelle di 10 e 11:
\[p_A(1)=\left|\frac12\right|^2+\left|\frac{-e^{i\varphi}}2\right|^2
=\frac14+\frac14=\frac12.\]
Entrambe sono indipendenti dalla fase.''',
phaseplot(120,0),
'I due contributi non appartengono allo stesso stato finale congiunto, quindi qui non si sommano come ampiezze.',key='probabilita-con-registrazione')

s('Un confronto numerico',r'''Per $\varphi=2\pi/3$, senza registrazione avevamo
\[p_0=\frac14,\qquad p_1=\frac34.\]
Con l'ausiliario che conserva il ramo:
\[p_0=p_1=\frac12.\]
La differenza compare pur senza misurare l'ausiliario.''',bars(['$0$','$1$'],[.5,.5],title='Con informazione del ramo'),r'Calcoli già svolti: \hyperlink{interferenza-numerica}{senza registrazione} e \hyperlink{probabilita-con-registrazione}{con registrazione nell’ausiliario}. La differenza dipende dall’accoppiamento.')
s('Rimuovere la registrazione',r'''Inseriamo una seconda CNOT prima dell'ultima H:
\[\frac{\ket{00}+e^{i\varphi}\ket{11}}{\sqrt2}\longmapsto\frac{\ket{00}+e^{i\varphi}\ket{10}}{\sqrt2}.\]
Raccogliendo il secondo fattore:
\[\frac{\ket0+e^{i\varphi}\ket1}{\sqrt2}\otimes\ket0.\]''',auxiliary(True),'L’ausiliario torna allo stesso stato in entrambi i termini, mentre la fase relativa del primo qubit resta disponibile.')
s('La ricombinazione recuperata',r'''Ora l'ultima H produce
\[\frac{(1+e^{i\varphi})\ket0+(1-e^{i\varphi})\ket1}{2}\otimes\ket0.\]
Le probabilità del primo qubit tornano
\[p_0=\cos^2(\varphi/2),\qquad p_1=\sin^2(\varphi/2).\]''',phaseplot(120),'Il circuito ha ripristinato la possibilità di sommare i contributi allo stesso stato finale dell’ausiliario.')

s('Che cosa significa ripristinare un ausiliario',
r'''Supponiamo che un circuito W calcoli un bit $g(x)$:
\[W\ket x\ket0=\ket x\ket{g(x)}.\]
Usiamo il risultato applicando $P(\varphi)$ all'ausiliario. Per $g(x)=0$ il fattore è 1; per $g(x)=1$ è $e^{i\varphi}$. In una sola formula:
\[\ket x\ket{g(x)}\longmapsto e^{i\varphi g(x)}\ket x\ket{g(x)}.\]
L'informazione calcolata ha così determinato una fase.''',
circ([[r'\lstick{$x$}',r'\gate[2]{W}',r'\qw',r'\gate[2]{W^\dagger}',r'\qw'],[r'\lstick{$0$}',r'\qw',r'\gate{P(\varphi)}',r'\qw',r'\qw']],'Calcolare, usare, ripristinare'),
r'''La porta di fase agisce sul valore calcolato nell’ausiliario.''')
s('Ripristinare l’ausiliario conservando l’effetto',
r'''Poiché $W^\dagger W=\I$, l'ultima operazione dà
\[W^\dagger e^{i\varphi g(x)}\ket x\ket{g(x)}
=e^{i\varphi g(x)}\ket x\ket0.\]
Per linearità, l'intera sequenza trasforma
\[\sum_x a_x\ket x\ket0\longmapsto
\left(\sum_x a_x e^{i\varphi g(x)}\ket x\right)\ket0.\]
L'ausiliario è tornato allo stato iniziale; le fasi dipendenti da x sono rimaste sul registro principale. Questo ripristino mediante il circuito inverso è detto \emph{uncomputation}.''',
circ([[r'\lstick{$x$}',r'\gate[2]{W}',r'\qw',r'\gate[2]{W^\dagger}',r'\qw'],[r'\lstick{$0$}',r'\qw',r'\gate{P(\varphi)}',r'\qw',r'\qw']],'La fase sopravvive al ripristino'),
r'''La sequenza richiede accesso coerente all’ausiliario e la disponibilità di W inversa.''')


s('Una registrazione solo parziale',
r'''Consideriamo due stati normalizzati dell'ausiliario:
\[\ket\Psi=\frac{\ket0\ket{e_0}+e^{i\varphi}\ket1\ket{e_1}}{\sqrt2}.\]
Applicando H al primo qubit e raccogliendo i due esiti:
\[\ket{\Psi_f}=\ket0\frac{\ket{e_0}+e^{i\varphi}\ket{e_1}}2
+\ket1\frac{\ket{e_0}-e^{i\varphi}\ket{e_1}}2.\]
La norma quadra di ciascun vettore dell'ausiliario fornisce la probabilità del corrispondente esito del primo qubit.''',
pair_states((0,0,1),(sqrt(3)/2,0,-.5),r'$e_0$',r'$e_1$','Due preparazioni dell’ausiliario'),
r'''La figura confronta i due stati usati nell’esempio numerico successivo.''')



s('Il prodotto interno controlla il contrasto',
r'''Espandiamo la norma del ramo 0:
\[p_0=\tfrac14\bigl(\braket{e_0}{e_0}
+e^{i\varphi}\braket{e_0}{e_1}\]
\[\hspace{12mm}+e^{-i\varphi}\braket{e_1}{e_0}
+\braket{e_1}{e_1}\bigr).\]
Le norme sono 1 e i termini misti sono coniugati. Pertanto
\[p_0=\tfrac12\left[1+\Re(e^{i\varphi}\braket{e_0}{e_1})\right].\]
Nel ramo 1 i due termini misti cambiano segno: $p_1=1-p_0$.''',
phaseplot(120,.5),
'Con prodotto interno reale pari a 1/2 si ottengono le curve intermedie mostrate in figura.')
s('Esempio: una registrazione parziale dell’ausiliario',
r'''Scegliamo $\ket{e_0}=\ket0$ e $\ket{e_1}=R_y(2\pi/3)\ket0$:
\[\ket{e_1}=\cos(\pi/3)\ket0+\sin(\pi/3)\ket1.\]
Le ampiezze sono $1/2$ e $\sqrt3/2$. Il prodotto interno con $\ket0$ è $(1,0)(1/2,\sqrt3/2)^T=1/2$, quindi
\[p_0=\frac12+\frac14\cos\varphi,\quad p_1=\frac12-\frac14\cos\varphi.\]
Per $\varphi=2\pi/3$, il coseno vale $-1/2$:
\[p_0=\frac12-\frac18=\frac38,\qquad p_1=\frac12+\frac18=\frac58.\]''',
phaseplot(120,.5),
r'''Il contrasto è intermedio fra il caso senza registrazione e quello con stati ortogonali dell’ausiliario.''')

s('La relazione con l’ambiente',r'''Un ambiente può conservare informazioni sul sistema in modo analogo all'ausiliario.

Se gli stati ambientali associati alle alternative diventano distinguibili, il contrasto dell'interferenza locale diminuisce. Il registro controllato dell'esempio permette di seguire questo meccanismo senza descrivere tutti i gradi di libertà di un ambiente reale.''',phaseplot(120,.3),'L’inversione mostrata richiede accesso coerente alle informazioni registrate. Per un ambiente incontrollato questa condizione generalmente manca.')
s('Perché CNOT non è una copiatrice universale',r'''Su un ingresso $\ket+\ket0$, CNOT produce
\[\frac{\ket{00}+\ket{11}}{\sqrt2}.\]
Due copie di $\ket+$ avrebbero invece stato
\[\ket+\ket+=\frac{\ket{00}+\ket{01}+\ket{10}+\ket{11}}2.\]
Sono vettori diversi, con distribuzioni congiunte diverse.''',ampgrid(('1/2','1/2','1/2','1/2')),'Il trasferimento reversibile dei valori della base non estende la copia a tutti gli stati sovrapposti.')

s('La ragione generale del divieto di copia',
r'''Supponiamo che la stessa unitaria U, con un ausiliario inizializzato sempre in $\ket0$, realizzi entrambe le copie:
\[U\ket a\ket0=\ket a\ket a,\qquad U\ket b\ket0=\ket b\ket b.\]
Il prodotto interno fra gli ingressi è
\[\braket a b\braket00=\braket a b.\]
Quello fra le uscite è invece $\braket a b\braket a b$. L'unitarietà deve conservare il prodotto interno.''',
pair_states((0,0,1),(1,0,0),r'$a=0$',r'$b=+$','Due possibili ingressi della copiatrice'),
r'''La stessa operazione deve funzionare sui due ingressi, con la medesima preparazione dell’ausiliario.''')
s('La condizione imposta dalla conservazione',
r'''Ponendo $q=|\braket a b|$, l'uguaglianza dei moduli impone
\[q=q^2,\qquad q(1-q)=0.\]
Le sole possibilità sono $q=0$, cioè stati ortogonali, e $q=1$, cioè lo stesso stato fisico.

Per stati distinti non ortogonali vale $0<q<1$, in contrasto con questa condizione. Prendere i moduli rende l'argomento valido anche ammettendo fasi globali nelle due uscite.''',
pair_states((0,0,1),(1,0,0),r'$\ket0$',r'$\ket+$','Prodotto interno non nullo'),
r'''Il risultato esclude una copiatrice unitaria universale di stati puri.''')
s('Esempio: tentare di copiare 0 e +',
r'''Per i due ingressi $\ket0$ e $\ket+$:
\[q=|\braket0+|=\left|\frac1{\sqrt2}(1,0)\binom11\right|=\frac1{\sqrt2}.\]
Le due copie richieste avrebbero prodotto interno di modulo
\[|\langle00|++\rangle|=|\braket0+|^2=\frac12.\]
Poiché $1/\sqrt2\ne1/2$, nessuna stessa unitaria con ausiliario fisso può realizzare entrambe le copie.''',
pair_states((0,0,1),(1,0,0),r'$\ket0$',r'$\ket+$','Un esempio concreto del vincolo'),
r'''La contraddizione nasce dalla conservazione del prodotto interno, senza ipotesi su come sia costruito il circuito.''')

