/* Frequenze · sintonia (aggiunto in v1): la radio da sintonizzare della pagina 404. Va con sintonia.css.
   FQ.sintonia(el, {stazioni:[{f, citta, nome, genere, href, c}], da, a, inizio, rumore, radice})
   el: contenitore vuoto con classe fq-sin-radio. rumore: <canvas class="fq-sin-rumore"> (facoltativo).
   radice: l'elemento .fq-sin (riceve --rumore e la classe «disturbo» quando il segnale è debole).
   Si gira con la scala (trascina, frecce, rotella), con la manopola o con «Cerca».
   Vicino a una stazione la statica cala; agganciata, compare la scheda con il link (anche con Invio).
   L'audio (fruscio sintetico, niente musica) parte solo se lo si accende. */
(function(){
 const FQ=window.FQ=window.FQ||{};
 FQ.sintonia=(el,o={})=>{
  const st=(o.stazioni||[]).slice().sort((a,b)=>a.f-b.f),da=o.da??87.5,a=o.a??108,radice=o.radice||el.closest('.fq-sin')||document.body;
  const quiete=matchMedia('(prefers-reduced-motion: reduce)').matches,P=f=>(f-da)/(a-da),fmt=f=>f.toFixed(1).replace('.',',');
  const NS='http://www.w3.org/2000/svg';
  let f=o.inizio??da+(a-da)*.42,agg=null,audio=null,corsa=null;
  el.innerHTML=`<div class="fq-sin-scala"><svg aria-hidden="true"></svg><div class="fq-sin-ago"></div>
   <input type="range" min="${da}" max="${a}" step="0.1" aria-label="Frequenza in MHz"></div>
   <div class="fq-sin-dati"><div class="fq-sin-mhz" aria-hidden="true"></div>
    <div><div style="margin-bottom:4px">SEGNALE</div><div class="fq-sin-barre" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></div>
    <div class="fq-sin-comandi"><button type="button" data-k="cerca">Cerca ▸▸</button><button type="button" data-k="audio" aria-pressed="false">Audio</button></div></div>
   <div class="fq-sin-manopola" role="presentation" title="Gira la manopola"></div>
   <div class="fq-sin-stazione" aria-live="polite"></div>`;
  const q=s=>el.querySelector(s),svg=q('svg'),ago=q('.fq-sin-ago'),inp=q('input'),mhz=q('.fq-sin-mhz'),barre=[...el.querySelectorAll('.fq-sin-barre i')],
   man=q('.fq-sin-manopola'),box=q('.fq-sin-stazione'),bAud=q('[data-k=audio]');
  /* la scala: tacche ogni 0,5 MHz, numeri ogni 2, città delle stazioni come sulle radio di una volta */
  const H=96;let cit=[];
  const mk=(t,at,txt)=>{const e=document.createElementNS(NS,t);for(const k in at)e.setAttribute(k,at[k]);if(txt!=null)e.textContent=txt;svg.appendChild(e);return e};
  const scala=()=>{const W=svg.getBoundingClientRect().width||1000;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML='';const fitto=W<560;
   for(let v=Math.ceil(da*2)/2;v<=a+1e-6;v+=.5){const x=P(v)*W,big=Math.abs(v%2)<1e-6;mk('line',{x1:x,x2:x,y1:H-(big?26:14),y2:H,stroke:big?'#8d8574':'#3d3830','stroke-width':big?1.5:1});
    if(big&&(!fitto||Math.abs(v%4)<1e-6))mk('text',{x,y:H-30,'text-anchor':x>W-20?'end':x<20?'start':'middle'},v)}
   cit=st.map((s,i)=>{const x=P(s.f)*W;const r=fitto?i%3:i%2*2;mk('line',{x1:x,x2:x,y1:[22,38,46][r]+4,y2:H-34,stroke:s.c,'stroke-width':2,'stroke-dasharray':'2 3'});
    return mk('text',{x,y:fitto?[16,32,48][r]:[20,0,40][r],'text-anchor':'middle',class:'citta',style:`--c:${s.c}`},s.citta)});
   if(agg!==undefined)cit.forEach((t,i)=>t.classList.toggle('on',st[i]===agg))};
  scala();addEventListener('resize',scala);
  /* statica */
  const cv=o.rumore,cx=cv&&cv.getContext('2d');let amp=1,img=null,t0=0;
  const misura=()=>{if(!cv)return;cv.width=Math.ceil(innerWidth/3);cv.height=Math.ceil(innerHeight/3);img=cx.createImageData(cv.width,cv.height)};
  const disegna=t=>{if(!cv)return;if(!quiete)requestAnimationFrame(disegna);if(t-t0<33&&!quiete)return;t0=t;
   const d=img.data,w=cv.width,h=cv.height,tear=Math.random()<.25*amp?Math.random()*h|0:-1;
   for(let y=0;y<h;y++){const strappo=Math.abs(y-tear)<2;for(let x=0;x<w;x++){const i=(y*w+x)*4,v=strappo?230:Math.random()*255*(.35+.65*amp);d[i]=v;d[i+1]=v*.96;d[i+2]=v*.88;d[i+3]=255}}
   cx.putImageData(img,0,0)};
  if(cv){misura();addEventListener('resize',misura);requestAnimationFrame(disegna)}
  /* fruscio */
  const accendi=()=>{const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;const c=new C(),n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),ch=b.getChannelData(0);
   for(let i=0;i<n;i++)ch[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=b;s.loop=true;const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1800;bp.Q.value=.6;
   const g=c.createGain();g.gain.value=0;s.connect(bp).connect(g).connect(c.destination);s.start();return{c,g}};
  const blip=()=>{if(!audio)return;const c=audio.c,os=c.createOscillator(),g=c.createGain();os.frequency.value=880;g.gain.setValueAtTime(.06,c.currentTime);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.18);os.connect(g).connect(c.destination);os.start();os.stop(c.currentTime+.2)};
  /* stato */
  const vai=(v,manuale)=>{f=Math.min(a,Math.max(da,Math.round(v*10)/10));inp.value=f;ago.style.setProperty('--p',P(f));man.style.setProperty('--giro',(P(f)*540-270)+'deg');
   mhz.innerHTML=`${fmt(f)}<small>MHz</small>`;inp.setAttribute('aria-valuetext',fmt(f)+' MHz');
   let best=null,dist=9;st.forEach(s=>{const d=Math.abs(s.f-f);if(d<dist){dist=d;best=s}});
   const s=Math.max(0,1-dist/1.1);amp=1-s;radice.style.setProperty('--rumore',(.1+.6*amp).toFixed(2));radice.classList.toggle('disturbo',s<.25);
   barre.forEach((b,i)=>b.classList.toggle('on',s>i/5+.05));
   if(audio)audio.g.gain.setTargetAtTime(.22*Math.pow(amp,1.4),audio.c.currentTime,.03);
   cit.forEach((t,i)=>t.classList.toggle('on',st[i]===best&&dist<=.2));
   const nuovo=dist<=.2?best:null;if(nuovo!==agg){agg=nuovo;mostra();if(agg)blip()}
   if(manuale&&corsa){cancelAnimationFrame(corsa);corsa=null}};
  const mostra=()=>{box.classList.remove('on');void box.offsetWidth;
   if(!agg){box.style.removeProperty('--c');box.innerHTML='<p class="vuoto">Solo rumore. Gira la manopola o premi «Cerca»: sulla scala ci sono le città dove sono nati i generi.</p>';return}
   box.style.setProperty('--c',agg.c);box.classList.add('on');
   box.innerHTML=`<span class="stamp">In onda · ${fmt(agg.f)}</span><div><b>${agg.nome}</b><span>${agg.genere}</span></div><a class="vai" href="${agg.href}">Sintonizzati →</a>`};
  inp.addEventListener('input',()=>vai(+inp.value,true));
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&agg)location.href=agg.href});
  const ruota=e=>{e.preventDefault();vai(f+(e.deltaY>0?.1:-.1)*(Math.abs(e.deltaY)>50?2:1),true)};
  q('.fq-sin-scala').addEventListener('wheel',ruota,{passive:false});man.addEventListener('wheel',ruota,{passive:false});
  /* manopola: trascina in cerchio */
  let ang=null;const angolo=e=>{const r=man.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)};
  man.addEventListener('pointerdown',e=>{ang=angolo(e);man.setPointerCapture(e.pointerId);man.style.cursor='grabbing'});
  man.addEventListener('pointermove',e=>{if(ang==null)return;let n=angolo(e),d=n-ang;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;ang=n;vai(f+d/(2*Math.PI)*(a-da)*.66,true)});
  man.addEventListener('pointerup',()=>{ang=null;man.style.cursor=''});
  /* cerca: scorre fino alla prossima stazione */
  q('[data-k=cerca]').addEventListener('click',()=>{if(corsa)cancelAnimationFrame(corsa);const dopo=st.find(s=>s.f>f+.15)||st[0],da0=f,dest=dopo.f,t1=performance.now(),dur=quiete?0:1100;
   const giro=dest<da0?(a-da0)+(dest-da):dest-da0;
   const passo=t=>{const k=dur?Math.min(1,(t-t1)/dur):1,e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;let v=da0+giro*e;if(v>a)v-=a-da;vai(v);corsa=k<1?requestAnimationFrame(passo):null};corsa=requestAnimationFrame(passo)});
  bAud.addEventListener('click',()=>{const on=bAud.getAttribute('aria-pressed')!=='true';bAud.setAttribute('aria-pressed',on);
   if(on){audio=audio||accendi();audio&&audio.c.resume();vai(f)}else if(audio){audio.g.gain.setTargetAtTime(0,audio.c.currentTime,.03);audio.c.suspend()}});
  mostra();vai(f);
  return {vai:v=>vai(v,true),get frequenza(){return f}};
 };
})();
