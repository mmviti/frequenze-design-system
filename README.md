# Frequenze · design

La base comune di [Frequenze](https://mmviti.github.io/frequenze/), l'atlante dei generi musicali raccontati con i dati: token, componenti e stili dei generi. Documentazione navigabile: **https://design.frequenze.net/**

Il dominio è impostato dal file `CNAME`. I vecchi indirizzi `mmviti.github.io/frequenze-design-system/…` continuano a funzionare: GitHub Pages li reindirizza (301) allo stesso percorso su `design.frequenze.net`.

| Cartella | Cosa contiene |
| --- | --- |
| `base/v1/` | `frequenze.css` (footer, scaletta, cornice dei grafici, legenda, chip, scheda, tooltip, scrollytelling, telefono) e `frequenze.js` (footer automatico con i link alle pagine legali, statistiche Cloudflare solo su frequenze.net, e helper `FQ`, compresi `FQ.retino` e `FQ.etichette` per i grafici SVG). Uguali a `/comune/` del sito. |
| `base/v1/atlante.*` | Componenti della home dell'atlante: selettore di vista (`.fq-viste`, `FQ.viste`), asse dei decenni (`.fq-asse`, `FQ.asse`), mappamondo (`.fq-globo`, `FQ.globo`, canvas senza librerie), copertina di genere (`.fq-copertina`, `FQ.copertina`), scaffale (`.fq-scaffale`, `FQ.scaffale`), sezioni della home (`.fq-home`) e onde animate (`.fq-onde`, `FQ.onde`). File a parte: le storie non li caricano. |
| `base/v1/home.*` | La home dell'atlante come un solo componente (`FQ.home`): apertura con mappa a tutta pagina e claim in sovrimpressione, regia animata tra Mappa, Linea temporale e Mappamondo, spettro dei generi con manopola dei decenni, banda del decennio con glifi (`FQ.glifo`) e anteprima della storia, «in onda», palinsesto, metodo; tema freddo e caldo (`html[data-fq-tema]`). Prova a tutta pagina: `home.html`. Logo senza fondo: `base/v1/logo/frequenze-logo-trasparente.svg`. |
| `base/v1/tema.js` | Tema freddo/caldo per tutto l'atlante: imposta `html[data-fq-tema]` dalla scelta salvata (`localStorage` `fq-tema`, la stessa della home) e monta la testata comune `FQ.testata` (logo, Freddo/Caldo, Palinsesto, Risorse, Il progetto, Chi sono; stili `.fq-testata` in `frequenze.css`) in `<header data-fq-testata>` o al posto di `.top`. La home la usa da `FQ.home`. Da caricare senza `defer` nel `<head>` delle pagine di servizio. |
| `base/v1/servizi.*` | Servizi comuni delle storie, presi da «Desafinado» e «Mille inverni»: caricamento delle tabelle di frequenze-dati (`FQ.dati`), entrata dei grafici (`FQ.entrata`, `.fq-entra`), audio della scaletta (`FQ.audio`) e capitolo Fonti (`FQ.fonti`). File a parte: le storie già online non li caricano. |
| `base/v1/storia.*` | La matrice delle storie, presa da «Mille inverni»: struttura comune dei capitoli (`storia.css`, `<body class="fq storia">`) e grafici che leggono lo schema a tabelle di frequenze-dati (`FQ.storia(dati)`: dischi per etichetta, calendario, studi, mappa in scrollytelling, fatti datati, perdite, piccoli multipli, picchi in classifica). Storie: l'hardcore di New York, il death metal di Göteborg, il rock psichedelico di San Francisco. |
| `base/v1/font/` | `font.css` e i file woff2 di Big Shoulders Display, Fraunces e IBM Plex Mono, più i font delle pelli che non passano da Google (`black-metal.css`, `nyhc.css`, `goteborg.css` con New Rocker e Chakra Petch, `psichedelia-sf.css` con Shrikhand), ospitati qui al posto di Google Fonts (licenza in `OFL.txt`). |
| `base/v1/pagine/` | `testo.css` (Chi sono, Il progetto) e `archivio.css` (Fonti, Risorse): gli stili delle pagine di servizio dell'atlante. `sintonia.css` + `sintonia.js` (`FQ.sintonia`): la radio da sintonizzare della pagina 404. `cerchi.css` + `cerchi.js` (`FQ.cerchi`): i tre cerchi animati di Chi sono. |
| `pelli/` | Uno stile per genere: colori, serie dei grafici e font. Generati, non modificarli a mano. |
| `tokens/` | `pelli.json` (fonte degli stili), `base.json` (tipo dei dati, spazi, raggi, ombre), `tokens.json` (tutto insieme, generato). |
| `storie/` | Il foglio di stile completo delle storie già online (grunge, punk, nu metal, ska e reggae, thrash, rock and roll), spostato dalle pagine senza modifiche. Ogni storia carica il suo file. `storie/bossa-nova.css` è il primo scritto direttamente qui, per «Desafinado». `storie/nyhc.css` è il primo che contiene solo il carattere del genere sopra la matrice; `storie/nyhc/nyhc.svg` è il marchio NYHC. `storie/goteborg.css` è la pelle del death metal di Göteborg («Due chitarre a nord»), `storie/goteborg/goteborg.svg` il suo marchio. `storie/psichedelia-sf.css` è la pelle del rock psichedelico di San Francisco («Luce liquida»), `storie/psichedelia-sf/illustrazioni.js` (`FQ.psiche`) le sue tavole SVG animate, ferme fuori dallo schermo. |
| `strumenti/genera.py` | Rigenera stili, `tokens.json` e i dati della pagina dopo una modifica a `tokens/*.json`. |
| `index.html` | Il sito di documentazione (GitHub Pages, branch `main`, cartella root). |

## Nuova storia

```html
<link rel="stylesheet" href="https://design.frequenze.net/base/v1/frequenze.css">
<link rel="stylesheet" href="https://design.frequenze.net/pelli/thrash.css">
<script src="https://design.frequenze.net/base/v1/frequenze.js" defer></script>
…
<body class="fq" data-pelle="thrash" data-fq-root="../">
```

Nel codice i nomi tecnici restano `pelli/`, `tokens/pelli.json` e `data-pelle`: le storie online li usano, quindi cambia solo la parola nei testi.

Le storie già online caricano `base/v1/` e il loro file in `storie/`: cambiarli cambia la storia online. Una modifica che cambia l'aspetto va in `base/v2/`.
