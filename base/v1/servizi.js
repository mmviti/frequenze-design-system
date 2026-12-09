/* Frequenze · servizi delle storie (aggiunta in v1). Estratti da «Desafinado» (bossa nova) e «Mille inverni» (black metal),
   che oggi li scrivono ognuna per conto suo. Nessuna storia online carica questo file: le pagine si migrano una alla volta.
   Si carica dopo frequenze.js:
     <script src="https://design.frequenze.net/base/v1/frequenze.js" defer></script>
     <script src="https://design.frequenze.net/base/v1/servizi.js" defer></script>
     <link rel="stylesheet" href="https://design.frequenze.net/base/v1/servizi.css">

   FQ.dati(genere, {url, messaggio})      → Promise di {tabelle, altre}, oppure null se il caricamento fallisce
   FQ.entrata(selettore, {soglia, margine}) → aggiunge .vista quando l'elemento entra in vista, una volta sola
   FQ.audio({dove, passo, intervallo, volume, filtro, nota})  → pulsante «♪ Audio» nella scaletta
   FQ.audio.suona(ac, uscita, frequenza, inizio, durata, volume, forma) → una nota con inviluppo che si spegne
   FQ.fonti(dati, {disc, todo, src, daRighe, extra}) → riempie il blocco Fonti (discordanze, da raccogliere, elenco fonti) */
(()=>{
 const FQ=window.FQ=window.FQ||{};
 const DATI='https://mmviti.github.io/frequenze-dati/v1/';
 const ferma=matchMedia('(prefers-reduced-motion: reduce)');

 /* Dati: le tabelle comuni del genere pubblicate da frequenze-dati (v1/<genere>/tabelle.json).
    data-dati sul body, o {url}, sostituisce l'indirizzo (anteprime locali). Se fallisce scrive il messaggio in ogni .scr. */
 FQ.dati=async(genere,o={})=>{
  const url=o.url||document.body.dataset.dati||DATI+genere+'/tabelle.json';
  try{const r=await fetch(url);if(!r.ok)throw new Error(r.status);return await r.json()}
  catch(err){console.error(err);const m=o.messaggio||'I dati non si sono caricati: ricarica la pagina.';
   document.querySelectorAll('.scr').forEach(s=>{s.innerHTML=`<p class="cap">${m}</p>`});return null}};

 /* Entrata: la classe .vista arriva una volta sola, quando l'elemento entra in vista. L'aspetto lo decide il CSS
    (.fq-entra in servizi.css, o lo stile della storia). Con prefers-reduced-motion tutto è subito visibile. */
 FQ.entrata=(sel='.fq-entra, .entra',o={})=>{
  const ns=[...document.querySelectorAll(sel)];
  if(ferma.matches||!('IntersectionObserver' in window)){ns.forEach(n=>n.classList.add('vista'));return null}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vista');io.unobserve(e.target)}}),
   {threshold:o.soglia??0,rootMargin:o.margine??'0px 0px -10% 0px'});
  ns.forEach(n=>io.observe(n));return io};

 /* Audio: pulsante acceso/spento in fondo alla scaletta (.nav .snd, già in frequenze.css). Parte solo dopo un clic.
    passo(ac, uscita, i) viene chiamato ogni «intervallo» ms con il contatore dei passi: lì la storia suona il suo motivo.
    L'uscita passa da un filtro passa-basso e da un volume basso, gli stessi valori di «Desafinado». */
 FQ.audio=(o={})=>{
  const nav=typeof o.dove==='string'||!o.dove?document.querySelector(o.dove||'#nav'):o.dove;
  const b=document.createElement('button');b.className='snd';b.type='button';b.setAttribute('aria-pressed','false');
  const scritta=on=>{b.textContent=on?`♪ Audio: acceso${o.nota?' ('+o.nota+')':''}`:'♪ Audio: spento';b.setAttribute('aria-pressed',on)};
  scritta(false);if(nav)nav.appendChild(b);
  let ac=null,out=null,tm=null,i=0;
  b.onclick=()=>{if(tm){clearInterval(tm);tm=null;scritta(false);return}
   if(!ac){ac=new AudioContext();const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=o.filtro??1800;
    const g=ac.createGain();g.gain.value=o.volume??.06;lp.connect(g).connect(ac.destination);out=lp}
   if(ac.state==='suspended')ac.resume();
   tm=setInterval(()=>{if(o.passo)o.passo(ac,out,i);i++},o.intervallo??115);scritta(true)};
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&tm)b.click()});
  return b};
 FQ.audio.suona=(ac,out,fr,t,dur,v=.35,forma='triangle')=>{
  const os=ac.createOscillator();os.type=forma;os.frequency.value=fr;const e=ac.createGain();
  e.gain.setValueAtTime(v,t);e.gain.exponentialRampToValueAtTime(.001,t+dur);os.connect(e).connect(out);os.start(t);os.stop(t+dur+.02)};

 /* Fonti: riempie le tre liste del capitolo Fonti dalle tabelle comuni.
    Discordanze: le righe di da_fare con tipo «discordanza»; con daRighe:true anche il campo discordanza di ogni riga delle tabelle.
    extra: altre frasi da aggiungere alle discordanze (per esempio da dati.altre). */
 FQ.fonti=(dati,o={})=>{
  const T=(dati&&dati.tabelle)||dati||{},q=s=>document.querySelector(s);
  const PN=Object.fromEntries((T.persone||[]).map(p=>[p.id,p.nome]));
  const daFare=T.da_fare||[],disc=daFare.filter(d=>d.tipo==='discordanza').map(d=>d.testo);
  if(o.daRighe)Object.entries(T).forEach(([k,rs])=>{if(k!=='da_fare'&&Array.isArray(rs))rs.forEach(r=>{if(r&&r.discordanza)
   disc.push(`${r.titolo||r.testo||r.nome||PN[r.persona]||r.persona||r.id||k}: ${r.discordanza}`)})});
  disc.push(...(o.extra||[]));
  const li=a=>a.map(s=>`<li>${s}</li>`).join(''),d=q(o.disc||'#disc'),t=q(o.todo||'#todo'),s=q(o.src||'#src');
  if(d)d.innerHTML=li(disc);
  if(t)t.innerHTML=li(daFare.filter(x=>x.tipo!=='discordanza'||o.daRighe).map(x=>x.testo));
  if(s)s.innerHTML=(T.fonti||[]).map(f=>`<li><a href="${f.url}" rel="noopener">${f.titolo}</a>${f.editore?' · '+f.editore:''}</li>`).join('')};
})();
