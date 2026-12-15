/* Frequenze · grafici propri della storia «Desafinado» (bossa nova, Rio de Janeiro 1956–1967). Parte della pelle «bossa-nova».
   Spostati dalla pagina nel design system (migrazione sulla matrice, dicembre 2026), con lo stesso disegno di prima.
   const D=FQ.bossaNova.dati(dati)        dalle tabelle comuni (FQ.dati) alla forma usata da questi grafici
   FQ.bossaNova.jobim(D, svg, card)        linea del tempo di Jobim per tipo (canzoni, dischi, teatro e film, premi, concerti)
   FQ.bossaNova.joao(svg)                  sessioni e uscite di Chega de Saudade, 1958–1959
   FQ.bossaNova.vinicius(D, svg)           i partner di Vinicius nel tempo
   FQ.bossaNova.nara(svg)                  album di Nara Leão per anno
   FQ.bossaNova.formazioni(D, svg, card, scelta, anno, annoUscita)   formazioni dei gruppi
   FQ.bossaNova.classifiche(D, svg, controlli)   picchi USA e UK di album e singoli
   FQ.bossaNova.bolle(D, svg, controlli)   picchi USA, certificazioni RIAA e Grammy
   FQ.bossaNova.etichette(D, svg)          matrice etichette × dischi
   FQ.bossaNova.grammy(D, box)             piccoli multipli: Grammy per anno
   DA SPOSTARE NEI DATI: le date delle sessioni di João Gilberto e il conteggio degli album di Nara Leão sono ancora scritti qui
   (vengono dalla pagina com'era): vanno in frequenze-dati (eventi e uscite) e poi letti dalle tabelle. */
(()=>{const FQ=window.FQ=window.FQ||{},B=FQ.bossaNova=FQ.bossaNova||{};
 const {el,tx,hov,yf,fmtD}=FQ;
 const MAIN=['jobim','joao','vinicius','nara','lyra','menescal','astrud'];
 const col=b=>MAIN.includes(b)?`var(--${b})`:(b==='getz'||b==='byrd'?'var(--usa)':'var(--group)');
 const prec=d=>String(d).split('-').length;
 const M=['','gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
 function chips(box,items,onPick){items.forEach(([n,v],i)=>{const b=document.createElement('button');b.className='chip';b.type='button';b.textContent=n;b.setAttribute('aria-pressed',i===0);b.onclick=()=>{[...box.children].forEach(c=>c.setAttribute('aria-pressed',c===b));onPick(v)};box.appendChild(b)})}
 B.dati=raw=>{const T=raw.tabelle,X=raw.altre,PN=Object.fromEntries(T.persone.map(p=>[p.id,p]));
 const CL={},RIAA={};T.classifiche.forEach(c=>{(CL[c.uscita]=CL[c.uscita]||{})[c.classifica]=c.picco});
T.certificazioni.forEach(c=>{if(c.ente==='RIAA')RIAA[c.uscita]=c.livello[0].toUpperCase()+c.livello.slice(1)});
const nomeP=id=>(PN[id]||{}).nome||id;
const D={
 band:T.gruppi.map(g=>({id:g.id,nome:g.nome})),
 album:T.uscite.filter(u=>u.formato!=='singolo').map(u=>({band:u.gruppo,titolo:u.titolo,uscita:u.data,etichetta:u.etichetta,registrato:u.registrazione||'',picco_us:(CL[u.id]||{}).us_album,picco_uk:(CL[u.id]||{}).uk_album,riaa:RIAA[u.id],discordanza:u.discordanza})),
 singoli:T.uscite.filter(u=>u.formato==='singolo').map(u=>({titolo:u.titolo,anno:+String(u.data).slice(0,4),picco_us:(CL[u.id]||{}).us_pop,picco_uk:(CL[u.id]||{}).uk_singoli,discordanza:u.discordanza})),
 grammy:X.grammy,parcerias:X.parcerias,
 eventi:T.eventi.map(e=>({data:e.data,tipo:e.tipo,evento:e.testo,band:e.gruppo,discordanza:e.discordanza})),
 luoghi:T.luoghi.map(l=>Object.assign({quartiere:(l.extra||{}).quartiere},l)),
 membri:T.membri.map(m=>({persona:nomeP(m.persona),band:m.gruppo,da:+m.da,a:m.a?+m.a:null,ruolo:m.ruolo,nota:m.nota,discordanza:m.discordanza})),
 morti:T.morti.map(m=>({persona:nomeP(m.persona),band:m.gruppo,data:m.data,nascita:(PN[m.persona]||{}).nascita,eta:m.eta,luogo:m.luogo,causa:m.causa,categoria:m.categoria,discordanza:m.discordanza})),
 discordanze:T.da_fare.filter(d=>d.tipo==='discordanza').map(d=>d.testo),
 da_raccogliere:T.da_fare.filter(d=>d.tipo!=='discordanza').map(d=>d.testo)};
  return D};
 B.jobim=(D,svg,card)=>{
 const X0=150,X1=885,A=1953,B=1969,x=v=>X0+(v-A)/(B-A)*(X1-X0);
 const ax=el('g',{class:'ax'},svg);for(let y=A;y<=1968;y++){el('line',{x1:x(y),x2:x(y),y1:20,y2:262},ax);tx(ax,x(y)+2,278,"'"+String(y).slice(2))}
 const lanes=[['canzone','canzoni'],['disco','dischi'],['teatro','teatro e film'],['premio','premi'],['concerto','concerti']];
 const ev=[];
 D.eventi.forEach(e=>{if(e.band==='jobim'||/Jobim/.test(e.evento)){const t=e.tipo==='film'?'teatro':e.tipo==='registrazione'?'disco':e.tipo;if(lanes.some(l=>l[0]===t)&&yf(e.data)<1969)ev.push({d:e.data,t,s:e.evento,f:e.fonte,disc:e.discordanza})}});
 D.album.filter(a=>a.band==='jobim').forEach(a=>ev.push({d:a.uscita,t:'disco',s:a.titolo+(a.picco_us?' · n. '+a.picco_us+' negli USA':''),f:a.fonte,disc:a.discordanza}));
 D.grammy.filter(g=>/Jobim/.test(g.artista)).forEach(g=>ev.push({d:String(g.anno),t:'premio',s:`Grammy ${g.anno}, ${g.categoria}: ${g.esito}`,f:g.fonte}));
 lanes.forEach(([k,n],i)=>tx(svg,X0-10,44+i*46,n,{'text-anchor':'end',style:'font-weight:600'}));
 const seen={};ev.forEach(e=>{const li=lanes.findIndex(l=>l[0]===e.t),xx=x(yf(e.d)),key=li+'-'+Math.round(xx/12);seen[key]=(seen[key]||0)+1;const y=40+li*46-(seen[key]-1)*9;
  const c=el('circle',{cx:xx,cy:y,r:6,fill:prec(e.d)>1?'var(--jobim)':'var(--surface)',stroke:'var(--jobim)','stroke-width':2,class:'hit'},svg);
  const h=`<b>${fmtD(e.d)}</b><br>${e.s}${e.disc?'<br><i>'+e.disc+'</i>':''}`;hov(c,h);c.onclick=()=>card.innerHTML=h});
};
 B.joao=svg=>{
 FQ.retino(svg,'hj','var(--ink)');const A=1958+3/12,B=1959+5/12,X0=40,X1=880,x=v=>X0+(v-A)/(B-A)*(X1-X0);
 const ax=el('g',{class:'ax'},svg);for(let m=3;m<=16;m++){const v=1958+m/12;el('line',{x1:x(v),x2:x(v),y1:30,y2:200},ax);tx(ax,x(v)+3,214,M[(m%12)+1].slice(0,3)+(m%12===0?' 1959':''))}
 const zone=(a,b,y,h,lab)=>{el('rect',{x:x(a),y,width:x(b)-x(a),height:h,fill:'url(#hj)',opacity:.55},svg);tx(svg,x(a)+3,y-4,lab,{class:'halo'})};
 zone(1958+3/12,1958+5/12,40,22,'Canção do Amor Demais: aprile o maggio 1958');
 el('rect',{x:x(1959+2/12+7/365),y:40,width:x(1959+3/12+14/365)-x(1959+2/12+7/365),height:22,fill:'url(#hj)',opacity:.55},svg);tx(svg,x(1959+3/12+14/365),36,'LP: 8-12 marzo o 14 aprile 1959',{'text-anchor':'end',class:'halo'});
 const ses=['1958-07-10','1958-11-10','1959-01-23','1959-01-30','1959-02-04'],pl=FQ.etichette();
 ses.forEach((d,i)=>{const xx=x(yf(d)),c=el('circle',{cx:xx,cy:130,r:9,fill:'var(--joao)',class:'hit'},svg);if(i<2)tx(svg,xx+13,134,fmtD(d),{class:'halo'});else if(i===3)tx(svg,xx,112,'23 e 30 gennaio, 4 febbraio 1959',{'text-anchor':'middle',class:'halo'});hov(c,`<b>Sessione ${i+1}</b>: ${fmtD(d)}${i===0?'<br>Chega de Saudade (poi sul 78 giri)':''}`)});
 const out=[['1958-08','78 giri Chega de Saudade / Bim Bom'],['1959-02','singolo di Desafinado']];
 out.forEach(([d,s])=>{const xx=x(yf(d));el('rect',{x:xx-6,y:164,width:12,height:12,fill:'var(--ink)'},svg);tx(svg,xx+10,175,s,{class:'halo'})});
};
 B.vinicius=(D,svg)=>{
 const X0=170,X1=885,A=1955,B=1981,x=v=>X0+(v-A)/(B-A)*(X1-X0);
 const ax=el('g',{class:'ax'},svg);for(let y=A;y<=1980;y+=5){el('line',{x1:x(y),x2:x(y),y1:16,y2:270},ax);tx(ax,x(y)+2,286,y)}
 const ps=D.parcerias.filter(p=>p.b==='Vinicius de Moraes'||p.a==='Vinicius de Moraes').sort((a,b)=>a.da-b.da);
 ps.forEach((p,i)=>{const n=p.a==='Vinicius de Moraes'?p.b:p.a,y=30+i*38;tx(svg,X0-8,y+10,n,{'text-anchor':'end'});
  const c=n==='Antônio Carlos Jobim'?'var(--jobim)':n==='Carlos Lyra'?'var(--lyra)':'var(--vinicius)';
  el('rect',{x:x(p.da),y,width:x(1980.52)-x(p.da),height:14,fill:c,opacity:.35},svg);const d=el('circle',{cx:x(p.da),cy:y+7,r:7,fill:c,class:'hit'},svg);
  tx(svg,x(p.da)+12,y+11,p.da,{class:'halo'});hov(d,`<b>Vinicius e ${n}</b><br>dal ${p.da}${p.nota?'<br>'+p.nota:''}`)});
 const xm=x(1980.52);el('path',{d:`M${xm-6},${14} l12,12 m0,-12 l-12,12`,stroke:'var(--spot)','stroke-width':2},svg);tx(svg,xm-10,24,'9/7/1980',{'text-anchor':'end',fill:'var(--spot)'});
 el('line',{x1:x(1969),x2:x(1969),y1:16,y2:270,stroke:'var(--grey)','stroke-dasharray':'3 3'},svg);tx(svg,x(1969)+4,265,'1969: pensionato a forza dalla diplomazia',{class:'halo'});
};
 B.nara=svg=>{
 const L={1964:2,1965:3,1966:3,1967:2,1968:1,1969:1,1971:1,1974:1,1977:1,1978:1,1979:1,1980:1,1981:1,1982:1,1983:1,1984:1,1985:1,1986:1,1987:1,1989:1};
 const X0=50,X1=880,A=1964,B=1990,x=v=>X0+(v-A)/(B-A)*(X1-X0),y=v=>220-v*55;
 const ax=el('g',{class:'ax'},svg);[0,1,2,3].forEach(v=>{el('line',{x1:X0,x2:X1,y1:y(v),y2:y(v)},ax);tx(ax,X0-8,y(v)+4,v,{'text-anchor':'end'})});for(let a=A;a<B;a+=5)tx(ax,x(a)+12,238,a,{'text-anchor':'middle'});
 el('rect',{x:x(1964),y:20,width:x(1969)-x(1964),height:200,fill:'var(--nara)',opacity:.08},svg);
 Object.entries(L).forEach(([a,n])=>{const r=el('rect',{x:x(+a)+2,y:y(n),width:(X1-X0)/(B-A)-4,height:220-y(n),fill:'var(--nara)',class:'hit'},svg);hov(r,`<b>${a}</b>: ${n} album`)});
 el('line',{x1:x(1989.43),x2:x(1989.43),y1:20,y2:220,stroke:'var(--ink)','stroke-dasharray':'3 3'},svg);tx(svg,x(1989.43)-4,34,'muore il 7/6/1989',{'text-anchor':'end',class:'halo'});
 tx(svg,x(1964)+6,34,'1964–1968: 11 album',{class:'halo',style:'font-weight:600'});
};
 B.formazioni=(D,svg,card,scelta,anno,annoUscita)=>{const BN=Object.fromEntries(D.band.map(b=>[b.id,b.nome]));
 const order=['cariocas','tamba','bossatres','cy','mendes'];
 const X0=190,X1=885,Y0=1942,Y1=1972,x=y=>X0+(Math.min(y,Y1)-Y0)/(Y1-Y0)*(X1-X0);
 const ax=el('g',{class:'ax'},svg);for(let y=1942;y<=1970;y+=4){el('line',{x1:x(y),x2:x(y),y1:18,y2:458},ax);tx(ax,x(y)+2,14,y)}
 el('rect',{x:x(1956),y:18,width:x(1968)-x(1956),height:440,fill:'var(--spot)',opacity:.1},svg);tx(svg,x(1956)+4,452,'1956–1967',{fill:'var(--spot)'});
 const byB={};D.membri.forEach(m=>(byB[m.band]=byB[m.band]||[]).push(m));
 const people=[...new Set(D.membri.map(m=>m.persona))].sort();let yy=30;const bars=[];
 order.forEach(b=>{const ms=byB[b]||[];tx(svg,X0-8,yy+10,BN[b].replace(/ \(.*/,''),{'text-anchor':'end',style:'font-weight:600'});
  const rows={};let n=0;ms.forEach(m=>{if(!(m.persona in rows))rows[m.persona]=n++});
  ms.forEach(m=>{const y=yy+rows[m.persona]*12,open=m.a==null,a=open?1971:m.a;
   const r=el('rect',{x:x(m.da),y,width:Math.max(x(a+1)-x(m.da),4),height:8,fill:open?'none':'var(--grey)',stroke:'var(--grey)','stroke-dasharray':open?'3 2':'',class:'hit'},svg);
   bars.push({r,m});hov(r,`<b>${m.persona}</b><br>${BN[b]} · ${m.ruolo} · ${m.da}–${m.a||'?'}${m.nota?'<br>'+m.nota:''}${m.discordanza?'<br><i>'+m.discordanza+'</i>':''}`);r.onclick=()=>sel(m.persona)});
  yy+=Math.max(n,2)*12+20});
 const s=scelta;s.innerHTML='<option value="">— tutti i musicisti —</option>'+people.map(p=>`<option>${p}</option>`).join('');
 let cur='',yr=null;
 function paint(){bars.forEach(({r,m})=>{let on=!cur||m.persona===cur;if(yr&&!(m.da<=yr&&(m.a==null||m.a>=yr)))on=false;r.classList.toggle('dim',!on)});
  if(cur){card.innerHTML=`<b>${cur}</b> · `+D.membri.filter(m=>m.persona===cur).map(m=>`${BN[m.band]} ${m.da}–${m.a||'?'} (${m.ruolo})`).join(' → ')}}
 function sel(p){cur=cur===p?'':p;s.value=cur;paint()}
 s.onchange=()=>{cur=s.value;paint()};anno.oninput=e=>{const v=+e.target.value;yr=v>1970?null:v;annoUscita.textContent=yr||'tutti';paint()};
 const mk=b=>{const m=D.morti.filter(d=>d.band===b&&yf(d.data)<1972);return m};
 ['cariocas'].forEach(b=>mk(b).forEach(d=>{const bb=bars.find(z=>z.m.persona===d.persona);if(!bb)return;const xc=x(yf(d.data)),yc=+bb.r.getAttribute('y')+4;el('path',{d:`M${xc-5},${yc-5} l10,10 m0,-10 l-10,10`,stroke:'var(--spot)','stroke-width':2},svg)}));
};
 B.classifiche=(D,svg,controlli)=>{
 FQ.retino(svg,'hu','var(--grey)');
 const items=[...D.album.filter(a=>a.picco_us).map(a=>({t:a.titolo.replace(/ \(.*\)/,''),y:a.uscita,us:a.picco_us,uk:a.picco_uk,k:'album',f:a.fonte,d:a.discordanza})),
  ...D.singoli.map(s=>({t:s.titolo.replace(/ \(.*\)/,''),y:String(s.anno),us:s.picco_us,uk:s.picco_uk,k:'singolo',f:s.fonte,d:s.discordanza}))].sort((a,b)=>yf(a.y)-yf(b.y));
 const lg=v=>40+Math.log10(v)/Math.log10(150)*250,OUT=318;
 function draw(kind){svg.innerHTML='';FQ.retino(svg,'hu','var(--grey)');
  const ax=el('g',{class:'ax'},svg);[1,2,5,10,20,50,100,150].forEach(v=>{el('line',{x1:70,x2:890,y1:lg(v),y2:lg(v)},ax);tx(ax,62,lg(v)+4,'n. '+v,{'text-anchor':'end'})});
  el('rect',{x:70,y:332,width:820,height:22,fill:'url(#hu)'},svg);tx(svg,76,348,'Brasile: nessuna classifica ufficiale degli album negli anni \'50 e \'60',{class:'halo'});
  const it=items.filter(i=>kind==='tutti'||i.k===kind),w=820/it.length;
  it.forEach((a,i)=>{const cx=70+w*i+w/2,yU=lg(a.us),yK=a.uk?lg(a.uk):OUT;
   el('line',{x1:cx,x2:cx,y1:yU,y2:yK,stroke:'var(--grey)','stroke-width':2,'stroke-dasharray':a.uk?'':'4 3'},svg);
   const c1=el('circle',{cx,cy:yU,r:9,fill:'var(--ink)',stroke:'var(--surface)','stroke-width':1.5,class:'hit'},svg);
   const c2=el('circle',{cx,cy:yK,r:7,fill:'var(--surface)',stroke:'var(--ink)','stroke-width':2.5,class:'hit',...(a.uk?{}:{'stroke-dasharray':'3 2'})},svg);
   tx(svg,cx+13,yU+4,'n. '+a.us,{class:'halo',style:'font-weight:600'});
   tx(svg,cx,i%2?30:18,(a.t.length>20?a.t.slice(0,19)+'…':a.t),{'text-anchor':'middle',class:'halo'});
   const h=`<b>${a.t}</b> (${a.k}, ${fmtD(a.y)})<br>USA: n. ${a.us} · UK: ${a.uk?'n. '+a.uk:'non in classifica'}${a.d?'<br><i>'+a.d+'</i>':''}`;hov(c1,h);hov(c2,h)})}
 chips(controlli,[['Tutti','tutti'],['Album','album'],['Singoli','singolo']],draw);draw('tutti');
};
 B.bolle=(D,svg,controlli)=>{
 const X0=70,X1=880,A=1961.5,B=1968,x=v=>X0+(v-A)/(B-A)*(X1-X0),lg=v=>30+Math.log10(v)/Math.log10(150)*340;
 const mult=c=>!c?0:/Oro/.test(c)?.5:/Platino/.test(c)?1:0;
 const its=[...D.album.filter(a=>a.picco_us).map(a=>({t:a.titolo.replace(/ \(.*\)/,''),d:a.uscita,us:a.picco_us,c:a.riaa,b:a.band,k:'album'})),...D.singoli.map(s=>({t:s.titolo.replace(/ \(.*\)/,''),d:String(s.anno),us:s.picco_us,c:null,b:'',k:'singolo'}))];
 const gw=D.grammy.filter(g=>g.esito==='vinto').map(g=>g.opera);
 function draw(k){svg.innerHTML='';const ax=el('g',{class:'ax'},svg);[1,2,5,10,20,50,100].forEach(v=>{el('line',{x1:X0,x2:X1,y1:lg(v),y2:lg(v)},ax);tx(ax,X0-8,lg(v)+4,'n. '+v,{'text-anchor':'end'})});for(let y=1962;y<=1967;y++){el('line',{x1:x(y),x2:x(y),y1:20,y2:395},ax);tx(ax,x(y),410,y,{'text-anchor':'middle'})}
  const pl=FQ.etichette();its.filter(i=>k==='tutti'||i.k===k).forEach(i=>{const cx=x(yf(i.d)),cy=lg(i.us),r=6+Math.sqrt(mult(i.c))*22;
   const c=el('circle',{cx,cy,r,fill:i.c?'#ff6b5e':'none',stroke:'var(--spot)','stroke-width':2,'fill-opacity':.55,class:'hit'},svg);
   const star=gw.some(g=>g&&i.t.startsWith(g.replace(/ \(.*/,'')))?' ★':'';pl(svg,cx,cy,i.t+star,{},r+2);
   hov(c,`<b>${i.t}</b> (${i.k}, ${fmtD(i.d)})<br>Picco USA: n. ${i.us}<br>RIAA: ${i.c||'nessuna certificazione documentata'}${star?'<br>Grammy vinto':''}`)})}
 chips(controlli,[['Tutti','tutti'],['Album','album'],['Singoli','singolo']],draw);draw('tutti');
};
 B.etichette=(D,svg)=>{
 const labs=['Odeon','Festa','Philips','Elenco','Forma','Audio Fidelity','Verve','Epic','A&M','Reprise'];
 const al=D.album.filter(a=>yf(a.uscita)<1968).sort((a,b)=>yf(a.uscita)-yf(b.uscita));const X0=140,w=(880-X0)/al.length;
 labs.forEach((l,i)=>tx(svg,X0-8,24+i*24+4,l,{'text-anchor':'end'}));
 al.forEach((a,j)=>{const xx=X0+j*w+w/2;tx(svg,xx,268,(a.titolo.length>16?a.titolo.slice(0,15)+'…':a.titolo),{'text-anchor':'end',transform:`rotate(-55 ${xx} 268)`});
  labs.forEach((l,i)=>{if(a.etichetta&&a.etichetta.includes(l)){const amb=/\//.test(a.etichetta)&&/Forma/.test(a.etichetta);const r=el('rect',{x:xx-7,y:24+i*24-7,width:14,height:14,fill:amb?'none':col(a.band),stroke:col(a.band),'stroke-width':2,'stroke-dasharray':amb?'3 2':'',class:'hit'},svg);hov(r,`<b>${a.titolo}</b><br>${l} · ${fmtD(a.uscita)}${a.discordanza?'<br><i>'+a.discordanza+'</i>':''}`)}});
  if(!a.etichetta){el('rect',{x:xx-7,y:24+labs.length*24-7,width:14,height:14,fill:'none',stroke:'var(--grey)','stroke-dasharray':'2 2'},svg)}});
 tx(svg,X0-8,24+labs.length*24+4,'non indicata',{'text-anchor':'end',fill:'var(--grey)'});
};
 B.grammy=(D,box)=>{
 const yrs=[...new Set(D.grammy.map(g=>g.anno))];
 yrs.forEach(a=>{const gs=D.grammy.filter(g=>g.anno===a),d=document.createElement('figure');d.className='cf';d.style.margin=0;
  d.innerHTML=`<h3>${a}</h3><p class="sub2">${gs.filter(g=>g.esito==='vinto').length} vinti, ${gs.filter(g=>g.esito!=='vinto').length} candidature</p>`;
  const s=el('svg',{viewBox:'0 0 250 '+(gs.length*22+10)});gs.forEach((g,i)=>{el('circle',{cx:10,cy:12+i*22,r:6,fill:g.esito==='vinto'?'var(--spot)':'none',stroke:'var(--spot)','stroke-width':2},s);tx(s,22,16+i*22,(g.opera||g.artista).slice(0,30))});d.appendChild(s);box.appendChild(d)});
};
})();
