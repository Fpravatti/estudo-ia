// Peças do mundo 3D: materiais, textos, personagens e objetos. Tudo é modelado por código
// (sem arquivos de modelo), para o app continuar leve e funcionar offline.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export { THREE };
export const COR = {
  roxo: '#6c5ce7', lilas: '#b8aeff', coral: '#ff7a59', amarelo: '#ffc845', verde: '#3fbf7f', agua: '#4bc0d9',
  rosa: '#ff8fb1', azul: '#4a8cff', creme: '#fff3df', branco: '#ffffff', cinza: '#c9cbd6', escuro: '#2b2b40',
  vermelho: '#ee5253', madeira: '#c98b5a', madeira2: '#9c6238', grama: '#8fd17f', folha: '#4fae62', tijolo: '#f2a07b',
};

// ------------------------------------------------------------ tempo e movimento
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, k) => a + (b - a) * k;
export const suave = (k) => k * k * (3 - 2 * k);
export const pulo = (k) => { const c = 1.9; const x = k - 1; return k <= 0 ? 0 : 1 + (c + 1) * x * x * x + c * x * x; };
export const quica = (k) => { // cai e quica
  const n = 7.5625; const d = 2.75;
  if (k < 1 / d) return n * k * k;
  if (k < 2 / d) { k -= 1.5 / d; return n * k * k + 0.75; }
  if (k < 2.5 / d) { k -= 2.25 / d; return n * k * k + 0.9375; }
  k -= 2.625 / d; return n * k * k + 0.984375;
};
export const acaso = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ------------------------------------------------------------ materiais e formas (reaproveitados)
const mats = new Map();
export function mat(cor, o = {}) {
  const k = cor + JSON.stringify(o);
  if (!mats.has(k)) {
    const m = new THREE.MeshStandardMaterial({ color: cor, roughness: 0.62, metalness: 0, ...o });
    m.userData.fixo = true;
    mats.set(k, m);
  }
  return mats.get(k);
}
const geos = new Map();
const geo = (k, f) => { if (!geos.has(k)) { const g = f(); g.userData.fixo = true; geos.set(k, g); } return geos.get(k); };
export function malha(g, m, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(g, typeof m === 'string' ? mat(m) : m);
  o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true;
  return o;
}
export const caixa = (w, h, d, m, x, y, z, r = 0.08) => malha(geo(`cx${w},${h},${d},${r}`, () => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01))), m, x, y, z);
export const bola = (r, m, x, y, z) => malha(geo(`bl${r}`, () => new THREE.SphereGeometry(r, 28, 20)), m, x, y, z);
export const cilindro = (a, b, h, m, x, y, z, n = 28) => malha(geo(`ci${a},${b},${h},${n}`, () => new THREE.CylinderGeometry(a, b, h, n)), m, x, y, z);
export const capsula = (r, h, m, x, y, z) => malha(geo(`cp${r},${h}`, () => new THREE.CapsuleGeometry(r, h, 6, 16)), m, x, y, z);
export const anel = (r, e, m, x, y, z, arco = Math.PI * 2) => malha(geo(`an${r},${e},${arco}`, () => new THREE.TorusGeometry(r, e, 10, 32, arco)), m, x, y, z);
export const grupo = (...f) => { const g = new THREE.Group(); f.forEach((x) => x && g.add(x)); return g; };
export const em = (o, x, y, z, ry = 0, s = 1) => { o.position.set(x, y, z); o.rotation.y = ry; o.scale.setScalar(s); return o; };
export const escala = (o, s) => { o.scale.setScalar(Math.max(0.0001, s)); o.visible = s > 0.001; return o; };

// ------------------------------------------------------------ texto
const FONTE = '"Nunito","Segoe UI",Roboto,system-ui,sans-serif';
const cv0 = document.createElement('canvas').getContext('2d');
function largura(txt, px, peso = 800) { cv0.font = `${peso} ${px}px ${FONTE}`; return cv0.measureText(txt).width; }
function quebra(ctx, txt, max) {
  const out = [];
  for (const par of String(txt).split('\n')) {
    let l = '';
    for (const w of par.split(' ')) { const n = l ? `${l} ${w}` : w; if (l && ctx.measureText(n).width > max) { out.push(l); l = w; } else l = n; }
    out.push(l);
  }
  return out;
}
/* Plano com texto. w e h em unidades do mundo; tam = altura da letra em unidades. */
export function texto(txt, { w = 3, h = 1, tam = 0.36, cor = '#22222c', fundo = null, raio = 0.12, alinha = 'center', peso = 800 } = {}) {
  const px = Math.min(180, 900 / Math.max(w, h));
  const c = document.createElement('canvas'); c.width = Math.round(w * px); c.height = Math.round(h * px);
  const x = c.getContext('2d');
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
  const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false }));
  let atual = null;
  o.escreve = (t, novaCor) => {
    if (t === atual && !novaCor) return o;
    atual = t;
    x.clearRect(0, 0, c.width, c.height);
    if (fundo) { x.fillStyle = fundo; x.beginPath(); x.roundRect(0, 0, c.width, c.height, raio * px); x.fill(); }
    let f = tam * px; let ls;
    for (;;) { x.font = `${peso} ${f}px ${FONTE}`; ls = quebra(x, t, c.width * 0.94); if ((ls.length * f * 1.18 <= c.height * 0.98 && ls.every((l) => x.measureText(l).width <= c.width * 0.97)) || f < 8) break; f *= 0.93; }
    x.fillStyle = novaCor || cor; x.textAlign = alinha; x.textBaseline = 'middle';
    ls.forEach((l, i) => x.fillText(l, alinha === 'center' ? c.width / 2 : c.width * 0.03, c.height / 2 + (i - (ls.length - 1) / 2) * f * 1.18 + f * 0.04));
    tx.needsUpdate = true;
    return o;
  };
  o.tela = { c, x, px, pronto: () => { tx.needsUpdate = true; } };
  return o.escreve(txt);
}
/* Placa arredondada com texto na frente. */
export function placa(txt, { w, h = 0.8, tam = 0.4, fundo = '#ffffff', cor = '#22222c', d = 0.22 } = {}) {
  w ||= Math.max(1, largura(txt, 100) / 100 * tam + 0.5);
  const g = grupo(caixa(w, h, d, fundo, 0, 0, 0, 0.16));
  const t = texto(txt, { w: w - 0.16, h: h - 0.1, tam, cor }); t.position.z = d / 2 + 0.012; g.add(t);
  g.escreve = (s, c) => t.escreve(s, c); g.w = w; g.h = h;
  return g;
}
export function balao(txt, { w = 3, h = 1.2, tam = 0.34, lado = -1, pensa = false, cor = '#22222c' } = {}) {
  const g = placa(txt, { w, h, tam, cor });
  if (pensa) g.add(bola(0.13, '#ffffff', lado * w * 0.3, -h / 2 - 0.2, 0), bola(0.08, '#ffffff', lado * w * 0.36, -h / 2 - 0.42, 0));
  else { const r = cilindro(0.17, 0, 0.42, '#ffffff', lado * w * 0.3, -h / 2 - 0.12, 0, 4); r.rotation.z = lado * 0.35; g.add(r); }
  return g;
}

// ------------------------------------------------------------ rosto
function rosto(r, { olho = 0.055, y = 0, abre = 0.17, oculos = false } = {}) {
  const g = new THREE.Group();
  const lado = (s) => {
    const o = grupo(bola(1, '#24202e', 0, 0, 0), bola(0.36, mat('#ffffff', { emissive: '#ffffff', emissiveIntensity: 0.6 }), 0.32, 0.36, 0.78));
    o.scale.set(olho, olho * 1.25, olho * 0.6); o.position.set(s * abre, y, r); o.children.forEach((c) => { c.castShadow = false; }); return o;
  };
  const e = lado(-1); const d = lado(1);
  const boca = bola(1, '#8c2f3f', 0, y - 0.17, r - 0.01); boca.castShadow = false;
  const sorriso = anel(0.075, 0.016, '#8c2f3f', 0, y - 0.13, r, Math.PI); sorriso.rotation.z = Math.PI; sorriso.castShadow = false;
  g.add(e, d, boca, sorriso);
  [-1, 1].forEach((s) => { const b = bola(1, mat('#ff9d94', { transparent: true, opacity: 0.6 }), s * (abre + 0.12), y - 0.12, r - 0.03); b.scale.set(0.07, 0.045, 0.02); b.castShadow = false; g.add(b); });
  if (oculos) [-1, 1].forEach((s) => g.add(anel(0.12, 0.018, '#5b4a7a', s * abre, y, r + 0.03)));
  // fala: 0 a 1; pisca sozinho
  g.anima = (t, fala, semente = 0) => {
    const c = (t + semente * 1.7) % 3.7; const p = c < 0.14 ? Math.abs(c / 0.07 - 1) : 1;
    e.scale.y = d.scale.y = olho * 1.25 * Math.max(0.12, p);
    const a = fala ? (0.35 + 0.65 * Math.abs(Math.sin(t * 9.5 + semente) * Math.sin(t * 5.3))) * fala : 0;
    boca.visible = a > 0.08; sorriso.visible = !boca.visible;
    boca.scale.set(0.075, 0.02 + 0.075 * a, 0.025);
  };
  return g;
}

// ------------------------------------------------------------ pessoas
export function pessoa({ pele = '#f3b98f', camisa = COR.azul, calca = '#4d5a86', cabelo = '#4a2d1f', estilo = 'curto', oculos = false, avental, barba, chapeu, saia, laco, semente = 0 } = {}) {
  const g = new THREE.Group();
  const corpo = grupo(); const cab = grupo(); cab.position.y = 1.62;
  const tronco = malha(geo('tronco', () => new THREE.LatheGeometry([[0, 0], [0.36, 0], [0.43, 0.08], [0.42, 0.35], [0.31, 0.72], [0.17, 0.84], [0, 0.86]].map(([a, b]) => new THREE.Vector2(a, b)), 28)), camisa, 0, 0.5, 0);
  corpo.add(tronco);
  if (saia) corpo.add(malha(geo('saia', () => new THREE.CylinderGeometry(0.38, 0.56, 0.5, 28)), saia, 0, 0.52, 0));
  if (avental) { const a = caixa(0.56, 0.66, 0.06, avental, 0, 0.84, 0.43, 0.05); a.rotation.x = -0.16; corpo.add(a); }
  const perna = (s) => { const p = grupo(capsula(0.13, 0.28, calca, 0, -0.24, 0), caixa(0.25, 0.15, 0.36, '#3b3347', 0, -0.47, 0.05, 0.07)); p.position.set(s * 0.19, 0.55, 0); return p; };
  const pe = perna(-1); const pd = perna(1);
  const braco = (s) => { const b = grupo(capsula(0.105, 0.42, camisa, 0, -0.27, 0), bola(0.125, pele, 0, -0.58, 0)); b.position.set(s * 0.37, 1.2, 0); return b; };
  const be = braco(-1); const bd = braco(1);
  const cabeca = bola(0.5, pele, 0, 0.16, 0); cabeca.scale.set(1, 0.96, 0.95);
  cab.add(cabeca, bola(0.055, pele, 0, 0.08, 0.5), bola(0.1, pele, -0.49, 0.1, 0), bola(0.1, pele, 0.49, 0.1, 0));
  const f = rosto(0.455, { y: 0.17, oculos }); cab.add(f);
  if (estilo !== 'careca') {
    const h = malha(geo('cabelo', () => new THREE.SphereGeometry(0.535, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.5)), cabelo, 0, 0.2, -0.05); h.rotation.x = -0.32; cab.add(h);
    if (estilo === 'coque') { cab.add(bola(0.24, cabelo, 0, 0.8, -0.12)); [-1, 1].forEach((s) => cab.add(bola(0.17, cabelo, s * 0.4, 0.34, 0.08))); }
    if (estilo === 'longo') { const l = capsula(0.36, 0.42, cabelo, 0, -0.02, -0.24); l.scale.z = 0.7; cab.add(l); [-1, 1].forEach((s) => cab.add(bola(0.16, cabelo, s * 0.4, 0.36, 0.12))); }
    if (laco) { [-1, 1].forEach((s) => { const l = bola(0.13, laco, 0.3 + s * 0.13, 0.7, 0.16); l.scale.set(1, 0.75, 0.5); l.rotation.z = -0.5 + s * 0.3; cab.add(l); }); cab.add(bola(0.06, laco, 0.3, 0.7, 0.22)); }
    if (estilo === 'rabo') { const l = capsula(0.14, 0.4, cabelo, 0, 0.1, -0.6); l.rotation.x = 0.5; cab.add(l, bola(0.1, COR.rosa, 0, 0.42, -0.52)); }
    if (estilo === 'curto' && !chapeu) [-0.24, 0, 0.24].forEach((x) => cab.add(bola(0.17, cabelo, x, 0.56, 0.2)));
  }
  if (barba) { const b = bola(0.36, barba, 0, -0.12, 0.13); b.scale.set(1.05, 0.62, 0.85); cab.add(b); const m = caixa(0.26, 0.07, 0.08, barba, 0, 0.055, 0.47, 0.03); cab.add(m); }
  if (chapeu === 'chef') cab.add(cilindro(0.4, 0.38, 0.28, '#ffffff', 0, 0.66, -0.06), bola(0.3, '#ffffff', -0.2, 0.88, -0.06), bola(0.3, '#ffffff', 0.2, 0.88, -0.06), bola(0.32, '#ffffff', 0, 0.94, 0.02));
  if (chapeu === 'bone') { cab.add(malha(geo('bone', () => new THREE.SphereGeometry(0.55, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2)), COR.roxo, 0, 0.3, -0.02), caixa(0.6, 0.07, 0.4, COR.roxo, 0, 0.34, 0.6, 0.03)); }
  corpo.add(cab, be, bd); g.add(corpo, pe, pd);
  Object.assign(g, { corpo, cab, be, bd });
  /* pose: fala, anda, acena (braço direito), aponta, festa (0 a 1) */
  g.pose = (t, { fala = 0, anda = 0, acena = 0, aponta = 0, festa = 0, olhaY = 0, olhaX = 0, mexe = 0 } = {}) => {
    const s = t + semente * 1.3;
    corpo.position.y = Math.sin(s * 2.1) * 0.012 + Math.abs(Math.sin(s * 7)) * 0.07 * anda + Math.abs(Math.sin(s * 5)) * 0.16 * festa;
    corpo.scale.y = 1 + Math.sin(s * 2.1) * 0.008;
    cab.rotation.set(olhaX + Math.sin(s * 1.3) * 0.03 + fala * Math.sin(s * 6) * 0.03, olhaY, Math.sin(s * 0.9) * 0.05 + festa * Math.sin(s * 5) * 0.12);
    pe.rotation.x = Math.sin(s * 7) * 0.65 * anda; pd.rotation.x = -Math.sin(s * 7) * 0.65 * anda;
    be.rotation.set(-Math.sin(s * 7) * 0.7 * anda - mexe * (0.9 + Math.sin(s * 6) * 0.25) - fala * (0.35 + 0.25 * Math.sin(s * 3.1)), 0, -0.2 - festa * 2.3);
    bd.rotation.set(Math.sin(s * 7) * 0.7 * anda - aponta * 1.35 - mexe * (0.9 + Math.sin(s * 6 + 1) * 0.25) - fala * (0.35 + 0.25 * Math.sin(s * 3.1 + 2)) * (1 - acena), 0, 0.2 + acena * (2.35 + Math.sin(s * 8) * 0.28) + festa * 2.3);
    f.anima(s, fala, semente);
  };
  g.pose(0);
  return g;
}
export const gente = {
  cida: () => pessoa({ pele: '#e8ab80', camisa: COR.roxo, saia: '#8d7ff0', calca: '#e8ab80', cabelo: '#e9e7ef', estilo: 'coque', oculos: true, semente: 1 }),
  marcos: () => pessoa({ pele: '#d99a6c', camisa: COR.vermelho, calca: '#4d5a86', cabelo: '#3a241a', avental: '#fff6e8', barba: '#3a241a', chapeu: 'chef', semente: 2 }),
  julia: () => pessoa({ pele: '#c98a5e', camisa: COR.amarelo, calca: '#4a8cff', cabelo: '#2f1c14', estilo: 'longo', laco: COR.rosa, semente: 3 }),
  bruno: () => pessoa({ pele: '#e6a679', camisa: COR.verde, calca: '#5a4a78', cabelo: '#6b3f22', chapeu: 'bone', semente: 4 }),
  cliente: () => pessoa({ pele: '#a86d46', camisa: COR.coral, calca: '#3e4a72', cabelo: '#1f1512', estilo: 'coque', semente: 5 }),
};

// ------------------------------------------------------------ convidado-palavra: um bloco de Lego com rosto e o texto na barriga
export function palavra(txt, cor = COR.roxo, { h = 1.15, semente = 0, letra = '#ffffff', tam = 0.36 } = {}) {
  const w = Math.max(1.05, largura(txt, 100) / 100 * tam + 0.36);
  const g = new THREE.Group(); const c = grupo(); c.position.y = 0.26;
  c.add(caixa(w, h, 0.72, cor, 0, h / 2, 0, 0.17));
  const pinos = Math.max(2, Math.round(w / 0.62));
  for (let i = 0; i < pinos; i += 1) c.add(cilindro(0.15, 0.15, 0.14, cor, (i - (pinos - 1) / 2) * (w / pinos), h + 0.06, 0));
  const f = rosto(0.365, { y: h * 0.72, olho: 0.062, abre: 0.18 }); c.add(f);
  const t = texto(txt, { w: w - 0.12, h: 0.5, tam, cor: letra }); t.position.set(0, h * 0.27, 0.372); c.add(t);
  const pe = grupo(capsula(0.085, 0.13, '#3b3347', 0, -0.1, 0.02), caixa(0.2, 0.11, 0.28, '#3b3347', 0, -0.2, 0.07, 0.05)); const pd = pe.clone();
  pe.position.set(-w * 0.24, 0.26, 0); pd.position.set(w * 0.24, 0.26, 0);
  const br = (s) => { const b = grupo(capsula(0.07, 0.24, '#3b3347', 0, -0.17, 0), bola(0.1, '#ffffff', 0, -0.36, 0)); b.position.set(s * (w / 2 + 0.03), 0.26 + h * 0.5, 0); return b; };
  const be = br(-1); const bd = br(1);
  g.add(c, pe, pd, be, bd); g.w = w; g.h = h + 0.4; g.txt = t;
  g.pose = (t0, { fala = 0, anda = 0, acena = 0, festa = 0, dorme = 0 } = {}) => {
    const s = t0 + semente * 0.77;
    const y = Math.abs(Math.sin(s * 6)) * 0.12 * anda + Math.abs(Math.sin(s * 4.6)) * 0.3 * festa;
    c.position.y = 0.26 + y; be.position.y = bd.position.y = 0.26 + h * 0.5 + y;
    c.scale.y = 1 + Math.sin(s * 2.4) * 0.015 - (festa ? 0.05 * Math.cos(s * 9.2) : 0);
    c.rotation.z = Math.sin(s * 6) * 0.07 * anda + Math.sin(s * 1.6) * 0.018;
    pe.rotation.x = Math.sin(s * 6) * 0.8 * anda; pd.rotation.x = -pe.rotation.x;
    pe.position.y = pd.position.y = 0.26 + (festa ? y * 0.75 : 0);
    be.rotation.set(-pe.rotation.x, 0, -0.35 - festa * 2.2 - fala * (0.4 + 0.3 * Math.sin(s * 4)));
    bd.rotation.set(pe.rotation.x, 0, 0.35 + festa * 2.2 + acena * (2.3 + Math.sin(s * 9) * 0.3) + fala * (0.4 + 0.3 * Math.sin(s * 4 + 2)));
    f.anima(s, fala, semente);
  };
  g.pose(0);
  return g;
}

// ------------------------------------------------------------ objetos
export function robo(cor = '#dfe4f5') {
  const g = new THREE.Group(); const c = grupo();
  const tela = caixa(1.12, 0.74, 0.1, mat('#2b2550', { roughness: 0.25 }), 0, 1.95, 0.5, 0.05);
  const luz = mat('#7df0ff', { emissive: '#45d9ff', emissiveIntensity: 1.1 });
  const oe = bola(0.11, luz, -0.24, 2, 0.56); const od = bola(0.11, luz, 0.24, 2, 0.56);
  const boca = caixa(0.34, 0.07, 0.04, luz, 0, 1.74, 0.56, 0.03);
  const ant = bola(0.12, mat(COR.coral, { emissive: COR.coral, emissiveIntensity: 0.5 }), 0, 2.85, 0);
  const cab = grupo(caixa(1.45, 1.1, 0.98, cor, 0, 1.95, 0, 0.3), tela, oe, od, boca, cilindro(0.035, 0.035, 0.3, '#8a8fa8', 0, 2.62, 0), ant,
    cilindro(0.17, 0.17, 0.16, COR.roxo, -0.78, 1.95, 0), cilindro(0.17, 0.17, 0.16, COR.roxo, 0.78, 1.95, 0));
  cab.children.slice(-2).forEach((o) => { o.rotation.z = Math.PI / 2; });
  const br = (s) => { const b = grupo(capsula(0.12, 0.4, '#aab1cf', 0, -0.28, 0), bola(0.17, COR.roxo, 0, -0.62, 0)); b.position.set(s * 0.66, 1.15, 0); return b; };
  const be = br(-1); const bd = br(1);
  c.add(cab, caixa(1.1, 0.95, 0.75, cor, 0, 0.82, 0, 0.24), caixa(0.5, 0.3, 0.06, COR.roxo, 0, 0.92, 0.38, 0.05), be, bd);
  g.add(c, caixa(0.36, 0.3, 0.5, '#6f769a', -0.28, 0.16, 0.05, 0.1), caixa(0.36, 0.3, 0.5, '#6f769a', 0.28, 0.16, 0.05, 0.1));
  g.pose = (t, { fala = 0, festa = 0, triste = 0, mexe = 0 } = {}) => {
    c.position.y = Math.sin(t * 2) * 0.03 + Math.abs(Math.sin(t * 5)) * 0.2 * festa;
    cab.rotation.set(triste * 0.22, 0, Math.sin(t * 1.4) * 0.04 + triste * Math.sin(t * 22) * 0.02);
    const pisca = (t % 3.3) < 0.12 ? 0.15 : 1;
    oe.scale.set(1, triste ? 0.45 : pisca, 0.5); od.scale.copy(oe.scale);
    boca.scale.set(triste ? 0.6 : 1, fala ? 0.7 + 1.8 * Math.abs(Math.sin(t * 9) * Math.sin(t * 5.3)) : 1, 1);
    be.rotation.set(-mexe * (1 + Math.sin(t * 8) * 0.2), 0, -0.18 - festa * 2.4); bd.rotation.set(-mexe * (1 + Math.sin(t * 8 + 2) * 0.2), 0, 0.18 + festa * 2.4);
    ant.scale.setScalar(1 + Math.sin(t * 5) * 0.12);
  };
  g.pose(0);
  return g;
}
export function chama(s = 1) {
  const g = new THREE.Group();
  const cs = ['#ff6b2c', '#ff9a2e', '#ffd34d'].map((c, i) => { const o = malha(geo('chama', () => new THREE.LatheGeometry([[0, 0], [0.2, 0.06], [0.25, 0.2], [0.16, 0.42], [0.05, 0.66], [0, 0.74]].map(([a, b]) => new THREE.Vector2(a, b)), 16)), mat(c, { emissive: c, emissiveIntensity: 0.75, roughness: 1 })); o.castShadow = false; o.scale.setScalar(1 - i * 0.26); o.position.z = i * 0.06; g.add(o); return o; });
  g.anima = (t, k = 1) => cs.forEach((o, i) => { const b = 1 - i * 0.26; o.scale.set(b * s * k, b * s * k * (1 + Math.sin(t * 11 + i * 2 + g.position.x * 7) * 0.16), b * s * k); o.rotation.z = Math.sin(t * 8 + i + g.position.x * 5) * 0.1; });
  g.anima(0);
  return g;
}
export function fumaca(n = 9, cor = '#8b8794') {
  const g = new THREE.Group(); const bs = [];
  for (let i = 0; i < n; i += 1) { const m = new THREE.MeshStandardMaterial({ color: cor, transparent: true, opacity: 0.5, roughness: 1, depthWrite: false }); const o = bola(0.24, m, 0, 0, 0); o.castShadow = false; o.receiveShadow = false; g.add(o); bs.push(o); }
  g.anima = (t, k = 1) => bs.forEach((o, i) => { const u = ((t * 0.32 + i / n) % 1); o.position.set(Math.sin(u * 5 + i) * 0.3 * u + u * 0.5, u * 2.4, Math.cos(i * 3) * 0.2); o.scale.setScalar(0.35 + u * 1.7); o.material.opacity = Math.sin(Math.PI * u) * 0.42 * k; o.visible = k > 0.01; });
  g.anima(0);
  return g;
}
export function confete(n = 60) {
  const cs = [COR.coral, COR.amarelo, COR.verde, COR.agua, COR.rosa, COR.roxo]; const g = new THREE.Group(); const ps = [];
  for (let i = 0; i < n; i += 1) { const o = caixa(0.13, 0.08, 0.02, cs[i % 6], 0, 0, 0, 0.005); o.castShadow = false; g.add(o); ps.push(o); }
  g.anima = (u) => { g.visible = u > 0 && u < 3.2; if (g.visible) ps.forEach((o, i) => { const a = acaso(i) * 6.28; const v = 1 + acaso(i + 99) * 2.6; o.position.set(Math.cos(a) * v * Math.min(u, 1.4), 3.4 * acaso(i + 7) * Math.min(1, u * 3) + 1.6 * u - 1.9 * u * u * 0.55, Math.sin(a) * v * 0.6 * Math.min(u, 1.4)); o.rotation.set(u * 5 + i, u * 7 + i, i); }); };
  g.anima(0);
  return g;
}
export function arvore(s = 1, cor = COR.folha) {
  const g = grupo(cilindro(0.13, 0.19, 1, COR.madeira2, 0, 0.5, 0), bola(0.72, cor, 0, 1.6, 0), bola(0.5, cor, -0.45, 1.3, 0.15), bola(0.52, cor, 0.45, 1.35, 0.05), bola(0.42, cor, 0.08, 2.15, 0)); g.scale.setScalar(s); return g;
}
export function varal(x0, x1, y, z, n = 11) { // luzinhas de festa
  const g = new THREE.Group(); const cs = ['#ffd34d', '#ff8f6b', '#7fe0c0', '#ff9fc0', '#8fc4ff']; const ps = []; const ls = [];
  for (let i = 0; i <= n; i += 1) { const u = i / n; const p = new THREE.Vector3(mix(x0, x1, u), y - Math.sin(Math.PI * u) * 0.65, z); ps.push(p); if (i && i < n) { const b = bola(0.1, mat(cs[i % 5], { emissive: cs[i % 5], emissiveIntensity: 0.9 }), p.x, p.y - 0.13, z); b.castShadow = false; g.add(b); ls.push(b); } }
  g.add(malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ps), 40, 0.016, 5), '#6b6480'));
  g.anima = (t) => ls.forEach((b, i) => b.scale.setScalar(1 + Math.sin(t * 3 + i * 1.7) * 0.18));
  return g;
}
export function bandeirinhas(x0, x1, y, z, n = 10) {
  const g = new THREE.Group(); const cs = [COR.coral, COR.amarelo, COR.verde, COR.agua, COR.rosa];
  const f = geo('bandeira', () => { const s = new THREE.Shape(); s.moveTo(-0.17, 0); s.lineTo(0.17, 0); s.lineTo(0.17, -0.42); s.lineTo(0, -0.28); s.lineTo(-0.17, -0.42); return new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false }); });
  const ps = [];
  for (let i = 0; i <= n; i += 1) { const u = i / n; const p = new THREE.Vector3(mix(x0, x1, u), y - Math.sin(Math.PI * u) * 0.5, z); ps.push(p); if (i < n) { const v = (i + 0.5) / n; const b = malha(f, cs[i % 5], mix(x0, x1, v), y - Math.sin(Math.PI * v) * 0.5, z); g.add(b); } }
  g.add(malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ps), 40, 0.016, 5), '#f4efe6'));
  g.anima = (t) => g.children.forEach((b, i) => { if (i < n) b.rotation.x = Math.sin(t * 2 + i) * 0.16; });
  return g;
}
export function balaoFesta(cor) {
  const b = bola(0.42, mat(cor, { roughness: 0.3 }), 0, 0, 0); b.scale.y = 1.18;
  const f = cilindro(0.008, 0.008, 1.3, '#ffffff', 0, -1.15, 0); f.castShadow = false;
  return grupo(b, malha(geo('noBalao', () => new THREE.ConeGeometry(0.07, 0.1, 10)), cor, 0, -0.52, 0), f);
}
export function geladeira() {
  return grupo(caixa(1.2, 2.3, 1, mat('#dff1fb', { roughness: 0.35 }), 0, 1.15, 0, 0.16), caixa(1.12, 0.03, 0.02, '#9fbccd', 0, 1.6, 0.5, 0.01), caixa(0.07, 0.5, 0.09, '#9fb4c4', -0.42, 1.95, 0.53, 0.03), caixa(0.07, 0.8, 0.09, '#9fb4c4', -0.42, 1.0, 0.53, 0.03));
}
export function churrasqueira() {
  const g = grupo(caixa(2.1, 0.7, 1.1, '#4a4656', 0, 0.95, 0, 0.18), caixa(1.9, 0.08, 0.95, '#2d2a36', 0, 1.31, 0, 0.03));
  for (let i = 0; i < 9; i += 1) g.add(caixa(0.035, 0.035, 1, '#b9bcc9', -0.8 + i * 0.2, 1.47, 0, 0.015));
  [[-0.85, 0.4], [0.85, 0.4], [-0.85, -0.4], [0.85, -0.4]].forEach(([x, z]) => g.add(cilindro(0.05, 0.05, 0.65, '#77738a', x, 0.32, z)));
  g.add(caixa(0.7, 0.06, 0.8, COR.madeira, 1.4, 1.2, 0, 0.03));
  g.fogo = [-0.6, -0.2, 0.2, 0.6].map((x, i) => { const c = chama(0.55); c.position.set(x, 1.3, (i % 2) * 0.24 - 0.1); g.add(c); return c; });
  return g;
}
export function carne() {
  const m = new THREE.MeshStandardMaterial({ color: '#c4553f', roughness: 0.55 });
  const o = caixa(0.8, 0.2, 0.56, m, 0, 0, 0, 0.09); const osso = capsula(0.06, 0.22, '#fff3df', 0.5, 0, 0); osso.rotation.z = Math.PI / 2;
  const g = grupo(o, osso); g.queima = (k) => m.color.set('#c4553f').lerp(new THREE.Color('#1f1a1c'), k); return g;
}
export function celular(w = 2.4, h = 4.4) {
  const g = grupo(caixa(w, h, 0.26, mat('#2b2b40', { roughness: 0.35 }), 0, h / 2, 0, 0.24), caixa(w - 0.2, h - 0.24, 0.03, mat('#eef0ff', { roughness: 0.3 }), 0, h / 2, 0.13, 0.015));
  return g;
}
export function livro(cor, w = 1.5, h = 0.26, d = 1.05) {
  return grupo(caixa(w, h, d, cor, 0, h / 2, 0, 0.04), caixa(w - 0.06, h - 0.1, d - 0.02, '#fffaf0', 0.05, h / 2, 0.03, 0.02));
}
export function folha(txt = '') {
  const g = grupo(caixa(1, 1.36, 0.04, '#fffdf6', 0, 0, 0, 0.018));
  for (let i = 0; i < 6; i += 1) g.add(caixa(i % 3 === 2 ? 0.45 : 0.72, 0.05, 0.015, i === 2 ? COR.verde : '#c5cadb', i % 3 === 2 ? -0.135 : 0, 0.42 - i * 0.16, 0.026, 0.005));
  if (txt) { const t = texto(txt, { w: 0.9, h: 0.3, tam: 0.22 }); t.position.set(0, -0.5, 0.03); g.add(t); }
  return g;
}
export function sofa(cor = '#ff9a7a') {
  return grupo(caixa(3, 0.55, 1.1, cor, 0, 0.45, 0, 0.18), caixa(3, 1.05, 0.4, cor, 0, 0.95, -0.42, 0.18), caixa(0.42, 0.85, 1.15, cor, -1.45, 0.62, 0, 0.17), caixa(0.42, 0.85, 1.15, cor, 1.45, 0.62, 0, 0.17), caixa(1.22, 0.24, 0.85, '#ffb79e', -0.62, 0.78, 0.08, 0.1), caixa(1.22, 0.24, 0.85, '#ffb79e', 0.62, 0.78, 0.08, 0.1));
}
export function planta(s = 1) {
  const g = grupo(cilindro(0.3, 0.22, 0.5, '#e88a5f', 0, 0.25, 0));
  for (let i = 0; i < 7; i += 1) { const f = bola(0.22, i % 2 ? '#4fae62' : '#6cc67a', 0, 0, 0); f.scale.set(0.5, 1.7, 0.28); const p = grupo(f); f.position.y = 0.36; p.position.y = 0.5; p.rotation.set(0.5, i * 0.9, 0, 'YXZ'); g.add(p); }
  g.scale.setScalar(s); return g;
}
export function casa() {
  const g = new THREE.Group(); const parede = '#ffe2bd';
  g.add(caixa(5.4, 3.3, 3.4, parede, 0, 1.65, 0, 0.1), caixa(5.6, 0.35, 3.6, '#e9b98d', 0, 0.17, 0, 0.06));
  const te = geo('telhado', () => { const s = new THREE.Shape(); s.moveTo(-3.2, 0); s.lineTo(0, 2); s.lineTo(3.2, 0); s.lineTo(2.9, -0.22); s.lineTo(-2.9, -0.22); return new THREE.ExtrudeGeometry(s, { depth: 4, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 3 }); });
  g.add(malha(te, '#ee7a5c', 0, 3.35, -2), caixa(0.6, 1.3, 0.6, '#d98d6d', 1.7, 4.6, -0.5, 0.05), caixa(0.74, 0.16, 0.74, '#fff3df', 1.7, 5.25, -0.5, 0.04));
  const luz = mat('#ffe9a3', { emissive: '#ffcf5c', emissiveIntensity: 0.75 });
  [-1.85, 1.85].forEach((x) => { g.add(caixa(1.25, 1.2, 0.12, '#ffffff', x, 1.95, 1.7, 0.05), caixa(1, 0.96, 0.06, luz, x, 1.95, 1.76, 0.02), caixa(0.06, 0.96, 0.05, '#ffffff', x, 1.95, 1.8, 0.01), caixa(1, 0.06, 0.05, '#ffffff', x, 1.95, 1.8, 0.01), caixa(1.3, 0.28, 0.32, COR.madeira, x, 1.22, 1.82, 0.06));
    for (let i = 0; i < 4; i += 1) g.add(bola(0.15, [COR.rosa, COR.amarelo, COR.coral, '#ffffff'][i], x - 0.45 + i * 0.3, 1.45, 1.86)); });
  const vao = caixa(1.35, 2.3, 0.1, luz, 0, 1.25, 1.68, 0.04); const batente = [caixa(0.16, 2.45, 0.24, '#ffffff', -0.74, 1.25, 1.74, 0.04), caixa(0.16, 2.45, 0.24, '#ffffff', 0.74, 1.25, 1.74, 0.04), caixa(1.64, 0.18, 0.24, '#ffffff', 0, 2.5, 1.74, 0.04)];
  const porta = grupo(caixa(1.3, 2.25, 0.12, COR.roxo, 0.65, 0, 0, 0.05), bola(0.08, COR.amarelo, 1.12, -0.05, 0.1), caixa(0.8, 0.7, 0.04, '#8d7ff0', 0.65, 0.55, 0.06, 0.04)); porta.position.set(-0.65, 1.27, 1.76);
  g.add(vao, ...batente, porta, caixa(1.9, 0.16, 0.9, '#d9c3a8', 0, 0.08, 2.1, 0.05)); g.porta = porta;
  return g;
}
/* Tubo curvo com bolinhas correndo: "informação passando" de a para b */
export function fluxo(a, b, { cor = COR.roxo, alto = 0.9, r = 0.05, n = 6 } = {}) {
  const A = new THREE.Vector3(...a); const B = new THREE.Vector3(...b); const m = A.clone().lerp(B, 0.5); m.y += alto;
  const c = new THREE.QuadraticBezierCurve3(A, m, B); const g = new THREE.Group();
  const tubo = malha(new THREE.TubeGeometry(c, 40, r, 8), mat(cor, { transparent: true, opacity: 0.45 })); tubo.castShadow = false;
  const bs = Array.from({ length: n }, () => { const o = bola(r * 2.3, mat(cor, { emissive: cor, emissiveIntensity: 0.5 }), 0, 0, 0); o.castShadow = false; return o; });
  g.add(tubo, ...bs); const total = tubo.geometry.index.count;
  g.anima = (t, k = 1) => { g.visible = k > 0.01; tubo.geometry.setDrawRange(0, Math.floor(total * k / 3) * 3); bs.forEach((o, i) => { const u = (t * 0.45 + i / n) % 1; o.visible = u < k; o.position.copy(c.getPoint(u)); }); };
  g.anima(0, 0);
  return g;
}
export function chaoStudio(cor, raio = 40) { const o = malha(geo(`chao${raio}`, () => new THREE.CircleGeometry(raio, 48)), mat(cor, { roughness: 0.95 })); o.rotation.x = -Math.PI / 2; o.castShadow = false; return o; }
