/* Frequenze · illustrazioni della storia «Desafinado» (bossa nova, Rio de Janeiro 1956–1967). Parte della pelle «bossa-nova».
   Disegnate per Frequenze nel codice, nello stile delle copertine Elenco: pochi colori piatti, il nero del retino, il rosso
   del violão. Nessuna copertina vera, nessuna persona reale.
   Uso (motore comune base/v1/illustrazioni.js):
     <figure class="illustrazione tavola" data-tavola="violao" aria-hidden="true"></figure>
   Tavole: copertina (apertura, 4:5: Copacabana al tramonto, Pão de Açúcar, palma, banquinho e violão), violao (le corde vibrano),
   onde (il calçadão che scorre e il mare), bondinho (la funivia del Pão de Açúcar che sale), lua (ferma: la luna sul mare, per le perdite).
   Animazioni in storie/bossa-nova.css (classi bn-*): lente, solo transform e opacity. */
(()=>{const FQ=window.FQ=window.FQ||{};
 const C={sabbia:'#f6ecd8',nero:'#1c1a16',rosso:'#b8361a',oro:'#ffe2a8',pesca:'#f0a064',corallo:'#e4704c',mare:'#2f6577',notte:'#0d2d3a',morro:'#6a3b4c',morro2:'#8a4f5c'};
 const calcadao=(id)=>`<pattern id="${id}" width="64" height="20" patternUnits="userSpaceOnUse"><rect width="64" height="20" fill="${C.sabbia}"/><path d="M0 11C8 3 24 3 32 11S56 19 64 11V20H0Z" fill="${C.nero}"/></pattern>`;
 const retino=(id)=>`<pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="3" cy="3" r="1.4" fill="${C.nero}"/></pattern>`;
 const cassa='M215 150c32-2 52 22 48 52-3 20-16 30-12 46 5 20 30 34 26 66-4 34-40 52-82 50-44-2-76-24-76-60 0-28 22-40 26-60 4-18-14-30-10-52 5-28 40-44 80-42z';
 const T={
  copertina:()=>`<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
   <defs>
    <linearGradient id="bn-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7d79a"/><stop offset=".55" stop-color="#f0a064"/><stop offset="1" stop-color="#e4704c"/></linearGradient>
    <linearGradient id="bn-mare" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6577"/><stop offset="1" stop-color="#0d2d3a"/></linearGradient>
    <pattern id="bn-calcadao" width="64" height="20" patternUnits="userSpaceOnUse"><rect width="64" height="20" fill="#f6ecd8"/><path d="M0 11C8 3 24 3 32 11S56 19 64 11V20H0Z" fill="#1c1a16"/></pattern>
    <pattern id="bn-retino" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="3" cy="3" r="1.4" fill="#1c1a16"/></pattern>
   </defs>
   <rect width="400" height="330" fill="url(#bn-cielo)"/>
   <circle class="bn-sole" cx="262" cy="268" r="58" fill="#ffe2a8" opacity=".9"/>
   <!-- Morro da Urca e Pão de Açúcar -->
   <path d="M120 330C140 290 170 282 190 300C200 270 214 262 228 300L236 330Z" fill="#8a4f5c" opacity=".55"/>
   <path d="M210 330C232 310 250 230 280 190C300 168 322 176 332 214C344 262 352 300 376 330Z" fill="#6a3b4c"/>
   <path d="M0 330C30 316 60 312 96 322L120 330Z" fill="#6a3b4c" opacity=".7"/>
   <rect y="328" width="400" height="92" fill="url(#bn-mare)"/>
   <g stroke="#ffe2a8" stroke-linecap="round" class="bn-riflesso"><line x1="232" y1="342" x2="292" y2="342" stroke-width="3"/><line x1="244" y1="356" x2="282" y2="356" stroke-width="2.5"/><line x1="252" y1="370" x2="274" y2="370" stroke-width="2"/><line x1="258" y1="384" x2="268" y2="384" stroke-width="1.5"/></g>
   <g class="bn-scorri"><rect x="-128" y="410" width="656" height="90" fill="url(#bn-calcadao)"/></g>
   <!-- palma -->
   <g fill="#1c1a16"><path d="M64 470C58 400 70 330 96 262L102 264C80 330 72 400 78 470Z"/>
    <path d="M98 262C70 236 40 238 18 256C46 244 70 248 96 268Z"/><path d="M98 262C92 228 70 210 44 208C68 220 82 238 94 266Z"/>
    <path d="M98 262C120 230 150 226 176 236C150 236 128 246 102 268Z"/><path d="M98 262C130 252 160 266 172 290C152 272 128 268 100 268Z"/>
    <path d="M98 262C80 268 60 288 56 312C70 292 84 280 100 270Z"/><path d="M98 262C104 238 122 222 140 214C124 230 110 246 102 266Z"/></g>
   <!-- banquinho e violão -->
   <g transform="translate(150 300) scale(.55)">
    <g stroke="#1c1a16" stroke-width="7" stroke-linecap="round"><line x1="120" y1="330" x2="100" y2="392"/><line x1="280" y1="330" x2="300" y2="392"/><line x1="200" y1="334" x2="200" y2="392"/></g>
    <rect x="96" y="318" width="208" height="16" rx="3" fill="#1c1a16"/>
    <g transform="rotate(-28 200 230)">
     <rect x="190" y="20" width="22" height="160" fill="#1c1a16"/><path d="M186 0h30l-2 30h-26z" fill="#1c1a16"/>
     <path d="M215 150c32-2 52 22 48 52-3 20-16 30-12 46 5 20 30 34 26 66-4 34-40 52-82 50-44-2-76-24-76-60 0-28 22-40 26-60 4-18-14-30-10-52 5-28 40-44 80-42z" fill="#b8361a" stroke="#1c1a16" stroke-width="5"/>
     <path d="M215 150c32-2 52 22 48 52-3 20-16 30-12 46 5 20 30 34 26 66-4 34-40 52-82 50-44-2-76-24-76-60 0-28 22-40 26-60 4-18-14-30-10-52 5-28 40-44 80-42z" fill="url(#bn-retino)" opacity=".35"/>
     <circle cx="201" cy="250" r="24" fill="#1c1a16"/><rect x="178" y="306" width="46" height="9" fill="#1c1a16"/>
     <g stroke="#f6ecd8" stroke-width="1.2"><line x1="196" y1="20" x2="196" y2="310"/><line x1="201" y1="20" x2="201" y2="310"/><line x1="206" y1="20" x2="206" y2="310"/></g>
    </g>
   </g>
  </svg>`,
  violao:()=>`<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice"><defs>${retino('bn-r2')}</defs>
   <rect width="400" height="400" fill="${C.sabbia}"/><circle cx="300" cy="96" r="54" fill="${C.oro}"/><rect y="300" width="400" height="100" fill="${C.pesca}" opacity=".35"/>
   <g transform="translate(40 -10) scale(.82) rotate(-28 200 230)">
    <rect x="190" y="20" width="22" height="160" fill="${C.nero}"/><path d="M186 0h30l-2 30h-26z" fill="${C.nero}"/>
    <path d="${cassa}" fill="${C.rosso}" stroke="${C.nero}" stroke-width="5"/><path d="${cassa}" fill="url(#bn-r2)" opacity=".35"/>
    <circle cx="201" cy="250" r="24" fill="${C.nero}"/><rect x="178" y="306" width="46" height="9" fill="${C.nero}"/>
    <g stroke="${C.sabbia}" stroke-width="1.4"><line class="bn-corda" x1="196" y1="20" x2="196" y2="310"/><line class="bn-corda bn-c2" x1="201" y1="20" x2="201" y2="310"/><line class="bn-corda bn-c3" x1="206" y1="20" x2="206" y2="310"/></g>
   </g>
   <g fill="${C.nero}" class="bn-note"><circle cx="300" cy="230" r="7"/><rect x="305" y="196" width="3" height="36"/><circle cx="336" cy="210" r="6"/><rect x="340" y="180" width="3" height="32"/></g></svg>`,
  onde:()=>`<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice"><defs>${calcadao('bn-c3')}<linearGradient id="bn-m3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.mare}"/><stop offset="1" stop-color="${C.notte}"/></linearGradient></defs>
   <rect width="400" height="170" fill="${C.oro}"/><circle cx="120" cy="150" r="40" fill="${C.pesca}"/>
   <rect y="150" width="400" height="110" fill="url(#bn-m3)"/>
   <g class="bn-onda" fill="none" stroke="${C.sabbia}" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M-40 190Q-20 180 0 190T40 190T80 190T120 190T160 190T200 190T240 190T280 190T320 190T360 190T400 190T440 190"/><path d="M-40 222Q-20 212 0 222T40 222T80 222T120 222T160 222T200 222T240 222T280 222T320 222T360 222T400 222T440 222" opacity=".6"/></g>
   <path d="M0 260Q100 248 200 258T400 254V280H0Z" fill="${C.sabbia}"/>
   <g class="bn-scorri"><rect x="-128" y="276" width="656" height="124" fill="url(#bn-c3)"/></g></svg>`,
  bondinho:()=>`<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="bn-c4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7d79a"/><stop offset=".6" stop-color="${C.pesca}"/><stop offset="1" stop-color="${C.corallo}"/></linearGradient></defs>
   <rect width="400" height="400" fill="url(#bn-c4)"/>
   <path d="M20 330C50 290 80 280 110 296C122 262 140 254 156 300L170 330Z" fill="${C.morro2}"/>
   <path d="M200 330C230 300 250 200 286 160C306 138 330 146 340 190C352 250 360 296 390 330Z" fill="${C.morro}"/>
   <path d="M136 268L300 150" stroke="${C.nero}" stroke-width="1.5"/>
   <g class="bn-sale"><line x1="0" y1="0" x2="0" y2="8" stroke="${C.nero}" stroke-width="2"/><rect x="-13" y="8" width="26" height="18" rx="3" fill="${C.rosso}" stroke="${C.nero}" stroke-width="2"/><rect x="-8" y="12" width="16" height="7" fill="${C.oro}"/></g>
   <rect y="328" width="400" height="72" fill="${C.mare}"/><g stroke="${C.oro}" stroke-linecap="round" class="bn-riflesso"><line x1="60" y1="346" x2="120" y2="346" stroke-width="3"/><line x1="76" y1="362" x2="104" y2="362" stroke-width="2"/></g></svg>`,
  lua:()=>`<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice"><rect width="400" height="400" fill="${C.notte}"/>
   <circle cx="200" cy="150" r="46" fill="${C.sabbia}"/><circle cx="218" cy="138" r="44" fill="${C.notte}"/>
   <rect y="250" width="400" height="150" fill="#0a2430"/><path d="M100 250Q200 236 300 250" stroke="${C.sabbia}" stroke-width="1" fill="none" opacity=".5"/>
   <g stroke="${C.sabbia}" stroke-linecap="round" opacity=".5"><line x1="176" y1="274" x2="214" y2="274" stroke-width="2"/><line x1="186" y1="290" x2="206" y2="290" stroke-width="1.5"/><line x1="192" y1="306" x2="200" y2="306" stroke-width="1"/></g></svg>`
 };
 FQ.illustrazioni.registra('bossa-nova',T);
})();
