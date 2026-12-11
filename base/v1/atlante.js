/* Frequenze · base comune v1 · componenti dell'atlante e della home: FQ.viste, FQ.asse, FQ.globo, FQ.copertina, FQ.scaffale, FQ.onde.
   Nessuna libreria: il mappamondo è una proiezione ortografica disegnata su canvas, con le terre a punti come la mappa.
   Documentazione: https://design.frequenze.net/#viste e #globo */
(function(){
const FQ=window.FQ=window.FQ||{};
const RID=matchMedia('(prefers-reduced-motion: reduce)');

/* FQ.viste(el, cambia): el contiene <button data-vista="..."> ; gestisce aria-pressed e frecce da tastiera */
FQ.viste=function(el,cambia){
 const bs=[...el.querySelectorAll('[data-vista]')];
 const usa=(v,muovi)=>{bs.forEach(b=>{const on=b.dataset.vista===v;b.setAttribute('aria-pressed',on);b.tabIndex=on?0:-1;if(on&&muovi)b.focus()});cambia&&cambia(v)};
 el.addEventListener('click',e=>{const b=e.target.closest('[data-vista]');if(b&&!b.disabled)usa(b.dataset.vista)});
 el.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();
  const ok=bs.filter(b=>!b.disabled),i=ok.indexOf(document.activeElement);usa(ok[(i+d+ok.length)%ok.length].dataset.vista,1)});
 const v0=(bs.find(b=>b.getAttribute('aria-pressed')==='true')||bs[0]).dataset.vista;bs.forEach(b=>b.tabIndex=b.dataset.vista===v0?0:-1);
 return {usa:v=>usa(v),vista:()=>(bs.find(b=>b.getAttribute('aria-pressed')==='true')||{}).dataset?.vista};
};

/* FQ.asse(el, {da, a, valore, segnali(d), cambia(d), oggi, etichetta})
   la scala dei decenni: da/a = primo e ultimo decennio (1950, 2020); valore = decennio acceso;
   segnali(d) = generi del decennio d: [{st:'live'|'wip'|'todo', c:'#colore', peso:0..1, nome}]
   (peso = parte del decennio in cui il genere suona); cambia(d) quando si sintonizza un altro decennio;
   oggi = anno della tacca «oggi» (predefinito: l'anno in corso; false la toglie).
   ritorna {imposta(d, silenzio), valore(), aggiorna()} */
FQ.asse=function(el,o={}){
 const da=o.da||1950,a=o.a||2020,D=[];for(let d=da;d<=a;d+=10)D.push(d);
 const N=D.length,sg=o.segnali||(()=>[]),k=d=>'’'+String(d).slice(2);
 let v=D.includes(o.valore)?o.valore:D[N-1];
 el.classList.add('fq-asse');
 el.innerHTML='<div class="fq-asse-lettura" aria-hidden="true"><b></b><span></span><small></small></div>'+
  '<div class="fq-asse-scala" tabindex="0" role="slider" aria-label="'+(o.etichetta||'Decennio')+'" aria-valuemin="'+da+'" aria-valuemax="'+a+'">'+
  D.map(d=>'<div class="fq-asse-dec" data-d="'+d+'"><span class="fq-asse-eq"></span><span class="fq-asse-righello"></span><span class="fq-asse-binario"></span><span class="fq-asse-lab">'+k(d)+'</span></div>').join('')+
  '<div class="fq-asse-ago"></div></div>';
 const sc=el.querySelector('.fq-asse-scala'),ago=el.querySelector('.fq-asse-ago'),cols=[...el.querySelectorAll('.fq-asse-dec')];
 const oggi=o.oggi===false?null:(o.oggi||new Date().getFullYear());
 if(oggi&&oggi>=da&&oggi<a+10){const t=document.createElement('div');t.className='fq-asse-oggi';t.style.left=((oggi-da)/(N*10)*100).toFixed(2)+'%';sc.insertBefore(t,ago)}
 const conta=L=>{const n=L.filter(g=>g.st==='live').length,w=L.filter(g=>g.st!=='live').length;
  return !L.length?'frequenza libera':(n?n+' in onda':'')+(n&&w?' · ':'')+(w?w+' in arrivo':'')};
 const aggiorna=()=>cols.forEach((c,i)=>{const L=sg(D[i]);
  c.querySelector('.fq-asse-eq').innerHTML=L.map(g=>'<i class="'+(g.st==='live'?'live':g.st==='wip'?'wip':'todo')+'" style="height:'+Math.round(25+75*Math.max(0,Math.min(1,g.peso??1)))+'%'+(g.c&&g.st==='live'?';--c:'+g.c:'')+'"'+(g.nome?' title="'+String(g.nome).replace(/"/g,'&quot;')+'"':'')+'></i>').join('')});
 const x=d=>((D.indexOf(d)+.5)/N*100)+'%';
 const mostra=()=>{const L=sg(v);ago.style.left=x(v);cols.forEach(c=>c.classList.toggle('on',+c.dataset.d===v));
  el.querySelector('.fq-asse-lettura b').textContent=k(v);el.querySelector('.fq-asse-lettura span').textContent='anni '+v;el.querySelector('.fq-asse-lettura small').textContent=conta(L);
  sc.setAttribute('aria-valuenow',v);sc.setAttribute('aria-valuetext','anni '+v+': '+(L.length?L.map(g=>g.nome).filter(Boolean).join(', ')||conta(L):'nessun genere'))};
 const imposta=(d,silenzio)=>{if(!D.includes(d))return;const cambiato=d!==v;v=d;mostra();if(cambiato&&!silenzio&&o.cambia)o.cambia(d)};
 const da_x=cx=>{const r=sc.getBoundingClientRect();return D[Math.max(0,Math.min(N-1,Math.floor((cx-r.left)/r.width*N)))]};
 sc.addEventListener('pointerdown',e=>{sc.setPointerCapture(e.pointerId);sc.classList.add('tira');imposta(da_x(e.clientX))});
 sc.addEventListener('pointermove',e=>{if(!sc.classList.contains('tira'))return;const r=sc.getBoundingClientRect();
  ago.style.left=Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100))+'%';const d=da_x(e.clientX);if(d!==v)imposta(d)});
 const fine=()=>{sc.classList.remove('tira');ago.style.left=x(v)};sc.addEventListener('pointerup',fine);sc.addEventListener('pointercancel',fine);
 sc.addEventListener('keydown',e=>{const i=D.indexOf(v),j={ArrowRight:i+1,ArrowUp:i+1,PageUp:i+1,ArrowLeft:i-1,ArrowDown:i-1,PageDown:i-1,Home:0,End:N-1}[e.key];
  if(j===undefined)return;e.preventDefault();imposta(D[Math.max(0,Math.min(N-1,j))])});
 aggiorna();mostra();
 return {imposta,valore:()=>v,aggiorna:()=>{aggiorna();mostra()}};
};

/* terre: griglia di 2° (88 righe da 86°N, 180 colonne da 179°W), un bit per cella, da Natural Earth 110m */
const LAND='AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg/3P/XwAAAAAAAAAAAAAAAAAAAAAAwPv3//8fAMAPAAAA8AAAAAAAAAAAAISC5////wAAJgAAAAAAAAAAAAAAAACymQEA//8PAAAAAHAAoH8AGAAAAAAA8AAIAMD//wAAAABgAOD/AQAAAAAAAID7M/4B/P8DAAAAAAO7//8/8AEAAP4Hhf+M+4D/fwAA8AEAsP//////gzD4//8P5xse+D8AAMD/k///////////3v////9/4Ib/QAcA/8f//////////w/A/////ykc8AM4APj+/v////////9/gP////8HOAAeAADg5///////////9wPwj///f4AnAAAAAH7i/////////4cBABiA//8P+AcAAIAAw/////////8ABgBAAPD//wP/AAAACBT+////////B3AAAACA/v///R8AAGDC//////////8AAwAAAMD//5//AwAAev//////////PxAAAAAA9P///yEAAAD8//////////8CAAAAAAD+//8fDwAA8P//////////DwAAAAAA8P///wsAAAD+/+Hj/////38AAAAAAAD///8nAAAA4MsPvP//////YwAAAAAA8P//fwAAAOBP84jz/////wcBAAAAAAD///8BAAAAPgT5f/7///87EAAAAAAA4P//DwAAAMADo//n////HwMAAAAAAAD+//8AAAAAwAcA//////9jDAAAAAAAgP//BwAAAMB/APD/////PxgAAAAAAADw/z8AAAAA/j+D//////+HAAAAAAAAAP2fAQAAAOD////7////fwAAAAAAAADgPyAAAAAA//9/P/////8HAAAAAAAAAPgBAgAAAPj///eH////PwAAAAAAAAAAHwAAAADA/////gf///8FAAAAAAAAAOABBAAAAPz//8//4H//BwAAAAAAAAAAPoIBAADA/////Qf88QcAAAAAAAAAAIA/CAEAAPz//58/gA9+QAAAAAAAAAAAoAMAAADA////+wA4oA8EAAAAAAAAAADwAAAAAPz//38DgAP4wQAAAAAAAAAAAAgAAADA////jwAwgB4QAAAAAAAAAACA8AcAAPj///8HAANIoAAAAAAAAAAAAKD/AACA////fwBAgAAYAAAAAAAAAAAA+F8AAOD3//8DAAAQEAEAAAAAAAAAAID/DwAAAPz/PwAAQIMBAAAAAAAAAAAA+P8BAACA//8BAAA4HAAAAAAAAAAAAMD/HwAAAPj/BwAAAOMBAAAAAAAAAAAA/P8PAACA/38AAAAwTtAAAAAAAAAAAOD//wcAAPD/AwAAAIYAPwQAAAAAAAAA/v//AAAA/x8AAACAAICfAAAAAAAAAMD//x8AAOD/AwAAAGAAuCAAAAAAAAAA+P//AAAA/j8AAAAAAAAQAAAAAAAAAID//wcAAOD/AwAAAAAAIQAAAAAAAAAA8P9/AAAA/z8EAAAAADoCAAAAAAAAAAD+/wcAAPD/YwAAAADwZwAAAAAAAAAAgP8/AAAA/w8HAAAAgP8HAAAAAAAAAAD4/wMAAPB/MAAAAAD8/wAAAAAAAAAAgP8fAAAA/g8DAAAA+P8fAAAAAAAAAAD4fwAAAOD/MAAAAID//wMAAAAAAAAAgP8DAAAA/gMAAAAA+P9/AAAAAAAAAAD8PwAAAMA/AAAAAID//wcAAAAAAAAAwP8BAAAA+AEAAAAA8P9/AAAAAAAAAAD8DwAAAIAfAAAAAAA//wMAAAAAAAAAwH8AAAAAGAAAAAAAMIA/AAAAAAAAAAD8AQAAAAAAAAAAAAAA8AEAAAAAAAAA4B8AAAAAAAAAAAAAAAALAAYAAAAAAAB+AAAAAAAAAAAAAAAAAAAgAAAAAAAA4AMAAAAAAAAAAAAAAAAIAAEAAAAAAAAeAAAAAAAAAAAAAAAAAAAMAAAAAAAA4AAAAAAAAAAAAAAAAAAAYAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAACPAQAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAwAAAgACAAAAAAAAAAAAAQAAAAAAAA4P/A/////wAAAAAAAAAAQAcAAAAADP7/j///////AwAAAAAAOAB+AAAA///////8//////8PAAAAIID//wcAAPz/////////////PwAA4P////8PAAD4//////////////8AAPj/////HwAE/v//////////////DwAA4P////+A8ID//////////////z8AAOD//////wfv////////////////BwAB+P////////////////////////8P////////////////////////////////////////////////////////////';
let TERRE=null;
/* cielo: 420 stelle con seme fisso, in coordinate 0..1; si spostano piano quando il globo gira (parallasse) */
const STELLE=(()=>{let a=7;const r=()=>(a=(a*16807)%2147483647)/2147483647,o=[];for(let i=0;i<420;i++)o.push([r(),r(),r()**3,r()]);return o})();
function terre(){if(TERRE)return TERRE;const b=atob(LAND),p=[];
 for(let r=0;r<88;r++){const lat=86-r*2,k=Math.max(1,Math.round(1/Math.cos(lat*Math.PI/180)));
  for(let c=0;c<180;c+=k){const i=r*180+c;if(b.charCodeAt(i>>3)>>(i&7)&1)p.push([(-179+c*2)*Math.PI/180,lat*Math.PI/180])}}
 return TERRE=p}

/* FQ.globo(el, {stazioni, centro:[lon,lat], scegli(id), etichetta})
   Il pianeta può stare in una parte del riquadro: --fq-globo-cx (centro, 0..1 della larghezza, predefinito .5)
   e --fq-globo-cw (larghezza della zona del pianeta, 0..1, predefinito 1); il cielo riempie tutto el.
   Trascinamento, rotella e pizzico valgono solo sul pianeta: fuori, la pagina scorre normalmente.
   stazioni: [{id, nome, lon, lat, on, storia, colore, titolo}] · on = acceso nel decennio scelto · storia = ha una storia online (sta sopra le vicine)
   ferma() → true sospende la rotazione automatica (es. mentre è aperta una card sopra una città)
   ritorna {stazioni(lista), vai(lon,lat), zoom(f), ridisegna(), riprendi(), centro() → {x,y,r} in px dentro el} oppure null se il canvas non c'è */
FQ.globo=function(el,o={}){
 const cv=document.createElement('canvas');const x=cv.getContext&&cv.getContext('2d');if(!x)return null;
 el.classList.add('fq-globo');el.innerHTML='';
 cv.setAttribute('aria-hidden','true');
 const lay=document.createElement('div');lay.className='fq-globo-pin';
 const zm=document.createElement('div');zm.className='fq-globo-zoom';zm.innerHTML='<button type="button" data-z="1.35" aria-label="Avvicina">+</button><button type="button" data-z="0.74" aria-label="Allontana">−</button>';
 const sup=document.createElement('div');sup.className='fq-globo-sup';sup.tabIndex=0;sup.setAttribute('role','application');
 sup.setAttribute('aria-label',o.etichetta||'Mappamondo: trascina o usa le frecce per girarlo, + e − per lo zoom');
 el.append(cv,sup,lay,zm);
 let lon0=(o.centro||[-40,30])[0],lat0=(o.centro||[-40,30])[1],z=1,vx=0,vy=0,tw=null,fermo=0,raf=0,W=0,H=0,R=0,aria=0,dpr=1,st=[],bt={},CX=0,cx=.5,cw=1;
 const T=terre(),rad=Math.PI/180;
 const prj=(l,f)=>{const L=l-lon0*rad,cl=Math.cos(f),a=cl*Math.cos(L),y=cl*Math.sin(L),zz=Math.sin(f),c0=Math.cos(lat0*rad),s0=Math.sin(lat0*rad);
  return [a*c0+zz*s0,CX+R*y,H/2-R*(-a*s0+zz*c0)]};
 const col=()=>{const s=getComputedStyle(el),g=(v,d)=>s.getPropertyValue(v).trim()||d;
  const hx=v=>/^#[0-9a-f]{6}$/i.test(v)?v:'#ffb347',mare=g('--surface','#171512');
  return {terra:g('--grey','#8d8574'),mare,luce:g('--fq-globo-luce',mare==='#171512'?'#25221d':mare),filo:g('--hair','#2b2822'),spot:g('--spot','#ffb347'),stella:g('--ink','#efe6d2'),alone:hx(g('--spot','#ffb347')),scuro:parseInt(hx(mare).slice(1,3),16)<90}};
 function misura(){const r=el.getBoundingClientRect();W=r.width;H=r.height;const cs=getComputedStyle(el),n=(v,d)=>{const f=parseFloat(cs.getPropertyValue(v));return isFinite(f)?f:d};aria=n('--fq-globo-aria',o.aria||0);cx=n('--fq-globo-cx',.5);cw=n('--fq-globo-cw',1);dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';vai0()}
 function disegna(){
  R=Math.max(40,Math.min(W*cw*.4,H*.5-aria,H*.5/1.16))*z;CX=W*cx;posa();const c=col();x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
  if(o.cielo!==false&&c.scuro){/* stelle: colore del testo, scorrono con la longitudine, scintillano solo se il movimento è permesso */
   const t=RID.matches?0:performance.now()/1000,sx=-lon0/360*W*.35,sy=lat0/180*H*.35;x.fillStyle=c.stella;
   for(const [u,v,m,f] of STELLE){const px=((u*W+sx)%W+W)%W,py=((v*H+sy)%H+H)%H,dx=px-CX,dy=py-H/2;if(dx*dx+dy*dy<R*R*1.02)continue;
    x.globalAlpha=(.18+.6*m)*(t?.75+.25*Math.sin(t*(.6+f*1.8)+f*40):1);const q=.6+m*1.6;x.fillRect(px,py,q,q)}
   x.globalAlpha=1;
   /* atmosfera: alone dello spot attorno al bordo */
   const h=x.createRadialGradient(CX,H/2,R*.96,CX,H/2,R*1.16);h.addColorStop(0,c.alone+'00');h.addColorStop(.2,c.alone+'15');h.addColorStop(1,c.alone+'00');
   x.fillStyle=h;x.beginPath();x.arc(CX,H/2,R*1.16,0,7);x.fill()}
  /* oceano con luce da in alto a sinistra */
  const g=x.createRadialGradient(CX-R*.35,H/2-R*.4,R*.1,CX,H/2,R);g.addColorStop(0,c.luce);g.addColorStop(1,c.mare);
  x.beginPath();x.arc(CX,H/2,R,0,7);x.fillStyle=g;x.fill();x.lineWidth=1;x.strokeStyle=c.filo;x.stroke();
  /* paralleli e meridiani ogni 30° */
  x.strokeStyle=c.filo;x.globalAlpha=.55;x.lineWidth=.8;x.beginPath();
  for(let m=-180;m<180;m+=30){let su=false;for(let f=-90;f<=90;f+=3){const [d,px,py]=prj(m*rad,f*rad);if(d>0){su?x.lineTo(px,py):x.moveTo(px,py);su=true}else su=false}}
  for(let f=-60;f<=60;f+=30){let su=false;for(let m=-180;m<=180;m+=3){const [d,px,py]=prj(m*rad,f*rad);if(d>0){su?x.lineTo(px,py):x.moveTo(px,py);su=true}else su=false}}
  x.stroke();x.globalAlpha=1;
  const s=Math.max(1.1,R/150);x.fillStyle=c.terra;
  for(const [l,f] of T){const [d,px,py]=prj(l,f);if(d<-.05)continue;if(px<-4||px>W+4||py<-4||py>H+4)continue;
   x.globalAlpha=d<0?.15:.45+.55*d;const q=s*(.55+.45*Math.max(0,d));x.fillRect(px-q/2,py-q/2,q,q)}
  x.globalAlpha=1;
  /* pin: bottoni sopra il canvas; etichette solo se non si sovrappongono */
  const vis=[];
  for(const v of st){const b=bt[v.id],[d,px,py]=prj(v.lon*rad,v.lat*rad),dentro=d>.08&&px>0&&px<W&&py>0&&py<H;
   b.hidden=!dentro;if(!dentro)continue;b.style.transform='translate('+px.toFixed(1)+'px,'+py.toFixed(1)+'px)';b.style.opacity=Math.min(1,.4+d);if(v.on)vis.push([b,px,py,d])}
  vis.sort((a,b)=>b[3]-a[3]);const occ=[];
  for(const [b,px,py] of vis){const w=b.textContent.length*7.6+14,r=[px+8,py-9,px+8+w,py+9],lib=!occ.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]);b.classList.toggle('muto',!lib);if(lib)occ.push(r)}
 }
 /* la superficie da trascinare copre solo il pianeta (con un po' di margine), dentro el */
 function posa(){const m=R*1.08,l=Math.max(0,CX-m),t=Math.max(0,H/2-m),s=sup.style;s.left=l+'px';s.top=t+'px';s.width=(Math.min(W,CX+m)-l)+'px';s.height=(Math.min(H,H/2+m)-t)+'px'}
 function ciclo(t){raf=0;let muove=false;
  if(tw){const k=Math.min(1,(t-tw.t0)/tw.d),e=k<.5?2*k*k:1-(-2*k+2)**2/2;lon0=tw.a[0]+(tw.b[0]-tw.a[0])*e;lat0=tw.a[1]+(tw.b[1]-tw.a[1])*e;if(k<1)muove=true;else tw=null}
  else if(Math.abs(vx)+Math.abs(vy)>.01){lon0-=vx;lat0=Math.max(-70,Math.min(70,lat0+vy));vx*=.92;vy*=.92;muove=true}
  else if(!RID.matches&&o.gira!==false&&performance.now()>fermo&&el.offsetParent&&!(o.ferma&&o.ferma())){lon0-=.06;muove=true}
  disegna();if(muove&&el.offsetParent)raf=requestAnimationFrame(ciclo)}
 const vai0=()=>{if(!raf)raf=requestAnimationFrame(ciclo)};
 const pausa=ms=>{fermo=performance.now()+ms};
 /* trascina, pizzica, rotella */
 const pt=new Map();let d0=0,z0=1;
 sup.addEventListener('pointerdown',e=>{sup.setPointerCapture(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY]);tw=null;vx=vy=0;pausa(1e9);if(pt.size===2){const [a,b]=[...pt.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);z0=z}});
 sup.addEventListener('pointermove',e=>{const p=pt.get(e.pointerId);if(!p)return;
  if(pt.size===2){pt.set(e.pointerId,[e.clientX,e.clientY]);const [a,b]=[...pt.values()];zoom(z0*Math.hypot(a[0]-b[0],a[1]-b[1])/d0/z,1);return}
  const k=57/R;vx=(e.clientX-p[0])*k;vy=(e.clientY-p[1])*k;lon0-=vx;lat0=Math.max(-70,Math.min(70,lat0+vy));pt.set(e.pointerId,[e.clientX,e.clientY]);disegna()});
 const su=e=>{pt.delete(e.pointerId);if(!pt.size){pausa(4000);if(RID.matches)vx=vy=0;vai0()}};
 sup.addEventListener('pointerup',su);sup.addEventListener('pointercancel',su);
 sup.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY<0?1.12:.89)},{passive:false});
 sup.addEventListener('keydown',e=>{const m={ArrowLeft:[10,0],ArrowRight:[-10,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];
  if(m){e.preventDefault();pausa(6000);vai(lon0-m[0]/z,lat0-m[1]/z)}else if(e.key==='+'||e.key==='=')zoom(1.35);else if(e.key==='-')zoom(.74)});
 zm.onclick=e=>{const b=e.target.closest('[data-z]');if(b)zoom(+b.dataset.z)};
 /* si sceglie a evento finito: se un altro ascoltatore (es. la card al primo tocco) l'ha fermato con preventDefault, non si va */
 lay.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b&&o.scegli)setTimeout(()=>{if(!e.defaultPrevented)o.scegli(b.dataset.id)})});
 lay.addEventListener('pointerenter',()=>pausa(1e9),true);lay.addEventListener('pointerleave',()=>{pausa(3000);vai0()},true);
 el.addEventListener('focusin',()=>pausa(1e9));el.addEventListener('focusout',()=>{pausa(3000);vai0()});
 function zoom(f,subito){z=Math.max(.8,Math.min(4,z*f));pausa(5000);subito?disegna():vai0()}
 function vai(l,f){const a=[lon0,lat0];let b=[l,Math.max(-70,Math.min(70,f))];b[0]=a[0]+((b[0]-a[0]+540)%360-180);
  if(RID.matches){lon0=b[0];lat0=b[1];disegna();return}tw={a,b,t0:performance.now(),d:900};vai0()}
 function stazioni(l){st=l;lay.innerHTML=l.map(v=>'<button type="button" class="fq-globo-p'+(v.on?' on':'')+(v.storia?' storia':'')+'" data-id="'+v.id+'" style="--c:'+(v.colore||'var(--spot,#ffb347)')+'" aria-label="'+(v.titolo||v.nome)+'"><i></i><span>'+v.nome+'</span></button>').join('');
  bt={};lay.querySelectorAll('[data-id]').forEach(b=>bt[b.dataset.id]=b);
  /* in tastiera si passa solo dalle stazioni accese */
  l.forEach(v=>{if(!v.on)bt[v.id].tabIndex=-1});if(W)disegna()}
 stazioni(o.stazioni||[]);
 new ResizeObserver(misura).observe(el);
 return {stazioni,vai,zoom,ridisegna:()=>{misura()},riprendi:()=>{pausa(1500);vai0()},centro:()=>({x:CX,y:H/2,r:R})};
};
})();

/* ============================================================================
   FQ.copertina(g, {radice}) → HTML di una copertina di genere (.fq-copertina).
   g come nei dati dell'atlante: {name, city, y:[da,a], st:'live'|'wip'|'todo', c, title, url}
   Solo le storie in onda (st 'live' con url) sono link, con vinile e pulsante «Leggi →».
   ============================================================================ */
(function(){
 const FQ=window.FQ=window.FQ||{};
 const e=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
 const ST={live:'In onda',wip:'In preparazione',todo:'Da raccontare'};
 const W='<svg class="wv" viewBox="0 0 100 100" aria-hidden="true"><circle cx="14" cy="86" r="7" fill="#0f0e0c"/>'+[34,58,82].map(r=>`<path class="a" style="--i:${r}" d="M14 ${86-r}A${r} ${r} 0 0 1 ${14+r} 86" fill="none" stroke="#0f0e0c" stroke-width="7" stroke-linecap="round"/>`).join('')+'</svg>';
 const x=y=>Math.max(0,Math.min(100,(y-1950)/75*100));
 FQ.copertina=function(g,o={}){
  const live=g.st==='live'&&g.url,tag=live?'a':'div',y=g.y||[],abs=/^https?:/.test(g.url||'');
  const href=live?(abs?g.url:(o.radice||'')+g.url):'';
  return `<${tag} class="fq-copertina${live?'':' '+e(g.st)}"${live?` href="${e(href)}"${abs?' rel="noopener"':''}`:''} style="--spot:${live&&g.c?e(g.c):'#8d8574'}">`+
   `<div class="sl">${live?W:''}<span class="yr">${e(y[0])}–${e(y[1])}</span><p class="gn">${e(g.name)}</p></div>${live?'<div class="vn"></div>':''}`+
   `<div class="mt"><span class="ttl">${g.title?'«'+e(g.title)+'»':'Storia in arrivo'}</span><span class="ct">${e(g.city)}</span>`+
   `<span class="bar"><i style="left:${x(y[0]).toFixed(1)}%;width:${(x(y[1])-x(y[0])).toFixed(1)}%"></i></span><span class="gs">${ST[g.st]||''}</span>`+
   `${live?'<span class="cta">Leggi <span aria-hidden="true">→</span></span>':''}</div></${tag}>`;
 };
 /* FQ.scaffale(el, {indietro, avanti}): fila .fq-scaffale che scorre di lato con due pulsanti e le frecce da tastiera */
 FQ.scaffale=function(el,o={}){
  const step=d=>el.scrollBy({left:d*el.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  if(o.indietro)o.indietro.addEventListener('click',()=>step(-1));
  if(o.avanti)o.avanti.addEventListener('click',()=>step(1));
  el.addEventListener('keydown',ev=>{if(ev.key==='ArrowRight')step(1);if(ev.key==='ArrowLeft')step(-1)});
  return{step};
 };
 /* FQ.onde(el, {colore, sole}): illustrazione animata .fq-onde (mare a righe che scorre, sole con alone) */
 FQ.onde=function(el,o={}){
  const w=i=>{const y=110+i*16,a=22-i*2;let d=`M-160 ${y}`;for(let k=0;k<6;k++)d+=' q40 '+(-a)+' 80 0 t80 0';return `<path class="w w${i}" d="${d}" opacity="${(1-i*.14).toFixed(2)}"/>`};
  el.classList.add('fq-onde');if(o.colore)el.style.background=o.colore;
  const s=o.sole||'#ffd8a8';
  el.innerHTML=`<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle class="sun" cx="248" cy="62" r="28" fill="${e(s)}"/><circle class="alone" cx="248" cy="62" r="28" fill="none" stroke="${e(s)}" stroke-width="2"/><g fill="none" stroke="#0f0e0c" stroke-width="6" stroke-linecap="round">${[0,1,2,3,4].map(w).join('')}</g></svg>`;
 };
})();
