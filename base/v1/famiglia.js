/* Frequenze · Albero genealogico delle band (FQ.famiglia), aggiunto in v1.
   Il modello è l'albero di «Rumore di fondo» (grunge, capitolo «La radice comune»):
   una scheda per band, in colonne; un filo collega le band per cui è passato lo stesso musicista.
   Controlli compresi: anni (fa sbiadire le band non ancora nate), menu di tutti i musicisti,
   chip di chi è passato da una band all'altra, scheda del musicista.
   Uso:
     FQ.famiglia(contenitore, {band:[{id,nome,anni,inizio,serie,colonna,y,membri:[{nome,ospite}]}], schede:{nome:[righe]}})
     FQ.famiglia(contenitore, FQ.famiglia.daTabelle(tabelle, {colonne:3}))   // dallo schema comune di frequenze-dati
   colonna e y sono facoltativi: senza, le band si dispongono da sole per anno di nascita.
   Colori: --ink, --paper, --surface, --spot, --series-N della pelle; titoli in --fq-famiglia-titolo. */
(()=>{const FQ=window.FQ=window.FQ||{};
 const BW=240,RH=17,HD=40,CX=310,GAP=20;
 const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
 const el=(t,a,txt)=>'<'+t+' '+Object.entries(a).map(([k,v])=>k+'="'+esc(v)+'"').join(' ')+'>'+(txt==null?'':esc(txt))+'</'+t+'>';
 const alto=b=>HD+b.membri.length*RH+6;
 const cognome=n=>n.split(' ').pop();

 FQ.famiglia=(box,d,o={})=>{
  if(typeof box==='string')box=document.querySelector(box);
  const T=Object.assign({anni:'Anno',tutte:'tutte',musicisti:'TUTTI I MUSICISTI',scegli:'scegli un musicista',passati:'CHI È PASSATO DA UNA BAND ALL’ALTRA',nessuno:'nessuno',
   invito:'Tocca un nome nell’albero, o sceglilo dal menu, per vedere la sua scheda.',piu:n=>'ha suonato in '+n+' band di questo albero',una:'ha suonato in una sola band di questo albero',
   aria:'Albero genealogico delle band con tutte le formazioni'},o.testi||{});
  const B=d.band.map(b=>Object.assign({},b,{membri:b.membri.map(m=>typeof m==='string'?{nome:m.replace('*',''),ospite:m.includes('*')}:m)}));
  const ord=[...B].sort((a,b)=>a.inizio-b.inizio);
  /* disposizione: colonne date o calcolate (blocchi consecutivi per anno, altezze bilanciate) */
  if(B.some(b=>b.colonna==null)){const nc=o.colonne||3,tot=ord.reduce((s,b)=>s+alto(b)+GAP,0);let acc=0;
   ord.forEach(b=>{const c=Math.min(nc-1,Math.floor((acc+(alto(b)+GAP)/2)/tot*nc));b.colonna=c;acc+=alto(b)+GAP})}
  const top={};ord.forEach(b=>{if(b.y==null){b.y=top[b.colonna]??20}top[b.colonna]=b.y+alto(b)+GAP});
  B.forEach(b=>{b.x=20+b.colonna*CX});
  const W=Math.max(...B.map(b=>b.x))+BW+70,H=Math.max(...B.map(b=>b.y+alto(b)))+20;
  const PATH={};ord.forEach(b=>b.membri.forEach(m=>{(PATH[m.nome]=PATH[m.nome]||[]).push(b)}));
  const MOV=Object.keys(PATH).filter(n=>PATH[n].length>1);
  const anni=o.anni||[...new Set(ord.map(b=>+b.inizio))];
  let anno=Infinity,sel=null;

  box.classList.add('fq-famiglia');
  box.innerHTML='<div class="ctrl fq-famiglia-anni" role="group" aria-label="'+esc(T.anni)+'"></div>'
   +'<div class="fq-famiglia-albero"><svg viewBox="0 0 '+W+' '+H+'" aria-label="'+esc(o.aria||T.aria)+'"></svg></div>'
   +'<div class="fq-famiglia-scheda" aria-live="polite"></div>'
   +'<div class="fq-famiglia-cols"><div><label class="fq-famiglia-lbl">'+esc(T.musicisti)+'<select class="fq-famiglia-sel"></select></label></div>'
   +'<div><span class="fq-famiglia-lbl">'+esc(T.passati)+'</span><div class="ctrl fq-famiglia-passati"></div></div></div>';
  const q=s=>box.querySelector(s),svg=q('svg'),cAnni=q('.fq-famiglia-anni'),cPass=q('.fq-famiglia-passati'),menu=q('select'),scheda=q('.fq-famiglia-scheda');
  const chips=(c,items,on,fn)=>{c.innerHTML=items.map((t,i)=>'<button type="button" class="chip" aria-pressed="'+(i===on)+'" data-i="'+i+'">'+esc(t)+'</button>').join('');
   c.onclick=e=>{const b=e.target.closest('button');if(b)fn(+b.dataset.i)}};
  const premi=(c,fn)=>[...c.children].forEach((b,i)=>b.setAttribute('aria-pressed',fn(i)));
  const rowY=(b,n)=>b.y+HD+b.membri.findIndex(m=>m.nome===n)*RH-5;

  function disegna(){const S=sel?new Set(PATH[sel]):null;let fili='',sch='';
   MOV.forEach(n=>{const p=PATH[n];for(let i=1;i<p.length;i++){const A=p[i-1],Z=p[i],ay=rowY(A,n),zy=rowY(Z,n);let dd;
    if(A.colonna===Z.colonna){const x=A.x+BW;dd='M'+x+' '+ay+' C'+(x+55)+' '+ay+' '+(x+55)+' '+zy+' '+x+' '+zy}
    else{const av=Z.colonna>A.colonna,ax=av?A.x+BW:A.x,zx=av?Z.x:Z.x+BW,mx=(ax+zx)/2;dd='M'+ax+' '+ay+' C'+mx+' '+ay+' '+mx+' '+zy+' '+zx+' '+zy}
    const hl=sel===n,vivo=Z.inizio<=anno;
    fili+=el('path',{d:dd,class:hl?'filo acceso':'filo',opacity:hl?1:sel?.1:vivo?.45:.07})}});
   B.forEach(b=>{const vivo=b.inizio<=anno,spento=S&&!S.has(b),h=alto(b),s=S&&S.has(b);
    sch+='<g opacity="'+(spento?.28:vivo?1:.22)+'">'+el('rect',{x:b.x+4,y:b.y+5,width:BW,height:h,class:'ombra',opacity:.85})+el('rect',{x:b.x,y:b.y,width:BW,height:h,class:s?'foglio scelto':'foglio'})
     +el('rect',{x:b.x,y:b.y,width:BW,height:26,class:'testa'})+(b.serie?el('rect',{x:b.x,y:b.y+26,width:BW,height:4,style:'fill:var(--series-'+b.serie+')'}):'')
     +el('text',{x:b.x+10,y:b.y+19,class:'tit'},b.nome)+el('text',{x:b.x+BW-10,y:b.y+18,'text-anchor':'end',class:'anni'},b.anni);
    b.membri.forEach((m,i)=>{const mv=MOV.includes(m.nome),hl=sel===m.nome;
     sch+=el('text',{x:b.x+12,y:b.y+HD+i*RH+2,class:'nm'+(hl?' acceso':'')+(mv?' piu':''),'data-m':m.nome},(mv?'● ':'')+m.nome+(m.ospite?'*':''))});
    sch+='</g>'});
   svg.innerHTML=sch+fili;adatta()}
  /* nomi lunghi o font larghi: il titolo della band si rimpicciolisce (fino a 12px, poi i puntini) per non finire sotto gli anni */
  function adatta(){svg.querySelectorAll('text.tit').forEach(t=>{const an=t.nextElementSibling,nome=t.dataset.n||(t.dataset.n=t.textContent);t.style.fontSize='';t.textContent=nome;let fs=parseFloat(getComputedStyle(t).fontSize)||20;
   const max=BW-20-(an&&an.textContent?an.getComputedTextLength()+10:0);if(max<=0||!t.getComputedTextLength)return;let w=t.getComputedTextLength();if(w<=max)return;
   fs=Math.max(12,fs*max/w);t.style.fontSize=fs+'px';w=t.getComputedTextLength();if(w<=max)return;
   let n=nome.length;while(n>3&&t.getComputedTextLength()>max){n--;t.textContent=nome.slice(0,n).trimEnd()+'…'}
   if(!t.querySelector('title')){const ti=document.createElementNS('http://www.w3.org/2000/svg','title');ti.textContent=nome;t.appendChild(ti)}})}
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>adatta());

  function scegli(n){sel=n||null;premi(cPass,i=>i===0?!sel:MOV[i-1]===sel);menu.value=sel||'';
   if(!sel)scheda.textContent=T.invito;
   else{const r=(d.schede&&d.schede[sel])||PATH[sel].map(b=>b.nome);scheda.innerHTML='<h4></h4><span class="kv"></span><ul></ul>';
    scheda.querySelector('h4').textContent=sel;scheda.querySelector('.kv').textContent=r.length>1?T.piu(r.length):T.una;
    scheda.querySelector('ul').innerHTML=r.map(()=>'<li></li>').join('');[...scheda.querySelectorAll('li')].forEach((li,i)=>li.textContent=r[i])}
   disegna()}

  svg.addEventListener('click',e=>{const n=e.target.dataset&&e.target.dataset.m;if(n)scegli(sel===n?null:n)});
  chips(cPass,[T.nessuno,...MOV],0,i=>scegli(i?MOV[i-1]:null));
  menu.innerHTML='<option value="">'+esc(T.scegli)+'</option>'+Object.keys(PATH).sort((x,y)=>cognome(x).localeCompare(cognome(y))).map(n=>'<option>'+esc(n)+'</option>').join('');
  menu.onchange=e=>scegli(e.target.value);
  chips(cAnni,[...anni.map(String),T.tutte],anni.length,i=>{anno=i<anni.length?anni[i]:Infinity;premi(cAnni,j=>j===i);disegna()});
  scegli(null);
  return {scegli,band:B,passati:MOV}};

 /* Dallo schema comune (tabelle gruppi, persone, membri) all'albero.
    Ospite (*) = ruolo con «sessione», «ospite» o «concerti». Scheda: «Band · ruolo, da–a». */
 FQ.famiglia.daTabelle=(T,o={})=>{const PN=Object.fromEntries(T.persone.map(p=>[p.id,p.nome])),schede={};
  const ospite=/sessione|ospite|concerti/i;
  const ini0=g=>parseInt(g.inizio)||9999;
  const band=[...T.gruppi].sort((a,b)=>ini0(a)-ini0(b)).filter(g=>T.membri.some(m=>m.gruppo===g.id)).map(g=>{const ms=[];
   T.membri.filter(m=>m.gruppo===g.id).forEach(m=>{const n=PN[m.persona]||m.persona;let x=ms.find(z=>z.nome===n);
    if(!x){x={nome:n,ospite:ospite.test(m.ruolo||'')};ms.push(x)}else if(!ospite.test(m.ruolo||''))x.ospite=false;
    (schede[n]=schede[n]||[]).push(g.nome+' · '+[m.ruolo,m.da?m.da+'–'+(m.a||''):''].filter(Boolean).join(', '))});
   const ini=parseInt(g.inizio)||Math.min(...T.membri.filter(m=>m.gruppo===g.id).map(m=>parseInt(m.da)||9999));
   return {id:g.id,nome:g.nome,inizio:ini,anni:ini+'–'+String(g.fine||'').slice(0,4),serie:g.serie||null,membri:ms}});
  return {band,schede}};
})();
