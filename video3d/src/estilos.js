// Página de comparação: o mesmo trecho da aula em três estilos executivos.
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { THREE, clamp, mix, mat, malha, caixa, cilindro, bola, capsula, grupo, texto } from './lib.js';

const sai = (k) => 1 - (1 - k) ** 3; // desacelera no fim, sem quicar
const vai = (k) => k * k * (3 - 2 * k);
const E = (t, t0, d = 0.8) => sai(clamp((t - t0) / d));
const V = (t, t0, d = 1.2) => vai(clamp((t - t0) / d));
const F = '"Inter","Segoe UI",Roboto,system-ui,sans-serif';
const T = { par: 184.5, comida: 187.6, atencao: 191.2, b: [223.56, 226.4, 229.16, 231.62], par2: 335.4, errado: 338.9, caro: 346.5, certo: 348.5, rag: 353.2, p: 0, falso: 0, quad: 0 };

// ================================================================ 1. Gráficos planos (canvas 2D, 1000 x 1000)
const TINTA = '#101c2e'; const CINZA = '#66738a'; const LINHA = '#d3d9e2'; const AZUL = '#1c4fd6'; const TIJOLO = '#b4472f';
function kit(x) {
  const t = (s, px, py, tam, { cor = TINTA, peso = 600, al = 'left', a = 1, max } = {}) => {
    if (a <= 0) return 0; x.save(); x.globalAlpha *= a; x.fillStyle = cor; x.font = `${peso} ${tam}px ${F}`; x.textAlign = al; x.textBaseline = 'alphabetic';
    let ls = [s]; if (max) { ls = ['']; for (const w of s.split(' ')) { const n = ls.at(-1) ? `${ls.at(-1)} ${w}` : w; if (x.measureText(n).width > max && ls.at(-1)) ls.push(w); else ls[ls.length - 1] = n; } }
    ls.forEach((l, i) => x.fillText(l, px, py + i * tam * 1.26)); const w = x.measureText(ls[0]).width; x.restore(); return w;
  };
  const r = (px, py, w, h, cor, a = 1, raio = 6) => { if (a <= 0 || w <= 0 || h <= 0) return; x.save(); x.globalAlpha *= a; x.fillStyle = cor; x.beginPath(); x.roundRect(px, py, w, h, Math.min(raio, w / 2, h / 2)); x.fill(); x.restore(); };
  const b = (px, py, w, h, cor, l = 2, a = 1, raio = 6) => { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.strokeStyle = cor; x.lineWidth = l; x.beginPath(); x.roundRect(px, py, w, h, raio); x.stroke(); x.restore(); };
  const l = (x1, y1, x2, y2, cor, e = 2, k = 1) => { if (k <= 0) return; x.save(); x.strokeStyle = cor; x.lineWidth = e; x.lineCap = 'round'; x.beginPath(); x.moveTo(x1, y1); x.lineTo(mix(x1, x2, k), mix(y1, y2, k)); x.stroke(); x.restore(); };
  const arco = (x1, x2, y1, y2, alto, cor, e, k, a = 1) => { if (k <= 0) return; x.save(); x.globalAlpha *= a; x.strokeStyle = cor; x.lineWidth = e; x.lineCap = 'round'; x.beginPath(); for (let i = 0; i <= 40; i += 1) { const u = (i / 40) * k; const cx = (x1 + x2) / 2; const cy = Math.min(y1, y2) - alto; const X = (1 - u) ** 2 * x1 + 2 * u * (1 - u) * cx + u * u * x2; const Y = (1 - u) ** 2 * y1 + 2 * u * (1 - u) * cy + u * u * y2; if (i) x.lineTo(X, Y); else x.moveTo(X, Y); } x.stroke(); x.restore(); };
  const cab = (k1, s, a = 1) => { t(k1, 70, 95, 36, { cor: AZUL, peso: 700, a }); t(s, 70, 165, 56, { peso: 700, a, max: 870 }); };
  return { x, t, r, b, l, arco, cab };
}
const plano = {
  atencao(k, t, t0) {
    k.cab('Momento 4', 'As palavras trocam informação', E(t, t0));
    const ws = [['no', 0, 420], ['churrasco', 0, 420], ['de', 0, 420], ['domingo,', 0, 420], ['o', 0, 610], ['meu', 0, 610], ['tio', 0, 610], ['queimou', 0, 610], ['a', 0, 610]];
    const p = V(t, T.par, 0.9); const w = {};
    k.x.font = `600 68px ${F}`; let px0 = 70; ws.forEach((q, i) => { if (i === 4) px0 = 70; w[q[0]] = k.x.measureText(q[0]).width; q[1] = px0; px0 += w[q[0]] + 34; });
    const meio = (s) => { const q = ws.find((z) => z[0] === s); return q[1] + w[s] / 2; };
    ['meu', 'tio'].forEach((s, i) => k.arco(meio('queimou'), meio(s), 550, 550, 60 + 40 * (1 - i), LINHA, 3, V(t, t0 + 1 + i * 0.25)));
    k.arco(meio('queimou'), meio('domingo,'), 548, 440, 10, LINHA, 3, V(t, t0 + 1.5));
    ws.forEach(([s, px, py], i) => { const f = s === 'churrasco' || s === 'queimou'; const a = E(t, t0 + 0.2 + i * 0.07, 0.6); if (f) k.r(px - 14, py - 68, w[s] + 28, 94, AZUL, p * a, 8); k.t(s, px, py + (1 - a) * 14, 68, { a: a * (f ? 1 : 1 - p * 0.55), cor: f && p > 0.5 ? '#ffffff' : TINTA }); });
    k.arco(meio('queimou') + 10, meio('churrasco') + 60, 545, 448, -30, AZUL, 8, V(t, T.par + 0.4, 1.2));
    const c = E(t, T.comida); k.l(70, 700, 930, 700, LINHA, 2, c); k.t('queimou, aqui, quer dizer', 70, 757, 38, { cor: CINZA, a: c, peso: 500 });
    k.t('comida', 70, 832, 62, { a: c, cor: AZUL, peso: 700 }); const q = E(t, T.comida + 1.1); k.t('incêndio', 350, 832, 62, { a: c * mix(1, 0.4, q), cor: CINZA }); k.l(344, 812, 616, 812, CINZA, 4, V(t, T.comida + 1.1, 0.6));
    const d = E(t, T.atencao); k.t('Isso se chama atenção', 70, 940, 54, { a: d, peso: 700 });
  },
  apostas(k, t, t0, tela) {
    k.cab(tela ? 'Momento 5' : 'Momento 5', 'Qual é a próxima palavra?', E(t, t0 - 0.3)); k.t('…o meu tio queimou a', 70, 235, 42, { cor: CINZA, peso: 500, a: E(t, t0) });
    [['carne', 82], ['linguiça', 10], ['mão', 7], ['geladeira', 0.3]].forEach(([s, v], i) => { const y = 355 + i * 156; const a = E(t, T.b[i] - 0.1, 0.5); const g = V(t, T.b[i], 1.1); const c = i ? '#8a98ae' : AZUL;
      k.t(s, 70, y, 54, { a, peso: i ? 500 : 700 }); k.t(i === 3 ? 'quase 0%' : `${Math.round(v * g)}%`, 930, y, i ? 54 : 72, { a, al: 'right', peso: 700, cor: i ? CINZA : AZUL }); k.r(70, y + 26, 860, 22, '#e6eaf0', a, 4); k.r(70, y + 26, Math.max(4, 860 * v / 100 * g), 22, c, a, 4); });
  },
  rag(k, t, t0) {
    const er = V(t, T.errado); const ce = V(t, T.certo); const q = 1 - V(t, T.errado - 0.4, 0.6);
    k.t('Assistente do banco', 70, 95, 36, { cor: AZUL, peso: 700, a: E(t, t0) });
    if (q > 0) { k.x.save(); k.x.globalAlpha = q; k.t('Posso usar o meu consórcio para comprar um carro usado?', 70, 180, 62, { peso: 700, max: 860, a: E(t, t0 + 1.4) }); k.x.restore(); }
    k.t('Enviar o regulamento inteiro', 70, 165, 56, { peso: 700, a: er * (1 - ce) }); k.t('Enviar só o parágrafo certo', 70, 165, 56, { peso: 700, a: ce });
    const X = 70; const Y = 245; const pw = 84; const ph = 72;
    const pg = E(t, T.par2 - 0.3); // a página com a resposta
    for (let i = 0; i < 40; i += 1) { const c = i % 8; const l = Math.floor(i / 8); if (i === 19) continue; const a = E(t, T.errado + 0.2 + i * 0.045, 0.4) * (1 - ce * 0.82); const px = X + c * 109; const py = Y + l * 92; k.r(px, py, pw, ph, '#ffffff', a, 4); k.b(px, py, pw, ph, '#b9c3d1', 2, a, 4); for (let j = 0; j < 4; j += 1) k.r(px + 12, py + 14 + j * 13, j === 3 ? 34 : 60, 5, '#c5cedb', a, 2); }
    { const m = er * (1 - ce); const px = mix(mix(330, X + 3 * 109, er), 70, ce); const py = mix(mix(470, Y + 2 * 92, er), 245, ce); const w = mix(mix(340, pw, er), 560, ce); const h = mix(mix(400, ph, er), 330, ce); k.r(px, py, w, h, '#ffffff', pg, 6); k.b(px, py, w, h, mix(0, 1, 1 - m) > 0.5 ? AZUL : '#b9c3d1', 3, pg, 6); for (let j = 0; j < 7; j += 1) { const f = j === 3 || j === 4; k.r(px + w * 0.1, py + h * (0.12 + j * 0.115), w * (j === 4 || j === 6 ? 0.5 : 0.8), h * 0.05, f && m < 0.5 ? AZUL : '#cbd3df', pg, 4); } }
    const y = 775; const a = E(t, T.errado + 1); k.t('Tempo e custo', 70, y, 40, { cor: CINZA, peso: 500, a }); const v = mix(V(t, T.errado + 1.2, 5), 0.07, ce); k.r(70, y + 22, 860, 24, '#e2e7ee', a, 4); k.r(70, y + 22, 860 * v, 24, ce > 0.5 ? AZUL : TIJOLO, a, 4);
    k.t('lento e caro', 930, y, 44, { al: 'right', cor: TIJOLO, peso: 700, a: E(t, T.caro) * (1 - ce) }); k.t('rápido e barato', 930, y, 44, { al: 'right', cor: AZUL, peso: 700, a: E(t, T.certo + 1.4) });
    k.t('RAG: enviar só o trecho certo', 70, 925, 56, { peso: 700, a: E(t, T.rag) });
  },
  prova(k, t, t0) {
    k.cab('Na prova', 'Pegadinha 2', E(t, t0)); k.t('“Se o contexto dobra, o custo da atenção dobra.”', 70, 270, 58, { peso: 500, max: 870, a: E(t, t0 + 0.4) });
    const f = E(t, T.falso, 0.5); k.r(70, 385, 210, 82, TIJOLO, f, 6); k.t('Falso', 175, 443, 50, { cor: '#ffffff', peso: 700, al: 'center', a: f });
    const q = V(t, T.quad, 1); const a = E(t, T.quad - 0.2); const s = 92; k.t('Contexto', 70, 565, 40, { cor: CINZA, a, peso: 500 }); k.t('Custo', 500, 565, 40, { cor: CINZA, a, peso: 500 });
    k.r(70, 600, s, s, '#8a98ae', a, 4); k.r(70 + (s + 10) * q, 600, s, s, '#8a98ae', a * q, 4); for (let i = 0; i < 4; i += 1) k.r(500 + (i % 2) * (s + 10) * q, 600 + Math.floor(i / 2) * (s + 10) * q, s, s, AZUL, a, 4);
    k.t('2x', 300, 672, 62, { peso: 700, a: q, cor: CINZA }); k.t('4x', 740, 728, 100, { peso: 700, a: q, cor: AZUL }); k.t('Dobrou o texto, quadruplicou o custo', 70, 915, 46, { peso: 700, a: E(t, T.quad + 1.2) });
  },
};

// ================================================================ base 3D dos estilos 2 e 3
let R = null; let env = null; let ultimo = null;
function render(cv) { if (!R) { R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true }); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; env = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.03).texture; } return R; }
function palco({ fundo, nevoa, hemi, sol, solPos, envI, area = 5, exp = 1, fov = 30 }) {
  const c = new THREE.Scene(); c.background = new THREE.Color(fundo); if (nevoa) c.fog = new THREE.Fog(fundo, ...nevoa); c.environment = env; c.environmentIntensity = envI;
  c.add(new THREE.HemisphereLight('#ffffff', '#8d8f98', hemi)); const s = new THREE.DirectionalLight('#fff4e6', sol); s.position.set(...solPos); s.castShadow = true; s.shadow.mapSize.set(2048, 2048); s.shadow.bias = -0.0004; s.shadow.normalBias = 0.02; s.shadow.radius = 6; Object.assign(s.shadow.camera, { left: -area, right: area, top: area, bottom: -area, near: 0.5, far: 30 }); c.add(s);
  ultimo = { c, cam: new THREE.PerspectiveCamera(fov, 1, 0.1, 100), exp }; return ultimo;
}
const alfa = (o, a) => { o.visible = a > 0.01; o.traverse((m) => { if (m.material && !m.material.userData.fixo) { m.material.transparent = true; m.material.opacity = a; } }); };
const cam = (P, t, l) => { const [a, b, t0, d] = l; const k = vai(clamp((t - t0) / d)); P.cam.position.set(...a[0].map((v, i) => mix(v, b[0][i], k))); P.cam.lookAt(...a[1].map((v, i) => mix(v, b[1][i], k))); };

// ================================================================ 2. 3D abstrato: estúdio escuro, sem personagens
const OURO = '#d8a24a'; const GRAF = '#242d3d';
const metal = (cor, o = {}) => mat(cor, { metalness: 0.55, roughness: 0.38, ...o });
const brilho = (cor, i = 1.4) => mat(cor, { emissive: cor, emissiveIntensity: i });
function escuro(area) { const P = palco({ fundo: '#0c111b', nevoa: [9, 24], hemi: 0.12, sol: 2.4, solPos: [-4, 8, 5], envI: 0.55, area, exp: 1.1, fov: 38 }); const ch = malha(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: '#121927', roughness: 0.42, metalness: 0.4 })); ch.rotation.x = -Math.PI / 2; const l = new THREE.PointLight('#ffcf8a', 14, 12); l.position.set(3.2, 3.6, 2.4); P.c.add(ch, l); return P; }
function bloco(s, { w, h = 0.62, cor = GRAF, tam = 0.3, d = 0.16, letra = '#f2f4f8' } = {}) { w ||= 0.42 + s.length * 0.175; const t = texto(s, { w: w - 0.06, h: h - 0.06, tam, cor: letra, peso: 600 }); t.position.z = d / 2 + 0.004; const base = caixa(w, h, d, metal(cor), 0, 0, 0, 0.025); const fio = caixa(w, 0.022, d + 0.004, brilho(OURO), 0, -h / 2 + 0.011, 0, 0.005); fio.castShadow = false; const g = grupo(base, t, fio); g.w = w; g.fio = fio; g.t = t; return g; }
const abstrato = {
  atencao() {
    const P = escuro(5); const def = [['no', -2.35, 0], ['churrasco', -0.92, 0], ['de', 0.52, 0], ['domingo', 1.76, 0], ['o', -2.02, 1], ['meu', -1.15, 1], ['tio', -0.1, 1], ['queimou', 1.27, 1], ['a', 2.45, 1]];
    const bs = def.map(([s, x, l]) => { const b = bloco(s); b.position.set(x, 0.32, l ? 1.25 : -0.65); P.c.add(b); return b; }); const ch = bs[1]; const q = bs[7];
    const curva = new THREE.QuadraticBezierCurve3(new THREE.Vector3(1.27, 0.78, 1.2), new THREE.Vector3(0.2, 2.4, 0.3), new THREE.Vector3(-0.92, 0.78, -0.62)); const tubo = malha(new THREE.TubeGeometry(curva, 60, 0.018, 8), brilho(OURO, 1.6)); tubo.castShadow = false; const pt = bola(0.05, brilho('#ffe3ae', 2.2), 0, 0, 0); pt.castShadow = false; P.c.add(tubo, pt); const n = tubo.geometry.index.count;
    const r1 = bloco('comida', { w: 1.75, h: 0.72, tam: 0.4, cor: '#6d4d1c' }); const r2 = bloco('incêndio', { w: 1.75, h: 0.72, tam: 0.4 }); P.c.add(r1, r2);
    return (t, t0) => { const p = V(t, T.par, 1); bs.forEach((b, i) => { const a = E(t, t0 + i * 0.08, 0.9); const f = b === ch || b === q; b.position.y = 0.32 - (1 - a) * 1 + (f ? p * 0.16 : 0); b.fio.scale.x = f ? Math.max(0.001, p) : 0.001; alfa(b.t, a * (f ? 1 : 1 - p * 0.62)); });
      const k = V(t, T.par + 0.4, 1.4); tubo.geometry.setDrawRange(0, Math.floor(n * k / 3) * 3); pt.visible = k > 0; pt.position.copy(curva.getPoint(k < 1 ? k : (t * 0.35) % 1)); const c = E(t, T.comida, 1); const c2 = V(t, T.comida + 1.1, 1);
      r1.position.set(-1.05, mix(-0.5, 2.55, c), -1.6); r2.position.set(1.05, mix(-0.5, 2.55, c) - c2 * 0.5, -1.6 - c2 * 1.2); r1.visible = r2.visible = c > 0; r1.fio.scale.x = Math.max(0.001, c2); r2.fio.scale.x = 0.001; alfa(r2.t, 1 - c2 * 0.75);
      cam(P, t, [[[-1.2, 4.6, 8.2], [0, 0.9, 0]], [[0.6, 4.2, 8.2], [0, 1.2, 0]], t0, 12]); return t > T.atencao ? 'Atenção' : 'As palavras trocam informação'; };
  },
  apostas() {
    const P = escuro(5); const d = [['carne', 82], ['linguiça', 10], ['mão', 7], ['geladeira', 0]]; const cs = d.map(([s, v], i) => { const x = -1.95 + i * 1.28; const h = Math.max(0.04, v / 82 * 2.7); const c = caixa(0.8, 1, 0.8, i ? metal('#3b475c') : metal(OURO, { metalness: 0.75, roughness: 0.3 }), 0, 0.5, 0, 0.012); const g = grupo(c); g.position.set(x, 0, 0); const n = texto(v ? `${v}%` : 'quase 0%', { w: 1.5, h: 0.6, tam: i === 3 ? 0.27 : i ? 0.4 : 0.52, cor: i ? '#c3cbd8' : '#ffdc9c', peso: 700 }); const l = texto(s, { w: 1.4, h: 0.4, tam: 0.27, cor: '#e6eaf1', peso: 500 }); l.position.set(x, 0.21, 1.25); P.c.add(g, n, l); return { g, n, l, h, x }; });
    return (t, t0) => { cs.forEach((c, i) => { const g = V(t, T.b[i], 1.3); c.g.visible = g > 0; c.g.scale.y = Math.max(0.01, c.h * g); alfa(c.n, E(t, T.b[i] + 0.3)); c.n.position.set(c.x, c.h * g + 0.42, 0.1); alfa(c.l, E(t, T.b[i] - 0.2)); }); cam(P, t, [[[1.6, 1.9, 8.8], [0, 1.45, 0]], [[-1.0, 2.2, 8.4], [0, 1.45, 0]], t0, 11]); return 'Qual é a próxima palavra?'; };
  },
  rag() {
    const P = escuro(6); const fl = []; for (let i = 0; i < 40; i += 1) { const f = caixa(1.5, 2.05, 0.03, mat('#cfd5df', { roughness: 0.6 }), 0, 0, 0, 0.008); P.c.add(f); fl.push(f); }
    const alvo = grupo(caixa(1.5, 2.05, 0.035, mat('#f4efe4', { roughness: 0.5 }), 0, 0, 0, 0.008)); for (let j = 0; j < 9; j += 1) alvo.add(caixa(j % 4 === 3 ? 0.7 : 1.15, 0.055, 0.008, j === 3 || j === 4 || j === 5 ? brilho(OURO, 0.8) : mat('#aab2c0'), j % 4 === 3 ? -0.225 : 0, 0.75 - j * 0.18, 0.02, 0.004)); P.c.add(alvo);
    const per = texto('Posso usar o meu consórcio para comprar um carro usado?', { w: 4.6, h: 1.3, tam: 0.36, cor: '#f2f4f8', peso: 600 }); per.position.set(0, 3.05, 0.6); const tr = caixa(4.4, 0.07, 0.07, metal('#2f3a4d'), 0, 0.12, 2.3, 0.02); const ba = grupo(caixa(4.4, 0.085, 0.085, brilho(OURO, 1.2), 2.2, 0, 0, 0.02)); ba.position.set(-2.2, 0.12, 2.3); const ru = texto('lento e caro', { w: 3, h: 0.45, tam: 0.3, cor: '#e9b8a6', peso: 600 }); const ra = texto('rápido e barato', { w: 3, h: 0.45, tam: 0.3, cor: '#ffdc9c', peso: 600 }); ru.position.set(0, 0.45, 2.35); ra.position.set(0, 0.45, 2.35); P.c.add(per, tr, ba, ru, ra);
    return (t, t0) => { alfa(per, E(t, t0 + 1.2) * (1 - V(t, T.errado - 0.4, 0.6))); const ce = V(t, T.certo, 1.6); const pg = E(t, T.par2 - 0.2, 1); const er = V(t, T.errado, 1); fl.forEach((f, i) => { const a = E(t, T.errado + 0.2 + i * 0.05, 0.8); f.visible = a > 0; f.position.set((i - 20) * 0.085 + 0.1, 1.05 + (1 - a) * 3.2, -0.6 - ce * 1.6); f.rotation.y = 1.05; });
      alvo.visible = pg > 0; alvo.position.set(mix(0, -0.02, er), mix(1.15, 1.25, ce) - (1 - pg) * 1.4, mix(mix(0.6, -0.6, er), 1.2, ce)); alvo.rotation.y = mix(er * 1.05, 0, ce); const a = E(t, T.errado + 1); const v = mix(V(t, T.errado + 1.2, 5), 0.07, ce); tr.visible = a > 0; ba.visible = v > 0.005; ba.scale.x = Math.max(0.005, v); alfa(ru, E(t, T.caro) * (1 - ce)); alfa(ra, E(t, T.certo + 1.6));
      cam(P, t, [[[-1.2, 2.2, 9.2], [0, 1.65, 0]], [[1.1, 2.3, 8.6], [0, 1.55, 0]], t0 + 6, 20]); return t > T.rag ? 'RAG: só o trecho certo' : t > T.certo ? 'Enviar só o parágrafo certo' : t > T.errado ? 'Enviar o regulamento inteiro' : 'Assistente do banco'; };
  },
  prova() {
    const P = escuro(5); const q = texto('“Se o contexto dobra, o custo da atenção dobra.”', { w: 4.7, h: 1.25, tam: 0.36, cor: '#f2f4f8', peso: 500 }); q.position.set(0, 3.0, 0); const f = bloco('Falso', { w: 1.3, h: 0.56, cor: '#7c2f1f', tam: 0.33 }); f.position.set(0, 2.05, 0.1); f.fio.visible = false; const s = 0.72; const cub = (x, m) => { const o = caixa(s, s, s, m, x, s / 2, 0, 0.012); P.c.add(o); return o; }; const a = [0, 1].map(() => cub(-1.6, metal('#4a586f'))); const b = [0, 1, 2, 3].map(() => cub(1.2, metal(OURO, { metalness: 0.75, roughness: 0.3 }))); const la = texto('texto 2x', { w: 2, h: 0.4, tam: 0.3, cor: '#c3cbd8', peso: 600 }); const lb = texto('trabalho 4x', { w: 2.2, h: 0.4, tam: 0.34, cor: '#ffdc9c', peso: 700 }); la.position.set(-1.4, 0.2, 1.1); lb.position.set(1.4, 0.2, 1.1); P.c.add(q, f, la, lb);
    return (t, t0) => { alfa(q, E(t, t0 + 0.3)); const e = E(t, T.falso, 0.6); f.visible = e > 0; f.position.z = 0.1 + (1 - e) * -1.5; alfa(f.t, e); const k = V(t, T.quad, 1.2); const v = E(t, T.quad - 0.3); a.forEach((o, i) => { o.visible = v > 0; o.position.x = -1.78 + i * (s + 0.05) * k; }); b.forEach((o, i) => { o.visible = v > 0; o.position.x = 1.02 + (i % 2) * (s + 0.05) * k; o.position.y = s / 2 + Math.floor(i / 2) * (s + 0.03) * k; }); alfa(la, k); alfa(lb, k); cam(P, t, [[[-0.9, 2.1, 8.8], [0, 1.65, 0]], [[0.8, 2.1, 8.5], [0, 1.65, 0]], t0, 14]); return 'Na prova: pegadinha 2'; };
  },
};

// ================================================================ 3. Pessoas adultas em ambientes reais
function figura({ roupa = '#27364f', calca = '#2a2f3a', pele = '#b98a6b', cabelo = '#2b2320', longo = false, camisa = '#eef0f3', saia = false, fase = 0 } = {}) {
  const g = new THREE.Group(); const R1 = { roughness: 0.85 }; const r = mat(roupa, R1); const cl = mat(calca, R1); const pl = mat(pele, { roughness: 0.7 });
  const perfil = (l, zs, m, y) => { const o = malha(new THREE.LatheGeometry(l.map(([a, b]) => new THREE.Vector2(a, b)), 32), m, 0, y, 0); o.scale.z = zs; return o; };
  const tr = grupo(perfil([[0, 0], [0.172, 0], [0.168, 0.1], [0.155, 0.2], [0.172, 0.34], [0.196, 0.45], [0.18, 0.51], [0.11, 0.555], [0.05, 0.575], [0, 0.58]], 0.62, r, 0.9));
  const gola = malha(new THREE.ConeGeometry(0.055, 0.2, 3), mat(camisa, R1), 0, 1.34, 0.098); gola.rotation.set(0.12, Math.PI, Math.PI); gola.scale.z = 0.25; tr.add(gola, cilindro(0.048, 0.055, 0.12, pl, 0, 1.5, 0));
  const cab = grupo(); cab.position.y = 1.55; const c = bola(0.105, pl, 0, 0.095, 0.008); c.scale.set(0.86, 1.14, 1); const cb = malha(new THREE.SphereGeometry(0.113, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.56), mat(cabelo, R1), 0, 0.112, -0.012); cb.scale.set(0.9, 1.1, 1.02); cb.rotation.x = -0.42; cab.add(c, cb); if (longo) { const l = capsula(0.078, 0.13, mat(cabelo, R1), 0, 0.035, -0.055); l.scale.set(1.12, 1, 0.75); cab.add(l); } tr.add(cab);
  const braco = (s) => { const o = grupo(capsula(0.047, 0.21, r, 0, -0.13, 0)); const a = grupo(capsula(0.039, 0.19, r, 0, -0.115, 0), bola(0.041, pl, 0, -0.262, 0)); a.children[1].scale.set(0.8, 1.35, 0.6); a.position.y = -0.27; o.add(a); o.position.set(s * 0.205, 1.375, 0); o.rotation.z = s * 0.1; o.a = a; return o; }; const be = braco(-1); const bd = braco(1); tr.add(be, bd); g.add(tr);
  const perna = (s) => grupo(malha(new THREE.CylinderGeometry(0.083, 0.055, 0.86, 20), saia ? pl : cl, s * 0.083, 0.49, 0), caixa(0.085, 0.07, 0.24, '#1c1c22', s * 0.085, 0.035, 0.035, 0.03)); g.add(perna(-1), perna(1)); if (saia) g.add(perfil([[0.165, 0], [0.18, 0.12], [0.172, 0.4]], 0.66, cl, 0.52));
  // gestos discretos: respira, mexe a cabeça e o antebraço ao falar
  g.pose = (t, { fala = 0, aponta = 0, olha = 0, baixa = 0 } = {}) => { const s = t + fase * 2.1; tr.rotation.z = Math.sin(s * 0.6) * 0.008; tr.scale.y = 1 + Math.sin(s * 1.4) * 0.003; cab.rotation.set(baixa + fala * Math.sin(s * 2.3) * 0.045, olha + Math.sin(s * 0.5) * 0.06, 0); bd.rotation.x = -0.05 - fala * 0.28 - aponta * 1.25; bd.a.rotation.x = -0.18 - fala * (1.05 + 0.22 * Math.sin(s * 1.9)) - aponta * 0.15; be.rotation.x = -0.03 - fala * 0.12; be.a.rotation.x = -0.18 - fala * (0.55 + 0.18 * Math.sin(s * 1.5 + 1)); }; g.pose(0); return g;
}
const LOOK = [{ roupa: '#24344e', fase: 1 }, { roupa: '#8b8f98', calca: '#30343d', cabelo: '#4a3326', longo: true, pele: '#d3a98a', fase: 2, saia: true }, { roupa: '#5c6b7d', pele: '#7d5540', cabelo: '#171312', fase: 3 }, { roupa: '#e4e1da', calca: '#39414f', pele: '#a87556', cabelo: '#1e1815', longo: true, fase: 4 }, { roupa: '#3d4a41', pele: '#c99c7c', cabelo: '#6e6a66', fase: 5 }];
function sala(area = 4) { const P = palco({ fundo: '#dcdad5', nevoa: [12, 30], hemi: 0.75, sol: 2.7, solPos: [-4, 6, 5], envI: 0.5, area, exp: 0.92 }); const ch = malha(new THREE.PlaneGeometry(30, 30), new THREE.MeshStandardMaterial({ color: '#a98b6d', roughness: 0.55 })); ch.rotation.x = -Math.PI / 2; P.c.add(ch, caixa(24, 7, 0.2, mat('#e9e6e0', { roughness: 0.95 }), 0, 3.5, -2.6, 0.01), caixa(24, 0.12, 0.05, '#f7f5f1', 0, 0.06, -2.48, 0.005)); return P; }
function ripado(P, x0, n) { for (let i = 0; i < n; i += 1) P.c.add(caixa(0.055, 4.6, 0.07, mat('#8a6546', { roughness: 0.7 }), x0 + i * 0.11, 2.3, -2.45, 0.008)); }
function janela(P, x, w = 1.9) { const v = mat('#dfeaf4', { emissive: '#dcebf8', emissiveIntensity: 0.75 }); P.c.add(caixa(w, 3.1, 0.04, v, x, 1.85, -2.48, 0.005)); [-0.5, 0, 0.5].forEach((k) => P.c.add(caixa(0.05, 3.15, 0.08, '#3c4048', x + k * w, 1.85, -2.44, 0.005))); P.c.add(caixa(w + 0.05, 0.05, 0.08, '#3c4048', x, 3.4, -2.44, 0.005), caixa(w + 0.05, 0.05, 0.08, '#3c4048', x, 0.3, -2.44, 0.005)); }
function vaso(P, x, z, s = 1) { const g = grupo(cilindro(0.17, 0.14, 0.42, mat('#e6e3dd'), 0, 0.21, 0)); for (let i = 0; i < 9; i += 1) { const f = bola(0.12, mat(i % 2 ? '#4a6b50' : '#3c5a45', { roughness: 0.8 }), 0, 0.42, 0); f.scale.set(0.5, 3.1, 0.12); const p = grupo(f); p.position.y = 0.42; p.rotation.set(0.32 + (i % 3) * 0.12, i * 0.72, 0, 'YXZ'); g.add(p); } g.position.set(x, 0, z); g.scale.setScalar(s); P.c.add(g); }
function etiqueta(s, { fundo = '#ffffff', cor = '#101c2e', tam = 0.15 } = {}) { const w = 0.2 + s.length * tam * 0.57; const t = texto(s, { w, h: tam * 1.75, tam, cor, fundo, raio: 0.04, peso: 600 }); t.w = w; return t; }
function telao(P, w = 2.7) { const c = document.createElement('canvas'); c.width = c.height = 1000; const x = c.getContext('2d'); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); P.c.add(caixa(w + 0.08, w + 0.08, 0.07, '#22262e', 0.42, 1.98, -2.42, 0.02), m); m.position.set(0.42, 1.98, -2.378); return (nome, t, t0) => { x.fillStyle = '#f7f8fa'; x.fillRect(0, 0, 1000, 1000); plano[nome](kit(x), t, t0, true); tx.needsUpdate = true; }; }
function reuniao(nome, tit) { const P = sala(4); ripado(P, -3.1, 15); janela(P, 3.1, 1.7); const tela = telao(P); const a = figura(LOOK[1]); a.position.set(-1.42, 0, -1.55); a.rotation.y = 0.35; P.c.add(a, caixa(3.6, 0.06, 1.1, mat('#6f5037', { roughness: 0.45 }), 0.4, 0.74, 1.0, 0.02), caixa(0.1, 0.72, 0.8, '#2f333b', -0.9, 0.36, 1.0, 0.01), caixa(0.1, 0.72, 0.8, '#2f333b', 1.7, 0.36, 1.0, 0.01), caixa(0.42, 0.018, 0.3, '#c8ccd3', 0.9, 0.78, 0.95, 0.008), caixa(0.3, 0.01, 0.42, '#ffffff', 0.05, 0.777, 1.0, 0.004)); vaso(P, 2.35, -1.9);
  return (t, t0) => { tela(nome, t, t0); a.pose(t, { fala: 1, olha: 0.1 + 0.25 * Math.sin(t * 0.4) }); cam(P, t, [[[-0.5, 1.75, 6.2], [0, 1.6, -1]], [[0.35, 1.8, 5.3], [0.12, 1.75, -1.5]], t0, 11]); return tit; }; }
const pessoas = {
  atencao() {
    const P = sala(4); ripado(P, -0.95, 18); janela(P, -2.35, 2.1); janela(P, 2.7, 2.1); vaso(P, 1.5, -2.0, 1.25); P.c.add(caixa(3.8, 0.02, 2.5, mat('#6d7787', { roughness: 1 }), 0, 0.01, 0, 0.005));
    const def = [['churrasco', -0.52, 0.55, 1.35, 0], ['queimou', 0.52, 0.55, -1.35, 3], ['domingo', -1.45, -0.75, 0.7, 2], ['meu', -0.75, -1.15, 0.3, 4], ['tio', 1.3, -0.95, -0.6, 1]]; const fs = def.map(([s, x, z, ry, i]) => { const f = figura(LOOK[i]); f.position.set(x, 0, z); f.rotation.y = ry; const e = etiqueta(s); e.position.set(x, 1.98, z); const e2 = etiqueta(s, { fundo: '#1c4fd6', cor: '#ffffff' }); e2.position.set(x, 1.98, z + 0.002); P.c.add(f, e, e2); return { f, e, e2 }; });
    const linha = malha(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(0.52, 2.14, 0.55), new THREE.Vector3(0, 2.55, 0.55), new THREE.Vector3(-0.52, 2.14, 0.55)), 40, 0.012, 8), mat('#1c4fd6', { emissive: '#1c4fd6', emissiveIntensity: 0.6 })); linha.castShadow = false; const n = linha.geometry.index.count; const c1 = etiqueta('comida', { tam: 0.2, fundo: '#1c4fd6', cor: '#ffffff' }); const c2 = etiqueta('incêndio', { tam: 0.2 }); c1.position.set(-0.48, 2.72, 0.5); c2.position.set(0.52, 2.72, 0.5); P.c.add(linha, c1, c2);
    return (t, t0) => { const p = V(t, T.par, 0.8); fs.forEach(({ f, e, e2 }, i) => { const vez = Math.sin(t * 0.9 + i * 2.4) > 0 ? 1 : 0.15; f.pose(t, { fala: i < 2 ? (t > T.par ? (i ? 0.2 : 1) : vez) : vez * 0.6 }); const a = E(t, t0 + 0.3 + i * 0.12); alfa(e, a * (i < 2 ? 1 - p : 1 - p * 0.45)); alfa(e2, i < 2 ? a * p : 0); }); const k = V(t, T.par + 0.4, 1.1); linha.visible = k > 0; linha.geometry.setDrawRange(0, Math.floor(n * k / 3) * 3); const c = E(t, T.comida); alfa(c1, c); alfa(c2, c * (1 - 0.65 * V(t, T.comida + 1.1))); cam(P, t, [[[-1.3, 1.75, 7.6], [0, 1.35, 0]], [[0.3, 1.75, 6.5], [0, 1.5, 0]], t0, 7]); return t > T.atencao ? 'Atenção' : 'As palavras trocam informação'; };
  },
  apostas: () => reuniao('apostas', 'Qual é a próxima palavra?'),
  rag() {
    const P = sala(4); ripado(P, -0.4, 30); janela(P, -2.4, 2.1); vaso(P, -1.55, -2.0, 1.2); const pd = mat('#f1efea', { roughness: 0.4 }); P.c.add(caixa(2.5, 1.0, 0.62, '#2b3444', 0.95, 0.5, -0.1, 0.02), caixa(2.62, 0.05, 0.74, pd, 0.95, 1.025, -0.1, 0.015)); const cli = figura({ ...LOOK[3], fase: 2 }); cli.position.set(-0.75, 0, 0.35); cli.rotation.y = 1.25; P.c.add(cli);
    const mon = grupo(caixa(1.06, 0.66, 0.03, '#1d222b', 0, 0.47, 0, 0.012), caixa(0.05, 0.2, 0.04, '#8d939d', 0, 0.1, -0.01, 0.01), caixa(0.28, 0.015, 0.18, '#8d939d', 0, 0.008, 0, 0.006)); const ds = ['Olá! Como posso ajudar?', 'Lendo 40 páginas…', 'Pronto. Está neste parágrafo.'].map((s, i) => { const x = texto(s, { w: 1.0, h: 0.6, tam: 0.118, cor: i === 1 ? '#f0b9a8' : '#ffffff', fundo: '#1a2a4a', raio: 0.01, peso: 600 }); x.position.set(0, 0.47, 0.018); mon.add(x); return x; }); mon.position.set(1.55, 1.05, -0.12); mon.rotation.y = -0.3; P.c.add(mon);
    const fl = Array.from({ length: 40 }, (_, i) => { const f = caixa(0.33, 0.016, 0.44, mat(i % 2 ? '#ffffff' : '#ebe8e1'), 0.62 + Math.sin(i * 5.1) * 0.008, 0, -0.1 + Math.cos(i * 3.7) * 0.008, 0.002); f.rotation.y = Math.sin(i * 7.3) * 0.05; P.c.add(f); return f; }); const alvo = grupo(caixa(0.42, 0.56, 0.008, '#ffffff', 0, 0, 0, 0.003)); for (let j = 0; j < 8; j += 1) alvo.add(caixa(j % 4 === 3 ? 0.2 : 0.32, 0.017, 0.003, j > 2 && j < 6 ? mat('#1c4fd6') : mat('#c5cbd5'), j % 4 === 3 ? -0.06 : 0, 0.2 - j * 0.054, 0.005, 0.001)); P.c.add(alvo);
    const per = texto('Posso usar o meu consórcio para comprar um carro usado?', { w: 2.3, h: 0.75, tam: 0.175, fundo: '#ffffff', cor: '#101c2e', raio: 0.05, peso: 600 }); per.position.set(0.05, 2.3, 0.35); P.c.add(per);
    return (t, t0) => { const ce = V(t, T.certo, 1.2); cli.pose(t, { fala: t < 335 ? 1 : 0.05, baixa: t > T.errado && ce < 0.5 ? 0.12 : 0 }); alfa(per, E(t, t0 + 1.2) * (1 - V(t, T.errado - 0.4, 0.5))); fl.forEach((f, i) => { const a = E(t, T.errado + 0.3 + i * 0.07, 0.5); f.visible = a > 0 && ce < 1; f.position.y = 1.06 + i * 0.0165 + (1 - a) * 0.7; f.position.x = 0.62 + ce * 0.0; f.material.transparent = false; f.scale.setScalar(Math.max(0.001, 1 - ce)); }); const pg = E(t, T.par2 - 0.2) * (1 - V(t, T.errado, 0.5)) + ce; alvo.visible = pg > 0.01; alvo.position.set(0.62, 1.42 + 0.1 * Math.min(1, pg), 0.05); alvo.rotation.y = -0.1; alvo.scale.setScalar(Math.max(0.001, Math.min(1, pg)) * 1.15); ds[0].visible = t < T.errado; ds[1].visible = t >= T.errado && ce < 0.5; ds[2].visible = ce >= 0.5;
      cam(P, t, [[[-0.6, 1.75, 7.4], [0.45, 1.4, 0]], [[0.9, 1.7, 6.3], [0.55, 1.45, 0]], t0 + 4, 16]); return t > T.rag ? 'RAG: só o trecho certo' : t > T.certo ? 'Enviar só o parágrafo certo' : t > T.errado ? 'Enviar o regulamento inteiro' : 'Assistente do banco'; };
  },
  prova: () => reuniao('prova', 'Na prova: pegadinha 2'),
};

// ================================================================ página
export const CENAS = [['atencao', 181.1, 193.5], ['apostas', 223.35, 234.1], ['rag', 329.0, 358.6], ['prova', 0, 0]];
export function monta(c2, c3, tit, tempos) {
  Object.assign(T, tempos); CENAS[3][1] = tempos.p - 0.1; CENAS[3][2] = tempos.fim; const x = c2.getContext('2d'); const cache = {};
  return (estilo, t) => {
    const c = CENAS.find(([, a, b]) => t >= a && t < b) || CENAS[0]; const n = c2.clientWidth || c3.clientWidth; const d = Math.min(2, devicePixelRatio || 1); c2.style.display = estilo === 1 ? 'block' : 'none'; c3.style.display = estilo === 1 ? 'none' : 'block'; let s = { atencao: 'A rodada de conversa', apostas: 'O palpite', rag: 'No trabalho', prova: 'Como cai na prova' }[c[0]];
    if (estilo === 1) { const L = Math.round((c2.clientWidth || n) * d); if (c2.width !== L) c2.width = c2.height = L; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#f7f8fa'; x.fillRect(0, 0, L, L); x.scale(L / 1000, L / 1000); plano[c[0]](kit(x), t, c[1]); } else {
      const r = render(c3); const L = c3.clientWidth; if (r.L !== L) { r.L = L; r.setPixelRatio(d); r.setSize(L, L, false); } const id = estilo + c[0]; const f = (estilo === 2 ? abstrato : pessoas)[c[0]];
      if (!cache[id]) { const anda = f(); cache[id] = { anda, P: ultimo }; }
      s = cache[id].anda(t, c[1]); r.toneMappingExposure = cache[id].P.exp; r.render(cache[id].P.c, cache[id].P.cam);
    }
    if (tit.textContent !== s) tit.textContent = s; tit.className = `tit e${estilo}`; return c;
  };
}
window.Estilos = { monta, CENAS };
