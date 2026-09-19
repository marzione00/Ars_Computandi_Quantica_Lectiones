from pathlib import Path
import json
from figure_circuiti import *
from figure_didattiche import *
ROOT=Path(__file__).parent
frames=[];sections=[];parts=[];part_id=0;section_id=0
def part(n,title,subtitle,fig):
    global part_id
    part_id=n;parts.append(dict(n=n,title=title,subtitle=subtitle,fig=fig));frames.append(dict(type='part',**parts[-1]))
def section(title,subtitle,fig):
    global section_id
    section_id+=1;sections.append(dict(n=section_id,title=title,subtitle=subtitle,fig=fig,part=part_id));frames.append(dict(type='section',**sections[-1]))
def s(title,body,fig,caption='',key=None,wide=False):
    frames.append(dict(type='slide',title=title,body=body,fig=fig,caption=caption,key=key or f'c{len(frames):03}',part=part_id,section=section_id,wide=wide))
def eq(t):return '\\['+t+'\\]'
def p(t):return t+'\n\n'
def run(limit=12):
    for n in range(1,limit+1):exec((ROOT/f'sezione_{n:02}.py').read_text(),globals())
    out=[r'\documentclass[12pt,t,aspectratio=169]{beamer}',r'\input{common/preambolo_slide}',r'\input{stile_circuiti}',r'\usepackage{quantikz}',r'\tikzset{operator/.append style={draw=pianoFisico,fill=corsoAzzurroChiaro!55}}',r'\begin{document}',r'\CopertinaGenerale']
    out.append(r'\begin{frame}[label=indice]\frametitle{Il percorso del modulo}\vspace{.2cm}')
    for a in parts:out.append(r'\par\bigskip{\large\color{corsoRosso}\hyperlink{parte'+str(a['n'])+'}{'+a['title']+r'}}\par\medskip '+a['subtitle'])
    out.append(r'\vfill\small I titoli e i comandi a piè di pagina consentono di percorrere il documento.\end{frame}')
    chunks={1:[],2:[],3:[]}
    for f in frames:
        target=chunks[f.get('part',f.get('n',1))]
        if f['type']=='part':
            cc=[c for c in sections if c['part']==f['n']];first=cc[0]['n']
            target.extend([rf'\def\ParteCorrente{{{f["n"]}}}',rf'\NavContesto{{{first-1}}}{{{first}}}{{parte{f["n"]}}}',rf'\def\insertsectionhead{{{f["title"]}}}',rf'\CopertinaParte{{{f["n"]}}}{{{f["title"]}}}{{{f["subtitle"]}}}{{{f["fig"]}}}'])
            target.append(r'\begin{frame}[label=indiceparte'+str(f['n'])+r']\frametitle{Le sezioni della parte '+str(f['n'])+r'}\vspace{.4cm}\begin{columns}[T,onlytextwidth]')
            mid=(len(cc)+1)//2
            for subset in [cc[:mid],cc[mid:]]:
                target.append(r'\begin{column}{.48\textwidth}')
                for c in subset:target.append(rf'\IndiceVoce{{{c["n"]}}}{{{c["title"]}}}')
                target.append(r'\end{column}')
            target.append(r'\end{columns}\end{frame}')
        elif f['type']=='section':
            nxt=f['n']+1 if f['n']<len(sections) else 0
            target.extend([rf'\NavContesto{{{f["n"]-1}}}{{{nxt}}}{{sezione{f["n"]}}}',rf'\section{{{f["title"]}}}',rf'\CopertinaSezione{{{f["n"]}}}{{{f["title"]}}}{{{f["subtitle"]}}}{{{f["fig"]}}}'])
        else:
            macro='Panorama' if f['wide'] else 'Lezione'
            target.append('\\'+macro+'{'+f['key']+'}{'+f['title']+'}{'+f['body']+'}{'+f['fig']+'}{'+f['caption']+'}')
    for n,lines in chunks.items():
        (ROOT/f'parte_{n}.tex').write_text('\n'.join(lines));out.append(rf'\input{{parte_{n}}}')
    out.append(r'\end{document}');(ROOT/'Q0_Circuiti_quantistici.tex').write_text('\n'.join(out))
    (ROOT/'inventario.json').write_text(json.dumps({'parts':parts,'sections':sections,'frames':frames},ensure_ascii=False,indent=2))
    print('Sezioni:',len(sections),'contenuti:',sum(f['type']=='slide' for f in frames),'pagine:',len(frames)+len(parts)+2)
if __name__=='__main__':
    import sys
    run(int(sys.argv[1]) if len(sys.argv)>1 else 12)
