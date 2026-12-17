/* Frequenze · grafici propri della storia «Rumore di fondo» (grunge di Seattle, 1984–2002). Parte della pelle «grunge».
   Spostati dalla pagina nel design system (migrazione sulla matrice, dicembre 2026) con lo stesso disegno: SVG a mano, senza librerie.
   I dati dei grafici del genere sono ancora qui (tabelle in linea, come nella prima versione): da spostare in frequenze-dati
   (persone, membri, morti, luoghi ed eventi del grunge sono ancora vuoti). Il calendario dei dischi usa già le tabelle comuni.
   Contratto con la pagina (id fissi): ogni figura è <figure class="cf" id="hN"> con h3, .sub2 e .lg; il disegno va in #fN,
   la scheda in #kN, i chip in #cN. Figure con titolo che cambia (h5, h6, h9, h13): h3 senza data-testo, lo scrive il grafico.
   R.albero('#albero')            albero delle formazioni con FQ.famiglia (base/v1/famiglia.js)
   R.disegna(testi)               tutti i grafici: Mudhoney, Mother Love Bone, Nirvana (passi), Pearl Jam, bolle, scena (passi),
                                  perdite (passi), confronto, 1991, produttori e studi, Lollapalooza
   R.atmosfera()                  titoli a ritagli, fogli strappati con il nastro, pioggia per capitolo (dopo FQ.testi)
   R.disegna restituisce {musicisti, numeriUno, volte} per le cifre d'apertura */
(()=>{const FQ=window.FQ=window.FQ||{},R=FQ.grunge=FQ.grunge||{};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ridotto=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const el=(t,a,txt)=>'<'+t+' '+Object.entries(a).map(([k,v])=>k+'="'+v+'"').join(' ')+'>'+(txt??'')+'</'+t+'>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* albero: dieci band, posizioni fisse come nella prima versione (colonna 0–2, y in px; * = ospite) */
const BD=[['Melvins','1983',1983,0,20,0,['Buzz Osborne','Matt Lukin','Mike Dillard','Dale Crover']],
 ['Green River','1984–1988',1984,0,150,0,['Mark Arm','Steve Turner','Jeff Ament','Stone Gossard','Alex Vincent','Bruce Fairweather']],
 ['Soundgarden','1984–1997',1984,0,315,3,['Chris Cornell','Kim Thayil','Hiro Yamamoto','Scott Sundquist','Matt Cameron','Jason Everman','Ben Shepherd']],
 ['Nirvana','1987–1994',1987,1,20,1,['Kurt Cobain','Krist Novoselic','Aaron Burckhard','Dale Crover','Dave Foster','Chad Channing','Jason Everman','Dan Peters*','Dave Grohl','Pat Smear*']],
 ['Mudhoney','1988–',1988,1,240,5,['Mark Arm','Steve Turner','Dan Peters','Matt Lukin','Guy Maddison']],
 ['Mother Love Bone','1987–1990',1987,1,378,6,['Andrew Wood','Stone Gossard','Jeff Ament','Bruce Fairweather','Regan Hagar','Greg Gilmore']],
 ['Alice in Chains','1987–',1987,1,532,4,['Layne Staley','Jerry Cantrell','Sean Kinney','Mike Starr','Mike Inez','William DuVall']],
 ['Temple of the Dog','1990–1991',1990,2,180,0,['Chris Cornell','Stone Gossard','Jeff Ament','Mike McCready','Matt Cameron','Eddie Vedder*']],
 ['Pearl Jam','1990–',1990,2,340,2,['Eddie Vedder','Stone Gossard','Jeff Ament','Mike McCready','Dave Krusen','Matt Chamberlain','Dave Abbruzzese','Jack Irons','Matt Cameron']],
 ['Mad Season','1994–1999',1994,2,572,0,['Layne Staley','Mike McCready','Barrett Martin','John Baker Saunders','Skerik*','Mark Lanegan']]];
const ROLE={"Buzz Osborne":["Melvins"],"Matt Lukin":["Melvins · basso, 1983–1987","Mudhoney · 1988–2001"],"Mike Dillard":["Melvins · batteria, 1983–1984"],"Dale Crover":["Melvins · batteria, 1984–","Nirvana · demo 1988, tour 1990"],"Mark Arm":["Green River","Mudhoney"],"Steve Turner":["Green River · 1984–1985","Mudhoney"],"Jeff Ament":["Green River","Mother Love Bone","Temple of the Dog","Pearl Jam"],"Stone Gossard":["Green River","Mother Love Bone","Temple of the Dog","Pearl Jam"],"Alex Vincent":["Green River"],"Bruce Fairweather":["Green River · 1985–1988","Mother Love Bone"],"Chris Cornell":["Soundgarden","Temple of the Dog"],"Kim Thayil":["Soundgarden"],"Hiro Yamamoto":["Soundgarden · 1984–1989"],"Scott Sundquist":["Soundgarden · 1985–1986"],"Matt Cameron":["Soundgarden · 1986–","Temple of the Dog","Pearl Jam · 1998–2025"],"Jason Everman":["Soundgarden · 1989–1990","Nirvana · 1989"],"Ben Shepherd":["Soundgarden · 1990–"],"Kurt Cobain":["Nirvana"],"Krist Novoselic":["Nirvana"],"Aaron Burckhard":["Nirvana · 1987"],"Dave Foster":["Nirvana · 1988"],"Chad Channing":["Nirvana · 1988–1990"],"Dan Peters":["Nirvana · singolo Sliver, 1990; turnista","Mudhoney"],"Dave Grohl":["Nirvana · 1990–1994"],"Pat Smear":["Nirvana · tour 1993–1994; turnista"],"Guy Maddison":["Mudhoney · 2001–"],"Andrew Wood":["Mother Love Bone"],"Regan Hagar":["Mother Love Bone · 1987–1988"],"Greg Gilmore":["Mother Love Bone · 1988–1990"],"Layne Staley":["Alice in Chains · 1987–2002","Mad Season"],"Jerry Cantrell":["Alice in Chains"],"Sean Kinney":["Alice in Chains"],"Mike Starr":["Alice in Chains · 1987–1993"],"Mike Inez":["Alice in Chains · 1993–"],"William DuVall":["Alice in Chains · 2006–"],"Mike McCready":["Temple of the Dog","Pearl Jam","Mad Season"],"Eddie Vedder":["Temple of the Dog · ospite","Pearl Jam"],"Dave Krusen":["Pearl Jam · 1990–1991"],"Matt Chamberlain":["Pearl Jam · 1991, pochi concerti"],"Dave Abbruzzese":["Pearl Jam · 1991–1994"],"Jack Irons":["Pearl Jam · 1994–1998"],"Barrett Martin":["Mad Season (Screaming Trees)"],"John Baker Saunders":["Mad Season"],"Skerik":["Mad Season · 1994–1995; turnista"],"Mark Lanegan":["Mad Season · 1997–1999"]};
R.albero=sel=>{const g=typeof sel==='string'?$(sel):sel;if(!g||!FQ.famiglia)return;
 FQ.famiglia(g,{band:BD.map(([nome,anni,inizio,colonna,y,serie,membri])=>({nome,anni,inizio,colonna,y,serie,membri})),schede:ROLE},{anni:[1983,1984,1987,1988,1990,1994],aria:'Albero genealogico di dieci band grunge con tutte le formazioni'})};

/* utilità dei controlli e delle figure */
const chips=(box,items,fn,multi,dots)=>{box.innerHTML=items.map((t,i)=>'<button class="chip'+((multi||i===0)?' on':'')+'" data-i="'+i+'" aria-pressed="'+(multi||i===0)+'">'+(dots?'<i style="background:'+dots[i]+'"></i>':'')+t+'</button>').join('');
 box.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(multi){const p=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',p);b.classList.toggle('on',p)}
  else[...box.children].forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
  fn(+b.dataset.i,box)}};
const setChips=(box,fn)=>[...box.children].forEach((b,i)=>{const v=fn(i);b.classList.toggle('on',v);b.setAttribute('aria-pressed',v)});
const card=(k,title,meta,body)=>{const c=$(k);if(!c)return;c.innerHTML='<b></b> <span class="kv"></span><br><span></span>';
 const [b,m,p]=c.querySelectorAll('b,span');b.textContent=title;m.textContent=meta;p.textContent=body};
let tip=null;
const TA=t=>' data-tip="'+esc(t)+'"';
const tipInit=()=>{if(tip)return;tip=document.createElement('div');tip.className='fq-tip';tip.setAttribute('role','tooltip');document.body.appendChild(tip);
 document.addEventListener('pointermove',e=>{const t=e.target.closest&&e.target.closest('[data-tip]');
  if(!t||e.pointerType==='touch'){tip.style.opacity=0;return}
  tip.textContent=t.dataset.tip;tip.style.opacity=1;
  const w=tip.offsetWidth,h=tip.offsetHeight;tip.style.left=Math.min(innerWidth-w-8,e.clientX+14)+'px';tip.style.top=Math.max(8,e.clientY-h-12)+'px'})};
/* intestazione della figura: la legenda sempre; titolo e sottotitolo solo se la pagina non li prende da testi.json */
const fh=(id,title,sub,leg)=>{const f=$(id);if(!f)return;const h=f.querySelector('h3'),s=f.querySelector('.sub2'),l=f.querySelector('.lg');
 if(h&&!h.hasAttribute('data-testo'))h.textContent=title;if(s&&!s.hasAttribute('data-testo'))s.textContent=sub||'';
 if(l)l.innerHTML=(leg||[]).map(([c,t,sh])=>'<span>'+(sh==='x'?'<b style="color:'+c+'">✕</b> ':sh==='d'?'<i class="dash" style="border-color:'+c+'"></i>':'<i style="background:'+c+'"></i>')+esc(t)+'</span>').join('')};
const D=(i,step=45)=>'animation-delay:'+(i*step)+'ms';
const tick=(x1,y1,x2,y2,c)=>el('line',{x1,y1,x2,y2,stroke:c||'currentColor','stroke-opacity':.25});
const once=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){once.unobserve(e.target);const f=e.target._draw;f&&f()}},{threshold:.25});
const onView=(sel,f)=>{const n=$(sel);if(!n)return;n._draw=f;once.observe(n)};
/* passi a elenco fermo, come S.mappa: binari di scorrimento creati qui, testi dei passi da testi.json */
const passi=(box,lista,fn)=>{if(!box)return;const elenco=box.closest('.elenco'),binari=elenco?document.createElement('div'):null;
 if(binari){binari.className='binari';binari.setAttribute('aria-hidden','true');elenco.insertBefore(binari,box.nextSibling)}
 lista.forEach((s,i)=>{const d=document.createElement('div');d.className='step';d.innerHTML='<div><small>'+String(i+1).padStart(2,'0')+' · '+s.t+'</small><p>'+s.p+'</p></div>';box.appendChild(d);
  if(binari){binari.appendChild(document.createElement('i'));d.addEventListener('click',()=>binari.children[i].scrollIntoView({behavior:ridotto()?'auto':'smooth',block:'center'}))}});
 const vai=i=>{[...box.children].forEach((n,j)=>{n.classList.toggle('on',j===i);n.classList.toggle('fatto',j<i)});fn(i)};
 const guida=binari||box,so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)vai([...guida.children].indexOf(e.target))}),{rootMargin:'-45% 0px -45% 0px'});
 [...guida.children].forEach(n=>so.observe(n));vai(0)};

R.disegna=(testi)=>{tipInit();const TP=(testi&&testi.passi)||{};
/* ===== 03 MUDHONEY ===== */
const MH=[['Superfuzz Bigmuff','EP',1988,'Sub Pop','EP d’esordio, dopo il singolo Touch Me I’m Sick prodotto da Jack Endino.'],['Mudhoney','album',1989,'Sub Pop','Primo album in studio.'],['Every Good Boy Deserves Fudge','album',1991,'Sub Pop','Ultimo album su Sub Pop prima del passaggio a una major.'],['Piece of Cake','album',1992,'Reprise','Primo album con Reprise.'],['My Brother the Cow','album',1995,'Reprise','Secondo album con Reprise.'],['Tomorrow Hit Today','album',1998,'Reprise','Ultimo album con Reprise.'],['Since We’ve Become Translucent','album',2002,'Sub Pop','Il ritorno su Sub Pop.']];
fh('#h3','Sette dischi, due etichette','Mudhoney 1988–2002: EP d’esordio e album in studio',[['#6b3d7a','Sub Pop'],['#9a968d','Reprise (major)']]);
function f3(){const X=y=>70+(y-1988)*54,AX=150;let o='';
 for(let y=1988;y<=2003;y++)o+=tick(X(y),AX-4,X(y),AX+4)+(y%2===0?el('text',{x:X(y),y:AX+24,'text-anchor':'middle',style:'font-size:12px;opacity:.6'},y):'');
 o+=el('line',{x1:X(1988),y1:AX,x2:X(2003),y2:AX,stroke:'currentColor','stroke-opacity':.5});
 o+=el('rect',{x:X(1988),y:AX-38,width:X(1992)-X(1988),height:10,fill:'#6b3d7a',class:'growx'})+el('rect',{x:X(1992),y:AX-38,width:X(2002)-X(1992),height:10,fill:'#9a968d',class:'growx',style:D(4,60)})+el('rect',{x:X(2002),y:AX-38,width:X(2003)-X(2002),height:10,fill:'#6b3d7a',class:'growx',style:D(8,60)});
 MH.forEach((a,i)=>{const x=X(a[2]+.5),up=i%2===0,cy=up?AX-80:AX+70,c=a[3]==='Sub Pop'?'#6b3d7a':'#9a968d';
  o+=el('line',{x1:x,y1:up?AX-38:AX,x2:x,y2:up?cy+18:cy-18,stroke:'currentColor','stroke-opacity':.4,'stroke-dasharray':'2 3'});
  o+='<g data-i="'+i+'"'+TA(a[0]+' · '+a[2]+' · '+a[3])+' style="cursor:pointer"><g class="pop" style="'+D(i,90)+'">'+el('circle',{cx:x,cy,r:a[1]==='EP'?13:18,fill:c,stroke:'currentColor','stroke-width':1.5})+el('circle',{cx:x,cy,r:6,fill:'#e9e6df'})+el('circle',{cx:x,cy,r:2,fill:'#141414'})+'</g></g>';
  const t=a[0].length>18?a[0].slice(0,17)+'…':a[0];
  o+=el('text',{x,y:up?cy-28:cy+36,'text-anchor':'middle',style:'font-size:12.5px;font-weight:600'},esc(t))+el('text',{x,y:up?cy-44:cy+52,'text-anchor':'middle',style:'font-size:11px;opacity:.6'},a[2]+(a[1]==='EP'?' · EP':''))});
 $('#f3').innerHTML=o}
$('#f3').onclick=e=>{const g=e.target.closest('[data-i]');if(!g){$('#k3').classList.remove('on');return}const a=MH[+g.dataset.i];card('#k3',a[0],a[2]+' · '+a[3]+(a[1]==='EP'?' · EP':''),a[4])};
onView('#f3',f3);

/* ===== 04 MOTHER LOVE BONE ===== */
const MLB=[[1987.3,'1987','La band nasce','Ament, Gossard e Fairweather, usciti dai Green River, con Andrew Wood alla voce.'],[1988.87,'novembre 1988','Contratto Polydor','PolyGram crea per la band l’etichetta Stardog.'],[1989.21,'marzo 1989','EP Shine','Primo disco ufficiale, su Stardog/Mercury.'],[1990.17,'marzo 1990','Apple è previsto','L’uscita dell’album era prevista per marzo 1990.'],[1990.21,'19 marzo 1990','Muore Andrew Wood','Overdose di eroina pochi giorni prima dell’uscita di Apple. Aveva 24 anni.'],[1990.58,'estate 1990','Esce Apple','Il disco esce quando la band non esiste più; le fonti indicano luglio o agosto.'],[1991.29,'aprile 1991','Temple of the Dog','Cornell, Cameron, Ament, Gossard, McCready e Vedder pubblicano l’album dedicato a Wood.']];
fh('#h4','Dal contratto al disco postumo','Mother Love Bone, 1987–1991',[['#141414','evento'],['#b5381f','morte di Andrew Wood','x'],['#c08a2b','periodo senza cantante prima dell’uscita']]);
function f4(){const X=y=>60+(y-1987)*185,AX=118;let o='';
 o+=el('rect',{x:X(1990.21),y:AX-14,width:X(1990.58)-X(1990.21),height:28,fill:'#c08a2b',opacity:.35,class:'growx',style:D(10)});
 o+=el('line',{x1:X(1987),y1:AX,x2:X(1991.5),y2:AX,stroke:'#141414','stroke-width':3,pathLength:1,class:'draw'});
 for(let y=1987;y<=1991;y++){o+=el('line',{x1:X(y),y1:AX-6,x2:X(y),y2:AX+6,stroke:'#141414'})+el('text',{x:X(y),y:208,'text-anchor':'middle',style:'font-size:13px;fill:#5d5a54'},y);
  for(let m=1;m<12;m++)o+=el('line',{x1:X(y+m/12),y1:AX-2,x2:X(y+m/12),y2:AX+2,stroke:'#141414','stroke-opacity':.4})}
 const LY=[48,178,48,178,26,162,48];
 MLB.forEach((m,i)=>{const x=X(m[0]),hot=i===4,ly=LY[i],up=ly<AX,c=hot?'#b5381f':'#141414',an=i===3||i===6||i===4?'end':'middle',dx=i===3?-6:i===4?-8:i===6?8:0;
  o+='<g data-i="'+i+'"'+TA(m[1]+' · '+m[2])+' style="cursor:pointer">'+el('line',{x1:x,y1:AX,x2:x,y2:up?ly+8:ly-30,stroke:c,'stroke-dasharray':'2 3'})+
   '<g class="pop" style="'+D(i,110)+'">'+(hot?el('path',{d:'M'+(x-8)+' '+(AX-8)+' l16 16 m0 -16 l-16 16',stroke:c,'stroke-width':4}):el('circle',{cx:x,cy:AX,r:7,fill:i===5?'#c08a2b':'#fffdf8',stroke:'#141414','stroke-width':2}))+'</g>'+
   el('text',{x:x+dx,y:ly-15,'text-anchor':an,style:'font-size:11px;fill:#5d5a54'},m[1])+el('text',{x:x+dx,y:ly,'text-anchor':an,style:'font-size:13px;font-weight:600;fill:'+c},m[2])+'</g>'});
 $('#f4').innerHTML=o}
$('#f4').onclick=e=>{const g=e.target.closest('[data-i]');if(!g){$('#k4').classList.remove('on');return}const m=MLB[+g.dataset.i];card('#k4',m[2],m[1],m[3])};
onView('#f4',f4);

/* ===== 05 NIRVANA (scrolly) ===== */
const CITY={Aberdeen:[46.9754,-123.8157],Olympia:[47.0379,-122.9007],Seattle:[47.6062,-122.3321]};
const prj=([la,lo])=>[60+(lo+124.1)*230,40+(47.8-la)*340];
const km=(a,b)=>{const r=Math.PI/180,d=Math.sin((b[0]-a[0])*r/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin((b[1]-a[1])*r/2)**2;return Math.round(12742*Math.asin(Math.sqrt(d)))};
let s5=0;
function f5(){let o='';const sv=$('#f5');
 if(s5<2){fh('#h5','Da Aberdeen a Seattle','Stato di Washington, mappa schematica',[['#b5381f','la strada della band']]);
  for(let la=47;la<=47.8;la+=.2){const y=prj([la,-124])[1];o+=el('line',{x1:40,x2:590,y1:y,y2:y,stroke:'#3a3835','stroke-dasharray':'1 5'})+el('text',{x:44,y:y-4,style:'fill:#6d6a64;font-size:10px'},la.toFixed(1)+'° N')}
  for(let lo=-124;lo<=-122.2;lo+=.5){const x=prj([47,lo])[0];o+=el('line',{x1:x,x2:x,y1:30,y2:400,stroke:'#3a3835','stroke-dasharray':'1 5'})}
  o+=el('text',{x:44,y:420,style:'fill:#9a968d;font-size:11px'},'← Oceano Pacifico');
  o+=el('path',{d:'M560 70 l8 -22 l8 22 l-8 -6 z',fill:'#e9e6df'})+el('text',{x:568,y:86,'text-anchor':'middle',style:'fill:#e9e6df;font-size:11px'},'N');
  const pk=340/111;o+=el('line',{x1:440,y1:410,x2:440+50*pk,y2:410,stroke:'#e9e6df','stroke-width':3})+el('text',{x:440+25*pk,y:428,'text-anchor':'middle',style:'fill:#e9e6df;font-size:11px'},'50 km');
  const A=prj(CITY.Aberdeen),O=prj(CITY.Olympia),S=prj(CITY.Seattle);
  if(s5===1){o+=el('path',{d:'M'+A+' L'+O+' L'+S,fill:'none',stroke:'#b5381f','stroke-width':4,'stroke-linecap':'round',pathLength:1,class:'draw'});
   o+=el('text',{x:(A[0]+O[0])/2,y:(A[1]+O[1])/2+26,'text-anchor':'middle',style:'fill:#e9e6df;font-size:12px'},'~'+km(CITY.Aberdeen,CITY.Olympia)+' km');
   o+=el('text',{x:(O[0]+S[0])/2+16,y:(O[1]+S[1])/2+14,style:'fill:#e9e6df;font-size:12px'},'~'+km(CITY.Olympia,CITY.Seattle)+' km')}
  Object.entries(CITY).forEach(([n,c],i)=>{if(s5===0&&i>0)return;const [x,y]=prj(c),r=n==='Seattle';
   o+='<g class="pop" style="'+D(i,300)+'">'+el('circle',{cx:x,cy:y,r:9,fill:'#141414',stroke:'#b5381f','stroke-width':3})+'</g>'+el('text',{x:r?x-14:x+14,y:y-14,'text-anchor':r?'end':'start',style:'fill:#e9e6df;font-size:14px;font-weight:600'},n+(r?' · Sub Pop':''))});
  $('#cap5').textContent='Proiezione semplificata · distanze in linea d’aria calcolate dalle coordinate delle città.';
 }else if(s5===2){const n=Math.round(65000/606.17);fh('#h5','107 volte Bleach','Costo di registrazione, dollari dell’epoca',[['#b5381f','Bleach, 606,17 $'],['#e9e6df','Nevermind, 65.000 $']]);
  for(let i=0;i<n;i++){const x=40+(i%15)*35,y=40+Math.floor(i/15)*42;o+='<g class="pop" style="'+D(i,12)+'"'+TA(i?'Nevermind: '+(i+1)+' × 606 $':'Bleach: 606,17 $')+'>'+el('rect',{x,y,width:29,height:34,fill:i===0?'#b5381f':'#e9e6df',opacity:i===0?1:.88})+'</g>'}
  o+=el('path',{d:'M54 380 L54 92',stroke:'#b5381f','stroke-dasharray':'3 3'})+el('text',{x:40,y:400,style:'fill:#e9e6df;font-size:13px'},'↑ Bleach (1989): un solo quadratino. Nevermind (1991): '+n+'.');
  $('#cap5').textContent='Fonti: Wikipedia, Bleach e Nevermind.';
 }else{fh('#h5','Dal n. 144 al n. 1','Nevermind nella Billboard 200, scala logaritmica',[['#b5381f','percorso (settimane intermedie non mostrate)','d']]);
  const Y=p=>50+Math.log10(p)/Math.log10(200)*330;
  [1,5,10,50,100,200].forEach(p=>o+=el('line',{x1:70,x2:570,y1:Y(p),y2:Y(p),stroke:'#3a3835','stroke-dasharray':'2 4'})+el('text',{x:62,y:Y(p)+4,'text-anchor':'end',style:'fill:#9a968d;font-size:11px'},'n. '+p));
  o+=el('path',{d:'M150 '+Y(144)+' C 300 '+Y(144)+' 330 '+Y(1)+' 470 '+Y(1),fill:'none',stroke:'#b5381f','stroke-width':4,'stroke-dasharray':'8 7',class:'fade'});
  o+='<g class="pop"'+TA('Ottobre 1991: Nevermind entra al n. 144')+'>'+el('circle',{cx:150,cy:Y(144),r:9,fill:'#141414',stroke:'#e9e6df','stroke-width':3})+'</g>'+el('text',{x:130,y:Y(144)-20,style:'fill:#e9e6df;font-size:12px'},'1991 · debutto al n. 144');
  o+='<g class="pop" style="'+D(12,80)+'"'+TA('11 gennaio 1992: n. 1, al posto di Dangerous')+'>'+el('circle',{cx:470,cy:Y(1),r:13,fill:'#b5381f'})+'</g>'+el('text',{x:470,y:Y(1)-22,'text-anchor':'middle',style:'fill:#e9e6df;font-size:13px;font-weight:600'},'11 gennaio 1992 · n. 1')+el('text',{x:470,y:Y(1)+32,'text-anchor':'middle',style:'fill:#9a968d;font-size:12px'},'al posto di Dangerous');
  $('#cap5').textContent='Fonte: Wikipedia, Nevermind.';
 }
 sv.innerHTML=o}

/* ===== 06 PEARL JAM ===== */
const PJA=[['Ten',1991,2,13,'13× Platino'],['Vs.',1993,1,7,'7× Platino'],['Vitalogy',1994,1,5,'5× Platino'],['No Code',1996,1,1,'Platino'],['Yield',1998,2,1,'Platino'],['Binaural',2000,2,.5,'Oro'],['Riot Act',2002,5,.5,'Oro']];
let k6=0;
function f6(){const X=i=>130+i*112;let o='';
 if(k6===0){fh('#h6','Sempre tra i primi cinque','Pearl Jam, miglior piazzamento nella Billboard 200 per album',[['#5b6b3a','album'],['#b5381f','Vs., record di vendite nei primi 5 giorni']]);
  const Y=p=>40+(p-1)*58;
  [1,2,3,4,5].forEach(p=>o+=tick(80,Y(p),880,Y(p))+el('text',{x:70,y:Y(p)+4,'text-anchor':'end',style:'font-size:12px;fill:#5d5a54'},'n. '+p));
  o+=el('text',{x:16,y:20,style:'font-size:11px;fill:#5d5a54'},'posizione ↑');
  PJA.forEach((a,i)=>{const c=i===1?'#b5381f':'#5b6b3a';o+='<g data-i="'+i+'"'+TA(a[0]+' ('+a[1]+'): n. '+a[2]+' · '+a[4])+' style="cursor:pointer">'+el('line',{x1:X(i),y1:300,x2:X(i),y2:Y(a[2]),stroke:c,'stroke-width':4,class:'grow',style:D(i,80)})+'<g class="pop" style="'+D(i+3,80)+'">'+el('circle',{cx:X(i),cy:Y(a[2]),r:17,fill:c})+el('text',{x:X(i),y:Y(a[2])+5,'text-anchor':'middle',style:'fill:#fffdf8;font-size:13px;font-weight:600'},a[2])+'</g></g>'+
   el('text',{x:X(i),y:322,'text-anchor':'middle',style:'font-size:13.5px;font-weight:600'},a[0])+el('text',{x:X(i),y:339,'text-anchor':'middle',style:'font-size:11px;fill:#5d5a54'},a[1])+el('text',{x:X(i),y:354,'text-anchor':'middle',style:'font-size:11px;fill:#5d5a54'},a[4])})}
 else{fh('#h6','Ten e Vs. valgono quasi tre quarti del totale','Pearl Jam, certificazioni RIAA per album (1 disco = 1 platino, mezzo = oro)',[['#5b6b3a','platino'],['#a3ad86','oro']]);
  const H=v=>v*19;
  PJA.forEach((a,i)=>{const n=Math.ceil(a[3]);o+='<g data-i="'+i+'"'+TA(a[0]+': '+a[4])+' style="cursor:pointer">';
   for(let d=0;d<n;d++){const half=a[3]-d<1;o+='<g class="pop" style="'+D(d+i,40)+'">'+el('ellipse',{cx:X(i),cy:300-d*19,rx:42,ry:8,fill:half?'#a3ad86':'#5b6b3a',stroke:'#141414','stroke-width':1})+'</g>'}
   o+='</g>'+el('text',{x:X(i),y:290-H(n)-8,'text-anchor':'middle',style:'font-size:13px;font-weight:600'},a[4])+el('text',{x:X(i),y:330,'text-anchor':'middle',style:'font-size:13.5px;font-weight:600'},a[0])+el('text',{x:X(i),y:346,'text-anchor':'middle',style:'font-size:11px;fill:#5d5a54'},a[1])})}
 $('#f6').innerHTML=o}
chips($('#c6'),['posizione in classifica','dischi di platino'],i=>{k6=i;f6()});
$('#f6').onclick=e=>{const g=e.target.closest('[data-i]');if(!g){$('#k6').classList.remove('on');return}const a=PJA[+g.dataset.i];card('#k6',a[0],a[1]+' · Pearl Jam','Miglior piazzamento nella Billboard 200: n. '+a[2]+'. Certificazione RIAA: '+a[4]+'.'+(a[0]==='Vs.'?' Circa 950.000 copie nei primi cinque giorni, record dell’epoca.':''))};
onView('#f6',f6);
fh('#h6b','Cinque batteristi, uno da quasi trent’anni','Pearl Jam, chi suona la batteria e quando, dal 1990 a oggi');
const DR=[['Dave Krusen',1990,1991.4],['Matt Chamberlain',1991.4,1991.6],['Dave Abbruzzese',1991.6,1994.5],['Jack Irons',1994.5,1998.2],['Matt Cameron',1998.2,2026.9]];
function f6b(){const X=y=>180+(y-1990)*19.4;let o='';
 for(let y=1990;y<=2025;y+=5)o+=tick(X(y),4,X(y),116)+el('text',{x:X(y),y:134,'text-anchor':'middle',style:'fill:#5d5a54;font-size:12px'},y);
 DR.forEach(([n,a,b],i)=>{const c=i===4?'#5b6b3a':'#141414',y=8+i*22;
  o+='<g'+TA(n+' · '+Math.floor(a)+'–'+(i===4?'oggi':Math.floor(b)))+'>'+el('rect',{x:0,y:y-3,width:900,height:22,fill:'transparent'})+el('text',{x:166,y:y+12,'text-anchor':'end',style:'font-size:12.5px;font-weight:600'},n)+
   el('rect',{x:X(a),y,width:Math.max(X(b)-X(a),5),height:16,fill:c,class:'growx',style:D(i,160)})+(i===4?el('text',{x:X(b)-8,y:y+12,'text-anchor':'end',style:'font-size:11px;fill:#fffdf8'},'dal 1998'):'')+'</g>'});
 $('#f6b').innerHTML=o}
onView('#f6b',f6b);

/* ===== 07/08 BOLLE ===== */
const AL=[
 ['NV','Bleach',1989.45,89,1,'Platino'],['NV','Nevermind',1991.73,1,13,'13× Platino'],['NV','In Utero',1993.72,1,6,'6× Platino'],['NV','MTV Unplugged in New York',1994.83,1,8,'8× Platino'],
 ['PJ','Ten',1991.65,2,13,'13× Platino'],['PJ','Vs.',1993.78,1,7,'7× Platino'],['PJ','Vitalogy',1994.89,1,5,'5× Platino'],['PJ','No Code',1996.65,1,1,'Platino'],['PJ','Yield',1998.09,2,1,'Platino'],['PJ','Binaural',2000.37,2,.5,'Oro'],['PJ','Riot Act',2002.87,5,.5,'Oro'],
 ['SG','Ultramega OK',1988.83,null,0,'nessuna'],['SG','Louder Than Love',1989.68,108,0,'nessuna'],['SG','Badmotorfinger',1991.77,39,2,'2× Platino'],['SG','Superunknown',1994.18,1,6,'6× Platino'],['SG','Down on the Upside',1996.39,2,1,'Platino'],
 ['AIC','Facelift',1990.66,42,3,'3× Platino (la fonte riporta anche 2×)'],['AIC','Dirt',1992.74,6,5,'5× Platino'],['AIC','Jar of Flies (EP)',1994.07,1,4,'4× Platino · primo EP al n. 1'],['AIC','Alice in Chains',1995.83,1,2,'2× Platino']];
const BN={NV:['Nirvana','#b5381f'],PJ:['Pearl Jam','#5b6b3a'],SG:['Soundgarden','#2c4a8c'],AIC:['Alice in Chains','#e3d14a']};
const BK=Object.keys(BN);
function bub(id,cardId,ctrl,def,hid,title){const box=$(ctrl);
 fh(hid,title,'Ogni cerchio è un disco: anno di uscita, miglior piazzamento nella Billboard 200, area proporzionale ai dischi di platino');
 const draw=()=>{const show=[...box.children].filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>BK[+b.dataset.i]);
  const X=y=>100+(y-1988)*50,Y=p=>p==null?405:58+Math.log10(p)/Math.log10(200)*318,R=v=>5+Math.sqrt(v)*6.6;let o='';
  [[1,'n. 1'],[5,'n. 5'],[10,'n. 10'],[50,'n. 50'],[100,'n. 100']].forEach(([p,t])=>o+=tick(80,Y(p),880,Y(p))+el('text',{x:72,y:Y(p)+4,'text-anchor':'end',style:'font-size:12px;opacity:.7'},t));
  o+=el('text',{x:72,y:409,'text-anchor':'end',style:'font-size:12px;opacity:.7'},'fuori');
  for(let y=1988;y<=2003;y++)o+=tick(X(y),420,X(y),426)+(y%2===0?el('text',{x:X(y),y:444,'text-anchor':'middle',style:'font-size:12px;opacity:.7'},y):'');
  const pts=AL.map((a,i)=>({a,i,x:X(a[2]),y:Y(a[3]),y0:Y(a[3]),r:R(a[4])})).filter(p=>show.includes(p.a[0])).sort((p,q)=>q.r-p.r);
  const placed=[];pts.forEach(p=>{let k=0,dy=0;const hit=()=>placed.some(q=>Math.hypot(q.x-p.x,q.y-(p.y0+dy))<q.r+p.r+2);
   while(hit()&&k<40){k++;dy=(k%2?1:-1)*Math.ceil(k/2)*4}p.y=Math.max(20,p.y0+dy);placed.push(p)});
  placed.slice().reverse().forEach((p,j)=>{const a=p.a;if(Math.abs(p.y-p.y0)>2)o+=el('line',{x1:p.x,y1:p.y0,x2:p.x,y2:p.y,stroke:'currentColor','stroke-opacity':.35});});
  placed.forEach((p,j)=>{const a=p.a;o+='<g class="pop" style="'+D(j,40)+'"><circle cx="'+p.x+'" cy="'+p.y+'" r="'+p.r+'" fill="'+(a[4]?BN[a[0]][1]:'none')+'" fill-opacity=".82" stroke="currentColor" stroke-width="1.4" data-i="'+p.i+'"'+TA(a[1]+' · '+BN[a[0]][0]+' · '+Math.floor(a[2])+' · '+(a[3]?'n. '+a[3]:'fuori classifica')+' · '+a[5])+' style="cursor:pointer"/></g>'});
  const boxes=[];const ov=(r,q)=>Math.max(0,Math.min(r[2],q[2])-Math.max(r[0],q[0]))*Math.max(0,Math.min(r[3],q[3])-Math.max(r[1],q[1]));
  const cov=(r,c)=>{const nx=Math.max(r[0],Math.min(c.x,r[2])),ny=Math.max(r[1],Math.min(c.y,r[3]));const d=c.r+2-Math.hypot(nx-c.x,ny-c.y);return d>0?d*d*4:0};
  placed.filter(p=>p.a[4]>=6||p.a[1].startsWith('Jar')).sort((p,q)=>q.r-p.r).forEach(p=>{const t=p.a[1],w=t.length*7.3+4,h=14;
   const C=[['start',p.x+p.r+5,p.y+4],['end',p.x-p.r-5,p.y+4],['middle',p.x,p.y-p.r-6],['middle',p.x,p.y+p.r+15],['start',p.x+p.r*.7+3,p.y-p.r*.7-3],['end',p.x-p.r*.7-3,p.y-p.r*.7-3],['start',p.x+p.r*.7+3,p.y+p.r*.7+12]];
   let best=null,bs=1e9;C.forEach(([an,x,y],k)=>{const x0=an==='start'?x:an==='end'?x-w:x-w/2,r=[x0,y-11,x0+w,y-11+h];
    let sc=k*0.5;if(r[0]<80||r[2]>895||r[1]<2)sc+=1e5;placed.forEach(c=>{if(c!==p)sc+=cov(r,c)});boxes.forEach(q=>sc+=ov(r,q)*10);
    if(sc<bs){bs=sc;best=[an,x,y,r]}});
   boxes.push(best[3]);o+=el('text',{x:best[1],y:best[2],'text-anchor':best[0],style:'font-size:12px;font-weight:600;paint-order:stroke;stroke:var(--lab);stroke-width:4px;pointer-events:none'},esc(t))});
  const lx=760,ly=300;o+=el('text',{x:lx,y:ly-58,style:'font-size:11px;opacity:.7'},'dischi di platino');
  [[1,'1'],[5,'5'],[13,'13']].forEach(([v,t],k)=>{const r=R(v),cx=lx+20+k*44;o+=el('circle',{cx,cy:ly-r+18,r,fill:'none',stroke:'currentColor','stroke-opacity':.6})+el('text',{x:cx,y:ly+34,'text-anchor':'middle',style:'font-size:11px;opacity:.7'},t)});
  $(id).innerHTML=o};
 chips(box,BK.map(k=>BN[k][0]),draw,true,BK.map(k=>BN[k][1]));
 setChips(box,i=>def.includes(BK[i]));
 $(id).onclick=e=>{const i=e.target.dataset.i;if(i===undefined){$(cardId).classList.remove('on');return}
  const a=AL[i];card(cardId,a[1],BN[a[0]][0]+' · '+Math.floor(a[2]),'Miglior piazzamento nella Billboard 200: '+(a[3]?'n. '+a[3]:'fuori classifica')+'. Certificazione RIAA: '+a[5]+'.')};
 onView(id,draw)}
bub('#f7','#k7','#c7',['SG','NV','PJ'],'#h7','Superunknown raggiunge Nevermind e Ten in cima');
bub('#f8','#k8','#c8',['SG','AIC'],'#h8','Jar of Flies: un EP al numero 1');

/* ===== 09 SCENA (scrolly) ===== */
const PL=[['Central Saloon',47.6005,-122.3343,'Pioneer Square · dal 1892','Ci suonano Nirvana e Soundgarden; il primo concerto dei Nirvana a Seattle porta la band a Sub Pop.'],
 ['Moore Theatre',47.6119,-122.3411,'1932 2nd Ave · dal 1907','Fopp dei Soundgarden (1988), Live Facelift degli Alice in Chains (1990), il video di Even Flow dei Pearl Jam (1992), Live at the Moore dei Mad Season (1995).'],
 ['Crocodile Cafe',47.6135,-122.3456,'Belltown · dal 30 aprile 1991','Mudhoney, Nirvana, Pearl Jam, Alice in Chains, Soundgarden e Mad Season sul suo palco.'],
 ['Reciprocal Recording',47.6600,-122.3650,'Ballard · 1986–1991 (posizione indicativa)','Lo studio di Jack Endino e Chris Hanzsek: demo di Soundgarden e Nirvana, e Bleach.']];
const RM=[['gen',18.7,147],['feb',15.9,96],['mar',17.1,106],['apr',15,81],['mag',11.3,48],['giu',9.2,37],['lug',4.7,15],['ago',4.9,25],['set',8.3,41],['ott',14.3,99],['nov',18.4,160],['dic',18.4,145]];
let s9=0;
function f9(){let o='';const sv=$('#f9');
 if(s9<4){fh('#h9','I luoghi della scena','Centro di Seattle e Ballard, mappa schematica',[['#b5381f','luogo del passo corrente'],['#e9e6df','luoghi già visti']]);
  const X=lo=>40+(lo+122.378)*10000,Y=la=>30+(47.668-la)*5600;
  o+=el('path',{d:'M0 440 L0 230 L'+X(-122.364)+' '+Y(47.624)+' L'+X(-122.352)+' '+Y(47.614)+' L'+X(-122.342)+' '+Y(47.605)+' L'+X(-122.337)+' '+Y(47.596)+' L'+X(-122.337)+' 440 Z',fill:'url(#ht3)',opacity:.3});
  for(let i=0;i<12;i++)o+=el('line',{x1:40+i*48,x2:40+i*48,y1:20,y2:420,stroke:'#2e2c29'});
  for(let i=0;i<9;i++)o+=el('line',{x1:20,x2:590,y1:30+i*48,y2:30+i*48,stroke:'#2e2c29'});
  o+=el('text',{x:24,y:415,style:'fill:#9a968d;font-size:11px'},'Elliott Bay (schematica)')+el('path',{d:'M560 60 l8 -22 l8 22 l-8 -6 z',fill:'#e9e6df'})+el('text',{x:568,y:76,'text-anchor':'middle',style:'fill:#e9e6df;font-size:11px'},'N');
  const LB=[[-16,5,'end'],[18,18,'start'],[-18,-10,'end'],[18,5,'start']];
  PL.forEach((p,i)=>{if(i>s9)return;const x=X(p[2]),y=Y(p[1]),cur=i===s9,[dx,dy,an]=LB[i];
   o+='<g data-i="'+i+'"'+TA(p[0]+' · '+p[3])+' style="cursor:pointer">'+(cur?el('circle',{cx:x,cy:y,r:22,fill:'none',stroke:'#b5381f','stroke-opacity':.5,class:'pulse'}):'')+'<g class="pop">'+el('circle',{cx:x,cy:y,r:cur?12:8,fill:cur?'#b5381f':'#e9e6df',stroke:'#141414','stroke-width':2})+'</g>'+
    el('text',{x:x+dx,y:y+dy,'text-anchor':an,style:'fill:#e9e6df;font-size:13px;font-weight:'+(cur?600:400)},p[0])+'</g>'});
  $('#cap9').textContent='Reciprocal in posizione indicativa · fonti: pagine Wikipedia dei locali.';
 }else{fh('#h9','Piove 156 giorni l’anno','Seattle-Tacoma, giorni con pioggia misurabile per mese (media 1991–2020)',[['#b5381f','più di 15 giorni'],['#e9e6df','15 o meno']]);
  const H=v=>v/20*300,B=380;
  [5,10,15,20].forEach(v=>o+=el('line',{x1:40,x2:590,y1:B-H(v),y2:B-H(v),stroke:'#3a3835','stroke-dasharray':'2 4'})+el('text',{x:34,y:B-H(v)+4,'text-anchor':'end',style:'fill:#9a968d;font-size:11px'},v));
  RM.forEach((m,i)=>{const x=46+i*45,h=H(m[1]);o+='<g data-i="'+i+'"'+TA(m[0]+': '+String(m[1]).replace('.',',')+' giorni, '+m[2]+' mm')+' style="cursor:pointer">'+el('rect',{x,y:B-h,width:33,height:h,fill:m[1]>15?'#b5381f':'#e9e6df',opacity:.92,class:'grow',style:D(i,50)})+'</g>';
   o+=el('text',{x:x+16.5,y:B-h-7,'text-anchor':'middle',style:'fill:#e9e6df;font-size:11px'},String(m[1]).replace('.',','))+el('text',{x:x+16.5,y:B+20,'text-anchor':'middle',style:'fill:#9a968d;font-size:12px'},m[0])});
  o+=el('line',{x1:40,x2:590,y1:B,y2:B,stroke:'#9a968d'});
  $('#cap9').textContent='Giorni con almeno 0,25 mm di pioggia · fonte: Wikipedia, Climate of Seattle (normali NOAA).';
 }
 sv.innerHTML=o}
$('#f9').onclick=e=>{const g=e.target.closest('[data-i]');if(!g){$('#k9').classList.remove('on');return}const i=+g.dataset.i;
 if(s9<4){const p=PL[i];card('#k9',p[0],p[3],p[4])}else{const m=RM[i];card('#k9','Pioggia a '+m[0],'Seattle-Tacoma, 1991–2020',String(m[1]).replace('.',',')+' giorni di pioggia in media, per circa '+m[2]+' mm.')}};

/* ===== 10 PERDITE (scrolly) ===== */
const HER={1994:89,1995:131,1996:135,1997:111,1998:143,1999:117,2000:101,2001:61,2014:156,2015:132,2017:151,2020:166};
const CAUSE={od:['overdose','#b5381f'],su:['suicidio','#141414'],nd:['causa non resa pubblica','#8a867c']};
const DEATHS=[
 ['Andrew Wood','Mother Love Bone',1990.21,'19 marzo 1990, Seattle','od','Overdose di eroina; morto dopo giorni in coma all’Harborview Medical Center. Aveva 24 anni.',1],
 ['Kurt Cobain','Nirvana',1994.26,'5 aprile 1994, Seattle (data stimata dal medico legale)','su','Suicidio.',1],
 ['John Baker Saunders','Mad Season',1999.04,'15 gennaio 1999, Seattle','od','Overdose di eroina dopo una ricaduta.',1],
 ['Layne Staley','Alice in Chains, Mad Season',2002.26,'5 aprile 2002, Seattle','od','Overdose di eroina e cocaina, classificata come accidentale. Fu trovato due settimane dopo.',2],
 ['Mike Starr','Alice in Chains',2011.18,'8 marzo 2011, Salt Lake City','od','Overdose sospetta, secondo i resoconti da farmaci da prescrizione; nessuna causa ufficiale pubblicata.',2],
 ['Chris Cornell','Soundgarden, Temple of the Dog',2017.38,'18 maggio 2017, Detroit','su','Suicidio, secondo il medico legale della contea di Wayne.',3],
 ['Mark Lanegan','Mad Season (1997–1999)',2022.14,'22 febbraio 2022, Killarney (Irlanda)','nd','Causa non resa pubblica.',3]];
let s10=0,cf='all';
const HY=Object.keys(HER).map(Number);
const lerp=y=>{if(y<HY[0])return null;if(y>=HY[HY.length-1])return HER[HY[HY.length-1]];
 const k=Math.floor(y);let a=HY.filter(v=>v<=k).pop(),b=HY.find(v=>v>k);if(HER[k]!=null&&HER[k+1]!=null)b=k+1;return HER[a]+(HER[b]-HER[a])*((y-a)/(b-a))};
fh('#h10','Sette morti, una contea in crisi','Decessi legati all’eroina nella contea di King e morti dei musicisti dell’albero',[['#141414','decessi l’anno'],['#9a968d','anni senza dati','d'],['#b5381f','overdose','x'],['#141414','suicidio','x'],['#8a867c','causa non pubblica','x']]);
function f10(){const X=y=>50+(y-1989)*15.6,BY=372,Y=n=>BY-n/180*250;let o='';
 o+=el('line',{x1:40,y1:BY,x2:590,y2:BY,stroke:'#141414'});
 [50,100,150].forEach(n=>o+=el('line',{x1:40,x2:590,y1:Y(n),y2:Y(n),stroke:'#cfc9bd','stroke-dasharray':'2 4'})+el('text',{x:34,y:Y(n)+4,'text-anchor':'end',style:'fill:#5d5a54;font-size:11px'},n));
 for(let y=1990;y<=2022;y++)o+=el('line',{x1:X(y),y1:BY,x2:X(y),y2:BY+(y%10?3:7),stroke:'#141414'});
 [1990,2000,2010,2020].forEach(y=>o+=el('text',{x:X(y),y:BY+22,'text-anchor':'middle',style:'fill:#5d5a54;font-size:12px'},y));
 o+=el('rect',{x:40,y:BY-262,width:X(1994)-40,height:262,fill:'url(#ht1)',opacity:.18})+el('text',{x:(40+X(1994))/2+4,y:BY-150,'text-anchor':'middle',style:'fill:#5d5a54;font-size:10.5px'},'serie dal 1994');
 let solid='';
 for(let i=1;i<HY.length;i++){const a=HY[i-1],b=HY[i],gap=b-a>1;
  if(gap){o+=el('line',{x1:X(a+.5),y1:Y(HER[a]),x2:X(b+.5),y2:Y(HER[b]),stroke:'#9a968d','stroke-width':1.5,'stroke-dasharray':'3 5'});if(b-a>5)o+=el('text',{x:X((a+b)/2+.5),y:Y((HER[a]+HER[b])/2)+20,'text-anchor':'middle',style:'fill:#5d5a54;font-size:10px'},'anni senza dati')}
  else solid+=(solid?' ':'')+'M'+X(a+.5)+' '+Y(HER[a])+' L'+X(b+.5)+' '+Y(HER[b])}
 o+=el('path',{d:solid,fill:'none',stroke:'#141414','stroke-width':3,'stroke-linejoin':'round'});
 HY.forEach(y=>o+='<g'+TA(y+': '+HER[y]+' decessi legati all’eroina')+'>'+el('circle',{cx:X(y+.5),cy:Y(HER[y]),r:6,fill:'transparent'})+el('circle',{cx:X(y+.5),cy:Y(HER[y]),r:3,fill:'#141414'})+'</g>');
 o+=el('text',{x:X(1998.5),y:Y(143)-10,'text-anchor':'middle',style:'font-size:11px;font-weight:600'},'143')+el('text',{x:X(2020.5),y:Y(166)+20,'text-anchor':'middle',style:'font-size:11px;font-weight:600'},'166');
 DEATHS.forEach((d,i)=>{if(d[6]>s10)return;const dim=cf!=='all'&&d[4]!==cf,x=X(d[2]),v=lerp(d[2]),y=v==null?BY-6:Y(v),c=CAUSE[d[4]][1];
  const ly=[34,58,82][i%3],anc=i===0?'start':i===6?'end':'middle';
  o+='<g opacity="'+(dim?.15:1)+'" data-d="'+i+'"'+TA(d[0]+' · '+d[3]+' · '+CAUSE[d[4]][0])+' style="cursor:pointer">'+el('line',{x1:x,y1:ly+5,x2:x,y2:y-9,stroke:c,'stroke-dasharray':'2 3'})+el('rect',{x:x-12,y:y-12,width:24,height:24,fill:'transparent'})+
   '<g class="pop" style="'+D(i,120)+'">'+el('path',{d:'M'+(x-7)+' '+(y-7)+'l14 14m0 -14l-14 14',stroke:c,'stroke-width':3.5})+'</g>'+
   el('text',{x:x+(anc==='start'?-6:anc==='end'?6:0),y:ly,'text-anchor':anc,style:'font-size:12px;font-weight:600;fill:'+c+';paint-order:stroke;stroke:#fffdf8;stroke-width:4px'},d[0])+'</g>'});
 $('#f10').innerHTML=o}
$('#f10').onclick=e=>{const g=e.target.closest('[data-d]');if(!g){$('#k10').classList.remove('on');return}const d=DEATHS[+g.dataset.d];card('#k10',d[0],d[1]+' · '+d[3],d[5])};
chips($('#c10'),['tutte','overdose','suicidio','non dichiarata'],i=>{cf=['all','od','su','nd'][i];f10()});

/* ===== 11 CONFRONTO ===== */
const MET=[['Dischi nel sito','album, EP e live'],['Numeri 1','nella Billboard 200'],['Milioni certificati','unità RIAA, circa']];
const V11=[[4,3,28],[7,3,28],[5,1,9],[4,2,14]];
fh('#h11','Quattro band, tre misure','Confronto sui dischi presenti in questo sito');
function f11(){const on=[...$('#c11').children].map(b=>b.getAttribute('aria-pressed')==='true');let o='';
 MET.forEach(([m,sub],j)=>{const x0=20+j*300,W=230,mx=Math.max(...V11.map(v=>v[j]));
  o+=el('text',{x:x0,y:34,style:'font:400 26px Bebas Neue,sans-serif;letter-spacing:.03em'},m)+el('text',{x:x0,y:54,style:'font-size:11px;opacity:.65'},sub);
  o+=el('line',{x1:x0,x2:x0,y1:70,y2:350,stroke:'currentColor','stroke-opacity':.5});
  let r=0;BK.forEach((k,i)=>{if(!on[i])return;const y=78+r*68,w=V11[i][j]/mx*W;r++;
   o+='<g'+TA(BN[k][0]+' · '+m+': '+V11[i][j])+'>'+el('rect',{x:x0,y,width:w,height:30,fill:BN[k][1],class:'growx',style:D(i+j*2,70)})+'</g>'+
    el('text',{x:x0+w+8,y:y+22,style:'font:400 26px Archivo Black,sans-serif'},V11[i][j])+el('text',{x:x0,y:y+48,style:'font-size:12px;opacity:.75'},BN[k][0])})});
 $('#f11').innerHTML=o}
chips($('#c11'),BK.map(k=>BN[k][0]),()=>f11(),true,BK.map(k=>BN[k][1]));
onView('#f11',f11);


/* ===== 09b IL 1991 ===== */
const BC={TD:['Temple of the Dog','#c08a2b'],MH:['Mudhoney','#8e5aa0'],PJ:['Pearl Jam','#7d8f52'],NV:['Nirvana','#b5381f'],SG:['Soundgarden','#4a6fb8'],AIC:['Alice in Chains','#e3d14a'],MLB:['Mother Love Bone','#a09a8e'],EV:['La scena','#e9e6df']};
const E12=[['1991-04-16','TD','Temple of the Dog','album','Esce per A&M. Prodotto da Rick Parashar con la band, registrato ai London Bridge di Seattle. Arriva al n. 5 della Billboard 200 solo nel 1992, quando il mondo scopre i Pearl Jam.'],
 ['1991-04-30','EV','Apre il Crocodile Cafe','locale','Al 2200 di 2nd Avenue, a Belltown. Diventa uno dei palchi di casa della scena.'],
 ['1991-07-26','MH','Every Good Boy|Deserves Fudge','album','Esce per Sub Pop. Prodotto da Conrad Uno, registrato agli Egg Studios.'],
 ['1991-08-27','PJ','Ten','album','Esce per Epic. Prodotto da Rick Parashar con la band, ai London Bridge. Arriva al n. 2 della Billboard 200: 13 volte platino.'],
 ['1991-09-24','NV','Nevermind','album','Esce per DGC. Prodotto da Butch Vig, registrato ai Sound City di Van Nuys. Entra in classifica al n. 144.'],
 ['1991-10-08','SG','Badmotorfinger','album','Esce per A&M. Prodotto da Terry Date con la band. Arriva al n. 39 il 29 febbraio 1992.'],
 ['1992-01-11','NV','Nevermind è n. 1','classifica','Nevermind scalza Dangerous di Michael Jackson dal primo posto della Billboard 200.']];
fh('#h12','Dieci mesi, cinque dischi','Uscite delle band di Seattle da aprile 1991 a gennaio 1992 · ogni quadrato è un giorno',[['#c08a2b','Temple of the Dog'],['#8e5aa0','Mudhoney'],['#7d8f52','Pearl Jam'],['#b5381f','Nirvana'],['#4a6fb8','Soundgarden'],['#e9e6df','la scena']]);
function f12(){const t0=Date.UTC(1991,2,31),N=Math.round((Date.UTC(1992,0,31)-t0)/864e5)+1,S=17,L=46,T=78;let o='';
 const MESI=['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];const ev={};E12.forEach((e,i)=>ev[e[0]]=i);
 ['lun','','mer','','ven','','dom'].forEach((d,i)=>d&&(o+=el('text',{x:L-8,y:T+i*S+12,'text-anchor':'end',style:'font-size:10px;opacity:.55'},d)));
 const pos=[];
 for(let k=0;k<N;k++){const d=new Date(t0+k*864e5),wd=(d.getUTCDay()+6)%7,w=Math.floor((k+0)/7),x=L+w*S,y=T+wd*S,iso=d.toISOString().slice(0,10),i=ev[iso];
  if(d.getUTCDate()===1){o+=el('text',{x:x+2,y:T-10,style:'font-size:11px;opacity:.75;font-weight:600'},MESI[d.getUTCMonth()]+(d.getUTCMonth()===0?' 1992':d.getUTCMonth()===3?' 1991':''));o+=el('line',{x1:x-1.5,y1:T-22,x2:x-1.5,y2:T+7*S,stroke:'currentColor','stroke-opacity':.3})}
  const lab=d.getUTCDate()+' '+MESI[d.getUTCMonth()]+' '+d.getUTCFullYear();
  if(i==null)o+=el('rect',{x,y,width:S-3,height:S-3,fill:'currentColor','fill-opacity':.09,class:'fade',style:D(w,12)+';'},'')
  else{const e=E12[i],c=BC[e[1]][1];pos.push([x+(S-3)/2,y,i]);
   o+='<g data-i="'+i+'"'+TA(lab+' · '+e[2].replace('|',' '))+' style="cursor:pointer">'+el('rect',{x:x-3,y:y-3,width:S+3,height:S+3,fill:'none',stroke:c,'stroke-width':1.5,class:'pulse'})+el('rect',{x,y,width:S-3,height:S-3,fill:c,class:'pop',style:D(i,70)})+'</g>'}}
 pos.forEach(([x,y,i],j)=>{const e=E12[i],c=BC[e[1]][1],up=j%2===0,ly=up?24:T+7*S+38+(j===6?0:0),an=x>760?'end':'start',tx=an==='end'?x+6:x-6;
  o+=el('line',{x1:x,y1:up?T-26:T+7*S,x2:x,y2:up?T-30-(0):ly-26,stroke:c,'stroke-width':1.3});
  if(up)o+=el('line',{x1:x,y1:y,x2:x,y2:T-26,stroke:c,'stroke-width':1.3,'stroke-dasharray':'2 2'});else o+=el('line',{x1:x,y1:y+S-3,x2:x,y2:T+7*S,stroke:c,'stroke-width':1.3,'stroke-dasharray':'2 2'});
  const dd=e[0].split('-');o+='<g data-i="'+i+'" style="cursor:pointer">'+el('text',{x:tx,y:up?ly-10:ly-8,'text-anchor':an,style:'font-size:10.5px;opacity:.7'},(+dd[2])+'/'+(+dd[1])+'/'+dd[0])+e[2].split('|').map((t,q)=>el('text',{x:tx,y:(up?ly+5:ly+7)+q*15,'text-anchor':an,style:'font-size:12.5px;font-weight:600;fill:'+(e[1]==='EV'?'currentColor':c)},esc(t))).join('')+'</g>'});
 $('#f12').innerHTML=o}
$('#f12').onclick=e=>{const g=e.target.closest('[data-i]');if(!g){$('#k12').classList.remove('on');return}const v=E12[+g.dataset.i],d=v[0].split('-');card('#k12',v[2].replace('|',' '),BC[v[1]][0]+' · '+(+d[2])+'/'+(+d[1])+'/'+d[0]+' · '+v[3],v[4])};
onView('#f12',f12);

/* ===== 09c PRODUTTORI E STUDI ===== */
const SEA=['London Bridge','Reciprocal','Bad Animals','Studio Litho','Egg','Studio X','Potatohead','The Ranch','Jupiter','Gravelvoice','Private Radio','Space'];
const PS=[['MH','Superfuzz Bigmuff',1988,['Jack Endino'],['Reciprocal']],['SG','Ultramega OK',1988,['Drew Canulette'],['Dogfish Mobile']],['MLB','Shine (EP)',1989,['Mark Dearnley'],['London Bridge']],['NV','Bleach',1989,['Jack Endino'],['Reciprocal']],['SG','Louder Than Love',1989,['Terry Date'],['London Bridge']],['MH','Mudhoney',1989,['Jack Endino'],['Reciprocal']],
 ['MLB','Apple',1990,['Terry Date','Mark Dearnley','Bruce Calder'],['The Plant','London Bridge']],['AIC','Facelift',1990,['Dave Jerden'],['London Bridge','Capitol']],['TD','Temple of the Dog',1991,['Rick Parashar'],['London Bridge']],['MH','Every Good Boy Deserves Fudge',1991,['Conrad Uno'],['Egg']],['PJ','Ten',1991,['Rick Parashar'],['London Bridge']],['NV','Nevermind',1991,['Butch Vig'],['Sound City','Smart']],['SG','Badmotorfinger',1991,['Terry Date'],['Studio D','Bear Creek','A&M Studios']],
 ['AIC','Dirt',1992,['Dave Jerden'],['Eldorado','London Bridge','One on One']],['MH','Piece of Cake',1992,['Conrad Uno'],['Egg']],['NV','In Utero',1993,['Steve Albini'],['Pachyderm','Bad Animals']],['PJ','Vs.',1993,["Brendan O'Brien"],['The Site','Potatohead']],['AIC','Jar of Flies (EP)',1994,[],['London Bridge']],['SG','Superunknown',1994,['Michael Beinhorn'],['Bad Animals']],['NV','MTV Unplugged in New York',1994,['Scott Litt','Alex Coletti'],['Sony Music Studios']],['PJ','Vitalogy',1994,["Brendan O'Brien"],['Bad Animals','Southern Tracks','Doppler','Kingsway']],
 ['MH','My Brother the Cow',1995,['Jack Endino'],['The Ranch']],['AIC','Alice in Chains',1995,['Toby Wright'],['Bad Animals']],['SG','Down on the Upside',1996,['Adam Kasper'],['Studio Litho','Bad Animals']],['PJ','No Code',1996,["Brendan O'Brien"],['CRC','Kingsway','Studio Litho']],['PJ','Yield',1998,["Brendan O'Brien"],['Studio Litho','Studio X','Doppler','Southern Tracks','casa di Jack Irons']],['MH','Tomorrow Hit Today',1998,['Jim Dickinson'],['Studio Litho','Ardent']],['PJ','Binaural',2000,['Tchad Blake'],['Studio Litho']],
 ['MH','Since We’ve Become Translucent',2002,['Johnny Sangster','Martin Feveyear','Scott Colburn','Jack Endino'],['Jupiter','Egg','Gravelvoice','Private Radio']],['PJ','Riot Act',2002,['Adam Kasper'],['Studio X','Space']]];
let k13=0,sel13=null;
function f13(){const key=k13?4:3,cnt={};PS.forEach(a=>a[key].forEach(n=>cnt[n]=(cnt[n]||0)+1));
 const rows=Object.keys(cnt).filter(n=>cnt[n]>1).sort((a,b)=>cnt[b]-cnt[a]||a.localeCompare(b));rows.push(k13?'altri studi (un disco)':'altri produttori (un disco)');if(!k13)rows.push('solo la band');
 const RI=n=>{const i=rows.indexOf(n);return i<0?rows.length-(k13?1:2):i};
 const L=190,CW=23.5,T=120,RH=k13?26:30,X=j=>L+j*CW+CW/2,Y=r=>T+r*RH;let o='';
 const sea=PS.filter(a=>a[4].some(s=>SEA.includes(s))).length;
 if(k13)fh('#h13','Otto dischi ai London Bridge','In quali studi sono stati registrati i dischi del sito · '+sea+' su '+PS.length+' almeno in parte a Seattle (SEA)');
 else fh('#h13','Jack Endino, cinque volte','Chi ha prodotto i dischi del sito, oltre alle band · tocca una riga o un disco');
 rows.forEach((n,r)=>{const on=sel13===n,y=Y(r),loc=k13&&SEA.includes(n);
  o+=el('rect',{x:0,y:y-RH/2,width:900,height:RH,fill:'currentColor','fill-opacity':r%2?0:.04});
  o+='<g data-r="'+esc(n)+'" style="cursor:pointer">'+el('rect',{x:0,y:y-RH/2,width:L-6,height:RH,fill:'transparent'})+el('text',{x:L-10,y:y+4,'text-anchor':'end',style:'font-size:12px;font-weight:'+(on?700:500)+';'+(on?'text-decoration:underline':'')},esc(n)+(cnt[n]?'  '+cnt[n]:''))+(loc?el('text',{x:8,y:y+4,style:'font-size:9.5px;opacity:.6;letter-spacing:.06em'},'SEA'):'')+'</g>'});
 let yr=0;PS.forEach((a,j)=>{const x=X(j);if(a[2]!==yr){yr=a[2];o+=el('line',{x1:x-CW/2,y1:T-RH/2,x2:x-CW/2,y2:Y(rows.length-1)+RH/2,stroke:'currentColor','stroke-opacity':.18});o+=el('text',{x:x-CW/2+2,y:Y(rows.length-1)+RH/2+16,style:'font-size:10.5px;opacity:.6'},"'"+String(yr).slice(2))}
  o+='<g data-j="'+j+'" style="cursor:pointer">'+el('text',{x:x+3,y:T-RH/2-6,transform:'rotate(-55 '+(x+3)+' '+(T-RH/2-6)+')',style:'font-size:10.5px;opacity:.8'},esc(a[1].length>20?a[1].slice(0,19)+'…':a[1]))+'</g>';
  const list=a[key].length?a[key]:['solo la band'],c=BC[a[0]][1];const rs=[...new Set(list.map(RI))];
  if(rs.length>1)o+=el('line',{x1:x,y1:Y(Math.min(...rs)),x2:x,y2:Y(Math.max(...rs)),stroke:c,'stroke-width':2,'stroke-opacity':.45});
  rs.forEach(r=>{const hit=!sel13||rows[r]===sel13,names=list.filter(n=>RI(n)===r);
   o+='<g data-j="'+j+'"'+TA(a[1]+' ('+a[2]+') · '+names.join(', '))+' style="cursor:pointer"><g class="pop" style="'+D(j,25)+'">'+el('circle',{cx:x,cy:Y(r),r:names.length>1?8.5:7,fill:c,'fill-opacity':hit?1:.15,stroke:hit?'currentColor':'none','stroke-width':1})+(names.length>1?el('text',{x:x,y:Y(r)+3.5,'text-anchor':'middle',style:'font-size:9px;font-weight:700;fill:#141414'},names.length):'')+'</g></g>'})});
 const sv=$('#f13');sv.setAttribute('viewBox','0 0 900 '+(Y(rows.length-1)+RH/2+28));sv.innerHTML=o}
chips($('#c13'),['produttori','studi di registrazione'],i=>{k13=i;sel13=null;$('#k13').classList.remove('on');f13()});
$('#f13').onclick=e=>{const r=e.target.closest('[data-r]'),g=e.target.closest('[data-j]');
 if(r){sel13=sel13===r.dataset.r?null:r.dataset.r;f13();return}
 if(!g){$('#k13').classList.remove('on');if(sel13){sel13=null;f13()}return}
 const a=PS[+g.dataset.j];card('#k13',a[1],BC[a[0]][0]+' · '+a[2],'Produzione: '+(a[3].length?a[3].join(', ')+(a[0]==='AIC'&&a[1]==='Jar of Flies (EP)'?'':' con la band'):'la band stessa')+'. Studi: '+a[4].join(', ')+'.')};
onView('#f13',f13);

/* ===== 11b LOLLAPALOOZA ===== */
const LOL={1991:['Jane’s Addiction','Siouxsie and the Banshees','Living Colour','Nine Inch Nails','Ice-T & Body Count','Butthole Surfers','Rollins Band','Violent Femmes','Fishbone'],
 1992:['Red Hot Chili Peppers','Ministry','Ice Cube','Soundgarden','The Jesus and Mary Chain','Pearl Jam','Lush'],
 1993:['Alice in Chains','Primus','Dinosaur Jr.','Fishbone','Arrested Development','Front 242','Babes in Toyland','Tool','Rage Against the Machine'],
 1994:['Smashing Pumpkins','Beastie Boys','George Clinton & the P-Funk All Stars','The Breeders','A Tribe Called Quest','Nick Cave and the Bad Seeds','L7','Boredoms','Green Day'],
 1995:['Sonic Youth','Hole','Cypress Hill','Pavement','Sinéad O’Connor','Elastica','Superchunk','Moby','Beck','The Jesus Lizard','The Mighty Mighty Bosstones'],
 1996:['Metallica','Soundgarden','Ramones','Rancid','Shaolin monks','Screaming Trees','Psychotica'],
 1997:['Orbital','Devo','The Prodigy','The Orb','Tool','Snoop Dogg','Tricky','Korn','James','Julian e Damian Marley','Failure']};
const WA={'Soundgarden':'#4a6fb8','Pearl Jam':'#7d8f52','Alice in Chains':'#e3d14a','Screaming Trees':'#c08a2b'};
fh('#h14','Il palco principale di Lollapalooza','Gruppi del main stage, 1991–1997 · a colori le band dello stato di Washington',[['#4a6fb8','Soundgarden'],['#7d8f52','Pearl Jam'],['#e3d14a','Alice in Chains'],['#c08a2b','Screaming Trees'],['#b5381f','Nirvana, ritirati','d']]);
function f14(){const Ys=Object.keys(LOL),CW=124,X=i=>14+i*CW,T=58,RH=27;let o='';
 Ys.forEach((y,i)=>{const L=[...LOL[y]];if(y==='1994')L.unshift('Nirvana');const n=L.filter(b=>WA[b]).length;
  o+=el('text',{x:X(i)+4,y:24,style:'font-family:Bebas Neue,sans-serif;font-size:24px;letter-spacing:.04em'},y)+el('text',{x:X(i)+60,y:24,style:'font-size:11px;opacity:.7'},n?'★ '+n:'—');
  L.forEach((b,k)=>{const y0=T+k*RH,c=WA[b],nv=b==='Nirvana'&&y==='1994',t=b.length>17?b.slice(0,16)+'…':b;
   o+='<g'+TA(nv?'Nirvana · annunciati come headliner, si ritirano il 4 aprile 1994':b+' · Lollapalooza '+y)+'><g class="pop" style="'+D(i*3+k,30)+'">'+el('rect',{x:X(i),y:y0,width:CW-10,height:RH-5,fill:c||(nv?'none':'currentColor'),'fill-opacity':c?1:nv?0:.08,stroke:nv?'#b5381f':'none','stroke-dasharray':nv?'4 3':'','stroke-width':1.5})+
    el('text',{x:X(i)+6,y:y0+15,style:'font-size:11px;'+(c?'font-weight:700;fill:#141414':nv?'fill:#b5381f;font-weight:700':'opacity:.75')},esc(t))+'</g></g>'})});
 $('#f14').innerHTML=o}
onView('#f14',f14);

/* passi: Nirvana, la scena, le perdite */
passi($('#p5'),TP['da-aberdeen-al-numero-1']||[],i=>{if(s5!==i){s5=i;f5()}});
passi($('#p9'),TP['una-citta-sotto-la-pioggia']||[],i=>{if(s9!==i){s9=i;f9();}});
passi($('#p10'),TP['le-perdite']||[],i=>{if(s10!==i){s10=i;f10()}});
f5();f9();f10();
return {musicisti:new Set(BD.flatMap(b=>b[6].map(n=>n.replace('*','')))).size,numeriUno:AL.filter(a=>a[3]===1).length,volte:Math.round(65000/606.17)};
};


/* atmosfera della fanzine: titoli a ritagli, fogli strappati col nastro, pioggia che cambia per capitolo */
R.atmosfera=()=>{seed=11;
 const fonts=["'Archivo Black',sans-serif","'DM Serif Display',serif","'Bebas Neue',sans-serif"];
 $$('.storia .intro h1, .storia .ch .chh>h2').forEach(h=>{if(h.querySelector('.w'))return;const dark=!!h.closest('.scuro,.intro'),real=h.textContent.trim();if(!real)return;
  h.classList.add('ritagli');h.innerHTML='<span class="vh">'+esc(real)+'</span>'+real.toUpperCase().split(/\s+/).map(w=>'<span class="w" aria-hidden="true">'+[...w].map(ch=>{
   const f=fonts[Math.floor(rnd()*3)],r=(rnd()*8-4).toFixed(1),k=rnd();
   const bg=k<.22?'#b5381f':k<.5?(dark?'#e9e6df':'#141414'):(dark?'#2a2826':'#fffdf8');
   const fg=k<.22?'#fffdf8':k<.5?(dark?'#141414':'#e9e6df'):(dark?'#e9e6df':'#141414');
   return '<span style="font-family:'+f+';transform:rotate('+r+'deg);background:'+bg+';color:'+fg+'">'+esc(ch)+'</span>'}).join('')+'</span>').join('')});
 $$('.storia .ch:not(.scuro)').forEach((s,j)=>{const n=26;let top=[],bot=[];
  for(let i=0;i<=n;i++){const x=(i/n*100).toFixed(2);top.push(x+'% '+(rnd()*9).toFixed(1)+'px');bot.unshift(x+'% calc(100% - '+(rnd()*9).toFixed(1)+'px)')}
  s.style.clipPath='polygon('+top.concat(bot).join(',')+')';
  if(!s.querySelector(':scope>.nastro'))[[8+rnd()*30,-4+rnd()*3],[60+rnd()*28,2+rnd()*4]].slice(0,j%2?1:2).forEach(([l,r])=>{const t=document.createElement('span');t.className='nastro';t.setAttribute('aria-hidden','true');t.style.left=l.toFixed(0)+'%';t.style.rotate=r.toFixed(1)+'deg';s.prepend(t)})});
 if(ridotto()||$('#pioggia'))return;
 const cv=document.createElement('canvas');cv.id='pioggia';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);const cx=cv.getContext('2d');let drops=[],k=1,dove=null;
 const K={'rumore-di-fondo':1,'la-radice-comune':.35,'da-aberdeen-al-numero-1':1,'la-prima-settimana':.4,'la-salita':.8,'il-lato-piu-scuro':.4,'una-citta-sotto-la-pioggia':1.2,'i-dischi':.4,'dieci-mesi':.8,'dal-garage-al-festival':.4,'le-perdite':.15,'quello-che-resta':.6,fonti:.3};
 const rs=()=>{cv.width=innerWidth;cv.height=innerHeight;drops=Array.from({length:Math.round(cv.width/5)},()=>({x:rnd()*cv.width,y:rnd()*cv.height,v:7+rnd()*9,l:9+rnd()*18}))};
 rs();addEventListener('resize',rs);
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){dove=e.target.id;k=K[dove]??.5}}),{rootMargin:'-45% 0px -45% 0px'});$$('.storia main>section').forEach(s=>io.observe(s));
 /* 30 fotogrammi al secondo, ferma quando la scheda non è visibile */
 let t0=0;const giro=t=>{requestAnimationFrame(giro);if(document.hidden||t-t0<30)return;const dt=Math.min(3,(t-t0)/16.7)||2;t0=t;
  cx.clearRect(0,0,cv.width,cv.height);cx.strokeStyle='rgba(200,198,190,.5)';cx.lineWidth=1;cx.beginPath();
  const n=Math.round(drops.length*Math.min(k,1));
  for(let i=0;i<n;i++){const d=drops[i];cx.moveTo(d.x,d.y);cx.lineTo(d.x-1.6,d.y+d.l);d.y+=d.v*(.7+k*.3)*dt;d.x-=.45*dt;if(d.y>cv.height){d.y=-d.l;d.x=rnd()*cv.width}}
  cx.stroke()};requestAnimationFrame(giro)};
})();
