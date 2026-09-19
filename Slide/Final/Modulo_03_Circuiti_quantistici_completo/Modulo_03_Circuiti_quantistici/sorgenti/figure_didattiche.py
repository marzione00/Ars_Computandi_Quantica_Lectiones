"""Diagrammi TikZ per gli svolgimenti e le distinzioni operative."""
from figure_circuiti import *

def pair_states(a,b,la=r'$\ket a$',lb=r'$\ket b$',title='Due preparazioni'):
    pic=bloch(b,initial=a,title=title,end_label='Due stati possibili del medesimo qubit')
    pic=pic.replace('corsoTesto!45',B)
    extra=''
    for v,label,col,delta in [(a,la,B,(-.35,.18)),(b,lb,R,(.28,-.23))]:
        x,y=proj(v)
        extra+=node(x+delta[0],y+delta[1],label,col,'fill=white,inner sep=1pt')
    return pic.replace(r'\end{tikzpicture}',extra+r'\end{tikzpicture}')

def possibilities():
    c=node(0,2.3,'Funzioni compatibili con la lettura',B)
    c+=node(0,1.1,r'$f(0)=0$',R)
    for x,lab,sub,col in [(-1.45,r'$f(x)=0$','costante',B),(1.45,r'$f(x)=x$','bilanciata',G)]:
        c+=arrow((0,.7),(x,-.2),col)
        c+=node(x,-.65,lab,col)+node(x,-1.2,sub,col)
    c+=node(0,-2.15,'La stessa osservazione lascia due alternative','corsoTesto!70')
    return tik(c)

def ratio_triangle():
    a=(-1.8,-.8);b=(1.8,-.8);c=(1.8,1)
    out=line(a,b,B,'line width=1.2pt')+line(b,c,G,'line width=1.2pt')+line(a,c,R,'line width=1.2pt')
    out+=node(0,-1.1,'$2$',B)+node(2.05,.1,'$1$',G)+node(-.1,.55,r'$\sqrt5$',R)
    out+=r'\draw[pianoCodice] (-1.1,-.8) arc (0:26.565:.7);'
    out+=node(-.8,-.5,r'$\alpha$','pianoCodice')
    out+=r'\draw[corsoTesto!50] (1.55,-.8)--(1.55,-.55)--(1.8,-.55);'
    out+=node(0,2.3,r'$\tan\alpha=1/2$',B)
    out+=node(0,-2.1,r'$\cos\alpha=2/\sqrt5,\quad\sin\alpha=1/\sqrt5$',B)
    return tik(out)

def spectral_phases(t=40):
    radius=1.65;x=radius*cos(t*pi/180);y=radius*sin(t*pi/180)
    c=node(0,2.5,'Fasi dei due autospazi',B)
    c+=rf'\draw[{B}!30] (0,0) circle ({radius});'
    c+=arrow((-1.95,0),(2.08,0),'corsoTesto!45')+arrow((0,-1.95),(0,2.02),'corsoTesto!45')
    c+=node(2.2,.05,r'$\Re$')+node(.14,2.05,r'$\Im$')
    c+=arrow((0,0),(x,y),R)+arrow((0,0),(x,-y),G)
    c+=line((x,-y),(x,y),O,'dashed')
    c+=node(x+.37,y+.22,r'$e^{i\theta/2}$',R)+node(x+.4,-y-.22,r'$e^{-i\theta/2}$',G)
    c+=node(.66,-.32,r'$\cos(\theta/2)$',B,'fill=white,inner sep=1pt')
    c+=rf'\draw[{R}] (.58,0) arc (0:{t}:.58);'
    c+=node(.87,.31,r'$\theta/2$',R)
    c+=node(0,-2.45,'Stessa parte reale, parti immaginarie opposte','corsoTesto!70')
    return tik(c)

def error_slope():
    # Il tratto attorno a pi/2 mostra un'approssimazione locale.
    c=node(0,2.4,'Variazioni di fase e di probabilità',B)
    f=lambda t:(-2+4*t/pi,-1.5+3*(1+cos(t))/2)
    pts=[f(pi*i/80) for i in range(81)]
    c+=arrow((-2,-1.5),(2.3,-1.5),'corsoTesto!50')+arrow((-2,-1.5),(-2,1.8),'corsoTesto!50')
    c+=r'\draw[pianoFisico,line width=1.1pt] '+'--'.join(f'({x:.4f},{y:.4f})' for x,y in pts)+';'
    p=f(pi/2);q=(p[0]+4*.4/pi,p[1]-3*.4/2)
    c+=line((p[0]-.65,p[1]+.65*3*pi/8),(p[0]+.85,p[1]-.85*3*pi/8),O,'dashed,line width=.9pt')
    c+=line(p,(q[0],p[1]),R,'line width=1.2pt')+line((q[0],p[1]),q,G,'line width=1.2pt')
    c+=node(.35,.3,r'$\Delta\varphi$',R)+node(1.08,-.25,r'$\Delta p$',G)
    c+=node(0,-1.8,r'$\pi/2$')+node(2,-1.8,r'$\pi$')+node(-2.3,1.5,'$1$')
    c+=node(0,-2.3,r'Pendenza locale: $\Delta p/\Delta\varphi$','corsoTesto!70')
    return tik(c)

def depth_picture():
    c=node(0,2.4,'Quattro porte in tre livelli',B)
    for x,lab in [(-1.7,'1'),(0,'2'),(1.7,'3')]:
        c+=rf'\fill[corsoAzzurroChiaro!35] ({x-.55},-1.25) rectangle ({x+.55},1.35);'
        c+=node(x,1.75,lab,B)
    for y in [.65,-.65]:c+=line((-2.5,y),(2.5,y),B)
    for x,y,g in [(-1.7,.65,'H'),(-1.7,-.65,'S'),(1.7,-.65,'H')]:
        c+=rf'\node[draw={B},fill=white,minimum size=.55cm] at ({x},{y}) {{$'+g+r'$};'
    c+=line((0,.65),(0,-.65),R,'line width=1pt')+rf'\fill[{R}] (0,.65) circle (2.6pt);'
    c+=rf'\draw[{R},fill=white] (0,-.65) circle (.16);'+line((0,-.82),(0,-.48),R)
    c+=node(0,-2.05,'H e S iniziali agiscono su qubit distinti','corsoTesto!70')
    return tik(c)

def probability_grid(values,labels=('0,+','0,-','1,+','1,-'),title='Probabilità congiunte',footer='Una casella per ciascuna coppia di esiti'):
    out=ampgrid(values,title,True)
    for k,label in enumerate(labels):out=out.replace('$'+format(k,'02b')+'$','$'+label+'$')
    return out.replace('Probabilità della coppia',footer)

def phase_grid():
    return probability_grid(('+1','+1','+1','-1'),('00','01','10','11'),'Fase sui bit b,c per a = 1','Fattori moltiplicativi delle componenti')

def small_angle_picture():
    t=18*pi/180;r=1.7;x=r*cos(t);y=r*sin(t)
    c=node(0,2.4,'Un piccolo angolo sul cerchio unitario',B)
    c+=rf'\draw[{B}!30] (0,0) circle ({r});'
    c+=arrow((-1.95,0),(2.05,0),'corsoTesto!45')+arrow((0,-1.9),(0,1.95),'corsoTesto!45')
    c+=arrow((0,0),(x,y),R)+line((x,0),(x,y),G,'line width=1.2pt')
    c+=rf'\draw[{R},->] (.7,0) arc (0:18:.7);'
    c+=node(.97,.17,r'$\varepsilon$',R)
    c+=node(2.1,.62,r'$\sin\varepsilon$',G)+node(.9,-.25,r'$\cos\varepsilon$',B)
    c+=node(0,-2.3,r'Radianti: lunghezza dell’arco $=\varepsilon$','corsoTesto!70')
    return tik(c)
