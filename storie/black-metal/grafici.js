/* Frequenze · grafici propri della storia «Mille inverni» (black metal norvegese). Usano gli aiuti della matrice (S = FQ.storia(dati)).
   Leggono la parte «altre» dei dati: altre.incendi.elenco e altre.processi.
   FQ.blackMetal.chiese(S, svg, card, controlli, titolo)   gli incendi di chiese 1992–1996, in due corsie per legame con la scena
   FQ.blackMetal.processi(S, svg, card)                   le pene dei processi, una barra per persona */
(()=>{const FQ=window.FQ=window.FQ||{},B=FQ.blackMetal=FQ.blackMetal||{};
 B.chiese=(S,svg,card,ctl,titolo)=>{const {el,tx}=FQ,E=S.A.incendi.elenco.map(c=>{const m=String(c.data).match(/(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/);let y=+m[1]+((+m[2]||4)-1)/12+((+m[3]||15)-1)/365,appr=!m[3];
   if(/Pasqua/.test(c.data))y=1992+(4-1)/12+18/365;if(/\/10/.test(c.data))y=1992+8.5/12;
   return Object.assign({},c,{y,appr,scena:c.legame==='black metal',esito:/distrutta|danneggiata/.test(c.esito)?'d':'t',esitoT:c.esito})});
  const W=900,H=270,x0=170,x=v=>x0+(v-1992)/(1996-1992)*(W-x0-40),lanes={true:85,false:185};let filtro='tutte';
  const draw=()=>{svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML='';const ax=el('g',{class:'ax'},svg),gr=el('g',{class:'grid'},svg);
   for(let v=1992;v<=1996;v++){el('line',{x1:x(v),x2:x(v),y1:30,y2:H-30},gr);tx(ax,x(v),H-12,v,{'text-anchor':'middle'})}
   el('rect',{x:x(1992.43),y:30,width:x(1992.98)-x(1992.43),height:H-60,fill:'var(--spot)',opacity:.1},svg);
   tx(svg,x0-12,lanes.true+4,'Legame con la scena',{'text-anchor':'end','font-weight':600});tx(svg,x0-12,lanes.false+4,'Legame non indicato',{'text-anchor':'end','font-weight':600});tx(svg,x0-12,lanes.false+18,'o altri autori',{'text-anchor':'end',fill:'var(--grey)'});
   const posti=[];E.sort((a,b)=>a.y-b.y).forEach(c=>{const X=x(c.y);let Y=lanes[c.scena];for(const o of [0,-17,17,-34,34]){if(posti.every(([px,py])=>Math.hypot(px-X,py-(lanes[c.scena]+o))>15)){Y=lanes[c.scena]+o;break}}posti.push([X,Y]);
    const on=filtro==='tutte'||(filtro==='scena')===c.scena,g=el('g',{class:'hit'+(on?'':' dim'),tabindex:0},svg);
    el('circle',{cx:X,cy:Y,r:7,fill:c.esito==='d'?'var(--spot)':'var(--surface)',stroke:'var(--spot)','stroke-width':2,'stroke-dasharray':c.appr?'3 2':null},g);
    if(/vigile/.test(c.esitoT))tx(g,X+12,Y+4,'✕ morto un vigile del fuoco',{class:'halo','font-size':10.5});
    const s=`<b>${c.chiesa}</b> · ${c.comune} · ${c.data}<br>Esito: ${c.esitoT} · Legame: ${c.legame}<br>Condanne: ${c.condanne||'nessuna indicata'}${c.discordanza?'<br>Discordanza: '+c.discordanza:''}`;FQ.hov(g,s);g.onclick=()=>{card.innerHTML=s}});
   const nS=E.filter(c=>c.scena).length;if(titolo)titolo.textContent=filtro==='scena'?`${nS} chiese legate alla scena dalla fonte, tutte nel 1992`:filtro==='altri'?`${E.length-nS} casi senza un legame indicato`:'Undici chiese nel 1992'};
  [['tutte','Tutte'],['scena','Legame con la scena'],['altri','Senza legame indicato']].forEach(([k,l],i)=>S.chip(ctl,l,i===0,()=>{filtro=k;draw()}));draw()};
 B.processi=(S,svg,card)=>{const {el,tx}=FQ,mesiPena=p=>!p?null:/anni/.test(p)?parseInt(p)*12:/mesi/.test(p)?parseInt(p):null;
  const R=S.A.processi.map(p=>Object.assign({},p,{m:mesiPena(p.pena)})),W=900,rh=46,x0=230,H=30+R.length*rh+30,x=v=>x0+v/(21*12)*(W-x0-120);
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML='';const ax=el('g',{class:'ax'},svg),gr=el('g',{class:'grid'},svg);
  [0,5,10,15,20].forEach(v=>{el('line',{x1:x(v*12),x2:x(v*12),y1:20,y2:H-30},gr);tx(ax,x(v*12),H-12,v+' anni',{'text-anchor':'middle'})});
  R.forEach((p,i)=>{const y=30+i*rh,g=el('g',{class:'hit',tabindex:0},svg);tx(svg,x0-12,y+18,p.persona,{'text-anchor':'end','font-weight':600});
   if(p.m)el('rect',{x:x0,y:y+4,width:x(p.m)-x0,height:20,fill:'var(--ink)',opacity:.85},g);else el('rect',{x:x0,y:y+4,width:x(12)-x0,height:20,fill:'none',stroke:'var(--grey)','stroke-dasharray':'4 3'},g);
   tx(g,(p.m?x(p.m):x(12))+8,y+18,p.m?p.pena:'pena non indicata',{fill:p.m?null:'var(--grey)'});
   const s=`<b>${p.persona}</b> · ${p.sentenza||'data non indicata'}<br>Pena: ${p.pena||'non indicata'} · Capi: ${p.capi}${p.esito?'<br>'+p.esito:''}${p.discordanza?'<br>Discordanza: '+p.discordanza:''}`;FQ.hov(g,s);g.onclick=()=>{card.innerHTML=s}})};
})();
