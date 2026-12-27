"""LAB 03. Controlli riproducibili dei listati QA14. Python 3.12 e un compilatore C++17."""
from pathlib import Path
import hashlib, re, os, sys, tempfile, subprocess, shutil, contextlib, io
from importlib.metadata import version
os.environ.setdefault("OMP_NUM_THREADS", "2")
os.environ.setdefault("QISKIT_PARALLEL", "FALSE")
import numpy as np
from scipy.linalg import expm
from scipy import constants as cst
from qdk import qsharp
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

HERE = Path(__file__).resolve().parent
if not __debug__:
    sys.exit("Eseguire senza -O per abilitare i controlli.")
HASH = "8f26f2b1097605c8e6d201423aeec468adc9dda962c880e6d78b22d10708ac32"
def leggi():
    base = HERE.parents[1] / "Sorgenti"
    files = [(base / f"Lab_03{s}.tex").read_text(encoding="utf-8") for s in ("","_en")]
    ids = [re.findall(r"\\begin\{frame\}\[(?:fragile,)?label=([^\]]+)\]",s) for s in files]
    assert ids[0] == ids[1] and len(ids[0]) == len(set(ids[0])) > 0
    def estrai(tex):
        groups = {}
        for n,code in re.findall(r"% QA14-BLOCK (\d+)\n\\begin\{lstlisting\}.*?\n(.*?)\n\\end\{lstlisting\}",tex,re.S):
            groups.setdefault(int(n),[]).append(code)
        assert list(groups) == list(range(63))
        return ["\n".join(parts) for parts in groups.values()]
    blocchi = [estrai(s) for s in files]
    assert blocchi[0] == blocchi[1]
    if hashlib.sha256("\n".join(blocchi[0]).encode()).hexdigest() != HASH:
        sys.exit("Testo dei listati diverso da QA14. Esecuzione annullata.")
    print(len(ids[0]),"pagine per lingua, 63 blocchi identici alla QA14.")
    return blocchi[0]

def cpp(b):
    compiler = os.environ.get("CXX","g++")
    if not shutil.which(compiler):
        sys.exit("Serve un compilatore C++17. Impostare CXX se necessario.")
    print(subprocess.check_output([compiler,"--version"],text=True).splitlines()[0])
    def compila(nome,source):
        src = Path(temp)/f"{nome}.cpp"
        src.write_text(source, encoding="utf-8")
        exe = Path(temp)/(nome+(".exe" if os.name=="nt" else ""))
        subprocess.run([compiler,"-std=c++17","-O2",str(src),"-o",str(exe)],check=True)
        return subprocess.check_output([str(exe)],text=True,timeout=90)
    with tempfile.TemporaryDirectory() as temp:
        result = compila("bit",b[0])
        print(result.strip())
        uni,zeri=map(int,re.findall(r"\d+",result))
        assert uni+zeri==10000 and abs(uni-2500)<6*np.sqrt(1875)
        code = r"""
#include <random>
#include <vector>
#include <cmath>
#include <complex>
#include <iostream>
#include <cassert>
#include <sstream>
#include <chrono>
#include <iomanip>
""" + b[2] + r"""
int main() {
    for(int n=10;n<=24;n+=2){
        std::vector<cd> v(std::size_t(1)<<n);
        v[0]=1.;
        auto start=std::chrono::steady_clock::now();
        for(int q=0;q<n;q++) applica_H(v,q);
        auto end=std::chrono::steady_clock::now();
        double attesa=1/std::sqrt(double(v.size()));
        for(cd a:v)assert(std::abs(a-attesa)<1e-12);
        std::cout << n << " qubit, " << v.size()*sizeof(cd)/1048576. << " MiB, "
                  << std::chrono::duration<double,std::milli>(end-start).count()<<" ms\n";
    }
""" + b[6] + r"""
    assert(registro[0]==1 && copia[0]==0);
    std::ostringstream s;
    auto save=std::cout.rdbuf(s.rdbuf());
""" + b[9] + r"""
    assert(s.str()=="1111111111"); s.str("");
""" + b[19] + r"""
    std::cout.rdbuf(save);
    assert(s.str()=="000010011110000010011110");
    std::mt19937 gen(1234); int N=200000,uni=0;
""" + b[16] + r"""
    assert(std::abs(uni/double(N)-0.5)<.01);
    std::cout<<"Miscela, P(1) = "<<uni/double(N)<<"\n";
    int selezionati=0,dopo_x=0,finale_piu=0;
    std::bernoulli_distribution meta(.5);
    for(int i=0;i<100000;++i){
""" + b[22] + r"""
    }
    assert(dopo_x>0 && finale_piu==dopo_x);
    std::cout<<"Modello non disturbante: "<<selezionati<<" "<<dopo_x<<" "<<finale_piu<<"\n";
}
"""
        print(compila("casi",code).strip())

def python_e_sdk(b):
    ns = dict(np=np, rng=np.random.default_rng(42), expm=expm)
    run=[]
    def esegui(i):
        with contextlib.redirect_stdout(io.StringIO()) as out:
            exec(compile(b[i],f"LAB 03, blocco {i}","exec"),ns)
        run.append(i)
        return out.getvalue()
    esegui(35); esegui(59)
    H,X,Y,Z,S,T=[ns[k] for k in "HXYZST"]
    I=np.eye(2,dtype=complex); pauli=[X,Y,Z]
    def n_sigma(n):
        return sum(a*p for a,p in zip(np.array(n)/np.linalg.norm(n),pauli))
    def proiettori(n):
        A=n_sigma(n)
        return (I+A)/2,(I-A)/2
    ns.update(I=I,sigma=pauli,nomi="xyz",n_sigma=n_sigma,proiettori=proiettori)
    esegui(4); esegui(25); esegui(27)
    for U in pauli+[H,S,T]:
        assert np.allclose(U.conj().T@U,I) and np.isclose(abs(np.linalg.det(U)),1)
    for i in range(3):
        a,bp,c=pauli[i],pauli[(i+1)%3],pauli[(i+2)%3]
        assert np.allclose(a@a,I) and np.allclose(a,a.conj().T) and np.isclose(np.trace(a),0)
        assert np.allclose(a@bp-bp@a,2j*c)
    for n in [[0,0,1],[1,0,0],[1,1,1]]:
        for angle in np.linspace(0,4*np.pi,41):
            assert np.allclose(ns["R_chiusa"](n,angle),ns["R_expm"](n,angle))
        for k in (1,2):assert np.allclose(ns["R_chiusa"](n,k*2*np.pi),(-1)**k*I)
    assert np.allclose(H,1j*ns["R_chiusa"]([1,0,1],np.pi))
    esegui(29)
    z=[0,0,1]; x=[1,0,0]
    zero=ns["ket0"]; misura=ns["misura"]
    assert misura(zero,z)[0]==1
    selected=[]
    for _ in range(10000):
        a,v=misura(zero,x)
        if a==1: selected.append(misura(v,z)[0])
    p=len(selected)/10000; q=np.mean(np.array(selected)==1)
    print("Stern-Gerlach P(+x|+z), P(+z|+z,+x):",p,q)
    assert abs(p-.5)<.04 and abs(q-.5)<.05
    for theta in np.deg2rad([0,30,60,90,120,180]):
        assert np.isclose(proiettori([np.sin(theta),0,np.cos(theta)])[0][0,0],np.cos(theta/2)**2)
    esegui(32)
    print("Campione con seme 7:",esegui(37).strip())
    assert abs(ns["phat"]-.5)<.015
    esegui(39)
    for k,v in ns["stati"].items():
        assert np.isclose(np.linalg.norm(v),1)
        for basis,U in [('Z',I),('X',H)]:
            assert np.allclose(abs(U@v)**2,np.eye(2)[int(k[1])] if k[0]==basis else [.5,.5])
    esegui(41); assert np.allclose(ns["p"],[.5,0,0,.5])
    basis_x=np.kron(H,H)
    bell_x=basis_x@np.array([1.,0.,0.,1.])/np.sqrt(2)
    mixed_x=basis_x@np.diag([.5,0,0,.5])@basis_x.conj().T
    assert np.allclose(abs(bell_x)**2,[.5,0,0,.5])
    assert np.allclose(np.diag(mixed_x),.25)
    esegui(43)
    assert np.isclose(ns["inner"](zero,H@zero),1/np.sqrt(2))
    esegui(45)
    for i,U in enumerate([I,X,Z,Z@X]):
        assert np.allclose(abs(ns["decodifica"](np.kron(U,I)@ns["Bell"]))**2,np.eye(4)[i])
    assert esegui(47).count("True")==4
    # Costruzione indipendente del circuito a tre qubit.
    state=np.kron(ns["psi"],ns["Bell"])
    after=np.kron(np.kron(H,I),I)@np.kron(ns["CNOT"],I)@state
    for j,w in enumerate(after.reshape(4,2)):
        assert np.isclose(np.vdot(w,w),.25)
        assert np.allclose(w*2,ns["blocchi"][f"{j:02b}"])
        fixed=[I,X,Z,X@Z][j]@(2*w)
        assert np.isclose(abs(np.vdot(ns["psi"],fixed)),1)
    for i in [49,54,55,56,58,60,61,62]:esegui(i)
    for theta in np.linspace(0,2*np.pi,17):
        for axis,A in zip("xyz",pauli):
            assert np.allclose(ns["R"+axis](theta),expm(-.5j*theta*A))
    assert len(set(run))==21
    qsharp.init()
    qsharp.eval(b[11])
    letture=qsharp.run("DieciLetture()",shots=200)
    assert all(v in ["0"*10,"1"*10] for v in letture)
    qsharp.eval("""operation ProvaDeutsch(a : Bool, b : Bool) : Result {
        use q = Qubit();
        H(q);
        if a != b { Z(q); }
        H(q);
        return MResetZ(q);
    }""")
    sim=AerSimulator()
    for f in ns["funzioni"].values():
        a,bv=f(0),f(1); bit=a^bv
        U=ns["deutsch_oracle"](f)
        assert np.allclose(U.conj().T@U,np.eye(4))
        assert np.allclose(ns["deutsch"](f),np.eye(2)[bit])
        for name in ("Ufase","oracolo"):
            assert np.allclose(abs(H@ns[name](a,bv)@H@zero)**2,np.eye(2)[bit])
        qc=QuantumCircuit(1,1); qc.h(0)
        if bit:qc.z(0)
        qc.h(0); qc.measure(0,0)
        assert sim.run(transpile(qc,sim),shots=2048,seed_simulator=42).result().get_counts()=={str(bit):2048}
        res=qsharp.run(f"ProvaDeutsch({str(bool(a)).lower()}, {str(bool(bv)).lower()})",shots=200)
        assert all(str(t)==("One" if bit else "Zero") for t in res)
    print("21 listati Python, letture Q#, 4 casi di Deutsch nei tre ambienti: OK")

def fisica():
    h,c,k=cst.h,cst.c,cst.k
    sigma=2*np.pi**5*k**4/(15*c*c*h**3)
    assert np.isclose(sigma,cst.sigma,rtol=1e-8,atol=0)
    assert np.isclose(4*np.pi*6.957e8**2*sigma*5772**4,3.828e26,rtol=1e-5)
    assert np.allclose(cst.Wien*1e9/np.array([3000,4000,5000,5772]),[965.9,724.4,579.6,502.0],atol=.06)
    x=h*c/(np.array([1.,10.,100.,1000.])*1e-6*k*5000)
    assert np.allclose(np.expm1(x)/x,[5.828127,1.158731,1.014527,1.001440],atol=.000001)
    x=h*np.array([1e12,6e13,5e14,5e14])/(k*np.array([300,300,300,6000]))
    assert np.allclose(x/np.expm1(x),[.922144,.000651,0,.074666],atol=.000001)
    for E,m,target in [(54,cst.m_e,166.9),(.0388,cst.m_n,145.2),(50000,cst.m_e,5.48)]:
        assert np.isclose(h/np.sqrt(2*m*E*cst.e)*1e12,target,atol=.05)
    energy=50000*cst.e
    assert round(h*c/np.sqrt(energy*(energy+2*cst.m_e*c**2))*1e12,2)==5.36
    for m,serie in enumerate([[121.5,102.5,97.2,94.9],[656.1,486.,433.9,410.1],[1874.6,1281.5,1093.5,1004.7]],1):
        n=np.arange(m+1,m+5)
        assert np.allclose(1e9/(cst.Rydberg*(1/m**2-1/n**2)),serie,atol=.06)
    assert round((6.64217e-34/h-1)*100,2)==.24
    print("Relazioni fisiche e arrotondamenti selezionati: OK")

if __name__=="__main__":
    print(sys.version.split()[0],*(f"{p} {version(p)}" for p in ["numpy","scipy","qiskit","qiskit-aer","qdk"]))
    b=leggi()
    cpp(b)
    python_e_sdk(b)
    fisica()

