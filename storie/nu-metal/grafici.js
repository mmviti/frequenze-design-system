/* Frequenze · grafici propri della storia «Sette corde» (nu metal, 1993–2003). Parte della pelle «nu-metal».
   Spostati dalla pagina nel design system (migrazione sulla matrice, dicembre 2026), con lo stesso disegno di prima: SVG a mano,
   senza librerie. Cercano nella pagina gli elementi con questi id (contratto fisso con la pagina della storia).
   const D=FQ.nuMetal.dati(dati)   dalle tabelle comuni (FQ.dati) alla forma usata qui
   R.albero(D) #tree #selP #onlyX #yr · R.korn(D) #korn · R.deftones(D) #def · R.primaSettimana(D) #fw #fwCtl · R.numeriUno(D) #n1
   R.slipknot(D) #sk · R.settimaneUK(D) #wk · R.bolle(D) #bub · R.produttori(D) #mx · R.tour(D) #tour
   R.perdite(D) #loss #lossCtl #lossCard  le morti per oppioidi sintetici negli Stati Uniti (NCHS) e le croci dei musicisti
   R.multipli(D) #sm · R.glitch()  il titolo che si spezza all'ingresso (dopo FQ.testi, che scrive i titoli) */
(()=>{const FQ=window.FQ=window.FQ||{},R=FQ.nuMetal=FQ.nuMetal||{};
const LIV={oro:'Oro',platino:'Platino',diamante:'Diamante'};
R.dati=raw=>{const T=raw.tabelle,A=raw.altre||{},url=Object.fromEntries(T.fonti.map(f=>[f.id,f.url])),nome=Object.fromEntries(T.persone.map(p=>[p.id,p.nome])),f0=r=>url[(r.fonti||[])[0]]||'';
 const cl={};T.classifiche.forEach(c=>{(cl[c.uscita]=cl[c.uscita]||[]).push(c)});const ce={};T.certificazioni.forEach(c=>{if(c.ente==='RIAA')(ce[c.uscita]=ce[c.uscita]||[]).push(c)});
 const pk=(id,k)=>(cl[id]||[]).find(c=>c.classifica===k)||null;
 const riaa=id=>{const v=c=>c.livello==='diamante'?10*(c.multiplo||1):c.livello==='platino'?(c.multiplo||1):.5;const c=(ce[id]||[]).sort((a,b)=>v(b)-v(a))[0];return c?(c.multiplo?c.multiplo+'× ':'')+(LIV[c.livello]||c.livello):null};
 const lista=s=>s?String(s).split(/;\s*/):undefined;
 return {band:T.gruppi.map(g=>({id:g.id,nome:g.nome,citta:g.citta,antenato:g.ruolo==='antenato',contorno:g.ruolo==='contorno'})),
  membri:T.membri.map(m=>({persona:nome[m.persona]||m.persona,band:m.gruppo,da:+m.da,a:+m.a,ruolo:m.ruolo,nota:m.nota,fonte:f0(m)})),
  album:T.uscite.map(u=>{const us=pk(u.id,'us_album'),uk=pk(u.id,'uk_album');return Object.assign({band:u.gruppo,titolo:u.titolo,uscita:u.data||'',etichetta:u.etichetta,picco_us:us&&us.picco||null,picco_uk:uk&&uk.picco||null,sett_uk:uk&&uk.settimane||undefined,
   riaa:riaa(u.id),produttore:lista(u.produttore),studio:lista(u.studio),nota:u.nota,discordanza:u.discordanza,verifica:u.verifica,fonte:f0(u)},u.extra||{})}),
  morti:T.morti.map(m=>({persona:nome[m.persona]||m.persona,band:m.gruppo,data:m.data,causa:m.causa,categoria:m.categoria,nota:m.nota,fonte:f0(m)})),
  eventi:T.eventi.map(e=>({data:e.data,tipo:e.tipo,evento:e.testo,band:e.gruppo,fonte:f0(e)})),
  luoghi:T.luoghi,sanita:A.sanita||{serie:{}},tour:A.tour||[]}};
const MAIN=['korn','deftones','limp','soad','slipknot','lp'];R.MAIN=MAIN;
let D,BN,el,tx,$,$$,hov;
const pronto=d=>{D=d;BN=Object.fromEntries(D.band.map(b=>[b.id,b.nome]));R.BN=BN;({el,$,$$}=FQ);hov=FQ.hov;
 tx=(p,x,y,s,a={})=>{const t=el('text',Object.assign({x,y},a),p);t.textContent=s;return t}};

const col=b=>MAIN.includes(b)?`var(--${b})`:'var(--other)';
const yf=d=>{const [y,m,g]=String(d).split('-').map(Number);return y+((m||6.5)-1)/12+((g||15)-1)/365};
const fmtD=d=>{const [y,m,g]=String(d).split('-');const M=['','gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];return (g?(+g)+' ':'')+(m?M[+m]+' ':'')+y};
const nf=n=>n.toLocaleString('it-IT');
const mult=c=>{if(!c)return 0;if(/Diamante/.test(c)&&!/×/.test(c))return 10;const m=c.match(/(\d+)×\s*Platino/);if(m)return +m[1];if(/Platino/.test(c))return 1;if(/Oro/.test(c))return .5;return 0};
function chips(box,items,onPick){items.forEach(([n,v],i)=>{const b=document.createElement('button');b.className='chip';b.textContent=n;b.setAttribute('aria-pressed',i===0);b.onclick=()=>{[...box.children].forEach(c=>c.setAttribute('aria-pressed',c===b));onPick(v)};box.appendChild(b)})}
R.albero=d=>{pronto(d);

 const svg=$('#tree'),order=['lapd','sexart','korn','orgy','deftones','housepain','limp','soil','soad','slipknot','greydaze','lp'];
 const X0=190,X1=885,Y0=1988,Y1=2027,x=y=>X0+(y-Y0)/(Y1-Y0)*(X1-X0);
 const byB={};D.membri.forEach(m=>(byB[m.band]=byB[m.band]||[]).push(m));
 const people=[...new Set(D.membri.map(m=>m.persona))].sort();
 const cnt={};D.membri.forEach(m=>(cnt[m.persona]=cnt[m.persona]||new Set()).add(m.band));
 const crossers=new Set(people.filter(p=>cnt[p].size>1));
 const ax=el('g',{class:'ax'},svg);for(let y=1988;y<=2026;y+=2){el('line',{x1:x(y),x2:x(y),y1:18,y2:850},ax);tx(ax,x(y)+2,14,"'"+String(y).slice(2))}
 el('rect',{x:x(1993),y:18,width:x(2004)-x(1993),height:832,fill:'#9fb7d9',opacity:.12},svg);
 let yy=28;const bars=[];
 order.forEach(b=>{const ms=byB[b]||[];const bd=D.band.find(d=>d.id===b);const sub=!MAIN.includes(b);
  tx(svg,X0-8,yy+8,bd.nome,{'text-anchor':'end',style:'font-weight:600'+(sub?';opacity:.7':'')});if(sub)tx(svg,X0-8,yy+21,bd.antenato?'antenato':'contorno',{'text-anchor':'end',fill:'#525a66'});
  const rows={};let n=0;ms.forEach(m=>{if(!(m.persona in rows))rows[m.persona]=n++});
  ms.forEach(m=>{const y=yy+rows[m.persona]*9,w=Math.max(x(m.a+1)-x(m.da),4);
   const r=el('rect',{x:x(m.da),y,width:w,height:6,fill:col(b),stroke:m.verifica?'#0b0d10':'none','stroke-dasharray':m.verifica?'2 2':'','stroke-width':.8,class:'hit'},svg);
   bars.push({r,m});hov(r,`<b>${m.persona}</b><br>${BN[b]} · ${m.ruolo} · ${m.da}–${m.a===2026?'oggi':m.a}${m.nota?'<br>'+m.nota:''}${m.verifica?'<br><i>Da confermare: '+m.verifica+'</i>':''}`);r.onclick=()=>sel(m.persona)});
  yy+=Math.max(n,2)*9+16});
 const links=el('g',{},svg);
 const s=$('#selP');s.innerHTML='<option value="">— tutti i musicisti —</option>'+people.map(p=>`<option>${p}</option>`).join('');
 let cur='',onlyX=false,yr=null;
 function paint(){bars.forEach(({r,m})=>{let on=true;if(cur)on=m.persona===cur;else if(onlyX)on=crossers.has(m.persona);if(yr&&!(m.da<=yr&&m.a>=yr))on=false;r.classList.toggle('dim',!on)});
  links.innerHTML='';if(cur){const ms=bars.filter(b=>b.m.persona===cur).sort((a,b)=>a.m.da-b.m.da);for(let i=1;i<ms.length;i++){const a=ms[i-1].r,b=ms[i].r;const x1=+a.getAttribute('x')+ +a.getAttribute('width'),y1=+a.getAttribute('y')+3,x2=+b.getAttribute('x'),y2=+b.getAttribute('y')+3;el('path',{d:`M${x1},${y1} C${x1+24},${y1} ${x2-24},${y2} ${x2},${y2}`,fill:'none',stroke:'#3f6b00','stroke-width':1.8},links)}
   const list=D.membri.filter(m=>m.persona===cur).sort((a,b)=>a.da-b.da);$('#treeCard').innerHTML=`<b>${cur}</b> · `+list.map(m=>`${BN[m.band]} ${m.da}–${m.a===2026?'oggi':m.a} (${m.ruolo})`).join(' → ')}}
 function sel(p){cur=cur===p?'':p;s.value=cur;paint()}
 s.onchange=()=>{cur=s.value;paint()};
 $('#onlyX').onclick=e=>{onlyX=!onlyX;e.target.setAttribute('aria-pressed',onlyX);paint()};
 $('#yr').oninput=e=>{const v=+e.target.value;yr=v>2026?null:v;$('#yrv').textContent=yr||'tutti';paint()};

};
R.korn=d=>{pronto(d);

 const svg=$('#korn'),al=D.album.filter(a=>a.band==='korn'),lg=v=>30+Math.log10(v)/Math.log10(200)*280,OUT=330;
 const ax=el('g',{class:'ax'},svg);[1,2,5,10,20,50,100,200].forEach(v=>{el('line',{x1:70,x2:890,y1:lg(v),y2:lg(v)},ax);tx(ax,62,lg(v)+4,'n. '+v,{'text-anchor':'end'})});
 const w=820/al.length;al.forEach((a,i)=>{const cx=70+w*i+w/2;
  const yU=a.picco_us?lg(a.picco_us):OUT,yK=a.picco_uk?lg(a.picco_uk):OUT;
  el('line',{x1:cx,x2:cx,y1:yU,y2:yK,stroke:'#93a0ae','stroke-width':2,'stroke-dasharray':a.picco_uk?'':'4 3'},svg);
  const c1=el('circle',{cx,cy:yU,r:9,fill:'var(--korn)',stroke:'#e6e9ed','stroke-width':1.5,class:'hit an pop',style:`--d:${i*.08}s`},svg);
  const c2=el('circle',{cx,cy:yK,r:7,fill:'#161a20',stroke:'var(--korn)','stroke-width':2.5,class:'hit',...(a.picco_uk?{}:{'stroke-dasharray':'3 2'})},svg);
  tx(svg,cx+13,yU+4,'n. '+a.picco_us,{class:'halo',style:'font-weight:600'});
  tx(svg,cx,i%2?354:340,a.titolo.length>22?a.titolo.slice(0,21)+'…':a.titolo,{'text-anchor':'middle'});
  const h=`<b>${a.titolo}</b> (${fmtD(a.uscita)})<br>Billboard 200: n. ${a.picco_us} · UK: ${a.picco_uk?'n. '+a.picco_uk:'non registrato'}<br>RIAA: ${a.riaa||'—'}${a.prima_settimana?'<br>Prima settimana: '+nf(a.prima_settimana):''}${a.discordanza?'<br><i>'+a.discordanza+'</i>':''}`;hov(c1,h);hov(c2,h)});

};
R.deftones=d=>{pronto(d);

 const svg=$('#def'),X0=170,X1=885,a=1988,b=2027,x=v=>X0+(v-a)/(b-a)*(X1-X0);
 const ax=el('g',{class:'ax'},svg);for(let y=1988;y<=2026;y+=2){el('line',{x1:x(y),x2:x(y),y1:20,y2:320},ax);tx(ax,x(y)+2,334,"'"+String(y).slice(2))}
 const ms=D.membri.filter(m=>m.band==='deftones');const rows={};let n=0;ms.forEach(m=>{if(!(m.persona in rows))rows[m.persona]=n++});
 Object.keys(rows).forEach(p=>tx(svg,X0-8,40+rows[p]*22+8,p,{'text-anchor':'end'}));
 ms.forEach(m=>{const y=40+rows[m.persona]*22;const r=el('rect',{x:x(m.da),y,width:x(m.a+1)-x(m.da),height:12,fill:'var(--deftones)',class:'hit'},svg);r.onclick=()=>$('#defCard').innerHTML=`<b>${m.persona}</b> · ${m.ruolo} · ${m.da}–${m.a===2026?'oggi':m.a}${m.nota?' · '+m.nota:''}`;hov(r,`<b>${m.persona}</b><br>${m.ruolo} · ${m.da}–${m.a===2026?'oggi':m.a}`)});
 const ya=40+n*22+24;tx(svg,X0-8,ya+4,'Album',{'text-anchor':'end',style:'font-weight:600'});
 D.album.filter(a=>a.band==='deftones').forEach((a,i)=>{const xx=x(yf(a.uscita));const d=el('path',{d:`M${xx},${ya-10} l10,10 l-10,10 l-10,-10z`,fill:a.picco_us?'var(--deftones)':'none',stroke:'var(--deftones)','stroke-width':2,class:'hit'},svg);
  tx(svg,xx,ya+[-16,30,-30,44,-16][i%5],a.titolo+(a.picco_us?' · n. '+a.picco_us:''),{'text-anchor':'middle',class:'halo'});
  const h=`<b>${a.titolo}</b> (${fmtD(a.uscita)})<br>Produttori: ${(a.produttore||[]).join(', ')||'—'}<br>Billboard 200: ${a.picco_us?'n. '+a.picco_us:'non in classifica'} · RIAA: ${a.riaa}${a.nota?'<br>'+a.nota:''}`;hov(d,h);d.onclick=()=>$('#defCard').innerHTML=h});
 const cc=D.morti.find(m=>m.persona==='Chi Cheng');const xc=x(yf(cc.data)),yc=40+rows['Chi Cheng']*22+6;el('path',{d:`M${xc-5},${yc-5} l10,10 m0,-10 l-10,10`,stroke:'#0b0d10','stroke-width':2},svg);

};
R.primaSettimana=d=>{pronto(d);

 const svg=$('#fw'),X0=330,X1=860,mx=1100000,x=v=>X0+v/mx*(X1-X0);
 const al=D.album.filter(a=>a.prima_settimana).sort((p,q)=>q.prima_settimana-p.prima_settimana);
 const ax=el('g',{class:'ax'},svg);for(let v=0;v<=1000000;v+=250000){el('line',{x1:x(v),x2:x(v),y1:14,y2:500},ax);tx(ax,x(v),512,v?nf(v/1000)+' mila':'0',{'text-anchor':'middle'})}
 const gs=[];al.forEach((a,i)=>{const y=22+i*26,g=el('g',{},svg);gs.push({g,a});
  tx(g,X0-8,y+12,a.titolo.length>34?a.titolo.slice(0,33)+'…':a.titolo,{'text-anchor':'end'});
  const r=el('rect',{x:X0,y,width:x(a.prima_settimana)-X0,height:16,fill:col(a.band),stroke:a.verifica?'#e6e9ed':'none','stroke-dasharray':a.verifica?'3 2':'',class:'hit an bar',style:`--d:${i*.04}s`},g);
  tx(g,x(a.prima_settimana)+6,y+12,nf(a.prima_settimana),{class:'halo'});
  hov(r,`<b>${a.titolo}</b><br>${BN[a.band]} · ${fmtD(a.uscita)}<br>${nf(a.prima_settimana)} copie · picco n. ${a.picco_us}${a.verifica?'<br><i>'+a.verifica+'</i>':''}`)});
 chips($('#fwCtl'),[['Tutte',null]].concat(MAIN.map(b=>[BN[b],b])),v=>gs.forEach(({g,a})=>g.classList.toggle('dim',v&&a.band!==v)));

};
R.numeriUno=d=>{pronto(d);

 const svg=$('#n1'),X0=160,X1=880,a=1998,b=2006,x=v=>X0+(v-a)/(b-a)*(X1-X0);
 const al=D.album.filter(a=>a.picco_us===1&&a.uscita>='1998'&&a.uscita<'2006');
 const bands=[...new Set(al.map(a=>a.band))].sort((p,q)=>(MAIN.indexOf(p)+1||99)-(MAIN.indexOf(q)+1||99));
 const ax=el('g',{class:'ax'},svg);for(let y=a;y<=b;y++){el('line',{x1:x(y),x2:x(y),y1:20,y2:320},ax);if(y<b)tx(ax,x(y+.5),336,y,{'text-anchor':'middle'})}
 $('#n1T').textContent=al.length+' album nu metal al n. 1 in otto anni';const x9=x(yf('2001-09-11'));el('line',{x1:x9,x2:x9,y1:20,y2:320,stroke:'#ff3b30','stroke-dasharray':'3 3'},svg);tx(svg,x9+4,30,'11 settembre 2001',{class:'halo'});
 bands.forEach((bd,i)=>{const y=60+i*(250/bands.length);tx(svg,X0-10,y+4,BN[bd],{'text-anchor':'end',style:'font-weight:600'});el('line',{x1:X0,x2:X1,y1:y,y2:y,stroke:'#2c333d'},svg);
  al.filter(q=>q.band===bd).forEach(q=>{const xx=x(yf(q.uscita));const c=el('circle',{cx:xx,cy:y,r:10,fill:col(bd),stroke:'#0b0d10','stroke-width':1.5,class:'hit an pop',style:`--d:${(yf(q.uscita)-1998)*.08}s`},svg);tx(svg,xx,y+(q.titolo==='Hypnotize'?26:-15),q.titolo.length>18?q.titolo.slice(0,17)+'…':q.titolo,{'text-anchor':'middle',class:'halo'});
   const h=`<b>${q.titolo}</b> · ${BN[bd]}<br>Uscita ${fmtD(q.uscita)}${q.prima_settimana?' · '+nf(q.prima_settimana)+' copie la prima settimana':''}${q.nota?'<br>'+q.nota:''}`;hov(c,h);c.onclick=()=>$('#n1Card').innerHTML=h})});

};
R.slipknot=d=>{pronto(d);

 const svg=$('#sk'),X0=230,X1=885,a=1995,b=2027,x=v=>X0+(v-a)/(b-a)*(X1-X0);
 const ax=el('g',{class:'ax'},svg);for(let y=1995;y<=2026;y+=2){el('line',{x1:x(y),x2:x(y),y1:14,y2:440},ax);tx(ax,x(y)+2,456,"'"+String(y).slice(2))}
 const ms=D.membri.filter(m=>m.band==='slipknot');const lanes=['0','1','2','3','4','5','6','7','8','—'];
 lanes.forEach((n,i)=>{const y=24+i*38;tx(svg,X0-150,y+16,n==='—'?'senza numero':'#'+n,{style:'font:800 16px Unbounded,sans-serif'});
  const lm=ms.filter(m=>(m.num||'—')===n);lm.forEach((m,j)=>{const yy=y+(n==='—'?(j%4)*8:j%2*12);const h=n==='—'?6:12;
   const r=el('rect',{x:x(m.da),y:yy,width:x(m.a+1)-x(m.da),height:h,fill:'var(--slipknot)',stroke:'#161a20',class:'hit an bar',style:`--d:${i*.05}s`},svg);
   if(n!=='—')tx(svg,x(m.da)+4,yy+10,m.persona,{style:'font-size:10px',fill:'#111'});
   hov(r,`<b>${m.persona}</b><br>${m.ruolo} · ${m.da}–${m.a===2026?'oggi':m.a}${m.nota?'<br>'+m.nota:''}`)})});
 D.morti.filter(m=>m.band==='slipknot').forEach(m=>{const xx=x(yf(m.data));el('line',{x1:xx,x2:xx,y1:14,y2:440,stroke:'#e6e9ed','stroke-dasharray':'2 3'},svg);tx(svg,xx+3,440,'✕ '+m.persona,{class:'halo'})});

};
R.settimaneUK=d=>{pronto(d);

 const svg=$('#wk'),X0=330,X1=860,mx=220,x=v=>X0+v/mx*(X1-X0);
 const al=D.album.filter(a=>a.sett_uk&&a.uscita<'2008').sort((p,q)=>q.sett_uk-p.sett_uk);
 const ax=el('g',{class:'ax'},svg);for(let v=0;v<=200;v+=50){el('line',{x1:x(v),x2:x(v),y1:14,y2:500},ax);tx(ax,x(v),512,v+' sett.',{'text-anchor':'middle'})}
 al.forEach((a,i)=>{const y=20+i*(470/al.length),h=Math.min(16,470/al.length-4);tx(svg,X0-8,y+h-3,a.titolo.length>34?a.titolo.slice(0,33)+'…':a.titolo,{'text-anchor':'end'});
  const r=el('rect',{x:X0,y,width:x(a.sett_uk)-X0,height:h,fill:col(a.band),class:'hit an bar',style:`--d:${i*.03}s`},svg);tx(svg,x(a.sett_uk)+5,y+h-3,a.sett_uk,{class:'halo'});
  hov(r,`<b>${a.titolo}</b> · ${BN[a.band]}<br>${a.sett_uk} settimane · picco UK n. ${a.picco_uk}`)});

};
R.bolle=d=>{pronto(d);

 const svg=$('#bub'),X0=60,X1=880,a=1994,b=2008,x=v=>X0+(v-a)/(b-a)*(X1-X0),lg=v=>52+Math.log10(v)/Math.log10(150)*370;
 const ax=el('g',{class:'ax'},svg);[1,2,5,10,20,50,100].forEach(v=>{el('line',{x1:X0,x2:X1,y1:lg(v),y2:lg(v)},ax);tx(ax,X0-6,lg(v)+4,'n. '+v,{'text-anchor':'end'})});for(let y=a;y<=b;y+=2)tx(ax,x(y),448,y,{'text-anchor':'middle'});
 const al=D.album.filter(q=>q.picco_us&&q.uscita<'2008').sort((p,q)=>mult(q.riaa)-mult(p.riaa));const nodes=[];
 al.forEach(q=>{const r=4+Math.sqrt(mult(q.riaa))*7;const cx=x(yf(q.uscita)),cy=lg(q.picco_us);const c=el('circle',{cx,cy,r,fill:col(q.band),'fill-opacity':MAIN.includes(q.band)?.75:.45,stroke:'#e6e9ed','stroke-width':1,class:'hit an pop',style:`--d:${(yf(q.uscita)-1994)*.05}s`},svg);nodes.push({c,q,cx,cy,r});
  hov(c,`<b>${q.titolo}</b> · ${BN[q.band]}<br>${fmtD(q.uscita)} · Billboard 200 n. ${q.picco_us}<br>RIAA: ${q.riaa||'nessuna'}`)});
 /* etichette a candidati */
 const placed=[];const lab=nodes.filter(n=>mult(n.q.riaa)>=5||n.q.titolo==='Korn');
 lab.forEach(n=>{const t=n.q.titolo.length>22?n.q.titolo.slice(0,21)+'…':n.q.titolo,w=t.length*6.6;const cands=[[n.cx+n.r+4,n.cy+4,'start'],[n.cx-n.r-4,n.cy+4,'end'],[n.cx,n.cy-n.r-5,'middle'],[n.cx,n.cy+n.r+13,'middle']];
  let best=null,bs=1e9;cands.forEach(([px,py,an])=>{const x0=an==='start'?px:an==='end'?px-w:px-w/2;const box=[x0,py-10,x0+w,py+2];let s=0;placed.forEach(p=>{if(!(box[2]<p[0]||box[0]>p[2]||box[3]<p[1]||box[1]>p[3]))s+=10});nodes.forEach(o=>{if(o!==n&&o.cx>box[0]-o.r&&o.cx<box[2]+o.r&&o.cy>box[1]-o.r&&o.cy<box[3]+o.r)s+=1});if(box[0]<X0||box[2]>895)s+=20;if(s<bs){bs=s;best=[px,py,an,box]}});
  placed.push(best[3]);tx(svg,best[0],best[1],t,{'text-anchor':best[2],class:'halo'})});
 chips($('#bubCtl'),[['Tutte',null]].concat(MAIN.map(b=>[BN[b],b])).concat([['Contorno','other']]),v=>nodes.forEach(n=>n.c.classList.toggle('dim',v&&(v==='other'?MAIN.includes(n.q.band):n.q.band!==v))));

};
R.produttori=d=>{pronto(d);

 const svg=$('#mx'),al=D.album.filter(a=>a.produttore&&MAIN.includes(a.band)&&a.uscita<'2005').sort((p,q)=>p.uscita<q.uscita?-1:1);
 const cnt={};al.forEach(a=>a.produttore.forEach(p=>{p=p.replace(/ \(.*\)/,'');cnt[p]=(cnt[p]||0)+1}));const pr=Object.keys(cnt).filter(p=>cnt[p]>1||['Don Gilmore','Brendan O\'Brien','Michael Beinhorn'].includes(p)).sort((p,q)=>cnt[q]-cnt[p]);
 const X0=170,cw=(850-X0)/al.length,Y0=150,rh=(390-Y0)/pr.length;
 pr.forEach((p,i)=>{tx(svg,X0-8,Y0+i*rh+rh/2+4,p,{'text-anchor':'end'});el('line',{x1:X0,x2:890,y1:Y0+i*rh,y2:Y0+i*rh,stroke:'#c3c9d1'},svg)});
 al.forEach((a,j)=>{const cx=X0+j*cw+cw/2;const t=tx(svg,0,0,a.titolo.length>17?a.titolo.slice(0,16)+'…':a.titolo,{transform:`translate(${cx+3},${Y0-8}) rotate(-55)`});
  pr.forEach((p,i)=>{if(a.produttore.some(q=>q.startsWith(p))){const r=el('rect',{x:cx-cw*.35,y:Y0+i*rh+rh*.15,width:cw*.7,height:rh*.7,fill:col(a.band),class:'hit'},svg);hov(r,`<b>${a.titolo}</b> · ${BN[a.band]}<br>${a.produttore.join(', ')}<br>Studio: ${(a.studio||[]).join(', ')||'—'}`)}})});

};
R.tour=d=>{pronto(d);

 const svg=$('#tour'),X0=170,X1=880,a=1998,b=2002,x=v=>X0+(v-a)/(b-a)*(X1-X0);
 const ax=el('g',{class:'ax'},svg);for(let y=a;y<=b;y++){el('line',{x1:x(y),x2:x(y),y1:10,y2:190},ax);tx(ax,x(y)+3,206,y)}
 D.tour.forEach((t,i)=>{const y=24+i*40;tx(svg,X0-8,y+12,t.nome+' '+t.anno,{'text-anchor':'end'});
  const s=t.da?yf(t.da):t.anno+.67,e=t.a?yf(t.a):t.anno+.84;const r=el('rect',{x:x(s),y,width:Math.max(x(e)-x(s),6),height:16,fill:'var(--chrome)',stroke:'#0b0d10','stroke-dasharray':t.da?'':'3 2',class:'hit'},svg);
  tx(svg,x(e)+8,y+12,t.band.map(b=>BN[b]).join(', ')+' + '+t.altri.slice(0,2).join(', '),{class:'halo'});
  hov(r,`<b>${t.nome} ${t.anno}</b><br>${t.da?fmtD(t.da)+' – '+fmtD(t.a):'date non indicate'}<br>${t.band.map(b=>BN[b]).concat(t.altri).join(', ')}${t.nota?'<br>'+t.nota:''}`)});

};
R.perdite=d=>{pronto(d);

 const svg=$('#loss'),X0=70,X1=860,a=1993,b=2027,x=v=>X0+(v-a)/(b-a)*(X1-X0),S=D.sanita.serie,mx=80000,y=v=>330-v/mx*290;
 const ax=el('g',{class:'ax'},svg);[0,20000,40000,60000,80000].forEach(v=>{el('line',{x1:X0,x2:X1,y1:y(v),y2:y(v)},ax);tx(ax,X0-6,y(v)+4,nf(v/1000)+'k',{'text-anchor':'end'})});for(let yy=1995;yy<=2025;yy+=5)tx(ax,x(yy),348,yy,{'text-anchor':'middle'});
 el('rect',{x:x(1993),y:y(mx),width:x(2002)-x(1993),height:y(0)-y(mx),fill:'none',stroke:'#525a66','stroke-dasharray':'4 4'},svg);tx(svg,x(1997.5),y(40000),'dati non in questa serie',{'text-anchor':'middle',fill:'#93a0ae'});
 const ks=Object.keys(S).map(Number);el('path',{d:'M'+ks.map(k=>x(k+.5)+','+y(S[k])).join('L'),fill:'none',stroke:'#e6e9ed','stroke-width':2.2,class:'an draw'},svg);
 ks.forEach(k=>{const c=el('circle',{cx:x(k+.5),cy:y(S[k]),r:4,fill:'#e6e9ed',class:'hit'},svg);hov(c,`<b>${k}</b><br>${nf(S[k])} morti`)});
 const C={cuore:'#9fb7d9',overdose:'#ff6a00',suicidio:'#b48cff',malattia:'#93a0ae'},CN={cuore:'arresto cardiaco',overdose:'overdose',suicidio:'suicidio',malattia:'malattia'};
 const cr=[];D.morti.forEach((m,i)=>{const xx=x(yf(m.data)),yy=y(S[+m.data.slice(0,4)]||0)-26-(i%2)*18;const g=el('g',{class:'hit'},svg);el('path',{d:`M${xx-6},${yy-6} l12,12 m0,-12 l-12,12`,stroke:C[m.categoria],'stroke-width':3},g);el('rect',{x:xx-9,y:yy-9,width:18,height:18,fill:'transparent'},g);tx(g,xx,yy-12,m.persona,{'text-anchor':'middle',class:'halo'});cr.push({g,m});
  const h=`<b>${m.persona}</b> · ${BN[m.band]}<br>${fmtD(m.data)} · ${m.causa}${m.nota?'<br>'+m.nota:''}`;hov(g,h);g.onclick=()=>$('#lossCard').innerHTML=h+` · <a href="${m.fonte}">fonte</a>`});
 chips($('#lossCtl'),[['Tutte le cause',null]].concat(Object.keys(C).map(k=>[CN[k],k])),v=>cr.forEach(({g,m})=>g.classList.toggle('dim',v&&m.categoria!==v)));

};
R.multipli=d=>{pronto(d);

 const box=$('#sm');MAIN.forEach(bd=>{const al=D.album.filter(a=>a.band===bd);const f=document.createElement('figure');f.className='cf';f.style.margin='0';
  f.innerHTML=`<h3 style="font-size:17px">${BN[bd]}</h3><p class="sub2">picco Billboard 200 per album · scala log</p>`;
  const s=el('svg',{viewBox:'0 0 260 120'}),a=1994,b=2008,x=v=>30+(v-a)/(b-a)*222,lg=v=>12+Math.log10(v)/Math.log10(150)*96;
  el('rect',{x:x(1993),y:6,width:x(2004)-x(1993),height:106,fill:'#9fb7d9',opacity:.2},s);
  [1,10,100].forEach(v=>{el('line',{x1:30,x2:255,y1:lg(v),y2:lg(v),stroke:'#c3c9d1'},s);tx(s,26,lg(v)+4,v,{'text-anchor':'end',fill:'#525a66'})});
  const pts=al.filter(q=>q.picco_us).map(q=>[x(yf(q.uscita)),lg(Math.min(q.picco_us,150)),q]);el('path',{d:'M'+pts.map(p=>p[0]+','+p[1]).join('L'),fill:'none',stroke:col(bd),'stroke-width':1.5},s);
  [1994,2003,2007].forEach(y=>tx(s,x(y),119,"'"+String(y).slice(2),{'text-anchor':'middle',fill:'#525a66',style:'font-size:9px'}));pts.forEach(([cx,cy,q])=>{const c=el('circle',{cx,cy,r:4,fill:col(bd),stroke:'#0b0d10',class:'hit'},s);hov(c,`<b>${q.titolo}</b> (${q.uscita.slice(0,4)})<br>n. ${q.picco_us}`)});
  f.appendChild(s);box.appendChild(f)});

};
R.glitch=()=>{const {$$}=FQ;
$$('.chh h2,.intro h1').forEach(h=>h.dataset.g=h.textContent);
 const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const n=e.target;io.unobserve(n);if(n.matches('.cf'))n.classList.add('in');else if(!red)n.classList.add('gl')}),{rootMargin:'0px 0px -15% 0px'});
 $$('.cf,.chh h2,.intro h1').forEach(n=>io.observe(n));
};
})();
