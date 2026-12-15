/* Frequenze · illustrazioni della storia «Corde stoppate» (thrash della Bay Area, 1979–1992). Parte della pelle «thrash».
   Disegnate per Frequenze nel codice, nello stile della fanzine fotocopiata e del giubbotto con le toppe: nero, osso, rosso,
   jeans. Nessun logo vero, nessuna persona reale.
   Tavole: giubbotto (apertura, 4:5: il giubbotto di jeans con le toppe che si cuciono una dopo l'altra), amplificatore
   (la testata e la cassa: i coni battono a tempo), skate (la tavola gira sulle ruote), autostrada (la 101 verso nord, le
   strisce scorrono), palco (fermo: l'asta del microfono e il cavo staccato, per le perdite).
   Animazioni in storie/thrash.css (classi th-*): solo transform e opacity. */
(()=>{const FQ=window.FQ=window.FQ||{};
 const C={nero:'#111010',osso:'#ece6da',rosso:'#ff2a1a',jeans:'#2e4b73',jeans2:'#3d6194',oro:'#c9a24a',giallo:'#e8c400',grigio:'#5a544c',asfalto:'#2a2725'};
 const T={
  giubbotto:()=>`<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
   <defs><pattern id="th-denim" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="6" height="6" fill="${C.jeans}"/><line x1="0" y1="0" x2="0" y2="6" stroke="${C.jeans2}" stroke-width="2.2"/></pattern>
    <pattern id="th-fotocopia" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r=".9" fill="${C.nero}" opacity=".35"/></pattern></defs>
   <rect width="400" height="500" fill="${C.osso}"/><rect width="400" height="500" fill="url(#th-fotocopia)"/>
   <g transform="translate(-10 10)">
    <path d="M110 40Q210 10 310 40L370 90L410 330L360 340L330 170L330 460L90 460L90 170L60 340L10 330L50 90Z" fill="url(#th-denim)" stroke="#0c1624" stroke-width="4"/>
    <path d="M150 32Q210 56 270 32" fill="none" stroke="${C.oro}" stroke-width="3" stroke-dasharray="5 4"/><path d="M90 440L330 440" stroke="${C.oro}" stroke-width="3" stroke-dasharray="5 4"/>
    <g class="th-toppa"><path d="M120 110L300 100L310 250L112 258Z" fill="${C.nero}" stroke="${C.osso}" stroke-width="3" stroke-dasharray="4 3"/>
     <path d="M150 205L175 140L190 182L212 128L230 182L248 142L272 205" fill="none" stroke="${C.rosso}" stroke-width="7"/>
     <text x="211" y="238" text-anchor="middle" font-family="Metal Mania,serif" font-size="30" fill="${C.osso}">BAY AREA</text>
     <text x="211" y="124" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-weight="600" font-size="11" letter-spacing="2" fill="${C.osso}">THRASH · 1983</text></g>
    <g class="th-toppa th-t2"><circle cx="150" cy="330" r="42" fill="${C.osso}" stroke="${C.nero}" stroke-width="3" stroke-dasharray="4 3"/><path d="M158 296L134 336L152 336L140 366L170 322L152 322Z" fill="${C.rosso}" stroke="${C.nero}" stroke-width="2"/></g>
    <g class="th-toppa th-t3"><path d="M222 300L312 292L316 352L226 358Z" fill="${C.rosso}" stroke="${C.nero}" stroke-width="3" stroke-dasharray="4 3"/><text x="269" y="331" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-weight="600" font-size="14" fill="${C.nero}">EAST BAY</text></g>
    <g class="th-toppa th-t4"><path d="M200 380L250 380L225 425Z" fill="${C.giallo}" stroke="${C.nero}" stroke-width="3" stroke-dasharray="4 3"/><text x="225" y="404" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="800" font-size="18" fill="${C.nero}">!</text></g>
   </g></svg>`,
  amplificatore:()=>`<svg viewBox="0 0 320 320">
   <rect width="320" height="320" fill="${C.rosso}"/>
   <rect x="60" y="36" width="200" height="58" rx="4" fill="${C.nero}"/><rect x="70" y="46" width="180" height="16" fill="${C.oro}"/>
   ${[0,1,2,3,4,5].map(i=>`<circle cx="${86+i*30}" cy="78" r="6" fill="${C.osso}" stroke="${C.nero}"/>`).join('')}
   <rect x="60" y="100" width="200" height="196" rx="4" fill="${C.nero}"/>
   <rect x="70" y="110" width="180" height="176" fill="#1d1b19"/>
   ${[[115,155],[205,155],[115,245],[205,245]].map(([x,y],i)=>`<g class="th-cono th-c${i%2}"><circle cx="${x}" cy="${y}" r="38" fill="#2a2725" stroke="${C.grigio}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="24" fill="#33302d"/><circle cx="${x}" cy="${y}" r="9" fill="${C.nero}"/></g>`).join('')}
  </svg>`,
  skate:()=>`<svg viewBox="0 0 320 320">
   <rect width="320" height="320" fill="${C.osso}"/><rect width="320" height="320" fill="url(#th-fotocopia2)"/>
   <defs><pattern id="th-fotocopia2" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r=".9" fill="${C.nero}" opacity=".3"/></pattern></defs>
   <rect x="0" y="236" width="320" height="84" fill="${C.asfalto}"/>
   <g class="th-salta"><path d="M40 196h240c22 0 30-20 30-20v10c0 14-14 26-30 26H40c-16 0-30-12-30-26v-10s8 20 30 20z" fill="${C.nero}"/>
    <path d="M60 192h200" stroke="${C.rosso}" stroke-width="6"/>
    ${[[84,226],[236,226]].map(([x,y])=>`<rect x="${x-18}" y="${y-18}" width="36" height="8" fill="${C.grigio}"/><g class="th-ruota" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="13" fill="${C.giallo}" stroke="${C.nero}" stroke-width="3"/><line x1="${x-9}" y1="${y}" x2="${x+9}" y2="${y}" stroke="${C.nero}" stroke-width="3"/></g>`).join('')}</g>
  </svg>`,
  autostrada:()=>`<svg viewBox="0 0 320 320">
   <rect width="320" height="320" fill="#f0b35a"/><circle cx="160" cy="150" r="70" fill="${C.rosso}" opacity=".85"/>
   <path d="M0 170h320v150H0z" fill="${C.asfalto}"/><path d="M130 170h60l110 150H20z" fill="#3a3633"/>
   <g class="th-strisce">${[0,1,2,3,4,5].map(i=>`<rect x="${157-i*1.2}" y="${170+i*30}" width="${6+i*2.4}" height="${12+i*4}" fill="${C.osso}"/>`).join('')}</g>
   <g transform="translate(212 74)"><rect x="-4" y="40" width="8" height="70" fill="${C.grigio}"/><path d="M-40 -10h80v54h-80z" fill="#1f5c3a" stroke="${C.osso}" stroke-width="3"/>
    <text y="14" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-weight="600" font-size="20" fill="${C.osso}">101</text><text y="34" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-weight="600" font-size="11" letter-spacing="2" fill="${C.osso}">NORD</text></g>
  </svg>`,
  palco:()=>`<svg viewBox="0 0 320 320">
   <rect width="320" height="320" fill="${C.nero}"/>
   <path d="M160 0L60 260h200z" fill="${C.osso}" opacity=".08"/>
   <rect x="0" y="260" width="320" height="60" fill="#1d1b19"/><path d="M0 260h320" stroke="${C.grigio}" stroke-width="2"/>
   <line x1="160" y1="120" x2="160" y2="258" stroke="${C.grigio}" stroke-width="5"/><path d="M130 260l30-12 30 12" fill="none" stroke="${C.grigio}" stroke-width="5"/>
   <line x1="160" y1="122" x2="196" y2="96" stroke="${C.grigio}" stroke-width="4"/><rect x="190" y="80" width="14" height="28" rx="7" fill="${C.osso}" transform="rotate(54 197 94)"/>
   <path d="M60 300c20-30 70-10 90-30s10-20 40-16" fill="none" stroke="${C.osso}" stroke-width="3" opacity=".6"/><rect x="186" y="246" width="14" height="8" fill="${C.osso}" opacity=".6"/>
  </svg>`};
 FQ.illustrazioni&&FQ.illustrazioni.registra('thrash',T);
})();
