/* Frequenze · illustrazioni della storia «Mille inverni» (black metal norvegese, 1987–1996). Parte della pelle «black-metal».
   Disegnate da zero per Frequenze, nel codice: nessuna copertina, nessun logo, nessuna persona, nessuna immagine di violenza.
   Il mondo è quello della pelle: un fiordo d'inverno di notte, abeti, neve, aurora; e il nastro dei demo copiati a mano.
   Uso (motore comune base/v1/illustrazioni.js):
     <figure class="illustrazione tavola" data-tavola="fiordo" aria-hidden="true"><figcaption>fiordo, inverno</figcaption></figure>
   Tavole: fiordo (apertura, 4:5), foresta (abeti nella nebbia), nastro (la cassetta di un demo, le bobine girano),
   aurora (luci del nord sulle montagne), perdite (ferma: una betulla spoglia nella neve).
   Animazioni in storie/black-metal.css (classi bm-*), lente: solo transform e opacity. */
(()=>{const FQ=window.FQ=window.FQ||{};
 const C={notte:'#05080b',fondo:'#0b0f14',blu:'#122030',acqua:'#16283a',ghiaccio:'#9cc9e6',neve:'#e6eef5',acciaio:'#c9d3dd',verde:'#3d9a9a',viola:'#7b6fb0',monte:'#0d1620',monte2:'#0f1a26'};
 const f=n=>Math.round(n*10)/10;
 /* numeri pseudo-casuali ripetibili: la stessa tavola esce sempre uguale */
 const caso=s=>()=>{s=(s*9301+49297)%233280;return s/233280};
 /* un abete: tre palchi a triangolo, con la neve sulle punte se neve=true */
 const abete=(x,y,h,col,neve)=>{const w=h*.42;let s=`<path d="M${f(x)} ${f(y-h)}L${f(x+w*.55)} ${f(y-h*.55)}H${f(x+w*.25)}L${f(x+w*.8)} ${f(y-h*.2)}H${f(x+w*.35)}L${f(x+w)} ${f(y)}H${f(x-w)}L${f(x-w*.35)} ${f(y-h*.2)}H${f(x-w*.8)}L${f(x-w*.25)} ${f(y-h*.55)}H${f(x-w*.55)}Z" fill="${col}"/>`;
  if(neve)s+=`<path d="M${f(x)} ${f(y-h)}L${f(x+w*.2)} ${f(y-h*.82)}H${f(x-w*.2)}Z" fill="${C.neve}" opacity=".55"/>`;return s};
 const fila=(n,y,h0,h1,col,seme,neve)=>{const r=caso(seme);let s='';for(let i=0;i<n;i++){const x=i*(440/n)-20+r()*18,h=h0+r()*(h1-h0);s+=abete(x,y+r()*8,h,col,neve)}return s};
 const stelle=(n,seme,h)=>{const r=caso(seme);let s='';for(let i=0;i<n;i++)s+=`<circle cx="${f(r()*400)}" cy="${f(r()*h)}" r="${f(.5+r()*1)}"${i%4===0?' class="bm-brilla" style="animation-delay:-'+f(r()*6)+'s"':''}/>`;return `<g fill="${C.neve}">${s}</g>`};
 const cielo=(id,a,b,c)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".7" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
 const nastroAurora=(id)=>`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.verde}" stop-opacity="0"/><stop offset=".5" stop-color="${C.ghiaccio}" stop-opacity=".4"/><stop offset="1" stop-color="${C.viola}" stop-opacity="0"/></linearGradient>`;
 const T={
  fiordo:()=>`<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
   <defs>${cielo('bm-notte',C.notte,C.blu,'#1d3346')}${nastroAurora('bm-aurora')}<linearGradient id="bm-acqua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.acqua}"/><stop offset="1" stop-color="${C.notte}"/></linearGradient></defs>
   <rect width="400" height="500" fill="url(#bm-notte)"/>${stelle(34,7,260)}
   <g class="bm-onda"><path d="M-60 150C40 90 160 170 260 110S440 120 480 90V170C380 200 260 160 160 210S0 190 -60 220Z" fill="url(#bm-aurora)"/></g>
   <circle cx="300" cy="96" r="22" fill="${C.neve}" opacity=".9"/><circle cx="310" cy="90" r="20" fill="#0b131c"/>
   <path d="M0 330L40 270 70 296 118 220 150 262 176 236 214 300 0 360Z" fill="${C.monte}"/>
   <path d="M400 320L360 250 330 280 290 200 250 262 222 240 196 310 400 360Z" fill="${C.monte2}"/>
   <path d="M118 220L132 240 124 238 140 262 128 254 150 262ZM290 200L306 228 296 224 312 252 300 244 330 280Z" fill="${C.acciaio}" opacity=".85"/>
   <path d="M40 270L50 286 44 284 56 296ZM360 250L372 270 364 266 378 284Z" fill="${C.acciaio}" opacity=".7"/>
   <rect y="330" width="400" height="170" fill="url(#bm-acqua)"/>
   <g stroke="${C.ghiaccio}" stroke-linecap="round" class="bm-riflesso"><line x1="270" y1="350" x2="330" y2="350" stroke-width="2"/><line x1="282" y1="364" x2="318" y2="364" stroke-width="1.6"/><line x1="292" y1="378" x2="308" y2="378" stroke-width="1.2"/></g>
   ${abete(42,500,130,C.notte,true)}${abete(88,500,95,C.notte)}${abete(352,500,140,C.notte,true)}${abete(304,500,75,C.notte)}</svg>`,
  foresta:()=>`<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
   <defs>${cielo('bm-fo',C.notte,'#101c29','#1a2c3d')}<linearGradient id="bm-nb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.acciaio}" stop-opacity="0"/><stop offset=".5" stop-color="${C.acciaio}" stop-opacity=".22"/><stop offset="1" stop-color="${C.acciaio}" stop-opacity="0"/></linearGradient></defs>
   <rect width="400" height="400" fill="url(#bm-fo)"/>${stelle(22,3,160)}<circle cx="96" cy="78" r="16" fill="${C.neve}" opacity=".85"/>
   <g opacity=".55">${fila(11,270,70,110,'#16283a',11)}</g>
   <rect class="bm-nebbia" x="-400" y="220" width="1200" height="70" fill="url(#bm-nb)"/>
   <g>${fila(8,330,100,150,'#0c1520',23,true)}</g>
   <rect class="bm-nebbia bm-lenta" x="-400" y="290" width="1200" height="60" fill="url(#bm-nb)"/>
   <path d="M0 360Q100 344 200 356T400 350V400H0Z" fill="${C.neve}" opacity=".9"/>
   <g>${fila(5,410,150,210,C.notte,41,true)}</g></svg>`,
  nastro:()=>{const bob=(cx,cy)=>`<g class="bm-gira" style="transform-origin:${cx}px ${cy}px"><circle cx="${cx}" cy="${cy}" r="30" fill="${C.notte}" stroke="${C.acciaio}" stroke-width="2"/>`+
     [0,60,120,180,240,300].map(a=>`<rect x="${cx-3}" y="${cy-24}" width="6" height="11" rx="1" fill="${C.acciaio}" transform="rotate(${a} ${cx} ${cy})"/>`).join('')+`<circle cx="${cx}" cy="${cy}" r="8" fill="${C.acciaio}"/></g>`;
   return `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice"><rect width="400" height="400" fill="${C.fondo}"/>
   <g opacity=".5">${fila(9,400,60,120,'#101c29',5)}</g>
   <g transform="rotate(-6 200 200)"><rect x="60" y="110" width="280" height="180" rx="12" fill="#1b2633" stroke="${C.notte}" stroke-width="3"/>
   <rect x="80" y="126" width="240" height="96" rx="6" fill="${C.neve}"/><path d="M92 146H300M92 162H260M92 178H284" stroke="#223040" stroke-width="2" stroke-linecap="round" opacity=".55"/>
   <rect x="110" y="188" width="180" height="50" rx="25" fill="${C.notte}"/>
   <path d="M134 213C170 236 230 236 266 213" stroke="#3a2a1a" stroke-width="10" fill="none"/>
   ${bob(140,213)}${bob(260,213)}
   <path d="M110 290L126 258H274L290 290Z" fill="#141d27" stroke="${C.notte}" stroke-width="2"/><circle cx="150" cy="276" r="5" fill="${C.notte}"/><circle cx="250" cy="276" r="5" fill="${C.notte}"/></g></svg>`},
  aurora:()=>`<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
   <defs>${cielo('bm-au',C.notte,'#0e1a26','#14273a')}${nastroAurora('bm-a1')}<linearGradient id="bm-a2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.viola}" stop-opacity="0"/><stop offset=".5" stop-color="${C.verde}" stop-opacity=".45"/><stop offset="1" stop-color="${C.ghiaccio}" stop-opacity="0"/></linearGradient></defs>
   <rect width="400" height="400" fill="url(#bm-au)"/>${stelle(40,17,240)}
   <g class="bm-onda"><path d="M-80 120C20 60 140 150 240 90S420 90 480 60V120C380 160 260 120 160 170S0 160 -80 190Z" fill="url(#bm-a1)"/></g>
   <g class="bm-onda bm-lenta"><path d="M-80 180C40 130 150 210 260 160S430 150 480 130V170C380 210 280 180 170 220S20 210 -80 240Z" fill="url(#bm-a2)"/></g>
   <path d="M0 300L60 230 96 262 150 196 196 250 240 214 292 268 340 220 400 280V400H0Z" fill="#1c2f42"/>
   <path d="M150 196L166.8 217.0L157.0 211.4L150 219.8L143.0 211.4L134.6 215.6ZM340 220L354.4 238.0L346.0 233.2L340 240.4L334.0 233.2L326.8 236.8ZM60 230L72 245L65 241L60 247L55 241L49 244ZM240 214L250.8 227.5L244.5 223.9L240 229.3L235.5 223.9L230.1 226.6Z" fill="${C.neve}" opacity=".8"/>
   <path d="M0 340Q120 322 220 336T400 328V400H0Z" fill="#0e1822"/>${fila(7,400,60,110,C.notte,29,true)}</svg>`,
  perdite:()=>{const r=caso(13);let rami='';const ramo=(x,y,a,l,w,n)=>{if(n<0||l<6)return;const x2=x+Math.cos(a)*l,y2=y-Math.sin(a)*l;rami+=`<path d="M${f(x)} ${f(y)}L${f(x2)} ${f(y2)}" stroke-width="${f(w)}"/>`;
     ramo(x2,y2,a+.35+r()*.3,l*.72,w*.65,n-1);ramo(x2,y2,a-.3-r()*.3,l*.68,w*.65,n-1)};ramo(200,330,Math.PI/2,90,9,6);
   return `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice"><rect width="400" height="400" fill="#dfe6ec"/>
   <path d="M0 300Q140 284 260 296T400 290V400H0Z" fill="#f4f7fa"/><g stroke="#2a3440" stroke-linecap="round" fill="none">${rami}</g>
   <g stroke="#f4f7fa" stroke-width="2" stroke-dasharray="3 9" opacity=".9"><path d="M195 300V250M205 296V260"/></g>
   <g fill="#2a3440" opacity=".35"><path d="M0 300H400" stroke="#2a3440" stroke-width=".6"/></g></svg>`}
 };
 FQ.illustrazioni.registra('black-metal',T);
})();
