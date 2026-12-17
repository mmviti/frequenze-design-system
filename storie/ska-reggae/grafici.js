/* Frequenze · grafici propri della storia «Riddim» (ska, rocksteady e reggae a Kingston, 1959–1984). Parte della pelle «ska-reggae».
   Spostati dalla pagina nel design system (migrazione sulla matrice, dicembre 2026) con lo stesso disegno: SVG a mano, senza librerie.
   Cercano nella pagina gli elementi con questi id (contratto fisso con la pagina della storia).
   const D=FQ.skaReggae.dati(dati)   dalle tabelle comuni (FQ.dati) alla forma usata qui
   R.albero(D) #tree #tsel · R.mappa(D) #map #msteps #mtitle (Kingston a passi, schema non in scala: i luoghi non hanno ancora coordinate;
   testi dei passi in testi.json, passi["sound-system-e-studi"], letti dopo FQ.testi) · R.singoli(D) #sing · R.kong(D) #kong · R.wailers(D) #wail
   R.solisti(D) #solo · R.roots(D) #roots · R.bolle(D) #bub · R.omicidi(D) #hom · R.perdite(D) #dead #dfil #dcard · R.settimane(D) #weeks */
(()=>{const FQ=window.FQ=window.FQ||{},R=FQ.skaReggae=FQ.skaReggae||{};
const LIV={oro:'Oro',platino:'Platino',argento:'Argento',diamante:'Diamante'};
/* artista dei singoli firmati «scena» (non ancora nei dati: da spostare in frequenze-dati) */
const ARTISTA={'Double Barrel':'Dave and Ansel Collins','Everything I Own':'Ken Boothe','Uptown Top Ranking':'Althea and Donna'};
R.dati=raw=>{const T=raw.tabelle,A=raw.altre||{},url=Object.fromEntries(T.fonti.map(f=>[f.id,f.url])),nome=Object.fromEntries(T.persone.map(p=>[p.id,p.nome])),f0=r=>url[(r.fonti||[])[0]]||'';
 const cl={};T.classifiche.forEach(c=>{(cl[c.uscita]=cl[c.uscita]||[]).push(c)});const ce={};T.certificazioni.forEach(c=>{(ce[c.uscita]=ce[c.uscita]||[]).push(c)});
 const pk=(id,k)=>(cl[id]||[]).find(c=>c.classifica===k)||null,pv=c=>c?c.picco:undefined;
 const ok=o=>{for(const k in o)if(o[k]===undefined||o[k]===null)delete o[k];return o};
 const lid=Object.fromEntries(T.luoghi.map(l=>[l.id,(l.extra||{}).id_raccolta||l.id]));
 const usc=u=>{const al=u.formato!=='singolo',uk=pk(u.id,al?'uk_album':'uk_singoli'),us=pk(u.id,al?'us_album':'us_pop'),rnb=pk(u.id,al?'us_rnb_album':'us_rnb'),nc=[];
  [['uk',uk],['us',us]].forEach(([k,c])=>{if(c&&c.picco==null)nc.push(k)});
  const cs=(ce[u.id]||[]).map(c=>`${c.ente} ${c.multiplo?c.multiplo+'× ':''}${LIV[c.livello]||c.livello}`).join('; ');
  return ok(Object.assign({band:u.gruppo,artista:ARTISTA[u.titolo],titolo:u.titolo,uscita:u.data,etichetta:u.etichetta,tipo:al&&u.tipo&&u.tipo!=='album'?u.tipo:undefined,produttore:u.produttore,studio:u.studio,
   picco_uk:pv(uk),sett_uk:uk&&uk.settimane,sett_n1_uk:uk&&uk.settimane_n1,ingresso_uk:uk&&uk.ingresso,picco_us:pv(us),sett_us:us&&us.settimane,picco_us_rnb:pv(rnb),
   picco_se:pv(pk(u.id,'se_album')),picco_jm:pv(pk(u.id,'jm_singoli')),non_in_classifica:nc.length?nc:undefined,certificazioni:cs||undefined,nota:u.nota,discordanza:u.discordanza,verifica:u.verifica,fonte:f0(u)},u.extra||{}))};
 return {band:T.gruppi.filter(g=>g.id!=='scena').map(g=>ok(Object.assign({id:g.id,nome:g.nome,citta:g.citta,serie:g.serie,nascita:g.inizio,fine:g.fine,nota:g.nota,fonte:f0(g)},g.extra||{}))),
  membri:T.membri.map(m=>ok({persona:nome[m.persona]||m.persona,band:m.gruppo,da:m.da==null?null:+m.da,a:m.a==null?null:+m.a,ruolo:m.ruolo,nota:m.nota,fonte:f0(m)})),
  album:T.uscite.filter(u=>u.formato!=='singolo').map(usc),singoli:T.uscite.filter(u=>u.formato==='singolo').map(usc),
  morti:T.morti.map(m=>ok({persona:nome[m.persona]||m.persona,band:m.gruppo||'scena',data:m.data,causa:m.causa,categoria:m.categoria==='tumore'?'cancro':m.categoria,luogo:m.luogo,nota:m.nota,verifica:m.verifica,fonte:f0(m)})),
  eventi:T.eventi.map(e=>ok({data:e.data,tipo:e.tipo,evento:e.testo,band:e.gruppo,luogo:e.luogo&&lid[e.luogo],nota:e.nota,verifica:e.verifica,fonte:f0(e)})),
  luoghi:T.luoghi.map(l=>ok({id:lid[l.id],nome:l.nome,tipo:l.tipo,indirizzo:l.indirizzo,anni:l.anni,nota:l.nota,fonte:f0(l)})),
  sanita:A.sanita||{}}};

let D,BN,IDS,el,tx,$,$$;
const hov=(n,h)=>FQ.hov(n,h);
const pronto=d=>{D=d;({el,$,$$}=FQ);BN=Object.fromEntries(D.band.map(b=>[b.id,b.nome]));Object.assign(BN,{scena:'Altri della scena',produttore:'Produttori',inner_circle:'Inner Circle'});IDS=D.band.map(b=>b.id);
 tx=(p,x,y,s,a={})=>{const t=el('text',Object.assign({x,y},a),p);t.textContent=s;return t}};
const col=b=>IDS.includes(b)?`var(--${b})`:'var(--other)';
const yf=d=>{const [y,m,g]=String(d).split('-').map(Number);return y+((m||6.5)-1)/12+((g||15)-1)/365};
const M=['','gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
const fmtD=d=>{if(!d)return '';const [y,m,g]=String(d).split('-');return (g?(+g)+' ':'')+(m?M[+m]+' ':'')+y};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cross=(p,cx,cy,r,c,cls='hit')=>{const g=el('g',{class:cls},p);el('rect',{x:cx-r-2,y:cy-r-2,width:2*r+4,height:2*r+4,fill:'transparent'},g);el('path',{d:`M${cx-r} ${cy-r}L${cx+r} ${cy+r}M${cx+r} ${cy-r}L${cx-r} ${cy+r}`,stroke:c,'stroke-width':3,'stroke-linecap':'round'},g);return g};
function axisX(g,x,y0,y1,from,to,step){const ax=el('g',{class:'ax'},g);for(let v=from;v<=to;v+=step){el('line',{x1:x(v),x2:x(v),y1:y0,y2:y1},ax);tx(ax,x(v),y1+16,v,{'text-anchor':'middle'})}}
R.fmtD=fmtD;
R.albero=dd=>{pronto(dd);
const svg=$('#tree'),sel=$('#tsel');const x0=230,x1=980,y0=20,rh=14;const x=v=>x0+(v-1961)/(1990-1961)*(x1-x0);
 const order=['skatalites','buster','millie','wailers','maytals','dekker','cliff','perry','tosh','bunny','spear','culture','uhuru'];
 const rows=[];order.forEach(b=>{const ms=D.membri.filter(m=>m.band===b);if(ms.length){rows.push({h:b});ms.forEach(m=>rows.push({m}))}});
 const H=y0+rows.length*rh+40;svg.setAttribute('viewBox',`0 0 1000 ${H}`);
 const grid=el('g',{class:'grid'},svg);axisX(grid,x,y0,H-30,1961,1990,3);
 const cnt={};D.membri.forEach(m=>{cnt[m.persona]=(cnt[m.persona]||new Set()).add(m.band)});const crossers=new Set(Object.keys(cnt).filter(p=>cnt[p].size>1));
 const bars=[];let y=y0;
 rows.forEach(r=>{if(r.h){tx(svg,8,y+11,BN[r.h],{'font-weight':600,fill:col(r.h)});y+=rh;return}
  const m=r.m,da=m.da??1961,a=Math.min(m.a??1990,1990);tx(svg,20,y+10,m.persona.length>30?m.persona.slice(0,29)+'…':m.persona);
  const rc=el('rect',{x:x(da),y:y+2,width:Math.max(4,x(a+1)-x(da)),height:rh-4,fill:col(m.band),class:'hit'},svg);
  if(m.a==null||m.da==null){rc.setAttribute('fill-opacity',.35);rc.setAttribute('stroke',col(m.band));rc.setAttribute('stroke-dasharray','3 2')}
  hov(rc,`<b>${esc(m.persona)}</b><br>${esc(BN[m.band])} · ${esc(m.ruolo)}<br>${m.da??'?'}–${m.a??'?'}`);
  rc.onclick=()=>{selp(m.persona);$('#tcard').innerHTML=`<b>${esc(m.persona)}</b> · ${esc(m.ruolo)}<br>${D.membri.filter(q=>q.persona===m.persona).map(q=>`${esc(BN[q.band])}: ${q.da??'?'}–${q.a??'?'}`).join('<br>')}${m.nota?'<br>Nota: '+esc(m.nota):''}<br><a href="${m.fonte}">fonte</a>`};
  bars.push({rc,m});y+=rh});
 [...new Set(D.membri.map(m=>m.persona))].sort().forEach(p=>{const o=document.createElement('option');o.textContent=p;sel.appendChild(o)});
 let cur='',yr=0,onlyX=false;
 function paint(){bars.forEach(({rc,m})=>{let on=true;if(cur)on=m.persona===cur;else if(onlyX)on=crossers.has(m.persona);if(yr&&!((m.da??0)<=yr&&(m.a??2100)>=yr))on=false;rc.classList.toggle('dim',!on)})}
 function selp(p){cur=cur===p?'':p;sel.value=cur;paint()}
 sel.onchange=()=>{cur=sel.value;paint()};
 $('#tyr').oninput=e=>{yr=+e.target.value;if(yr===1990){yr=0;$('#tyrv').textContent='tutti'}else $('#tyrv').textContent=yr;paint()};
 $('#tx').onclick=e=>{onlyX=!onlyX;e.target.setAttribute('aria-pressed',onlyX);paint()};
 $('#tlg').innerHTML=order.map(b=>`<span><i style="background:${col(b)}"></i>${esc(BN[b])}</span>`).join('')+'<span><i class="dash"></i>anni incompleti</span>';

};
R.mappa=dd=>{pronto(dd);
const svg=$('#map');
 const P={trenchtown:[150,250,'Trench Town'],studio_one:[230,190,'Studio One'],treasure_isle:[300,330,'Treasure Isle'],beverleys:[340,300,"Beverley's"],randys:[380,330,"Randy's"],hihat:[470,370,'Hi-Hat Club'],heroes_park:[400,250,'Heroes Park'],stadium:[500,200,'National Stadium'],hope_road:[430,110,'56 Hope Road'],tubby:[110,150,'King Tubby'],blackark:[60,90,'Black Ark'],joe_gibbs:[180,110,'Joe Gibbs'],carib:[350,170,'Carib Theatre'],dynamic:[260,270,'Dynamic Sound'],harry_j:[400,160,'Harry J'],bellevue:[560,330,'Bellevue']};
 el('rect',{x:10,y:10,width:620,height:440,fill:'none',stroke:'var(--hair)'},svg);
 el('path',{d:'M10 410 Q 200 380 330 405 T 630 395',fill:'none',stroke:'var(--grey)','stroke-dasharray':'6 4'},svg);tx(svg,520,430,'porto di Kingston',{fill:'var(--grey)'});
 tx(svg,20,30,'UPTOWN ↑',{fill:'var(--grey)'});tx(svg,20,440,'DOWNTOWN ↓',{fill:'var(--grey)'});
 const dots={};for(const k in P){const [cx,cy,n]=P[k];const g=el('g',{},svg);const c=el('circle',{cx,cy,r:8,fill:'var(--surface)',stroke:'var(--ink)','stroke-width':1.5},g);tx(g,cx+12,cy+4,n,{class:'halo'});dots[k]=c;const L=D.luoghi.find(l=>l.id===k);if(L)hov(c,`<b>${esc(L.nome)}</b><br>${esc(L.tipo)} · ${esc(L.indirizzo)}${L.anni?'<br>'+esc(L.anni):''}`)}
 const TP=(((FQ.testi&&FQ.testi.dati)||{}).passi||{})['sound-system-e-studi']||[],LU=[["studio_one"], ["beverleys"], ["studio_one", "trenchtown"], ["hihat"], ["treasure_isle"], ["tubby", "blackark"], ["carib"], ["hope_road", "heroes_park"], ["stadium"]];
 const steps=LU.map((l,k)=>[(TP[k]||{}).d||'',(TP[k]||{}).t||'',(TP[k]||{}).p||'',l]);
 const box=$('#msteps');steps.forEach((s,i)=>{const d=document.createElement('div');d.className='step';d.dataset.i=i;d.innerHTML=`<div><small>${s[0]}</small><h3>${s[1]}</h3><p>${s[2]}</p></div>`;box.appendChild(d)});
 const show=i=>{$$('#msteps .step').forEach(s=>s.classList.toggle('on',+s.dataset.i===i));for(const k in dots)dots[k].setAttribute('fill',steps[i][3].includes(k)?'var(--yellow)':'var(--surface)');$('#mtitle').textContent=steps[i][0]+' · '+steps[i][1]};
 const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)show(+e.target.dataset.i)}),{rootMargin:'-45% 0px -45% 0px'});$$('#msteps .step').forEach(s=>o.observe(s));show(0);

};
R.singoli=dd=>{pronto(dd);
const svg=$('#sing');const S=D.singoli.filter(s=>s.picco_uk&&s.ingresso_uk&&yf(s.ingresso_uk)<1981);
 const x0=60,x1=970,y0=20,y1=380;const x=v=>x0+(v-1964)/(1981-1964)*(x1-x0);const y=p=>y0+Math.log(p)/Math.log(75)*(y1-y0);
 const g=el('g',{class:'grid'},svg);axisX(g,x,y0,y1,1964,1980,2);
 [1,2,5,10,20,40,75].forEach(p=>{el('line',{x1:x0,x2:x1,y1:y(p),y2:y(p)},g);tx(svg,x0-8,y(p)+4,p,{'text-anchor':'end',fill:'var(--grey)'})});
 tx(svg,x0-8,12,'picco',{'text-anchor':'end',fill:'var(--grey)'});
 const pts=[];const placed=[];
 S.forEach(s=>{const cx=x(yf(s.ingresso_uk)),cy=y(s.picco_uk);const art=s.artista||BN[s.band];
  const c=s.picco_uk===1?el('path',{d:star(cx,cy,9),fill:col(s.band),stroke:'var(--ink)',class:'hit'},svg):el('circle',{cx,cy,r:6,fill:col(s.band),stroke:'var(--ink)',class:'hit'},svg);
  hov(c,`<b>${esc(s.titolo)}</b><br>${esc(art)}<br>n. ${s.picco_uk} · ${s.sett_uk??'?'} settimane · dal ${fmtD(s.ingresso_uk)}`);
  c.onclick=()=>{$('#scard').innerHTML=`<b>${esc(s.titolo)}</b> · ${esc(art)}<br>Picco UK ${s.picco_uk}${s.picco_us?' · USA '+s.picco_us:''} · ${s.sett_uk??'?'} settimane<br>${esc(s.nota||'')} ${esc(s.discordanza||'')}<br><a href="${s.fonte}">fonte</a>`};
  pts.push({c,s});
  if(s.picco_uk<=10){const cand=[[12,4,'start'],[-12,4,'end'],[0,-12,'middle'],[0,20,'middle']];let best=null;
   for(const [dx,dy,an] of cand){const w=s.titolo.length*6.6,lx=an==='start'?cx+dx:an==='end'?cx+dx-w:cx-w/2,ly=cy+dy-10;const r={x:lx,y:ly,w,h:13};const hit=placed.some(q=>!(r.x+r.w<q.x||q.x+q.w<r.x||r.y+r.h<q.y||q.y+q.h<r.y))||r.x<x0||r.x+r.w>995;if(!hit){best=[dx,dy,an,r];break}}
   if(best){placed.push(best[3]);tx(svg,cx+best[0],cy+best[1],s.titolo,{'text-anchor':best[2],class:'halo'})}}});
 const arts=[...new Set(S.map(s=>s.band))];const f=$('#sfil');let on=null;
 arts.forEach(b=>{const bt=document.createElement('button');bt.className='chip';bt.setAttribute('aria-pressed','false');bt.innerHTML=`<i style="display:inline-block;width:10px;height:10px;background:${col(b)};margin-right:6px"></i>${esc(BN[b])}`;bt.onclick=()=>{on=on===b?null:b;$$('#sfil .chip').forEach(q=>q.setAttribute('aria-pressed',q===bt&&on?'true':'false'));pts.forEach(({c,s})=>c.classList.toggle('dim',!!on&&s.band!==on))};f.appendChild(bt)});
 function star(cx,cy,r){let d='';for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,rr=i%2?r*.45:r;d+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1)}return d+'Z'}

};
R.kong=dd=>{pronto(dd);
const svg=$('#kong');const A=['dekker','cliff','maytals','perry','buster','skatalites'];const x0=230,x1=960;
 const S=D.singoli.filter(s=>s.picco_uk&&s.ingresso_uk&&yf(s.ingresso_uk)<1976);const mx=Math.max(...A.map(b=>S.filter(s=>s.band===b).length));
 const x=v=>x0+v/mx*(x1-x0-160);
 A.forEach((b,i)=>{const n=S.filter(s=>s.band===b);const y=20+i*38;tx(svg,x0-10,y+16,BN[b],{'text-anchor':'end'});
  n.forEach((s,j)=>{const r=el('rect',{x:x(j)+1,y,width:x(1)-x(0)-3,height:24,fill:col(b),stroke:'var(--ink)',class:'hit'},svg);hov(r,`<b>${esc(s.titolo)}</b><br>n. ${s.picco_uk} · ${fmtD(s.ingresso_uk)}`)});
  const best=n.length?Math.min(...n.map(s=>s.picco_uk)):null;tx(svg,x(n.length)+10,y+16,n.length?`${n.length} ${n.length===1?'ingresso':'ingressi'} · miglior picco n. ${best}`:'nessun ingresso',{class:'halo'})});

};
R.wailers=dd=>{pronto(dd);
const svg=$('#wail');const A=D.album.filter(a=>a.band==='wailers'&&a.uscita>='1973'&&a.uscita<'1985'&&a.tipo!=='cofanetto');
 const x0=60,x1=970,y0=30,y1=330;const x=i=>x0+40+i*(x1-x0-80)/(A.length-1);const y=p=>y0+Math.log(p)/Math.log(200)*(y1-y0);
 const g=el('g',{class:'grid ax'},svg);[1,5,10,20,50,100,200].forEach(p=>{el('line',{x1:x0,x2:x1,y1:y(p),y2:y(p)},g);tx(g,x0-8,y(p)+4,p,{'text-anchor':'end'})});
 el('line',{x1:x0,x2:x1,y1:y1+30,y2:y1+30,stroke:'var(--grey)','stroke-dasharray':'4 3'},svg);tx(svg,x0-8,y1+34,'fuori',{'text-anchor':'end',fill:'var(--grey)'});
 A.forEach((a,i)=>{const cx=x(i);const uk=a.picco_uk?y(a.picco_uk):y1+30,us=a.picco_us?y(a.picco_us):y1+30;
  el('line',{x1:cx,x2:cx,y1:uk,y2:us,stroke:'var(--ink)','stroke-width':1.5},svg);
  const u=el('circle',{cx,cy:us,r:7,fill:'var(--surface)',stroke:'var(--ink)','stroke-width':2,class:'hit'},svg);
  const k=el('circle',{cx,cy:uk,r:7,fill:'var(--wailers)',stroke:'var(--ink)',class:'hit'},svg);
  if(a.picco_uk)tx(svg,cx+10,uk+4,a.picco_uk,{class:'halo','font-weight':600});if(a.picco_us)tx(svg,cx+10,us+4,a.picco_us,{class:'halo'});
  tx(svg,cx,y1+56,a.titolo.length>14?a.titolo.slice(0,13)+'…':a.titolo,{'text-anchor':'middle'});tx(svg,cx,y1+70,a.uscita.slice(0,4),{'text-anchor':'middle',fill:'var(--grey)'});
  const h=`<b>${esc(a.titolo)}</b> (${fmtD(a.uscita)})<br>UK ${a.picco_uk??'fuori classifica'} · USA ${a.picco_us??'–'}`;[u,k].forEach(n=>{hov(n,h);n.onclick=()=>{$('#wcard').innerHTML=`<b>${esc(a.titolo)}</b> · ${esc(a.etichetta||'')} · ${fmtD(a.uscita)}<br>UK ${a.picco_uk??'fuori'}${a.sett_uk?' ('+a.sett_uk+' settimane)':''} · USA ${a.picco_us??'–'}<br>${esc(a.certificazioni||'nessuna certificazione nelle fonti')}<br>${esc(a.discordanza||'')}<br><a href="${a.fonte}">fonte</a>`}})});

};
R.solisti=dd=>{pronto(dd);
const svg=$('#solo');const A=D.album.filter(a=>['tosh','bunny','perry'].includes(a.band));const x0=60,x1=970,y0=30,y1=230;
 const x=v=>x0+(v-1975.5)/(1988-1975.5)*(x1-x0);const y=p=>y0+(p-1)/(200-1)*(y1-y0);
 const g=el('g',{class:'grid'},svg);axisX(g,x,y0,y1+40,1976,1987,1);[1,50,100,150,200].forEach(p=>{el('line',{x1:x0,x2:x1,y1:y(p),y2:y(p)},g);tx(svg,x0-8,y(p)+4,p,{'text-anchor':'end',fill:'var(--grey)'})});
 el('rect',{x:x0,y:y1+10,width:x1-x0,height:22,fill:'url(#hatch)'},svg);tx(svg,x0,y1+82,'fascia retinata: fuori dalla Billboard 200 o dato assente',{fill:'var(--grey)'});
 const def=el('defs',{},svg);const pt=el('pattern',{id:'hatch',width:6,height:6,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},def);el('line',{x1:0,y1:0,x2:0,y2:6,stroke:'#aaa','stroke-width':2},pt);
 const cnt={};A.forEach(a=>{const yr=+a.uscita.slice(0,4);const cy=a.picco_us?y(a.picco_us):y1+21;const k=yr+'|'+(a.picco_us?1:0);cnt[k]=(cnt[k]||0)+1;const cx=x(yr+.5)+(cnt[k]-1)*12-(a.picco_us?0:0);
  const c=el('circle',{cx:a.picco_us?cx:cx-8+(cnt[k]-1)*14,cy,r:7,fill:col(a.band),stroke:'var(--ink)',class:'hit'},svg);
  hov(c,`<b>${esc(a.titolo)}</b> · ${esc(BN[a.band])}<br>${a.uscita} · ${esc(a.etichetta||'')}<br>Billboard ${a.picco_us??'–'}${a.certificazioni?'<br>'+esc(a.certificazioni):''}`);
  if(a.picco_us)tx(svg,cx+10,cy+4,a.titolo+(a.certificazioni?' ◆':''),{class:'halo'})});
 $('#dlg').innerHTML=['tosh','bunny','perry'].map(b=>`<span><i style="background:${col(b)}"></i>${esc(BN[b])}</span>`).join('')+'<span>◆ certificato RIAA</span>';

};
R.roots=dd=>{pronto(dd);
const svg=$('#roots');const B=['spear','culture','uhuru'];const x0=170,x1=970;const x=v=>x0+(v-1973)/(1985-1973)*(x1-x0);
 const def=el('defs',{},svg);const pt=el('pattern',{id:'hatch2',width:6,height:6,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},def);el('line',{x1:0,y1:0,x2:0,y2:6,stroke:'#aaa','stroke-width':2},pt);
 const g=el('g',{class:'grid'},svg);axisX(g,x,10,230,1973,1985,1);
 B.forEach((b,i)=>{const y=20+i*70;tx(svg,x0-10,y+28,BN[b],{'text-anchor':'end','font-weight':600});
  if(b==='spear')el('rect',{x:x0,y,width:x1-x0,height:50,fill:'url(#hatch2)',opacity:.6},svg);
  const per={};D.album.filter(a=>a.band===b&&a.uscita<'1985').forEach(a=>{const yr=+a.uscita.slice(0,4);per[yr]=(per[yr]||0)+1;const cx=x(yr)+8+(per[yr]-1)*18;
   const r=el('rect',{x:cx-7,y:y+10,width:14,height:30,fill:a.picco_uk?'var(--ink)':col(b),stroke:'var(--ink)',class:'hit'},svg);
   hov(r,`<b>${esc(a.titolo)}</b> (${a.uscita})<br>${esc(a.etichetta||'')}<br>UK ${a.picco_uk??'fuori classifica'}`);
   if(a.picco_uk)tx(svg,cx,y+6,'n. '+a.picco_uk,{'text-anchor':'middle',class:'halo'})})});

};
R.bolle=dd=>{pronto(dd);
const svg=$('#bub');let mode='uk',only='';
 const units=(a)=>{const c=a.certificazioni||'';if(mode==='us'){let m=c.match(/RIAA (\d+)× Platino/);if(m)return +m[1]*1e6;if(/RIAA Platino/.test(c))return 1e6;if(/RIAA Oro/.test(c))return 5e5;return 0}
  let m=c.match(/BPI (\d+)× Platino/);if(m)return +m[1]*3e5;if(/BPI Platino/.test(c))return 3e5;if(/BPI Oro/.test(c))return 1e5;if(/BPI Argento/.test(c))return 6e4;return 0};
 const x0=60,x1=900,y0=60,y1=410;const x=v=>x0+(v-1964)/(1985-1964)*(x1-x0);const y=p=>y0+Math.log(p)/Math.log(200)*(y1-y0);
 function draw(){svg.innerHTML='';const g=el('g',{class:'grid'},svg);axisX(g,x,y0,y1,1964,1984,2);[1,2,5,10,20,50,100,200].forEach(p=>{el('line',{x1:x0,x2:x1,y1:y(p),y2:y(p)},g);tx(svg,x0-8,y(p)+4,p,{'text-anchor':'end',fill:'var(--grey)'})});
  const A=D.album.filter(a=>(mode==='uk'?a.picco_uk:a.picco_us)&&a.uscita<'1985').filter(a=>!only||a.band===only);
  const mx=mode==='us'?18e6:48e5;const rr=u=>4+Math.sqrt(u/mx)*50;
  A.sort((p,q)=>units(q)-units(p)).forEach(a=>{const p=mode==='uk'?a.picco_uk:a.picco_us;const cx=x(yf(a.uscita)),cy=y(p);const u=units(a);
   const c=el('circle',{cx,cy,r:rr(u),fill:col(a.band),'fill-opacity':.55,stroke:'var(--ink)',class:'hit'},svg);
   hov(c,`<b>${esc(a.titolo)}</b> · ${esc(BN[a.band])}<br>${a.uscita} · picco ${p}<br>${esc(a.certificazioni||'nessuna certificazione')}`);
   if(u>=1e6||(mode==='uk'&&u>=3e5)||p<=5){const R=cx+rr(u)+4+a.titolo.length*7>995;tx(svg,R?cx-rr(u)-4:cx+rr(u)+4,cy+4,a.titolo,{class:'halo','text-anchor':R?'end':'start'})}})}
 $('#bu').onclick=()=>{mode='uk';$('#bu').setAttribute('aria-pressed','true');$('#bs').setAttribute('aria-pressed','false');draw()};
 $('#bs').onclick=()=>{mode='us';$('#bs').setAttribute('aria-pressed','true');$('#bu').setAttribute('aria-pressed','false');draw()};
 const bs=[...new Set(D.album.map(a=>a.band))];bs.forEach(b=>{const o=document.createElement('option');o.value=b;o.textContent=BN[b];$('#bb').appendChild(o)});$('#bb').onchange=e=>{only=e.target.value;draw()};
 $('#blg').innerHTML=bs.map(b=>`<span><i style="background:${col(b)}"></i>${esc(BN[b])}</span>`).join('');draw();

};
R.omicidi=dd=>{pronto(dd);
const svg=$('#hom');const S=D.sanita;const x0=60,x1=960,y0=20,y1=320;const x=v=>x0+(v-1970)/(1990-1970)*(x1-x0);const y=v=>y1-v/1000*(y1-y0);
 const def=el('defs',{},svg);const pt=el('pattern',{id:'hatch3',width:6,height:6,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},def);el('line',{x1:0,y1:0,x2:0,y2:6,stroke:'#bbb','stroke-width':2},pt);
 const g=el('g',{class:'grid'},svg);axisX(g,x,y0,y1,1970,1990,2);[0,200,400,600,800,1000].forEach(v=>{el('line',{x1:x0,x2:x1,y1:y(v),y2:y(v)},g);tx(svg,x0-8,y(v)+4,v,{'text-anchor':'end',fill:'var(--grey)'})});
 const all={...S.serie_blog};for(let a=1970;a<=1990;a++){const k=String(a);if(all[k]==null&&S.serie_gleaner[k]==null)el('rect',{x:x(a-.5),y:y0,width:x(1)-x(0),height:y1-y0,fill:'url(#hatch3)'},svg)}
 [['1976.47','stato d\'emergenza'],['1976.92','attentato a Marley'],['1978.3','One Love Peace Concert'],['1980.83','elezioni']].forEach(([v,t],i)=>{el('line',{x1:x(+v),x2:x(+v),y1:y0,y2:y1,stroke:'var(--pink)','stroke-dasharray':'2 3'},svg);tx(svg,x(+v)+4,y1-70+i*14,t,{fill:'var(--pink)',class:'halo'})});
 let d='',pen=false;Object.entries(S.serie_blog).forEach(([k,v])=>{if(v==null){pen=false;return}d+=(pen?'L':'M')+x(+k)+' '+y(v)+' ';pen=true});
 el('path',{d,fill:'none',stroke:'var(--grey)','stroke-width':2,'stroke-dasharray':'6 4'},svg);
 Object.entries(S.serie_blog).forEach(([k,v])=>{if(v==null)return;const c=el('circle',{cx:x(+k),cy:y(v),r:3,fill:'var(--grey)',class:'hit'},svg);hov(c,`<b>${k}</b>: ${v} (blog)`)});
 Object.entries(S.serie_gleaner).forEach(([k,v])=>{const c=el('circle',{cx:x(+k),cy:y(v),r:7,fill:'var(--ink)',class:'hit'},svg);hov(c,`<b>${k}</b>: ${v} (Gleaner)`);tx(svg,x(+k)+10,y(v)+4,v,{class:'halo','font-weight':600})});
 D.morti.filter(m=>m.categoria==='omicidio'&&+m.data.slice(0,4)<=1990).forEach(m=>{const cx=x(yf(m.data));const t=cross(svg,cx,y1+30,6,'var(--pink)');hov(t,`<b>${esc(m.persona)}</b><br>${fmtD(m.data)} · ${esc(m.causa)}`)});
 cross(svg,x0+6,y1+50,5,'var(--pink)','');tx(svg,x0+18,y1+54,'musicisti uccisi (sotto l\'asse)',{fill:'var(--grey)'});

};
R.perdite=dd=>{pronto(dd);
const svg=$('#dead');const CAT={omicidio:['ucciso','var(--pink)'],cancro:['cancro','#6a4c93'],cuore:['cuore','#1f6f8b'],ictus:['ictus','#2e8b57'],malattia:['altra malattia','#9c5a1c'],covid:['COVID-19','#e08a00'],incidente:['incidente','#5e5547'],'non resa pubblica':['non resa pubblica','#8a8070']};
 let on=null;const x0=40,x1=970,y0=20,y1=300;const x=v=>x0+(v-1968)/(2027-1968)*(x1-x0);
 const f=$('#dfil');Object.entries(CAT).forEach(([k,[n,c]])=>{const b=document.createElement('button');b.className='chip';b.setAttribute('aria-pressed','false');b.innerHTML=`<span style="color:${c};font-weight:700">✕</span> ${n}`;b.onclick=()=>{on=on===k?null:k;$$('#dfil .chip').forEach(q=>q.setAttribute('aria-pressed',q===b&&on?'true':'false'));draw()};f.appendChild(b)});
 function draw(){svg.innerHTML='';const g=el('g',{class:'grid'},svg);axisX(g,x,y0,y1,1970,2025,5);
  el('rect',{x:x(1983),y:y0,width:x(2000)-x(1983),height:y1-y0,fill:'var(--pink)',opacity:.07},svg);tx(svg,x(1983)+4,y0+12,'1983–1999',{fill:'var(--pink)'});
  const st={};D.morti.forEach(m=>{const yr=+m.data.slice(0,4);st[yr]=(st[yr]||0)+1;const cx=x(yr+.5),cy=y1-10-(st[yr]-1)*20;const [n,c]=CAT[m.categoria]||['?','#888'];
   const t=cross(svg,cx,cy,6,c,'hit'+(on&&on!==m.categoria?' dim':''));
   hov(t,`<b>${esc(m.persona)}</b> · ${esc(BN[m.band]||m.band)}<br>${fmtD(m.data)}<br>${esc(m.causa)}`);
   t.onclick=()=>{$('#dcard').innerHTML=`<b>${esc(m.persona)}</b> · ${esc(BN[m.band]||m.band)}<br>${fmtD(m.data)}${m.luogo?' · '+esc(m.luogo):''}<br>Causa: ${esc(m.causa)}${m.nota?'<br>'+esc(m.nota):''}${m.verifica?'<br>Da verificare: '+esc(m.verifica):''}<br><a href="${m.fonte}">fonte</a>`}})}
 draw();

};
R.settimane=dd=>{pronto(dd);
const svg=$('#weeks');const A=D.album.filter(a=>a.band==='wailers'&&a.sett_uk&&a.uscita<'1987');const mx=Math.max(...A.map(a=>a.sett_uk));
 const x0=190,x1=900;const x=v=>x0+Math.sqrt(v/mx)*(x1-x0);
 A.forEach((a,i)=>{const y=10+i*25;tx(svg,x0-8,y+14,a.titolo,{'text-anchor':'end'});el('rect',{x:x0,y,width:x(a.sett_uk)-x0,height:18,fill:a.titolo==='Legend'?'var(--wailers)':'var(--ink)'},svg);tx(svg,x(a.sett_uk)+6,y+14,a.sett_uk.toLocaleString('it-IT')+' sett.',{class:'halo'})});
 svg.setAttribute('viewBox',`0 0 1000 ${20+A.length*25}`);
 tx(svg,x0,16+A.length*25,'scala a radice quadrata: Legend schiaccerebbe tutti gli altri',{fill:'var(--grey)'});svg.setAttribute('viewBox',`0 0 1000 ${30+A.length*25}`);
 const N=D.singoli.filter(s=>s.picco_uk===1).sort((p,q)=>p.ingresso_uk.localeCompare(q.ingresso_uk));
 $('#n1').innerHTML='<table class="mini"><tr><th>Ingresso</th><th>Brano</th><th>Artista</th><th>Settimane (al n. 1)</th></tr>'+N.map(s=>`<tr><td>${fmtD(s.ingresso_uk)}</td><td>${esc(s.titolo)}</td><td>${esc(s.artista||BN[s.band])}</td><td>${s.sett_uk} (${s.sett_n1_uk??'?'})</td></tr>`).join('')+'</table>';

};
})();
