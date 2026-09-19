"""Controlli del PDF e della navigazione, basati sull'inventario delle slide."""
from pathlib import Path
import fitz,json,re,sys
from PIL import Image,ImageDraw
root=Path(__file__).resolve().parent
pdf=Path(sys.argv[1]) if len(sys.argv)>1 else root/'build/Q0_Circuiti_quantistici.pdf'
if not pdf.exists():pdf=root.parent/'presentazione/Modulo_03_Circuiti_quantistici.pdf'
inventory=root/'inventario.json'
if not inventory.exists():inventory=root.parent/'sorgenti/inventario.json'
inv=json.loads(inventory.read_text());d=fitz.open(pdf);names=d.resolve_names()
q=root/'qa';q.mkdir(exist_ok=True)
links=[];bad=[];out=[];navbad=[];navigation_checks=0
for i,p in enumerate(d):
 for l in p.get_links():
  links.append(l)
  if l.get('nameddest'):
   dest=l['nameddest']
   if dest not in names or l.get('page')!=names[dest]['page']:
    bad.append({'pagina':i+1,'destinazione':dest,'pagina_destinazione':l.get('page')})
  elif l['kind']==fitz.LINK_GOTO and not 0<=l.get('page',-1)<len(d):
   bad.append({'pagina':i+1,'pagina_destinazione':l.get('page')})
 for b in p.get_text('dict')['blocks']:
  for ln in b.get('lines',[]):
   for s in ln['spans']:
    x0,y0,x1,y1=s['bbox']
    if x0<-.5 or y0<-.5 or x1>p.rect.width+.5 or y1>p.rect.height+.5:out.append((i+1,s['text'],s['bbox']))
expected_names=['frontespizio','indice']+[f'parte{i}' for i in range(1,4)]+[f'indiceparte{i}' for i in range(1,4)]+[f"sezione{c['n']}" for c in inv['sections']]
missing=[n for n in expected_names if n not in names]
# The intent is inferred from the document's hierarchy, independently of TeX counters.
# Each part cover and its index belong to their own part, before its first section.
context={'prev':0,'next':1,'cover':'frontespizio','part':1}
page_contexts=[dict(context),dict(context)]
page_frames=[{'type':'front','title':'Copertina'},{'type':'index','title':'Indice'}]
for f in inv['frames']:
 if f['type']=='part':
  first=min(c['n'] for c in inv['sections'] if c['part']==f['n'])
  context={'prev':first-1,'next':first,'cover':f"parte{f['n']}",'part':f['n']}
  page_contexts.extend([dict(context),dict(context)])
  page_frames.extend([f,{'type':'partindex','title':f['title']}])
 else:
  if f['type']=='section':
   n=f['n'];context={'prev':n-1,'next':n+1 if n<len(inv['sections']) else 0,'cover':f'sezione{n}','part':f['part']}
  page_contexts.append(dict(context));page_frames.append(f)
assert len(page_contexts)==len(d),(len(page_contexts),len(d))
for i,(p,c) in enumerate(zip(d,page_contexts)):
 footer=sorted([l for l in p.get_links() if l['from'].y0>p.rect.height-13],key=lambda l:l['from'].x0)
 central=[l for l in footer if .25*p.rect.width<(l['from'].x0+l['from'].x1)/2<.8*p.rect.width]
 expected=([f"sezione{c['prev']}"] if c['prev'] else [])+['indice',f"indiceparte{c['part']}",c['cover']]+([f"sezione{c['next']}"] if c['next'] else [])
 actual=[l.get('nameddest') for l in central]
 navigation_checks+=len(expected)
 if actual!=expected:navbad.append({'pagina':i+1,'attesi':expected,'effettivi':actual})
 arrows=[l for l in footer if l['from'].x0>.8*p.rect.width]
 expected_pages=[max(0,i-1),min(len(d)-1,i+1)]
 if [l.get('page') for l in arrows]!=expected_pages:navbad.append({'pagina':i+1,'frecce_attese':expected_pages,'frecce_effettive':[l.get('page') for l in arrows]})
 navigation_checks+=2
nexamples=sum(f['type']=='slide' and (f['title'].startswith('Esempio') or f['title'].startswith('Passo')) for f in inv['frames'])
log=root/'build/Q0_Circuiti_quantistici.log'
overfull=re.findall(r'Overfull .*(?:\n[^\n]*)?',log.read_text(errors='replace')) if log.exists() else []
report={'pagine':len(d),'slide_contenuto':sum(f['type']=='slide' for f in inv['frames']),'sezioni':len(inv['sections']),'segnalibri':len(d.get_toc()),'collegamenti':len(links),'collegamenti_errati':bad,'controlli_navigazione_semantica':navigation_checks,'errori_navigazione_semantica':navbad,'destinazioni_mancanti':missing,'testo_fuori_pagina':out,'riquadri_oltre_margine_latex':overfull,'slide_esempi_e_passaggi_finali':nexamples,'figure_raster':sum(len(p.get_images()) for p in d)}
(root/'verifica_pdf.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(json.dumps(report,ensure_ascii=False))
# Tutte le pagine sono renderizzate in schede per la revisione visiva.
for start in range(0,len(d),9):
 sheet=Image.new('RGB',(2100,1230),'#c8cdd0');dr=ImageDraw.Draw(sheet)
 for j in range(min(9,len(d)-start)):
  n=start+j;pix=d[n].get_pixmap(matrix=fitz.Matrix(1.5,1.5))
  im=Image.frombytes('RGB',[pix.width,pix.height],pix.samples)
  im.thumbnail((690,388));x=(j%3)*700;y=(j//3)*410
  sheet.paste(im,(x+4,y+19));dr.text((x+7,y+2),str(n+1),fill='black')
 sheet.save(q/f'scheda_{start//9+1:02}.jpg',quality=93)
(root/'qa/pagine.json').write_text(json.dumps([{'pagina':i+1,'titolo':f['title']} for i,f in enumerate(page_frames)],ensure_ascii=False,indent=2))

assert not (bad or navbad or missing or out or overfull), "Il controllo del PDF ha rilevato problemi."
