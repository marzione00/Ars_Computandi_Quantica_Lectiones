"""Figure scientifiche: coordinate calcolate in Python, disegni vettoriali TikZ."""
from diagrammi_base import *
from math import acos

def proj(v):
    x,y,z=v
    # Vista ortografica scelta per non sovrapporre lo stato dell'esempio al centro.
    return (1.8*(sqrt(3)*x/2+y/2),1.8*(-x/4+sqrt(3)*y/4+sqrt(3)*z/2))

def rotate(v,axis,angle):
    norm=sqrt(sum(x*x for x in axis));a=[x/norm for x in axis];t=angle*pi/180
    cross=(a[1]*v[2]-a[2]*v[1],a[2]*v[0]-a[0]*v[2],a[0]*v[1]-a[1]*v[0])
    dot=sum(x*y for x,y in zip(a,v))
    return tuple(v[i]*cos(t)+cross[i]*sin(t)+a[i]*dot*(1-cos(t)) for i in range(3))

def bloch(v=(0,0,1),axis=None,angle=0,title='Stato del qubit',end_label='',initial=None):
    out=rf'\shade[inner color=white,outer color=corsoAzzurroChiaro!65] (0,0) circle (1.8);\draw[{B}!45] (0,0) circle (1.8);'
    out+=rf'\draw[{B}!30,dashed] (1.8,0) arc (0:180:1.8 and .9);\draw[{B}!50] (-1.8,0) arc (180:360:1.8 and .9);'
    for a,lab in [((1,0,0),'X'),((0,1,0),'Y'),((0,0,1),'Z')]:
        p=proj(a);out+=arrow(tuple(-.9*x for x in p),tuple(1.15*x for x in p),'corsoTesto!30')
        dx,dy=(-.30,.30) if lab=='Y' else (0,0)
        out+=node(p[0]*1.3+dx,p[1]*1.3+dy,'$'+lab+'$','corsoTesto!65')
    end=v
    if axis is not None:
        end=rotate(v,axis,angle);a=tuple(x/sqrt(sum(y*y for y in axis)) for x in axis);p=proj(a)
        out+=line(tuple(-1.1*x for x in p),tuple(1.1*x for x in p),O,'dashed,line width=.9pt')
        pts=[proj(rotate(v,axis,angle*i/60)) for i in range(61)]
        out+=rf'\draw[{G},line width=1.1pt,-{{Latex[length=2mm]}}] '+ '--'.join(f'({x:.4f},{y:.4f})' for x,y in pts)+';'
        out+=arrow((0,0),proj(v),'corsoTesto!45',True)
    elif initial is not None:out+=arrow((0,0),proj(initial),'corsoTesto!45',True)
    p=proj(end);out+=arrow((0,0),p,R)+rf'\fill[{R}] ({p[0]:.4f},{p[1]:.4f}) circle (2.6pt);'
    out+=node(0,2.42,title,B)+node(0,-2.3,end_label or ('Grigio: prima; rosso: dopo' if axis is not None or initial is not None else 'Coordinate dello stato, scala unitaria'),'corsoTesto!70')
    return tik(out)

def circ(rows,title='',footer='',width=5.7,inputs=None):
    # Inserisce un tratto di filo prima della prima operazione senza etichetta.
    if inputs is not None:rows=[[r'\lstick{$'+label+'$}']+row for label,row in zip(inputs,rows)]
    elif not any(r'\lstick' in row[0] for row in rows):rows=[[r'\qw']+row for row in rows]
    content=r'\begin{quantikz}[ampersand replacement=\&,column sep=.32cm,row sep=.48cm]'+ '\n'+r' \\ '.join(r' \& '.join(cell for cell in row) for row in rows)+ '\n'+r'\end{quantikz}'
    return (r'\begin{minipage}{'+str(width)+r'cm}')+r'\centering\fontsize{9}{11}\selectfont'+r'{\color{pianoFisico} '+title+'}'+r'\par\vspace{.55cm}\adjustbox{max width=\linewidth}{'+content+r'}\par\vspace{.5cm}{\color{corsoTesto!70}'+footer+r'}\end{minipage}'

def wire(gates,init=r'\psi',measure=False,title='Circuito a un qubit'):
    row=[r'\lstick{$\ket{'+init+'}$}']+[r'\gate{'+g+'}' for g in gates]
    row += [r'\meter{}'] if measure else [r'\qw']
    return circ([row],title,'Il tempo procede da sinistra a destra')

def bell(kind='prepare',phase=False):
    if kind=='inverse':rows=[[r'\lstick{$A$}',r'\ctrl{1}',r'\gate{H}',r'\meter{}'],[r'\lstick{$B$}',r'\targ{}',r'\qw',r'\meter{}']]
    else:rows=[[r'\lstick{$\ket0$}',r'\gate{H}',r'\ctrl{1}',r'\gate{Z}' if phase else r'\qw'],[r'\lstick{$\ket0$}',r'\qw',r'\targ{}',r'\qw']]
    return circ(rows,'Lettura nella base di Bell' if kind=='inverse' else 'Preparazione di una coppia')

def auxiliary(erase=False):
    rows=[[r'\lstick{$\ket0$}',r'\gate{H}',r'\ctrl{1}',r'\gate{P(\varphi)}',r'\ctrl{1}' if erase else r'\qw',r'\gate{H}',r'\meter{}'],[r'\lstick{$\ket0$}',r'\qw',r'\targ{}',r'\qw',r'\targ{}' if erase else r'\qw',r'\qw',r'\qw']]
    return circ(rows,'Ausiliario ripristinato' if erase else 'Informazione nell’ausiliario')

def deutsch():
    return circ([[r'\lstick{$\ket0$}',r'\gate{H}',r'\gate[2]{U_f}',r'\gate{H}',r'\meter{}'],[r'\lstick{$\ket1$}',r'\gate{H}',r'\qw',r'\qw',r'\qw']],'Il circuito di Deutsch','Una sola applicazione di $U_f$')

def mapping(dest=(0,1,3,2),labels=('00','01','10','11'),title='Permutazione delle componenti',outlabels=None):
    out=node(0,2.4,title,B)
    n=len(dest);ys=[1.55-i*3.1/(n-1) for i in range(n)]
    outlabels=outlabels or labels
    oy=[1.55-i*3.1/(len(outlabels)-1) for i in range(len(outlabels))]
    for i,y in enumerate(ys):
        out+=node(-2,y,'$'+labels[i]+'$',B)
        out+=arrow((-1.5,y),(1.5,oy[dest[i]]),R if dest[i]!=i else B+'!55')
    for y,label in zip(oy,outlabels):out+=node(2,y,'$'+label+'$',G)
    out+=node(-2,-2.18,'ingresso',B)+node(2,-2.18,'uscita',G)
    return tik(out)

def ampgrid(values=('a','b','c','d'),title='Ampiezze congiunte',probs=False):
    out=node(0,2.4,title,B)
    for i,(x,y) in enumerate([(-1.05,.85),(1.05,.85),(-1.05,-.85),(1.05,-.85)]):
        out+=rf'\draw[{B}!35,fill={B}!4] ({x-1:.3f},{y-.75:.3f}) rectangle ({x+1:.3f},{y+.75:.3f});'
        out+=node(x,y,'$'+values[i]+'$',R if '-' in values[i] else B)
        out+=node(x,y-.46,'$'+format(i,'02b')+'$','corsoTesto!60')
    out+=node(0,-2.25,'Probabilità della coppia' if probs else 'Una componente per ciascuno stato di base','corsoTesto!70')
    return tik(out)

def phaseplot(phi=90,visibility=1):
    out=node(0,2.4,'Probabilità dopo la ricombinazione',B)
    out+=arrow((-2.2,-1.5),(2.4,-1.5),'corsoTesto!50')+arrow((-2.2,-1.5),(-2.2,1.8),'corsoTesto!50')
    for sign,col in [(1,B),(-1,G)]:
        pts=[(-2.2+4.4*i/90,-1.5+3*(1+sign*visibility*cos(2*pi*i/90))/2) for i in range(91)]
        out+=rf'\draw[{col},line width=1.1pt] '+ '--'.join(f'({x:.4f},{y:.4f})' for x,y in pts)+';'
    x=-2.2+4.4*phi/360;out+=line((x,-1.5),(x,1.5),R,'dashed')
    for sign,col in [(1,B),(-1,G)]:
        y=-1.5+3*(1+sign*visibility*cos(phi*pi/180))/2;out+=rf'\fill[{col}] ({x:.4f},{y:.4f}) circle (2.4pt);'
    out+=node(-2.45,1.5,'$1$')+node(-2.45,0,'$1/2$')+node(-2.2,-1.8,'$0$')+node(0,-1.8,r'$\pi$')+node(2.2,-1.8,r'$2\pi$')
    out+=node(-.85,2.0,'$p_0$',B)+node(.85,2.0,'$p_1$',G)+node(0,-2.3,r'Fase relativa $\varphi$','corsoTesto!70')
    return tik(out)

def branch(p=.5,left='00',right='11',title='Misura del primo qubit'):
    out=node(0,2.4,title,B)+node(0,1.4,r'$\ket\Psi$',R)
    for x,prob,state,col in [(-1.35,p,left,B),(1.35,1-p,right,G)]:
        out+=arrow((0,1),(x,-.1),col)+node(x*.7,.6,f'${prob:.3g}$'.replace('.',','),col)
        out+=node(x,-.5,r'$\ket{'+state+'}$',col)
    out+=node(0,-1.5,'Stati normalizzati, condizionati all’esito','corsoTesto!70')
    return tik(out)

def vectorsum(phi=120,minus=False):
    a=(1,0);b=(cos(phi*pi/180),sin(phi*pi/180));b=tuple(-x for x in b) if minus else b
    end=(a[0]+b[0],b[1]);out=plane([(1,0,'$1$',B),(end[0],end[1],'$1'+('-' if minus else '+')+r'e^{i\varphi}$',R)],2.6,axes=(r'\Re',r'\Im'),title='Somma dei contributi complessi')
    scale=2/2.6;extra=arrow((scale,0),(end[0]*scale,end[1]*scale),G)
    return out.replace(r'\end{tikzpicture}',extra+r'\end{tikzpicture}')
