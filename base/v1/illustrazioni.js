/* Frequenze · illustrazioni delle storie (aggiunta in v1). Il motore è comune, i disegni sono della pelle di ogni genere.
   Ogni genere registra le sue tavole in storie/<genere>/illustrazioni.js; la pagina le chiede con un segnaposto:
     <figure class="illustrazione tavola" data-tavola="fiordo" aria-hidden="true"><figcaption>…</figcaption></figure>
     <script src="https://design.frequenze.net/base/v1/illustrazioni.js" defer></script>
     <script src="https://design.frequenze.net/storie/<genere>/illustrazioni.js" defer></script>
   FQ.illustrazioni.registra(genere, {nome:()=>'<svg …>'})   nel file del genere
   FQ.illustrazioni(radice?)                                  riempie ogni [data-tavola] con le tavole del genere di <body data-pelle>
   Nel capitolo la tavola è il primo figlio del .ch: a destra della testata sul computer, sopra il testo sul telefono (base/v1/storia.css).
   Animazioni solo in CSS (transform e opacity) nello stile del genere: fuori dallo schermo la tavola prende .ferma e si ferma,
   con «riduci movimento» non parte. Nessuna immagine da scaricare, nessun filtro di sfocatura.
   «Luce liquida» usa ancora FQ.psiche (storie/psichedelia-sf/illustrazioni.js), che funziona allo stesso modo. */
(()=>{const FQ=window.FQ=window.FQ||{},R={};
 FQ.illustrazioni=(radice=document,genere=document.body.dataset.pelle)=>{const T=R[genere]||{},tav=[...radice.querySelectorAll('[data-tavola]')];
  tav.forEach(el=>{const fn=T[el.dataset.tavola];if(!fn||el.querySelector('svg'))return;el.insertAdjacentHTML('afterbegin',fn())});
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('ferma',!e.isIntersecting)),{rootMargin:'80px'});tav.forEach(el=>{el.classList.add('ferma');io.observe(el)})}
  return tav};
 FQ.illustrazioni.registra=(genere,tavole)=>{R[genere]=Object.assign(R[genere]||{},tavole)};
 FQ.illustrazioni.tavole=genere=>Object.keys(R[genere]||{});
})();
