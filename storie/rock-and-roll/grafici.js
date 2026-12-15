/* Frequenze · grafici propri della storia «706 Union» (rock and roll di Memphis, 1951–1963). Parte della pelle «rock-and-roll».
   Spostati dalla pagina nel design system (migrazione sulla matrice, dicembre 2026), con lo stesso disegno di prima.
   Usano Observable Plot: la pagina carica prima base/v1/vendor/plot/d3-7.9.0.min.js e plot-0.6.19.umd.min.js.
   Ogni funzione riceve la figura (<figure class="cf">) e cerca dentro di sé gli elementi con gli id della pagina.
   const D=FQ.rockAndRoll.dati(dati)       dalle tabelle comuni (FQ.dati) alla forma usata da questi grafici
   R.formazioni(D, fig)   #tree #treeLg #treeCard #selP #onlyX #yr #yrv #treePlay   formazioni 1950–1970
   R.elvisSun(D, fig)     #sun #sunCard #sunCtl                                       sessioni, singoli e tappe di Presley alla Sun
   R.cash(D, fig)         #cash #cashCtl                                              picchi country | pop di Johnny Cash
   R.perkins(D, fig)      #bss                                                        le due Blue Suede Shoes
   R.lewis(D, fig)        #lewis #lewisCtl                                            Jerry Lee Lewis prima e dopo Londra
   R.dueClassifiche(D, fig)  #dumb #dumbCard #dumbCtl #dumbPlay                       Presley USA–UK 1956–1960
   R.quartetto(fig)       #mdq #mdqCard                                               il Million Dollar Quartet
   R.bolle(D, fig, box)   #bub #bubLg #bubCtl, schede per artista in box             singoli, picchi e certificazioni */
(()=>{const FQ=window.FQ=window.FQ||{},R=FQ.rockAndRoll=FQ.rockAndRoll||{};
const ART=['elvis','cash','perkins','lewis','orbison'];
const BN={elvis:'Elvis Presley',cash:'Johnny Cash',perkins:'Carl Perkins',lewis:'Jerry Lee Lewis',orbison:'Roy Orbison',brenston:'Kings of Rhythm',thomas:'Rufus Thomas',justis:'Bill Justis'};
const GR={brenston:'Kings of Rhythm',elvis:'Blue Moon Boys',cash:'Tennessee Two e Three',perkins:'Perkins Brothers',lewis:'Jerry Lee Lewis',orbison:'Teen Kings'};
R.ART=ART;R.BN=BN;R.GR=GR;
/* fondo della mappa di Memphis per S.mappa (opzione fondo): schematico, disegnato a mano dalle coordinate dei luoghi e dalla
   pianta della città (fiume, Overton Park, Union Avenue, Bellevue/Elvis Presley Boulevard). Non è una carta: serve a orientarsi. */
R.memphis={
 aree:[{tipo:'acqua',nome:'Mississippi',etichetta:[-90.07,35.075],angolo:-72,punti:[[-90.3,35.2],[-90.056,35.2],[-90.052,35.17],[-90.054,35.155],[-90.058,35.14],[-90.064,35.125],[-90.071,35.108],[-90.077,35.09],[-90.082,35.07],[-90.088,35.05],[-90.094,35.02],[-90.3,35.02]]},
  {tipo:'parco',nome:'Overton Park',etichetta:[-89.9915,35.1475],punti:[[-90.0005,35.1405],[-89.983,35.1405],[-89.982,35.1545],[-90.0,35.1548]]}],
 linee:[{tipo:'strada',nome:'Union Ave',etichetta:[-89.99,35.133],punti:[[-90.056,35.1425],[-90.04,35.1395],[-90.02,35.1375],[-89.975,35.1365]]},
  {tipo:'strada',nome:'Elvis Presley Blvd',etichetta:[-90.0175,35.075],angolo:84,punti:[[-90.031,35.14],[-90.031,35.12],[-90.028,35.1],[-90.024,35.075],[-90.0225,35.05],[-90.022,35.03]]},
  {tipo:'via',punti:[[-90.056,35.149],[-90.03,35.1475],[-89.975,35.146]]},
  {tipo:'via',punti:[[-90.056,35.1345],[-90.035,35.132],[-89.975,35.129]]}]};
const LIV={oro:'Oro',platino:'Platino',argento:'Argento',diamante:'Diamante'};
/* dalle tabelle comuni alla forma di storia.json, che i grafici leggevano prima */
R.dati=raw=>{const T=raw.tabelle,url=Object.fromEntries(T.fonti.map(f=>[f.id,f.url])),nome=Object.fromEntries(T.persone.map(p=>[p.id,p.nome])),f0=r=>url[(r.fonti||[])[0]]||'';
 const cl={};T.classifiche.forEach(c=>{(cl[c.uscita]=cl[c.uscita]||[]).push(c)});const ce={};T.certificazioni.forEach(c=>{(ce[c.uscita]=ce[c.uscita]||[]).push(c)});
 const pk=(id,k,l='a')=>{const c=(cl[id]||[]).find(c=>c.classifica===k&&c.lato===l);return c?c:null};
 const singoli=T.uscite.filter(u=>u.formato==='singolo').map(u=>{const p=k=>{const c=pk(u.id,k);return c&&c.picco||null},uk=pk(u.id,'uk_singoli');
  const cs=(ce[u.id]||[]).map(c=>`${c.lato==='b'&&u.lato_b?u.lato_b+' ':''}${c.ente}: ${c.multiplo?c.multiplo+'× ':''}${LIV[c.livello]||c.livello}`);
  return {id:u.id,band:u.gruppo,a:u.titolo,b:u.lato_b,uscita:u.data,etichetta:u.etichetta,picco_us:p('us_pop'),picco_country:p('us_country'),picco_rnb:p('us_rnb'),picco_uk:p('uk_singoli'),sett_uk:uk&&uk.settimane||null,
   cert:cs.length?cs.join('; '):null,nota:u.nota,discordanza:u.discordanza,verifica:u.verifica,fonte:f0(u)}});
 return {singoli,
  membri:T.membri.map(m=>({persona:nome[m.persona]||m.persona,band:m.gruppo,da:+m.da,a:+m.a,ruolo:m.ruolo,nota:m.nota,discordanza:m.discordanza,verifica:m.verifica,fonte:f0(m)})),
  eventi:T.eventi.map(e=>({data:e.data,tipo:e.tipo,evento:e.testo,band:e.gruppo,verifica:e.verifica,fonte:f0(e)})),
  luoghi:T.luoghi,
  morti:T.morti.map(m=>({persona:nome[m.persona]||m.persona,band:m.gruppo,data:m.data,luogo:m.luogo,causa:m.causa,categoria:m.categoria,nota:m.nota,discordanza:m.discordanza,verifica:m.verifica,fonte:f0(m)}))}};

/* strumenti comuni ai grafici (prima in testa allo script della pagina) */
let C,Pl,d3,W=900;
const cv=n=>getComputedStyle(document.body).getPropertyValue('--'+n).trim();
const pronto=()=>{if(!C)C=Object.fromEntries([...ART,'brenston','other','sun','spot','ink','paper'].map(b=>[b,cv(b)]));Pl=window.Plot;d3=window.d3;if(!Pl)throw new Error('Plot non caricato: servono base/v1/vendor/plot/')};
const cb=b=>C[b]||C.other;
const tx=(p,x,y,t,a={})=>{a=Object.assign({},a);if(a.fill){a.style=(a.style?a.style+';':'')+'fill:'+a.fill;delete a.fill}return FQ.tx(p,x,y,t,a)};
const chips=(box,items,onPick,first=0)=>{items.forEach(([n,v],i)=>{const b=document.createElement('button');b.className='chip';b.innerHTML=n;b.setAttribute('aria-pressed',i===first);b.onclick=()=>{[...box.querySelectorAll('.chip')].forEach(c=>c.setAttribute('aria-pressed',c===b));onPick(v)};box.appendChild(b)})};
const sInfo=s=>`<b>${s.a}</b>${s.b?' / '+s.b:''} · ${BN[s.band]||s.band}<br>${FQ.fmtD(s.uscita)}${s.etichetta?' · '+s.etichetta:''}<br>Pop ${s.picco_us?'n. '+s.picco_us:'—'} · country ${s.picco_country?'n. '+s.picco_country:'—'} · R&amp;B ${s.picco_rnb?'n. '+s.picco_rnb:'—'} · UK ${s.picco_uk?'n. '+s.picco_uk+(s.sett_uk?' ('+s.sett_uk+' sett.)':''):'—'}${s.cert?'<br>'+s.cert:''}${s.nota?'<br>'+s.nota:''}${s.discordanza?'<br><i>Fonti in disaccordo: '+s.discordanza+'</i>':''}${s.verifica?'<br><i>Da verificare: '+s.verifica+'</i>':''}`;
const base=o=>Object.assign({width:W,style:{background:'transparent',color:'currentColor',fontFamily:'var(--fq-mono, IBM Plex Mono, monospace)',fontSize:'11px',overflow:'visible'}},o);
const yy2=y=>"'"+String(y).slice(2);
const put=(root,id,fig)=>{const old=root.querySelector('#'+id);fig.id=id;if(old.tagName.toLowerCase()==='svg')fig.style.animation='none';fig.setAttribute('role','img');if(old.getAttribute('aria-label'))fig.setAttribute('aria-label',old.getAttribute('aria-label'));old.replaceWith(fig);return fig};
const nodes=(fig,label)=>[...fig.querySelectorAll(`g.m-${label} > *`)];
const dash=(fig,label,data,fn)=>{nodes(fig,label).forEach((n,i)=>{const v=data[i]&&fn(data[i]);if(v&&v!=='none')n.setAttribute('stroke-dasharray',v)})};
const bind=(fig,label,data,html,click,enter)=>FQ.segni(fig,'m-'+label,data,{html,tocco:click,entra:enter});
const TXT=(data,o)=>{const fn=['dx','dy','textAnchor'].filter(k=>typeof o[k]==='function');if(!fn.length)return Pl.text(data,o);return data.map(d=>{const q=Object.assign({},o);fn.forEach(k=>q[k]=o[k](d));return Pl.text([d],q)})};
const dt=s=>{const [y,m,g]=String(s).split('-').map(Number);return new Date(y,(m||7)-1,g||(m?15:1))};
const halo={stroke:'var(--halo)',strokeWidth:4,fill:'currentColor'};
const scoped=fig=>s=>fig.querySelector(s);

R.formazioni=(D,root)=>{pronto();const $=scoped(root),{el,hov,fmtD,yf}=FQ;

 const order=['brenston','elvis','cash','perkins','lewis','orbison'];const rows=[],keys=[];
 order.forEach(b=>{keys.push(b+'|#');const seen=new Set();D.membri.filter(m=>m.band===b).forEach(m=>{const k=b+'|'+m.persona;if(!seen.has(k)){seen.add(k);keys.push(k)}rows.push(Object.assign({k,a1:Math.min(m.a,1970)+1},m))})});
 const people=[...new Set(D.membri.map(m=>m.persona))].sort();const cnt={};D.membri.forEach(m=>(cnt[m.persona]=cnt[m.persona]||new Set()).add(m.band));const crossers=new Set(people.filter(p=>cnt[p].size>1));
 $('#treeLg').innerHTML=order.map(b=>`<span><i style="background:${cb(b)}"></i>${GR[b]}</span>`).join('')+'<span><i class="dash"></i>anni dedotti</span>';
 const s=$('#selP');s.innerHTML='<option value="">— tutti i musicisti —</option>'+people.map(p=>`<option>${p.replace(/"/g,'&quot;')}</option>`).join('');
 let cur='',onlyX=false,yr=null;const on=m=>(cur?m.persona===cur:onlyX?crossers.has(m.persona):true)&&(!yr||(m.da<=yr&&m.a>=yr));
 function draw(){
  const vis=yr?rows.filter(m=>m.da<=yr&&m.a>=yr):[];
  const fig=Pl.plot(base({height:keys.length*14+50,marginLeft:200,marginTop:26,
   x:{domain:[1950,1971],label:null,tickFormat:yy2,ticks:d3.range(1950,1972,2),grid:true,axis:'top'},
   y:{domain:keys,label:null,tickFormat:k=>{const [b,p]=k.split('|');return p==='#'?'▌'+GR[b].toUpperCase():p},tickSize:0},
   marks:[Pl.rect([0],{x1:1954.5,x2:1958.5,fill:C.sun,fillOpacity:.13}),
    TXT(['gli anni della Sun'],{x:1956.5,frameAnchor:'bottom',dy:14,text:d=>d,fill:'currentColor',opacity:.6}),
    Pl.barX(rows,{x1:'da',x2:'a1',y:'k',fill:d=>cb(d.band),fillOpacity:d=>on(d)?1:.12,stroke:d=>d.verifica?C.ink:'none',strokeDasharray:'2 2',insetTop:2,insetBottom:2,rx:3,className:'m-barre'}),
    yr?Pl.ruleX([yr+.5],{stroke:C.spot,strokeWidth:2}):null,
    yr?TXT([yr],{x:d=>d+.5,frameAnchor:'top',dy:-12,text:d=>d+' · '+vis.length+' in formazione',fill:C.spot,fontWeight:600,textAnchor:'start',dx:4}):null]}));
  const f=put(root,'tree',fig);
  bind(f,'barre',rows,m=>`<b>${m.persona}</b><br>${GR[m.band]} · ${m.ruolo} · ${m.da}–${m.a}${m.nota?'<br>'+m.nota:''}${m.verifica?'<br><i>Da verificare: '+m.verifica+'</i>':''}`,m=>{cur=cur===m.persona?'':m.persona;s.value=cur;draw()});
  if(cur){const list=D.membri.filter(m=>m.persona===cur).sort((a,b)=>a.da-b.da);$('#treeCard').innerHTML=`<b>${cur}</b> · `+list.map(m=>`${GR[m.band]} ${m.da}–${m.a} (${m.ruolo})`).join(' → ')}
  else if(onlyX)$('#treeCard').innerHTML=`<b>${[...crossers].join(', ')}</b>: dalla band di Carl Perkins (dal 1953, batteria in Blue Suede Shoes) ai Tennessee Three di Johnny Cash (dal 1960).`;
  else if(yr)$('#treeCard').innerHTML=`<b>${yr}</b> · in formazione: `+[...new Set(vis.map(m=>m.persona))].join(', ');
  else $('#treeCard').textContent='Tocca una barra o scegli un musicista dal menu: vedi il suo percorso.'}
 draw();s.onchange=()=>{cur=s.value;draw()};
 $('#onlyX').onclick=e=>{onlyX=!onlyX;e.target.setAttribute('aria-pressed',onlyX);draw()};
 const range=$('#yr');const setY=v=>{yr=v>1970?null:v;range.value=v;$('#yrv').textContent=yr||'tutti';draw()};range.oninput=e=>setY(+e.target.value);
 let pt=null;$('#treePlay').onclick=e=>{const b=e.currentTarget;if(pt){clearInterval(pt);pt=null;b.setAttribute('aria-pressed',false);b.textContent='▶ Scorri gli anni';return}
  b.setAttribute('aria-pressed',true);b.textContent='❚❚ Pausa';let v=1950;setY(v);pt=setInterval(()=>{v++;if(v>1970){clearInterval(pt);pt=null;b.setAttribute('aria-pressed',false);b.textContent='▶ Scorri gli anni';setY(1971);return}setY(v)},650)};

};

R.elvisSun=(D,root)=>{pronto();const $=scoped(root),{el,hov,fmtD,yf}=FQ;

 const lane={registrazione:'Sessioni',uscita:'Singoli Sun',altro:'Radio, palco, contratti'};
 const ev=D.eventi.filter(e=>e.band==='elvis'&&e.data>='1953'&&e.data<'1956'&&e.tipo!=='uscita').map(e=>Object.assign({d:dt(e.data),L:e.tipo==='registrazione'?lane.registrazione:lane.altro},e));
 const ss=D.singoli.filter(s=>s.band==='elvis'&&/^Sun/.test(s.etichetta||'')).map(s=>Object.assign({d:dt(s.uscita),L:lane.uscita,lab:s.etichetta.replace('Sun ','Sun '),cty:s.picco_country?'country n. '+s.picco_country:'fuori classifica'},s));
 let focus=null;
 function draw(){const op=d=>!focus||focus(d)?1:.15;
  const fig=Pl.plot(base({height:330,marginLeft:180,marginRight:30,marginTop:36,marginBottom:36,
   x:{type:'time',domain:[new Date(1953,6,1),new Date(1955,11,31)],label:null,grid:true,ticks:'3 months',tickFormat:d=>d.getMonth()===0?String(d.getFullYear()):['','','','apr','','','lug','','','ott','',''][d.getMonth()]},
   y:{domain:[lane.registrazione,lane.uscita,lane.altro],label:null,tickSize:0},
   marks:[Pl.ruleY(Object.values(lane),{stroke:'currentColor',strokeOpacity:.18,strokeWidth:8}),
    Pl.ruleX([new Date(1955,10,21)],{stroke:C.spot,strokeWidth:2}),
    TXT(['RCA Victor, 40.000 $ →'],{x:new Date(1955,10,21),frameAnchor:'top',dy:-20,text:d=>d,textAnchor:'end',dx:-4,fill:C.spot,fontWeight:600}),
    Pl.dot(ev.filter(e=>e.L===lane.registrazione),{x:'d',y:'L',r:7,fill:C.elvis,stroke:C.ink,opacity:op,className:'m-sess'}),
    Pl.dot(ev.filter(e=>e.L===lane.altro),{x:'d',y:'L',r:9,symbol:'triangle',fill:C.sun,stroke:C.ink,strokeWidth:1.5,opacity:op,className:'m-altro'}),
    Pl.dot(ss,{x:'d',y:'L',r:12,symbol:'diamond2',fill:d=>d.picco_country?C.elvis:'var(--surface)',stroke:C.ink,strokeWidth:2,opacity:op,className:'m-sing'}),
    TXT(ss.map((s,i)=>Object.assign({up:i%2===1},s)),{x:'d',y:'L',text:'lab',dy:d=>d.up?-36:26,fontWeight:600,...halo,opacity:op}),
    TXT(ss.map((s,i)=>Object.assign({up:i%2===1},s)),{x:'d',y:'L',text:'cty',dy:d=>d.up?-23:39,...halo,opacity:op})]}));
  const f=put(root,'sun',fig);const card=x=>$('#sunCard').innerHTML=x;
  const sess=ev.filter(e=>e.L===lane.registrazione),alt=ev.filter(e=>e.L===lane.altro);
  bind(f,'sess',sess,e=>`<b>${fmtD(e.data)}</b><br>${e.evento}`,e=>card(`<b>${fmtD(e.data)}</b> · ${e.evento} · <a href="${e.fonte}">fonte</a>`));
  bind(f,'altro',alt,e=>`<b>${fmtD(e.data)}</b><br>${e.evento}`,e=>card(`<b>${fmtD(e.data)}</b> · ${e.evento}${e.verifica?' · <i>'+e.verifica+'</i>':''} · <a href="${e.fonte}">fonte</a>`));
  dash(f,'altro',alt,e=>e.verifica?'3 2':'none');dash(f,'sing',ss,s=>s.picco_country?'none':'4 3');
  bind(f,'sing',ss,sInfo,s=>card(sInfo(s)))}
 draw();
 chips($('#sunCtl'),[['Tutto',null],['Solo le sessioni',d=>d.tipo==='registrazione'],['Solo i singoli',d=>!!d.etichetta],['Radio, palco e contratti',d=>d.L==='Radio, palco, contratti']],v=>{focus=v;draw()});

};

R.dueClassifiche=(D,root)=>{pronto();const $=scoped(root),{el,hov,fmtD,yf}=FQ;

 /* etichette dirette: posizione scelta a mano per non toccare punti e altre scritte, con un filo verso il punto */
 const LS={'Heartbreak Hotel':{ly:33,la:'start',lx:-4,ldy:10,lt:'Heartbreak Hotel'},"Don't Be Cruel":{ly:70,la:'start',lx:-4,ldy:10,lt:"Don't Be Cruel / Hound Dog"},'All Shook Up':{ly:2.6,la:'start',lx:6},'One Night':{ly:6,ldy:10},"It's Now or Never":{ly:5,ldy:10}};
 const LB=data=>data.filter(d=>d.v&&LS[d.a]).map(d=>Object.assign({lt:d.a},LS[d.a],{d:d.d,us:d.us,uk:d.uk,ly:Math.max(LS[d.a].ly,Math.max(d.us,d.uk))}));
 const ss=D.singoli.filter(s=>s.band==='elvis'&&!/^Sun/.test(s.etichetta||'')&&s.uscita<'1961').map(s=>Object.assign({d:dt(s.uscita),us:s.picco_us||150,uk:s.picco_uk||150},s)).sort((a,b)=>a.d-b.d);
 /* singoli con solo l'anno: li distribuisco nell'anno per non sovrapporli, segnalando la data incerta */
 const byY={};ss.forEach(s=>{if(String(s.uscita).length===4){(byY[s.uscita]=byY[s.uscita]||[]).push(s)}});Object.entries(byY).forEach(([y,a])=>a.forEach((s,i)=>{s.d=new Date(+y,Math.round((i+1)*12/(a.length+1))-1,15);s.incerta=true}));
 let upto=ss.length,period=null;
 function draw(){const vis=(s,i)=>i<upto&&(!period||period(s));
  const data=ss.map((s,i)=>Object.assign({v:vis(s,i)},s));
  const fig=Pl.plot(base({height:400,marginLeft:56,marginTop:20,marginBottom:34,
   x:{type:'time',domain:[new Date(1956,0,1),new Date(1961,0,31)],label:null,grid:false},
   y:{type:'log',domain:[1,150],reverse:true,label:null,ticks:[1,2,3,5,10,20,50,100],tickFormat:v=>'n. '+v,grid:true},
   marks:[Pl.rect([0],{x1:new Date(1958,2,24),x2:new Date(1960,2,5),y1:1,y2:150,fill:C.sun,fillOpacity:.12}),
    TXT(['servizio militare'],{x:new Date(1959,2,15),y:120,text:d=>d,fill:C.sun,fontWeight:600}),
    Pl.ruleY([150],{stroke:'currentColor',strokeDasharray:'3 3',strokeOpacity:.5}),
    Pl.link(data,{x1:'d',x2:'d',y1:'us',y2:'uk',stroke:'currentColor',strokeOpacity:d=>d.v?.7:.06,strokeWidth:2,className:'m-link'}),
    Pl.dot(data,{x:'d',y:'us',r:7,fill:'#fff',stroke:C.ink,strokeWidth:1.5,opacity:d=>d.v?1:.08,className:'m-us'}),
    Pl.dot(data,{x:'d',y:'uk',r:7,fill:C.elvis,stroke:'#fff',strokeWidth:1.5,opacity:d=>d.v?1:.08,className:'m-uk'}),
    Pl.link(LB(data),{x1:'d',x2:'d',y1:d=>Math.max(d.us,d.uk),y2:d=>d.ly,stroke:'currentColor',strokeOpacity:.45,strokeDasharray:'2 3'}),
    TXT(LB(data),{x:'d',y:'ly',text:'lt',dx:d=>d.lx||0,dy:d=>d.ldy||0,textAnchor:d=>d.la||'middle',...halo,fontWeight:600})]}));
  const f=put(root,'dumb',fig);dash(f,'link',data,d=>d.picco_us&&d.picco_uk?'none':'4 3');
  const h=s=>sInfo(s)+(s.incerta?'<br><i>Solo l\'anno: posizione nel tempo indicativa.</i>':'');
  bind(f,'us',data,h,s=>$('#dumbCard').innerHTML=h(s),s=>s&&($('#dumbCard').innerHTML=`<b>${s.a}</b> · USA ${s.picco_us?'n. '+s.picco_us:'—'} · UK ${s.picco_uk?'n. '+s.picco_uk:'—'}`));
  bind(f,'uk',data,h,s=>$('#dumbCard').innerHTML=h(s),s=>s&&($('#dumbCard').innerHTML=`<b>${s.a}</b> · USA ${s.picco_us?'n. '+s.picco_us:'—'} · UK ${s.picco_uk?'n. '+s.picco_uk:'—'}`))}
 draw();
 const ctl=$('#dumbCtl');const army=s=>s.d>=new Date(1958,2,24)&&s.d<new Date(1960,2,5);
 chips(ctl,[['Tutti',null],['Prima della leva',s=>s.d<new Date(1958,2,24)],['Durante la leva',army],['Dopo il congedo',s=>s.d>=new Date(1960,2,5)]],v=>{period=v;upto=ss.length;draw()});
 let pt=null;$('#dumbPlay').onclick=e=>{const b=e.currentTarget;if(pt){clearInterval(pt);pt=null;b.setAttribute('aria-pressed',false);b.textContent='▶ Riproduci in ordine di uscita';upto=ss.length;draw();return}
  b.setAttribute('aria-pressed',true);b.textContent='❚❚ Ferma';period=null;ctl.querySelectorAll('.chip').forEach((c,i)=>c.setAttribute('aria-pressed',i===0));upto=0;draw();pt=setInterval(()=>{upto++;draw();const s=ss[upto-1];if(s)$('#dumbCard').innerHTML=`<b>${fmtD(s.uscita)} · ${s.a}</b> · USA ${s.picco_us?'n. '+s.picco_us:'—'} · UK ${s.picco_uk?'n. '+s.picco_uk:'—'}`;if(upto>=ss.length){clearInterval(pt);pt=null;b.setAttribute('aria-pressed',false);b.textContent='▶ Riproduci in ordine di uscita'}},700)};

};

R.cash=(D,root)=>{pronto();const $=scoped(root),{el,hov,fmtD,yf}=FQ;

 const ss0=D.singoli.filter(s=>s.band==='cash').map((s,i)=>Object.assign({i,col:/Columbia/.test(s.etichetta||''),t:s.a+' ('+String(s.uscita).slice(0,4)+')'},s));
 const sc=v=>v?101-v:0;let sort='data';
 function draw(){const ss=[...ss0].sort(sort==='country'?(a,b)=>(a.picco_country||999)-(b.picco_country||999):(a,b)=>a.i-b.i);
  const rows=ss.flatMap(s=>[{s,k:'country',v:s.picco_country,x:-sc(s.picco_country)},{s,k:'pop',v:s.picco_us,x:sc(s.picco_us)}]);
  const fill=r=>r.s.col?'#c9d6ec':C.cash;
  /* ogni brano: titolo sopra, barre sotto; country a sinistra, pop a destra */
  const T=ss.map(s=>s.t+' · '+(s.col?'Columbia':'Sun'));
  const fig=Pl.plot(base({width:620,height:ss.length*46+50,marginLeft:14,marginRight:14,marginTop:34,marginBottom:6,
   x:{domain:[-118,118],label:null,ticks:[-100,-50,50,100],tickFormat:v=>'n. '+(101-Math.abs(v)),grid:true,axis:'top'},
   y:{domain:ss.map(s=>s.t),label:null,axis:null,paddingInner:0},
   marks:[Pl.barX(rows.filter(r=>r.v),{x:'x',y:d=>d.s.t,fill,stroke:C.ink,strokeWidth:1,insetTop:21,insetBottom:6,className:'m-barre'}),
    Pl.ruleX([0],{stroke:'currentColor',strokeWidth:2}),
    TXT(rows.filter(r=>r.v),{x:'x',y:d=>d.s.t,dy:7,text:d=>'n. '+d.v,dx:d=>d.x<0?-5:5,textAnchor:d=>d.x<0?'end':'start',...halo,fontWeight:600}),
    TXT(rows.filter(r=>!r.v),{x:d=>d.k==='pop'?4:-4,y:d=>d.s.t,dy:7,text:()=>'non entra',textAnchor:d=>d.k==='pop'?'start':'end',opacity:.7}),
    Pl.text(ss,{x:0,y:'t',dy:-10,text:(d,i)=>T[ss.indexOf(d)],fontWeight:600,...halo}),
    TXT(['◀ COUNTRY','POP ▶'],{x:d=>d==='POP ▶'?6:-6,frameAnchor:'top',dy:-28,text:d=>d,textAnchor:d=>d==='POP ▶'?'start':'end',fontWeight:600})]}));
  const f=put(root,'cash',fig);bind(f,'barre',rows.filter(r=>r.v),r=>sInfo(r.s))}
 draw();chips($('#cashCtl'),[['In ordine di uscita','data'],['Dal miglior country','country']],v=>{sort=v;draw()});

};

R.perkins=(D,root)=>{pronto();const $=scoped(root),{el,hov,fmtD,yf}=FQ;

 const p=D.singoli.find(s=>s.band==='perkins'&&s.a==='Blue Suede Shoes'),e=D.singoli.find(s=>s.band==='elvis'&&s.a==='Blue Suede Shoes');
 const cols=[['Billboard pop','picco_us'],['Billboard country','picco_country'],['Regno Unito','picco_uk']];
 const pts=[];[[p,'perkins'],[e,'elvis']].forEach(([s,b])=>cols.forEach(([n,k])=>{if(s[k])pts.push({b,n,v:s[k],s})}));
 /* in UK sono al n. 9 e al n. 10: scosto di lato le due serie per non sovrapporle */
 let hi=null;
 function draw(){const op=d=>!hi||hi===d.b?1:.2;
  const fig=Pl.plot(base({width:560,height:380,marginLeft:50,marginRight:40,marginTop:30,marginBottom:40,
   x:{domain:cols.map(c=>c[0]),label:null,padding:.3,axis:'bottom'},
   y:{type:'log',domain:[1,30],reverse:true,label:null,ticks:[1,2,3,5,10,20],tickFormat:v=>'n. '+v,grid:true},
   marks:[Pl.line(pts.filter(d=>d.b==='perkins'),{x:'n',y:'v',dx:-8,stroke:cb('perkins'),strokeWidth:4,opacity:op,marker:'none'}),Pl.line(pts.filter(d=>d.b==='elvis'),{x:'n',y:'v',dx:8,stroke:d=>cb(d.b),strokeWidth:4,opacity:op,marker:'none'}),
    Pl.dot(pts,{x:'n',y:'v',dx:-8,filter:d=>d.b==='perkins',r:13,fill:d=>cb(d.b),stroke:'#fff',strokeWidth:2,opacity:op,className:'m-pt'}),Pl.dot(pts,{x:'n',y:'v',dx:8,filter:d=>d.b==='elvis',r:13,fill:d=>cb(d.b),stroke:'#fff',strokeWidth:2,opacity:op,className:'m-pt'}),
    TXT(pts,{x:'n',y:'v',text:d=>d.v,dx:d=>d.b==='elvis'?8:-8,fill:'#fff',fontWeight:600,fontSize:11,opacity:op}),
    TXT([{n:'Billboard country',v:22,t:'Presley: non entra'}],{x:'n',y:'v',text:'t',fill:'currentColor',opacity:.7})]}));
  const f=put(root,'bss',fig);bind(f,'pt',pts,d=>`<b>${BN[d.b]}</b> · ${d.n}: n. ${d.v}`+(d.s.discordanza?'<br><i>'+d.s.discordanza+'</i>':''),null,d=>{const b=d?d.b:null;/* evidenzio sul posto, senza ridisegnare */
   nodes(f,'pt').forEach((n,i)=>n.style.opacity=!b||pts[i].b===b?1:.2);
   [...f.querySelectorAll('g[aria-label="line"] > path')].forEach((n,i)=>n.style.opacity=!b||['perkins','elvis'][i]===b?1:.2);
   [...f.querySelectorAll('g[aria-label="text"] > text')].forEach((n,i)=>{if(pts[i])n.style.opacity=!b||pts[i].b===b?1:.2})})}
 draw();

};

R.lewis=(D,root)=>{pronto();const $=scoped(root),{el,hov,fmtD,yf}=FQ;

 const ss=D.singoli.filter(s=>s.band==='lewis'&&s.uscita>='1957').map(s=>Object.assign({d:dt(s.uscita),us:s.picco_us||150,uk:s.picco_uk||150},s)).sort((a,b)=>a.d-b.d);
 let show={us:true,uk:true};
 function draw(){const L=new Date(1958,4,22);
  const fig=Pl.plot(base({height:380,marginLeft:56,marginTop:30,marginBottom:34,marginRight:20,
   x:{type:'time',domain:[new Date(1957,0,1),new Date(1963,0,1)],label:null},
   y:{type:'log',domain:[1,150],reverse:true,label:null,ticks:[1,2,3,5,10,20,50,100],tickFormat:v=>'n. '+v,grid:true},
   marks:[Pl.rect([0],{x1:L,x2:new Date(1963,0,1),y1:1,y2:150,fill:C.lewis,fillOpacity:.07}),
    Pl.rect([0],{x1:new Date(1957,0,1),x2:L,y1:1,y2:10,fill:C.sun,fillOpacity:.18}),
    TXT(['primi dieci'],{x:new Date(1957,1,1),y:9,text:d=>d,textAnchor:'start',fill:'currentColor',opacity:.6}),
    Pl.ruleX([L],{stroke:C.spot,strokeWidth:2.5}),TXT(['22/5/1958 · Heathrow'],{x:L,frameAnchor:'top',dy:-18,text:d=>d,textAnchor:'start',dx:4,fill:C.spot,fontWeight:600}),
    Pl.ruleY([150],{stroke:'currentColor',strokeDasharray:'3 3',strokeOpacity:.5}),TXT(['fuori classifica'],{x:new Date(1962,11,1),y:150,dy:-8,text:d=>d,textAnchor:'end',opacity:.6}),
    show.uk?Pl.line(ss,{x:'d',y:'uk',stroke:'#f0b9d2',strokeWidth:2,curve:'linear'}):null,
    show.us?Pl.line(ss,{x:'d',y:'us',stroke:C.lewis,strokeWidth:3,curve:'linear'}):null,
    show.uk?Pl.dot(ss,{x:'d',y:'uk',r:d=>d.picco_uk?6:3,fill:'#f0b9d2',stroke:C.ink,className:'m-uk'}):null,
    show.us?Pl.dot(ss,{x:'d',y:'us',r:d=>d.picco_us?7:3,fill:C.lewis,stroke:C.ink,className:'m-us'}):null,
    TXT(ss.filter(s=>s.picco_us&&s.picco_us<=10),{x:'d',y:'us',text:d=>d.a.replace(' Going On',''),dx:10,textAnchor:'start',...halo,fontWeight:600})]}));
  const f=put(root,'lewis',fig);if(show.us)bind(f,'us',ss,sInfo);if(show.uk)bind(f,'uk',ss,sInfo)}
 draw();chips($('#lewisCtl'),[['USA e Regno Unito',{us:true,uk:true}],['Solo Billboard',{us:true,uk:false}],['Solo Regno Unito',{us:false,uk:true}]],v=>{show=v;draw()});

};

R.quartetto=(root)=>{pronto();const $=scoped(root),{el,hov,fmtD,yf}=FQ;

 const svg=$('#mdq');const P=[['Elvis Presley','elvis',110,300,'RCA Victor',false,'Arriva nel primo pomeriggio con Marilyn Evans e se ne va prima della fine. È già alla RCA Victor da un anno.'],['Carl Perkins','perkins',230,345,'Sun',false,'Sta registrando; con lui Jay e Clayton Perkins e W.S. Holland nei primi brani, Charles Underwood alla chitarra ritmica.'],['Jerry Lee Lewis','lewis',370,345,'Sun',false,'Al pianoforte (un Wurlitzer Spinet) per la sessione di Perkins e per quasi tutta la jam.'],['Johnny Cash','cash',490,300,'Sun',true,'Per la sua autobiografia è il primo ad arrivare e l\'ultimo ad andarsene; per Guralnick si ferma poco; per Escott forse arriva solo alla fine. La sua voce non si sente nei nastri.']];
 el('rect',{x:30,y:30,width:540,height:440,fill:'none',stroke:'currentColor','stroke-opacity':.3,'stroke-width':2,'stroke-dasharray':'2 6'},svg);
 tx(svg,300,64,'SUN RECORD COMPANY · 706 UNION AVENUE',{'text-anchor':'middle',style:'font:600 12px IBM Plex Mono,monospace;letter-spacing:.14em;fill:currentColor'});
 tx(svg,300,84,'martedì 4 dicembre 1956',{'text-anchor':'middle',style:'font-size:12px;fill:currentColor;opacity:.7'});
 const pg=el('g',{},svg);el('rect',{x:220,y:130,width:160,height:90,rx:6,fill:'#1d1712',stroke:C.sun,'stroke-width':2},pg);for(let k=0;k<14;k++)el('rect',{x:230+k*10.5,y:190,width:8,height:24,fill:k%2?'#f3ead7':'#ddd2bb'},pg);tx(pg,300,160,'pianoforte',{'text-anchor':'middle',fill:C.sun,style:'font-size:11px'});
 P.forEach(([n,b,cx,cy,lab,disp,t],i)=>{const g=el('g',{class:'hit pop',style:`animation-delay:${.15*i}s`},svg);
  el('line',{x1:cx,y1:cy,x2:300,y2:220,stroke:'currentColor','stroke-opacity':.5,'stroke-width':2,class:disp?'marchia':''},g);
  el('circle',{cx,cy,r:36,fill:lab==='Sun'?C.sun:'#fff',stroke:cb(b),'stroke-width':7},g);
  tx(g,cx,cy+5,n.split(' ').map(w=>w[0]).join(''),{'text-anchor':'middle',style:'font:400 20px Alfa Slab One,serif;fill:#1d1712'});
  tx(g,cx,cy+56,n,{'text-anchor':'middle',style:'font-weight:600;fill:currentColor'});tx(g,cx,cy+72,lab+(disp?' · presenza discussa':''),{'text-anchor':'middle',style:'fill:currentColor;opacity:.7'});
  hov(g,`<b>${n}</b><br>${t}`);g.addEventListener('click',()=>$('#mdqCard').innerHTML=`<b>${n}</b> · ${t}`)});
 ['al banco Jack Clement · in sala Bob Johnson (Press-Scimitar),','Leo Sora (UPI) e George Pierce (foto)'].forEach((t,k)=>tx(svg,300,442+k*15,t,{'text-anchor':'middle',style:'font-size:10.5px;fill:currentColor;opacity:.8'}));

};

const certN=c=>{if(!c)return 0;const m=String(c).match(/RIAA:?\s*(?:(\d+)×\s*)?(Platino|Oro)/);if(!m)return 0;return m[2]==='Oro'?1:2*(+m[1]||1)};
R.bolle=(D,root,sm)=>{pronto();const $=scoped(root),{el,hov,fmtD,yf}=FQ;

 const ss=D.singoli.filter(s=>ART.includes(s.band)&&s.picco_us&&s.uscita<'1962').map(s=>Object.assign({d:dt(String(s.uscita).length===4?s.uscita+'-07':s.uscita),n:certN(s.cert)},s)).sort((a,b)=>b.n-a.n);
 /* singoli con solo l'anno: distribuiti nell'anno per non sovrapporli (posizione indicativa, detta nel tooltip) */
 const byY={};ss.forEach(s=>{if(String(s.uscita).length===4)(byY[s.band+s.uscita]=byY[s.band+s.uscita]||[]).push(s)});Object.values(byY).forEach(a=>{a.sort((x,y)=>D.singoli.indexOf(x)-D.singoli.indexOf(y));a.forEach((s,i)=>{s.d=new Date(+s.uscita,Math.round((i+1)*12/(a.length+1))-1,15);s.incerta=true})});
 const sInfoB=s=>sInfo(s)+(s.incerta?'<br><i>Solo l\'anno: posizione nel tempo indicativa.</i>':'');
 $('#bubLg').innerHTML=ART.map(b=>`<span><i style="background:${cb(b)}"></i>${BN[b]}</span>`).join('')+'<span>○ senza certificazione nella fonte</span>';
 let who=null,hover=null;
 function draw(){const op=d=>(!who||d.band===who)&&(!hover||hover===d)?1:.15;
  const LV={'Heartbreak Hotel':-36,"Don't Be Cruel":-60,'Jailhouse Rock':-36,'Are You Lonesome Tonight?':-36};const big=ss.filter(d=>d.band==='elvis'&&LV[d.a]);const fig=Pl.plot(base({height:470,marginLeft:56,marginTop:70,marginBottom:34,
   x:{type:'time',domain:[new Date(1955,6,1),new Date(1962,0,1)],label:null},
   y:{type:'log',domain:[1,100],reverse:true,label:null,ticks:[1,2,3,5,10,20,50,100],tickFormat:v=>'n. '+v,grid:true},
   r:{type:'sqrt',domain:[0,8],range:[5,30]},
   marks:[Pl.dot(ss,{x:'d',y:'picco_us',r:d=>d.n||0.0001,fill:d=>d.n?cb(d.band):'none',fillOpacity:.72,stroke:d=>d.n?'#fff':cb(d.band),strokeWidth:d=>d.n?1.2:2.5,opacity:op,className:'m-b'}),
        TXT(ss.filter(d=>big.includes(d)||d.a==='Blue Suede Shoes'&&d.band==='perkins'||d.a==='Great Balls of Fire'||d.a==='I Walk the Line'||d.a==='Only the Lonely'),{x:'d',y:'picco_us',text:d=>d.a==="Don't Be Cruel"?"Don't Be Cruel / Hound Dog":d.a,dy:d=>big.includes(d)?LV[d.a]:(d.a==='Blue Suede Shoes'?20:0),dx:d=>big.includes(d)||d.a==='Blue Suede Shoes'?0:(d.a==='Great Balls of Fire'||d.a==='I Walk the Line'?-10:10),textAnchor:d=>big.includes(d)||d.a==='Blue Suede Shoes'?'middle':(d.a==='Great Balls of Fire'||d.a==='I Walk the Line'?'end':'start'),...halo,fontWeight:600,opacity:op})]}));
  const f=put(root,'bub',fig);bind(f,'b',ss,sInfoB,null,d=>{if((d||null)!==hover){hover=d;}})}
 draw();
 chips($('#bubCtl'),[['Tutti',null],...ART.map(b=>[BN[b],b])],v=>{who=v;draw()});
 const box=sm;ART.forEach(b=>{const al=D.singoli.filter(s=>s.band===b&&s.uscita<'1962').map(s=>Object.assign({d:dt(String(s.uscita).length===4?s.uscita+'-07':s.uscita)},s));if(!al.length)return;
  const fig=document.createElement('figure');fig.className='cf';fig.innerHTML=`<h3 style="font-size:20px">${BN[b]}</h3><p class="sub2">${al.length} singoli · pop ○ · country ◆ · UK ● · in basso = fuori classifica</p><div class="s"></div>`;box.appendChild(fig);
  const pts=[];al.forEach(s=>[['pop','picco_us'],['country','picco_country'],['UK','picco_uk']].forEach(([k,f])=>pts.push({s,k,v:s[f]||150})));
  const p=Pl.plot(base({width:280,height:170,marginLeft:40,marginRight:10,marginTop:10,marginBottom:22,
   x:{type:'time',domain:[new Date(1954,6,1),new Date(1962,0,1)],label:null,ticks:3,tickFormat:d=>"'"+String(d.getFullYear()).slice(2)},
   y:{type:'log',domain:[1,150],reverse:true,label:null,ticks:[1,10,100],tickFormat:v=>v,grid:true},
   marks:[Pl.dot(pts,{x:d=>d.s.d,y:'v',symbol:d=>d.k==='country'?'diamond2':'circle',r:d=>d.v<150?4:1.5,fill:d=>d.v>=150?'currentColor':d.k==='pop'?'#fff':d.k==='UK'?cb(b):C.sun,stroke:C.ink,strokeWidth:.8,className:'m-p'})]}));
  fig.querySelector('.s').replaceWith(p);bind(p,'p',pts,d=>sInfo(d.s))});

};
})();
