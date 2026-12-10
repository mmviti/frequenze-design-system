/* Frequenze · animazioni delle storie con GSAP e ScrollTrigger (aggiunte in v1, facoltative).
   Nessuna storia online le carica: una storia le accende chiamando FQ.animazioni() alla fine del suo script,
   dopo aver disegnato i grafici. Si carica dopo frequenze.js (e storia.js, se c'è):
     <script src="https://design.frequenze.net/base/v1/animazioni.js" defer></script>
     …
     FQ.animazioni({battito: 180});

   Con prefers-reduced-motion: reduce non scarica nemmeno GSAP e la pagina resta com'è, tutta visibile.
   GSAP (vendor/gsap/, licenza in vendor/gsap/LICENZA.md) si scarica solo qui, dalla stessa cartella del file.
   Niente pin e niente scrub: ogni animazione parte una volta sola quando l'elemento entra in vista, e lo scroll
   resta del browser (anche sul telefono).

   FQ.animazioni({capitoli, grafici, numeri, apertura, battito, margine}) → Promise<boolean>
     capitoli  true   la testata di ogni capitolo (.chh): la traccia scorre, il titolo si srotola come nastro, il testo sale
     grafici   true   ogni svg in .cf: assi e griglia compaiono, i segni (g.hit) entrano da sinistra a destra,
                      linee e fili (path con tratto) si disegnano, le barre (rect larghe) crescono da sinistra, poi le etichette
     numeri    true   i numeri grandi (.kpi b) contano da zero
     apertura  true   marchio, titolo e illustrazione dell'apertura (.intro) entrano in sequenza
     battito   0      bpm: se > 0 il bordo che apre ogni capitolo (--storia-filo) batte quattro colpi a tempo quando entra
     margine   '85%'  dove deve arrivare l'elemento nella finestra perché parta (start di ScrollTrigger: "top 85%")
   FQ.anima.viewBox(svg, [x,y,w,h])  sposta lo zoom di un svg in modo morbido (lo usa S.mappa della matrice, se c'è) */
(()=>{const FQ=window.FQ=window.FQ||{};
 const qui=document.currentScript&&document.currentScript.src,base=qui?qui.replace(/[^/]*$/,''):'https://design.frequenze.net/base/v1/';
 const ferma=matchMedia('(prefers-reduced-motion: reduce)');
 const carica=src=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=ko;document.head.appendChild(s)});
 const ord=(ns,svg)=>ns.map(n=>{let b;try{b=n.getBBox()}catch(e){b={x:0}}return [b.x,n]}).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
 FQ.animazioni=async(o={})=>{
  if(ferma.matches)return false;
  try{if(!window.gsap)await carica(base+'vendor/gsap/gsap.min.js');if(!window.ScrollTrigger)await carica(base+'vendor/gsap/ScrollTrigger.min.js')}catch(e){return false}
  const {gsap,ScrollTrigger}=window;gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
  document.documentElement.classList.add('fq-anima');
  const start='top '+(o.margine||'85%'),una=(trigger,tl)=>ScrollTrigger.create({trigger,start,once:true,onEnter:()=>tl.play()});
  const $$=(s,r=document)=>[...r.querySelectorAll(s)];
  FQ.anima={viewBox:(svg,v)=>gsap.to(svg,{attr:{viewBox:v.join(' ')},duration:.8,ease:'power2.inOut',overwrite:true})};

  /* apertura */
  const intro=document.querySelector('.intro');
  if(intro&&o.apertura!==false){const tl=gsap.timeline({defaults:{ease:'power3.out'}});
   const m=intro.querySelector('.marchio'),h=intro.querySelector('h1 span, h1'),il=intro.querySelector('.illustrazione');
   if(m)tl.from(m,{scale:1.25,rotate:-6,opacity:0,duration:.45,ease:'back.out(2.2)'});
   if(h)tl.from(h,{clipPath:'inset(0 100% 0 0)',duration:.55},'-=.1');
   tl.from($$('.tk, .sub, .lede, .kpis, .hint',intro).filter(n=>!n.closest('.illustrazione')),{y:14,opacity:0,duration:.4,stagger:.07},'-=.25');
   if(il)tl.from(il,{y:40,rotate:6,opacity:0,duration:.6,ease:'back.out(1.6)'},.15)}

  /* numeri grandi */
  if(o.numeri!==false)$$('.kpi b').forEach(b=>{const v=parseFloat(b.textContent.replace(/\./g,'').replace(',','.'));if(!isFinite(v)||v<=0)return;
   const k={n:0},tl=gsap.timeline({paused:true}).to(k,{n:v,duration:1,ease:'power2.out',onUpdate:()=>{b.textContent=Math.round(k.n).toLocaleString('it-IT')}});una(b,tl)});

  /* testate dei capitoli */
  if(o.capitoli!==false)$$('.ch .chh').forEach(c=>{const tl=gsap.timeline({paused:true,defaults:{ease:'power3.out'}}),tk=c.querySelector('.tk'),h=c.querySelector('h2');
   if(tk)tl.from(tk,{x:-24,opacity:0,duration:.35});if(h)tl.from(h,{clipPath:'inset(0 100% 0 0)',duration:.5},'-=.15');
   tl.from($$('.kick, .lede, .tono',c),{y:16,opacity:0,duration:.4,stagger:.08},'-=.2');una(c,tl)});

  /* il bordo del capitolo batte a tempo (variabile --fq-battito, letta da storia.css solo con .fq-anima) */
  if(o.battito>0)$$('.storia .ch').forEach(s=>{const tl=gsap.timeline({paused:true}).fromTo(s,{'--fq-battito':1},{'--fq-battito':0,duration:60/o.battito,ease:'power2.out',repeat:3});una(s,tl)});

  /* grafici */
  if(o.grafici!==false)$$('.cf svg').forEach(svg=>{if(svg.closest('.scrolly')||svg.id==='scMap')return;
   const tl=gsap.timeline({paused:true});
   const sfondo=$$(':scope>.grid, :scope>.ax',svg),segni=ord($$('g.hit',svg).filter(g=>!g.closest('g.hit g.hit')));
   const tratti=$$('path',svg).filter(p=>!p.closest('g.hit')&&!p.closest('defs')&&getComputedStyle(p).stroke!=='none'&&getComputedStyle(p).fill==='none');
   const barre=$$('rect',svg).filter(r=>!r.closest('g.hit')&&!r.closest('defs')&&+r.getAttribute('width')>3*(+r.getAttribute('height')||1));
   const testi=$$(':scope>text.halo',svg);
   if(sfondo.length)tl.from(sfondo,{opacity:0,duration:.3});
   if(barre.length)tl.from(barre,{scaleX:0,transformOrigin:'0% 50%',duration:.6,ease:'power2.out',stagger:.03},'<');
   tratti.forEach(p=>{let L=0;try{L=p.getTotalLength()}catch(e){}if(L>0)tl.fromTo(p,{strokeDasharray:L,strokeDashoffset:L},{strokeDashoffset:0,duration:.9,ease:'power1.inOut',clearProps:'strokeDasharray,strokeDashoffset'},'<.02')});
   if(segni.length)tl.from(segni,{scale:0,opacity:0,transformOrigin:'50% 50%',duration:.35,ease:'back.out(2)',stagger:Math.min(.04,1/segni.length)},sfondo.length?.15:0);
   if(testi.length)tl.from(testi,{opacity:0,duration:.3,stagger:.02},'-=.2');
   if(tl.duration())una(svg,tl)});
  ScrollTrigger.refresh();return true};
})();
