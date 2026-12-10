/* Frequenze · base comune v1 · tema dell'atlante: freddo (predefinito) o caldo, uguale in tutte le pagine dell'atlante.
   Da caricare SENZA defer nel <head>, così il tema è giusto dal primo disegno:
     <script src="https://design.frequenze.net/base/v1/tema.js"></script>
   Imposta <html data-fq-tema="freddo|caldo"> dalla scelta salvata (localStorage 'fq-tema', la stessa della home),
   e a pagina pronta aggiunge l'interruttore Freddo/Caldo (.fq-tema-btn) in fondo a .top, oppure dentro
   [data-fq-tema-qui], oppure fisso in alto a destra. Le pagine reagiscono con le variabili sotto
   :root[data-fq-tema=freddo] (pagine/testo.css, pagine/archivio.css, home.css). Le storie non lo caricano.
   FQ.tema(t) cambia tema, FQ.tema() lo legge. */
(function(){
const FQ=window.FQ=window.FQ||{},R=document.documentElement;
let t='freddo';try{t=localStorage.getItem('fq-tema')||t}catch(e){}
R.dataset.fqTema=t;
const bottoni=[];
FQ.tema=function(n){if(!n)return R.dataset.fqTema;R.dataset.fqTema=n==='caldo'?'caldo':'freddo';try{localStorage.setItem('fq-tema',R.dataset.fqTema)}catch(e){}
 bottoni.forEach(b=>b.setAttribute('aria-pressed',R.dataset.fqTema==='caldo'));return R.dataset.fqTema};
function metti(){if(document.querySelector('.fqh'))return;/* la home ha il suo interruttore */
 const b=document.createElement('button');b.type='button';b.className='fq-tema-btn';b.setAttribute('aria-label','Tema caldo');b.setAttribute('aria-pressed',R.dataset.fqTema==='caldo');
 b.innerHTML='Freddo<i></i>Caldo';b.addEventListener('click',()=>FQ.tema(R.dataset.fqTema==='caldo'?'freddo':'caldo'));bottoni.push(b);
 const qui=document.querySelector('[data-fq-tema-qui]')||document.querySelector('.top');
 if(qui)qui.appendChild(b);else{b.classList.add('fisso');document.body.appendChild(b)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',metti);else metti();
})();
