/* Frequenze · FQ.testi: i testi di una storia in un file JSON, separati dall'HTML (pronti per un CMS).
   await FQ.testi('testi.json')   legge il file accanto alla pagina e riempie ogni elemento con data-testo="percorso.nel.json"
   (innerHTML: corsivi, link e <b> restano nel testo). Un capitolo con "voce" dà il nome al suo <section> nella scaletta
   (data-t), quindi FQ.scaletta va chiamato dopo. Restituisce il JSON (FQ.testi.dati), da cui la pagina prende anche i testi
   dei passi della mappa. Se il file non si apre la pagina resta com'è e l'errore va in console.
   Forma del file: {"capitoli":{"<id del section>":{"voce","tk","titolo","sotto","kick","lede",…,"figure":{"<id>":{"titolo","sotto","didascalia"}}}},
                    "passi":{"<id del section>":[{"t","p"}]}} */
(()=>{const FQ=window.FQ=window.FQ||{};
const leggi=(o,p)=>p.split('.').reduce((v,k)=>v==null?v:v[k],o);
FQ.testi=async(url='testi.json')=>{let J;
 try{const r=await fetch(url);if(!r.ok)throw new Error(r.status+' '+url);J=await r.json()}catch(e){console.error('FQ.testi',e);return null}
 document.querySelectorAll('[data-testo]').forEach(n=>{const v=leggi(J,n.dataset.testo);if(typeof v==='string')n.innerHTML=v});
 const C=J.capitoli||{};for(const id in C){const s=document.getElementById(id);if(s&&C[id].voce)s.dataset.t=C[id].voce}
 FQ.testi.dati=J;return J};
})();
