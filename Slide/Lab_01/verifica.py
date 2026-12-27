"""Verifica dei listati NumPy di LAB 01 e della corrispondenza IT/EN.
Da repository: python Slide/Lab_01/verifica.py (richiede NumPy).
Non esegue shell, Qiskit o Q#; gli output originali sono trascrizioni storiche.
"""
from pathlib import Path
import re
import contextlib
import io
import numpy as np
ROOT=Path(__file__).resolve().parents[2]
def load(name):
    return (ROOT/'Sorgenti'/name).read_text(encoding='utf-8')
it=load('Lab_01.tex'); en=load('Lab_01_en.tex')
pattern=r'\\begin\{lstlisting\}\[([^\]]+)\]\n(.*?)\n\\end\{lstlisting\}'
blocks=re.findall(pattern,it,re.S)
assert blocks==re.findall(pattern,en,re.S), 'Listati o output divergenti'
ids=lambda s:re.findall(r'\\begin\{frame\}\[(?:fragile,)?label=([^\]]+)\]',s)
assert ids(it)==ids(en) and len(ids(it))==98 and len(set(ids(it)))==98
# Execute snippets using their original order and shared state. Exclude only SDK-dependent blocks.
ns={}; count=0; skip=0; buf=io.StringIO()
with contextlib.redirect_stdout(buf):
    for options,code in blocks:
        if 'style=pythoncourse' not in options:continue
        if 'import sys, platform' in code or 'QuantumCircuit' in code or 'qiskit' in code.lower():
            if code.startswith('# NumPy: tutto esplicito'):
                code=code.split('# Qiskit:')[0]
            else:skip+=1; continue
        exec(compile(code,'<LAB 01 NumPy>','exec'),ns);count+=1
# Independent checks of the analytic values and qualifications.
H=np.array([[1,1],[1,-1]])/np.sqrt(2); Z=np.diag([1,-1]); X=np.array([[0,1],[1,0]])
z=np.array([1,0]); plus=H@z
assert np.allclose(H@H,np.eye(2)) and np.allclose(H@Z@H,X)
assert np.allclose(abs(H@np.array([.6,.8]))**2,[.98,.02])
for phi in np.linspace(0,2*np.pi,129):
    R=np.diag([np.exp(-1j*phi/2),np.exp(1j*phi/2)])
    assert np.allclose(abs(H@R@plus)**2,[np.cos(phi/2)**2,np.sin(phi/2)**2])
    for gamma in [0,.5,1]:
        p=.5*(1+gamma*np.cos(phi)); assert -1e-12<=p<=1+1e-12
rho=np.outer(plus,plus); mix=np.eye(2)/2
assert np.allclose(np.diag(rho),np.diag(mix))
assert np.allclose(np.diag(H@rho@H),[1,0]); assert np.allclose(np.diag(H@mix@H),[.5,.5])
U=(np.eye(2)+1j*X)/np.sqrt(2)
assert np.allclose(U.conj().T@U,np.eye(2)) and np.allclose(U@U,1j*X)
assert np.isclose(9*.25/.02**2,5625) and np.isclose(1-1/np.sqrt(2),.2928932188134524)
print(f'NumPy {np.__version__}; {count} blocchi Python eseguiti; {skip} blocchi SDK esclusi; {len(blocks)} listati/trascrizioni identici tra IT ed EN; 98 frame corrispondenti. Controlli analitici superati.')
print('Qiskit, Q#, installazione e compilatore C++ non eseguiti.')
