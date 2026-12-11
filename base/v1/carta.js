/* Frequenze · base comune v1 · card di genere: FQ.carta(genere, opzioni) → stringa html
   Ogni genere ha la sua card, come la busta di un disco: stessa struttura per tutti (riga mono con genere · città · anni,
   motivo disegnato al centro, titolo della storia nel carattere del genere, CTA «Leggi la storia»), ma colori, carattere
   del titolo e motivo vengono dalla pelle del genere. Stili in carta.css (selettori .fq-carta, pelli in [data-carta]).
   Tema: con html[data-fq-tema=caldo] la card ha i colori della pelle della storia; con il tema freddo (predefinito)
   la stessa card passa alla notte blu dell'atlante, con il colore freddo del genere (--fr) su motivo e CTA:
   carattere e motivo restano, cambiano solo i colori, senza ridisegnare nulla.
   Il motivo è un svg fermo, senza animazioni; il carattere del titolo si scarica solo quando la card arriva vicino allo
   schermo (FQ.carta.osserva) o quando si apre sopra la mappa.

   genere    schema dell'atlante {id, name, city, y:[da,a], title, url, txt, c} (anche {nome, citta, a, b, titolo} della home)
   opzioni   {formato:'normale'|'grande'|'compatta', occhiello:'Ultima storia', cta:'Leggi la storia', livello:'h3'}
             normale  griglia: motivo, titolo e CTA · grande: anche il testo · compatta: per la mappa, motivo basso e testo breve

   FQ.carta.osserva(el)                accende il carattere del titolo delle card dentro el quando si avvicinano allo schermo
   FQ.carta.sopra(host, {bersagli, genere(target)})
                                       la card come anteprima al passaggio su un elemento (le città della mappa):
                                       mouse e tastiera al passaggio/focus; al tocco il primo tocco apre la card, il secondo segue il link.
                                       host = contenitore posizionato; bersagli = selettore; genere(el) → genere o null.
                                       facoltativi: inclina(el) → {x,y} da -1 a 1 (posizione sul mappamondo): la card si inclina in 3D
                                       come la superficie del pianeta; chiusa() quando la card si chiude.
                                       ritorna {chiudi(), aperta()}
   FQ.carta.pelle(id)                  id della pelle della card per un id dei dati (es. 'rnr' → 'rock-and-roll') */
(function(){
const FQ=window.FQ=window.FQ||{};
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
/* id dei dati dell'atlante → pelle della card (stessi nomi di pelli/) */
const PELLE={grunge:'grunge',merseybeat:'merseybeat',numetal:'nu-metal',rnr:'rock-and-roll',bossa:'bossa-nova',psych:'psichedelia-sf',
 ska:'ska-reggae',punk:'punk',punkny:'punk',punkuk:'punk',thrash:'thrash',blackmetal:'black-metal',nyhc:'nyhc',goteborg:'goteborg'};
const pelle=id=>PELLE[id]||(Object.values(PELLE).includes(id)?id:'');
/* numeri pseudocasuali ripetibili: lo stesso motivo a ogni caricamento */
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const f=n=>+n.toFixed(1);

/* Motivi: viewBox 300×180, colori con le classi .ma (spot), .mb (inchiostro), .mc (secondo colore), .md (fondo scuro) */
const M={
 /* Memphis, Sun Records: il sole che sorge a raggi, sopra il disco */
 'rock-and-roll'(){let s='';for(let i=0;i<18;i++){const a0=Math.PI+i*Math.PI/18,a1=a0+Math.PI/36;s+=`<path class="${i%2?'mc':'ma'}" d="M150 190L${f(150+400*Math.cos(a0))} ${f(190+400*Math.sin(a0))}L${f(150+400*Math.cos(a1))} ${f(190+400*Math.sin(a1))}Z"/>`}
  return s+`<circle class="mb" cx="150" cy="190" r="66"/><circle class="ma" cx="150" cy="190" r="22"/><circle class="mb" cx="150" cy="190" r="4"/>`},
 /* Rio: le onde bianche e nere del calçadão di Copacabana */
 'bossa-nova'(){let s='';for(let i=-1;i<9;i++){const y=i*24;s+=`<path class="mb" d="M-10 ${y} C 40 ${y-22}, 60 ${y+22}, 110 ${y} S 160 ${y-22}, 210 ${y} S 260 ${y+22}, 310 ${y} V ${y+11} C 260 ${y+33}, 240 ${y-11}, 210 ${y+11} S 160 ${y+33}, 110 ${y+11} S 60 ${y-11}, -10 ${y+11}Z"/>`}
  return s+`<circle class="ma" cx="236" cy="54" r="26"/>`},
 /* Kingston, two tone: la scacchiera dello ska tra due filetti */
 'ska-reggae'(){let s='';for(let r=0;r<3;r++)for(let c=0;c<16;c++)if((r+c)%2)s+=`<rect class="mb" x="${c*20-10}" y="${60+r*20}" width="20" height="20"/>`;
  return s+`<rect class="ma" x="0" y="44" width="300" height="8"/><rect class="mc" x="0" y="128" width="300" height="8"/>`},
 /* Liverpool, «Quattro giri»: quattro cerchi, uno per Beatle */
 merseybeat(){const c=['ma','mc','me','mb'];return c.map((k,i)=>`<circle class="${k}" cx="${48+i*68}" cy="90" r="30"/><circle class="mf" cx="${48+i*68}" cy="90" r="9"/>`).join('')},
 /* San Francisco: anelli liquidi che ondeggiano come il light show */
 'psichedelia-sf'(){let s='';const k=['ma','mc','me','mf','ma','mc','me'];for(let i=7;i>0;i--){const R=i*24;let d='';for(let t=0;t<=72;t++){const a=t/72*Math.PI*2,r=R+5*Math.sin(a*6+i);d+=(t?'L':'M')+f(150+r*Math.cos(a))+' '+f(96+r*.78*Math.sin(a))}s+=`<path class="${k[i-1]}" d="${d}Z"/>`}return s},
 /* New York e Londra: volantino, retino a punti e una striscia di nastro */
 punk(){let s='';for(let y=6;y<180;y+=12)for(let x=6;x<300;x+=12){const r=Math.max(0,(x/300)*5.2-(y/180)*1.2);if(r>.4)s+=`<circle class="ma" cx="${x}" cy="${y}" r="${f(r)}"/>`}
  return s+`<rect class="mb" x="-20" y="72" width="220" height="30" transform="rotate(-8 90 87)"/><rect class="mf" x="10" y="82" width="120" height="8" transform="rotate(-8 90 87)"/>`},
 /* Bay Area: riff stoppati, denti di sega */
 thrash(){let s='';[['ma',60,26],['mb',104,18],['ma',140,12]].forEach(([k,y,h])=>{let d=`M-10 ${y}`;for(let x=-10;x<310;x+=20)d+=`L${x+10} ${y-h}L${x+20} ${y}`;s+=`<path class="${k} st" d="${d}"/>`});return s},
 /* New York, NYHC: la X dello straight edge sul cemento */
 nyhc(){let s='';for(let x=0;x<300;x+=30)s+=`<path class="mc st sottile" d="M${x} 0V180"/>`;for(let y=0;y<180;y+=30)s+=`<path class="mc st sottile" d="M0 ${y}H300"/>`;
  return s+`<path class="ma st x" d="M100 40L200 140M200 40L100 140"/>`},
 /* Seattle: pioggia obliqua e una macchia di ruggine */
 grunge(){const r=rng(17);let s='<circle class="ma" cx="214" cy="70" r="40" opacity=".9"/>';for(let i=0;i<90;i++){const x=r()*330-15,y=r()*190-10,l=8+r()*18;s+=`<path class="mb st pioggia" d="M${f(x)} ${f(y)}l${f(-l*.35)} ${f(l)}" opacity="${f(.25+r()*.6)}"/>`}return s},
 /* Norvegia: montagne a punte e neve */
 'black-metal'(){const r=rng(5);let d='M0 180L0 120';for(let x=0;x<=300;x+=15)d+=`L${x} ${f(x%30?60+r()*50:110+r()*30)}`;let s=`<path class="mc" d="${d}L300 180Z"/>`;
  for(let i=0;i<70;i++)s+=`<circle class="mb" cx="${f(r()*300)}" cy="${f(r()*180)}" r="${f(.6+r()*1.6)}" opacity="${f(.4+r()*.6)}"/>`;return s+`<circle class="ma" cx="230" cy="40" r="14" opacity=".8"/>`},
 /* Göteborg: due chitarre gemelle, due linee armonizzate */
 goteborg(){let s='';[['ma',80],['mb',104]].forEach(([k,y0],j)=>{let d='';for(let x=0;x<=300;x+=6){const y=y0+18*Math.sin(x/28+j*.6)*Math.sin(x/90);d+=(x?'L':'M')+x+' '+f(y)}s+=`<path class="${k} st doppia" d="${d}"/>`});return s},
 /* Bakersfield: le sette corde, la settima più grossa e accesa */
 'nu-metal'(){let s='';for(let i=0;i<7;i++){const y=34+i*19;s+=`<path class="${i===6?'ma':'mb'} st" style="stroke-width:${f(1.2+i*.9)}" d="M0 ${y}H300"/>`}return s+`<rect class="ma" x="196" y="20" width="10" height="150"/>`}
};
M.generico=()=>`<circle class="ma" cx="150" cy="90" r="50"/>`;

FQ.carta=function(g,o={}){
 const p=pelle(g.id),nome=g.nome||g.name,citta=g.citta||g.city,a=g.a||(g.y&&g.y[0]),b=g.b||(g.y&&g.y[1]),titolo=g.titolo||g.title,url=g.url,fm=o.formato||'normale',H=o.livello||'h3';
 const mot=(M[p]||M.generico)();
 const testo=fm!=='normale'&&(g.txt)?`<p class="fq-carta-testo">${esc(g.txt)}</p>`:'';
 /* colore freddo del genere (tema freddo dell'atlante): campo freddo, altrimenti FQ.home.freddo[id] */
 const fr=g.freddo||(FQ.home&&FQ.home.freddo&&FQ.home.freddo[g.id])||'#7fdcff';
 const stile=` style="--fr:${esc(fr)}${p?'':';--cs:'+esc(g.c||'#ffb347')}"`;
 return `<article class="fq-carta ${fm}" data-carta="${p||'generica'}"${stile}>`+
  `<p class="fq-carta-meta">${o.occhiello?`<b>${esc(o.occhiello)}</b> · `:''}${esc(nome)} · ${esc(citta)} · ${a}–${b}</p>`+
  `<div class="fq-carta-motivo" aria-hidden="true"><svg viewBox="0 0 300 180" preserveAspectRatio="xMidYMid slice">${mot}</svg></div>`+
  `<${H} class="fq-carta-titolo">${esc(titolo)}</${H}>${testo}`+
  `<a class="fq-carta-cta" href="${esc(url)}"${o.tab===false?' tabindex="-1"':''}>${esc(o.cta||'Leggi la storia')}<span class="fq-sr"> «${esc(titolo)}»</span> <span aria-hidden="true">→</span></a></article>`};
FQ.carta.pelle=pelle;

FQ.carta.osserva=function(el){const cc=el.querySelectorAll('.fq-carta:not(.accesa)');
 if(!('IntersectionObserver' in window)){cc.forEach(c=>c.classList.add('accesa'));return}
 const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('accesa');io.unobserve(x.target)}}),{rootMargin:'400px 0px'});
 cc.forEach(c=>io.observe(c))};

FQ.carta.sopra=function(host,o){
 const tocco=matchMedia('(hover: none)'),pop=document.createElement('div');let cur=null,timer=0;
 pop.className='fq-carta-pop';pop.setAttribute('aria-hidden','true');host.appendChild(pop);
 const chiudi=()=>{clearTimeout(timer);const c=cur;cur=null;pop.classList.remove('aperta');if(c&&o.chiusa)o.chiusa()};
 function apri(t,dito){const g=o.genere(t);if(!g){chiudi();return}clearTimeout(timer);
  if(cur!==t){cur=t;pop.innerHTML=FQ.carta(g,{formato:'compatta',tab:false,livello:'p'})+(dito||tocco.matches?'<button type="button" class="fq-carta-chiudi" aria-label="Chiudi">×</button>':'');pop.firstChild.classList.add('accesa')}
  const h=host.getBoundingClientRect(),r=t.getBoundingClientRect(),w=pop.offsetWidth||300,ph=pop.offsetHeight||300,m=12;
  const k=o.inclina&&o.inclina(t);pop.classList.toggle('tre-d',!!k);
  if(h.width<560){pop.style.left=m+'px';pop.style.top='';pop.classList.add('basso')}
  else{pop.classList.remove('basso');let x=r.right-h.left+m,dx=1;if(x+w>h.width-m){x=r.left-h.left-w-m;dx=-1}
   let y=r.top-h.top+r.height/2-ph/2;y=Math.max(m,Math.min(h.height-ph-m,y));pop.style.left=Math.max(m,x)+'px';pop.style.top=y+'px';
   pop.style.transformOrigin=(dx>0?'0':'100%')+' '+(r.top-h.top+r.height/2-y)+'px'}
  /* 3D: la card si inclina come il piano tangente al pianeta nel punto della città (k = scostamento dal centro, -1..1) */
  if(k){pop.style.setProperty('--fq-ry',(k.x*16).toFixed(1)+'deg');pop.style.setProperty('--fq-rx',(-k.y*12).toFixed(1)+'deg');pop.style.setProperty('--fq-luce',(50-k.x*40).toFixed(0)+'%')}
  pop.classList.add('aperta')}
 const tra=e=>e.target.closest&&e.target.closest(o.bersagli);
 host.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;if(pop.contains(e.target)){clearTimeout(timer);return}const t=tra(e);if(t)apri(t)});
 host.addEventListener('pointerout',e=>{if(e.pointerType==='touch')return;const rt=e.relatedTarget;if(rt&&(pop.contains(rt)||(cur&&cur.contains(rt))))return;
  if(tra(e)||pop.contains(e.target)){clearTimeout(timer);timer=setTimeout(chiudi,180)}});
 let tocco0=0;host.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')tocco0=Date.now()},true);
 host.addEventListener('focusin',e=>{const t=tra(e);if(t&&Date.now()-tocco0>700)apri(t)});
 host.addEventListener('focusout',e=>{if(tra(e))chiudi()});
 /* al tocco: primo tocco apre la card, il secondo sulla stessa città segue il link (o si tocca la CTA) */
 host.addEventListener('click',e=>{if(pop.contains(e.target)){if(e.target.closest('.fq-carta-chiudi')){e.preventDefault();chiudi()}return}
  const dito=tocco.matches||Date.now()-tocco0<1000,t=tra(e);if(!t){if(dito)chiudi();return}if(dito&&cur!==t&&o.genere(t)){e.preventDefault();apri(t,1)}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')chiudi()});
 return {chiudi,aperta:()=>cur}};
})();
