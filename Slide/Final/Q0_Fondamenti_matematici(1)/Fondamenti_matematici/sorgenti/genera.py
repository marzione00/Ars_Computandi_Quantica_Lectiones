from pathlib import Path
import json,re
from diagrammi import *
ROOT=Path(__file__).parent
chapters=[];parts=[];frames=[];current_part=0;current_section=0

def part(n,title,subtitle,fig):
 global current_part
 current_part=n
 parts.append({'n':n,'title':title,'subtitle':subtitle,'fig':fig})
 frames.append({'type':'part',**parts[-1]})
def section(title,subtitle,fig,key):
 global current_section
 current_section+=1
 c={'n':current_section,'title':title,'subtitle':subtitle,'fig':fig,'key':key,'part':current_part};chapters.append(c);frames.append({'type':'section',**c})
def slide(title,body,fig,caption='',key=None):
 frames.append({'type':'slide','title':title,'body':body,'fig':fig,'caption':caption,'key':key or f'slide{len(frames)}','part':current_part,'section':current_section})
def eq(s):return r'\['+s+r'\]'
def para(s):return s+'\n\n'
def note(s):return r'\medskip\textcolor{pianoFisico}{'+s+'}'
def run():
 exec((ROOT/'parte1.py').read_text(),globals());exec((ROOT/'parte2.py').read_text(),globals());exec((ROOT/'parte3.py').read_text(),globals())
 out=[r'\documentclass[12pt,t,aspectratio=169]{beamer}',r'\input{common/preambolo_slide}',r'\input{stile_matematica}',r'\begin{document}',r'\CopertinaGenerale']
 # The global overview precedes all teaching content.
 out.append(r'\begin{frame}[label=indice]\frametitle{Il percorso}')
 out.append(r'\vspace{.2cm}')
 for p in parts:out.append(r'\par\bigskip{\large\color{corsoRosso}\hyperlink{parte'+str(p['n'])+'}{'+p['title']+r'}}\par\medskip '+p['subtitle']+r'\par')
 out.append(r'\vfill{\small I titoli aprono le tre parti. Gli indici di parte consentono di raggiungere ogni sezione.}\end{frame}')
 files={1:[],2:[],3:[]};page=3;sec_first={}
 for f in frames:
  n=f.get('part',f.get('n',1));target=files.get(n,files[1])
  if f['type']=='part':
   target.extend([r'\def\ParteCorrente{'+str(f['n'])+'}',r'\def\insertsectionhead{'+f['title']+'}',r'\CopertinaParte{'+str(f['n'])+'}{'+f['title']+'}{'+f['subtitle']+'}{'+f['fig']+'}'])
   cc=[c for c in chapters if c['part']==f['n']]
   target.append(r'\begin{frame}[label=indiceparte'+str(f['n'])+r']\frametitle{'+f['title']+r': le sezioni}\vspace{.2cm}\begin{columns}[T,onlytextwidth]')
   cut=(len(cc)+1)//2
   for sub in [cc[:cut],cc[cut:]]:
    target.append(r'\begin{column}{.48\textwidth}')
    for c in sub:target.append(r'\IndiceVoce{'+str(c['n'])+'}{'+c['title']+'}')
    target.append(r'\end{column}')
   target.append(r'\end{columns}\end{frame}')
  elif f['type']=='section':
   target.extend([r'\section{'+f['title']+'}',r'\CopertinaSezione{'+str(f['n'])+'}{'+f['title']+'}{'+f['subtitle']+'}{'+f['fig']+'}'])
  else:target.append(r'\Lezione{'+f['key']+'}{'+f['title']+'}{'+f['body']+'}{'+f['fig']+'}{'+f['caption']+'}')
 for n,lines in files.items():
  (ROOT/f'parte_{n}.tex').write_text('\n'.join(lines))
  out.append(r'\input{parte_'+str(n)+'}')
 out.append(r'\end{document}')
 (ROOT/'Q0_fondamenti.tex').write_text('\n'.join(out))
 (ROOT/'inventario.json').write_text(json.dumps({'parts':[{k:v for k,v in p.items() if k!='fig'} for p in parts],'sections':[{k:v for k,v in p.items() if k!='fig'} for p in chapters],'slides':[{k:v for k,v in f.items() if k not in ['fig','body']} for f in frames]},ensure_ascii=False,indent=2))
 print('Sezioni:',len(chapters),'slide contenuto:',sum(f['type']=='slide' for f in frames),'frame totali:',len(frames)+len(parts)+2)
if __name__=='__main__':run()
