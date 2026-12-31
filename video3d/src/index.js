// Motor do vídeo 3D. Usa o relógio do áudio da aula: cada cena é uma função do tempo,
// então pausar, voltar e avançar funcionam sempre. As marcas {nome} do texto dão os tempos.
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { THREE, clamp, mix, suave, chaoStudio } from './lib.js';
import quadro from './quadro.js';
import m0201 from './m02-01.js';

const AULAS = { 'm02-01-o-caminho-de-um-token': m0201 };

let R = null; // renderizador único (o navegador limita quantos podem existir)
function render() {
  if (R) return R;
  const r = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'default' });
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.02;
  r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const pm = new THREE.PMREMGenerator(r);
  R = { r, env: pm.fromScene(new RoomEnvironment(), 0.04).texture };
  r.domElement.addEventListener('webglcontextlost', () => { API.quebrou = true; R = null; API.aoQuebrar?.(); });
  return R;
}

const LUZ = {
  dia: { ceu: '#cfe9ff', chao: '#ffe9cf', hemi: 1.15, sol: '#fff1d6', forca: 2.5, pos: [5, 9, 7], env: 0.42 },
  tarde: { ceu: '#ffd9c2', chao: '#b59ad6', hemi: 1.0, sol: '#ffc58a', forca: 2.6, pos: [-6, 7, 7], env: 0.36 },
  noite: { ceu: '#8f8bdc', chao: '#5a4f96', hemi: 0.85, sol: '#d9d2ff', forca: 1.9, pos: [4, 9, 7], env: 0.3 },
  sala: { ceu: '#fff0dc', chao: '#f1c9a5', hemi: 1.0, sol: '#fff0d8', forca: 2.3, pos: [4, 9, 8], env: 0.42 },
};

// Celular mais simples: se os quadros demoram, baixa a resolução e depois desliga as sombras.
const ritmo = { media: 33, n: 0, nivel: 0 };
function ajusta(dt, r) {
  if (dt > 400) return false; // voltou de pausa ou de outra tela
  ritmo.media += (dt - ritmo.media) * 0.06; ritmo.n += 1;
  if (ritmo.n < 60 || ritmo.media < 55 || ritmo.nivel >= 2) return false;
  ritmo.nivel += 1; ritmo.n = 0; ritmo.media = 33;
  if (ritmo.nivel === 1) r.setPixelRatio(1); else r.shadowMap.enabled = false;
  return true;
}

function novaCena(fn, T, fim) {
  const cena = new THREE.Scene(); const g = new THREE.Group(); cena.add(g);
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 120);
  const hemi = new THREE.HemisphereLight(); const sol = new THREE.DirectionalLight();
  sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.03; sol.shadow.radius = 5;
  Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 34 });
  cena.add(hemi, sol, sol.target); cena.environment = render().env;
  let cams = []; let titulos = [];
  const pA = new THREE.Vector3(); const lA = new THREE.Vector3(); const v = new THREE.Vector3();
  const S = {
    g, T, cena, agora: 0, extra: {},
    add: (...o) => { g.add(...o); return o[0]; },
    desde: (m, atraso = 0) => { if (!(m in T)) throw new Error(`marca ${m}`); return S.agora - T[m] - atraso; },
    p: (m, dur = 0.6, atraso = 0, curva = suave) => curva(clamp(S.desde(m, atraso) / dur)),
    ambiente: (luz, fundo, chao) => {
      const L = LUZ[luz]; hemi.color.set(L.ceu); hemi.groundColor.set(L.chao); hemi.intensity = L.hemi;
      sol.color.set(L.sol); sol.intensity = L.forca; sol.position.set(...L.pos); cena.environmentIntensity = L.env;
      cena.background = new THREE.Color(fundo); cena.fog = new THREE.Fog(fundo, 17, 40);
      if (chao) g.add(chaoStudio(chao));
    },
    // [marca, atraso, posição, alvo]; a câmera viaja de uma para a outra
    cams: (l) => { cams = l; }, titulos: (l) => { titulos = l; },
  };
  const upd = fn(S);
  return {
    cena, camera,
    anda(t, extra) {
      S.agora = t; S.extra = extra;
      upd?.(t);
      if (cams.length) {
        pA.set(...cams[0][2]); lA.set(...cams[0][3]);
        for (const [m, a, p, l] of cams.slice(1)) { const k = S.p(m, 1.7, a); if (k > 0) { pA.lerp(v.set(...p), k); lA.lerp(v.set(...l), k); } }
      }
      camera.position.copy(pA); camera.position.x += Math.sin(t * 0.32) * 0.22; camera.position.y += Math.sin(t * 0.23) * 0.09;
      camera.lookAt(lA);
      let tt = ''; for (const [m, x, a = 0] of titulos) if (S.desde(m, a) >= 0) tt = x;
      return tt;
    },
    solta() {
      cena.traverse((o) => {
        if (o.geometry && !o.geometry.userData.fixo) o.geometry.dispose();
        for (const m of [].concat(o.material || [])) if (!m.userData.fixo) { m.map?.dispose(); m.dispose(); }
      });
      sol.shadow.map?.dispose();
    },
    fim,
  };
}

function mount(el, L) {
  const V = L.video; const segs = L.segs; const def = AULAS[L.id];
  const T = {}; V.forEach((p) => { T[p.m] = p.t; });
  const inicios = V.filter((p) => p.n);
  el.innerHTML = '<div class="palco palco3d"><div class="v3-tit"></div><div class="v3-corte"></div></div><p class="legenda" aria-hidden="true"></p>';
  const palco = el.firstChild; const leg = el.lastChild; const tit = palco.children[0]; const corte = palco.children[1];
  const { r } = render(); palco.prepend(r.domElement);
  let atual = null; let nome = null; let segAtual = -1; let ultimo = 0; let tAnt = -1; let lado = 0; let titAnt = '';
  function mede() { const n = palco.clientWidth; if (n && n !== lado) { lado = n; r.setSize(n, n, false); tAnt = -1; } }
  const ro = new ResizeObserver(() => { mede(); if (atual) update(tAnt2); }); ro.observe(palco);
  let tAnt2 = 0;
  function update(t, tocando) {
    if (!el.isConnected) { ro.disconnect(); atual?.solta(); atual = null; return; }
    tAnt2 = t; mede();
    const ag = performance.now(); if (tocando && ag - ultimo < 30) return; // ~30 quadros por segundo
    if (!tocando && t === tAnt) return;
    if (tocando && ajusta(ag - ultimo, r)) { lado = 0; mede(); if (ritmo.nivel === 2) nome = null; }
    ultimo = ag; tAnt = t;
    let c = null; let prox = Infinity; for (const p of inicios) { if (p.t <= t) c = p; else { prox = p.t; break; } }
    const chave = c && def[c.m] ? c.m : `quadro${c ? c.m : ''}`;
    let si = 0; while (si + 1 < segs.length && segs[si + 1].t <= t + 0.15) si += 1;
    if (chave !== nome) {
      atual?.solta(); nome = chave;
      atual = novaCena(c && def[c.m] ? def[c.m] : quadro, { ...T, _: c ? c.t : 0 }, prox);
    }
    const x = atual.anda(t, { si, segs, titulo: L.title, seg: segs[si] });
    if (x !== titAnt) { titAnt = x; tit.innerHTML = x ? `<span>${x}</span>` : ''; }
    const ini = c ? c.t : 0;
    corte.style.opacity = Math.max(ini > 0 ? clamp(1 - (t - ini) / 0.35) : 0, clamp(1 - (atual.fim - t) / 0.3));
    if (si !== segAtual) { segAtual = si; leg.innerHTML = segs[si].k === 'tr' ? '' : segs[si].h || ''; }
    el.classList.toggle('sem-legenda', chave.startsWith('quadro'));
    r.render(atual.cena, atual.camera);
  }
  return { el, id: L.id, update };
}

const API = { tem: (id) => id in AULAS && !API.quebrou, mount, aulas: Object.keys(AULAS), quebrou: false };
API.ritmo = ritmo;
window.Video3D = API;
