/* Frequenze · base comune v1 · tema e testata dell'atlante.
   Da caricare SENZA defer nel <head> di ogni pagina dell'atlante (home e pagine di servizio), così il tema è giusto dal primo disegno:
     <script src="https://design.frequenze.net/base/v1/tema.js"></script>
   Tema: imposta <html data-fq-tema="freddo|caldo"> dalla scelta salvata (localStorage 'fq-tema'); predefinito freddo.
     FQ.tema() lo legge, FQ.tema('caldo') lo cambia, lo salva e manda l'evento 'fq-tema' (detail = tema) su document.
     Le pagine reagiscono con le variabili sotto :root[data-fq-tema=freddo] (pagine/testo.css, pagine/archivio.css, home.css).
   Testata: lo stesso menu in tutto l'atlante (logo, interruttore Freddo/Caldo, Palinsesto, Risorse, Il progetto, Chi sono).
     FQ.testata(radice) → html della testata (.fq-testata, stili in frequenze.css); FQ.testata.attiva(el) collega interruttore e scorrimento.
     Nelle pagine di servizio la testata si mette da sola dentro <header data-fq-testata></header> (o al posto di .top);
     la radice dei link è <body data-fq-root="../">. La home la usa da FQ.home. Le storie non caricano questo file. */
(function(){
const FQ=window.FQ=window.FQ||{},R=document.documentElement;
const qui=document.currentScript&&document.currentScript.src,BASE=qui?qui.replace(/[^/]*$/,''):'https://design.frequenze.net/base/v1/';
let t='freddo';try{t=localStorage.getItem('fq-tema')||t}catch(e){}
R.dataset.fqTema=t==='caldo'?'caldo':'freddo';
FQ.tema=function(n){if(!n)return R.dataset.fqTema;R.dataset.fqTema=n==='caldo'?'caldo':'freddo';try{localStorage.setItem('fq-tema',R.dataset.fqTema)}catch(e){}
 document.querySelectorAll('.fq-tema-btn').forEach(b=>b.setAttribute('aria-pressed',R.dataset.fqTema==='caldo'));
 document.dispatchEvent(new CustomEvent('fq-tema',{detail:R.dataset.fqTema}));return R.dataset.fqTema};
const VOCI=[['Palinsesto','#palinsesto'],['Risorse','risorse/'],['Il progetto','il-progetto/'],['Chi sono','chi-sono/']];
FQ.testata=function(r){r=r||'';const qua=location.pathname.replace(/\/index\.html$/,'/');
 return '<a class="fq-testata-logo" href="'+(r||'./')+'" aria-label="Frequenze, home"><img src="'+BASE+'logo/frequenze-logo-trasparente.svg" alt="Frequenze" width="250" height="58"></a>'+
  '<nav aria-label="Sezioni"><button class="fq-tema-btn" type="button" aria-label="Tema caldo" aria-pressed="'+(R.dataset.fqTema==='caldo')+'">Freddo<i></i>Caldo</button>'+
  VOCI.map(([n,h])=>'<a href="'+r+h+'"'+(h.endsWith('/')&&qua.endsWith('/'+h)?' aria-current="page"':'')+'>'+n+'</a>').join('')+'</nav>'};
FQ.testata.attiva=function(el){el.classList.add('fq-testata');
 el.querySelector('.fq-tema-btn').addEventListener('click',()=>FQ.tema(R.dataset.fqTema==='caldo'?'freddo':'caldo'));
 const su=()=>el.classList.toggle('su',scrollY>40);addEventListener('scroll',su,{passive:true});su()};
function metti(){/* solo dove la pagina la chiede: <header data-fq-testata> o il vecchio .top. La home la mette da FQ.home */
 let h=document.querySelector('[data-fq-testata]');
 if(!h){const top=document.querySelector('.top');if(!top)return;h=document.createElement('header');top.replaceWith(h)}
 h.innerHTML=FQ.testata(document.body.dataset.fqRoot||'');FQ.testata.attiva(h)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',metti);else metti();
})();
