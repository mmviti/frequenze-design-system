# Terra per S.mappa: ritaglia e semplifica la terra di Natural Earth 10m (pubblico dominio) sull'estensione di una mappa.
# Uso: scarica ne_10m_land.geojson (github.com/nvkelso/natural-earth-vector, cartella geojson) come land.geojson, poi
#   python3 strumenti/terra.py lon0 lon1 lat0 lat1 tolleranza > tracciato.txt   (tolleranza in gradi, es. 0.0005)
# Il tracciato è nel riquadro 600×440 di S.mappa; va in storie/<genere>/terra.js come FQ.terra['<genere>'].
import json,sys
from shapely.geometry import shape,box,mapping
lon0,lon1,lat0,lat1=map(float,sys.argv[1:5]);tol=float(sys.argv[5])
B=box(lon0,lat0,lon1,lat1)
g=json.load(open('land.geojson'))
parts=[]
for f in g['features']:
  s=shape(f['geometry'])
  if s.intersects(B): parts.append(s.intersection(B))
from shapely.ops import unary_union
u=unary_union(parts).simplify(tol)
W,H=600,440
def px(x,y): return ((x-lon0)/(lon1-lon0)*W,(lat1-y)/(lat1-lat0)*H)
d=[]
polys=[u] if u.geom_type=='Polygon' else list(u.geoms)
for p in polys:
  for ring in [p.exterior,*p.interiors]:
    pts=[px(*c) for c in ring.coords]
    if len(pts)<4: continue
    d.append('M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in pts)+'Z')
print(''.join(d))
