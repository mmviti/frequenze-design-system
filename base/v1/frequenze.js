/* Frequenze · base comune (v1). Si carica con <script src=".../comune/frequenze.js"></script>
   prima dello script della pagina. Espone l'oggetto globale FQ.
   - Footer: va scritto nell'HTML della pagina (modello in base/v1/piede.html, lo inserisce
     strumenti/piede.py del sito), così i motori di ricerca vedono i link senza eseguire JS.
     Se manca, questo file lo aggiunge in fondo al <body> come riserva. La radice del sito si legge da
     <body data-fq-root="../">; data-fq-foot="fixed" lo fissa in basso (atlante).
   - Helper per le storie: FQ.el, FQ.tx, FQ.$, FQ.$$, FQ.hov, FQ.scaletta, FQ.fmtD, FQ.yf, FQ.segni, FQ.retino, FQ.etichette. */
(function(){
 const NS='http://www.w3.org/2000/svg';
 const FQ={};
 FQ.$=s=>document.querySelector(s);FQ.$$=s=>[...document.querySelectorAll(s)];
 FQ.el=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
 FQ.tx=(p,x,y,s,a={})=>{const t=FQ.el('text',Object.assign({x,y},a),p);t.textContent=s;return t};
 FQ.yf=d=>{const [y,m,g]=String(d).split('-').map(Number);return y+((m||6.5)-1)/12+((g||15)-1)/365};
 const M=['','gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
 FQ.fmtD=d=>{if(!d)return '';const [y,m,g]=String(d).split('-');return (g?(+g)+' ':'')+(m?M[+m]+' ':'')+y};
 let tip;
 FQ.hov=(node,html)=>{if(!tip){tip=document.createElement('div');tip.className='fq-tip';tip.setAttribute('role','tooltip');document.body.appendChild(tip)}
  node.addEventListener('mousemove',e=>{tip.innerHTML=typeof html==='function'?html():html;tip.style.opacity=1;const w=tip.offsetWidth;tip.style.left=Math.min(e.clientX+14,innerWidth-w-8)+'px';tip.style.top=(e.clientY+14)+'px'});
  node.addEventListener('mouseleave',()=>tip.style.opacity=0)};
 /* Scaletta: crea un link per ogni main>section[data-t] dentro #nav, evidenzia la traccia in vista,
    gestisce il menu su telefono (#mnu). */
 FQ.scaletta=(navSel='#nav',btnSel='#mnu')=>{const nav=FQ.$(navSel),btn=FQ.$(btnSel),secs=FQ.$$('main>section[data-t]');
  secs.forEach((s,i)=>{const a=document.createElement('a');a.className='t';a.href='#'+s.id;a.innerHTML=`<span>${s.id==='fonti'?'—':String(i+1).padStart(2,'0')}</span><span>${s.dataset.t}</span>`;a.onclick=()=>{nav.classList.remove('open');btn&&btn.setAttribute('aria-expanded','false')};nav.appendChild(a)});
  if(btn)btn.onclick=()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)FQ.$$(navSel+' a.t').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});secs.forEach(s=>io.observe(s))};
 function footer(){const g=document.querySelector('.fq-foot');if(g){if(document.body.dataset.fqFoot==='fixed')g.classList.add('fixed');return}const r=document.body.dataset.fqRoot??'';
  const f=document.createElement('footer');f.className='fq-foot'+(document.body.dataset.fqFoot==='fixed'?' fixed':'');f.setAttribute('aria-label','Frequenze');
  f.innerHTML=`<b>FREQUENZE</b><a href="${r||'./'}">Atlante</a><a href="${r}fonti/">Fonti</a><a href="${r}risorse/">Risorse</a><a href="${r}il-progetto/">Il progetto</a><a href="${r}chi-sono/">Chi sono</a><a href="https://design.frequenze.net/">Design system</a><span class="leg"><a href="${r}privacy/">Privacy</a><a href="${r}note-legali/">Note legali</a><a href="${r}crediti/">Crediti</a></span>`;document.body.appendChild(f)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',footer);else footer();
 /* Statistiche (aggiunte in v1): Cloudflare Web Analytics, senza cookie e senza identificativi del visitatore.
    Il beacon si carica solo sul dominio del sito (non in locale, non su github.io, non nel design system)
    e solo se FQ_CF_TOKEN non è vuoto. Il token è pubblico per natura: Cloudflare lo mostra nello snippet. */
 const FQ_CF_TOKEN='',FQ_HOST=/^(www\.)?frequenze\.net$/;
 if(FQ_CF_TOKEN&&FQ_HOST.test(location.hostname)&&!document.querySelector('script[src*="cloudflareinsights"]')){
  const b=document.createElement('script');b.defer=true;b.src='https://static.cloudflareinsights.com/beacon.min.js';
  b.setAttribute('data-cf-beacon',JSON.stringify({token:FQ_CF_TOKEN}));document.head.appendChild(b)}
 /* Albero delle formazioni (aggiunto in v1): band in alto, musicisti in basso, un filo per ogni band in cui hanno suonato.
    FQ.albero(svg,{band:[{nome,serie}],musicisti:[{nome,band:[indici]}]}). Tocca un musicista o una band per isolarne i legami.
    Chi ha suonato in più band è un pallino pieno. Colori: series-N della band. */
 FQ.albero=(svg,d)=>{const W=1000,H=380,nb=d.band.length,nm=d.musicisti.length;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML='';
  const bx=i=>80+i*(W-160)/Math.max(1,nb-1),mx=i=>90+i*(W-130)/Math.max(1,nm-1),yb=40,ym=260,fili=FQ.el('g',{},svg),nodi=FQ.el('g',{},svg);
  const L=[];d.musicisti.forEach((m,i)=>m.band.forEach(b=>{L.push({m:i,b,el:FQ.el('path',{d:`M${mx(i)} ${ym}C${mx(i)} ${(ym+yb)/2} ${bx(b)} ${(ym+yb)/2} ${bx(b)} ${yb+14}`,fill:'none',stroke:`var(--series-${d.band[b].serie})`,'stroke-width':2,opacity:.75},fili)})}));
  const sel=(tipo,i)=>{L.forEach(l=>l.el.classList.toggle('dim',i!=null&&(tipo==='m'?l.m!==i:l.b!==i)))};
  d.band.forEach((b,i)=>{const g=FQ.el('g',{class:'hit',tabindex:0,role:'button'},nodi);FQ.el('rect',{x:bx(i)-60,y:yb-14,width:120,height:28,fill:`var(--series-${b.serie})`,stroke:'var(--ink)'},g);
   FQ.tx(g,bx(i),yb+4,b.nome,{'text-anchor':'middle',class:'halo','font-weight':600});g.onclick=()=>sel('b',i);FQ.hov(g,`<b>${b.nome}</b> · ${d.musicisti.filter(m=>m.band.includes(i)).length} musicisti`)});
  d.musicisti.forEach((m,i)=>{const g=FQ.el('g',{class:'hit',tabindex:0,role:'button'},nodi);FQ.el('circle',{cx:mx(i),cy:ym,r:7,fill:m.band.length>1?'var(--ink)':'var(--surface)',stroke:'var(--ink)','stroke-width':1.5},g);
   FQ.tx(g,mx(i),ym+22,m.nome,{'text-anchor':'end',transform:`rotate(-40 ${mx(i)} ${ym+22})`,class:'halo'});g.onclick=()=>sel('m',i);FQ.hov(g,`<b>${m.nome}</b> · ${m.band.map(b=>d.band[b].nome).join(', ')}`)});
  svg.addEventListener('click',e=>{if(e.target===svg)sel()})};
 /* Linea del tempo (aggiunta in v1): una riga per gruppo, barre per i periodi, croci per gli eventi, tratteggio per i dati mancanti.
    FQ.linea(svg,{da,a,righe:[{nome,serie,periodi:[[da,a]],eventi:[[anno,'testo']],mancanti:[[da,a]]}]}) */
 FQ.linea=(svg,d)=>{const W=1000,rh=46,H=40+d.righe.length*rh+30,x0=170,x=v=>x0+(v-d.da)/(d.a-d.da)*(W-x0-20);svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML='';
  const ax=FQ.el('g',{class:'ax'},svg),gr=FQ.el('g',{class:'grid'},svg),step=(d.a-d.da)>20?5:1;
  for(let v=Math.ceil(d.da/step)*step;v<=d.a;v+=step){FQ.el('line',{x1:x(v),x2:x(v),y1:30,y2:H-30},gr);FQ.tx(ax,x(v),H-12,v,{'text-anchor':'middle'})}
  d.righe.forEach((r,i)=>{const y=40+i*rh+rh/2,c=`var(--series-${r.serie})`;FQ.tx(svg,x0-12,y+4,r.nome,{'text-anchor':'end','font-weight':600});
   (r.mancanti||[]).forEach(([a,b])=>{const g=FQ.el('g',{class:'hit'},svg);FQ.el('rect',{x:x(a),y:y-9,width:x(b)-x(a),height:18,fill:'none',stroke:'var(--grey)','stroke-dasharray':'4 4'},g);FQ.hov(g,`<b>${r.nome}</b> · ${a}–${b} · dato mancante`)});
   (r.periodi||[]).forEach(([a,b])=>{const g=FQ.el('g',{class:'hit'},svg);FQ.el('rect',{x:x(a),y:y-9,width:Math.max(3,x(b)-x(a)),height:18,fill:c,stroke:'var(--ink)'},g);FQ.hov(g,`<b>${r.nome}</b> · ${a}–${b}`)});
   (r.eventi||[]).forEach(([a,t])=>{const g=FQ.el('g',{class:'hit'},svg),X=x(a);FQ.el('path',{d:`M${X-6} ${y-6}L${X+6} ${y+6}M${X+6} ${y-6}L${X-6} ${y+6}`,stroke:'var(--ink)','stroke-width':2.5},g);FQ.el('circle',{cx:X,cy:y,r:10,fill:'transparent'},g);FQ.hov(g,`<b>${r.nome}</b> · ${a} · ${t}`)})})};
 /* Ancore: gli id delle sezioni nascono dal titolo (es. #da-aberdeen-al-numero-1).
    I vecchi indirizzi (#t5, #c03) restano validi grazie a data-vecchio sulla sezione. */
 function ancora(){const h=decodeURIComponent(location.hash.slice(1));if(!h||document.getElementById(h))return;
  const n=document.querySelector('[data-vecchio="'+h.replace(/"/g,'')+'"]');if(!n)return;
  history.replaceState(null,'','#'+n.id);n.scrollIntoView()}
 addEventListener('hashchange',ancora);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(ancora,0));else ancora();
 /* Segni dei grafici Observable Plot (aggiunto in v1): collega tooltip, tocco ed evidenziazione ai segni di un grafico.
    Nel grafico dai al segno una classe: Pl.dot(dati,{…,className:'album'}). Non usare ariaLabel: per Plot è un canale
    per elemento, e il gruppo resta etichettato col tipo di segno (dot, bar…).
    FQ.segni(svg,'album',dati,{html:d=>…, tocco:d=>…, entra:d=>…}) — entra riceve null quando il puntatore esce.
    Funziona anche con più gruppi della stessa classe (un segno per dato): li prende in ordine. */
 FQ.segni=(fig,classe,dati,o={})=>{const ns=[...fig.querySelectorAll('g.'+classe+'>*')];
  ns.forEach((n,i)=>{const d=dati[i];if(d===undefined)return;n.classList.add('hit');
   if(o.html)FQ.hov(n,()=>o.html(d));if(o.tocco)n.addEventListener('click',()=>o.tocco(d));
   if(o.entra){n.addEventListener('mouseenter',()=>o.entra(d));n.addEventListener('mouseleave',()=>o.entra(null))}});return ns};
 /* Retino (aggiunto in v1): pattern a righe oblique per le zone incerte (fonti in disaccordo, dati che non esistono).
    FQ.retino(svg,'id',colore) crea <pattern id> nel grafico; poi fill:'url(#id)'. */
 FQ.retino=(svg,id,c)=>{const d=FQ.el('defs',{},svg),p=FQ.el('pattern',{id,width:6,height:6,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},d);FQ.el('line',{x1:0,y1:0,x2:0,y2:6,stroke:c,'stroke-width':1.2},p)};
 /* Etichette senza sovrapposizioni (aggiunto in v1): per ogni punto prova destra, sinistra, sopra e sotto e sceglie
    il posto che copre meno le etichette già messe. const pl=FQ.etichette(larghezza=900); pl(g,x,y,'testo',attr,raggio). */
 FQ.etichette=(W=900)=>{const boxes=[];return function(p,x,y,s,attrs={},r=8){const w=s.length*6.6+4,h=13;const C=[[x+r,y+4,'start'],[x-r,y+4,'end'],[x,y-r-2,'middle'],[x,y+r+11,'middle']];let best=null,bs=1e9;
  C.forEach(([cx,cy,an])=>{const x0=an==='start'?cx:an==='end'?cx-w:cx-w/2,b={x0,y0:cy-10,x1:x0+w,y1:cy-10+h};let sc=0;boxes.forEach(o=>{const ox=Math.max(0,Math.min(b.x1,o.x1)-Math.max(b.x0,o.x0)),oy=Math.max(0,Math.min(b.y1,o.y1)-Math.max(b.y0,o.y0));sc+=ox*oy});if(b.x0<0||b.x1>W)sc+=5000;if(sc<bs){bs=sc;best={cx,cy,an,b}}});
  boxes.push(best.b);return FQ.tx(p,best.cx,best.cy,s,Object.assign({'text-anchor':best.an,class:'halo'},attrs))}};
 window.FQ=Object.assign(window.FQ||{},FQ);
})();
