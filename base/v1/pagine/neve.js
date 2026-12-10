/* Frequenze · neve (aggiunta in v1): neve che cade lenta sullo sfondo della pagina, su una tela fissa che non riceve clic.
   FQ.neve({densita, velocita, colore, deriva, z})
   densita: fiocchi ogni 10.000 px² dello schermo (predefinita 0.9). velocita: moltiplicatore della caduta (predefinita 1, già lenta).
   colore: colore dei fiocchi (predefinito il bianco ghiaccio della pelle «Black metal»). deriva: oscillazione laterale in px (predefinita 18).
   z: z-index della tela (predefinito 1: sopra i fondi dei capitoli, sotto scaletta, grafici e passi, che stanno più in alto).
   Tre piani di profondità: i fiocchi lontani sono piccoli e lenti, quelli vicini grandi, sfocati e rari.
   Si ferma quando la scheda è nascosta; con prefers-reduced-motion non parte. Restituisce {ferma()}. */
(function(){
 const FQ=window.FQ=window.FQ||{};
 FQ.neve=(o={})=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return {ferma(){}};
  const dens=o.densita??.9,vel=o.velocita??1,col=o.colore||'#e6eef5',der=o.deriva??18;
  const c=document.createElement('canvas');c.className='fq-neve';c.setAttribute('aria-hidden','true');
  c.style.cssText=`position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:${o.z??1}`;
  document.body.appendChild(c);const x=c.getContext('2d');let W=0,H=0,F=[],id=0,t0=0;
  const piani=[{r:[.6,1.3],v:[.12,.25],a:.35,p:.62},{r:[1.3,2.2],v:[.25,.45],a:.55,p:.3},{r:[2.6,4],v:[.45,.7],a:.4,p:.08,blur:2}];
  const nuovo=(y)=>{let u=Math.random(),k=0;while(k<2&&u>piani[k].p){u-=piani[k].p;k++}const p=piani[k],rnd=([a,b])=>a+Math.random()*(b-a);
   return {x:Math.random()*W,y:y??Math.random()*H,r:rnd(p.r),v:rnd(p.v)*vel,a:p.a*(.6+Math.random()*.4),f:Math.random()*6.28,w:.2+Math.random()*.5,b:p.blur||0}};
  const misura=()=>{const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
   const n=Math.round(W*H/10000*dens);while(F.length<n)F.push(nuovo());F.length=n};
  /* i fiocchi sfocati si disegnano da un'immagine preparata una volta sola: il filtro blur a ogni fiocco e a ogni fotogramma
     teneva il processore sempre occupato. Lo sprite è un fiocco di raggio 4 sfocato di 2 px, scalato sul raggio del fiocco. */
  const sp=document.createElement('canvas'),Q=4;sp.width=sp.height=16*Q;{const g=sp.getContext('2d');g.filter=`blur(${2*Q}px)`;g.fillStyle=col;g.beginPath();g.arc(8*Q,8*Q,4*Q,0,6.283);g.fill()}
  const passo=t=>{const dt=Math.min(50,t-(t0||t))/16.7;t0=t;x.clearRect(0,0,W,H);x.fillStyle=col;
   for(const s of F){s.y+=s.v*dt;s.f+=.008*s.w*dt;const X=s.x+Math.sin(s.f)*der*s.w;
    if(s.y>H+6){Object.assign(s,nuovo(-6))}
    x.globalAlpha=s.a;if(s.b){const k=2*s.r;x.drawImage(sp,X-k,s.y-k,2*k,2*k)}else{x.beginPath();x.arc(X,s.y,s.r,0,6.283);x.fill()}}
   id=requestAnimationFrame(passo)};
  const vis=()=>{cancelAnimationFrame(id);t0=0;if(!document.hidden)id=requestAnimationFrame(passo)};
  addEventListener('resize',misura);document.addEventListener('visibilitychange',vis);misura();vis();
  return {ferma(){cancelAnimationFrame(id);removeEventListener('resize',misura);document.removeEventListener('visibilitychange',vis);c.remove()}}};
})();
