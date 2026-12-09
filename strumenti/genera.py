"""Rigenera gli stili dei generi e i token a partire da tokens/pelli.json.

Uso, dalla radice del repository:  python3 strumenti/genera.py
- pelli/<id>.css       uno stile per genere (variabili della base comune)
- tokens/tokens.json   token comuni (tokens/base.json) + pelli, in un file solo
- index.html           aggiorna il blocco di dati tra <!--DATI--> e <!--/DATI-->
"""
import json, pathlib, re

R = pathlib.Path(__file__).resolve().parent.parent
P = json.loads((R / "tokens/pelli.json").read_text())["pelli"]
BASE = json.loads((R / "tokens/base.json").read_text())

# nome del token -> variabile CSS letta da base/v1/frequenze.css
MAP = {"ground": "--paper", "surface": "--surface", "ink": "--ink", "muted": "--grey",
       "hairline": "--hair", "spot": "--spot", "on-spot": "--on-spot"}
# facoltativo: colori della cornice (scaletta, barra del telefono, footer, tooltip)
CORNICE = {"ground": "--cornice", "ink": "--cornice-ink", "grey": "--cornice-grey", "muted": "--cornice-muted",
           "line": "--cornice-line", "hairline": "--cornice-hair", "spot": "--cornice-spot", "on": "--cornice-on"}


def blocco(col, serie):
    v = [f"{MAP[k]}:{c}" for k, c in col.items() if k in MAP]
    v += [f"--series-{i+1}:{c}" for i, c in enumerate(serie)]
    return ";".join(v)


for p in P:
    f, fb = p["font"], p["fallback"]
    css = [f"/* Frequenze · stile «{p['nome']}» ({p['storia']}). Generato da strumenti/genera.py: non modificare a mano. */",
           (f"@import url('../{f['locali']}');" if "locali" in f else
            f"@import url('https://fonts.googleapis.com/css2?family={f['google']}&family=IBM+Plex+Mono:wght@400;600&display=swap');"),
           f"[data-pelle=\"{p['id']}\"]{{{blocco(p['colori'], [s[1] for s in p['serie']])};"
           f"--fq-title:'{f['titolo']}',{fb['titolo']};--fq-text:'{f['testo']}',{fb['testo']}}}"]
    if "cornice" in p:
        v = ";".join(f"{CORNICE[k]}:{x}" for k, x in p["cornice"].items() if k in CORNICE)
        css.append(f"[data-pelle=\"{p['id']}\"]{{{v}}}")
    if "scuro" in p:
        s = p["scuro"]
        css.append(f"[data-pelle=\"{p['id']}\"] .scuro,[data-pelle=\"{p['id']}\"].scuro{{{blocco(s, s['serie'])}}}")
    if "chiaro" in p:
        s = p["chiaro"]
        css.append(f"[data-pelle=\"{p['id']}\"] .chiaro,[data-pelle=\"{p['id']}\"].chiaro{{{blocco(s, s['serie'])}}}")
    (R / f"pelli/{p['id']}.css").write_text("\n".join(css) + "\n")

tok = dict(BASE)
tok["pelli"] = P
tok["mappa-variabili"] = MAP
tok["mappa-cornice"] = CORNICE
(R / "tokens/tokens.json").write_text(json.dumps(tok, ensure_ascii=False, indent=1) + "\n")

idx = R / "index.html"
h = idx.read_text()
dati = json.dumps({"pelli": P, "base": BASE}, ensure_ascii=False)
h = re.sub(r"<!--DATI-->.*?<!--/DATI-->",
           lambda m: f'<!--DATI--><script id="dati" type="application/json">{dati}</script><!--/DATI-->', h, flags=re.S)
idx.write_text(h)
print(f"{len(P)} stili generati")
