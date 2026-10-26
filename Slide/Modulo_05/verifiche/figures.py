"""Figure scientifiche TikZ autonome per il manuale di Shor.

Il calcolo delle probabilità è classico e serve a disegnare distribuzioni
teoriche, non a simulare campioni sperimentali. Tutte le figure sono vettoriali.
Le dimensioni sono in centimetri. Il renderer della presentazione definisce
la palette indicata nel contratto e carica TikZ con arrows.meta.
"""
from functools import lru_cache
import math

WIDTH, HEIGHT = 7.5, 4.8


def _n(x, y, text, color="Ink", size=9, anchor="center", width=None):
    opts = f"anchor={anchor},inner sep=1.2pt,text={color},font=\\sffamily\\fontsize{{{size}}}{{{size*1.22:g}}}\\selectfont"
    if width:
        opts += f",text width={width}cm,align=center"
    return rf"\node[{opts}] at ({x:g},{y:g}) {{{text}}};" + "\n"


def _line(x1, y1, x2, y2, color="Rule", options=""):
    return rf"\draw[{color},line width=.65pt{','+options if options else ''}] ({x1:g},{y1:g})--({x2:g},{y2:g});" + "\n"


def _arrow(x1, y1, x2, y2, color="Quantum", options=""):
    return _line(x1, y1, x2, y2, color, "-{Latex[length=1.8mm]}" + ("," + options if options else ""))


def _dot(x, y, color="Quantum", radius=.055):
    return rf"\fill[{color}] ({x:g},{y:g}) circle ({radius:g});" + "\n"


def _box(x, y, w, h, text, color="Quantum", size=9):
    return (rf"\draw[{color},fill=Paper,line width=.8pt] ({x-w/2:g},{y-h/2:g}) rectangle ({x+w/2:g},{y+h/2:g});" + "\n"
            + _n(x,y,text,color,size,width=w-.12))


def _begin():
    return r"\begin{tikzpicture}[x=1cm,y=1cm]" + "\n" + rf"\path[use as bounding box] (0,0) rectangle ({WIDTH},{HEIGHT});" + "\n"


def _divisors(spec):
    a, b = int(spec.get("a",8)), int(spec.get("b",15))
    da=[d for d in range(1,a+1) if a%d==0]
    db=[d for d in range(1,b+1) if b%d==0]
    common=sorted(set(da)&set(db))
    out=_n(1.9,4.35,rf"Divisori di ${a}$",size=10)+_n(5.6,4.35,rf"Divisori di ${b}$",size=10)
    for x,ds in [(1.9,da),(5.6,db)]:
        for i,d in enumerate(ds):
            y=3.75-i*min(.5,2.4/max(1,len(ds)-1))
            col="Classical" if d in common else "Muted"
            out+=_n(x,y,f"${d}$",col,10)
    out+=_line(.65,.95,6.85,.95)
    out+=_n(3.75,.6,"Comuni: $"+",\\ ".join(map(str,common))+"$", "Classical",10)
    out+=_n(3.75,.2,rf"$\gcd({a},{b})={math.gcd(a,b)}$", "Classical",10)
    return out


def _clock(spec):
    modulus, value=int(spec.get("modulus",12)),int(spec.get("value",14))
    residue=value%modulus
    cx,cy,r=3.75,2.6,1.55
    out=rf"\draw[Rule,line width=.8pt] ({cx},{cy}) circle ({r});"+"\n"
    for j in range(modulus):
        t=math.pi/2-2*math.pi*j/modulus
        x,y=cx+r*math.cos(t),cy+r*math.sin(t)
        out+=_dot(x,y,"Classical" if j==residue else "Muted",.06 if j==residue else .025)
        out+=_n(cx+(r+.3)*math.cos(t),cy+(r+.3)*math.sin(t),str(j),"Classical" if j==residue else "Muted",9)
    t=math.pi/2-2*math.pi*residue/modulus
    out+=_arrow(cx,cy,cx+(r-.08)*math.cos(t),cy+(r-.08)*math.sin(t),"Classical")
    out+=_n(cx,cy-.45,rf"${value}\equiv {residue}\pmod{{{modulus}}}$", "Classical",10)
    out+=_n(cx,.2,rf"${value}=({value//modulus})\cdot {modulus}+{residue}$",size=10)
    return out


def _mapping(spec):
    n,a=int(spec.get("modulus",6)),int(spec.get("multiplier",5))
    out=_n(1.2,4.5,"Ingresso $x$",size=10)+_n(6.15,4.5,rf"${a}x\bmod {n}$",size=10)
    ys=[3.95-i*3.25/max(1,n-1) for i in range(n)]
    for i in range(n):
        out+=_n(1.1,ys[i],f"${i}$",size=9)+_n(6.3,ys[i],f"${i}$",size=9)
        out+=_dot(1.55,ys[i],"Muted",.035)+_dot(5.85,ys[i],"Muted",.035)
    for i in range(n):
        j=a*i%n
        col="Classical" if math.gcd(a,n)==1 else "Measure"
        out+=_arrow(1.62,ys[i],5.75,ys[j],col,"opacity=.7")
    out+=_n(3.75,.2,rf"$\gcd({a},{n})={math.gcd(a,n)}$", "Classical" if math.gcd(a,n)==1 else "Measure",10)
    return out


def _powers(spec):
    n,a,count=int(spec.get("modulus",21)),int(spec.get("base",2)),int(spec.get("count",7))
    count=min(count,10)
    out=_n(3.75,4.45,rf"Potenze di ${a}$ modulo ${n}$",size=10)
    for i in range(count):
        x=.6+i*6.3/max(1,count-1)
        out+=_n(x,3.65,rf"$x={i}$", "Muted",8)
        out+=_box(x,2.75,.62,.65,rf"${pow(a,i,n)}$","Classical" if pow(a,i,n)==1 else "Quantum",10)
        if i<count-1:out+=_arrow(x+.34,2.75,x+6.3/max(1,count-1)-.34,2.75,"Muted")
    out+=_n(3.75,1.6,rf"Ogni passo: moltiplicare per ${a}$ e conservare il resto",size=9,width=6.8)
    first=next((j for j in range(1,count) if pow(a,j,n)==1),None)
    if first:out+=_n(3.75,.65,rf"Primo ritorno a $1$: $r={first}$", "Classical",10)
    return out


def _rsa(spec):
    out=_n(1.5,4.4,"Mittente", "Classical",10)+_n(5.95,4.4,"Destinatario", "Classical",10)
    out+=_box(1.5,3.5,2.0,.7,r"$m=7$","Classical",10)
    out+=_box(3.75,2.25,2.0,.75,r"$c=13$","Measure",10)
    out+=_box(6.0,3.5,2.0,.7,r"$m=7$","Classical",10)
    out+=_arrow(2.05,3.13,3.05,2.67,"Quantum")+_arrow(4.45,2.67,5.45,3.13,"Quantum")
    out+=_n(1.45,2.2,r"$7^3\bmod55$", "Quantum",9)+_n(6.0,2.2,r"$13^{27}\bmod55$", "Quantum",9)
    out+=_line(.7,1.3,6.8,1.3)
    out+=_n(2.0,.8,r"Pubblica: $(55,3)$", "Muted",9)+_n(5.5,.8,r"Privata: $d=27$", "Classical",9)
    out+=_n(3.75,.25,r"$3\cdot27=1+2\cdot40$",size=10)
    return out


def _binary(spec):
    value,bits=int(spec.get("value",5)),int(spec.get("bits",3))
    out=_n(3.75,4.35,rf"${value}=({value:0{bits}b})_2$",size=12)
    bits=min(bits,6)
    for i in range(bits):
        weight=bits-i-1;x=1.1+i*5.3/max(1,bits-1);bit=(value>>weight)&1
        out+=_n(x,3.45,rf"Peso $2^{weight}$", "Muted",9)
        out+=_box(x,2.6,.8,.8,f"${bit}$","Classical" if bit else "Muted",12)
        out+=_n(x,1.7,rf"${bit}\cdot{2**weight}$", "Classical" if bit else "Muted",10)
    pieces=[str((value>>j)&1)+r"\cdot"+str(2**j) for j in reversed(range(bits))]
    out+=_n(3.75,.6,"$"+"+".join(pieces)+f"={value}$",size=11)
    return out


def _registers(spec):
    out=_n(.8,3.2,r"$\ket{x}$",size=11)+_n(.8,1.8,r"$\ket{0}$",size=11)
    out+=_line(1.3,3.2,6.0,3.2,"Ink")+_line(1.3,1.8,6.0,1.8,"Ink")
    out+=_box(3.8,2.5,2.0,2.3,r"$U_f$","Quantum",16)
    out+=_n(6.55,3.2,r"$\ket{x}$",size=11)+_n(6.5,1.8,r"$\ket{f(x)}$",size=11)
    out+=_n(3.75,4.35,"Due registri, una trasformazione reversibile",size=10)
    out+=_n(3.75,.65,r"$f(x)=a^x\bmod N$", "Quantum",11)
    return out


def _progression(spec):
    Q,r,offset=int(spec.get("Q",16)),int(spec.get("r",4)),int(spec.get("offset",0))
    xs=list(range(offset,Q,r))
    out=_n(3.75,4.4,rf"$x={offset}+jr$, con $j=0,\ldots,{len(xs)-1}$",size=11)
    if Q<=32:
        y=2.65
        out+=_line(.5,y,7.05,y,"Ink")
        for x in range(Q):
            px=.6+x*6.3/max(1,Q-1)
            out+=_dot(px,y,"Classical" if x in xs else "Rule",.065 if x in xs else .025)
            if Q<=16 or x in xs:out+=_n(px,y-.48,str(x),"Classical" if x in xs else "Muted",8)
            if x in xs:out+=_line(px,y,px,y+.8,"Classical","line width=1.6pt")
    else:
        shown=xs[:4]+xs[-2:]
        for i,x in enumerate(shown):
            px=.65+i*1.23
            out+=_n(px,2.8,f"${x}$","Classical",10)
            if i<5:out+=_arrow(px+.27,2.8,px+.93,2.8,"Rule")
        out+=_n(4.35,3.5,r"$\cdots$",size=12)
    out+=_n(3.75,1.2,rf"Passo $r={r}$; numero di ingressi $L={len(xs)}$", "Classical",10)
    out+=_n(3.75,.5,r"Tutti questi ingressi condividono lo stesso valore di $f$.",size=9,width=7)
    return out


def _phasors(spec):
    angles=list(spec.get("angles",[0,90,180,270]))
    labels=spec.get("labels",[])
    points=[(0.,0.)]
    for angle in angles:
        x,y=points[-1];t=math.radians(float(angle));points.append((x+math.cos(t),y+math.sin(t)))
    xmin=min(p[0] for p in points);xmax=max(p[0] for p in points)
    ymin=min(p[1] for p in points);ymax=max(p[1] for p in points)
    scale=min(5.6/max(1,xmax-xmin),2.7/max(1,ymax-ymin),1.3)
    ox=3.75-scale*(xmin+xmax)/2;oy=2.6-scale*(ymin+ymax)/2
    out=_n(3.75,4.45,"Somma dei fattori di fase",size=10)
    colors=["Quantum","Classical","Measure","Rose"]
    for i,(p,q) in enumerate(zip(points,points[1:])):
        x1,y1=ox+scale*p[0],oy+scale*p[1];x2,y2=ox+scale*q[0],oy+scale*q[1]
        out+=_arrow(x1,y1,x2,y2,colors[i%4],"line width=1.25pt")
        label=labels[i] if i<len(labels) else rf"${float(angles[i]):g}^\circ$"
        mx,my=(x1+x2)/2,(y1+y2)/2
        dx,dy=mx-3.75,my-2.6
        norm=math.hypot(dx,dy)
        if abs(ymax-ymin)<1e-9:
            dx,dy,norm=0.,(-1. if i%2==0 else 1.),1.
        elif abs(xmax-xmin)<1e-9:
            dx,dy,norm=(-1. if i%2==0 else 1.),0.,1.
        if norm<1e-9:dx,dy,norm=0.,1.,1.
        out+=_n(mx+.43*dx/norm,my+.43*dy/norm,label,colors[i%4],9)
    sx,sy=points[-1]
    if math.hypot(sx,sy)>1e-9:
        out+=_arrow(ox,oy,ox+scale*sx,oy+scale*sy,"Ink","dashed,line width=1pt")
        result=f"{sx:.3g}"+("+" if sy>=0 else "")+f"{sy:.3g}i"
    else:result="0"
    out+=_dot(ox,oy,"Ink",.04)+_n(3.75,.6,rf"Somma dei fattori: ${result}$",size=10)
    return out


def _unit_circle(spec):
    angles=list(spec.get("angles",[0,90,180,270]))
    cx,cy,r=3.75,2.6,1.5
    out=_line(cx-r-.45,cy,cx+r+.5,cy,"Rule")+_line(cx,cy-r-.35,cx,cy+r+.4,"Rule")
    out+=rf"\draw[Rule] ({cx},{cy}) circle ({r});"+"\n"
    out+=_n(6.3,cy,r"$\operatorname{Re}$","Muted",9)+_n(cx+.6,4.55,r"$\operatorname{Im}$","Muted",9)
    special={0:"1",90:"i",180:"-1",270:"-i",360:"1"}
    for angle in angles:
        t=math.radians(float(angle));x,y=cx+r*math.cos(t),cy+r*math.sin(t)
        out+=_arrow(cx,cy,x,y,"Quantum","line width=1pt")
        label=special.get(float(angle)%360,rf"e^{{{float(angle):g}^\circ i}}")
        out+=_n(cx+(r+.3)*math.cos(t),cy+(r+.3)*math.sin(t),f"${label}$","Quantum",10)
    out+=_n(cx,.15,r"$e^{i\theta}=\cos\theta+i\sin\theta$",size=10)
    return out


@lru_cache(maxsize=16)
def probabilities(Q,r):
    """Marginale teorica esatta, calcolata con una somma geometrica stabile."""
    if not (Q>0 and 0<r<=Q):raise ValueError("Richiesti Q>=r>0")
    lengths=[(Q-1-s)//r+1 for s in range(r)]
    ps=[]
    for y in range(Q):
        phase=math.pi*r*y/Q
        denom=math.sin(phase)
        if abs(denom)<1e-12:
            p=sum(L*L for L in lengths)/(Q*Q)
        else:
            p=sum((math.sin(L*phase)/denom)**2 for L in lengths)/(Q*Q)
        ps.append(max(0.0,p))
    if abs(sum(ps)-1)>1e-8:raise ArithmeticError("Distribuzione non normalizzata")
    return tuple(ps)


def _spectrum(spec):
    Q,r=int(spec.get("Q",16)),int(spec.get("r",4))
    ps=probabilities(Q,r)
    left,right,bottom,top=.8,7.05,.9,3.95
    maximum=max(ps)*1.13
    out=_n(3.75,4.5,rf"Probabilità teoriche, $Q={Q}$ e $r={r}$",size=10)
    out+=_line(left,bottom,right,bottom,"Ink")+_line(left,bottom,left,top,"Ink")
    for y,p in enumerate(ps):
        if p<1e-10:continue
        x=left+(right-left)*y/max(1,Q-1);py=bottom+(top-bottom)*p/maximum
        out+=_line(x,bottom,x,py,"Quantum",f"line width={2 if Q<=32 else .65}pt")
    ticks=list(range(0,Q,max(1,Q//8))) if Q<=32 else [round(i*(Q-1)/4) for i in range(5)]
    for y in ticks:
        x=left+(right-left)*y/max(1,Q-1)
        out+=_n(x,bottom-.26,str(y),"Muted",7.5 if Q<=16 else 8)
    peak=max(ps)
    py=bottom+(top-bottom)*peak/maximum
    out+=_line(left,py,right,py,"Rule","dashed")+_n(left-.08,py,f"${peak:.3g}$","Muted",8,"east")
    out+=_n(.35,4.1,r"$P(y)$","Ink",9)+_n(7.05,.25,r"$y$","Ink",10)
    return out


def _peak(spec):
    Q,r,k=int(spec.get("Q",1024)),int(spec.get("r",6)),int(spec.get("k",1))
    ps=probabilities(Q,r);center=k*Q/r
    indices=list(range(max(0,math.floor(center)-4),min(Q,math.ceil(center)+5)))
    left,right,bottom,top=.8,7.05,.95,3.85
    maxp=max(ps[y] for y in indices)*1.12
    span=max(1,indices[-1]-indices[0])
    xx=lambda y:left+(right-left)*(y-indices[0])/span
    out=_n(3.75,4.5,rf"Centro ideale $kQ/r={center:.4g}$",size=10)
    out+=_line(left,bottom,right,bottom,"Ink")+_line(left,bottom,left,top,"Ink")
    for y in indices:
        x=xx(y);py=bottom+(top-bottom)*ps[y]/maxp
        out+=_line(x,bottom,x,py,"Quantum","line width=2pt")+_n(x,bottom-.28,str(y),"Muted",8)
    out+=_line(xx(center),bottom,xx(center),top,"Measure","dashed")
    out+=_n(.25,4.02,r"$P(y)$",size=9)+_n(7.05,.32,r"$y$",size=10)
    out+=_n(3.75,.2,r"Tratteggio: centro ideale",size=8.5)
    return out


def _fraction_line(spec):
    value=float(spec.get("value",171/1024));candidates=spec.get("candidates",[(1,5),(1,6)])
    vals=[float(a)/float(b) for a,b in candidates]+[value]
    lo,hi=min(vals),max(vals)
    margin=max((hi-lo)*.25,.005);lo-=margin;hi+=margin
    xx=lambda v:.8+5.9*(v-lo)/(hi-lo)
    out=_line(.6,2.6,6.95,2.6,"Ink")
    out+=_n(3.75,4.45,"Approssimazioni razionali",size=10)
    out+=_dot(xx(value),2.6,"Measure",.065)+_line(xx(value),2.65,xx(value),3.5,"Measure")
    out+=_n(min(max(xx(value),1.0),6.5),3.85,rf"$y/Q\simeq{value:.6f}$","Measure",9)
    for i,(a,b) in enumerate(candidates):
        v=a/b;x=xx(v);y=1.8 if i%2==0 else 1.2
        out+=_dot(x,2.6,"Quantum",.045)+_line(x,2.55,x,y+.22,"Quantum")
        out+=_n(x,y,rf"${a}/{b}\simeq{v:.6f}$","Quantum",9)
    out+=_n(3.75,.35,"La vicinanza sulla retta non certifica ancora il periodo.",size=9,width=7)
    return out


def _swap(x,ya,yb):
    out=_line(x,ya,x,yb,"Classical")
    for y in (ya,yb):out+=_line(x-.1,y-.1,x+.1,y+.1,"Classical")+_line(x-.1,y+.1,x+.1,y-.1,"Classical")
    return out


def _controlled(x,control,target,label):
    return _line(x,control,x,target,"Quantum")+_dot(x,control,"Quantum",.055)+_box(x,target,.5,.5,label,"Quantum",8)


def _qft2(spec):
    ytop,ybottom=3.25,1.9
    out=_n(3.75,4.45,"QFT a due qubit",size=10)
    for i,y in [(1,ytop),(0,ybottom)]:
        out+=_n(.45,y,rf"$x_{i}$",size=10)+_line(.85,y,6.8,y,"Ink")
    out+=_box(1.5,ytop,.5,.5,"$H$")+_controlled(3.1,ybottom,ytop,"$R_2$")
    out+=_box(4.55,ybottom,.5,.5,"$H$")+_swap(5.85,ytop,ybottom)
    out+=_n(3.75,.75,r"$R_2=\operatorname{diag}(1,i)$",size=10)
    out+=_n(3.75,.25,"Il filo alto rappresenta il bit più significativo.",size=9,width=7)
    return out


def _qft3(spec):
    ys=[3.65,2.5,1.35]
    out=_n(3.75,4.55,"QFT a tre qubit",size=10)
    for bit,y in zip([2,1,0],ys):out+=_n(.3,y,rf"$x_{bit}$",size=9)+_line(.65,y,7.1,y,"Ink")
    out+=_box(1.0,ys[0],.45,.45,"$H$",size=8)
    out+=_controlled(1.85,ys[1],ys[0],"$R_2$")
    out+=_controlled(2.7,ys[2],ys[0],"$R_3$")
    out+=_box(3.55,ys[1],.45,.45,"$H$",size=8)
    out+=_controlled(4.4,ys[2],ys[1],"$R_2$")
    out+=_box(5.25,ys[2],.45,.45,"$H$",size=8)
    out+=_swap(6.35,ys[0],ys[2])
    out+=_n(3.75,.35,r"$R_j=\operatorname{diag}(1,e^{2\pi i/2^j})$",size=10)
    return out


def _modular(spec):
    ys=[3.95,3.05,2.15,1.05]
    out=""
    for bit,y in zip([2,1,0],ys[:3]):out+=_n(.4,y,rf"$x_{bit}$",size=9)+_line(.8,y,7.1,y,"Ink")
    out+=_n(.4,ys[3],r"$\ket1$",size=10)+_line(.8,ys[3],7.1,ys[3],"Ink")
    for x,y,exponent in [(1.8,ys[2],1),(3.8,ys[1],2),(5.8,ys[0],4)]:
        out+=_line(x,y,x,ys[3],"Quantum")+_dot(x,y)
        out+=_box(x,ys[3],1.5,.6,rf"$\times a^{exponent}$",size=9)
    out+=_n(3.75,4.55,"Moltiplicazioni controllate modulo $N$",size=10)
    out+=_n(3.75,.25,r"$a^{x_0}\,a^{2x_1}\,a^{4x_2}=a^x$",size=10)
    return out


def _factor(spec):
    N,z=int(spec.get("N",21)),int(spec.get("z",8))
    out=_n(3.75,4.35,rf"${z}^2-1=({z}-1)({z}+1)$",size=12)
    out+=_box(1.8,2.85,2.1,.8,rf"${z-1}$","Quantum",13)+_box(5.7,2.85,2.1,.8,rf"${z+1}$","Quantum",13)
    out+=_arrow(1.8,2.4,1.8,1.55,"Classical")+_arrow(5.7,2.4,5.7,1.55,"Classical")
    out+=_n(1.8,1.15,rf"$\gcd({z-1},{N})={math.gcd(z-1,N)}$","Classical",11)
    out+=_n(5.7,1.15,rf"$\gcd({z+1},{N})={math.gcd(z+1,N)}$","Classical",11)
    out+=_n(3.75,.3,rf"${N}\mid({z*z-1})$",size=11)
    return out


def _algorithm(spec):
    # Schema verticale: ogni scatola indica un registro di lavoro o un blocco.
    items=[(4.25,"Scelta di $a$ e MCD", "Classical"),(3.3,"Ricerca quantistica del periodo", "Quantum"),(2.35,"Frazioni continue e verifica", "Classical"),(1.4,r"Due MCD: $\gcd(a^{R/2}\pm1,N)$", "Classical")]
    out=""
    for y,t,col in items:out+=_box(3.75,y,5.4,.58,t,col,9)
    for j in range(len(items)-1):out+=_arrow(3.75,items[j][0]-.3,3.75,items[j+1][0]+.32,"Muted")
    out+=_n(3.75,.45,"I controlli decidono se accettare, ripetere o cambiare base.",size=9,width=7)
    return out


def _simon(spec):
    s=5
    pairs=[(x,x^s) for x in range(8) if x<(x^s)]
    out=_n(3.75,4.55,r"Stringa nascosta $s=101$",size=10)
    out+=_n(1.2,4.0,"$x$","Muted",8)+_n(4.0,4.0,"$y$","Muted",8)+_n(6.0,4.0,"$f(x)=f(y)$","Muted",8)
    for i,(x,y) in enumerate(pairs):
        yy=3.5-i*.75
        out+=_n(1.2,yy,f"${x:03b}$","Quantum",11)+_n(4.0,yy,f"${y:03b}$","Quantum",11)
        out+=_line(1.8,yy,3.45,yy,"Classical")
        out+=_n(6.0,yy,rf"${chr(65+i)}$","Classical",10)
    out+=_n(3.75,.3,r"In ogni riga: $y=x\oplus101$ e $f(x)=f(y)$.",size=9)
    return out


RENDERERS={
    "divisors":_divisors,"clock":_clock,"mapping":_mapping,"powers":_powers,
    "rsa":_rsa,"binary":_binary,"registers":_registers,"progression":_progression,
    "phasors":_phasors,"unit_circle":_unit_circle,"spectrum":_spectrum,"peak":_peak,
    "fraction_line":_fraction_line,"qft2":_qft2,"qft3":_qft3,"modular":_modular,
    "factor":_factor,"algorithm":_algorithm,"simon":_simon,
}


def render(spec):
    """Restituisce un tikzpicture di 7,5 × 4,8 cm; spec è il dizionario figura."""
    if not spec:return ""
    kind=spec["kind"]
    if kind not in RENDERERS:raise ValueError(f"Figura sconosciuta: {kind}")
    return _begin()+RENDERERS[kind](spec)+r"\end{tikzpicture}"+"\n"


def self_check():
    """Controlli riproducibili senza dipendenze esterne."""
    import cmath
    for Q,r in [(4,2),(16,4),(32,6),(1024,6)]:
        ps=probabilities(Q,r)
        assert abs(sum(ps)-1)<1e-8
        assert min(ps)>=0
    ps=probabilities(16,4)
    assert all(abs(p-(.25 if y%4==0 else 0))<1e-12 for y,p in enumerate(ps))
    for Q,r in [(16,4),(32,6)]:
        for y in range(Q):
            direct=sum(abs(sum(cmath.exp(2j*math.pi*x*y/Q) for x in range(s,Q,r)))**2 for s in range(r))/(Q*Q)
            assert abs(direct-probabilities(Q,r)[y])<1e-12
    for kind in RENDERERS:
        code=render(dict(kind=kind))
        assert code.count(r"\begin{tikzpicture}")==1 and code.count(r"\end{tikzpicture}")==1
    return {"figure":len(RENDERERS),"distribuzioni_verificate":4,"confronto_somme_dirette":True}


if __name__=="__main__":
    print(self_check())
