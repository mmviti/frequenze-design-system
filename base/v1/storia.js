/* Frequenze · la matrice delle storie (aggiunta in v1). I grafici di «Mille inverni» resi comuni, per ogni genere
   che usa lo schema a tabelle di frequenze-dati. Nessuna storia online carica questo file.
   Si carica dopo frequenze.js e servizi.js:
     <script src="https://design.frequenze.net/base/v1/frequenze.js" defer></script>
     <script src="https://design.frequenze.net/base/v1/servizi.js" defer></script>
     <script src="https://design.frequenze.net/base/v1/storia.js" defer></script>

   const S=FQ.storia(dati)            dati = {tabelle, altre} di FQ.dati(genere); i colori delle band sono var(--<id del gruppo>)
   S.chip(box, etichetta, acceso, fn)  un chip dei filtri (uno solo acceso per gruppo)
   S.scheda(uscita)                    il testo della scheda di un disco
   S.dischi(svg, card, [gruppi], {da,a,passo})        dischi per etichetta: una riga per etichetta, un segno per disco
   S.calendario(svg, card, {da,a,banda,filtri,titolo})  tutte le uscite, una riga per band, chip di filtro
     facoltativi: nomi:g=>testo della riga (di norma il nome senza la parte tra parentesi, al massimo 20 caratteri), altri:'Singoli' (il nome del chip che non è «Album»)
   S.studi(svg, card, {nome})          dischi per studio di registrazione, un quadrato per disco
   S.mappa(svg, passiBox, {estensione,zoom,passi,citta,titolo,escludi})  scrollytelling sui luoghi della tabella luoghi
     facoltativi: terra (FQ.terra[genere], costa da Natural Earth), percorso:true (linea tra i passi), misura:l=>numero e unita
     (punti in proporzione), <div class="scrolly elenco"> (passi a elenco fermo, binari di scorrimento creati qui)
     fondo:{aree:[{tipo:'acqua'|'parco',punti:[[lon,lat]…],nome,etichetta:[lon,lat],angolo}],linee:[{tipo:'strada'|'via'|'fiume'|'nome-solo',punti,nome}]} ('nome-solo': solo la scritta, in etichetta) (mappe di città: fiume, parchi e strade schematici)
   S.eventi(svg, card, {corsie,da,a,filtri,titolo})  i fatti datati della tabella eventi, una corsia per tipo
   S.perdite(svg, card, {da,a,controlli,categorie,legenda,altre})  le morti della tabella morti per anno ed età
     facoltativi: tipo:m=>'musicista'|…, categoria:m=>chiave di categorie, filtri:[[tipo,etichetta]], eta:[min,max], tacche:[anni], notaEta:'fine' (la scritta «età non indicata» a destra),
     anni:m=>età (se la tabella non la dà), filtroPer:'categoria' (chip per causa invece che per tipo), banda:[da,a],
     etichette:m=>true|false (quali nomi scrivere sul grafico, quando sono tanti)
     Nelle etichette il nome perde la parte tra parentesi (resta nella scheda).
   S.rete(svg, card, {coppie,ordine,colore,scelta,anno})  coppie che lavorano insieme, archi su una riga di nomi
   S.multipli(box, {da,a,banda})       piccoli multipli finali: uscite per anno di ogni band
   S.classifiche(svg, card, {da,a,classifiche,gruppi,formati,controlli,titolo})  picchi in classifica per data, scala logaritmica, una linea per band
   Con base/v1/animazioni.js acceso (FQ.animazioni) la mappa passa da uno zoom all'altro in modo morbido; senza, cambia di colpo come prima.
   Segni comuni: ● album, ■ EP, ○ demo, live o singolo; ✕ morte di un musicista, ◆ persona della scena. */
(()=>{const FQ=window.FQ=window.FQ||{};
 const mesi=['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];
 FQ.storia=(dati)=>{
  const {el,tx,$$,hov,yf}=FQ,T=dati.tabelle,A=dati.altre||{};
  const PN=Object.fromEntries(T.persone.map(p=>[p.id,p.nome])),G=T.gruppi,GI=Object.fromEntries(G.map((g,i)=>[g.id,i])),GN=Object.fromEntries(G.map(g=>[g.id,g.nome]));
  const col=id=>`var(--${id})`;
  const dataIt=d=>{if(!d)return 'data non indicata';const [y,m,g]=String(d).split('-');return m?(g?`${+g} `:'')+mesi[+m-1]+' '+y:y};
  const uscite=T.uscite.filter(u=>u.data).map(u=>Object.assign({},u,{y:yf(u.data),tipoN:u.formato==='album'?'album':u.formato==='ep'?'EP':'altro'}));
  const S={T,A,G,GN,GI,PN,col,dataIt,uscite};
  S.chip=(box,label,on,fn)=>{const b=document.createElement('button');b.className='chip';b.type='button';b.textContent=label;b.setAttribute('aria-pressed',on);
   b.onclick=()=>{box.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c===b));fn()};box.appendChild(b);return b};
  const asse=(svg,x,y0,y1,da,a,step=1)=>{const ax=el('g',{class:'ax'},svg),gr=el('g',{class:'grid'},svg);for(let v=da;v<=a;v+=step){el('line',{x1:x(v),x2:x(v),y1:y0,y2:y1},gr);tx(ax,x(v),y1+16,v,{'text-anchor':'middle'})}};
  S.segno=(g,u,X,Y,r=7)=>{const c=col(u.gruppo);if(u.tipoN==='album')return el('circle',{cx:X,cy:Y,r,fill:c,stroke:'var(--ink)','stroke-width':1},g);
   if(u.tipoN==='EP')return el('rect',{x:X-r+1,y:Y-r+1,width:2*r-2,height:2*r-2,fill:c,stroke:'var(--ink)','stroke-width':1},g);
   return el('circle',{cx:X,cy:Y,r:r-1,fill:'var(--surface)',stroke:c,'stroke-width':2.5},g)};
  S.scheda=u=>`<b>${u.titolo}</b> · ${GN[u.gruppo]} · ${u.tipo||u.formato} · ${dataIt(u.data)}<br>Etichetta: ${u.etichetta||'non indicata'}${u.studio?' · Studio: '+u.studio:''}${u.produttore?' · Produzione: '+u.produttore.replace(/;/g,', '):''}${u.nota?'<br>'+u.nota:''}${u.discordanza?'<br>Discordanza: '+u.discordanza:''}`;
  const tocca=(g,html,card)=>{hov(g,html);g.onclick=()=>{if(card)card.innerHTML=html}};

  /* dischi per etichetta */
  S.dischi=(svg,card,gruppi,o={})=>{const da=o.da??Math.floor(Math.min(...uscite.map(u=>u.y))),a=o.a??Math.ceil(Math.max(...uscite.map(u=>u.y)));
   const us=uscite.filter(u=>gruppi.includes(u.gruppo)).sort((p,q)=>p.y-q.y),et=[...new Set(us.map(u=>u.etichetta||'non indicata'))];
   const W=900,rh=78,x0=200,H=40+et.length*rh+30,x=v=>x0+(v-da)/(a+1-da)*(W-x0-20);
   svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML='';asse(svg,x,24,H-26,da,a,o.passo||2);
   const liv=[-14,24,-28,38],occ={},posa=(X,Y,s)=>{const w=s.length*6.2;for(let i=0;i<liv.length;i++){const k=Y+'|'+i,q=occ[k]=occ[k]||[];if(q.every(([l,r])=>X+w/2<l-6||X-w/2>r+6)){q.push([X-w/2,X+w/2]);return Y+liv[i]+4}}return null};
   const rows={};et.forEach((e,i)=>{rows[e]=40+i*rh+rh/2;tx(svg,x0-12,rows[e]+4,e.length>26?e.slice(0,25)+'…':e,{'text-anchor':'end','font-weight':600,fill:e==='non indicata'?'var(--grey)':null})});
   us.forEach(u=>{const g=el('g',{class:'hit',tabindex:0},svg),X=x(u.y),Y=rows[u.etichetta||'non indicata'];S.segno(g,u,X,Y);tocca(g,S.scheda(u),card);
    const s=u.titolo.length>24?u.titolo.slice(0,23)+'…':u.titolo,w=s.length*3.2,LX=Math.max(x0+w,Math.min(W-4-w,X)),ty=posa(LX,Y,s);if(ty!=null)tx(svg,LX,ty,s,{'text-anchor':'middle',class:'halo','font-size':10.5})})};

  /* calendario di tutte le uscite */
  S.calendario=(svg,card,o={})=>{const da=o.da,a=o.a,[b0,b1]=o.banda||[null,null],W=900,rh=36,x0=150,H=40+G.length*rh+30,x=v=>x0+(v-da)/(a+1-da)*(W-x0-20);let filtro=0;
   const F=[['Tutte le uscite',()=>true],['Album',u=>u.tipoN==='album'],[o.altri||'EP, demo e live',u=>u.tipoN!=='album']].concat(o.filtri||[]),nome=o.nomi||(g=>{const n=g.nome.replace(/\s*\(.*\)$/,'');return n.length>20?n.slice(0,19)+'…':n});
   const draw=()=>{svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML='';if(b0!=null)el('rect',{x:x(b0),y:24,width:x(b1)-x(b0),height:H-50,fill:'var(--spot)',opacity:.12},svg);
    asse(svg,x,24,H-26,da,a,o.passo||2);G.forEach((g,i)=>tx(svg,x0-12,40+i*rh+rh/2+4,nome(g),{'text-anchor':'end','font-weight':600}));
    const vis=uscite.filter(F[filtro][1]),dodge={};uscite.forEach(u=>{const k=u.gruppo+'|'+Math.round(x(u.y)/10),n=dodge[k]=(dodge[k]||0)+1,g=el('g',{class:'hit'+(vis.includes(u)?'':' dim'),tabindex:0},svg);S.segno(g,u,x(u.y)+(n-1)*12,40+GI[u.gruppo]*rh+rh/2,7);tocca(g,S.scheda(u),card)});
    if(o.titolo)o.titolo(F[filtro][0],vis,filtro)};
   const ctl=o.controlli;if(ctl)F.forEach(([l],i)=>S.chip(ctl,l,i===0,()=>{filtro=i;draw()}));draw()};

  /* dischi per studio */
  S.studi=(svg,card,o={})=>{const nome=o.nome||(s=>s||'Studio non indicato'),NI='Studio non indicato',gr={};uscite.forEach(u=>{const n=nome(u.studio)||NI;(gr[n]=gr[n]||[]).push(u)});
   const ord=Object.entries(gr).sort((p,q)=>(p[0]===NI)-(q[0]===NI)||q[1].length-p[1].length);
   const W=900,rh=34,x0=260,H=20+ord.length*rh+10,s=22;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML='';
   ord.forEach(([n,us],i)=>{const y=20+i*rh,ni=n===NI;tx(svg,x0-12,y+15,`${n} · ${us.length}`,{'text-anchor':'end','font-weight':i===0&&!ni?700:400,fill:ni?'var(--grey)':null});
    us.sort((p,q)=>p.y-q.y).forEach((u,j)=>{const g=el('g',{class:'hit',tabindex:0},svg);el('rect',{x:x0+j*(s+4),y,width:s,height:s,fill:ni?'none':col(u.gruppo),stroke:ni?col(u.gruppo):'var(--ink)','stroke-width':ni?2:1,'stroke-dasharray':ni?'3 2':null},g);tocca(g,S.scheda(u),card)})})};

  /* mappa in scrollytelling: estensione {lon:[a,b],lat:[a,b]}, zoom {nome:{lon,lat}}, passi [{id,zoom,t,p}] */
  S.mappa=(svg,box,o)=>{const W=600,H=440,E=o.estensione,k0=Math.cos((E.lat[0]+E.lat[1])/2*Math.PI/180);
   const px=l=>[(l.lon-E.lon[0])/(E.lon[1]-E.lon[0])*W,(E.lat[1]-l.lat)/(E.lat[1]-E.lat[0])*H];
   const vb={tutto:[0,0,W,H]};Object.entries(o.zoom||{}).forEach(([n,z])=>{const [x1,y1]=px({lon:z.lon[0],lat:z.lat[1]}),[x2,y2]=px({lon:z.lon[1],lat:z.lat[0]});const w=x2-x1,h=y2-y1,r=W/H;
    vb[n]=w/h>r?[x1,y1-(w/r-h)/2,w,w/r]:[x1-(h*r-w)/2,y1,h*r,h]});
   svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML='';
   const terra=o.terra&&(o.terra.d||o.terra);svg.classList.toggle('con-terra',!!terra);if(terra){el('rect',{class:'acqua',x:-W,y:-H,width:3*W,height:3*H},svg);el('path',{class:'terra',d:terra,'vector-effect':'non-scaling-stroke'},svg)}
   /* fondo disegnato a mano per le mappe di città (fiumi, parchi, strade), in coordinate lon/lat: dove la costa di Natural Earth non serve */
   const fondo=o.fondo,fnomi=[];if(fondo){const pt=q=>q.map(([lon,lat])=>px({lon,lat}).map(v=>v.toFixed(1)).join(' '));const fg=el('g',{class:'fondo'},svg);
    (fondo.aree||[]).forEach(a=>{el('path',{class:'fondo-'+(a.tipo||'area'),d:'M'+pt(a.punti).join('L')+'Z'},fg)});
    (fondo.linee||[]).forEach(l=>{el('path',{class:'fondo-'+(l.tipo||'strada'),d:'M'+pt(l.punti).join('L'),'vector-effect':'non-scaling-stroke'},fg)});
    [...(fondo.aree||[]),...(fondo.linee||[])].filter(x=>x.nome).forEach(x=>{const q=x.etichetta||x.punti[Math.floor(x.punti.length/2)],[a,b]=px({lon:q[0],lat:q[1]}),t=tx(fg,a,b,x.nome,{class:'fondo-nome','text-anchor':'middle'});if(x.angolo)t.setAttribute('transform',`rotate(${x.angolo} ${a} ${b})`);fnomi.push(t)})}
   const gr=el('g',{class:'grid'},svg),pc=o.percorso?el('g',{class:'percorso'},svg):null,g=el('g',{},svg);
   const passo=(a,b)=>{const d=b-a;return d>2?1:d>.5?.25:.05};
   if(!terra&&!fondo){for(let lo=Math.ceil(E.lon[0]/passo(...E.lon))*passo(...E.lon);lo<=E.lon[1];lo+=passo(...E.lon)){const [a]=px({lon:lo,lat:E.lat[0]});el('line',{x1:a,x2:a,y1:0,y2:H,'stroke-dasharray':'2 4','vector-effect':'non-scaling-stroke'},gr)}
   for(let la=Math.ceil(E.lat[0]/passo(...E.lat))*passo(...E.lat);la<=E.lat[1];la+=passo(...E.lat)){const [,b]=px({lon:E.lon[0],lat:la});el('line',{x1:0,x2:W,y1:b,y2:b,'stroke-dasharray':'2 4','vector-effect':'non-scaling-stroke'},gr)}}
   const cit=(o.citta||[]).map(([n,lon,lat,zoom])=>{const [a,b]=px({lon,lat});const t=tx(g,a,b,n,{'text-anchor':'middle',fill:'var(--grey)'});t.dataset.zoom=zoom||'';return t});
   const mis=o.misura?T.luoghi.map(o.misura).filter(v=>v>0):[],mx=Math.max(1,...mis),rr=l=>{const v=o.misura&&o.misura(l);return v>0?5+7*Math.sqrt(v/mx):5};
   const pts={};T.luoghi.filter(l=>l.lat!=null&&l.lat!==''&&!(o.escludi||[]).includes(l.id)).forEach(l=>{const [a,b]=px(l),k=el('g',{class:'hit'},g);
    pts[l.id]={r:rr(l),c:el('circle',{cx:a,cy:b,r:5,fill:'var(--other)',stroke:'var(--surface)'},k),t:tx(k,a,b,l.nome,{class:'halo'})};hov(k,`<b>${l.nome}</b> · ${l.citta}${l.anni?' · '+l.anni:''}${o.misura&&o.misura(l)>0&&o.unita?' · '+o.misura(l).toLocaleString('it-IT')+' '+o.unita:''}${l.coordinate==='approssimate'?'<br>posizione approssimata':''}`)});
   /* il percorso: un tratto curvo per ogni coppia di passi consecutivi, si disegna fino al passo attivo */
   const primo_=s=>[].concat(s.id)[0],tratti=[];if(pc){let prima=null;o.passi.forEach((s,i)=>{const p=pts[primo_(s)];if(!p)return;const b=[+p.c.getAttribute('cx'),+p.c.getAttribute('cy')];
    if(prima){const [a,j]=prima,mx2=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1];const t=el('path',{d:`M${a[0]} ${a[1]}Q${mx2-dy*.2} ${my+dx*.2} ${b[0]} ${b[1]}`},pc);
     const L=t.getTotalLength();t.style.strokeDasharray=L;t.style.strokeDashoffset=L;tratti.push({t,L,a:j,b:i})}prima=[b,i]})}
   const elenco=box.closest('.elenco'),binari=elenco?document.createElement('div'):null;if(binari){binari.className='binari';binari.setAttribute('aria-hidden','true');elenco.insertBefore(binari,box.nextSibling)}
   o.passi.forEach((s,i)=>{const d=document.createElement('div');d.className='step';d.innerHTML=`<div><small>${String(i+1).padStart(2,'0')} · ${s.t}</small><p>${s.p}</p></div>`;box.appendChild(d);
    if(binari){binari.appendChild(document.createElement('i'));d.addEventListener('click',()=>binari.children[i].scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'}))}});
   let primo=true;const vai=i=>{const s=o.passi[i],v=vb[s.zoom]||vb.tutto,k=v[2]/W;if(FQ.anima&&!primo)FQ.anima.viewBox(svg,v);else svg.setAttribute('viewBox',v.join(' '));primo=false;if(o.titolo)o.titolo.textContent=s.t;
    fnomi.forEach(t=>{t.style.fontSize=11*k+'px'});
    cit.forEach(t=>{t.style.fontSize=13*k+'px';t.setAttribute('opacity',!t.dataset.zoom||t.dataset.zoom===s.zoom?1:0)});const vis=[],ids=[].concat(s.id),visti=new Set(o.percorso?o.passi.slice(0,i).flatMap(p=>[].concat(p.id)):[]);
    tratti.forEach(({t,L,b})=>{t.style.strokeWidth=2.5*k;t.style.strokeDashoffset=b<=i?0:L});
    Object.entries(pts).sort((p,q)=>ids.includes(q[0])-ids.includes(p[0])).forEach(([id,p])=>{const on=ids.includes(id),cx=+p.c.getAttribute('cx'),cy=+p.c.getAttribute('cy'),dentro=cx>=v[0]&&cx<=v[0]+v[2]&&cy>=v[1]&&cy<=v[1]+v[3];
     const ok=dentro&&vis.every(([a,b])=>Math.hypot(a-cx,b-cy)>(s.zoom==='tutto'?50:34)*k);if(ok)vis.push([cx,cy]);p.t.setAttribute('opacity',ok?1:0);
     p.c.setAttribute('fill',on||visti.has(id)?'var(--spot)':'var(--other)');p.c.setAttribute('fill-opacity',!on&&visti.has(id)?.55:1);p.c.setAttribute('r',(on?p.r+3:p.r)*k);p.c.setAttribute('stroke-width',1.5*k);
     p.t.style.fontSize=(on?15:12.5)*k+'px';p.t.style.strokeWidth=4*k+'px';const fine=cx>v[0]+v[2]*.7,sc=(p.r+6)*k;p.t.setAttribute('x',fine?cx-sc:cx+sc);p.t.setAttribute('text-anchor',fine?'end':'start');p.t.setAttribute('y',cy+4*k);p.t.style.fontWeight=on?600:400});
    [...box.children].forEach((n,j)=>{n.classList.toggle('on',j===i);n.classList.toggle('fatto',j<i)})};
   const guida=binari||box,so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)vai([...guida.children].indexOf(e.target))}),{rootMargin:'-45% 0px -45% 0px'});
   [...guida.children].forEach(n=>so.observe(n));vai(0)};

  /* rete di coppie (es. le parcerias, gli autori che scrivono insieme): diagramma ad archi su una riga di nomi.
     coppie [{a,b,da,nota,discordanza}], ordine [nomi], colore: nome=>css o null, scelta: <select>, anno: {input, uscita} */
  S.rete=(svg,card,o)=>{const P=o.coppie,ord=o.ordine,co=n=>(o.colore&&o.colore(n))||null,deg={};P.forEach(p=>{deg[p.a]=(deg[p.a]||0)+1;deg[p.b]=(deg[p.b]||0)+1});
   const X0=95,X1=860,BY=o.base||250,x={};ord.forEach((n,i)=>x[n]=X0+i*(X1-X0)/(ord.length-1));svg.innerHTML='';const archi=[];
   P.forEach(p=>{const x1=Math.min(x[p.a],x[p.b]),x2=Math.max(x[p.a],x[p.b]),r=(x2-x1)/2,c=co(p.a)||co(p.b)||'var(--other)';
    const path=el('path',{d:`M${x1},${BY} A${r},${r*.9} 0 0 1 ${x2},${BY}`,fill:'none',stroke:c,'stroke-width':p.da?3:2,'stroke-dasharray':p.da?'':'5 4',class:'hit'},svg);
    tx(svg,(x1+x2)/2,BY-r*.9-5,p.da||'?',{'text-anchor':'middle',class:'halo'});
    tocca(path,`<b>${p.a} e ${p.b}</b><br>${p.da?'dal '+p.da:'anno non indicato'}${p.nota?'<br>'+p.nota:''}${p.discordanza?'<br><i>'+p.discordanza+'</i>':''}`,card);archi.push({path,p})});
   let cur='',yr=Infinity;const dipingi=()=>{archi.forEach(({path,p})=>{let on=!cur||p.a===cur||p.b===cur;if(p.da&&p.da>yr)on=false;path.classList.toggle('dim',!on)});
    if(cur&&card)card.innerHTML=`<b>${cur}</b> · `+P.filter(p=>p.a===cur||p.b===cur).map(p=>`${p.a===cur?p.b:p.a} (${p.da||'?'})`).join(', ')};
   ord.forEach(n=>{const r=4+(deg[n]||0)*2.2,c=el('circle',{cx:x[n],cy:BY,r,fill:co(n)||'var(--other)',stroke:'var(--surface)','stroke-width':1.5,class:'hit'},svg);
    tx(svg,x[n],BY+r+14,n,{'text-anchor':'end',transform:`rotate(-40 ${x[n]} ${BY+r+14})`});c.onclick=()=>{cur=n;if(o.scelta)o.scelta.value=n;dipingi()}});
   if(o.scelta){o.scelta.innerHTML='<option value="">— tutti gli autori —</option>'+[...ord].sort().map(n=>`<option>${n}</option>`).join('');o.scelta.onchange=()=>{cur=o.scelta.value;dipingi()}}
   if(o.anno&&o.anno.input)o.anno.input.oninput=e=>{yr=+e.target.value;if(o.anno.uscita)o.anno.uscita.textContent=yr;dipingi()}};

  /* fatti datati, una corsia per gruppo di tipi: corsie [{nome, tipi:[…]}] */
  S.eventi=(svg,card,o)=>{const W=900,x0=170,lh=70,H=40+o.corsie.length*lh+30,da=o.da,a=o.a,x=v=>x0+(v-da)/(a+1-da)*(W-x0-30);let filtro=null;
   const E=T.eventi.filter(e=>e.data).map(e=>Object.assign({},e,{y:yf(e.data),appr:String(e.data).length<=4,corsia:o.corsie.findIndex(c=>c.tipi.includes(e.tipo))})).filter(e=>e.corsia>=0&&e.y>=da&&e.y<a+1);
   const LN=Object.fromEntries(T.luoghi.map(l=>[l.id,l.nome]));
   const draw=()=>{svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML='';asse(svg,x,24,H-26,da,a,o.passo||1);
    o.corsie.forEach((c,i)=>{const y=40+i*lh+lh/2;tx(svg,x0-12,y+4,c.nome,{'text-anchor':'end','font-weight':600})});const posti=[];
    E.sort((p,q)=>p.y-q.y).forEach(e=>{const X=x(e.y),base=40+e.corsia*lh+lh/2;let Y=base;for(const d of [0,-16,16,-30,30]){if(posti.every(([px,py])=>Math.hypot(px-X,py-(base+d))>14)){Y=base+d;break}}posti.push([X,Y]);
     const on=!filtro||filtro(e),g=el('g',{class:'hit'+(on?'':' dim'),tabindex:0},svg),c=e.gruppo?col(e.gruppo):null;
     el('circle',{cx:X,cy:Y,r:7,fill:c||'var(--surface)',stroke:c?'var(--ink)':'var(--spot)','stroke-width':c?1:2.5,'stroke-dasharray':e.appr?'3 2':null},g);
     tocca(g,`<b>${dataIt(e.data)}</b>${e.gruppo?' · '+GN[e.gruppo]:''}${e.luogo?' · '+(LN[e.luogo]||e.luogo):''}<br>${e.testo}${e.discordanza?'<br>Discordanza: '+e.discordanza:''}`,card)})};
   if(o.controlli)[['Tutti',null]].concat(o.filtri||[]).forEach(([l,f],i)=>S.chip(o.controlli,l,i===0,()=>{filtro=f;draw();if(o.titolo)o.titolo(l,E.filter(f||(()=>true)))}));draw()};

  /* le perdite: morti per anno ed età; categorie {nome:colore} per la categoria dello schema */
  S.perdite=(svg,card,o={})=>{const M=T.morti.map(m=>({nome:PN[m.persona]||m.persona,data:m.data,eta:o.anni?o.anni(m):m.eta,causa:m.causa,categoria:m.categoria,gruppo:m.gruppo,tipo:o.tipo?o.tipo(m):m.relazione==='membro'?'musicista':'scena',nota:m.nota})).concat(o.altre||[]);
   if(o.categoria)M.forEach(m=>{m.categoria=o.categoria(m)});const [e0,e1]=o.eta||[15,80],tacche=o.tacche||[20,40,60,80];
   const CC=o.categorie||{},cc=m=>CC[m.categoria]||'var(--grey)';const W=900,H=330,x0=60,da=o.da,a=o.a,x=v=>x0+(v-da)/(a-da)*(W-x0-30),y=e=>e==null||e===''?H-50:250-(e-e0)/(e1-e0)*210;let filtro='tutti';
   const draw=()=>{svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML='';const ax=el('g',{class:'ax'},svg),gr=el('g',{class:'grid'},svg),st=o.passo||4;
    for(let v=da;v<=a;v+=st){el('line',{x1:x(v),x2:x(v),y1:30,y2:H-30},gr);tx(ax,x(v),H-12,v,{'text-anchor':'middle'})}
    tacche.forEach(e=>{el('line',{x1:x0,x2:W-30,y1:y(e),y2:y(e)},gr);tx(ax,x0-8,y(e)+4,e+' anni',{'text-anchor':'end'})});
    if(o.banda)el('rect',{x:x(o.banda[0]),y:30,width:x(o.banda[1])-x(o.banda[0]),height:H-60,fill:'var(--spot)',opacity:.1},svg);el('line',{x1:x0,x2:W-30,y1:H-50,y2:H-50,stroke:'var(--grey)','stroke-dasharray':'4 4'},svg);if(o.notaEta==='fine')tx(ax,W-34,H-58,'età non indicata',{'text-anchor':'end'});else tx(ax,x0+6,H-58,'età non indicata',{'text-anchor':'start'});let nb=0;const posate=[];
    const pl=FQ.etichette(W);M.forEach(m=>{const on=filtro==='tutti'||filtro===m[o.filtroPer||'tipo'],g=el('g',{class:'hit'+(on?'':' dim'),tabindex:0},svg),X=x(yf(m.data)),Y=y(m.eta)+(m.eta==null||m.eta===''?(nb++%2?14:-14):0),c=cc(m);
     if(m.tipo==='musicista')el('path',{d:`M${X-7} ${Y-7}L${X+7} ${Y+7}M${X+7} ${Y-7}L${X-7} ${Y+7}`,stroke:c,'stroke-width':3.5},g);else el('path',{d:`M${X} ${Y-8}L${X+8} ${Y}L${X} ${Y+8}L${X-8} ${Y}Z`,fill:c,stroke:'var(--ink)'},g);
     el('circle',{cx:X,cy:Y,r:12,fill:'transparent'},g);const solo=m.eta||posate.every(([a,b])=>b!==Y||Math.abs(a-X)>60);if(!m.eta)posate.push([X,Y]);if(on&&solo&&(!o.etichette||o.etichette(m)))pl(svg,X,Y,m.nome.replace(/ \(.*\)$/,''),{},11);
     tocca(g,`<b>${m.nome}</b> · ${dataIt(m.data)}${m.eta?' · '+m.eta+' anni':''}<br>${m.causa||'causa non raccolta'}${m.gruppo?' · '+GN[m.gruppo]:''}${m.nota?'<br>'+m.nota:''}`,card)})};
   if(o.controlli){(o.filtri||[['tutti','Tutti'],['musicista','Musicisti'],['scena','Persone della scena']]).forEach(([k,l],i)=>S.chip(o.controlli,l,i===0,()=>{filtro=k;draw()}));
    const lg=document.createElement('p');lg.className='lg';lg.innerHTML=Object.entries(o.legenda||{}).map(([k,c])=>`<span><i style="background:${c}"></i>${k}</span>`).join('');o.controlli.after(lg)}draw()};

  /* picchi in classifica: x = data di uscita, y = posizione (scala logaritmica, 1 in alto); una linea per band, una classifica alla volta (chip).
     classifiche {se_album:'Svezia',…}; i dischi senza picco raccolto stanno nella riga in basso, vuoti */
  S.classifiche=(svg,card,o)=>{const W=900,H=380,x0=70,y0=30,y1=300,da=o.da,a=o.a,x=v=>x0+(v-da)/(a+1-da)*(W-x0-30),mx=o.massimo||200,y=p=>y0+Math.log(p)/Math.log(mx)*(y1-y0),fuori=H-40;
   const K=T.classifiche||[],ids=Object.keys(o.classifiche),fm=o.formati||['album'],gs=o.gruppi||G.map(g=>g.id);let cl=ids[0];
   const draw=()=>{svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML='';const ax=el('g',{class:'ax'},svg),gr=el('g',{class:'grid'},svg);
    for(let v=da;v<=a;v+=o.passo||2){el('line',{x1:x(v),x2:x(v),y1:y0,y2:y1},gr);tx(ax,x(v),H-12,v,{'text-anchor':'middle'})}
    [1,3,10,30,100,mx].filter(p=>p<=mx).forEach(p=>{el('line',{x1:x0,x2:W-30,y1:y(p),y2:y(p)},gr);tx(ax,x0-8,y(p)+4,p===1?'n. 1':p,{'text-anchor':'end'})});
    el('line',{x1:x0,x2:W-30,y1:fuori,y2:fuori,stroke:'var(--grey)','stroke-dasharray':'4 4'},svg);tx(ax,x0-8,fuori-3,'senza',{'text-anchor':'end'});tx(ax,x0-8,fuori+11,'picco',{'text-anchor':'end'});
    const pk=Object.fromEntries(K.filter(k=>k.classifica===cl&&k.picco!=null&&k.picco!=='').map(k=>[k.uscita,+k.picco]));let n=0;
    gs.forEach(g=>{const us=uscite.filter(u=>u.gruppo===g&&(fm.includes(u.formato)||pk[u.id])&&u.y>=da&&u.y<a+1).sort((p,q)=>p.y-q.y),c=col(g),dentro=us.filter(u=>pk[u.id]);
     if(dentro.length>1)el('path',{d:dentro.map((u,i)=>(i?'L':'M')+x(u.y)+' '+y(pk[u.id])).join(''),fill:'none',stroke:c,'stroke-width':2.5,opacity:.8},svg);
     us.forEach(u=>{const P=pk[u.id],X=x(u.y),Y=P?y(P):fuori+((n++%3)-1)*10,gg=el('g',{class:'hit',tabindex:0},svg);
      el('circle',{cx:X,cy:Y,r:P?7:5,fill:P?c:'var(--surface)',stroke:P?'var(--ink)':c,'stroke-width':P?1:2},gg);if(P&&P<=5)tx(svg,X,Y-12,P===1?'n. 1':P,{'text-anchor':'middle','font-weight':700,class:'halo','font-size':12});
      tocca(gg,S.scheda(u)+`<br>${o.classifiche[cl]}: ${P?P+'° posto':'nessun picco raccolto'}`,card)})});
    if(o.titolo)o.titolo(o.classifiche[cl],pk,cl)};
   if(o.controlli)ids.forEach((k,i)=>S.chip(o.controlli,o.classifiche[k],i===0,()=>{cl=k;draw()}));draw()};

  /* piccoli multipli: uscite per anno di ogni band */
  S.multipli=(box,o)=>{G.forEach(g=>{const f=document.createElement('figure');f.className='cf entra';const us=uscite.filter(u=>u.gruppo===g.id);
   f.innerHTML=`<h3>${g.nome}</h3><p class="sub2">${us.length} uscite · ${g.citta}</p><div class="scr"><svg viewBox="0 0 240 90" role="img" aria-label="Uscite per anno di ${g.nome}"></svg></div>`;box.appendChild(f);
   const svg=f.querySelector('svg'),x=v=>18+(v-o.da)/(o.a+1-o.da)*204;el('line',{x1:10,x2:230,y1:70,y2:70,stroke:'var(--hair)'},svg);[o.da,Math.round((o.da+o.a)/2),o.a].forEach(v=>tx(svg,x(v),86,v,{'text-anchor':'middle',fill:'var(--grey)','font-size':10}));
   if(o.banda)el('rect',{x:x(o.banda[0]),y:8,width:x(o.banda[1])-x(o.banda[0]),height:62,fill:'var(--spot)',opacity:.1},svg);
   const n={};us.forEach(u=>{const k=Math.floor(u.y);if(k<o.da||k>o.a)return;n[k]=(n[k]||0)+1;const gg=el('g',{class:'hit'},svg);S.segno(gg,u,x(k+.5),70-n[k]*13+5,5);hov(gg,S.scheda(u))})});
   if(FQ.entrata)FQ.entrata('.multipli .entra')};
  return S};
})();
