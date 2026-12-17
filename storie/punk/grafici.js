/* Frequenze · grafici propri della storia «Fuori registro» (punk, New York e Londra 1974–1979). Parte della pelle «punk».
   Spostati dalla pagina nel design system (migrazione sulla matrice, dicembre 2026) con lo stesso disegno: SVG a mano, senza librerie.
   Cercano nella pagina gli elementi con questi id (contratto fisso con la pagina della storia).
   const D=FQ.punk.dati(dati)   dalle tabelle comuni (FQ.dati) alla forma usata qui
   R.albero(D) #tree #selP #yr #treeCard · R.durate(D) #dur #durCtl · R.linea(D) #tl · R.pendenze(D) #slope #slopeCtl
   R.calendario(D) #cal #calCard (Sex Pistols) · R.clash(D) #clash · R.vita(D) #life #lossBtn · R.multipli(D) #sm
   R.rotte(D) #rotte · R.fanzine(D) #glue
   FQ.punk.nyc, FQ.punk.londra   fondo per S.mappa (strade, parchi, Tamigi) delle due città
   R.registro()   titoli stampati fuori registro e passi a volantino strappato (dopo FQ.testi, che scrive i titoli) */
(()=>{const FQ=window.FQ=window.FQ||{},R=FQ.punk=FQ.punk||{};
const LIV={oro:'Oro',platino:'Platino',argento:'Argento',diamante:'Diamante'};
R.dati=raw=>{const T=raw.tabelle,A=raw.altre||{},url=Object.fromEntries(T.fonti.map(f=>[f.id,f.url])),nome=Object.fromEntries(T.persone.map(p=>[p.id,p.nome])),f0=r=>url[(r.fonti||[])[0]]||'';
 const cl={};T.classifiche.forEach(c=>{(cl[c.uscita]=cl[c.uscita]||[]).push(c)});const ce={};T.certificazioni.forEach(c=>{(ce[c.uscita]=ce[c.uscita]||[]).push(c)});
 const pk=(id,k)=>(cl[id]||[]).find(c=>c.classifica===k)||null,pv=c=>c&&c.picco||null;
 const usc=(u,ku,ks)=>{const uk=pk(u.id,ku),us=pk(u.id,ks),nc=[];if(uk&&!uk.picco)nc.push('uk');if(us&&!us.picco)nc.push('us');
  const cs=(ce[u.id]||[]).map(c=>`${c.ente} ${c.multiplo?c.multiplo+'× ':''}${LIV[c.livello]||c.livello}`).join('; ');
  return {band:u.gruppo,titolo:u.titolo,uscita:u.data||'',picco_uk:pv(uk),picco_us:pv(us),settimane_uk:uk&&uk.settimane||null,non_in_classifica:nc.length?nc:undefined,certificazioni:cs||undefined,nota:u.nota,verifica:u.verifica,fonte:f0(u)}};
 return {band:T.gruppi.map(g=>Object.assign({id:g.id,nome:g.nome,citta:g.citta,serie:g.serie,nascita:g.inizio,fine:g.fine,nota:g.nota,antenato:g.ruolo==='antenato'||undefined,fonte:f0(g)},g.extra||{})),
  membri:T.membri.map(m=>({persona:nome[m.persona]||m.persona,band:m.gruppo,da:+m.da,a:+m.a,ruolo:m.ruolo,verifica:m.verifica,fonte:f0(m)})),
  album:T.uscite.filter(u=>u.formato==='album').map(u=>usc(u,'uk_album','us_album')),
  singoli:T.uscite.filter(u=>u.formato==='singolo').map(u=>usc(u,'uk_singoli','us_pop')),
  eventi:T.eventi.map(e=>({data:e.data,citta:e.citta,tipo:e.tipo,evento:e.testo,band:e.gruppo,luogo:e.luogo,fonte:f0(e)})),
  luoghi:T.luoghi.map(l=>Object.assign({},l,l.extra||{},{fonte:f0(l)})),
  morti:T.morti.map(m=>({persona:nome[m.persona]||m.persona,band:m.gruppo,data:m.data,causa:m.causa,verifica:m.verifica,fonte:f0(m)})),
  durate:A.durate||[],stampa:A.stampa||[],anarchy_tour:A.anarchy_tour||{}}};
let D,NY,BN,el,tx,$,$$;
const hov=(n,h)=>{FQ.hov(n,h);n.addEventListener('click',()=>{const f=n.closest('figure'),c=f&&f.querySelector('.card');if(c)c.innerHTML=h.replace(/<br>/g,' · ')})};
const pronto=d=>{D=d;({el,$,$$}=FQ);NY=new Set(D.band.filter(b=>b.citta==='New York').map(b=>b.id));BN=Object.fromEntries(D.band.map(b=>[b.id,b.nome]));
 tx=(p,x,y,s,a={})=>{const t=el('text',Object.assign({x,y},a),p);t.textContent=s;return t}};
const COL={ramones:'var(--ramones)',television:'var(--television)',neonboys:'var(--television)',psg:'var(--psg)',pistols:'var(--pistols)',strand:'var(--pistols)',clash:'var(--clash)',buzzcocks:'var(--buzzcocks)'};
const col=b=>COL[b]||(NY.has(b)?'#cfc8b8':'#8a8478');R.col=b=>col(b);
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');R.mmss=mmss;
const yf=d=>{const [y,m,g]=String(d).split('-').map(Number);return y+((m||6.5)-1)/12+((g||15)-1)/365};
const fmtD=d=>{const [y,m,g]=String(d).split('-');const M=['','gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];return (g?(+g)+' ':'')+(m?M[+m]+' ':'')+y};R.fmtD=fmtD;
R.albero=dd=>{pronto(dd);

 const svg=$('#tree'),order=['neonboys','strand','101ers','londonss','television','ramones','psg','blondie','talkingheads','heartbreakers','voidoids','pistols','clash','damned','banshees','slits','buzzcocks'];
 const X0=215,X1=885,Y0=1972,Y1=1981,x=y=>X0+(y-Y0)/(Y1-Y0)*(X1-X0);
 const byB={};D.membri.forEach(m=>(byB[m.band]=byB[m.band]||[]).push(m));
 const people=[...new Set(D.membri.map(m=>m.persona))].sort();
 const cnt={};D.membri.forEach(m=>cnt[m.persona]=(cnt[m.persona]||new Set()).add(m.band));
 const crossers=new Set(people.filter(p=>cnt[p].size>1));
 const ax=el('g',{class:'ax'},svg);for(let y=Y0;y<=Y1;y++){el('line',{x1:x(y),x2:x(y),y1:18,y2:630},ax);if(y<Y1)tx(ax,x(y)+3,14,y)}
 let yy=26;const bars=[],rowY={};
 order.forEach((b,bi)=>{const ms=byB[b]||[];const anc=D.band.find(d=>d.id===b).antenato;
  if(b==='television'||b==='pistols'){el('line',{x1:0,x2:900,y1:yy-3,y2:yy-3,stroke:'#151313','stroke-width':1.5},svg);}
  tx(svg,X0-8,yy+Math.max(ms.length,1)*7/2+4,BN[b].replace('Richard Hell and the Voidoids','Hell & the Voidoids').replace('Siouxsie and the Banshees','Siouxsie & Banshees')+(anc?' ·':''),{'text-anchor':'end',style:'font-weight:600;font-size:11px'});
  rowY[b]=yy;
  ms.forEach((m,i)=>{const y=yy+i*7,w=Math.max(x(m.a+1)-x(m.da),4);
   const r=el('rect',{x:x(m.da),y,width:w,height:5,fill:col(b),stroke:m.verifica?'#151313':'none','stroke-dasharray':m.verifica?'2 2':'', 'stroke-width':.8,class:'hit'},svg);
   r.dataset.p=m.persona;bars.push({r,m});hov(r,`<b>${m.persona}</b><br>${BN[b]} · ${m.ruolo}<br>${m.da}–${m.a}${m.verifica?'<br>⚠ '+m.verifica:''}`);r.onclick=()=>sel(m.persona)});
  yy+=Math.max(ms.length,1)*7+10});
 svg.setAttribute('viewBox',`0 0 900 ${yy+6}`);
 const links=el('g',{},svg);
 const s=$('#selP');s.innerHTML='<option value="">— tutti i musicisti —</option>'+people.map(p=>`<option>${p}</option>`).join('');
 let cur='',onlyX=false,yr=null;
 function paint(){bars.forEach(({r,m})=>{let on=true;if(cur)on=m.persona===cur;else if(onlyX)on=crossers.has(m.persona);if(yr&&!(m.da<=yr&&m.a>=yr))on=false;r.classList.toggle('dim',!on);r.setAttribute('fill',cur&&m.persona===cur?'#151313':col(m.band))});
  links.innerHTML='';if(cur){const ms=bars.filter(b=>b.m.persona===cur).sort((a,b)=>a.m.da-b.m.da);for(let i=1;i<ms.length;i++){const a=ms[i-1].r,b=ms[i].r;const x1=+a.getAttribute('x')+ +a.getAttribute('width'),y1=+a.getAttribute('y')+2.5,x2=+b.getAttribute('x'),y2=+b.getAttribute('y')+2.5;el('path',{d:`M${x1},${y1} C${x1+20},${y1} ${x2-20},${y2} ${x2},${y2}`,fill:'none',stroke:'#151313','stroke-width':1.8},links)}
  const list=D.membri.filter(m=>m.persona===cur).sort((a,b)=>a.da-b.da);$('#treeCard').innerHTML=`<b>${cur}</b> · `+list.map(m=>`${BN[m.band]} ${m.da}–${m.a} (${m.ruolo})`).join(' → ')}
  else $('#treeCard').textContent=onlyX?`${crossers.size} musicisti suonano in più di una band: ${[...crossers].join(', ')}.`:'Tocca una barra o scegli un musicista dal menu.'}
 function sel(p){cur=cur===p?'':p;s.value=cur;paint()}
 s.onchange=()=>{cur=s.value;paint()};
 $('#f-tree [data-x=cross]').onclick=e=>{onlyX=!onlyX;e.target.setAttribute('aria-pressed',onlyX);paint()};
 $('#yr').oninput=e=>{const v=+e.target.value;yr=v>=1980?null:v;$('#yrv').textContent=yr||'tutti';paint()};

};
R.durate=dd=>{pronto(dd);

 const svg=$('#dur'),rows=D.durate,X0=150,X1=880,mx=600,x=s=>X0+s/mx*(X1-X0);
 const ax=el('g',{class:'ax'},svg);for(let s=0;s<=600;s+=60){el('line',{x1:x(s),x2:x(s),y1:20,y2:300},ax);tx(ax,x(s),316,mmss(s),{'text-anchor':'middle'})}
 el('line',{x1:x(180),x2:x(180),y1:20,y2:300,stroke:'#151313','stroke-dasharray':'3 3'},svg);tx(svg,x(180)+4,30,'3:00',{class:'halo'});
 const gs=[];rows.forEach((r,i)=>{const y=45+i*55,g=el('g',{},svg);gs.push(g);tx(g,X0-10,y+4,r.album,{'text-anchor':'end',style:'font-weight:600'});tx(g,X0-10,y+18,r.anno,{'text-anchor':'end',fill:'#5f5a52'});
  el('line',{x1:X0,x2:X1,y1:y,y2:y,stroke:'#e6dfcf'},g);
  const avg=r.brani.reduce((a,b)=>a+b.secondi,0)/r.brani.length;el('line',{x1:x(avg),x2:x(avg),y1:y-14,y2:y+14,stroke:'#151313','stroke-width':2},g);
  const seen={};r.brani.forEach(b=>{const k=b.secondi;seen[k]=(seen[k]||0)+1;const c=el('circle',{cx:x(b.secondi),cy:y+(seen[k]-1)*-8,r:6,fill:col(r.band),stroke:'#151313','stroke-width':1,class:'hit'},g);hov(c,`<b>${b.titolo}</b><br>${r.album} (${r.anno}) · ${mmss(b.secondi)}`)});
  const lg=r.brani.reduce((a,b)=>b.secondi>a.secondi?b:a);if(lg.secondi>200)tx(g,x(lg.secondi)-10,y-12,lg.titolo+' '+mmss(lg.secondi),{class:'halo','text-anchor':'end'})});
 const ctl=$('#durCtl');[['Tutti',-1]].concat(rows.map((r,i)=>[r.album,i])).forEach(([n,i])=>{const b=document.createElement('button');b.className='chip';b.textContent=n;b.setAttribute('aria-pressed',i<0);b.onclick=()=>{$$('#durCtl .chip').forEach(c=>c.setAttribute('aria-pressed',c===b));gs.forEach((g,j)=>g.classList.toggle('dim',i>=0&&j!==i))};ctl.appendChild(b)});

};
R.linea=dd=>{pronto(dd);

 const svg=$('#tl'),X0=60,X1=880,x=y=>X0+(y-1972)/(1980.5-1972)*(X1-X0);
 const ax=el('g',{class:'ax'},svg);for(let y=1972;y<=1980;y++){el('line',{x1:x(y),x2:x(y),y1:20,y2:350},ax);tx(ax,x(y)+3,366,y)}
 const lanes=[['neonboys',40],['television',80],['psg',200]];
 lanes.forEach(([b,y0])=>{const ms=D.membri.filter(m=>m.band===b);tx(svg,X0,y0-8,BN[b],{style:'font-weight:600'});ms.forEach((m,i)=>{const r=el('rect',{x:x(m.da),y:y0+i*8,width:x(m.a+1)-x(m.da),height:6,fill:col(b),class:'hit'},svg);hov(r,`<b>${m.persona}</b><br>${BN[b]} · ${m.ruolo} · ${m.da}–${m.a}`)})});
 D.album.filter(a=>a.band==='psg'||a.band==='television').forEach((a,i)=>{const xx=x(yf(a.uscita)),y=a.band==='psg'?296:160;
  const d=el('path',{d:`M${xx},${y-9} l9,9 l-9,9 l-9,-9z`,fill:col(a.band),stroke:'#151313',class:'hit'},svg);
  tx(svg,xx,y+24,a.titolo,{'text-anchor':'middle',class:'halo',style:'font-weight:600'});tx(svg,xx,y+37,`US ${a.picco_us||'—'} / UK ${a.picco_uk||'—'}`,{'text-anchor':'middle',class:'halo',fill:'#5f5a52'});
  hov(d,`<b>${a.titolo}</b> (${fmtD(a.uscita)})<br>Billboard 200: ${a.picco_us?'n. '+a.picco_us:'non in classifica'}<br>UK: ${a.picco_uk?'n. '+a.picco_uk:'non in classifica'}${a.nota?'<br>'+a.nota:''}`)});

};
R.pendenze=dd=>{pronto(dd);

 const svg=$('#slope'),L=260,R=640,lg=v=>40+Math.log10(v)/Math.log10(200)*360,OUT=430;
 const ax=el('g',{class:'ax'},svg);[1,2,5,10,20,50,100,200].forEach(v=>{el('line',{x1:L,x2:R,y1:lg(v),y2:lg(v),'stroke-dasharray':'2 4'},ax);tx(ax,L-8,lg(v)+4,'n. '+v,{'text-anchor':'end'});tx(ax,R+8,lg(v)+4,'n. '+v)});
 tx(svg,L,22,'REGNO UNITO',{'text-anchor':'middle',style:'font-weight:600'});tx(svg,R,22,'STATI UNITI',{'text-anchor':'middle',style:'font-weight:600'});
 el('line',{x1:L-30,x2:R+30,y1:OUT-12,y2:OUT-12,stroke:'#151313'},svg);tx(svg,450,OUT+6,'non in classifica',{'text-anchor':'middle',fill:'#5f5a52'});
 const nc=(a,k)=>(a.non_in_classifica||[]).includes(k);const al=D.album.filter(a=>a.uscita<'1980'&&(a.picco_uk||nc(a,'uk'))&&(a.picco_us||nc(a,'us')));const lines=[];
 al.forEach(a=>{const y1=a.picco_uk?lg(a.picco_uk):OUT,y2=a.picco_us?lg(a.picco_us):OUT,ny=NY.has(a.band);
  const g=el('g',{class:'hit'},svg);el('line',{x1:L,y1,x2:R,y2,stroke:ny?'#a39c8c':'#151313','stroke-width':2,'stroke-dasharray':(!a.picco_uk||!a.picco_us)?'5 4':''},g);
  el('circle',{cx:L,cy:y1,r:4,fill:col(a.band),stroke:'#151313'},g);el('circle',{cx:R,cy:y2,r:4,fill:col(a.band),stroke:'#151313'},g);
  hov(g,`<b>${a.titolo}</b> · ${BN[a.band]}<br>UK ${a.picco_uk?'n. '+a.picco_uk:'—'} · US ${a.picco_us?'n. '+a.picco_us:'—'}`);lines.push({g,a})});
 /* etichette dirette a destra per alcune, senza sovrapposizioni */
 const lab=['Never Mind the Bollocks, Here\'s the Sex Pistols','Leave Home','Marquee Moon','Parallel Lines','Give \'Em Enough Rope','Horses'];let used=[];
 lines.filter(l=>lab.includes(l.a.titolo)).forEach(l=>{const left=!l.a.picco_us;let y=left?(l.a.picco_uk?lg(l.a.picco_uk):OUT):lg(l.a.picco_us);while(used.some(u=>u.s===left&&Math.abs(u.y-y)<13))y+=13;used.push({y,s:left});
  tx(svg,left?L-60:R+60,y+4,l.a.titolo.replace(', Here\'s the Sex Pistols',''),{class:'halo','text-anchor':left?'end':'start',style:'font-weight:600'})});
 const ctl=$('#slopeCtl');[['Tutte',null],['New York',true],['Londra e Manchester',false]].forEach(([n,v])=>{const b=document.createElement('button');b.className='chip';b.textContent=n;b.setAttribute('aria-pressed',v===null);b.onclick=()=>{$$('#slopeCtl .chip').forEach(c=>c.setAttribute('aria-pressed',c===b));lines.forEach(l=>l.g.classList.toggle('dim',v!==null&&NY.has(l.a.band)!==v))};ctl.appendChild(b)});

};
R.calendario=dd=>{pronto(dd);

 const svg=$('#cal'),X0=110,X1=880,a=1975.75,b=1978.15,x=v=>X0+(v-a)/(b-a)*(X1-X0);
 const lanes={concerto:60,contratto:120,disco:180,tv:240,formazione:240,morte:240};const nm={concerto:'Concerti',contratto:'Contratti',disco:'Dischi',tv:'TV e formazione'};
 const ax=el('g',{class:'ax'},svg);for(let y=1976;y<=1978;y++){el('line',{x1:x(y),x2:x(y),y1:30,y2:270},ax);tx(ax,x(y)+3,286,y)}
 for(let q=1976.25;q<1978;q+=.25){if(q%1)el('line',{x1:x(q),x2:x(q),y1:30,y2:270,stroke:'#eee7d8'},svg)}
 Object.entries(nm).forEach(([k,n])=>tx(svg,X0-10,lanes[k]+4,n,{'text-anchor':'end',style:'font-weight:600'}));
 const shp=(t,xx,y,dash)=>{const s={fill:'var(--pink)',stroke:'#151313','stroke-width':1.2,'stroke-dasharray':dash?'2 2':'',class:'hit'};
  if(t==='concerto')return el('circle',Object.assign({cx:xx,cy:y,r:6},s),svg);if(t==='contratto')return el('rect',Object.assign({x:xx-6,y:y-6,width:12,height:12},s),svg);
  if(t==='disco')return el('path',Object.assign({d:`M${xx},${y-8} l8,8 l-8,8 l-8,-8z`},s),svg);return el('path',Object.assign({d:`M${xx},${y-8} l8,14 h-16z`},s),svg)};
 const ev=D.eventi.filter(e=>e.band==='pistols'&&e.tipo!=='morte'&&e.data<'1978-02');const stack={};
 ev.forEach(e=>{const xx=x(yf(e.data)),k=e.tipo,bin=k+Math.round(xx/12);stack[bin]=(stack[bin]||0)+1;const y=lanes[k]-(stack[bin]-1)*14;
  const n=shp(k,xx,y,e.data.length<8);hov(n,`<b>${fmtD(e.data)}</b><br>${e.evento}`);n.onclick=()=>$('#calCard').innerHTML=`<b>${fmtD(e.data)}</b> · ${e.evento} · <a href="${e.fonte}">fonte</a>`});
 const ann=[['1976-12-01','Bill Grundy',240,-14],['1977-10-28','n. 1 UK',180,-16],['1978-01-14','Winterland',60,-14]];ann.forEach(([d,t,y,o])=>tx(svg,x(yf(d)),y+o-6,t,{'text-anchor':'middle',class:'halo'}));
 const e1=x(yf('1976-10-08')),e2=x(yf('1977-01-15'));el('line',{x1:e1,x2:e2,y1:136,y2:136,stroke:'#151313','stroke-width':2},svg);tx(svg,(e1+e2)/2,152,'EMI ~3 mesi',{'text-anchor':'middle',class:'halo'});

};
R.clash=dd=>{pronto(dd);

 const svg=$('#clash'),al=D.album.filter(a=>a.band==='clash'),X0=60,bw=46,y=v=>30+(v-1)/(150-1)*250;
 const ax=el('g',{class:'ax'},svg);[1,25,50,75,100,125,150].forEach(v=>{el('line',{x1:X0,x2:880,y1:y(v),y2:y(v)},ax);tx(ax,X0-8,y(v)+4,'n. '+v,{'text-anchor':'end'})});
 al.forEach((a,i)=>{const cx=170+i*260;[['uk','var(--clash)',a.picco_uk],['us','#f2a5ae',a.picco_us]].forEach(([k,c,v],j)=>{const xx=cx+j*(bw+8)-bw;
   const r=el('rect',{x:xx,y:y(1)-6,width:bw,height:y(v)-y(1)+6,fill:c,stroke:'#151313',class:'hit'},svg);tx(svg,xx+bw/2,y(v)+16,'n. '+v,{'text-anchor':'middle',class:'halo',style:'font-weight:600'});
   hov(r,`<b>${a.titolo}</b> (${fmtD(a.uscita)})<br>${k==='uk'?'Regno Unito':'Billboard 200'}: n. ${v}${a.nota?'<br>'+a.nota:''}`)});
  tx(svg,cx+4,306,a.titolo,{'text-anchor':'middle',style:'font-weight:600'})});
 tx(svg,880,18,'le barre scendono: più lunga = posizione peggiore',{'text-anchor':'end',fill:'#5f5a52'});

};
R.vita=dd=>{pronto(dd);

 const svg=$('#life'),X0=210,X1=880,a=1972,b=1997,x=v=>X0+(v-a)/(b-a)*(X1-X0);
 const bs=D.band.filter(b=>!b.antenato);const dur=b=>yf(b.fine)-yf(b.nascita);
 const ax=el('g',{class:'ax'},svg);el('rect',{x:x(1974),y:20,width:x(1980)-x(1974),height:360,fill:'#efe9dc'},svg);for(let y=1972;y<=1996;y+=2){el('line',{x1:x(y),x2:x(y),y1:20,y2:380},ax);tx(ax,x(y)+3,396,y)}
 const g=el('g',{},svg),loss=el('g',{style:'display:none'},svg);let sort='city';
 function draw(){g.innerHTML='';loss.innerHTML='';const L=[...bs].sort(sort==='len'?(p,q)=>dur(p)-dur(q):(p,q)=>(NY.has(q.id)-NY.has(p.id))||yf(p.nascita)-yf(q.nascita));
  L.forEach((bd,i)=>{const y=34+i*27;tx(g,X0-10,y+4,bd.nome,{'text-anchor':'end',style:'font-weight:600'});
   const r=el('rect',{x:x(yf(bd.nascita)),y:y-7,width:x(yf(bd.fine))-x(yf(bd.nascita)),height:14,fill:col(bd.id),stroke:'#151313',class:'hit'},g);
   hov(r,`<b>${bd.nome}</b><br>${fmtD(String(bd.nascita))} – ${fmtD(String(bd.fine))}${bd.nota?'<br>'+bd.nota:''}`);
   D.morti.filter(m=>m.band===bd.id).forEach(m=>{const xx=x(yf(m.data));const c=el('path',{d:`M${xx-5},${y-5} l10,10 m0,-10 l-10,10`,stroke:'#151313','stroke-width':2.2,class:'hit'},loss);
    const h=el('rect',{x:xx-7,y:y-7,width:14,height:14,fill:'transparent',class:'hit'},loss);hov(h,`<b>${m.persona}</b><br>${fmtD(String(m.data))} · ${m.causa}`)})})}
 draw();
 $('#lossBtn').onclick=e=>{const on=e.target.getAttribute('aria-pressed')!=='true';e.target.setAttribute('aria-pressed',on);loss.style.display=on?'':'none'};
 $$('#f-life [data-s]').forEach(btn=>btn.onclick=()=>{sort=btn.dataset.s;$$('#f-life [data-s]').forEach(c=>c.setAttribute('aria-pressed',c===btn));draw()});

};
R.multipli=dd=>{pronto(dd);

 const box=$('#sm'),nc=(a,k)=>(a.non_in_classifica||[]).includes(k);D.band.filter(b=>!b.antenato).forEach(bd=>{const al=D.album.filter(a=>a.band===bd.id&&a.uscita<'1980'&&(a.picco_uk||a.picco_us||nc(a,'uk')||nc(a,'us')));if(!al.length)return;
  const f=document.createElement('figure');f.className='cf';f.style.margin='0';const best=Math.min(...al.map(a=>a.picco_uk||999));
  f.innerHTML=`<h3 style="font-size:21px">${bd.nome}</h3><p class="sub2">${bd.citta} · migliore UK: ${best<999?'n. '+best:'—'}</p>`;
  const s=el('svg',{viewBox:'0 0 260 140'});const lg=v=>12+Math.log10(v)/Math.log10(200)*86;const w=215/al.length;
  [1,10,100].forEach(v=>{el('line',{x1:40,x2:255,y1:lg(v),y2:lg(v),stroke:'#cfc8b8'},s);tx(s,36,lg(v)+4,'n. '+v,{'text-anchor':'end',fill:'#5f5a52',style:'font-size:10px'})});
  el('line',{x1:40,x2:255,y1:110,y2:110,stroke:'#cfc8b8','stroke-dasharray':'3 3'},s);
  al.forEach((a,i)=>{const cx=40+i*w+w/2;
   if(a.picco_uk)el('circle',{cx:cx-4,cy:lg(a.picco_uk),r:5,fill:col(bd.id),stroke:'#151313',class:'an pop',style:`--d:${i*80}ms`},s);else if(nc(a,'uk'))el('circle',{cx:cx-4,cy:110,r:2.5,fill:'#5f5a52'},s);
   if(a.picco_us)el('circle',{cx:cx+4,cy:lg(a.picco_us),r:5,fill:'#fff',stroke:'#151313',class:'an pop',style:`--d:${i*80+40}ms`},s);else if(nc(a,'us'))el('circle',{cx:cx+4,cy:110,r:2.5,fill:'#5f5a52'},s);
   tx(s,cx,128,"'"+a.uscita.slice(2,4),{'text-anchor':'middle',fill:'#5f5a52',style:'font-size:10px'});
   const st=x=>a['picco_'+x]?'n. '+a['picco_'+x]:nc(a,x)?'non in classifica':'non disponibile';
   const h=el('rect',{x:cx-w/2,y:0,width:w,height:140,fill:'transparent'},s);hov(h,`<b>${a.titolo}</b> (${a.uscita.slice(0,4)})<br>UK ${st('uk')} · USA ${st('us')}${a.certificazioni?'<br>'+a.certificazioni:''}`)});
  f.appendChild(s);const c=document.createElement('div');c.className='card';f.appendChild(c);box.appendChild(f)});

};
R.rotte=dd=>{pronto(dd);
const svg=$('#rotte'),NYx=110,LDx=790,y0=130;
 [[NYx,'NEW YORK'],[LDx,'LONDRA']].forEach(([x,n])=>{el('circle',{cx:x,cy:y0,r:12,fill:'#151313'},svg);tx(svg,x,y0+40,n,{'text-anchor':'middle',style:"font:400 22px 'Anton',sans-serif"})});
 const R=[['luglio 1976','Ramones alla Roundhouse, 4 luglio 1976: primo concerto nel Regno Unito','ramones',1,-46],['dicembre 1976',"Heartbreakers in Gran Bretagna per l'Anarchy Tour; restano a Londra per cercare un contratto",'heartbreakers',1,-82],['aprile 1977','Damned al CBGB dal 7 al 10 aprile 1977: prima band punk britannica in America','damned',-1,46],['gennaio 1978','Sex Pistols in tour negli USA: ultimo concerto al Winterland di San Francisco, 14 gennaio 1978','pistols',-1,72],['febbraio 1979','Clash: primo tour nordamericano','clash',-1,98]];
 R.forEach(([d,t,b,dir,h])=>{const g=el('g',{class:'hit'},svg),a=dir>0?NYx+16:LDx-16,z=dir>0?LDx-16:NYx+16,mx=(a+z)/2;
  el('path',{d:`M${a},${y0} Q${mx},${y0+h*2} ${z},${y0}`,fill:'none',stroke:col(b)==='#cfc8b8'?'#8a8478':col(b),'stroke-width':3.5},g);
  el('path',{d:`M${z},${y0} l${-dir*14},${h<0?-12:12} l${dir*2},${h<0?14:-14}z`,fill:'#151313'},g);
  tx(g,mx,y0+h+(h<0?-2:12),d+' · '+BN[b],{'text-anchor':'middle',class:'halo',style:'font-weight:600'});hov(g,`<b>${d}</b><br>${t}`)});
 tx(svg,450,18,'sopra: da New York a Londra · sotto: da Londra all\'America',{'text-anchor':'middle',fill:'#5f5a52'});
};
R.fanzine=dd=>{pronto(dd);
const svg=$('#glue'),g=D.stampa[0],sc=260/Math.sqrt(g.tiratura_massima),s1=Math.sqrt(g.copie_iniziali)*sc;
 const d=el('defs',{},svg),p=el('pattern',{id:'gl',width:10,height:10,patternUnits:'userSpaceOnUse'},d);el('rect',{width:10,height:10,fill:'var(--yellow)'},p);el('circle',{cx:5,cy:5,r:2.2,fill:'#151313',opacity:.45},p);
 const a=el('rect',{x:120,y:290-s1,width:s1,height:s1,fill:'var(--pink)',stroke:'#151313','stroke-width':1.5,class:'hit'},svg);hov(a,`<b>Primo numero</b><br>${fmtD(g.primo_numero)} · circa ${g.copie_iniziali} copie`);tx(svg,120,290-s1-10,g.copie_iniziali+' copie',{style:'font-weight:600'});tx(svg,120,312,'n. 1 · '+fmtD(g.primo_numero),{fill:'#5f5a52'});
 const b=el('rect',{x:300,y:30,width:260,height:260,fill:'url(#gl)',stroke:'#151313','stroke-width':2,class:'hit'},svg);hov(b,`<b>Tiratura massima</b><br>${g.tiratura_massima.toLocaleString('it-IT')} copie`);
 tx(svg,430,170,'15.000',{'text-anchor':'middle',class:'halo',style:"font:400 54px 'Anton',sans-serif"});tx(svg,430,196,'copie, tiratura massima',{'text-anchor':'middle',class:'halo'});
 tx(svg,610,60,'12 numeri',{style:'font-weight:600'});for(let i=0;i<12;i++){el('rect',{x:610+(i%6)*40,y:76+Math.floor(i/6)*56,width:30,height:42,fill:'#efe9dc',stroke:'#151313'},svg);tx(svg,625+(i%6)*40,103+Math.floor(i/6)*56,i+1,{'text-anchor':'middle',style:'font-size:10px'})}
 tx(svg,610,212,'luglio 1976 – agosto 1977',{fill:'#5f5a52'});tx(svg,610,232,'fondata da Mark Perry',{fill:'#5f5a52'})
};
R.nyc={"aree": [{"tipo": "parco", "punti": [[-73.999, 40.7318], [-73.9965, 40.7322], [-73.9955, 40.7298], [-73.9982, 40.7294]]}, {"tipo": "parco", "punti": [[-73.9915, 40.7372], [-73.9898, 40.7377], [-73.9885, 40.7347], [-73.9903, 40.7342]]}], "linee": [{"tipo": "strada", "punti": [[-73.9965, 40.7155], [-73.9919, 40.7253], [-73.991, 40.729], [-73.9895, 40.735], [-73.9889, 40.7368], [-73.984, 40.7445]]}, {"tipo": "strada", "punti": [[-74.004, 40.717], [-73.996, 40.729], [-73.9912, 40.7345], [-73.9905, 40.736], [-73.9885, 40.745]]}, {"tipo": "strada", "punti": [[-74.005, 40.728], [-73.996, 40.7255], [-73.985, 40.722], [-73.9795, 40.72]]}, {"tipo": "strada", "punti": [[-74.005, 40.741], [-73.9905, 40.736], [-73.98, 40.731]]}, {"tipo": "via", "punti": [[-73.9888, 40.7232], [-73.9849, 40.7318], [-73.9806, 40.7376], [-73.9768, 40.743]]}, {"tipo": "via", "punti": [[-73.989, 40.729], [-73.983, 40.7265]]}, {"tipo": "via", "punti": [[-73.994, 40.721], [-73.987, 40.73]]}, {"tipo": "nome-solo", "nome": "BOWERY", "etichetta": [-73.9955, 40.7205], "angolo": -66, "punti": [[-73.9955, 40.7205]]}, {"tipo": "nome-solo", "nome": "BROADWAY", "etichetta": [-74.0012, 40.7215], "angolo": -60, "punti": [[-74.0012, 40.7215]]}, {"tipo": "nome-solo", "nome": "HOUSTON ST", "etichetta": [-73.9895, 40.7247], "angolo": -17, "punti": [[-73.9895, 40.7247]]}, {"tipo": "nome-solo", "nome": "14TH ST", "etichetta": [-74.0005, 40.7385], "angolo": -18, "punti": [[-74.0005, 40.7385]]}, {"tipo": "nome-solo", "nome": "PARK AVE S", "etichetta": [-73.9875, 40.742], "angolo": -58, "punti": [[-73.9875, 40.742]]}, {"tipo": "nome-solo", "nome": "2ND AVE", "etichetta": [-73.9775, 40.7395], "angolo": -57, "punti": [[-73.9775, 40.7395]]}, {"tipo": "nome-solo", "nome": "ST MARKS PL", "etichetta": [-73.985, 40.7283], "angolo": -20, "punti": [[-73.985, 40.7283]]}, {"tipo": "nome-solo", "nome": "UNION SQ", "etichetta": [-73.994, 40.733], "punti": [[-73.994, 40.733]]}, {"tipo": "nome-solo", "nome": "WASHINGTON SQ", "etichetta": [-74.0005, 40.728], "punti": [[-74.0005, 40.728]]}]};
R.londra={"aree": [{"tipo": "parco", "punti": [[-0.188, 51.511], [-0.16, 51.513], [-0.152, 51.503], [-0.188, 51.5025]]}, {"tipo": "parco", "punti": [[-0.159, 51.534], [-0.146, 51.532], [-0.145, 51.524], [-0.156, 51.5225], [-0.163, 51.527]]}], "linee": [{"tipo": "fiume", "punti": [[-0.2, 51.479], [-0.18, 51.484], [-0.165, 51.483], [-0.145, 51.487], [-0.124, 51.493], [-0.121, 51.501], [-0.119, 51.5075], [-0.108, 51.5095]]}, {"tipo": "strada", "punti": [[-0.1565, 51.4924], [-0.169, 51.4875], [-0.177, 51.483], [-0.186, 51.4805]]}, {"tipo": "strada", "punti": [[-0.1585, 51.5134], [-0.142, 51.5152], [-0.131, 51.5163]]}, {"tipo": "via", "punti": [[-0.131, 51.5163], [-0.128, 51.51]]}, {"tipo": "via", "punti": [[-0.142, 51.5152], [-0.1365, 51.51]]}, {"tipo": "via", "punti": [[-0.1585, 51.513], [-0.152, 51.503]]}, {"tipo": "via", "punti": [[-0.164, 51.5225], [-0.134, 51.526]]}, {"tipo": "strada", "punti": [[-0.138, 51.53], [-0.143, 51.539], [-0.153, 51.544]]}, {"tipo": "nome-solo", "nome": "TAMIGI", "etichetta": [-0.133, 51.489], "angolo": -20, "punti": [[-0.133, 51.489]]}, {"tipo": "nome-solo", "nome": "KING'S ROAD", "etichetta": [-0.1745, 51.4885], "angolo": -30, "punti": [[-0.1745, 51.4885]]}, {"tipo": "nome-solo", "nome": "OXFORD STREET", "etichetta": [-0.147, 51.5172], "angolo": -6, "punti": [[-0.147, 51.5172]]}, {"tipo": "nome-solo", "nome": "HYDE PARK", "etichetta": [-0.173, 51.5075], "punti": [[-0.173, 51.5075]]}, {"tipo": "nome-solo", "nome": "REGENT'S PARK", "etichetta": [-0.153, 51.5285], "punti": [[-0.153, 51.5285]]}, {"tipo": "nome-solo", "nome": "CAMDEN", "etichetta": [-0.134, 51.5355], "angolo": -50, "punti": [[-0.134, 51.5355]]}, {"tipo": "nome-solo", "nome": "CHARING CROSS RD", "etichetta": [-0.124, 51.512], "angolo": -80, "punti": [[-0.124, 51.512]]}]};
/* titoli stampati fuori registro, timbro all'ingresso, passi a volantino strappato, ingresso dei segni nei grafici */
R.registro=()=>{const {$,$$}=FQ;
 $$('.chh h2').forEach(h=>{h.classList.add('mr');h.dataset.mr=h.textContent});
 const h=$('.intro h1');if(h){h.classList.add('mr');h.dataset.mr=h.textContent}
 const stampIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('stamp');stampIO.unobserve(e.target)}}));$$('.chh h2').forEach(h=>stampIO.observe(h));
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 $$('.step>div').forEach(d=>{const pts=['0 1%','100% 0'];for(let x=100;x>=0;x-=5)pts.push(`${x}% ${(95+rnd()*5).toFixed(1)}%`);d.style.setProperty('--torn',`polygon(${pts.join(',')})`)});
 $$('.cf svg').forEach(svg=>{if(svg.closest('.scrolly'))return;let i=0;svg.querySelectorAll('circle.hit,rect.hit,path.hit,g.hit').forEach(n=>{if(n.closest('#sm')||n.classList.contains('an')||(n.tagName!=='g'&&n.parentNode.closest('g.hit')))return;n.classList.add('an',n.tagName==='rect'?(svg.id==='clash'?'barv':svg.id==='glue'?'pop':'bar'):n.tagName==='g'?'fade':'pop');n.style.setProperty('--d',Math.min(i++*14,700)+'ms')})});
 const figIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');figIO.unobserve(e.target)}}),{rootMargin:'0px 0px -15% 0px'});$$('.cf').forEach(f=>figIO.observe(f))};
})();
