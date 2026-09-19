from math import sin,cos,pi,sqrt,atan2

B='pianoFisico';G='pianoTeorico';R='corsoRosso';O='pianoCodice'
def tik(code):
 return r'\begin{tikzpicture}[x=1cm,y=1cm,>=Latex,line cap=round,line join=round,font=\fontsize{9}{10.5}\selectfont]'+'\n'+r'\path[use as bounding box] (-2.85,-2.5) rectangle (2.85,2.65);'+'\n'+code+'\n'+r'\end{tikzpicture}'
def node(x,y,text,col='corsoTesto',opt=''):
 return rf'\node[text={col},align=center,{opt}] at ({x:.4f},{y:.4f}) {{{text}}};'+'\n'
def arrow(a,b,col=R,dashed=False):
 return rf'\draw[{col},line width=1.2pt,-{{Latex[length=2mm]}}'+(',dashed' if dashed else '')+rf'] ({a[0]:.4f},{a[1]:.4f})--({b[0]:.4f},{b[1]:.4f});'+'\n'
def line(a,b,col='corsoGrigio',opt=''):
 return rf'\draw[{col},{opt}] ({a[0]:.4f},{a[1]:.4f})--({b[0]:.4f},{b[1]:.4f});'+'\n'
def plane(vecs, lim=3, axes=('x','y'),segments=[],grid=True,title='',unitcircle=False):
 s=2/lim; c=''
 if unitcircle:c+=rf'\draw[{B}!40] (0,0) circle ({s:.4f});'
 if grid:
  for i in range(-int(lim),int(lim)+1):
   c+=line((i*s,-2),(i*s,2),'corsoGrigio!45')+line((-2,i*s),(2,i*s),'corsoGrigio!45')
 c+=arrow((-2.3,0),(2.35,0),'corsoTesto!50')+arrow((0,-2.1),(0,2.2),'corsoTesto!50')
 c+=node(2.48,-.22,'$'+axes[0]+'$')+node(-.2,2.3,'$'+axes[1]+'$')
 for a,b,col in segments:c+=line((a[0]*s,a[1]*s),(b[0]*s,b[1]*s),col,'dashed')
 for x,y,label,col in vecs:
  c+=arrow((0,0),(x*s,y*s),col)
  dx=.13 if x>=0 else -.13;dy=.15 if y>=0 else -.15
  c+=node(x*s+dx,y*s+dy,label,col,'anchor='+('south west' if x>=0 and y>=0 else 'north east' if x<0 and y<0 else 'south east' if x<0 else 'north west'))
 if title:c+=node(0,-2.36,title,'corsoTesto!70')
 return tik(c)
def complexfig(x,y,label='$z$',conj=False,other=None,normalize=False,conjlabel='$z^*$'):
 vecs=[(x,y,label,R)];segs=[((x,0),(x,y),B),((0,y),(x,y),B)]
 if conj:vecs.append((x,-y,conjlabel,G))
 if other:vecs.append(other)
 lim=max(abs(x),abs(y),*([] if not other else [abs(other[0]),abs(other[1])]))+1
 pic=plane(vecs,lim,('\\Re z','\\Im z'),segs,title='Piano complesso')
 if normalize:
  unit=2/lim;r=sqrt(x*x+y*y)
  extra=rf'\draw[{G}!55] (0,0) circle ({unit});'
  extra+=arrow((0,0),(unit*x/r,unit*y/r),G)+node(unit*x/r-.2,unit*y/r-.25,'$u$',G)
  pic=pic.replace(r'\end{tikzpicture}',extra+r'\end{tikzpicture}')
 return pic
def basisfig(v=(2,1),oblique=False,normalized=False):
 e1=(1,1);e2=(1,-1) if not oblique else (.5,1.5)
 if normalized:e1=tuple(c/sqrt(2) for c in e1);e2=tuple(c/sqrt(2) for c in e2)
 vecs=[(1,0,'$e_1$',B),(0,1,'$e_2$',B),(e1[0],e1[1],'$b_+$' if normalized else '$b_1$',G),(e2[0],e2[1],'$b_-$' if normalized else '$b_2$',G)]
 if v!=(0,0):vecs.append((v[0],v[1],'$v$',R))
 return plane(vecs,3,title='Stesso vettore, assi diversi')
def projection(stage=3,complexcase=False):
 if complexcase:
  return amplitudes((1/sqrt(2),0),(0,1/sqrt(2)),r'$e_1=(1,i)^T/\sqrt2$')
 c='';s=.85
 c+=arrow((-2.2,0),(2.4,0),'corsoTesto!50')+arrow((0,-1),(0,2.2),'corsoTesto!50')
 for x,y,lab,col in [(1,1,'$v_1$',B),(2,0,'$v_2$',R)]:c+=arrow((0,0),(x*s,y*s),col)+node(x*s+.15,y*s+.14,lab,col)
 if stage>=1:c+=arrow((0,0),(s,s),G)+node(.4,.9,'$p$',G)+line((2*s,0),(s,s),G,'dashed')
 if stage>=2:c+=arrow((s,s),(2*s,0),O)+node(1.5,.75,'$w_2$',O)
 if stage>=3:c+=arrow((0,0),(s/sqrt(2),-s/sqrt(2)),O)+node(.7,-1.2,r'$e_2=w_2/\|w_2\|$',O)
 c+=node(0,2.48,'Proiezione e residuo',B)+node(0,-2.18,r'$v_2=p+w_2$',B)
 return tik(c)
def gridmat(a,b,c,d,title='$A$'):
 out=''
 # small original, transformed grid overlaid, with shared scale
 maxv=max(2,abs(a)+abs(b),abs(c)+abs(d));s=1.8/maxv
 for i in [-1,-.5,0,.5,1]:
  out+=line((i*s,-s),(i*s,s),'corsoGrigio!80')+line((-s,i*s),(s,i*s),'corsoGrigio!80')
  out+=line(((a*i-b)*s,(c*i-d)*s),((a*i+b)*s,(c*i+d)*s),B+'!40')
  out+=line(((-a+b*i)*s,(-c+d*i)*s),((a+b*i)*s,(c+d*i)*s),B+'!40')
 for v,col in [((a,c),R),((b,d),G)]:
  out+=arrow((0,0),(v[0]*s,v[1]*s),col) if v!=(0,0) else rf'\fill[{col}] (0,0) circle (2pt);'
 if (a,c)==(b,d):
  out+=node(a*s+.25,c*s+.3,r'$Ae_1=Ae_2$',R)
 else:
  out+=node(a*s+.18,c*s+(.15 if (a,c)!=(0,0) else -.3),'$Ae_1$' if (a,c)!=(0,0) else '$Ae_1=0$',R)+node(b*s-.18,d*s+(.25 if (b,d)!=(0,0) else -.3),'$Ae_2$' if (b,d)!=(0,0) else '$Ae_2=0$',G)
 out+=node(0,2.4,title,B)+node(0,-2.2,r'Grigio: prima\quad Blu: dopo','corsoTesto!70')
 return tik(out)
def eigenfig(l1=2,l2=.5):
 # eigen axes orthonormal bisectors, v has coefficients 1 and .5
 u=(1/sqrt(2),1/sqrt(2));w=(1/sqrt(2),-1/sqrt(2));v=(u[0]+.5*w[0],u[1]+.5*w[1]);av=(l1*u[0]+l2*.5*w[0],l1*u[1]+l2*.5*w[1])
 return plane([(u[0],u[1],'$u_1$',B),(w[0],w[1],'$u_2$',G),(v[0],v[1],'$v$',O),(av[0],av[1],'$Av$',R)],max(2.5,abs(av[0])+.5,abs(av[1])+.5),title='Esempio reale: direzioni proprie')
def bars(labels,vals,title='Probabilità',colors=None,mean=None,values=None,footer=None):
 n=len(vals);w=4.5/n;h=3;out='';base=-1.55
 out+=line((-2.4,base),(2.4,base),'corsoTesto!60')
 for val,lab,i in zip(vals,labels,range(n)):
  x=-2.25+i*w;col=(colors or [B,G,R,O,B,G])[i%len(colors or [B,G,R,O,B,G])]
  out+=rf'\fill[{col}!65] ({x+.08:.3f},{base}) rectangle ({x+w-.12:.3f},{base+h*val:.3f});'+'\n'
  out+=node(x+w/2,base+h*val+.23,f'{val:.3g}'.replace('.',','),col)
  out+=node(x+w/2,base-.36,lab)
 if footer is None:footer=r'$\sum_k p_k=1$' if abs(sum(vals)-1)<1e-8 else ''
 out+=node(0,2.4,title,B)+node(0,-2.3,footer,'corsoTesto!70')
 return tik(out)
def masses(vals,ps,variance=False):
 lo=min(vals)-1;hi=max(vals)+1;mu=sum(x*p for x,p in zip(vals,ps));f=lambda x:-2.15+4.3*(x-lo)/(hi-lo)
 out=line((-2.45,0),(2.45,0),'corsoTesto!60')
 for j,(x,p) in enumerate(zip(vals,ps)):
  out+=rf'\fill[{B}!65] ({f(x):.3f},0) circle ({.48*sqrt(p):.3f});'+'\n'
  out+=node(f(x),-.67,f'${x:g}$')+node(f(x),.6+.4*(j%2),f'${p:.3g}$'.replace('.',','),B)
  if variance:out+=line((f(x),1.5+.16*(j%2)),(f(mu),1.5+.16*(j%2)),O)+line((f(x),1.2),(f(x),1.78),O,'dashed')
 out+=rf'\draw[{R},fill={R}!15] ({f(mu)-.15:.3f},-1.3)--({f(mu)+.15:.3f},-1.3)--({f(mu):.3f},-.95)--cycle;'
 out+=node(f(mu),-1.6,rf'$\mu={mu:.3g}$'.replace('.',','),R)
 out+=node(0,2.35,'Scarti dal baricentro' if variance else 'La media come baricentro',B)
 out+=node(0,-2.1,r'Pesi sopra i punti; aree proporzionali','corsoTesto!70')
 return tik(out)
def joint(vals=('1/5','1/10','3/10','2/5'),mode='prob',labels=('0','1')):
 out=''
 for i,v in enumerate(vals):
  x=(i%2)*1.7-1.7;y=1.7-(i//2)*1.5
  out+=rf'\filldraw[fill={B if i in [0,3] else G}!12,draw=white,line width=2pt] ({x},{y-1.5}) rectangle ({x+1.7},{y});'
  out+=node(x+.85,y-.75,'$'+v+'$',B if i in [0,3] else G)
 out+=node(-.85,2.05,'$'+labels[0]+'$')+node(.85,2.05,'$'+labels[1]+'$')+node(-2.12,.95,'$'+labels[0]+'$')+node(-2.12,-.55,'$'+labels[1]+'$')
 captions={'amp':'Ampiezze delle coppie','prob':'Probabilità delle coppie','basis':'Vettori della base composta','matrix':'Elementi della matrice','blocks':'Blocchi della matrice'}
 out+=node(0,2.5,'Indice di colonna' if mode in ('matrix','blocks') else 'Secondo indice',B)+node(0,-2.1,captions[mode],B)
 return tik(out)
def sphere(theta=53.130102,phi=90,lab=r'$\psi$',axis='Z'):
 r=1.8;th=theta*pi/180;ph=phi*pi/180
 # Orthographic projection: horizontal (.866,-.5,0), vertical (-.25,-.433,.866).
 vx=sin(th)*cos(ph);vy=sin(th)*sin(ph);vz=cos(th)
 x=r*(sqrt(3)/2*vx-.5*vy);y=r*(-.25*vx-sqrt(3)/4*vy+sqrt(3)/2*vz)
 out=rf'\shade[inner color=white,outer color=corsoAzzurroChiaro!70] (0,0) circle ({r});\draw[{B}!50] (0,0) circle ({r});'
 out+=rf'\draw[{B}!30,dashed] ({r},0) arc (0:180:{r} and {r*.5});\draw[{B}!60] (-{r},0) arc (180:360:{r} and {r*.5});'
 for dx,dy,label in [(sqrt(3)/2,-.25,'X'),(-.5,-sqrt(3)/4,'Y'),(0,sqrt(3)/2,'Z')]:
  out+=arrow((-r*dx,-r*dy),(2.1*dx,2.1*dy),'corsoTesto!35')+node(2.3*dx,2.3*dy,'$'+label+'$','corsoTesto!70')
 out+=arrow((0,0),(x,y),R)+rf'\fill[{R}] ({x:.4f},{y:.4f}) circle (2.5pt);'
 out+=node(0,2.45,lab,R)+node(.45,1.62,r'$0$',B)+node(-.45,-1.62,r'$1$',G)
 out+=node(0,-2.35,'Sfera di Bloch: stati puri',B)
 return tik(out)
def amplitudes(a=(2/sqrt(5),0),b=(0,1/sqrt(5)),title=r'$\psi=(2,i)^T/\sqrt5$',labels=('$c_0$','$c_1$')):
 out=node(0,2.4,title,B)
 scale=.9/max(1,sqrt(a[0]**2+a[1]**2),sqrt(b[0]**2+b[1]**2))
 for xc,z,lab,col in [(-1.35,a,labels[0],B),(1.35,b,labels[1],G)]:
  out+=arrow((xc-1,0),(xc+1,0),'corsoTesto!40')+arrow((xc,-1),(xc,1.2),'corsoTesto!40')
  out+=rf'\draw[corsoGrigio] ({xc},0) circle ({scale:.4f});'
  out+=arrow((xc,0),(xc+z[0]*scale,z[1]*scale),col) if z!=(0,0) else rf'\fill[{col}] ({xc},0) circle (2pt);'
  out+=node(xc,-1.35,lab,col)
  out+=node(xc+.85,-.25,'Re','corsoTesto!60')+node(xc-.25,1.05,'Im','corsoTesto!60')
 out+=node(0,-1.95,'Un piano complesso per componente','corsoTesto!70')+node(0,-2.35,'Cerchi: modulo uno; stessa scala','corsoTesto!70')
 return tik(out)
def ketplane(angle=35,proj=True):
 a=angle*pi/180;x=1.9*cos(a);y=1.9*sin(a)
 out=arrow((-.3,0),(2.4,0),B)+arrow((0,-.3),(0,2.35),G)
 out+=rf'\draw[corsoGrigio] (0,0) circle (1.9);'
 out+=arrow((0,0),(x,y),R)+node(x+.18,y+.12,r'$\psi$',R)
 out+=node(2.33,-.3,'$e_0$',B)+node(-.3,2.3,'$e_1$',G)
 if proj:
  out+=line((x,0),(x,y),B,'dashed')+line((0,y),(x,y),G,'dashed')
  out+=node(x/2,-.3,r'$\cos\alpha$',B)+node(-.15,y/2,r'$\sin\alpha$',G,'anchor=east')
 out+=rf'\draw[{O}] (.65,0) arc (0:{angle}:.65);'+node(.83,.2,r'$\alpha$',O)
 out+=node(0,-2.35,'Piano dei coefficienti reali',B)
 return tik(out)
def events(high=(2,4,6),allowed=None):
 out=rf'\draw[{B}!50,fill=corsoAzzurroChiaro!25,rounded corners=3mm] (-2.35,-1.55) rectangle (2.35,1.65);'
 for k in range(1,7):
  x=-1.5+((k-1)%3)*1.5;y=.8-((k-1)//3)*1.6;col=R if k in high else B
  if allowed is not None and k not in allowed:col='corsoTesto!25'
  fill=col+'!10' if allowed is None or k in allowed else 'corsoGrigioChiaro'
  out+=rf'\draw[{col},fill={fill}] ({x},{y}) circle (.4);'+node(x,y,str(k),col)
  if allowed is not None and k not in allowed:out+=line((x-.25,y-.25),(x+.25,y+.25),col)
 heading=r'$\Omega=\{1,2,3,4,5,6\}$' if allowed is None else '$F=\\{'+','.join(map(str,allowed))+'\\}$'
 footer='Esiti evidenziati: evento scelto' if allowed is None else r'In rosso $E\cap F$; esclusi gli esiti fuori da $F$'
 out+=node(0,2.4,heading,B)+node(0,-2.2,footer,R)
 return tik(out)
def eventvenn():
 out=rf'\draw[{B}!40,rounded corners=2mm] (-2.6,-1.65) rectangle (2.6,1.65);'
 for x,col in [(-.75,B),(.75,G)]:out+=rf'\fill[{col}!10] ({x},.1) ellipse (1.3 and 1.15);'
 out+=rf'\begin{{scope}}\clip (-.75,.1) ellipse (1.3 and 1.15);\fill[{R}!16] (.75,.1) ellipse (1.3 and 1.15);\end{{scope}}'
 for x,col in [(-.75,B),(.75,G)]:out+=rf'\draw[{col}] ({x},.1) ellipse (1.3 and 1.15);'
 out+=node(-1.25,.1,'$2$',B)+node(1.25,.1,'$5$',G)+node(0,.5,'$4$',R)+node(0,-.35,'$6$',R)
 out+=node(-2.1,-1.25,'$1$')+node(2.1,-1.25,'$3$')+node(-1.3,1.42,'$E$',B)+node(1.3,1.42,'$F$',G)
 out+=node(0,2.4,r'$E=\{2,4,6\},\quad F=\{4,5,6\}$',B)+node(0,-2.2,r'In comune: $E\cap F=\{4,6\}$',R)
 return tik(out)
def bayes():
 # Scaled inset to make rare region visible but area diagram uses example balanced 0.4 column optional actual rare .02
 out=rf'\draw[{B}] (-2.3,-1.5) rectangle (2.3,1.5);'
 out+=rf'\fill[{R}!35] (-2.3,-1.5) rectangle (-2.208,1.2);\fill[{B}!45] (-2.208,-1.5) rectangle (2.3,-1.35);\draw[{R}] (-2.208,-1.5)--(-2.208,1.5);'
 out+=node(0,2.4,'Aree: probabilità congiunte',B)
 out+=node(-.3,.75,r'$P(D)=0{,}02$\\$P(+\cap D)=0{,}018$',R)
 out+=node(.1,-.3,r'$P(D^c)=0{,}98$\\$P(+\cap D^c)=0{,}049$',B)
 out+=node(0,-2.12,r'$P(+)=0{,}018+0{,}049$',B)
 return tik(out)
def tree(labels=None,title='Due prove successive'):
 labels=labels or ['$0$','$1$','$00$','$01$','$10$','$11$'];out=''
 positions=[(0,1.65),(-1.3,.2),(1.3,.2),(-2,-1.35),(-.7,-1.35),(.7,-1.35),(2,-1.35)]
 for a,b in [(0,1),(0,2),(1,3),(1,4),(2,5),(2,6)]:out+=arrow(positions[a],positions[b],B if b%2 else G)
 out+=node(0,2.2,title,B)
 for pos,lab in zip(positions[1:],labels):out+=node(pos[0],pos[1],lab,B,'fill=white,inner sep=3pt')
 out+=node(0,-2.2,'Un ramo per ogni coppia','corsoTesto!70')
 return tik(out)
def steps(items):
 out='';ys=[1.7-i*(3.6/max(1,len(items)-1)) for i in range(len(items))]
 for i,(lab,y) in enumerate(zip(items,ys)):
  out+=rf'\node[draw={B}!40,fill={B}!5,rounded corners=2mm,text width=4.2cm,minimum height=.58cm,align=center] (n{i}) at (0,{y:.3f}) {{{lab}}};'
  if i:out+=rf'\draw[{R},->] (n{i-1}.south)--(n{i}.north);'
 return tik(out)
def blocks(kind='inner'):
 if kind=='inner':return steps([r'Riga $\bra\phi$',r'Colonna $\ket\psi$',r'Numero $\braket{\phi}{\psi}$',r'Probabilità $|\braket{\phi}{\psi}|^2$'])
 if kind=='outer':return steps([r'Colonna $\ket\psi$',r'Riga $\bra\phi$',r'Matrice $\ket\psi\bra\phi$',r'Azione su un altro vettore'])
 return steps([r'Base $B$',r'Coordinate canoniche: $S$',r'Operazione: $A$',r'Ritorno: $S^{-1}$'])
def spectrum(vals=(4,1),weights=None):
 if weights is not None:return bars(['$'+str(x)+'$' for x in vals],list(weights),'Pesi sugli autospazi',footer=r'$\sum_k\|P_kv\|^2=1$ se $\|v\|=1$')
 lo=min(vals)-1;hi=max(vals)+1;f=lambda x:-2.1+4.2*(x-lo)/(hi-lo)
 out=arrow((-2.4,0),(2.4,0),'corsoTesto!60')+node(2.4,-.3,r'$\lambda$')
 for i,v in enumerate(vals):
  out+=rf'\fill[{B if i==0 else G}] ({f(v):.3f},0) circle (3pt);'+node(f(v),.45,'$'+str(v)+'$',B if i==0 else G)
 out+=node(0,2.4,'Spettro dell’operatore',B)+node(0,-2.2,'Valori propri reali','corsoTesto!70')
 return tik(out)
def spherepair():
 out=node(-1.35,2.4,'Polarizzazione',B)+node(1.35,2.4,'Meridiano di Bloch',B)
 a=30*pi/180
 # Physical polarization in its transverse plane; Bloch meridian in a distinct panel.
 out+=arrow((-2.4,.2),(-.3,.2),'corsoTesto!40')+arrow((-1.35,-.8),(-1.35,1.4),'corsoTesto!40')
 out+=arrow((-1.35,.2),(-1.35+.95*cos(a),.2+.95*sin(a)),R)
 out+=rf'\draw[{O}] (-.9,.2) arc (0:30:.45);'+node(-.65,.45,r'$\alpha$',O)
 out+=node(-.45,-.05,'$H$',B)+node(-1.6,1.25,'$V$',G)
 out+=r'\draw[pianoFisico!50] (1.35,.2) circle (1);'
 out+=arrow((.2,.2),(2.5,.2),'corsoTesto!40')+arrow((1.35,-1),(1.35,1.4),'corsoTesto!40')
 out+=arrow((1.35,.2),(1.35+sin(2*a),.2+cos(2*a)),R)
 out+=rf'\draw[{O}] (1.35,.68) arc (90:30:.48);'+node(1.72,.88,r'$2\alpha$',O)
 out+=node(1.08,1.45,'$Z$',B)+node(2.55,-.02,'$X$',B)
 out+=node(1.03,-.95,r'$V$',G)+node(1.65,1.42,r'$H$',B)
 out+=node(0,-1.7,r'$\alpha=30^\circ\qquad\theta=60^\circ$',B)
 out+=node(0,-2.25,r'$P(H)=\cos^2\alpha=\cos^2(\theta/2)$','corsoTesto!70')
 return tik(out)

def correlatedtree():
 out=node(0,2.3,r'Primo qubit: misura nella base $0,1$',B)
 out+=node(0,1.5,r'$\Phi$',R)
 for x,lab,state,col in [(-1.35,'0','00',B),(1.35,'1','11',G)]:
  out+=arrow((0,1.1),(x,-.1),col)+node(x*.65,.7,r'$1/2$',col)
  out+=node(x,-.35,'Esito $'+lab+'$',col)+arrow((x,-.65),(x,-1.25),col)
  out+=node(x,-1.65,r'$\ket{'+state+'}$',col)
 out+=node(0,-2.28,'Stato condizionato all’esito','corsoTesto!70')
 return tik(out)
def rankfig():return gridmat(1,1,0,0,r'$A(x,y)=(x+y,0)$')
def uncertainty():
 points=[(-2+4*i/80,-1.5+3*sqrt(max(0,1-(i/80)**2))) for i in range(81)]
 out=rf'\fill[{B}!8] (-2,1.5)--(2,1.5)--'+ '--'.join(f'({x:.4f},{y:.4f})' for x,y in reversed(points))+'--cycle;'
 for i in range(81):
  x=i/80; y=sqrt(max(0,1-x*x))
  if i:out+=line((-2+4*prev[0],-1.5+3*prev[1]),(-2+4*x,-1.5+3*y),R,'line width=1.2pt')
  prev=(x,y)
 out+=arrow((-2,-1.5),(2.3,-1.5),'corsoTesto!60')+arrow((-2,-1.5),(-2,1.9),'corsoTesto!60')
 out+=node(2.1,-1.9,r'$\Delta Z$')+node(-2,2.05,r'$\Delta X$')
 out+=node(.15,2.5,r'$(\Delta X)^2+(\Delta Z)^2\geq1$',B)
 out+=node(-2.18,-1.7,'$0$')+node(2,-1.72,'$1$')+node(-2.2,1.5,'$1$')
 out+=node(0,-2.3,'Qubit: frontiera dei valori ammessi','corsoTesto!70')
 return tik(out)
def phasecircle(angle=60):
 out=rf'\draw[{B}!45] (0,0) circle (1.7);'+arrow((-2,0),(2.1,0),'corsoTesto!40')+arrow((0,-2),(0,2.1),'corsoTesto!40')
 for a,lab,col in [(0,'$1$',B),(angle,rf'$e^{{i{angle}^\circ}}$',R)]:
  x=1.7*cos(a*pi/180);y=1.7*sin(a*pi/180);out+=arrow((0,0),(x,y),col)+node(x+.12,y+.18,lab,col)
 out+=rf'\draw[{R},->] (.7,0) arc (0:{angle}:.7);'+node(0,-2.35,'Modulo unitario, fase variabile',B)
 return tik(out)

def project3(v):
 x,y,z=v
 return (-.9*x+.9*y,-.45*x-.45*y+.9*z)

def vectors3():
 vs=[(1,0,1),(0,1,1),(1,1,0)];out=''
 for v,lab in [((1.9,0,0),'x'),((0,1.9,0),'y'),((0,0,1.9),'z')]:
  pt=project3(v);out+=arrow((0,0),pt,'corsoTesto!35')+node(pt[0]*1.1,pt[1]*1.1,'$'+lab+'$')
 for bits in [(a,b,c) for a in [0,1] for b in [0,1] for c in [0,1]]:
  v=tuple(sum(bits[j]*vs[j][k] for j in range(3)) for k in range(3))
  for j in range(3):
   if not bits[j]:
    w=tuple(v[k]+vs[j][k] for k in range(3));out+=line(project3(v),project3(w),B+'!25','dashed')
 for v,lab,col in zip(vs,['$v_1$','$v_2$','$v_3$'],[B,G,R]):
  pt=project3(v);out+=arrow((0,0),pt,col)+node(pt[0]*1.2,pt[1]*1.3,lab,col)
 out+=node(0,2.45,r'Tre direzioni in $\mathbb R^3$',B)+node(0,-2.22,r'Volume $|\det M|=2$','corsoTesto!70')
 return tik(out)

def nullspace3():
 # A different view keeps both planes visible around their common line.
 az=35*pi/180;el=20*pi/180
 project=lambda v:(cos(az)*v[0]-sin(az)*v[1],sin(el)*sin(az)*v[0]+sin(el)*cos(az)*v[1]+cos(el)*v[2])
 k=(1/sqrt(6),-2/sqrt(6),1/sqrt(6));qs=[(4/sqrt(21),1/sqrt(21),-2/sqrt(21)),(1/sqrt(2),0,-1/sqrt(2))];out=''
 for q,col in zip(qs,[B,G]):
  vertices=[project(tuple(a*k[i]+b*q[i] for i in range(3))) for a,b in [(-1.65,-.7),(1.65,-.7),(1.65,.7),(-1.65,.7)]]
  out+=rf'\filldraw[fill={col}!13,draw={col}!50] '+'--'.join(f'({x:.4f},{y:.4f})' for x,y in vertices)+'--cycle;'
 pt=project(tuple(1.9*c for c in k));out+=arrow((-pt[0],-pt[1]),pt,R)
 out+=node(0,2.45,'Sezione reale del nucleo',B)
 out+=node(-.3,1.88,r'$x+2y+3z=0$',B)+node(.35,-1.55,r'$x+y+z=0$',G)
 out+=node(0,-2.23,r'$\ker A\cap\mathbb R^3=\{t(1,-2,1):t\in\mathbb R\}$',R)
 return tik(out)

def frequencycurve():
 out=arrow((-2.15,-1.5),(2.4,-1.5),'corsoTesto!60')+arrow((-2.15,-1.5),(-2.15,1.9),'corsoTesto!60')
 pts=[(-2.15+4.25*(n-100)/1500,-1.5+3*(.5/sqrt(n))/.05) for n in range(100,1601,15)]
 out+=rf'\draw[{B},line width=1.2pt] '+'--'.join(f'({x:.4f},{y:.4f})' for x,y in pts)+';'
 for n,dy in [(100,1.76),(400,.3),(1600,-.43)]:
  x=-2.15+4.25*(n-100)/1500;y=-1.5+3*(.5/sqrt(n))/.05
  out+=rf'\fill[{R}] ({x:.4f},{y:.4f}) circle (2pt);'+line((x,-1.5),(x,y),B,'dashed')
  out+=node(x,-1.83,str(n))+node(x+.15,dy,f'${.5/sqrt(n):g}$'.replace('.',','),R)
 out+=node(2.4,-1.28,'$n$')+node(0,2.4,r'$\sigma_{\widehat p}=1/(2\sqrt n)$',B)+node(0,-2.3,r'Prove indipendenti, $p=1/2$','corsoTesto!70')
 return tik(out)

def correlationcurve():
 out=arrow((-2.4,-1.2),(2.4,-1.2),'corsoTesto!50')+arrow((0,-1.5),(0,2.1),'corsoTesto!50')
 out+=node(2.4,-1.5,'$X$')+node(-.25,2.15,'$Y$')
 pts=[(1.5*t,-1.2+1.5*t*t) for t in [i/50 for i in range(-62,63)]]
 out+=rf'\draw[{B}!50] '+'--'.join(f'({x:.4f},{y:.4f})' for x,y in pts)+';'
 for x,y in [(-1,1),(0,0),(1,1)]:
  out+=rf'\fill[{R}] ({1.5*x},{-1.2+1.5*y}) circle (3pt);'+node(1.5*x,-1.55+1.5*y,f'$({x},{y})$',R)
 out+=node(0,2.55,'Dipendenza senza covarianza',B)+node(0,-2.3,r'$Y=X^2$, tre punti equiprobabili','corsoTesto!70')
 return tik(out)

def sphere_antipodes(theta=90,phi=0):
 pic=sphere(theta,phi,r'$+$ e $-$')
 th=theta*pi/180;ph=phi*pi/180;vx=sin(th)*cos(ph);vy=sin(th)*sin(ph);vz=cos(th)
 x=1.8*(sqrt(3)/2*vx-.5*vy);y=1.8*(-.25*vx-sqrt(3)/4*vy+sqrt(3)/2*vz)
 extra=arrow((0,0),(-x,-y),G)+node(x+.18,y+.2,'$+$',R)+node(-x-.18,-y+.2,'$-$',G)
 return pic.replace(r'\end{tikzpicture}',extra+r'\end{tikzpicture}')

def sphere_rotation(theta=90,start=0,end=90):
 pic=sphere(theta,end,r'Rotazione attorno a $Z$');th=theta*pi/180
 f=lambda p:(1.8*(sqrt(3)/2*sin(th)*cos(p)-.5*sin(th)*sin(p)),1.8*(-.25*sin(th)*cos(p)-sqrt(3)/4*sin(th)*sin(p)+sqrt(3)/2*cos(th)))
 x,y=f(start*pi/180);extra=arrow((0,0),(x,y),G)+node(x+.13,y+.26,'prima',G)
 pts=[f((start+(end-start)*i/40)*pi/180) for i in range(41)]
 extra+=rf'\draw[{O},line width=1.1pt,->] '+'--'.join(f'({x:.4f},{y:.4f})' for x,y in pts)+';'
 x,y=pts[-1];extra+=node(x-.2,y-.2,'dopo',R)
 return pic.replace(r'\end{tikzpicture}',extra+r'\end{tikzpicture}')
