"""Gera docs/comparar.html: página única (código e áudio embutidos) com o mesmo trecho em três estilos."""
import base64, json, pathlib, subprocess
R = pathlib.Path(__file__).resolve().parent.parent
subprocess.run("npx esbuild src/estilos.js --bundle --minify --format=iife --target=es2020 --outfile=../docs/_amostras/estilos.js --log-level=error", shell=True, check=True, cwd=R / "video3d")
L = json.loads((R / "docs/data/m02.json").read_text(encoding="utf-8"))["lessons"][0]
mp3 = (R / "docs" / L["audio"]).read_bytes()
Q, S = 144, 0.024  # quadro de MP3: 48 kbps, 24 kHz
assert all(mp3[i * Q:i * Q + 2] == b"\xff\xf3" for i in range(0, len(mp3) // Q, 50))
TR = [(181.1, 193.5), (223.35, 234.1), (329.0, 358.6), (384.47, 396.0)]
som, mapa, u = b"", [], 0.0
for a, b in TR:
    i, j = round(a / S), round(b / S)
    som += mp3[i * Q:j * Q]; mapa.append([round(u, 3), round(i * S, 3), round(j * S, 3)]); u += (j - i) * S
js = (R / "docs/_amostras/estilos.js").read_text(encoding="utf-8").replace("</script", "<\\/script")
legs = [[s["t"], s["h"]] for s in L["segs"] if any(a - 0.5 <= s["t"] < b for a, b in TR)]
html = """<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Três estilos de vídeo</title><style>
:root{color-scheme:light}*{box-sizing:border-box}body{margin:0;background:#eceef2;color:#101c2e;font:16px/1.45 "Segoe UI",Roboto,system-ui,sans-serif}main{max-width:520px;margin:0 auto;padding:16px}
h1{font-size:1.3rem;margin:0 0 4px}p{margin:0 0 12px;color:#4d5a70}.op{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:12px}.op button{min-height:56px;border:1px solid #c3cad6;border-radius:8px;background:#fff;color:#101c2e;font-family:inherit;font-size:.95rem;font-weight:600;line-height:1.2;padding:6px;cursor:pointer}.op button[aria-pressed=true]{background:#101c2e;color:#fff;border-color:#101c2e}
.tit{height:30px;font-weight:700;font-size:1.05rem}#palco{position:relative;width:100%;aspect-ratio:1;border-radius:8px;overflow:hidden;background:#f7f8fa;cursor:pointer}#palco canvas{width:100%;height:100%;display:block}
#leg{min-height:3em;margin:10px 0;text-align:center;color:#101c2e}.c{display:flex;gap:12px;align-items:center}.c button{min-width:118px;min-height:48px;border:0;border-radius:8px;background:#1c4fd6;color:#fff;font-family:inherit;font-size:1rem;font-weight:700;cursor:pointer}.c input{flex:1;min-width:0}button:focus-visible,input:focus-visible{outline:3px solid #7ea2ff;outline-offset:2px}</style></head><body><main>
<h1>Escolha o estilo dos vídeos</h1><p>É o mesmo trecho de um minuto da aula 1 nos três. Toque em assistir e troque de estilo quando quiser.</p>
<div class="op" role="group" aria-label="Estilo"><button data-e="1">1. Gráficos</button><button data-e="2">2. Objetos 3D</button><button data-e="3">3. Pessoas</button></div>
<div class="tit" id="tit"></div><div id="palco"><canvas id="a"></canvas><canvas id="b"></canvas></div><div id="leg"></div>
<div class="c"><button id="bt">Assistir</button><input id="pos" type="range" min="0" max="1000" value="0" aria-label="Posição"></div></main>
<audio id="au" preload="auto" src="data:audio/mpeg;base64,__SOM__"></audio><script>__JS__</script><script>
const $=(q)=>document.querySelector(q),MAPA=__MAPA__,LEG=__LEG__,DUR=__DUR__,au=$('#au');let e=+location.hash.slice(1)||1,cheio=false;
const des=Estilos.monta($('#a'),$('#b'),$('#tit'),{p:384.57,falso:390.6,quad:391.86,fim:396.1});
const aula=(u)=>{let m=MAPA[0];for(const x of MAPA)if(u>=x[0])m=x;return Math.min(m[2]-.02,m[1]+u-m[0]);};
function quadro(){const u=Math.min(DUR,au.currentTime),t=aula(u);try{des(e,t);}catch(x){$('#leg').textContent='Este estilo não abriu neste aparelho.';console.error(x);return;}let l='';for(const s of LEG)if(s[0]<=t+.15)l=s[1];if($('#leg').dataset.l!==l){$('#leg').dataset.l=l;$('#leg').innerHTML=l;}if(!cheio)$('#pos').value=u/DUR*1000;}
let raf;function laco(){quadro();cancelAnimationFrame(raf);if(!au.paused)raf=requestAnimationFrame(laco);}
function troca(n){e=n;document.querySelectorAll('[data-e]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.e===n));quadro();}
const liga=()=>{if(au.paused){if(au.currentTime>=DUR-.2)au.currentTime=0;au.play();}else au.pause();};
document.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>troca(+b.dataset.e));$('#bt').onclick=liga;$('#palco').onclick=liga;
au.onplay=au.onpause=au.onended=()=>{$('#bt').textContent=au.paused?'Assistir':'Pausar';laco();};au.onseeked=quadro;$('#pos').oninput=(v)=>{cheio=true;au.currentTime=v.target.value/1000*DUR;cheio=false;};addEventListener('resize',quadro);troca(e);
</script></body></html>"""
for k, v in {"__SOM__": base64.b64encode(som).decode(), "__MAPA__": json.dumps(mapa), "__LEG__": json.dumps(legs, ensure_ascii=False).replace("</", "<\\/"), "__DUR__": f"{u:.3f}", "__JS__": js}.items():
    html = html.replace(k, v)
out = R / "docs/comparar.html"; out.write_text(html, encoding="utf-8"); print(out.stat().st_size, round(u, 1), mapa)
