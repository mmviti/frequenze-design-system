/* Frequenze · illustrazioni della storia «706 Union» (rock and roll di Memphis, 1951–1963). Parte della pelle «rock-and-roll».
   Disegnate per Frequenze nel codice, nello stile delle etichette e dei manifesti degli anni Cinquanta: giallo Sun, nero, crema,
   un rosso. Nessuna foto, nessuna persona reale, nessun marchio vero: il sole e le scritte sono disegni generici.
   Uso (motore comune base/v1/illustrazioni.js), cinque tavole nelle posizioni fisse della struttura delle storie:
     <figure class="illustrazione tavola-apertura" data-tavola="disco" aria-hidden="true"></figure>   apertura
     <figure class="illustrazione tavola" data-tavola="studio" aria-hidden="true"></figure>           capitoli
   Tavole: disco (apertura, 4:5: un 78 giri giallo che gira, più veloce quando l'audio è acceso), studio (la vetrina di uno studio
   da una stanza con l'insegna al neon che si accende), chitarra (una semiacustica: le corde vibrano), jukebox (le bolle salgono
   nei tubi colorati), fiume (ferma: il Mississippi di notte con il ponte, per le perdite).
   Animazioni in storie/rock-and-roll.css (classi rr-*): lente, solo transform e opacity.
   Tavole d'autore (dal 16/12/2026 al posto di queste nella storia): cinque illustrazioni fatte con Recraft per Frequenze, preparate con
   strumenti/tavole.py (regole in tavole/tavole.json) in storie/rock-and-roll/tavole/: vinile (apertura: il 45 giri gira sotto il braccio
   fermo), microfono (la radice comune: i raggi del suono pulsano), acustica (Carl Perkins: la chitarra ondeggia, il fulmine lampeggia),
   due-jukebox (il re in due classifiche: le barre degli equalizzatori salgono e scendono), contrabbasso (le perdite: solo le stelle
   pulsano, piano). Si registrano in fondo a questo file come file SVG, scaricati solo quando la figura si avvicina. */
(()=>{const FQ=window.FQ=window.FQ||{};
 const C={sole:'#f2b705',ocra:'#c98f00',nero:'#1d1712',crema:'#f3ead7',rosso:'#d9532b',blu:'#3b5770',notte:'#141b26',mattone:'#8a3b24'};
 const solco=(cx,cy,r0,r1,p)=>{let s='';for(let r=r1;r>r0;r-=p)s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${r%(p*3)?'#2e261f':'#3a3027'}" stroke-width="1"/>`;return s};
 const raggi=(cx,cy,r0,r1,n)=>{let s='';for(let k=0;k<n;k++){const a=k*2*Math.PI/n;s+=`<line x1="${(cx+r0*Math.cos(a)).toFixed(1)}" y1="${(cy+r0*Math.sin(a)).toFixed(1)}" x2="${(cx+r1*Math.cos(a)).toFixed(1)}" y2="${(cy+r1*Math.sin(a)).toFixed(1)}" stroke="${C.ocra}" stroke-width="${k%2?3:6}" stroke-linecap="round"/>`}return s};
 const T={
  disco:()=>`<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
   <defs><radialGradient id="rr-vin"><stop offset="0" stop-color="#2b231c"/><stop offset=".6" stop-color="#120e0b"/><stop offset="1" stop-color="#2b231c"/></radialGradient>
    <path id="rr-arco" d="M140 250 A60 60 0 0 1 260 250" fill="none"/>
    <pattern id="rr-punti" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1.6" fill="${C.ocra}" opacity=".5"/></pattern></defs>
   <rect width="400" height="500" fill="${C.sole}"/><rect width="400" height="500" fill="url(#rr-punti)"/>
   <rect x="0" y="420" width="400" height="80" fill="${C.nero}"/>
   <g class="rr-gira">
    <circle cx="200" cy="250" r="190" fill="url(#rr-vin)" stroke="#000" stroke-width="3"/>${solco(200,250,92,184,4)}
    <path d="M78 170A140 140 0 0 1 210 112" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="8" stroke-linecap="round"/>
    <circle cx="200" cy="250" r="84" fill="${C.sole}" stroke="${C.nero}" stroke-width="3"/>${raggi(200,250,30,76,16)}
    <circle cx="200" cy="250" r="26" fill="${C.sole}" stroke="${C.nero}" stroke-width="2"/>
    <text font-family="Alfa Slab One,serif" font-size="17" fill="${C.nero}" letter-spacing="2"><textPath href="#rr-arco" startOffset="50%" text-anchor="middle">706 UNION</textPath></text>
    <text x="200" y="298" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-weight="600" font-size="10" letter-spacing="2.5" fill="${C.nero}">MEMPHIS · 1954</text>
    <circle cx="200" cy="250" r="5" fill="${C.nero}"/></g>
   <g transform="translate(330 62)"><circle r="16" fill="${C.crema}" stroke="${C.nero}" stroke-width="3"/><path d="M0 0L-48 150L-40 172" fill="none" stroke="${C.crema}" stroke-width="7" stroke-linecap="round"/><path d="M0 0L-48 150L-40 172" fill="none" stroke="${C.nero}" stroke-width="2" stroke-linecap="round"/><rect x="-54" y="164" width="22" height="16" rx="3" fill="${C.nero}" transform="rotate(20 -43 172)"/></g>
   <text x="24" y="470" font-family="Alfa Slab One,serif" font-size="30" fill="${C.sole}">78 GIRI</text>
  </svg>`,
  studio:()=>`<svg viewBox="0 0 320 320">
   <rect width="320" height="320" fill="${C.crema}"/>
   <rect x="0" y="0" width="320" height="250" fill="${C.mattone}"/>
   <g stroke="#6e2e1b" stroke-width="2">${Array.from({length:12},(_,i)=>`<line x1="0" y1="${i*21}" x2="320" y2="${i*21}"/>`).join('')}</g>
   <rect x="0" y="250" width="320" height="70" fill="#6b6257"/><rect x="0" y="246" width="320" height="8" fill="#9b9182"/>
   <rect x="36" y="118" width="150" height="122" fill="${C.notte}" stroke="${C.nero}" stroke-width="6"/>
   <rect x="46" y="128" width="130" height="102" fill="#24303f"/>
   <g class="rr-luce"><rect x="46" y="128" width="130" height="102" fill="${C.sole}" opacity=".35"/></g>
   <path d="M56 230v-40h20v40M90 230v-56h22v56M126 230v-34h40v34" fill="#141b26" opacity=".7"/>
   <rect x="206" y="118" width="74" height="132" fill="${C.nero}"/><rect x="214" y="126" width="58" height="124" fill="#2a2119"/><circle cx="262" cy="192" r="4" fill="${C.sole}"/>
   <rect x="28" y="30" width="264" height="70" rx="8" fill="${C.nero}"/>
   <g class="rr-neon"><text x="160" y="80" text-anchor="middle" font-family="Alfa Slab One,serif" font-size="40" fill="none" stroke="${C.sole}" stroke-width="2.5" letter-spacing="3">STUDIO</text>
    <circle cx="56" cy="64" r="14" fill="none" stroke="${C.rosso}" stroke-width="3"/><circle cx="264" cy="64" r="14" fill="none" stroke="${C.rosso}" stroke-width="3"/></g>
   <text x="110" y="300" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-weight="600" font-size="13" letter-spacing="3" fill="${C.crema}">706</text>
  </svg>`,
  chitarra:()=>`<svg viewBox="0 0 320 320">
   <rect width="320" height="320" fill="${C.blu}"/><circle cx="160" cy="160" r="128" fill="${C.sole}" opacity=".9"/>
   <g transform="rotate(-28 160 170)">
    <rect x="150" y="10" width="20" height="150" fill="#5a3a22"/><rect x="146" y="0" width="28" height="26" rx="4" fill="${C.nero}"/>
    <path d="M160 140c48 0 74 26 70 60-3 22-20 28-18 46 3 26-20 54-52 54s-55-28-52-54c2-18-15-24-18-46-4-34 22-60 70-60z" fill="${C.rosso}" stroke="${C.nero}" stroke-width="4"/>
    <path d="M128 196c4-14 10-20 16-22M192 196c-4-14-10-20-16-22" fill="none" stroke="${C.nero}" stroke-width="4" stroke-linecap="round"/>
    <rect x="138" y="226" width="44" height="10" fill="${C.crema}" stroke="${C.nero}" stroke-width="2"/><rect x="140" y="262" width="40" height="8" fill="${C.nero}"/>
    <g stroke="${C.crema}" stroke-width="1.4"><line class="rr-corda" x1="154" y1="20" x2="154" y2="266"/><line class="rr-corda rr-c2" x1="158" y1="20" x2="158" y2="266"/><line class="rr-corda rr-c3" x1="162" y1="20" x2="162" y2="266"/><line class="rr-corda rr-c2" x1="166" y1="20" x2="166" y2="266"/></g>
   </g>
  </svg>`,
  jukebox:()=>`<svg viewBox="0 0 320 320">
   <rect width="320" height="320" fill="${C.nero}"/>
   <path d="M70 300V130a90 90 0 0 1 180 0v170z" fill="${C.mattone}" stroke="${C.sole}" stroke-width="5"/>
   <path d="M88 300V134a72 72 0 0 1 144 0v166" fill="none" stroke="${C.rosso}" stroke-width="10"/>
   <path d="M88 300V134a72 72 0 0 1 144 0v166" fill="none" stroke="${C.sole}" stroke-width="3" class="rr-luce"/>
   <g class="rr-bolle">${[0,1,2,3,4].map(i=>`<circle cx="${i%2?92:228}" cy="${280-i*36}" r="4" fill="${C.crema}" opacity=".85"/>`).join('')}</g>
   <rect x="108" y="128" width="104" height="70" rx="8" fill="${C.crema}" stroke="${C.nero}" stroke-width="3"/>
   <g fill="${C.nero}">${[0,1,2,3].map(i=>`<rect x="118" y="${138+i*14}" width="84" height="8" rx="2" opacity="${.35+i*.15}"/>`).join('')}</g>
   <rect x="108" y="212" width="104" height="50" rx="6" fill="${C.sole}" stroke="${C.nero}" stroke-width="3"/>
   ${[0,1,2,3,4,5].map(i=>`<rect x="${118+i*15}" y="226" width="10" height="22" rx="2" fill="${C.nero}"/>`).join('')}
   <rect x="70" y="282" width="180" height="18" fill="${C.nero}"/>
  </svg>`,
  fiume:()=>`<svg viewBox="0 0 320 320">
   <rect width="320" height="320" fill="${C.notte}"/>
   ${[[40,40],[90,70],[150,30],[210,60],[270,36],[300,90],[20,100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="${C.crema}" opacity=".7"/>`).join('')}
   <circle cx="250" cy="90" r="22" fill="${C.crema}" opacity=".9"/>
   <rect x="0" y="196" width="320" height="124" fill="#1d2a3a"/>
   <g fill="none" stroke="${C.ocra}" stroke-width="3"><path d="M0 170H320"/><path d="M40 170q40-60 80 0q40-60 80 0q40-60 80 0"/></g>
   <g stroke="${C.ocra}" stroke-width="2">${Array.from({length:15},(_,i)=>`<line x1="${i*22+8}" y1="170" x2="${i*22+8}" y2="${170-Math.abs(Math.sin((i*22+8-40)/80*Math.PI))*30}"/>`).join('')}</g>
   <g fill="${C.nero}">${[40,120,200,280].map(x=>`<rect x="${x-5}" y="170" width="10" height="40"/>`).join('')}</g>
   <g stroke="${C.sole}" stroke-width="2" opacity=".45">${[220,236,252,268,284].map((y,i)=>`<line x1="${230-i*6}" y1="${y}" x2="${270+i*6}" y2="${y}"/>`).join('')}</g>
  </svg>`};
 FQ.illustrazioni&&FQ.illustrazioni.registra('rock-and-roll',T);
})();
/* tavole d'autore: file SVG scaricati solo quando servono */
(()=>{const s=document.currentScript,FQ=window.FQ||{};if(!s||!FQ.illustrazioni)return;const b=new URL('tavole/',s.src).href;
 FQ.illustrazioni.registra('rock-and-roll',Object.fromEntries(['vinile','microfono','acustica','due-jukebox','contrabbasso'].map(n=>[n,b+n+'.svg'])))})();
