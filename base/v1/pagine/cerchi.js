/* Frequenze · cerchi (aggiunto in v1): tre cerchi che si incrociano. Va con cerchi.css.
   FQ.cerchi(el, {voci:[{nome, colore}, {nome, colore}, {nome, colore}], centro, etichetta})
   el: contenitore vuoto con classe fq-cerchi. voci: i tre cerchi, in alto a sinistra, in alto a destra, in basso.
   centro: la parola nell'incrocio dei tre (facoltativa). etichetta: testo per i lettori di schermo (se manca, lo compone).
   Ogni nome si misura dopo il caricamento dei font e si rimpicciolisce finché sta nella parte libera del suo cerchio.
   L'animazione parte quando i cerchi entrano nello schermo. */
(function(){
 const FQ=window.FQ=window.FQ||{};
 const NS='http://www.w3.org/2000/svg';
 const mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};
 FQ.cerchi=(el,o={})=>{
  const voci=(o.voci||[]).slice(0,3),W=400,H=350,r=118,d=100,cx=W/2,cy=162,R=d/Math.sqrt(3);
  const ang=[-150,-30,90].map(a=>a*Math.PI/180);
  const pos=ang.map(a=>({x:cx+R*Math.cos(a),y:cy+R*Math.sin(a),ux:Math.cos(a),uy:Math.sin(a)}));
  const lab=o.etichetta||`Tre cerchi che si incrociano: ${voci.map(v=>v.nome).join(', ')}${o.centro?`; al centro ${o.centro}`:''}`;
  el.innerHTML='';
  const svg=mk('svg',{viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':lab},el);
  const onde=mk('g',{'aria-hidden':'true'},svg);
  [0,1,2].forEach(()=>mk('circle',{class:'onda',cx,cy,r:18},onde));
  const nomi=[];
  voci.forEach((v,i)=>{const p=pos[i];
   const g=mk('g',{class:'c c'+(i+1)},svg);g.style.setProperty('--dx',p.ux*60+'px');g.style.setProperty('--dy',p.uy*60+'px');
   mk('circle',{cx:p.x,cy:p.y,r,fill:v.colore,stroke:v.colore},g);
   // il nome va nella parte libera del cerchio, lontano dal centro
   const t=mk('text',{class:'nome',x:p.x+p.ux*r*.58,y:p.y+p.uy*r*.58,'font-size':15},svg);t.textContent=v.nome.toUpperCase();
   // larghezza libera: corda del cerchio a quella altezza, meno un margine
   nomi.push({t,max:2*Math.sqrt(r*r-(r*.58)**2)*(i<2?.62:.78)});
  });
  let c=null;
  if(o.centro){c=mk('text',{class:'centro',x:cx,y:cy,'font-size':16},svg);c.textContent=o.centro.toUpperCase();nomi.push({t:c,max:(r-R)*2-14})}
  // lunghezza con la spaziatura delle lettere (.06em), che getComputedTextLength non conta
  const lungo=t=>t.getComputedTextLength()+t.textContent.length*.06*(+t.getAttribute('font-size'));
  const adatta=()=>nomi.forEach(({t,max})=>{let fs=+t.getAttribute('font-size');for(let k=0;k<12&&lungo(t)>max&&fs>10;k++){fs-=.5;t.setAttribute('font-size',fs)}});
  adatta();document.fonts&&document.fonts.ready.then(adatta);
  if('IntersectionObserver' in window){const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){el.classList.add('on');io.disconnect()}},{threshold:.3});io.observe(el)}
  else el.classList.add('on');
  return el;
 };
})();
