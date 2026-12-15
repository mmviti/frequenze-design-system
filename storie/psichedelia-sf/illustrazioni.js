/* Frequenze · illustrazioni psichedeliche della storia «Luce liquida» (rock psichedelico di San Francisco, 1965–1971).
   Disegnate da zero per Frequenze, nel codice: non copiano manifesti, copertine o loghi. Si ispirano ai light show a olio
   proiettati nelle sale da ballo e ai colori complementari che «vibrano» nei manifesti di quegli anni.
   Uso: <figure class="illustrazione psiche" data-psiche="ballroom" aria-hidden="true"><figcaption>…</figcaption></figure>
        <script src="https://design.frequenze.net/storie/psichedelia-sf/illustrazioni.js" defer></script>
        FQ.psiche()            riempie ogni [data-psiche] della pagina (o FQ.psiche(radice))
        oppure <script … data-auto defer>: parte da solo a DOMContentLoaded
   Tavole: ballroom (apertura, 4:5), acido (spirale), fiore, manifesto (onde a strisce), tramonto (la baia), perdite (ferma, a linee).
   Peso: solo SVG e animazioni CSS di transform (storie/psichedelia-sf.css). Fuori dallo schermo la tavola prende .ferma e le
   animazioni si fermano; con «riduci movimento» non partono. Nessun filtro di sfocatura.
   Tavole d'autore: cinque illustrazioni della persona che cura Frequenze (fatte con Recraft, alleggerite e divise in parti con
   strumenti/tavole.py, regole in tavole/tavole.json) in storie/psichedelia-sf/tavole/: lightshow (apertura), cavi, ritratto,
   microfono, registratore. Si registrano qui per FQ.illustrazioni (base/v1/illustrazioni.js, da caricare prima di questo file):
     <figure class="illustrazione psiche" data-tavola="lightshow" aria-hidden="true"></figure>   poi FQ.illustrazioni() */
(()=>{const FQ=window.FQ=window.FQ||{},io_s=document.currentScript;
 const C={notte:'#170a2b',crema:'#fbeedd',rosa:'#ff5fb4',arancio:'#ff7a1a',acido:'#a6e84a',turchese:'#33e1c9',viola:'#7a3cff',giallo:'#ffd23f',rosso:'#ff5a3c',lilla:'#b48cff'};
 const f=n=>Math.round(n*10)/10;
 /* anello ondulato: raggio r, ampiezza a, k onde */
 const onda=(cx,cy,r,a,k,fase=0)=>{let d='';for(let i=0;i<=180;i++){const t=i/180*Math.PI*2,R=r+a*Math.sin(k*t+fase);d+=(i?'L':'M')+f(cx+R*Math.cos(t))+' '+f(cy+R*Math.sin(t))}return d+'Z'};
 /* raggi alterni attorno a un centro */
 const raggi=(cx,cy,n,R,c1,c2)=>{let s='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2;s+=`<path d="M${cx} ${cy}L${f(cx+R*Math.cos(a))} ${f(cy+R*Math.sin(a))}L${f(cx+R*Math.cos(b))} ${f(cy+R*Math.sin(b))}Z" fill="${i%2?c2:c1}"/>`}return s};
 /* petali a goccia */
 const petali=(cx,cy,n,L,W,col,rot=0)=>{let s='';for(let i=0;i<n;i++){const a=i*360/n+rot;s+=`<path transform="rotate(${f(a)} ${cx} ${cy})" d="M${cx} ${cy}C${cx+W} ${cy-L*.35} ${cx+W*.7} ${cy-L} ${cx} ${cy-L}C${cx-W*.7} ${cy-L} ${cx-W} ${cy-L*.35} ${cx} ${cy}Z" fill="${col}" stroke="${C.notte}" stroke-width="2"/>`}return s};
 /* goccia d'olio: curva chiusa morbida */
 const goccia=(cx,cy,r,seme)=>{const p=[];for(let i=0;i<8;i++){const t=i/8*Math.PI*2,R=r*(.75+.25*Math.sin(seme*7.3+i*2.1));p.push([cx+R*Math.cos(t),cy+R*Math.sin(t)])}
  let d=`M${f((p[0][0]+p[7][0])/2)} ${f((p[0][1]+p[7][1])/2)}`;p.forEach((q,i)=>{const n=p[(i+1)%8];d+=`Q${f(q[0])} ${f(q[1])} ${f((q[0]+n[0])/2)} ${f((q[1]+n[1])/2)}`});return d+'Z'};
 /* strisce ondulate orizzontali che si gonfiano al centro (larghe due lunghezze d'onda in più per scorrere) */
 const strisce=(W,H,n,amp,lw)=>{let s='';for(let j=0;j<n;j++){const y0=j*H/n;let d='';for(let x=-lw*2;x<=W+lw*2;x+=6){const gonfia=Math.exp(-((x-W/2)**2)/(2*(W/4)**2)),y=y0+amp*(1+gonfia*1.4)*Math.sin(x/lw*Math.PI*2+j*.5);d+=(d?'L':'M')+f(x)+' '+f(y)}
  d+=`L${W+lw*2} ${f(y0+H/n)}L${-lw*2} ${f(y0+H/n)}Z`;s+=`<path d="${d}" fill="${j%2?C.acido:C.rosa}"/>`}return s};
 /* case vittoriane in fila (sagome generiche) */
 const case_=(y,h)=>{let s='';[[0,70,0],[66,74,14],[136,70,4],[202,76,18],[274,70,6],[340,70,12]].forEach(([x,w,dh],i)=>{const t=y-dh,col=[C.viola,C.notte,'#2a1450',C.notte,'#2a1450',C.notte][i];
  s+=`<path d="M${x} ${t+28}L${x+w/2} ${t}L${x+w} ${t+28}V${y+h}H${x}Z" fill="${col}" stroke="${C.notte}" stroke-width="2"/>`+
   `<rect x="${x+12}" y="${t+40}" width="${w/2-16}" height="26" fill="${C.giallo}" opacity=".85"/><rect x="${x+w/2+4}" y="${t+40}" width="${w/2-16}" height="26" fill="${C.arancio}" opacity=".8"/>`+
   `<path d="M${x+w/2-6} ${t+14}a6 6 0 0 1 12 0v6h-12Z" fill="${C.rosa}"/><rect x="${x+w/2-9}" y="${t+82}" width="18" height="${y+h-t-82}" fill="${C.crema}" opacity=".25"/>`});return s};
 const T={
  ballroom:()=>`<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
   <rect width="400" height="500" fill="${C.notte}"/>
   <g class="ps-ruota" style="--ps-t:160s">${raggi(200,200,28,560,C.viola,'#2a1450')}</g>
   <g class="ps-pulsa">${[[150,C.rosso,0],[126,C.arancio,1],[104,C.giallo,2],[84,C.acido,3],[66,C.turchese,4],[50,C.rosa,5]].map(([r,c,i])=>`<path d="${onda(200,200,r,r*.07,9+i,i)}" fill="${c}" stroke="${C.notte}" stroke-width="3"/>`).join('')}</g>
   <circle cx="200" cy="200" r="34" fill="${C.crema}" stroke="${C.notte}" stroke-width="3"/><circle cx="200" cy="200" r="20" fill="${C.viola}"/><circle cx="200" cy="200" r="9" fill="${C.notte}"/><circle cx="194" cy="194" r="3.5" fill="${C.crema}"/>
   <g class="ps-goccia" opacity=".6"><path d="${goccia(70,90,46,1)}" fill="${C.rosa}"/><path d="${goccia(340,300,54,2)}" fill="${C.acido}"/><path d="${goccia(330,70,30,3)}" fill="${C.turchese}"/></g>
   <g class="ps-goccia ps-lenta" opacity=".55"><path d="${goccia(60,320,40,4)}" fill="${C.arancio}"/><path d="${goccia(250,360,26,5)}" fill="${C.lilla}"/></g>
   ${case_(380,130)}
   <path d="M0 492H400V500H0Z" fill="${C.rosa}"/></svg>`,
  acido:()=>{const spir=(fase,col)=>{let d='';for(let i=0;i<=520;i++){const t=i/520*Math.PI*10+fase,r=4+i/520*270;d+=(i?'L':'M')+f(200+r*Math.cos(t))+' '+f(200+r*Math.sin(t))}return `<path d="${d}" fill="none" stroke="${col}" stroke-width="15" stroke-linecap="round"/>`};
   let st='';[[60,70],[330,80],[70,330],[340,320],[300,40],[40,200]].forEach(([x,y],i)=>{const r=i%2?9:13;st+=`<path d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z" fill="${i%2?C.giallo:C.crema}"/>`});
   return `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice"><rect width="400" height="400" fill="${C.viola}"/>
   <g class="ps-ruota" style="--ps-t:48s">${spir(0,C.giallo)}${spir(Math.PI*2/3,C.rosa)}${spir(Math.PI*4/3,C.turchese)}</g>
   <circle cx="200" cy="200" r="22" fill="${C.notte}"/><circle cx="200" cy="200" r="10" fill="${C.arancio}"/>
   <g class="ps-pulsa">${st}</g></svg>`},
  fiore:()=>`<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="ps-fondo-fiore"><stop offset="0" stop-color="${C.giallo}"/><stop offset=".45" stop-color="${C.arancio}"/><stop offset="1" stop-color="${C.rosa}"/></radialGradient></defs>
   <rect width="400" height="400" fill="url(#ps-fondo-fiore)"/>
   ${[230,190,150].map((r,i)=>`<path d="${onda(200,200,r,9,14,i)}" fill="none" stroke="${C.notte}" stroke-width="3" opacity=".35"/>`).join('')}
   <g class="ps-ruota" style="--ps-t:90s">${petali(200,200,12,150,42,C.turchese)}</g>
   <g class="ps-ruota ps-contro" style="--ps-t:70s">${petali(200,200,10,112,36,C.lilla,18)}</g>
   <g class="ps-ruota" style="--ps-t:50s">${petali(200,200,8,76,30,C.rosa,9)}</g>
   <circle cx="200" cy="200" r="34" fill="${C.acido}" stroke="${C.notte}" stroke-width="3"/>
   ${Array.from({length:12},(_,i)=>{const a=i/12*Math.PI*2;return `<circle cx="${f(200+21*Math.cos(a))}" cy="${f(200+21*Math.sin(a))}" r="3.5" fill="${C.notte}"/>`}).join('')}<circle cx="200" cy="200" r="7" fill="${C.notte}"/></svg>`,
  manifesto:()=>`<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice"><rect width="400" height="400" fill="${C.acido}"/>
   <g class="ps-scorri" style="--ps-dx:-80px">${strisce(400,400,14,7,80)}</g>
   <path d="M0 0H400V400H0Z M56 400V170A144 144 0 0 1 344 170V400Z" fill="${C.notte}" fill-rule="evenodd" opacity=".92"/>
   <path d="M56 400V170A144 144 0 0 1 344 170V400" fill="none" stroke="${C.arancio}" stroke-width="6"/>
   <g class="ps-pulsa"><circle cx="200" cy="200" r="74" fill="${C.notte}" stroke="${C.crema}" stroke-width="4"/>${[60,46,32].map((r,i)=>`<path d="${onda(200,200,r,3,8,i)}" fill="none" stroke="${[C.rosa,C.giallo,C.turchese][i]}" stroke-width="7"/>`).join('')}<circle cx="200" cy="200" r="12" fill="${C.crema}"/></g>
   <g fill="${C.crema}" opacity=".9">${[[24,30],[376,30],[24,370],[376,370]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6"/>`).join('')}</g></svg>`,
  tramonto:()=>{const fasce=[C.notte,'#2a1450',C.viola,C.rosa,C.arancio,C.giallo];let cielo='';fasce.forEach((c,i)=>cielo+=`<rect y="${i*44}" width="400" height="45" fill="${c}"/>`);
   let sole=`<circle cx="200" cy="250" r="96" fill="${C.crema}"/>`;[0,1,2,3,4].forEach(i=>sole+=`<rect x="90" y="${196+i*15}" width="220" height="${3+i*1.6}" fill="${fasce[5-(i%3)]}"/>`);
   let mare='';for(let j=0;j<6;j++){let d='';for(let x=-80;x<=480;x+=8)d+=(d?'L':'M')+x+' '+f(276+j*22+5*Math.sin(x/40*Math.PI+j));mare+=`<path d="${d}" fill="none" stroke="${j%2?C.turchese:C.lilla}" stroke-width="5"/>`}
   return `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">${cielo}<g class="ps-pulsa ps-lenta">${sole}</g>
   <rect y="264" width="400" height="136" fill="${C.notte}"/><g class="ps-scorri" style="--ps-dx:-80px">${mare}</g>
   <g fill="none" stroke="${C.rosso}" stroke-width="5"><path d="M-10 236H410"/><path d="M110 120V270M290 120V270" stroke-width="9"/><path d="M-10 150Q110 236 110 120Q200 236 290 120Q290 236 410 150" stroke-width="3"/></g>
   </svg>`},
  perdite:()=>`<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice"><rect width="400" height="400" fill="${C.notte}"/>
   <g fill="none" stroke="${C.crema}" stroke-width="2.5" stroke-linecap="round" opacity=".7">
    <path d="M150 380C150 300 160 220 210 170C240 140 262 150 270 176"/>
    <path d="M160 300C130 290 112 270 108 246C134 248 154 266 160 300Z"/>
    <path d="M270 176C258 196 262 220 282 232C296 214 292 190 270 176Z"/><path d="M270 176C290 168 312 176 318 198C296 206 278 196 270 176Z"/>
    <path d="M270 176C276 196 296 210 316 206"/>
    <path d="M300 330C312 322 326 324 332 336C320 344 306 342 300 330Z" stroke="${C.rosa}"/></g>
   <path d="M40 380H360" stroke="${C.crema}" stroke-width="1" opacity=".3"/></svg>`};
 FQ.psiche=(radice=document)=>{const tav=[...radice.querySelectorAll('[data-psiche]')];
  tav.forEach(el=>{const fn=T[el.dataset.psiche];if(!fn||el.querySelector('svg'))return;el.insertAdjacentHTML('afterbegin',fn())});
  /* fuori dallo schermo: animazioni ferme */
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('ferma',!e.isIntersecting)),{rootMargin:'80px'});tav.forEach(el=>{el.classList.add('ferma');io.observe(el)})}
  return tav};
 FQ.psiche.tavole=Object.keys(T);FQ.psiche.colori=C;
 if(io_s&&io_s.hasAttribute('data-auto')){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>FQ.psiche());else FQ.psiche()}
})();
/* tavole d'autore: file SVG scaricati solo quando servono */
(()=>{const s=document.currentScript,FQ=window.FQ||{};if(!s||!FQ.illustrazioni)return;const b=new URL('tavole/',s.src).href;
 FQ.illustrazioni.registra('psichedelia-sf',Object.fromEntries(['lightshow','cavi','ritratto','microfono','registratore'].map(n=>[n,b+n+'.svg'])))})();
