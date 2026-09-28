from pathlib import Path
import os,subprocess,time,sys
root=Path(__file__).resolve().parent
out=root/'build';out.mkdir(exist_ok=True)
env=os.environ.copy();cache=str(root.parent/'texcache')
if Path(cache,'pdflatex.fmt').exists():
 env.update(TEXMFDBS='',TEXMF='/usr/share/texlive/texmf-dist',TEXFORMATS=cache,TEXFONTMAPS=cache+':/usr/share/texlive/texmf-dist/fonts/map//',TEXMFVAR=cache,TEXMFCONFIG=cache)
for i in range(1,int(sys.argv[1]) + 1 if len(sys.argv)>1 else 3):
 t=time.monotonic();log=out/f'passaggio_{i}.txt'
 with log.open('w') as f:
  r=subprocess.run(['pdflatex','-interaction=nonstopmode','-halt-on-error','-output-directory='+str(out),'Q0_fondamenti.tex'],cwd=root,env=env,stdout=f,stderr=subprocess.STDOUT)
 print(f'Passaggio {i}: codice {r.returncode}, durata {time.monotonic()-t:.1f}s',flush=True)
 if r.returncode:
  print(log.read_text()[-3000:]);raise SystemExit(r.returncode)
