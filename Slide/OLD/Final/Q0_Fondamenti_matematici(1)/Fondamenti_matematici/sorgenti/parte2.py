part(2,'II · Probabilità e dati','I calcoli forniscono pesi e valori. Per confrontarli con un esperimento occorre descrivere distribuzioni, medie e fluttuazioni.',masses([-1,3],[.5,.5]))
section('Esiti ed eventi','Una distribuzione assegna un peso a ogni esito. Un evento raccoglie gli esiti che rispondono alla stessa domanda.',events(),'eventi')
slide('Dagli esiti agli eventi',r'''Per un esperimento finito indichiamo con $\Omega$ l'insieme degli esiti.

Un evento è un sottoinsieme $E\subseteq\Omega$.

Nel lancio di un dado:
\[\Omega=\{1,2,3,4,5,6\}.\]
L'evento ``esce un numero pari'' è
\[E=\{2,4,6\}.\]''',events(),r'Il singolo esito descrive ciò che accade; l’evento descrive la domanda che poniamo.')
slide('Assegnare probabilità coerenti',r'''Assegniamo a ogni esito un peso $p_k$ con
\[p_k\ge0,\qquad\sum_kp_k=1.\]
La probabilità di un evento è
\[P(E)=\sum_{\omega_k\in E}p_k.\]
Ne seguono $P(\Omega)=1$, $P(\varnothing)=0$ e l'additività sugli eventi disgiunti.

I pesi sono dati del modello; gli assiomi non ne determinano il valore.''',bars(['$1$','$2$','$3$','$4$'],[.3,.1,.4,.2]),r'Contare gli esiti è sufficiente soltanto quando sono equiprobabili.')
slide('Esempio: normalizzare quattro pesi',r'''Partiamo dai pesi $(3,1,4,2)$.
\[W=3+1+4+2=10.\]
Dividiamo ogni peso per $W$:
\[p=\left(\frac3{10},\frac1{10},\frac4{10},\frac2{10}\right).\]
Per $E=\{\omega_1,\omega_3\}$:
\[P(E)=\frac3{10}+\frac4{10}=\frac7{10}.\]
Il complementare pesa $(1+2)/10=3/10$.''',bars(['$\\omega_1$','$\\omega_2$','$\\omega_3$','$\\omega_4$'],[.3,.1,.4,.2],colors=[R,B,R,B]),r'La normalizzazione conserva i rapporti fra i pesi.')
slide('Unione, intersezione e complementare',r'''L'unione $E\cup F$ contiene gli esiti in almeno uno dei due eventi; l'intersezione $E\cap F$ quelli comuni.
\[P(E\cup F)=P(E)+P(F)-P(E\cap F).\]
L'intersezione va sottratta perché è stata contata due volte.
\[P(E^c)=1-P(E).\]
Se $E\subseteq F$, allora $P(E)\le P(F)$.''',events((2,4,5,6)),r'Unione e intersezione riguardano insiemi di esiti; non sono operazioni sulle ampiezze.')
slide('Esempio: due eventi nello stesso lancio',r'''Per un dado equilibrato poniamo
\[E=\{2,4,6\},\qquad F=\{4,5,6\}.\]
Si ha $E\cap F=\{4,6\}$ e $E\cup F=\{2,4,5,6\}$.
\[\begin{aligned}P(E\cup F)&=\frac36+\frac36-\frac26\\&=\frac46=\frac23.\end{aligned}\]
Controllo: l'unione contiene quattro esiti equiprobabili su sei.''',events((2,4,5,6)),r'La somma $P(E)+P(F)=1$ sarebbe errata perché conterebbe due volte 4 e 6.')
section('Variabili aleatorie discrete','Spesso registriamo un numero associato all’esito. Esiti distinti possono produrre lo stesso numero.',bars(['$0$','$1$','$2$'],[.25,.5,.25]),'variabili')
slide('Una funzione sugli esiti',r'''Una variabile aleatoria discreta è una funzione
\[X:\Omega\to\R.\]
La distribuzione di $X$ si ottiene raccogliendo gli esiti con lo stesso valore:
\[P(X=x)=\sum_{\omega:X(\omega)=x}P(\{\omega\}).\]
La distribuzione conserva le probabilità dei valori di interesse.''',tree(['$T$','$C$','$TT$','$TC$','$CT$','$CC$']),r'Nel conteggio delle teste, i due esiti $TC$ e $CT$ contribuiscono entrambi al valore $X=1$.')
slide('Esempio: due lanci, tre valori',r'''Lanciamo due volte una moneta equilibrata, con lanci indipendenti.
\[P(TT)=P(TC)=P(CT)=P(CC)=\frac14.\]
Per il numero di teste $X$:
\[X(TT)=2,\ X(TC)=X(CT)=1,\ X(CC)=0.\]
Quindi
\[P(X=0)=\frac14,\qquad P(X=2)=\frac14,\]
\[P(X=1)=P(TC)+P(CT)=\frac14+\frac14=\frac12.\]''',bars(['$0$','$1$','$2$'],[.25,.5,.25]),r'Quattro esiti elementari danno tre valori numerici distinti.')
slide('Esempio: raggruppare sei esiti non equiprobabili',r'''Le probabilità dei sei esiti sono
\[\frac1{12}(1,2,3,1,4,1),\]
mentre i valori di $X$ sono $(0,2,0,5,2,5)$.
\[P(X=0)=\frac1{12}+\frac3{12}=\frac4{12},\]
\[P(X=2)=\frac2{12}+\frac4{12}=\frac6{12},\]
\[P(X=5)=\frac1{12}+\frac1{12}=\frac2{12}.\]''',bars(['$0$','$2$','$5$'],[1/3,.5,1/6]),r'La somma dei pesi raggruppati resta $(4+6+2)/12=1$.')
slide('Cambiare la variabile, conservare i pesi',r'''Se $Y=g(X)$, ogni valore $x$ produce $g(x)$.

Per $Y=X^2$ nell'esempio precedente:
\[0\mapsto0,\qquad2\mapsto4,\qquad5\mapsto25.\]
Le probabilità sono ancora $4/12,6/12,2/12$.

Se due valori distinti hanno la stessa immagine, i loro pesi si sommano: per $X=\pm1$, entrambe le immagini valgono $X^2=1$.''',bars(['$0$','$4$','$25$'],[1/3,.5,1/6],'Distribuzione di $X^2$'),r'Prima di disegnare una distribuzione trasformata bisogna raggruppare le immagini coincidenti.')
section('Valore atteso','La media è il punto di equilibrio dei valori possibili, ciascuno pesato dalla propria probabilità.',masses([0,2,5],[1/3,.5,1/6]),'media')
slide('Una media pesata',r'''Per una variabile discreta:
\[\mu=\mathbb E[X]=\sum_x xP(X=x).\]
I valori sono posizioni su un asse; le probabilità sono pesi.

La media appartiene all'intervallo fra valore minimo e massimo, ma può non essere un valore possibile dell'esperimento.''',masses([0,2,5],[1/3,.5,1/6]),r'La media descrive il centro della distribuzione, non il risultato di una singola prova.')
slide('Esempio: calcolare il baricentro',r'''Per $X=0,2,5$ con pesi $4/12,6/12,2/12$:
\[\begin{aligned}\mu&=0\cdot\frac4{12}+2\cdot\frac6{12}+5\cdot\frac2{12}\\&=\frac{0+12+10}{12}\\&=\frac{22}{12}=\frac{11}{6}.\end{aligned}\]
Il valore $11/6\simeq1{,}83$ non è fra $0,2,5$, ma è compreso fra $0$ e $5$.''',masses([0,2,5],[1/3,.5,1/6]),r'Il peso maggiore vicino a 2 colloca il baricentro poco sotto quel valore.')
slide('Linearità del valore atteso',r'''Per costanti $a,b$,
\[\begin{aligned}\mathbb E[aX+b]&=\sum_x(ax+b)p_x\\&=a\sum_xxp_x+b\sum_xp_x\\&=a\mathbb E[X]+b.\end{aligned}\]
Anche $\mathbb E[X+Y]=\mathbb E[X]+\mathbb E[Y]$: questa identità non richiede indipendenza.''',masses([1,5,11],[1/3,.5,1/6]),r'Nel disegno $Y=2X+1$: il baricentro passa da $11/6$ a $2(11/6)+1=14/3$.')
slide('Momento secondo: media dei quadrati',r'''Il momento secondo è
\[\mathbb E[X^2]=\sum_xx^2p_x.\]
Per l'esempio $0,2,5$:
\[\begin{aligned}\mathbb E[X^2]&=0^2\frac4{12}+2^2\frac6{12}+5^2\frac2{12}\\&=\frac{0+24+50}{12}\\&=\frac{74}{12}=\frac{37}{6}.\end{aligned}\]
Invece $\mathbb E[X]^2=(11/6)^2=121/36$.''',masses([0,4,25],[1/3,.5,1/6]),r'La media dei quadrati e il quadrato della media descrivono quantità diverse.')
section('Varianza e dispersione','Due distribuzioni possono avere lo stesso centro e ampiezze molto diverse. Gli scarti dal centro distinguono i due casi.',masses([-2,0,2,4],[1/8,3/8,3/8,1/8],True),'varianza')
slide('Misurare gli scarti dalla media',r'''La varianza è la media degli scarti quadratici:
\[\Var(X)=\sum_xp_x(x-\mu)^2.\]
Ogni contributo è non negativo, quindi $\Var(X)\ge0$.

Lo scarto quadratico medio
\[\sigma_X=\sqrt{\Var(X)}\]
ha le stesse unità di misura di $X$.''',masses([-2,0,2,4],[1/8,3/8,3/8,1/8],True),r'Gli scarti si elevano al quadrato per evitare che quelli positivi e negativi si cancellino.')
slide('Derivare la formula di calcolo',r'''Sviluppiamo ogni quadrato:
\[\begin{aligned}\Var(X)&=\sum_xp_x(x^2-2\mu x+\mu^2)\\&=\sum_xp_xx^2-2\mu\sum_xp_xx\\&\quad+\mu^2\sum_xp_x\\&=\mathbb E[X^2]-2\mu^2+\mu^2\\&=\mathbb E[X^2]-\mu^2.\end{aligned}\]
Abbiamo usato $\sum p_x=1$ e $\sum p_xx=\mu$.''',masses([-2,0,2,4],[1/8,3/8,3/8,1/8],True),r'La formula deriva dalla definizione: non è una nuova ipotesi sulla distribuzione.')
slide('Esempio: media e momento secondo',r'''Per valori $(-2,0,2,4)$ e pesi $(1,3,3,1)/8$:
\[\begin{aligned}\mu&=\frac{-2+0+6+4}{8}=1,\\\mathbb E[X^2]&=\frac{4+0+12+16}{8}=4.\end{aligned}\]
Quindi
\[\Var(X)=4-1^2=3,\qquad\sigma_X=\sqrt3.\]''',masses([-2,0,2,4],[1/8,3/8,3/8,1/8],True),r'Il baricentro si trova in 1; i valori sono disposti simmetricamente attorno a esso.')
slide('Esempio: controllare con gli scarti',r'''La media è $1$. Gli scarti sono
\[(-2-1,0-1,2-1,4-1)=(-3,-1,1,3).\]
I quadrati sono $(9,1,1,9)$.
\[\begin{aligned}\Var(X)&=\frac{9\cdot1+1\cdot3+1\cdot3+9\cdot1}{8}\\&=\frac{24}{8}=3.\end{aligned}\]
Si ritrova il risultato ottenuto dal momento secondo.''',masses([-2,0,2,4],[1/8,3/8,3/8,1/8],True),r'La verifica usa la definizione originaria e controlla anche il corretto valore della media.')
slide('Esempio: stessa media, dispersioni diverse',r'''La prima distribuzione assegna probabilità $1/2$ a $-1$ e $+1$:
\[\mu_1=0,\qquad\Var(X_1)=\frac{1+1}{2}=1.\]
La seconda assegna probabilità $1/2$ a $-3$ e $+3$:
\[\mu_2=0,\qquad\Var(X_2)=\frac{9+9}{2}=9.\]
Le medie coincidono; gli scarti quadratici medi sono $1$ e $3$.''',masses([-3,3],[.5,.5],True),r'Allontanare i valori dal baricentro aumenta la dispersione anche quando la media resta ferma.')
slide('Quando la varianza è nulla',r'''Nella somma
\[\Var(X)=\sum_xp_x(x-\mu)^2\]
ogni termine è non negativo.

La somma è zero se tutta la probabilità è concentrata su un solo valore, che coincide con $\mu$.

Possono esistere più esiti elementari con quel medesimo valore: ciò che conta è il valore della variabile.''',bars(['$0$','$1$','$2$'],[0,1,0]),r'Questa distinzione servirà quando un autovalore corrisponde a un autospazio di dimensione maggiore di uno.')
section('Prove ripetute e binomiale','Ripetere una preparazione produce una sequenza. Contare i successi significa raggruppare sequenze diverse.',tree(),'binomiale')
slide('Lo schema di Bernoulli',r'''Ogni prova ha due esiti: successo con probabilità $p$, insuccesso con probabilità $1-p$.

Ripetiamo $n$ prove indipendenti con lo stesso $p$. La variabile $K$ conta i successi.

Una specifica sequenza con $k$ successi e $n-k$ insuccessi ha probabilità
\[p^k(1-p)^{n-k}.\]''',tree(['$S$','$I$','$SS$','$SI$','$IS$','$II$']),r'L’indipendenza permette di moltiplicare le probabilità lungo i rami.')
slide('Da una sequenza al conteggio',r'''Le posizioni dei $k$ successi si possono scegliere in
\[\binom nk=\frac{n!}{k!(n-k)!}\]
modi. Sommando le probabilità delle sequenze:
\[P(K=k)=\binom nkp^k(1-p)^{n-k}.\]
Per $n=3$, $k=2$, le sequenze sono $SSI,SIS,ISS$:
\[\binom32=\frac{3\cdot2\cdot1}{2\cdot1\cdot1}=3.\]''',bars(['$0$','$1$','$2$','$3$'],[1/8,3/8,3/8,1/8],'Tre prove, $p=1/2$'),r'Il coefficiente binomiale conta sequenze distinte con lo stesso numero di successi.')
slide('Esempio: quattro prove con $p=1/3$',r'''Per $n=4$:
\[P(K=0)=1\cdot1\cdot\left(\frac23\right)^4=\frac{16}{81},\]
\[P(K=1)=4\cdot\frac13\cdot\left(\frac23\right)^3=\frac{32}{81},\]
\[P(K=2)=6\cdot\frac19\cdot\frac49=\frac{24}{81}.\]
Abbiamo usato $\binom40=1$, $\binom41=4$, $\binom42=6$.''',bars(['$0$','$1$','$2$','$3$','$4$'],[16/81,32/81,24/81,8/81,1/81]),r'La distribuzione può essere asimmetrica quando successo e insuccesso hanno probabilità diverse.')
slide('Esempio: completare e controllare la distribuzione',r'''Gli ultimi due valori sono
\[P(K=3)=4\cdot\frac1{27}\cdot\frac23=\frac8{81},\]
\[P(K=4)=1\cdot\frac1{81}\cdot1=\frac1{81}.\]
La somma è
\[\frac{16+32+24+8+1}{81}=1.\]
Per almeno un successo:
\[P(K\ge1)=1-P(K=0)=\frac{65}{81}.\]''',bars(['$0$','$1$','$2$','$3$','$4$'],[16/81,32/81,24/81,8/81,1/81]),r'Usare il complementare evita quattro somme quando interessa soltanto la presenza di almeno un successo.')
slide('Media e varianza del numero di successi',r'''Scriviamo $K=I_1+\cdots+I_n$, dove $I_j$ vale 1 per un successo e 0 altrimenti.
\[\mathbb E[I_j]=p,\quad\mathbb E[I_j^2]=p,\quad\Var(I_j)=p-p^2.\]
Per linearità e indipendenza:
\[\mathbb E[K]=np,\qquad\Var(K)=np(1-p).\]
Nell'esempio: $\mathbb E[K]=4/3$, $\Var(K)=8/9$.''',masses([0,1,2,3,4],[16/81,32/81,24/81,8/81,1/81]),r'La linearità della media non richiede indipendenza; la somma delle varianze qui la utilizza.')
slide('Derivare la varianza della binomiale',r"""Con $K=\sum_j I_j$, sviluppiamo il quadrato:
\[K^2=\sum_j I_j^2+2\sum_{j<k}I_jI_k.\]
Per indipendenza, $\mathbb E[I_jI_k]=p^2$ se $j\ne k$. Le coppie sono $n(n-1)/2$:
\[\mathbb E[K^2]=np+n(n-1)p^2.\]
Sottraendo la media al quadrato:
\[\begin{aligned}\Var(K)&=np+n(n-1)p^2-n^2p^2\\&=np-np^2=np(1-p).\end{aligned}\]""",bars(['$0$','$1$','$2$','$3$','$4$'],[16/81,32/81,24/81,8/81,1/81]),r'La figura riprende $n=4$, $p=1/3$: la varianza del conteggio è $8/9$.')
section('Frequenze e precisione','Una probabilità è una previsione. Una frequenza è un dato che fluttua da una serie di prove all’altra.',frequencycurve(),'frequenze')
slide('Dai conteggi alle frequenze',r'''La frequenza relativa dei successi è
\[\widehat p=\frac Kn.\]
Dalle proprietà della binomiale:
\[\mathbb E[\widehat p]=\frac1n\mathbb E[K]=p,\]
\[\Var(\widehat p)=\frac1{n^2}\Var(K)=\frac{p(1-p)}n.\]
Quindi $\sigma_{\widehat p}=\sqrt{p(1-p)/n}$.''',frequencycurve(),r'Queste formule assumono prove indipendenti con probabilità costante.')
slide('Esempio: 216 successi su 400 prove',r'''Il modello prevede $p=1/2$. Si osserva $K=216$ su $n=400$.
\[\widehat p=\frac{216}{400}=0{,}54.\]
\[\sigma_{\widehat p}=\sqrt{\frac{(1/2)(1/2)}{400}}=\sqrt{\frac1{1600}}=0{,}025.\]
Lo scarto, in unità della dispersione prevista, è
\[\frac{0{,}54-0{,}50}{0{,}025}=1{,}6.\]''',bars(['Modello','Frequenza'],[.5,.54],'Probabilità e dato osservato'),r'Il numero 1,6 misura lo scarto in unità tipiche; da solo non costituisce una regola universale di accettazione del modello.')
slide('Esempio: quante prove per dimezzare l’incertezza?',r'''La dipendenza è $\sigma_{\widehat p}\propto1/\sqrt n$.

Per ottenere metà della dispersione:
\[\frac1{\sqrt{n'}}=\frac1{2\sqrt n}\quad\Rightarrow\quad n'=4n.\]
Con $p=1/2$:
\[\begin{array}{c|ccc}n&100&400&1600\\\hline\sigma_{\widehat p}&0{,}05&0{,}025&0{,}0125\end{array}\]
La precisione migliora lentamente con il numero di prove.''',frequencycurve(),r'La riduzione riguarda le fluttuazioni statistiche; un errore sistematico non scompare aumentando le ripetizioni.')
slide('Media e varianza dei dati osservati',r'''Per dati $x_1,\ldots,x_n$ definiamo
\[\overline x=\frac1n\sum_jx_j,\qquad v_n=\frac1n\sum_j(x_j-\overline x)^2.\]
$v_n$ è la varianza empirica dei dati.

Per stimare senza distorsione la varianza di una distribuzione da campioni indipendenti identicamente distribuiti, si usa invece
\[s^2=\frac1{n-1}\sum_j(x_j-\overline x)^2.\]''',masses([1,2,3],[1/3,1/3,1/3],True),r'Il denominatore $n$ descrive la dispersione dei dati presenti; il denominatore $n-1$ corregge la stima della varianza della popolazione.')
slide('Esempio: distinguere le due varianze',r'''Per i dati $(1,2,3)$:
\[\overline x=\frac{1+2+3}{3}=2.\]
Gli scarti sono $(-1,0,1)$; i loro quadrati sommano a $2$.
\[v_3=\frac23,\qquad s^2=\frac2{3-1}=1.\]
I dati e il loro centro sono gli stessi: cambia la quantità che vogliamo stimare.''',masses([1,2,3],[1/3,1/3,1/3],True),r'La distinzione evita di assegnare lo stesso nome a due calcoli con finalità diverse.')
section('Condizionamento e Bayes','Un’informazione seleziona una parte degli esiti. Le probabilità rimaste devono essere riportate a somma uno.',bayes(),'bayes')
slide('Restrizione e rinormalizzazione',r'''Se sappiamo che si è verificato $F$, con $P(F)>0$, definiamo
\[P(E\mid F)=\frac{P(E\cap F)}{P(F)}.\]
Il numeratore conserva la parte compatibile con $F$; il denominatore rinormalizza.

Due eventi sono indipendenti quando
\[P(E\cap F)=P(E)P(F).\]
Se $P(F)>0$, ciò equivale a $P(E\mid F)=P(E)$.''',events((4,5,6)),r'Condizionare cambia la distribuzione usata per rispondere alle domande successive.')
slide('Esempio: un dado dopo un’informazione',r'''Siano $E=\{2,4,6\}$ e $F=\{4,5,6\}$.

Per un dado equilibrato:
\[P(E\cap F)=\frac26,\qquad P(F)=\frac36.\]
\[P(E\mid F)=\frac{2/6}{3/6}=\frac23.\]
Prima dell'informazione $P(E)=1/2$; dopo, due dei tre esiti ammessi sono pari.''',events((4,6)),r'La normalizzazione assegna peso $1/3$ a ciascuno dei tre esiti rimasti.')
slide('Ricavare la formula di Bayes',r'''Lo stesso evento congiunto può essere scritto in due modi:
\[P(E\cap F)=P(F\mid E)P(E),\]
\[P(E\cap F)=P(E\mid F)P(F).\]
Uguagliando e dividendo per $P(F)>0$:
\[P(E\mid F)=\frac{P(F\mid E)P(E)}{P(F)}.\]
Il denominatore si ricava dalla probabilità totale:
\[P(F)=P(F\mid E)P(E)+P(F\mid E^c)P(E^c).\]''',bayes(),r'Invertire il condizionamento richiede anche le probabilità iniziali delle ipotesi.')
slide('Esempio: un rivelatore e una condizione rara',r'''Supponiamo
\[P(D)=0{,}02,\qquad P(D^c)=0{,}98,\]
\[P(+\mid D)=0{,}9,\quad P(+\mid D^c)=0{,}05.\]
I due contributi al segnale positivo sono
\[P(+\cap D)=0{,}9\cdot0{,}02=0{,}018,\]
\[P(+\cap D^c)=0{,}05\cdot0{,}98=0{,}049.\]
Quindi $P(+)=0{,}018+0{,}049=0{,}067$.''',bayes(),r'Le aree sono in scala: la regione dell’ipotesi rara è molto stretta.')
slide('Esempio: interpretare il segnale positivo',r'''Dividiamo il contributo di $D$ per tutti i segnali positivi:
\[P(D\mid+)=\frac{0{,}018}{0{,}067}=\frac{18}{67}\simeq0{,}269.\]
Il complemento vale
\[P(D^c\mid+)=\frac{49}{67}\simeq0{,}731.\]
Controllo: $(18+49)/67=1$.

$P(D\mid+)$ è diverso da $P(+\mid D)=0{,}9$: le due domande hanno denominatori diversi.''',bars(['$D$','$D^c$'],[18/67,49/67],'Dopo il segnale positivo'),r'La frequenza iniziale della condizione è essenziale per interpretare il segnale.')
section('Distribuzioni congiunte','Le statistiche delle parti non specificano sempre come le parti sono collegate. Occorre una distribuzione sulle coppie.',joint(),'congiunte')
slide('Una tabella sulle coppie',r'''Per due variabili discrete:
\[p_{XY}(x,y)=P(X=x,Y=y).\]
Le distribuzioni marginali si ottengono sommando:
\[p_X(x)=\sum_y p_{XY}(x,y),\]
\[p_Y(y)=\sum_xp_{XY}(x,y).\]
La tabella somma a uno. Per indipendenza:  $p_{XY}(x,y)=p_X(x)p_Y(y)$ per ogni coppia.''',joint(),r'Una marginale conserva i dati di una variabile e somma su quelli dell’altra.')
slide('Esempio: somme per righe e colonne',r'''La tabella è $\bigl(\begin{smallmatrix}1/5&1/10\\3/10&2/5\end{smallmatrix}\bigr)$.

Per righe:
\[p_X(0)=\frac2{10}+\frac1{10}=\frac3{10},\]
\[p_X(1)=\frac3{10}+\frac4{10}=\frac7{10}.\]
Per colonne:
\[p_Y(0)=\frac2{10}+\frac3{10}=\frac12,\quad p_Y(1)=\frac1{10}+\frac4{10}=\frac12.\]''',joint(),r'Ciascuna marginale è normalizzata separatamente.')
slide('Esempio: verificare l’indipendenza',r'''Confrontiamo la cella $(0,0)$ con il prodotto delle marginali:
\[p_{XY}(0,0)=\frac15=0{,}2,\]
\[p_X(0)p_Y(0)=\frac3{10}\cdot\frac12=0{,}15.\]
I numeri differiscono, quindi le variabili non sono indipendenti.

La tabella indipendente avrebbe celle $0{,}15,0{,}15,0{,}35,0{,}35$.''',joint(('0{,}15','0{,}15','0{,}35','0{,}35')),r'La figura mostra la tabella indipendente costruita con le stesse marginali.')
slide('Covarianza: gli scarti variano insieme?',r'''Definiamo
\[\Cov(X,Y)=\mathbb E[(X-\mu_X)(Y-\mu_Y)].\]
Sviluppando il prodotto:
\[\begin{aligned}\Cov(X,Y)&=\mathbb E[XY]-\mu_X\mathbb E[Y]\\&\quad-\mu_Y\mathbb E[X]+\mu_X\mu_Y\\&=\mathbb E[XY]-\mu_X\mu_Y.\end{aligned}\]
Se le variabili sono indipendenti, $\mathbb E[XY]=\mathbb E[X]\mathbb E[Y]$ e la covarianza è nulla.''',joint(),r'La covarianza descrive una forma di dipendenza; il suo annullamento non garantisce indipendenza.')
slide('Esempio: calcolare la covarianza',r'''Per le variabili binarie della tabella, $XY$ vale 1 soltanto nella cella $(1,1)$:
\[\mathbb E[XY]=\frac25=0{,}4.\]
Le medie sono
\[\mathbb E[X]=0\cdot0{,}3+1\cdot0{,}7=0{,}7,\]
\[\mathbb E[Y]=0\cdot0{,}5+1\cdot0{,}5=0{,}5.\]
Quindi $\Cov(X,Y)=0{,}4-0{,}7\cdot0{,}5=0{,}05$.''',joint(),r'Il segno positivo indica un contributo congiunto dei valori alti superiore a quello del modello indipendente.')
slide('Esempio: stesse marginali, legami diversi',r'''Confrontiamo due tabelle:
\[P=\begin{pmatrix}1/2&0\\0&1/2\end{pmatrix},\qquad Q=\begin{pmatrix}1/4&1/4\\1/4&1/4\end{pmatrix}.\]
Le somme per riga e colonna sono $1/2$ in entrambe.

Per $P$, gli esiti sono sempre uguali: $P(X=Y)=1$.

Per $Q$, $P(X=Y)=1/4+1/4=1/2$.''',joint(('1/2','0','0','1/2')),r'Le marginali non distinguono queste distribuzioni; le misure sulle coppie sì.')
slide('Esempio: covarianza nulla ma dipendenza',r'''Sia $X=-1,0,1$ con probabilità $1/3$, e sia $Y=X^2$.
\[\mathbb E[X]=\frac{-1+0+1}{3}=0,\]
\[\mathbb E[XY]=\mathbb E[X^3]=\frac{-1+0+1}{3}=0.\]
Quindi $\Cov(X,Y)=0$.

Eppure $P(Y=0\mid X=0)=1$, mentre $P(Y=0)=1/3$: c'è dipendenza.''',correlationcurve(),r'La relazione è curva: una covarianza nulla può nascondere una dipendenza deterministica.')
slide('Le probabilità sono pronte: manca la regola fisica',r'''Abbiamo imparato a calcolare medie, dispersioni e frequenze a partire da una distribuzione assegnata.

L'algebra ci ha fornito operatori e componenti dei vettori.

Ora colleghiamo i due risultati: quale preparazione determina i pesi e quale operazione rappresenta la misura?''',steps(['Preparazione','Ampiezze nella base di misura','Probabilità degli esiti','Media e dispersione']),r'La notazione di Dirac renderà leggibile questo collegamento senza cambiare l’algebra già costruita.')
