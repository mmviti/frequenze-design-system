# Tavole d'autore: prepara un'illustrazione SVG (es. fatta con Recraft) per le storie, leggera e divisa in parti animabili.
# Passi (docs: index.html#illustrazioni, «Tavole d'autore»):
#   1. PNG → SVG, solo se serve:  python3 strumenti/tavole.py vettorizza disegno.png disegno.svg "#f8ebd3,#fc6b9f,…"
#      (riduce i pixel alla tavolozza data, poi traccia con vtracer: pip install vtracer pillow numpy)
#   2. alleggerisci con svgo:     npx svgo@3 -p 0 --multipass disegno.svg -o leggero.svg   (coordinate intere su 1024: invisibile)
#   3. dividi in parti:           python3 strumenti/tavole.py parti storie/<genere>/tavole/tavole.json <nome> leggero.svg storie/<genere>/tavole/<nome>.svg
#      Le regole in tavole.json scelgono i tracciati per colore e per riquadro (coordinate 0–1024) e danno a ciascuno una
#      classe di movimento di base/v1/storia.css (t-ruota, t-ondeggia, t-galleggia, t-pulsa, t-respira, t-alza, t-luce, t-colore) con le sue
#      variabili (--o centro, --d durata, --r ritardo, --a ampiezza). Vince la prima regola che combacia; l'ordine dei
#      tracciati non cambia, quindi il disegno resta identico da fermo. "tc": quattro colori per t-colore, scritti nella tavola.
#      "tolleranza": 40 fa valere colori e tranne anche per le tinte vicine (distanza RGB), utile dopo «vettorizza».
#      "dividi": true (nella tavola, accanto a "regole") separa i pezzi staccati di uno stesso tracciato, così si muovono da soli.
#      "sopra": true (solo con "classe": null) porta in cima i tracciati presi, così le parti che girano gli passano sotto (il braccio del giradischi).
#      Una regola con "classe": null tiene ferme le parti che prende (es. il microfono davanti a fiamme che respirano).
#   4. prova:                     python3 strumenti/tavole.py prova … (come «parti») colora di rosso le parti scelte da ogni regola
# Dipende da svgpathtools (pip install svgpathtools).
import json,re,sys

def vettorizza(png,svg,tavolozza):
  from PIL import Image,ImageFilter
  import numpy as np,vtracer
  P=np.array([[int(c[i:i+2],16) for i in (1,3,5)] for c in tavolozza.split(',')],float)
  a=np.asarray(Image.open(png).convert('RGB'),float)
  i=((a[:,:,None,:]-P[None,None])**2).sum(-1).argmin(-1).astype('uint8')
  i=np.asarray(Image.fromarray(i).filter(ImageFilter.ModeFilter(3)))   # toglie i pixel isolati ai bordi
  Image.fromarray(P[i].astype('uint8')).save(svg+'.tmp.png')
  vtracer.Config(filter_speckle=4,color_precision=8,layer_difference=4,corner_threshold=60,length_threshold=4.0,
    max_iterations=10,splice_threshold=45,path_precision=1,mode='spline',hierarchical='stacked').convert_file(svg+'.tmp.png',svg)
  import os;os.remove(svg+'.tmp.png')

def simile(fill,colori,tol):   # tolleranza: distanza RGB entro cui un colore conta come uguale (vtracer sfuma i bordi in molte tinte vicine)
  if not fill:return False
  rgb=lambda c:[int(c[i:i+2],16) for i in (1,3,5)] if len(c)==7 else [int(c[i]*2,16) for i in (1,2,3)]
  f=rgb(fill.lower())
  return any(sum((a-b)**2 for a,b in zip(f,rgb(c.lower())))<=tol*tol for c in colori)

def dividi(tag):   # un tracciato con più pezzi staccati (vtracer unisce le forme dello stesso colore) diventa un tracciato per pezzo;
  from svgpathtools import parse_path   # i buchi (pezzi dentro il riquadro di un altro) restano col pezzo che li contiene
  d=re.search(r' d="([^"]+)"',tag)[1]
  try:pz=parse_path(d).continuous_subpaths();B=[p.bbox() for p in pz]
  except Exception:return tag
  if len(pz)<2:return tag
  dentro=lambda a,b:a[0]>=b[0] and a[1]<=b[1] and a[2]>=b[2] and a[3]<=b[3] and a!=b
  gr={}
  for i,b in enumerate(B):gr.setdefault(next((j for j,c in enumerate(B) if dentro(b,c)),i),[]).append(i)
  if len(gr)<2:return tag
  num=lambda t:re.sub(r'\d+\.\d+',lambda m:'%g'%round(float(m.group(0))),t)   # coordinate intere, come svgo
  return ''.join(tag.replace(d,num(' '.join(pz[i].d() for i in v))) for v in gr.values())

def parti(spec,nome,src,out,prova=False):
  from svgpathtools import parse_path
  T=json.load(open(spec))[nome];R=T['regole']
  s=open(src).read()
  if T.get('dividi'):s=re.sub(r'<path\b[^>]*/>',lambda m:dividi(m.group(0)),s)
  conta=[0]*len(R);sopra=[]
  def tocca(m):
    tag=m.group(0)
    fill=(re.search(r'fill="(#[0-9a-fA-F]{3,6})"',tag) or [None,''])[1].lower()
    d=re.search(r' d="([^"]+)"',tag)[1]
    try:x0,x1,y0,y1=parse_path(d).bbox()
    except Exception:return tag
    if x1-x0>=1000 and y1-y0>=1000:return tag   # il fondo non si muove
    for k,r in enumerate(R):
      if 'colori' in r and not simile(fill,r['colori'],r.get('tolleranza',0)):continue
      if 'tranne' in r and simile(fill,r['tranne'],r.get('tolleranza',0)):continue
      q=r.get('dentro')
      if q and not (x0>=q[0] and y0>=q[1] and x1<=q[2] and y1<=q[3]):continue
      c=r.get('centro')   # il centro del tracciato cade nel riquadro
      if c and not (c[0]<=(x0+x1)/2<=c[2] and c[1]<=(y0+y1)/2<=c[3]):continue
      if 'max' in r and max(x1-x0,y1-y0)>r['max']:continue
      if 'min' in r and max(x1-x0,y1-y0)<r['min']:continue
      conta[k]+=1
      if r.get('sopra') and not r['classe']:sopra.append(tag);return ''   # in cima: le parti che girano non ci passano sopra
      if not r['classe']:return tag   # classe null: la parte resta ferma (protegge un pezzo dalle regole che seguono)
      if prova:return re.sub(r'fill="[^"]+"','fill="%s"'%['#f00','#00f','#0a0','#f0f','#0cc','#fa0'][k%6],tag)
      st='--r:-%.1fs'%((conta[k]*2.399)%r['sfasa']) if r.get('sfasa') else ''   # ritardi sparsi: niente onda sincrona
      cl=r['classe']+(' v%d'%k if r.get('stile') else '')   # le variabili della regola stanno una volta sola nello <style> della tavola
      return tag.replace('<path','<path class="%s"%s'%(cl,' style="%s"'%st if st else ''),1)
    return tag
  s=re.sub(r'<path\b[^>]*/>',tocca,s)
  if sopra:s=s.replace('</svg>',''.join(sopra)+'</svg>')
  tc=json.load(open(spec))[nome].get('tc')   # i quattro colori di t-colore, se la tavola li usa
  css=('.tv-%s{%s}'%(nome,';'.join('--tc%d:%s'%(i+1,c) for i,c in enumerate(tc))) if tc and not prova else '')+''.join('.tv-%s .v%d{%s}'%(nome,k,r['stile']) for k,r in enumerate(R) if r.get('stile') and conta[k] and not prova)
  s=re.sub(r'<svg\b[^>]*>','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" preserveAspectRatio="xMidYMid slice" class="tv tv-%s" aria-hidden="true">'%nome+('<style>%s</style>'%css if css else ''),s,count=1)
  open(out,'w').write(s)
  for k,r in enumerate(R):print('%-12s %-12s %4d tracciati'%(nome,r['classe'] or 'ferma',conta[k]),file=sys.stderr)

if __name__=='__main__':
  a=sys.argv[1:]
  if a[0]=='vettorizza':vettorizza(*a[1:4])
  else:parti(*a[1:5],prova=a[0]=='prova')
