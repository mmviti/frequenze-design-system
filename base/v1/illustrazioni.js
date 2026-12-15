/* Frequenze · illustrazioni delle storie (aggiunta in v1). Il motore è comune, i disegni sono della pelle di ogni genere.
   Ogni genere registra le sue tavole in storie/<genere>/illustrazioni.js; la pagina le chiede con un segnaposto:
     <figure class="illustrazione tavola" data-tavola="fiordo" aria-hidden="true"><figcaption>…</figcaption></figure>
     <script src="https://design.frequenze.net/base/v1/illustrazioni.js" defer></script>
     <script src="https://design.frequenze.net/storie/<genere>/illustrazioni.js" defer></script>
   FQ.illustrazioni.registra(genere, {nome:()=>'<svg …>'})   nel file del genere: tavola disegnata nel codice
   FQ.illustrazioni.registra(genere, {nome:'https://…/tavole/nome.svg'})   tavola d'autore in un file SVG (strumenti/tavole.py):
     si scarica solo quando la figura si avvicina allo schermo e si inserisce nella pagina, così le sue parti si animano in CSS
   FQ.illustrazioni(radice?, genere?)                         riempie ogni [data-tavola] con le tavole del genere del [data-pelle] più vicino
                                                              (di solito <body data-pelle>; nelle Risorse il blocco di ogni storia)
   Nel capitolo la tavola è il primo figlio del .ch: a destra della testata sul computer, sopra il testo sul telefono (base/v1/storia.css).
   Animazioni solo in CSS (transform e opacity) nello stile del genere: fuori dallo schermo la tavola prende .ferma e si ferma,
   con «riduci movimento» non parte. Nessuna immagine da scaricare, nessun filtro di sfocatura.
   «Luce liquida» usa ancora FQ.psiche (storie/psichedelia-sf/illustrazioni.js) per le tavole disegnate nel codice
   e FQ.illustrazioni per le cinque tavole d'autore (storie/psichedelia-sf/tavole/). */
(()=>{const FQ=window.FQ=window.FQ||{},R={};
 FQ.illustrazioni=(radice=document,genere)=>{const tav=[...radice.querySelectorAll('[data-tavola]')];
  const file=[];
  tav.forEach(el=>{const g=genere||(el.closest('[data-pelle]')||document.body).dataset.pelle,fn=(R[g]||{})[el.dataset.tavola];if(!fn||el.querySelector('svg'))return;if(typeof fn==='string')file.push([el,fn]);else el.insertAdjacentHTML('afterbegin',fn())});
  const carica=([el,src])=>fetch(src).then(r=>r.ok?r.text():'').then(t=>{t=t.slice(t.indexOf('<svg'));if(t.startsWith('<svg')&&!el.querySelector('svg'))el.insertAdjacentHTML('afterbegin',t)}).catch(()=>{});
  if('IntersectionObserver' in window){const vicino=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;vicino.unobserve(e.target);carica(file.find(f=>f[0]===e.target))}),{rootMargin:'600px'});file.forEach(f=>vicino.observe(f[0]))}
  else file.forEach(carica);
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('ferma',!e.isIntersecting)),{rootMargin:'80px'});tav.forEach(el=>{el.classList.add('ferma');io.observe(el)})}
  return tav};
 FQ.illustrazioni.registra=(genere,tavole)=>{R[genere]=Object.assign(R[genere]||{},tavole)};
 FQ.illustrazioni.tavole=genere=>Object.keys(R[genere]||{});
 /* <script src="…/illustrazioni.js" data-auto defer>: riempie la pagina da solo a DOMContentLoaded (es. Risorse) */
 const s=document.currentScript;if(s&&s.hasAttribute('data-auto'))document.addEventListener('DOMContentLoaded',()=>FQ.illustrazioni());
})();
