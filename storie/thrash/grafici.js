/* Frequenze · grafici propri della storia «Corde stoppate» (thrash della Bay Area, 1979–1992). Parte della pelle «thrash».
   Spostati dalla pagina nel design system (migrazione sulla matrice, dicembre 2026), con lo stesso disegno di prima.
   Usano Observable Plot: la pagina carica prima base/v1/vendor/plot/d3-7.9.0.min.js e plot-0.6.19.umd.min.js.
   I grafici cercano nella pagina gli elementi con questi id (contratto fisso con la pagina della storia):
   const D=FQ.thrash.dati(dati)   dalle tabelle comuni (FQ.dati) alla forma usata qui
   R.albero(D)        #tree #treeT #treeCard … formazioni e passaggi tra band
   R.metallica(D)     #met …            picchi USA e UK dei dischi dei Metallica
   R.exodus(D)        #exo #exoCard     formazione e uscite degli Exodus
   R.testament(D)     #sales …          copie vendute di Testament e soglia dell'Oro
   R.deathAngel(D)    #da #daCard       formazione e uscite dei Death Angel
   R.ospiti(D)        #big #bigLg …     Megadeth e Slayer a confronto con la Bay Area
   R.secondaOndata(D) #w2 #w2Card #w2Ctl   Possessed, Vio-lence, Forbidden
   R.anno1988(D)      #cal #calT        il 1988, quasi un disco al mese
   R.studi(D)         #mx #mxCtl        studi e produttori
   R.bolle(D)         #bub …            picchi e certificazioni
   R.multipli(D)      #sm               un piccolo grafico per band
   DA SPOSTARE NEI DATI: le copie vendute di Testament (R.testament) sono ancora scritte qui, come nella pagina di prima. */
(()=>{const FQ=window.FQ=window.FQ||{},R=FQ.thrash=FQ.thrash||{};
const LIV={oro:'Oro',platino:'Platino',diamante:'Diamante',argento:'Argento'};
R.dati=raw=>{const T=raw.tabelle,A=raw.altre||{},url=Object.fromEntries(T.fonti.map(f=>[f.id,f.url])),nome=Object.fromEntries(T.persone.map(p=>[p.id,p.nome])),f0=r=>url[(r.fonti||[])[0]]||'';
 const cl={};T.classifiche.forEach(c=>{(cl[c.uscita]=cl[c.uscita]||[]).push(c)});const ce={};T.certificazioni.forEach(c=>{(ce[c.uscita]=ce[c.uscita]||[]).push(c)});
 const pk=(id,k)=>(cl[id]||[]).find(c=>c.classifica===k&&c.lato!=='b')||null;
 const best=(id,ente)=>{const v=c=>c.livello==='diamante'?10*(c.multiplo||1):c.livello==='platino'?(c.multiplo||1):c.livello==='oro'?.5:.1;const cs=(ce[id]||[]).filter(c=>c.ente===ente).sort((a,b)=>v(b)-v(a));const c=cs[0];return c?`${c.multiplo?c.multiplo+'× ':''}${LIV[c.livello]||c.livello}`:null};
 const lista=s=>s?String(s).split(/;\s*/):undefined;
 const album=T.uscite.filter(u=>u.formato!=='singolo').map(u=>{const us=pk(u.id,'us_album'),uk=pk(u.id,'uk_album');
  return Object.assign({band:u.gruppo,titolo:u.titolo,uscita:u.data||'',etichetta:u.etichetta,picco_us:us&&us.picco||null,picco_uk:uk&&uk.picco||null,sett_us:us&&us.settimane||undefined,sett_uk:uk&&uk.settimane||undefined,ingresso_uk:uk&&uk.ingresso||undefined,
   tipo:u.formato==='ep'?'EP':(u.tipo||undefined),riaa:best(u.id,'RIAA'),bpi:best(u.id,'BPI'),produttore:lista(u.produttore),studio:lista(u.studio),registrazione:u.registrazione,nota:u.nota,discordanza:u.discordanza,verifica:u.verifica,fonte:f0(u)},u.extra||{})});
 return {band:T.gruppi.map(g=>({id:g.id,nome:g.nome,citta:g.citta})),
  membri:T.membri.map(m=>({persona:nome[m.persona]||m.persona,band:m.gruppo,da:+m.da,a:+m.a,ruolo:m.ruolo,nota:m.nota,fonte:f0(m)})),
  passaggi:A.passaggi||[],salute:A.salute||[],album,
  morti:T.morti.map(m=>({persona:nome[m.persona]||m.persona,band:m.gruppo,data:m.data,eta:m.eta,causa:m.causa,categoria:m.categoria,nota:m.nota,discordanza:m.discordanza,fonte:f0(m)})),
  eventi:T.eventi,luoghi:T.luoghi}};
/* strumenti comuni ai grafici (prima in testa allo script della pagina); si preparano alla prima chiamata */
const MAIN=['metallica','megadeth','slayer','exodus','testament','deathangel','possessed','violence','forbidden','heathen','sadus'];
const GUEST=['megadeth','slayer'],BAY=MAIN.filter(b=>!GUEST.includes(b));
R.MAIN=MAIN;R.GUEST=GUEST;
let people,crossers,D,BN,CS,C,cb,Pl,d3,el,$,$$,hov,yf,fmtD,pronto_=false;
const pronto=d=>{D=d;BN=Object.fromEntries(D.band.map(b=>[b.id,b.nome]));R.BN=BN;people=[...new Set(D.membri.map(m=>m.persona))];const cnt={};D.membri.forEach(m=>(cnt[m.persona]=cnt[m.persona]||new Set()).add(m.band));crossers=new Set(people.filter(p=>cnt[p].size>1));if(pronto_)return;({el,$,$$,hov,yf,fmtD}=FQ);Pl=window.Plot;d3=window.d3;if(!Pl)throw new Error('Plot non caricato: servono base/v1/vendor/plot/');
CS=getComputedStyle(document.body);C=Object.fromEntries(MAIN.map(b=>[b,CS.getPropertyValue('--'+b).trim()]));C.other=CS.getPropertyValue('--other').trim();
cb=b=>C[b]||C.other;
 pronto_=true};
const W=900,base=o=>Object.assign({width:W,style:{background:'transparent',color:'currentColor',fontFamily:'IBM Plex Mono, monospace',fontSize:'11px',overflow:'visible'}},o);
const tx=(p,x,y,t,a={})=>{a=Object.assign({},a);if(a.fill){a.style=(a.style?a.style+';':'')+'fill:'+a.fill;delete a.fill}return FQ.tx(p,x,y,t,a)};
const col=b=>MAIN.includes(b)?`var(--${b})`:'var(--other)';
const nf=n=>n.toLocaleString('it-IT');
const oggi=a=>a===2026?'oggi':a;
const mult=c=>{if(!c)return 0;let m=c.match(/(\d+)×\s*Diamante/);if(m)return 10*m[1];if(/Diamante/.test(c))return 10;m=c.match(/(\d+)×\s*Platino/);if(m)return +m[1];if(/^Platino/.test(c))return 1;if(/^Oro/.test(c))return .5;return 0};
function chips(box,items,onPick){items.forEach(([n,v],i)=>{const b=document.createElement('button');b.className='chip';b.textContent=n;b.setAttribute('aria-pressed',i===0);b.onclick=()=>{[...box.children].forEach(c=>c.setAttribute('aria-pressed',c===b));onPick(v)};box.appendChild(b)})}
const albInfo=a=>`<b>${a.titolo}</b> · ${BN[a.band]}${a.tipo?' ('+a.tipo+')':''}<br>Uscita ${fmtD(a.uscita)} · ${a.etichetta}<br>Billboard 200: ${a.picco_us?'n. '+a.picco_us:'non in classifica'} · UK: ${a.picco_uk?'n. '+a.picco_uk:'non registrato'}${a.riaa?'<br>RIAA: '+a.riaa:''}${a.produttore?'<br>Produttori: '+a.produttore.join(', '):''}${a.studio?'<br>Studio: '+a.studio.join(', '):''}${a.nota?'<br>'+a.nota:''}${a.discordanza?'<br><i>'+a.discordanza+'</i>':''}${a.verifica?'<br><i>Da verificare: '+a.verifica+'</i>':''}`;
const yy2=y=>"'"+String(y).slice(2);
function put(id,fig){const old=document.getElementById(id);fig.id=id;fig.setAttribute('role','img');if(old.getAttribute('aria-label'))fig.setAttribute('aria-label',old.getAttribute('aria-label'));old.replaceWith(fig);return fig}
function dash(fig,label,data,fn){fig.querySelectorAll(`g[aria-label="${label}"] > *`).forEach((n,i)=>{const v=data[i]&&fn(data[i]);if(v&&v!=='none')n.setAttribute('stroke-dasharray',v)})}
function bind(fig,label,data,html,click){fig.querySelectorAll(`g[aria-label="${label}"] > *`).forEach((n,i)=>{const d=data[i];if(!d)return;n.classList.add('hit');hov(n,()=>html(d));if(click)n.addEventListener('click',()=>click(d))})}
/* Plot vuole dx, dy e textAnchor costanti: un mark per dato quando dipendono dal dato */
const TXT=(data,o)=>{const fn=['dx','dy','textAnchor'].filter(k=>typeof o[k]==='function');if(!fn.length)return Pl.text(data,o);return data.map(d=>{const q=Object.assign({},o);fn.forEach(k=>q[k]=o[k](d));return Pl.text([d],q)})};
const short=(t,n=20)=>t.length>n?t.slice(0,n-1)+'…':t;
const dt=s=>{const [y,m,g]=String(s).split('-').map(Number);return new Date(y,(m||7)-1,g||(m?15:1))};

function timeline(id,bands,a0,a1,card,opt={}){
 const keys=[],rows=[],alb=[],firstB={};
 bands.forEach(b=>{const seen=new Set();D.membri.filter(m=>m.band===b&&m.da<=a1).forEach(m=>{const k=b+'|'+m.persona;if(!seen.has(k)){seen.add(k);keys.push(k);firstB[b]=firstB[b]||k}rows.push(Object.assign({k,x2:Math.min(m.a,a1)+1},m))});
  const uk=b+'|Uscite';keys.push(uk);keys.push(b+'| ');keys.push(b+'|  ');keys.push(b+'|   ');D.album.filter(q=>q.band===b&&q.uscita<String(a1+1)).forEach((q,i)=>alb.push(Object.assign({k:uk,d:yf(q.uscita),lab:short(q.titolo,22)+(q.picco_us?' · n. '+q.picco_us:''),i},q)))});
 let state=null;const dim=b=>state&&state!==b?.12:1;
 function draw(){const fig=Pl.plot(base({height:keys.length*17+60,marginLeft:180,marginTop:30,x:{domain:[a0,a1+1],label:null,tickFormat:yy2,ticks:d3.range(a0,a1+1,a1-a0>14?2:1),grid:true},
  y:{domain:keys,label:null,tickFormat:k=>{const p=k.split('|')[1];return p==='Uscite'?'uscite →':p},tickSize:0},
  marks:[Pl.barX(rows,{x1:'da',x2:'x2',y:'k',fill:d=>cb(d.band),fillOpacity:d=>dim(d.band),insetTop:3,insetBottom:3,ariaLabel:'barre'}),
   Pl.ruleY(bands.map(b=>b+'|Uscite'),{stroke:'#a59d90',strokeDasharray:'1 3'}),
   Pl.dot(alb,{x:'d',y:'k',symbol:'diamond2',r:7,fill:d=>d.picco_us?cb(d.band):'transparent',stroke:d=>cb(d.band),strokeWidth:2,opacity:d=>dim(d.band),ariaLabel:'album'}),
   TXT(alb,{x:'d',y:'k',text:'lab',dy:d=>[14,28,42][d.i%3],fontSize:10,stroke:'var(--halo)',strokeWidth:4,fill:'currentColor',opacity:d=>dim(d.band)}),
   ...(opt.links||[]).map(l=>Pl.link([l],{x1:d=>d.x1,y1:d=>d.y1,x2:d=>d.x2,y2:d=>d.y2,stroke:cb(l.band),strokeWidth:2.2,curve:'bump-x'})),
   bands.length>1?TXT(bands,{x:a1+1,y:b=>firstB[b],text:b=>BN[b].toUpperCase(),textAnchor:'end',dy:-9,fontWeight:600}):null,
   ...(opt.marks||[]).flatMap(m=>[Pl.ruleX([yf(m.data)],{stroke:'#ff2a1a',strokeDasharray:'3 3'}),TXT([m],{x:d=>yf(d.data),frameAnchor:'top',dy:-16,dx:6,textAnchor:'start',text:d=>'✕ '+d.label,fill:'#ff2a1a',fontWeight:600,ariaLabel:'segni'})])]}));
  const f=put(id,fig);dash(f,'album',alb,d=>d.uscita.length>4?'none':'2 2');bind(f,'barre',rows,m=>`<b>${m.persona}</b> · ${BN[m.band]}<br>${m.ruolo} · ${m.da}–${oggi(m.a)}${m.nota?'<br>'+m.nota:''}`,m=>card.innerHTML=`<b>${m.persona}</b> · ${BN[m.band]} · ${m.ruolo} · ${m.da}–${oggi(m.a)}${m.nota?'<br>'+m.nota:''}`);
  bind(f,'album',alb,albInfo,q=>card.innerHTML=albInfo(q));(opt.marks||[]).forEach(m=>bind(f,'segni',[m],d=>d.html,d=>card.innerHTML=d.html))}
 draw();return {set:v=>{state=v;draw()}}}
R.albero=d=>{pronto(d);

 const rows=[];const keys=[];const first={};
 MAIN.forEach(b=>{const ms=D.membri.filter(m=>m.band===b);const seen=new Set();keys.push(b+'|#');ms.forEach(m=>{const k=b+'|'+m.persona;if(!seen.has(k)){seen.add(k);keys.push(k);if(!first[b])first[b]=k}rows.push(Object.assign({k,a1:m.a+1},m))})});
 $('#treeLg').innerHTML=MAIN.map(b=>`<span><i style="background:${cb(b)}"></i>${BN[b]}${GUEST.includes(b)?' (Los Angeles)':''}</span>`).join('')+'<span><i class="dash"></i>anni da confermare</span>';
 const s=$('#selP');s.innerHTML='<option value="">— tutti i musicisti —</option>'+[...people].sort().map(p=>`<option>${p.replace(/"/g,'&quot;')}</option>`).join('');
 let cur='',onlyX=false,yr=null;
 const on=m=>(cur?m.persona===cur:onlyX?crossers.has(m.persona):true)&&(!yr||(m.da<=yr&&m.a>=yr));
 function draw(){const fig=Pl.plot(base({height:keys.length*11+60,marginLeft:180,marginTop:24,
   x:{domain:[1979,2027],label:null,tickFormat:yy2,ticks:d3.range(1979,2027,2),grid:true,axis:'top'},
   y:{domain:keys,label:null,tickFormat:k=>{const [b,p]=k.split('|');return p==='#'?'▌'+BN[b].toUpperCase()+(GUEST.includes(b)?' (L.A.)':''):p},tickSize:0},
   marks:[Pl.rect([0],{x1:1979,x2:1993,fill:'#ff2a1a',fillOpacity:.07}),
    Pl.barX(rows,{x1:'da',x2:'a1',y:'k',fill:d=>cb(d.band),fillOpacity:d=>on(d)?1:.12,stroke:d=>d.verifica?'#111':'none',strokeDasharray:'2 2',insetTop:2,insetBottom:2,ariaLabel:'barre'})]}));
  const f=put('tree',fig);bind(f,'barre',rows,m=>`<b>${m.persona}</b><br>${BN[m.band]} · ${m.ruolo} · ${m.da}–${oggi(m.a)}${m.nota?'<br>'+m.nota:''}${m.verifica?'<br><i>Da confermare: '+m.verifica+'</i>':''}`,m=>{cur=cur===m.persona?'':m.persona;s.value=cur;draw()});
  if(cur){const list=D.membri.filter(m=>m.persona===cur).sort((a,b)=>a.da-b.da);$('#treeCard').innerHTML=`<b>${cur}</b> · `+list.map(m=>`${BN[m.band]} ${m.da}–${oggi(m.a)} (${m.ruolo})`).join(' → ')}
  else if(onlyX)$('#treeCard').innerHTML='Passaggi: '+D.passaggi.map(p=>`${p.persona} (${BN[p.da]} → ${BN[p.a]}, ${p.anno})`).join(' · ')}
 draw();s.onchange=()=>{cur=s.value;draw()};
 $('#onlyX').onclick=e=>{onlyX=!onlyX;e.target.setAttribute('aria-pressed',onlyX);draw()};
 $('#yr').oninput=e=>{const v=+e.target.value;yr=v>2026?null:v;$('#yrv').textContent=yr||'tutti';draw()};

};
R.metallica=d=>{pronto(d);

 const al=D.album.filter(a=>a.band==='metallica').map(a=>Object.assign({t:a.titolo.replace('The $5.98 E.P.: ',''),us:a.picco_us||200,uk:a.picco_uk||200},a));
 const fig=Pl.plot(base({height:380,marginLeft:60,marginBottom:44,x:{domain:al.map(a=>a.t),label:null,tickFormat:t=>short(t,19),padding:.3},
  y:{type:'log',domain:[1,200],reverse:true,label:null,ticks:[1,2,5,10,20,50,100,150],tickFormat:v=>'n. '+v,grid:true},
  marks:[Pl.link(al,{x1:'t',x2:'t',y1:'us',y2:'uk',stroke:'#a59d90',strokeWidth:2,ariaLabel:'link'}),
   Pl.dot(al,{x:'t',y:'uk',r:7,fill:'#1b1918',stroke:C.metallica,strokeWidth:2.5,ariaLabel:'uk'}),
   Pl.dot(al,{x:'t',y:'us',r:9,fill:C.metallica,stroke:'#ece6da',strokeWidth:1.5,ariaLabel:'us'}),
   TXT(al,{x:'t',y:'us',text:d=>d.picco_uk===d.picco_us?'US e UK n. '+d.picco_us:'US n. '+d.picco_us,dx:d=>d.picco_uk===d.picco_us?-14:13,textAnchor:d=>d.picco_uk===d.picco_us?'end':'start',fontWeight:600,stroke:'var(--halo)',strokeWidth:4,fill:'currentColor'}),
   TXT(al.filter(d=>d.picco_uk&&d.picco_uk!==d.picco_us),{x:'t',y:'uk',text:d=>'UK '+d.picco_uk,dx:11,textAnchor:'start',stroke:'var(--halo)',strokeWidth:4,fill:'currentColor'}),
   TXT(['fuori classifica (UK)'],{x:al[0].t,y:200,dy:14,text:d=>d,fontSize:10})]}));
 const f=put('met',fig);dash(f,'link',al,d=>d.picco_uk?'none':'4 3');dash(f,'uk',al,d=>d.picco_uk?'none':'3 2');const h=a=>albInfo(a),c=a=>$('#metCard').innerHTML=albInfo(a);bind(f,'us',al,h,c);bind(f,'uk',al,h,c);

};
R.testament=d=>{pronto(d);

 const rows=[['The Legacy (1987)',150000,'oltre 150.000 (discografia)'],['The New Order (1988)',250000,'oltre 250.000 entro il 1990'],['Practice What You Preach (1989)',450000,'oltre 450.000 a giugno 1992'],['Souls of Black (1990)',null,'dato non trovato'],['The Ritual (1992)',485000,'circa 485.000 a giugno 2007']].map(([t,v,n])=>({t,v,n}));
 const fig=Pl.plot(base({height:300,marginLeft:230,marginRight:40,x:{domain:[0,520000],label:null,tickFormat:v=>v?nf(v/1000)+' mila':'0',grid:true},y:{domain:rows.map(r=>r.t),label:null,tickSize:0},
  marks:[Pl.barX(rows.filter(r=>!r.v),{x1:0,x2:500000,y:'t',fill:'none',stroke:'#a59d90',strokeDasharray:'4 3',insetTop:8,insetBottom:8}),
   TXT(rows.filter(r=>!r.v),{x:8000,y:'t',text:()=>'dato non trovato',textAnchor:'start',fill:'#a59d90'}),
   Pl.barX(rows.filter(r=>r.v),{x:'v',y:'t',fill:C.testament,insetTop:8,insetBottom:8,ariaLabel:'barre'}),
   TXT(rows.filter(r=>r.v),{x:'v',y:'t',text:d=>nf(d.v),dx:6,textAnchor:'start',fontWeight:600}),
   Pl.ruleX([500000],{stroke:'#ff2a1a',strokeWidth:2}),TXT(['Oro RIAA: 500.000'],{x:500000,frameAnchor:'top',dy:-6,textAnchor:'end',fill:'#ff2a1a',fontWeight:600,text:d=>d})]}));
 const f=put('tes',fig);bind(f,'barre',rows.filter(r=>r.v),r=>`<b>${r.t}</b><br>${r.n}`);

};
R.ospiti=d=>{pronto(d);

 const B=['metallica','megadeth','slayer','testament'];$('#bigLg').innerHTML=B.map(k=>`<span><i style="background:${cb(k)}"></i>${BN[k]}${GUEST.includes(k)?' (Los Angeles)':''}</span>`).join('')+'<span>○ fuori classifica</span>';
 const al=D.album.filter(q=>B.includes(q.band)&&q.uscita<'1993'&&q.tipo!=='EP').map(q=>Object.assign({d:dt(q.uscita),y:q.picco_us||250},q));
 const best=B.map(k=>al.filter(q=>q.band===k&&q.picco_us).reduce((m,q)=>!m||q.picco_us<m.picco_us?q:m,null));
 let sel=null;const op=b=>sel&&sel!==b?.12:1;
 function draw(){const fig=Pl.plot(base({height:420,marginLeft:60,marginRight:30,x:{type:'time',domain:[new Date(1983,0,1),new Date(1993,0,1)],label:null},y:{type:'log',domain:[1,250],reverse:true,label:null,ticks:[1,2,5,10,20,50,100,170],tickFormat:v=>'n. '+v,grid:true},
  marks:[Pl.line(al.filter(q=>q.picco_us),{x:'d',y:'y',z:'band',stroke:d=>cb(d.band),strokeWidth:2.5,strokeOpacity:d=>op(d.band)}),
   Pl.dot(al,{x:'d',y:'y',r:7,fill:d=>d.picco_us?cb(d.band):'transparent',stroke:d=>d.picco_us?'#111':cb(d.band),strokeWidth:2,opacity:d=>op(d.band),ariaLabel:'album'}),
   TXT(best,{x:d=>dt(d.uscita),y:'picco_us',text:d=>BN[d.band]+' · n. '+d.picco_us,dy:-14,textAnchor:d=>d.uscita>'1990-06'?'end':'start',fontWeight:600,stroke:'var(--surface)',strokeWidth:4,fill:'currentColor',opacity:d=>op(d.band)})]}));
  const f=put('big',fig);dash(f,'album',al,d=>d.picco_us?'none':'3 2');bind(f,'album',al,albInfo,q=>$('#bigCard').innerHTML=albInfo(q))}
 draw();chips($('#bigCtl'),[['Tutte',null]].concat(B.map(k=>[BN[k],k])),v=>{sel=v;draw()});

};
R.bolle=d=>{pronto(d);

 const al=D.album.filter(q=>q.picco_us&&q.uscita<'1993'&&BAY.includes(q.band)).map(q=>Object.assign({d:dt(q.uscita),m:mult(q.riaa)},q)).sort((p,q)=>q.m-p.m);
 const all=D.album.filter(a=>a.uscita<'1993'&&BAY.includes(a.band));if($('#bubK'))$('#bubK').textContent=`Sui ${all.length} album ed EP delle nove band della Bay Area fra il 1983 e il 1992, solo ${al.length} entrano nella Billboard 200 e solo i Metallica superano il n. 20.`;
 const lab=al.filter(q=>q.m>=1||q.picco_us<=60||['Eternal Nightmare','Frolic Through the Park','Impact Is Imminent','Pleasures of the Flesh'].includes(q.titolo));
 let sel=null;const op=b=>sel&&sel!==b?.12:1;
 function draw(){const fig=Pl.plot(base({height:440,marginLeft:60,marginRight:40,x:{type:'time',domain:[new Date(1983,0,1),new Date(1993,0,1)],label:null},y:{type:'log',domain:[1,170],reverse:true,label:null,ticks:[1,2,5,10,20,50,100,150],tickFormat:v=>'n. '+v,grid:true},
  r:{type:'sqrt',domain:[0,20],range:[6,40]},
  marks:[Pl.dot(al,{x:'d',y:'picco_us',r:d=>d.m,fill:d=>d.m?cb(d.band):'transparent',fillOpacity:.75,stroke:d=>d.m?'#ece6da':cb(d.band),strokeWidth:d=>d.m?1:2.5,opacity:d=>op(d.band),ariaLabel:'album'}),
   TXT(lab,{x:'d',y:'picco_us',text:d=>short(d.titolo.replace('The $5.98 E.P.: ',''),22),dx:d=>d.m?Math.sqrt(d.m/20)*34+12:12,dy:d=>['Fabulous Disaster','Eternal Nightmare','Impact Is Imminent'].includes(d.titolo)?12:0,textAnchor:'start',fontSize:10.5,stroke:'var(--halo)',strokeWidth:4,fill:'currentColor',opacity:d=>op(d.band)})]}));
  const f=put('bub',fig);bind(f,'album',al,albInfo)}
 draw();const bs=[...new Set(al.map(q=>q.band))];chips($('#bubCtl'),[['Tutte',null]].concat(bs.map(b=>[BN[b],b])),v=>{sel=v;draw()});

};
R.anno1988=d=>{pronto(d);

 const al=D.album.filter(a=>a.uscita.startsWith('1988-')).sort((p,q)=>p.uscita<q.uscita?-1:1).map((a,i)=>Object.assign({d:dt(a.uscita),lane:i%4},a));
 $('#calT').textContent=`1988: ${al.length} dischi in un anno, quasi uno al mese`;
 const fig=Pl.plot(base({height:210,marginLeft:20,marginRight:20,x:{type:'time',domain:[new Date(1988,0,1),new Date(1989,0,1)],label:null,tickFormat:d=>'GFMAMGLASOND'[d.getMonth()],ticks:d3.timeMonth.every(1),grid:true},y:{domain:[0,1,2,3],axis:null},
  marks:[Pl.ruleX(al,{x:'d',y1:'lane',y2:3.6,stroke:d=>cb(d.band),strokeDasharray:'2 2'}),Pl.dot(al,{x:'d',y:'lane',symbol:'diamond2',r:9,fill:d=>cb(d.band),stroke:'#111',ariaLabel:'album'}),
   TXT(al,{x:'d',y:'lane',text:d=>d.titolo+' · '+BN[d.band],dx:13,textAnchor:'start',stroke:'var(--halo)',strokeWidth:4,fill:'currentColor'})]}));
 const f=put('cal',fig);bind(f,'album',al,albInfo);

};
R.studi=d=>{pronto(d);

 const al=D.album.filter(a=>(a.studio||a.produttore)&&a.uscita<'1993'&&BAY.includes(a.band)).sort((p,q)=>p.uscita<q.uscita?-1:1);const clean=s=>s.replace(/ \(.*\)/,'');
 function draw(key){const cells=[];const cnt={};al.forEach(a=>(a[key]||[]).forEach(p=>{if(key==='produttore'&&/^(Metallica|Exodus|Testament|Death Angel)$/.test(p))return;p=clean(p);cnt[p]=(cnt[p]||0)+1;cells.push(Object.assign({r:p},a))}));
  const rows=Object.keys(cnt).sort((p,q)=>cnt[q]-cnt[p]||p.localeCompare(q)).slice(0,14),cs=cells.filter(c=>rows.includes(c.r));
  const fig=Pl.plot(base({height:rows.length*20+170,marginLeft:180,marginBottom:150,x:{domain:al.map(a=>a.titolo),label:null,tickRotate:-55,tickFormat:t=>short(t,20)},y:{domain:rows,label:null,tickFormat:r=>r+(cnt[r]>1?' ('+cnt[r]+')':''),tickSize:0},
   marks:[Pl.gridY({stroke:'#cfc6b6',strokeOpacity:1}),Pl.cell(cs,{x:'titolo',y:'r',fill:d=>cb(d.band),inset:2,stroke:'#111',strokeWidth:.5,ariaLabel:'celle'})]}));
  const f=put('mx',fig);bind(f,'celle',cs,albInfo)}
 draw('studio');chips($('#mxCtl'),[['Studi','studio'],['Produttori','produttore']],v=>draw(v));

};
R.multipli=d=>{pronto(d);

 const box=$('#sm');['metallica','megadeth','slayer','testament','exodus','deathangel','violence','possessed','forbidden','heathen','sadus'].forEach(bd=>{const al=D.album.filter(a=>a.band===bd).map(q=>Object.assign({d:dt(q.uscita)},q)),pk=al.filter(q=>q.picco_us);
  const f=document.createElement('figure');f.className='cf';f.style.margin='0';f.innerHTML=`<h3 style="font-size:20px">${BN[bd]}${GUEST.includes(bd)?' <small style="font:12px IBM Plex Mono,monospace">· Los Angeles</small>':''}</h3><p class="sub2">${pk.length?'picco Billboard 200 per album · scala log':'nessun album nella Billboard 200 secondo le fonti'}</p>`;
  const p=Pl.plot(base({width:260,height:130,marginLeft:30,marginRight:8,marginTop:8,x:{type:'time',domain:[new Date(1983,0,1),new Date(1995,0,1)],ticks:3,label:null},y:{type:'log',domain:[1,250],reverse:true,ticks:[1,10,100],label:null,grid:true},
   marks:[Pl.rectX([0],{x1:new Date(1983,0,1),x2:new Date(1993,0,1),y1:1,y2:250,fill:'#ff2a1a',fillOpacity:.12}),Pl.line(pk,{x:'d',y:'picco_us',stroke:cb(bd),strokeWidth:1.5}),
    Pl.dot(pk,{x:'d',y:'picco_us',r:4,fill:cb(bd),stroke:'#111',ariaLabel:'album'}),Pl.dot(al.filter(q=>!q.picco_us),{x:'d',y:()=>220,r:3,stroke:cb(bd),strokeDasharray:'1 1'})]}));
  bind(p,'album',pk,q=>`<b>${q.titolo}</b> (${q.uscita.slice(0,4)})<br>n. ${q.picco_us}`);f.appendChild(p);box.appendChild(f)});

};
R.exodus=d=>{pronto(d);
timeline('exo',['exodus'],1979,1994,$('#exoCard'),{marks:[{data:'1983-04-11',label:'Hammett ai Metallica',html:'<b>11 aprile 1983</b><br>Kirk Hammett lascia gli Exodus per sostituire Dave Mustaine nei Metallica.'}]});
};
R.deathAngel=d=>{pronto(d);
timeline('da',['deathangel'],1982,1992,$('#daCard'),{marks:[{data:'1990-09',label:'bus, Arizona',html:'<b>1990 · incidente del bus</b><br>Il bus si schianta in Arizona durante il tour di Act III; Andy Galeon ferito gravemente, più di un anno di recupero. Mese non indicato dalle fonti: posizione indicativa.'}]});
};
R.secondaOndata=d=>{pronto(d);
const T=timeline('w2',['possessed','violence','forbidden'],1982,1997,$('#w2Card'),{links:[{band:'forbidden',x1:1987,y1:'forbidden|Robb Flynn',x2:1986,y2:'violence|Robb Flynn'}],marks:[{data:'1989-06',label:'Becerra ferito',html:'<b>1989</b><br>Jeff Becerra viene colpito da due proiettili in una rapina e resta paralizzato dal petto in giù.'}]});
 ;chips($('#w2Ctl'),[['Tutte',null],['Possessed','possessed'],['Vio-lence','violence'],['Forbidden','forbidden']],v=>T.set(v))
};
})();
