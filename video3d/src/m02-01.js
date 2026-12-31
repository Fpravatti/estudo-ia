// Aula 1 do Módulo 2: a festa das palavras.
import {
  THREE, COR, clamp, mix, suave, pulo, quica, acaso, mat, caixa, bola, cilindro, capsula, anel, grupo, em, escala, texto, placa, balao, gente, pessoa, palavra, robo,
  chama, fumaca, confete, arvore, varal, bandeirinhas, balaoFesta, geladeira, churrasqueira, carne, celular, livro, folha, sofa, planta, casa, fluxo,
} from './lib.js';

const lin = (k) => k;
const cerca = (n, z) => { const g = grupo(caixa(n * 0.62, 0.12, 0.08, '#fff6e6', 0, 0.55, 0, 0.03), caixa(n * 0.62, 0.12, 0.08, '#fff6e6', 0, 1.05, 0, 0.03)); for (let i = 0; i < n; i += 1) g.add(caixa(0.36, 1.45, 0.1, '#ffffff', (i - (n - 1) / 2) * 0.62, 0.72, 0.05, 0.05)); g.position.z = z; return g; };
const nuvem = (x, y, z, s = 1) => { const g = grupo(bola(0.7, '#ffffff', 0, 0, 0), bola(0.52, '#ffffff', -0.75, -0.12, 0), bola(0.58, '#ffffff', 0.75, -0.08, 0), bola(0.4, '#ffffff', 1.3, -0.2, 0)); g.traverse((o) => { o.castShadow = false; }); return em(g, x, y, z, 0, s); };
const pisoSala = (S, parede = '#ffd9c4', piso = '#d99f6f', z = -3) => { S.ambiente('sala', parede, piso); S.add(caixa(34, 14, 0.3, parede, 0, 7, z, 0.02), caixa(34, 0.34, 0.4, '#ffffff', 0, 0.17, z + 0.2, 0.03)); };
const quadrinho = (x, y, z, c1, c2) => em(grupo(caixa(1.15, 0.95, 0.08, '#ffffff', 0, 0, 0, 0.03), caixa(0.95, 0.75, 0.05, c1, 0, 0, 0.03, 0.01), bola(0.2, c2, 0.15, 0.08, 0.02)), x, y, z);
const abajur = () => grupo(cilindro(0.3, 0.34, 0.08, '#6b5a8c', 0, 0.04, 0), cilindro(0.035, 0.035, 1.9, '#6b5a8c', 0, 1, 0), cilindro(0.3, 0.48, 0.55, mat('#ffe2a0', { emissive: '#ffc766', emissiveIntensity: 0.55 }), 0, 2.1, 0));
const cores = [COR.agua, COR.amarelo, COR.coral, COR.roxo, COR.verde];

// ---------------------------------------------------------------- "Complete a frase": o quintal
function frase(S) {
  S.ambiente('dia', '#bfe6ff', COR.grama);
  const luz = varal(-5, 5, 5.35, -2.3); const g = churrasqueira(); g.position.set(-1.35, 0, 0);
  const m = carne(); m.position.set(-1.35, 1.6, 0.05); const f = fumaca(10); f.position.set(-1.3, 1.7, 0);
  const tio = gente.marcos(); tio.position.set(1.15, 0, -0.05); tio.rotation.y = -0.35;
  const espatula = grupo(cilindro(0.03, 0.03, 0.8, COR.madeira2, 0, -0.95, 0), caixa(0.24, 0.3, 0.03, '#b9bcc9', 0, -1.45, 0, 0.02)); tio.be.add(espatula);
  S.add(cerca(16, -2.8), em(arvore(1.5), -4, 0, -4.4), em(arvore(1.25, '#66bf6b'), 4.2, 0, -4), nuvem(-2.6, 7, -9, 1.1), nuvem(3.4, 7.8, -10, 0.9), luz, g, m, f, tio);
  for (let i = 0; i < 16; i += 1) { const x = (acaso(i) - 0.5) * 9; const z = 1.6 + acaso(i + 40) * 2; S.add(cilindro(0.015, 0.015, 0.22, COR.folha, x, 0.1, z), bola(0.075, [COR.amarelo, '#ffffff', COR.rosa][i % 3], x, 0.24, z)); }
  const faixa = placa('…o meu tio queimou a ____', { w: 5.7, h: 0.95, tam: 0.46 }); faixa.position.set(0, 4.35, 0.6);
  const op = [['carne', '#3fbf7f'], ['linguiça', COR.amarelo], ['mão', COR.agua]].map(([t, c], i) => { const p = placa(t, { h: 0.78, tam: 0.42, fundo: c, cor: i === 1 ? '#3b2a10' : '#ffffff' }); p.position.set([-1.95, 0.05, 1.95][i], 3.25, 0.9); return p; });
  const gel = geladeira(); const xis = grupo(caixa(1.5, 0.28, 0.16, COR.vermelho, 0, 0, 0, 0.07), caixa(1.5, 0.28, 0.16, COR.vermelho, 0, 0, 0, 0.07)); xis.children[0].rotation.z = 0.78; xis.children[1].rotation.z = -0.78;
  S.add(faixa, ...op, gel, xis);
  S.cams([['frase', 0, [0.4, 3.1, 14.2], [0, 2.75, 0]], ['carne', 0, [-0.6, 3, 11.9], [-0.1, 2.55, 0]], ['nunca', 0, [0.6, 3.1, 13.4], [0.3, 2.6, 0]]]);
  return (t) => {
    const q = S.p('carne', 1.6); const n = S.desde('nunca');
    luz.anima(t); g.fogo.forEach((c) => c.anima(t, 1 + q * 0.9)); m.queima(q); m.position.y = 1.6 + Math.abs(Math.sin(t * 3)) * 0.05; f.anima(t, 0.25 + 0.75 * q);
    escala(faixa, S.p('frase', 0.6, 0.3, pulo)); if (n > 0) escala(faixa, 1);
    op.forEach((p, i) => { escala(p, S.p('carne', 0.45, [0.5, 3.0, 4.6][i], pulo) * (1 - S.p('nunca', 0.3))); p.rotation.z = Math.sin(t * 2 + i) * 0.04; });
    const u = clamp(S.desde('nunca', 0.5) / 0.9); gel.visible = u > 0; gel.position.set(3, 7 * (1 - quica(u)), 0.9); gel.rotation.set(0, -0.4, Math.sin(u * 9) * 0.08 * (1 - u));
    escala(xis, S.p('nunca', 0.4, 1.7, pulo)); xis.position.set(3, 1.5, 1.75);
    tio.pose(t, { mexe: q < 1 && n < 0 ? 1 : 0.3, festa: n > 0.9 && n < 2.2 ? 0.7 : 0, fala: 0, olhaY: n > 0.8 ? 0.7 : -0.3 });
  };
}

// ---------------------------------------------------------------- as pistas na cabeça
function cabeca(S) {
  S.ambiente('noite', '#6a5fc4', '#7a6ed6');
  const j = gente.julia(); j.position.set(0, 0, 1.4);
  const nuv = grupo(...[[0, 0, 1.25], [-1.5, -0.1, 0.95], [1.5, -0.1, 0.95], [-2.6, -0.3, 0.65], [2.6, -0.3, 0.65], [-0.8, 0.6, 0.95], [0.8, 0.6, 0.95]].map(([x, y, r]) => { const b = bola(r, mat('#ffffff', { roughness: 0.9 }), x, y, 0); b.scale.z = 0.35; b.castShadow = false; return b; })); nuv.position.set(0, 4.55, -0.9);
  const a = palavra('churrasco', COR.coral, { semente: 1 }); const b = palavra('queimou', COR.roxo, { semente: 2 }); a.position.set(-1.95, 0.2, 0.4); b.position.set(1.95, 0.2, 0.4);
  const c = placa('carne', { h: 0.95, tam: 0.56, fundo: COR.verde, cor: '#ffffff' }); c.position.set(0, 4.55, -0.2);
  const f1 = fluxo([-1.95, 1.9, 0.4], [-0.55, 4.4, -0.1], { cor: '#ffd34d', alto: 0.6 }); const f2 = fluxo([1.95, 1.9, 0.4], [0.55, 4.4, -0.1], { cor: '#ffd34d', alto: 0.6 });
  const est = Array.from({ length: 26 }, (_, i) => { const o = bola(0.05, mat('#fff3b8', { emissive: '#fff3b8', emissiveIntensity: 1 }), (acaso(i) - 0.5) * 13, 1 + acaso(i + 50) * 7, -5 - acaso(i + 9) * 3); o.castShadow = false; return o; });
  const cf = confete(46); cf.position.set(0, 4.2, 0.2);
  S.add(j, nuv, a, b, c, f1, f2, ...est, cf);
  S.cams([['cabeca', 0, [0, 2.6, 9.4], [0, 1.6, 0]], ['cabeca', 1.2, [0, 3.3, 14], [0, 2.95, 0]]]);
  S.titulos([['cabeca', 'as pistas importantes', 4.2], ['cabeca', 'a continuação mais provável', 8.6]]);
  return (t) => {
    escala(nuv, S.p('cabeca', 0.7, 1.4, pulo)); nuv.children.forEach((o, i) => { o.position.z = Math.sin(t * 1.5 + i) * 0.06; });
    const e1 = S.p('cabeca', 0.5, 4.2, pulo); const e2 = S.p('cabeca', 0.5, 5.2, pulo); escala(a, e1); escala(b, e2);
    a.pose(t, { festa: 0.6 }); b.pose(t, { festa: 0.6 });
    f1.anima(t, S.p('cabeca', 1.2, 6.8)); f2.anima(t, S.p('cabeca', 1.2, 7.2)); escala(c, S.p('cabeca', 0.6, 8.5, pulo)); c.rotation.z = Math.sin(t * 2) * 0.04; cf.anima(S.desde('cabeca', 8.6));
    est.forEach((o, i) => o.scale.setScalar(0.7 + 0.6 * Math.abs(Math.sin(t * 1.4 + i))));
    j.pose(t, { aponta: 0, olhaX: -0.2 * S.p('cabeca', 0.6, 1.4), acena: 0, festa: S.desde('cabeca', 8.6) > 0 ? 0.6 : 0 });
  };
}

// ---------------------------------------------------------------- o teclado do celular
function teclado(S) {
  S.ambiente('dia', '#ffd3df', '#ffbccd');
  const cel = celular(3.5, 5.3); const teclas = [];
  for (let l = 0; l < 4; l += 1) for (let k = 0; k < (l === 3 ? 3 : 7 - (l === 2 ? 1 : 0)); k += 1) {
    const n = l === 3 ? 3 : 7 - (l === 2 ? 1 : 0); const w = l === 3 ? (k === 1 ? 1.6 : 0.62) : 0.38;
    const x = l === 3 ? [-1.2, 0, 1.2][k] : (k - (n - 1) / 2) * 0.44; const o = caixa(w, 0.38, 0.14, l === 3 && k === 2 ? COR.roxo : '#ffffff', x, 1.75 - l * 0.46, 0.2, 0.07); cel.add(o); teclas.push(o);
  }
  const msg = placa('o meu tio queimou a', { w: 2.95, h: 0.6, tam: 0.29, fundo: '#d9f7e5' }); msg.position.set(0, 4.25, 0.2); cel.add(msg);
  const sug = ['carne', 'mão', 'festa'].map((s, i) => { const p = placa(s, { w: 1.02, h: 0.52, tam: 0.27, fundo: [COR.verde, COR.agua, COR.amarelo][i], cor: i === 2 ? '#3b2a10' : '#ffffff' }); p.position.set((i - 1) * 1.08, 2.42, 0.3); cel.add(p); return p; });
  cel.rotation.x = -0.08; S.add(cel, em(planta(1.1), -3.4, 0, -1.4), em(planta(0.8), 3.3, 0, -0.9), nuvem(-3.4, 5.8, -5), nuvem(3.6, 6.6, -6));
  S.cams([['teclado', 0, [2.4, 3.6, 14], [0, 2.7, 0]], ['teclado', 1.8, [0.5, 3.2, 10.6], [0, 2.95, 0]]]);
  S.titulos([['teclado', 'as três sugestões do teclado', 2.2]]);
  return (t) => { cel.position.y = Math.sin(t * 1.4) * 0.05; cel.rotation.y = Math.sin(t * 0.7) * 0.12; teclas.forEach((k, i) => { k.position.z = 0.2 - 0.07 * Math.max(0, Math.sin(t * 5 + i * 2.3) - 0.85) * 6; });
    sug.forEach((p, i) => { escala(p, S.p('teclado', 0.5, 2 + i * 0.35, pulo)); p.position.z = 0.32 + Math.max(0, Math.sin(t * 2.6 - i * 1.1)) * 0.16; }); };
}

function llm(S) {
  S.ambiente('noite', '#453a96', '#5a4cba');
  const r = robo(); r.position.set(0, 0.35, 0); const base = cilindro(1.7, 1.9, 0.35, '#7f70e6', 0, 0.17, 0); const aro = anel(1.75, 0.05, mat('#ffd34d', { emissive: '#ffc845', emissiveIntensity: 0.9 }), 0, 0.36, 0); aro.rotation.x = Math.PI / 2;
  const ps = 'No churrasco de domingo o meu tio queimou a carne da festa'.split(' ').map((w, i) => { const p = placa(w, { h: 0.55, tam: 0.33, fundo: [...cores, COR.rosa][i % 6], cor: i % 6 === 1 ? '#3b2a10' : '#ffffff' }); return p; });
  S.add(r, base, aro, ...ps);
  S.cams([['llm', 0, [0, 2.6, 9.6], [0, 2, 0]], ['llm', 1.4, [0, 3.2, 13.6], [0, 2.5, 0]]]);
  S.titulos([['llm', 'LLM = completador de frases gigante', 2.5]]);
  return (t) => { r.pose(t, { fala: 1, mexe: 0.4 }); ps.forEach((p, i) => { const a = -t * 0.42 + i * 6.283 / ps.length; escala(p, S.p('llm', 0.5, 0.5 + i * 0.14, pulo)); p.position.set(Math.sin(a) * 2.75, 1.4 + i * 0.27 + Math.sin(t + i) * 0.1, Math.cos(a) * 2.6); }); };
}

// ---------------------------------------------------------------- a casa da Dona Cida (fora)
function fora(S, noite) {
  S.ambiente('tarde', '#ffc9a8', '#93c97e');
  const c = casa(); const l = varal(-4.6, 4.6, 4.9, 2.6, 13); const bl = [COR.coral, COR.amarelo, COR.rosa].map((k, i) => { const b = balaoFesta(k); b.position.set(1.35 + i * 0.42, 3 + i * 0.35, 2.4 - i * 0.15); return b; });
  S.add(c, l, ...bl, em(arvore(1.7), -4.6, 0, 0.2), em(arvore(1.35, '#66bf6b'), 4.9, 0, -0.6), nuvem(-4.2, 7.6, -8), nuvem(4, 8.4, -9, 0.8), caixa(1.7, 0.06, 9, '#f1d9b5', 0, 0.02, 6.4, 0.02));
  for (let i = 0; i < 6; i += 1) S.add(bola(0.42, i % 2 ? COR.folha : '#6cc67a', (i < 3 ? -1 : 1) * (1.55 + (i % 3) * 0.7), 0.3, 2.25));
  return { c, anima: (t) => { l.anima(t); bl.forEach((b, i) => { b.position.y = 3 + i * 0.35 + Math.sin(t * 1.3 + i * 2) * 0.12; b.rotation.z = Math.sin(t + i) * 0.08; }); } };
}
function cenaCasa(S) {
  const k = fora(S); const cida = gente.cida(); cida.position.set(-1.25, 0.12, 3.2); S.add(cida);
  S.cams([['casa', 0, [6, 6.4, 20], [0, 2.8, 0]], ['casa', 0.6, [0.6, 2.9, 14.6], [0, 2.65, 0]]]);
  S.titulos([['casa', 'A festa das palavras', 1.4]]);
  return (t) => { k.anima(t); k.c.porta.rotation.y = -1.9 * S.p('casa', 1, 1.6); cida.pose(t, { acena: S.p('casa', 0.5, 0.8), fala: 0.7 }); };
}
function porta(S) {
  const k = fora(S); k.c.porta.rotation.y = -1.9; const cida = gente.cida(); cida.position.set(-2.15, 0.1, 2.9); cida.rotation.y = 0.7; S.add(cida);
  const fila = ['domingo', 'meu', 'tio', 'queimou'].map((w, i) => { const p = palavra(w, cores[(i + 1) % 5], { semente: i }); S.add(p); return p; });
  const gr = palavra('churrasqueira', COR.coral, { semente: 7 }); const a = palavra('churras', COR.coral, { semente: 8 }); const b = palavra('queira', '#ff9a7e', { semente: 9 });
  const tes = grupo(...[-1, 1].map((s) => { const g = grupo(caixa(0.17, 1.5, 0.05, '#e6e9f5', 0, 0.75, 0, 0.03), anel(0.24, 0.07, COR.roxo, 0, -0.32, 0)); g.userData.s = s; return g; }));
  const cf = confete(36); cf.position.set(0, 0.8, 5.6); S.add(gr, a, b, tes, cf);
  S.cams([['porta', 0, [4.6, 3.6, 13.6], [0, 1.9, 2.5]], ['corte', -0.3, [0, 2.5, 13.6], [0, 1.85, 4.4]]]);
  S.titulos([['porta', '1. A porta', 0.4], ['corte', 'cada pedaço é um token', 3.3]]);
  return (t) => {
    k.anima(t); cida.pose(t, { acena: 0.8, fala: 0.6 });
    const u = S.desde('porta'); const n = S.desde('corte');
    fila.forEach((p, i) => { const z = Math.max(2.2, 6.2 + i * 1.75 - u * 0.95); p.visible = z > 2.3 && n < 0; p.position.set(0, z < 3 ? 0.12 : 0, z); p.rotation.y = Math.PI * 0.86; p.rotation.y = 0.5; p.scale.setScalar(0.8 * clamp((z - 2.2) * 1.6, 0.25, 1)); p.pose(t, { anda: 1 }); });
    const corta = S.p('corte', 0.35, 1.5, lin); const abre = S.p('corte', 0.6, 1.8, pulo);
    gr.visible = n > 0 && abre <= 0; gr.position.set(0, 0, 5.4); escala(gr, S.p('corte', 0.5, 0, pulo)); if (abre > 0) gr.visible = false; gr.pose(t, { festa: 0.2 });
    [a, b].forEach((p, i) => { p.visible = abre > 0; p.position.set((i ? 1 : -1) * mix(0.75, 1.25, abre), 0, 5.4); p.pose(t, { festa: abre > 0.9 ? 0.7 : 0 }); });
    tes.visible = n > 0.5 && n < 2.6; tes.position.set(0.1, 3.2 - corta * 0.9 + S.p('corte', 0.5, 2.1) * 2, 5.9); tes.rotation.z = Math.PI; tes.children.forEach((g) => { g.rotation.z = g.userData.s * mix(0.42, 0.06, corta); }); cf.anima(S.desde('corte', 1.8));
  };
}

// ---------------------------------------------------------------- a carta de Super Trunfo
function cartaTrunfo(nome, cor, notas) {
  const g = new THREE.Group(); g.add(caixa(2.15, 3.1, 0.12, '#ffffff', 0, 0, 0, 0.16), caixa(1.95, 2.9, 0.05, cor, 0, 0, 0.05, 0.12), caixa(1.75, 1.42, 0.05, '#fffaf0', 0, -0.6, 0.075, 0.08));
  const w = palavra(nome, cor, { semente: nome.length, h: 0.95 }); w.scale.setScalar(Math.min(0.66, 1.45 / w.w)); w.position.set(0, 0.2, 0.2); g.add(w);
  const bs = notas.map(([n, v], i) => { const y = -0.18 - i * 0.42; const t = texto(n, { w: 0.86, h: 0.32, tam: 0.22, alinha: 'left' }); t.position.set(-0.42, y, 0.115); const tr = caixa(0.5, 0.13, 0.03, '#e3dfee', 0.32, y, 0.1, 0.06); const b = caixa(0.5, 0.13, 0.05, cor, 0, 0, 0, 0.06); const bb = grupo(b); b.position.x = 0.25; bb.position.set(0.07, y, 0.11); const q = texto(String(v), { w: 0.3, h: 0.32, tam: 0.25 }); q.position.set(0.72, y, 0.115); g.add(t, tr, bb, q); return [bb, v]; });
  const verso = new THREE.Group(); verso.add(caixa(1.95, 2.9, 0.05, '#2b2550', 0, 0, -0.05, 0.12)); const nums = texto('0,91  0,83\n−0,12  0,40\n0,07  −0,66\n0,28  0,55\n−0,31  0,74\n0,19  −0,08', { w: 1.8, h: 2.5, tam: 0.33, cor: '#8df0ff' }); nums.position.set(0, 0, -0.085); nums.rotation.y = Math.PI; verso.add(nums); g.add(verso);
  g.anima = (t, k) => { w.pose(t, { festa: 0.25 }); bs.forEach(([b, v], i) => { b.scale.x = Math.max(0.02, v / 10 * suave(clamp(k * 2 - i * 0.3))); }); };
  return g;
}
function salaCartas(S) { pisoSala(S, '#cfe3ff', '#c99667'); const b = bandeirinhas(-5.5, 5.5, 6.6, -2.7, 16); S.add(b, quadrinho(-3.6, 4.4, -2.8, COR.agua, COR.amarelo), quadrinho(3.7, 4.6, -2.8, COR.rosa, '#ffffff'), em(planta(1.1), 4.2, 0, -1.7), caixa(3.4, 0.16, 1.2, COR.madeira, 0, 1.15, 0.6, 0.06), caixa(3.1, 1.1, 0.95, COR.madeira2, 0, 0.55, 0.6, 0.06)); return b; }
function carta(S) {
  const b = salaCartas(S); const cida = gente.cida(); cida.position.set(-2.55, 0, 0.7); cida.rotation.y = 0.5; S.add(cida);
  const a = cartaTrunfo('churrasco', COR.coral, [['comida', 9], ['festa', 8], ['tristeza', 1]]); const l = cartaTrunfo('linguiça', COR.verde, [['comida', 9], ['festa', 7], ['tristeza', 1]]); const g = cartaTrunfo('geladeira', COR.azul, [['comida', 4], ['festa', 1], ['tristeza', 1]]);
  S.add(a, l, g); const cf = confete(30); cf.position.set(0, 2.6, 1.6); S.add(cf);
  S.cams([['carta', 0, [-1, 3.2, 13], [-0.4, 2.6, 0]], ['carta', 3.2, [0.6, 3, 9], [0.15, 2.9, 1]], ['carta2', 0, [0, 3.1, 10.4], [0, 2.9, 1]]]);
  S.titulos([['carta', '2. A carta', 0.4], ['carta2', 'notas parecidas', 1], ['carta3', 'notas bem diferentes', 0.8]]);
  return (t) => {
    const k = S.p('carta', 0.9, 1.2, pulo); const d = S.p('carta2', 0.8); const e = S.p('carta3', 0.8);
    escala(a, k); a.position.set(mix(0.3, -1.25, d) - e * 6, 2.95 + Math.sin(t * 1.5) * 0.06, 1.5); a.rotation.y = (1 - k) * 5 + Math.sin(t * 0.9) * 0.14; a.anima(t, S.p('carta', 3, 5, lin));
    escala(l, S.p('carta2', 0.7, 0.3, pulo)); l.position.set(mix(1.25, -1.25, e), 2.95 + Math.sin(t * 1.5 + 1) * 0.06, 1.5); l.rotation.y = Math.sin(t * 0.9 + 1) * 0.14; l.anima(t, S.p('carta2', 1.5, 0.6, lin));
    escala(g, S.p('carta3', 0.7, 0.3, pulo)); g.position.set(1.25, 2.95 + Math.sin(t * 1.5 + 2) * 0.06, 1.5); g.rotation.y = Math.sin(t * 0.9 + 2) * 0.14; g.anima(t, S.p('carta3', 1.5, 0.6, lin));
    cida.position.x = -2.55 - 1.1 * d; cida.pose(t, { fala: 1, aponta: 0.6 * (1 - d) }); b.anima(t); cf.anima(S.desde('carta', 1.9));
  };
}
function embedding(S) {
  S.ambiente('noite', '#3f378c', '#5145ab');
  const a = cartaTrunfo('churrasco', COR.coral, [['comida', 9], ['festa', 8], ['tristeza', 1]]); S.add(a);
  const ns = Array.from({ length: 46 }, (_, i) => { const p = texto(`${acaso(i) > 0.5 ? '' : '−'}0,${String(Math.floor(acaso(i + 5) * 90) + 10)}`, { w: 0.9, h: 0.4, tam: 0.32, cor: ['#8df0ff', '#ffd766', '#ffb0c8', '#b9f5cf'][i % 4] }); return p; }); S.add(...ns);
  const livros = [COR.coral, COR.verde, COR.agua, COR.amarelo].map((c, i) => em(livro(c), -3 + i * 0.05, i * 0.27, 0.6, i * 0.25)); const r = robo(); r.scale.setScalar(0.72); r.position.set(2.75, 0, 0.8); r.rotation.y = -0.5; S.add(...livros, r);
  S.cams([['embedding', 0, [0, 3, 8.4], [0, 2.8, 0]], ['embedding', 3, [0, 3.2, 12.6], [0, 2.75, 0]]]);
  S.titulos([['embedding', 'embedding = a carta de números', 0.8], ['embedding', 'o modelo aprende os números lendo', 7.6]]);
  return (t) => { const g = S.p('embedding', 1.2, 1.4); a.position.set(0, 2.95 + Math.sin(t * 1.4) * 0.08, 0); a.rotation.y = Math.PI * g + Math.sin(t * 0.8) * 0.16; a.anima(t, 1);
    ns.forEach((p, i) => { const u = (t * 0.1 + acaso(i + 31)) % 1; const ang = i * 2.4 + t * 0.12; const rr = 1.9 + u * 2.7; p.visible = g > 0.5; p.position.set(Math.cos(ang) * rr, 0.6 + acaso(i + 77) * 5, -1 - Math.abs(Math.sin(ang)) * rr * 0.6); p.scale.setScalar(Math.sin(Math.PI * u) * 1.05 + 0.01); });
    const lv = S.p('embedding', 0.7, 7.2, pulo); livros.forEach((o) => escala(o, lv)); escala(r, lv * 0.72); r.pose(t, { mexe: 0.8, fala: 0.6 }); };
}

// ---------------------------------------------------------------- a senha e a ordem
function senha(S) {
  pisoSala(S, '#ffe0a8', '#e0a878'); const b = bandeirinhas(-5.5, 5.5, 6.5, -2.7, 16);
  const maq = grupo(caixa(1.15, 1.7, 0.85, COR.vermelho, 0, 2.15, 0, 0.2), cilindro(0.11, 0.14, 1.4, '#6f769a', 0, 0.7, 0), cilindro(0.55, 0.62, 0.12, '#6f769a', 0, 0.06, 0), caixa(0.8, 0.12, 0.08, '#2b2b40', 0, 1.75, 0.42, 0.03)); const vis = placa('SENHA', { w: 0.95, h: 0.5, tam: 0.26, fundo: '#2b2b40', cor: '#ffd34d' }); vis.position.set(0, 2.5, 0.36); maq.add(vis); maq.position.set(-3, 0, -0.4);
  const balc = grupo(caixa(4.4, 1.3, 0.9, '#fff3df', 0, 0.65, 0, 0.08), caixa(4.6, 0.14, 1.05, COR.madeira, 0, 1.35, 0, 0.05)); balc.position.set(1.2, 0, -1.9);
  for (let i = 0; i < 6; i += 1) { const p = capsula(0.15, 0.55, i % 2 ? '#e0a157' : '#d28c42', -0.4 + i * 0.62, 1.62, -1.8); p.rotation.set(0, 0.5, Math.PI / 2 - 0.1); S.add(p); }
  const ws = ['meu', 'tio', 'queimou'].map((w, i) => { const p = palavra(w, cores[i], { semente: i }); const n = grupo(caixa(0.78, 0.92, 0.07, '#ffffff', 0, 0, 0, 0.09)); const x = texto(String(i + 1), { w: 0.7, h: 0.8, tam: 0.68, cor: COR.vermelho }); x.position.z = 0.045; n.add(x); S.add(p, n); return [p, n]; }); S.add(maq, balc, b, quadrinho(-3.4, 4.6, -2.8, COR.coral, COR.amarelo));
  S.cams([['senha', 0, [-1.5, 3, 12.6], [-0.6, 2.2, 0]], ['senha', 2.4, [0.3, 2.9, 12.2], [0.1, 2.15, 0]]]);
  S.titulos([['senha', '3. A senha', 0.4]]);
  return (t) => { b.anima(t); maq.rotation.z = Math.sin(t * 24) * 0.008; ws.forEach(([p, n], i) => { const k = S.p('senha', 1.4, 0.6 + i * 1.1); const x = [-1.35, 0.35, 2.35][i]; p.position.set(mix(-6.5, x, k), 0, 0.7); p.pose(t, { anda: k < 1 ? 1 : 0, festa: k < 1 ? 0 : 0.35 }); escala(n, S.p('senha', 0.5, 2 + i * 1.1, pulo)); n.position.set(x, 2.45 + Math.sin(t * 2 + i) * 0.07, 0.8); n.rotation.z = Math.sin(t * 1.7 + i) * 0.08; }); };
}
function cachorro() {
  const c = '#d9935a'; const g = new THREE.Group(); const corpo = capsula(0.34, 0.75, c, 0, 0.72, 0); corpo.rotation.z = Math.PI / 2;
  const cab = grupo(bola(0.42, c, 0, 0, 0), bola(0.24, '#f7dfc2', 0.33, -0.1, 0), bola(0.09, '#2b2230', 0.55, -0.02, 0), bola(0.06, '#2b2230', 0.32, 0.14, 0.24), bola(0.06, '#2b2230', 0.32, 0.14, -0.24)); [-1, 1].forEach((s) => { const o = bola(0.18, '#a8643a', -0.08, 0.2, s * 0.36); o.scale.set(0.8, 1.6, 0.5); cab.add(o); }); cab.position.set(0.72, 1.2, 0);
  const pernas = [[-0.42, 0.18], [-0.42, -0.18], [0.42, 0.18], [0.42, -0.18]].map(([x, z]) => { const p = grupo(capsula(0.1, 0.3, c, 0, -0.22, 0)); p.position.set(x, 0.55, z); return p; }); const rabo = grupo(capsula(0.07, 0.35, c, 0, 0.24, 0)); rabo.position.set(-0.7, 0.85, 0);
  g.add(corpo, cab, ...pernas, rabo, anel(0.36, 0.05, COR.vermelho, 0.5, 0.95, 0)); g.children.at(-1).rotation.set(0, Math.PI / 2, 0);
  g.pose = (t, corre) => { pernas.forEach((p, i) => { p.rotation.z = Math.sin(t * 13 + (i % 3 ? 0 : Math.PI)) * 0.75 * corre; }); rabo.rotation.z = 0.6; rabo.rotation.x = Math.sin(t * 14) * 0.7; cab.rotation.z = Math.sin(t * 13) * 0.08 * corre; g.position.y = Math.abs(Math.sin(t * 13)) * 0.09 * corre; }; return g;
}
function ordem1(S) {
  S.ambiente('dia', '#bfe6ff', COR.grama); const dog = cachorro(); const hom = pessoa({ camisa: COR.amarelo, calca: '#4a8cff', cabelo: '#4a2d1f', semente: 6 }); const eixo = grupo(hom); const eixoD = grupo(dog);
  const arv = Array.from({ length: 7 }, (_, i) => arvore(1 + acaso(i) * 0.6, i % 2 ? COR.folha : '#66bf6b')); const cer = cerca(30, -1.7); S.add(eixo, eixoD, ...arv, cer, caixa(40, 0.05, 2.6, '#f1d9b5', 0, 0.02, 1.1, 0.02), nuvem(-3, 6.6, -9), nuvem(3.2, 7.4, -9, 0.8));
  const bs = [['o cachorro', COR.coral], ['mordeu', COR.roxo], ['o homem', COR.agua]].map(([w, c]) => { const p = placa(w, { h: 0.76, tam: 0.35, fundo: c, cor: '#ffffff' }); S.add(p); return p; });
  S.cams([['ordem1', 0, [0, 2.9, 12.4], [0, 2.35, 0]], ['posicao', 0, [0, 3, 13.4], [0, 2.5, 0]]]);
  S.titulos([['ordem1', 'as mesmas palavras…', 0.3], ['ordem2', '…em outra ordem: muda tudo!', 1.2], ['posicao', 'senha = informação de posição']]);
  return (t) => { const k = S.p('ordem2', 1.1); const u = t * 3.4; arv.forEach((a, i) => { a.position.set(((i * 3.2 - u * 0.75 + 900) % 22.4) - 11.2, 0, -3.6 - (i % 2)); }); cer.position.x = -((u * 0.95) % 0.62);
    // 1: cachorro corre atrás; 2: o homem corre atrás do cachorro
    eixoD.position.set(mix(-1.35, 1.25, k), 0, 1 + Math.sin(k * Math.PI) * 1.1); eixo.position.set(mix(1.25, -1.35, k), 0, 1 - Math.sin(k * Math.PI) * 0.8); eixo.rotation.y = Math.PI / 2 - 0.35; dog.pose(t, 1); dog.rotation.y = -0.2; hom.pose(t, { anda: 1.4, fala: 1, festa: k < 0.5 ? 0.9 : 0, aponta: k > 0.5 ? 1 : 0, olhaY: k < 0.5 ? -0.9 : 0 }); hom.rotation.x = 0.12;
    const xs = [-2.12, 0.02, 2.02]; const alt = Math.sin(k * Math.PI) * 0.85; bs[0].position.set(mix(xs[0], xs[2] - 0.05, k), 3.95 + alt, 0.8); bs[1].position.set(mix(xs[1] + 0.05, -0.05, k), 3.95, 0.8); bs[2].position.set(mix(xs[2], xs[0] + 0.1, k), 3.95 - alt, 0.8); bs.forEach((b, i) => { escala(b, S.p('ordem1', 0.4, 0.2 + i * 0.35, pulo)); }); };
}

// ---------------------------------------------------------------- a sala: atenção e feed-forward
function moveis() { const g = new THREE.Group(); const tap = cilindro(3.1, 3.1, 0.06, '#8d7ff0', 0, 0.03, 0.6, 48); const tap2 = cilindro(2.6, 2.6, 0.07, '#b8aeff', 0, 0.035, 0.6, 48); const s = sofa(); s.position.set(0, 0, -1.75); g.add(tap, tap2, s, em(abajur(), -3.3, 0, -1.6), em(planta(1.15), 3.5, 0, -1.6)); return g; }
function salao(S) {
  pisoSala(S, '#ffd2c2', '#c99667'); const luz = varal(-5, 5, 6.1, -2.5); S.add(moveis(), luz, quadrinho(-1.7, 4.2, -2.8, COR.agua, COR.amarelo), quadrinho(0, 4.45, -2.8, COR.verde, '#ffffff'), quadrinho(1.7, 4.2, -2.8, COR.amarelo, COR.coral));
  const def = [['churrasco', -1.6, 1.9], ['domingo', -2.6, -0.5], ['meu', 0, -0.55], ['tio', 2.4, -0.5], ['queimou', 1.75, 1.7]]; const ws = def.map(([w, x, z], i) => { const p = palavra(w, cores[i], { semente: i * 1.9 }); p.scale.setScalar(0.84); p.position.set(x, 0.06, z); S.add(p); return p; });
  const f = fluxo([-1.4, 1.5, 1.75], [1.4, 1.5, 1.75], { cor: '#ffc845', alto: 1.5, r: 0.06 }); const b1 = balao('é comida!', { w: 1.75, h: 0.75, tam: 0.33, lado: 1 }); b1.position.set(1.55, 2.75, 1.8);
  const ps = ws.map((w, i) => { const b = grupo(bola(0.26, '#ffffff', 0, 0, 0), bola(0.2, '#ffffff', -0.25, -0.05, 0), bola(0.2, '#ffffff', 0.25, -0.05, 0), bola(0.08, '#ffffff', -0.16, -0.36, 0), bola(0.05, '#ffffff', -0.24, -0.5, 0), bola(0.1, cores[i], 0, 0.02, 0.24)); b.position.set(def[i][1] + 0.3, 2.1, def[i][2] + 0.1); S.add(b); return b; }); S.add(f, b1);
  S.cams([['salao', 0, [3.6, 5.6, 14.6], [0, 1.8, 0]], ['conversa', 0, [0, 4, 12.6], [0, 2, 0.6]], ['sozinho', 0, [-1.6, 3.8, 12.4], [0, 1.8, 0.4]]]);
  S.titulos([['salao', '4. As rodadas de conversa', 0.4], ['conversa', 'conversar = atenção', 0.8], ['sozinho', 'pensar sozinho = feed-forward', 0.6]]);
  return (t) => { luz.anima(t); const c = S.p('conversa', 0.7); const s = S.p('sozinho', 0.9); f.anima(t, S.p('conversa', 1.3, 1.2) * (1 - s)); escala(b1, S.p('conversa', 0.5, 5.2, pulo) * (1 - S.p('sozinho', 0.3)));
    ws.forEach((w, i) => { const [, x, z] = def[i]; const par = i === 0 || i === 4; const giro = i === 0 ? 0.75 : i === 4 ? -0.75 : -x * 0.18; const fora1 = Math.atan2(x, z - 0.4) * 0.75; w.rotation.y = mix(giro, fora1, s); w.position.set(x * (1 + s * 0.12), 0.06, z + s * 0.1); w.pose(t, { fala: s < 0.5 ? (c > 0.5 ? (par ? (Math.sin(t * 1.3 + i) > -0.2 ? 1 : 0) : 0) : 0.8) : 0, festa: c > 0.5 || s > 0 ? 0 : 0.35 }); });
    ps.forEach((b, i) => { escala(b, S.p('sozinho', 0.5, 0.8 + i * 0.16, pulo)); b.position.y = 2.15 + Math.sin(t * 1.8 + i) * 0.07; b.children[5].position.x = Math.sin(t * 2.4 + i) * 0.1; }); };
}
function bloco(S) { // um prédio em que todo andar é a mesma sala
  S.ambiente('tarde', '#c9b8ff', '#a48fe8'); const andares = [];
  for (let k = 0; k < 7; k += 1) { const g = new THREE.Group(); const c = ['#ffd2c2', '#ffe3a8', '#cdeedd', '#cfe3ff', '#ffd3df', '#e0d6ff', '#d7f2f7'][k]; g.add(caixa(5.2, 0.2, 3, '#ffffff', 0, 0, 0, 0.06), caixa(5.2, 2.2, 0.14, c, 0, 1.15, -1.43, 0.03), caixa(0.14, 2.2, 3, c, -2.53, 1.15, 0, 0.03), caixa(0.14, 2.2, 3, c, 2.53, 1.15, 0, 0.03));
    const s = sofa(['#ff9a7a', '#8d7ff0', '#4bc0d9'][k % 3]); s.scale.setScalar(0.42); s.position.set(-1.55, 0.1, -0.85); const l = abajur(); l.scale.setScalar(0.6); l.position.set(2.1, 0.1, -0.9); g.add(s, l);
    const ws = ['tio', 'meu', 'a'].map((w, i) => { const p = palavra(w, cores[(i + k) % 5], { semente: i + k * 2 }); p.scale.setScalar(0.72); p.position.set([-1.1, 0.35, 1.5][i], 0.1, 0.45); g.add(p); return p; }); g.userData.ws = ws; andares.push(g); S.add(g); }
  S.add(nuvem(-5, 7, -5), nuvem(5, 11, -6, 1.2), nuvem(-4.6, 14, -5, 0.9)); const t1 = placa('conversa → pensa', { w: 4.5, h: 0.7, tam: 0.42, fundo: COR.roxo, cor: '#ffffff' }); t1.position.set(0, 2.75, 1.7); S.add(t1);
  S.cams([['bloco', 0, [0, 1.9, 9.4], [0, 1.5, 0]], ['bloco', 3.6, [5.5, 7.4, 25], [0, 6.6, 0]]]);
  S.titulos([['bloco', 'uma rodada = 1 bloco Transformer', 1.2], ['bloco', '…repetido dezenas de vezes', 4.2]]);
  return (t) => { andares.forEach((g, k) => { const e = k ? S.p('bloco', 0.6, 3.6 + k * 0.38, lin) : 1; g.visible = e > 0; g.position.y = 0.1 + k * 2.32 + (1 - quica(e)) * 5; g.userData.ws.forEach((w, i) => w.pose(t, { fala: (Math.floor(t / 1.6) + k) % 2 && i < 2 ? 1 : 0, festa: 0 })); }); escala(t1, S.p('bloco', 0.5, 0.8, pulo) * (1 - S.p('bloco', 0.4, 3.3))); };
}

// ---------------------------------------------------------------- o palpite
function palpite(S) {
  S.ambiente('noite', '#3a2f7d', '#5e4fc0'); for (let i = 0; i < 13; i += 1) { [-1, 1].forEach((s) => { const c = capsula(0.36, 7, i % 2 ? '#e2554f' : '#cf4742', s * (2.3 + i * 0.55), 3.6, -2.6 + (i % 2) * 0.15); S.add(c); }); }
  S.add(caixa(16, 1.2, 0.5, '#cf4742', 0, 7.1, -2, 0.2), cilindro(3.6, 3.8, 0.4, '#8d7ff0', 0, 0.2, 0, 48)); const aro = anel(3.62, 0.06, mat('#ffd34d', { emissive: '#ffc845', emissiveIntensity: 0.9 }), 0, 0.41, 0); aro.rotation.x = Math.PI / 2;
  const w = palavra('a', COR.amarelo, { semente: 2, letra: '#3b2a10' }); const mic = grupo(cilindro(0.03, 0.03, 1.3, '#cfd3e6', 0, 0.65, 0), bola(0.14, '#2b2b40', 0, 1.4, 0), cilindro(0.3, 0.32, 0.07, '#6f769a', 0, 0.03, 0)); mic.position.set(0.55, 0.4, 1.2);
  const dados = [['carne', 82, COR.verde], ['linguiça', 10, COR.amarelo], ['mão', 7, COR.agua], ['geladeira', 0, COR.vermelho]]; const bs = dados.map(([n, v, c], i) => { const x = -2.6 + i * 1.44; const h = Math.max(0.08, v / 82 * 2.9); const b = caixa(1, 1, 1, c, 0, 0.5, 0, 0.09); const g = grupo(b); g.position.set(x, 0.42, -0.3); const nome = placa(n, { w: 1.34, h: 0.5, tam: 0.27 }); nome.position.set(x, 0.72, 0.85); const pc = texto(v ? `${v}%` : '≈0%', { w: 1.6, h: 0.7, tam: 0.56, cor: '#ffffff' }); S.add(g, nome, pc); return { g, h, nome, pc, x }; }); S.add(aro, w, mic); const cf = confete(60); cf.position.set(-2.4, 3, 0.4); S.add(cf);
  S.cams([['palpite', 0, [0, 2.6, 13], [0, 2.3, 0]], ['palpite', 1.6, [0.5, 2, 8.6], [0.1, 1.6, 0.6]], ['apostas', -0.4, [0, 3, 12.8], [0, 2.4, 0]]]);
  S.titulos([['palpite', '5. O palpite', 0.4], ['apostas', 'quem anuncia: cabeça de linguagem', 9]]);
  return (t) => { const k = S.p('apostas', 0.9, -0.4); w.position.set(mix(0, 2.95, k), 0.4, mix(0.7, 0.6, k)); w.scale.setScalar(mix(1.15, 0.66, k)); mic.position.set(mix(0.75, 3.3, k), 0.4, mix(1.1, 1, k)); mic.scale.setScalar(mix(1, 0.6, k)); w.pose(t, { fala: 1 });
    bs.forEach((b, i) => { const e = S.p('apostas', 1, 0.3 + i * 1.9); const a = S.p('apostas', 0.4, 0.1 + i * 1.9, pulo); b.g.visible = a > 0; b.g.scale.set(1, Math.max(0.02, b.h * e), 1); escala(b.nome, a); escala(b.pc, a); b.pc.position.set(b.x, Math.max(1.5, 0.42 + b.h * e + 0.45), -0.1); }); cf.anima(S.desde('apostas', 1.2)); };
}
function repete(S) {
  S.ambiente('tarde', '#ffd0a6', '#8fc97c'); const ws = ['o', 'meu', 'tio', 'queimou', 'a'].map((w, i) => palavra(w, cores[i], { semente: i, letra: i === 1 ? '#3b2a10' : '#ffffff' })); const nova = palavra('carne', COR.verde, { semente: 9 }); let x = -3.05; const xs = ws.map((w) => { const k = 0.74; x += w.w * k / 2; const r = x; x += w.w * k / 2 + 0.2; w.scale.setScalar(k); return r; }); nova.scale.setScalar(0.74); const xf = x + nova.w * 0.37;
  const seta = grupo(anel(1.15, 0.13, COR.roxo, 0, 0, 0, Math.PI * 1.55), malha3(COR.roxo)); seta.position.set(0, 4.05, -0.6); const cf = confete(36); S.add(...ws, nova, seta, cf, em(arvore(1.5), -4, 0, -3.4), em(arvore(1.2, '#66bf6b'), 4, 0, -3), bandeirinhas(-5, 5, 6.7, -2.4, 14), caixa(12, 0.06, 1.7, '#f1d9b5', 0, 0.02, 0.6, 0.02)); cf.position.set(xf, 1, 0.8);
  const n2 = palavra('no', COR.rosa, { semente: 11 }); n2.scale.setScalar(0.6); S.add(n2);
  S.cams([['repete', 0, [0.2, 3, 14.6], [0.2, 2.5, 0]]]); S.titulos([['repete', 'a nova palavra entra na festa', 0.8], ['repete', 'um pedaço de cada vez', 7.2]]);
  return (t) => { const k = S.p('repete', 1.8, 0.4); const s = S.p('repete', 1.2, 6.2); ws.forEach((w, i) => { w.position.set(xs[i] - s * 0.45, 0.05, 0.6); w.pose(t, { festa: k === 1 && S.desde('repete') < 5 ? 0.6 : 0, fala: i === 4 ? 0.6 : 0 }); }); nova.position.set(mix(6, xf, k) - s * 0.45, 0.05, 0.6); nova.pose(t, { anda: k < 1 ? 1 : 0, festa: k === 1 && s === 0 ? 1 : 0 }); n2.position.set(mix(6, xf + 0.5, s), 0.05, 0.6); n2.visible = s > 0; n2.pose(t, { anda: s < 1 ? 1 : 0, acena: 1 }); cf.anima(S.desde('repete', 2.1)); escala(seta, 0.85 * S.p('repete', 0.6, 2.8, pulo)); seta.rotation.z = -t * 1.3; };
}
function malha3(cor) { const c = cilindro(0, 0.36, 0.55, cor, 1.15 * Math.cos(Math.PI * 1.55), 1.15 * Math.sin(Math.PI * 1.55), 0, 20); c.rotation.z = Math.PI * 1.55; return c; }

// ---------------------------------------------------------------- por que custa caro
function abraco(S) {
  S.ambiente('sala', '#c9f0e0', '#a5dcc4'); const N = 10; const pes = Array.from({ length: N }, (_, i) => { const a = i / N * 6.283; const p = palavra('', [...cores, COR.rosa][i % 6], { semente: i }); p.scale.setScalar(0.62); p.position.set(Math.sin(a) * 2.35, 0, Math.cos(a) * 1.85); p.rotation.y = a + Math.PI; p.rotation.y = a * 0; return p; });
  const pts = []; for (let i = 0; i < N; i += 1) for (let j = i + 1; j < N; j += 1) { pts.push(pes[i].position.clone().setY(1.1), pes[j].position.clone().setY(1.1)); } const linhas = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: COR.roxo, transparent: true, opacity: 0.75 }));
  const M = 100; const corpo = new THREE.InstancedMesh(caixa(0.42, 0.5, 0.34, '#ffffff', 0, 0, 0, 0.1).geometry, new THREE.MeshStandardMaterial({ roughness: 0.6 }), M); corpo.castShadow = true; const pos = []; const c = new THREE.Color(); const mt = new THREE.Matrix4(); for (let i = 0; i < M; i += 1) { pos.push([((i % 10) - 4.5) * 0.66, (Math.floor(i / 10) - 4.5) * 0.62]); corpo.setColorAt(i, c.set([...cores, COR.rosa][Math.floor(acaso(i) * 6)])); }
  const p2 = []; for (let i = 0; i < M; i += 1) for (let j = i + 1; j < M; j += 1) if (acaso(i * 101 + j) < 0.32) p2.push(new THREE.Vector3(pos[i][0], 0.5, pos[i][1]), new THREE.Vector3(pos[j][0], 0.5, pos[j][1])); const l2 = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(p2), new THREE.LineBasicMaterial({ color: COR.vermelho, transparent: true, opacity: 0.2 }));
  const conta = placa('10 convidados = 100 cumprimentos', { w: 6.1, h: 0.85, tam: 0.35 }); conta.position.set(0, 4.55, -0.6); conta.traverse((o) => { o.castShadow = false; }); S.add(...pes, linhas, corpo, l2, conta); let ant = '';
  S.cams([['abraco', 0, [0, 5.4, 12.4], [0, 1.75, 0]], ['abraco2', 0, [0, 8.2, 11.2], [0, 1.15, 0]]]);
  return (t) => { const k = S.p('abraco', 3, 2.6, lin); const s = S.p('abraco2', 0.6); pes.forEach((p, i) => { escala(p, 0.62 * S.p('abraco', 0.4, 0.2 + i * 0.12, pulo) * (1 - s)); p.pose(t, { acena: 1, fala: 0.5 }); }); linhas.geometry.setDrawRange(0, Math.floor(45 * k) * 2); linhas.visible = s < 0.5;
    const e = S.desde('abraco2', 0.3); corpo.visible = l2.visible = e > 0; if (e > 0) { for (let i = 0; i < M; i += 1) { const q = pulo(clamp((e - i * 0.008) / 0.4)); mt.makeScale(Math.max(0.001, q), Math.max(0.001, q), Math.max(0.001, q)); mt.setPosition(pos[i][0], 0.26 + Math.abs(Math.sin(t * 5 + i)) * 0.1, pos[i][1]); corpo.setMatrixAt(i, mt); } corpo.instanceMatrix.needsUpdate = true; l2.geometry.setDrawRange(0, Math.floor(p2.length / 2 * clamp((e - 1) / 3)) * 2); }
    conta.position.set(0, mix(4.55, 3.35, s), mix(-0.6, -2, s));
    const tx = S.desde('abraco2', 0.2) > 0 ? '100 convidados = 10.000!' : '10 convidados = 100 cumprimentos'; if (tx !== ant) { ant = tx; conta.escreve(tx, tx.endsWith('!') ? COR.vermelho : '#22222c'); } escala(conta, S.p('abraco', 0.5, 4.2, pulo) * (1 + 0.12 * Math.max(0, 1 - Math.abs(e - 0.3) * 3))); };
}
function quadrado(S) {
  S.ambiente('dia', '#cfe3ff', '#a9c8f5'); const mk = (n, x, cor) => { const l = []; for (let i = 0; i < n; i += 1) for (let j = 0; j < n; j += 1) { const o = caixa(0.36, 0.36, 0.36, cor, x + (i - (n - 1) / 2) * 0.4, 1.1 + j * 0.4, 0, 0.07); l.push([o, i + j]); S.add(o); } return l; };
  const a = mk(4, -1.95, COR.verde); const b = mk(8, 1.2, COR.coral); const pa = placa('texto', { w: 1.7, h: 0.6, tam: 0.36 }); const pb = placa('texto dobrado', { w: 3.2, h: 0.6, tam: 0.36 }); pa.position.set(-1.95, 0.45, 0.3); pb.position.set(1.2, 0.45, 0.3); const qa = texto('trabalho 1', { w: 2, h: 0.6, tam: 0.42, cor: '#1b7a43' }); const qb = texto('trabalho 4!', { w: 3, h: 0.7, tam: 0.56, cor: '#c23a2c' }); qa.position.set(-1.95, 3.05, 0.2); qb.position.set(1.2, 4.75, 0.2); S.add(pa, pb, qa, qb);
  S.cams([['quadrado', 0, [-1, 2.9, 11], [-0.7, 2.2, 0]], ['quadrado', 2.6, [0, 3.2, 12.4], [-0.05, 2.65, 0]]]); S.titulos([['quadrado', 'custo quadrático', 7.4]]);
  return (t) => { a.forEach(([o, d]) => escala(o, S.p('quadrado', 0.4, 0.3 + d * 0.1, pulo))); escala(pa, S.p('quadrado', 0.4, 0.2, pulo)); escala(qa, S.p('quadrado', 0.4, 1.4, pulo)); b.forEach(([o, d]) => { escala(o, S.p('quadrado', 0.4, 3.2 + d * 0.13, pulo)); o.position.z = Math.sin(t * 2.4 - d * 0.5) * 0.07; }); escala(pb, S.p('quadrado', 0.4, 3, pulo)); escala(qb, S.p('quadrado', 0.5, 5.2, pulo) * (1 + Math.sin(t * 4) * 0.03)); };
}
function caderno(S) {
  pisoSala(S, '#ffe3b8', '#c99667'); S.add(caixa(8, 0.3, 3.2, COR.madeira, 0, 1.2, 0, 0.08), caixa(7.4, 1.1, 2.6, COR.madeira2, 0, 0.55, 0, 0.05), quadrinho(-3, 5, -2.8, COR.agua, COR.amarelo), quadrinho(3.1, 5.2, -2.8, COR.verde, '#ffffff'));
  const cad = new THREE.Group(); const base = caixa(2.9, 0.12, 2, COR.roxo, 0, 0.06, 0, 0.05); const pag = Array.from({ length: 26 }, (_, i) => { const p = caixa(2.7, 0.045, 1.85, i % 2 ? '#fffaf0' : '#efe7d6', 0.04, 0.14 + i * 0.052, 0.02, 0.015); cad.add(p); return p; }); const capa = caixa(2.9, 0.1, 2, COR.roxo, 0, 0, 0, 0.05); const et = placa('KV cache', { w: 1.9, h: 0.72, tam: 0.42 }); const topo = grupo(capa, et); et.position.set(-0.3, 0.4, 0.55); et.rotation.x = -0.12; cad.add(base, topo); cad.position.set(-1.35, 1.35, 0.3); cad.rotation.y = 0.22;
  const w = palavra('tio', COR.coral, { semente: 3 }); w.position.set(1.15, 1.35, 0.7); w.scale.setScalar(0.85); const lap = grupo(cilindro(0.07, 0.07, 1.1, COR.amarelo, 0, 0.1, 0, 8), cilindro(0.07, 0.005, 0.2, '#ffe2bd', 0, -0.55, 0, 8)); S.add(cad, w, lap);
  const gpu = grupo(caixa(2, 1.25, 0.34, '#3b3a55', 0, 0, 0, 0.09)); const pas = [-0.5, 0.5].map((x) => { const g = new THREE.Group(); for (let i = 0; i < 7; i += 1) { const p = caixa(0.36, 0.09, 0.03, '#a9afcf', 0.2, 0, 0, 0.01); const q = grupo(p); q.rotation.z = i * 0.9; g.add(q); } g.position.set(x, 0.06, 0.2); gpu.add(anel(0.42, 0.045, '#8f97c4', x, 0.06, 0.18), g); return g; }); gpu.position.set(3, 2.05, -0.3); gpu.rotation.y = -0.35; const lg = placa('memória da GPU', { w: 2.4, h: 0.5, tam: 0.28, fundo: '#2b2b40', cor: '#ffffff' }); lg.position.set(2.75, 3.1, -0.2); const tr = caixa(2.2, 0.26, 0.1, '#ffffff', 2.75, 3.55, -0.2, 0.1); const enche = grupo(caixa(2.1, 0.2, 0.14, COR.vermelho, 1.05, 0, 0, 0.08)); enche.position.set(1.7, 3.55, -0.18); S.add(gpu, lg, tr, enche);
  S.cams([['caderno', 0, [0.4, 4, 11], [-0.2, 2.2, 0]], ['caderno', 9.5, [0.8, 4, 13.2], [0.65, 2.6, 0]]]); S.titulos([['caderno', 'KV cache = o caderninho', 8.4], ['caderno', 'mais convidados, mais memória', 12.4]]);
  return (t) => { const k = mix(0.12, 1, S.p('caderno', 13, 3.5, lin)); pag.forEach((p, i) => { p.visible = i < 26 * k; }); topo.position.y = 0.2 + Math.max(1, Math.floor(26 * k)) * 0.052; w.pose(t, { fala: 0.8 }); lap.position.set(0.1 + Math.sin(t * 7) * 0.12, topo.position.y + 1.95, 0.75 + Math.cos(t * 5) * 0.1); lap.rotation.set(0.25, 0, -0.5 + Math.sin(t * 9) * 0.1); pas.forEach((p) => { p.rotation.z = t * 9; }); const v = S.p('caderno', 0.5, 9.8, pulo); [lg, tr, gpu].forEach((o) => escala(o, v)); enche.visible = v > 0; enche.scale.x = Math.max(0.02, k * k); };
}
function leitura(S) {
  pisoSala(S, '#cdeedd', '#d7a677'); const mesa = (x) => { const g = grupo(caixa(2.3, 0.14, 1.2, COR.madeira, 0, 1.15, 0, 0.05)); [[-1, 0.45], [1, 0.45], [-1, -0.45], [1, -0.45]].forEach(([a, b]) => g.add(cilindro(0.06, 0.05, 1.1, '#6f769a', a, 0.55, b))); g.position.set(x, 0, 0.7); S.add(g); return g; }; mesa(-1.75); mesa(1.75);
  const a = gente.bruno(); const b = gente.julia(); a.position.set(-1.75, 0.12, -0.5); b.position.set(1.75, 0.12, -0.5); const f = folha(); f.rotation.x = -Math.PI / 2 + 0.25; f.position.set(-1.75, 1.32, 0.75); f.scale.setScalar(0.62); S.add(a, b, f);
  const pil = Array.from({ length: 20 }, (_, i) => { const o = caixa(0.95, 0.07, 0.7, i % 2 ? '#fffdf6' : '#e9e4d6', 1.05 + acaso(i) * 0.1, 1.27 + i * 0.075, 0.75, 0.015); o.rotation.y = (acaso(i + 3) - 0.5) * 0.3; S.add(o); return o; }); const rel = grupo(cilindro(0.72, 0.72, 0.12, '#ffffff', 0, 0, 0, 40), anel(0.72, 0.07, COR.roxo, 0, 0, 0)); rel.children[0].rotation.x = Math.PI / 2; const pt = (l, e) => { const g = grupo(caixa(e, l, 0.04, '#2b2b40', 0, l / 2, 0.1, 0.02)); rel.add(g); return g; }; const p1 = pt(0.52, 0.06); const p2 = pt(0.34, 0.08); rel.position.set(-0.1, 4.75, -2.7); rel.scale.setScalar(0.85);
  const l1 = placa('1 página', { h: 0.6, tam: 0.36 }); const l2 = placa('40 páginas', { h: 0.6, tam: 0.36 }); l1.position.set(-1.75, 0.72, 1.45); l2.position.set(1.75, 0.72, 1.45); const ok = placa('já comecei!', { h: 0.62, tam: 0.35, fundo: COR.verde, cor: '#ffffff' }); ok.position.set(-1.8, 3.3, 0.2); const zz = placa('ainda lendo…', { h: 0.62, tam: 0.35, fundo: COR.coral, cor: '#ffffff' }); zz.position.set(1.8, 3.4, 0.2); S.add(rel, l1, l2, ok, zz);
  S.cams([['leitura', 0, [-0.6, 3.2, 12.6], [0, 2.4, 0]], ['leitura', 9, [0.3, 3, 11.8], [0.1, 2.35, 0]]]); S.titulos([['leitura', 'tempo até o primeiro token', 15.5]]);
  return (t) => { a.pose(t, { mexe: S.desde('leitura', 5) > 0 ? 1 : 0.4, olhaX: 0.3 }); b.pose(t, { mexe: 0.4, olhaX: 0.25, olhaY: -0.35 }); escala(l1, S.p('leitura', 0.4, 2.6, pulo)); escala(ok, S.p('leitura', 0.4, 4.8, pulo)); escala(l2, S.p('leitura', 0.4, 7, pulo)); escala(zz, S.p('leitura', 0.4, 9, pulo)); pil.forEach((o, i) => { const e = clamp(S.desde('leitura', 6 + i * 0.07) / 0.3); o.visible = e > 0; o.position.y = 1.27 + i * 0.075 + (1 - suave(e)) * 2.4; }); p1.rotation.z = -t * 2.2; p2.rotation.z = -t * 0.2; };
}

// ---------------------------------------------------------------- no banco
function banco(S) {
  pisoSala(S, '#bfe0ee', '#c3cfdd'); [-4, 4].forEach((x) => S.add(cilindro(0.42, 0.46, 6.4, '#ffffff', x, 3.2, -2, 24), cilindro(0.62, 0.62, 0.3, '#ffffff', x, 0.15, -2, 24))); const pl = placa('BANCO', { w: 3.4, h: 0.95, tam: 0.62, fundo: COR.vermelho, cor: '#ffffff' }); pl.position.set(0.9, 5.35, -2.6);
  S.add(pl, caixa(4, 1.2, 1, '#ffffff', 1.9, 0.6, 0, 0.1), caixa(4.2, 0.14, 1.2, COR.vermelho, 1.9, 1.25, 0, 0.05), em(planta(1.2), -3.3, 0, -1.5)); const r = robo(); r.position.set(1.9, 0.35, -1.15); r.scale.setScalar(0.95); const c = gente.cliente(); c.position.set(-1.9, 0, 0.7); c.rotation.y = 0.6;
  const b = balao('Posso comprar carro usado com o consórcio?', { w: 3.4, h: 1.25, tam: 0.36 }); b.position.set(-1.35, 3.6, 0.7); const cs = [COR.coral, COR.verde, COR.roxo, COR.amarelo, COR.agua, COR.rosa]; const ls = Array.from({ length: 11 }, (_, i) => { const l = livro(cs[i % 6], 1.6, 0.27, 1.05); l.rotation.y = (acaso(i) - 0.5) * 0.5; S.add(l); return l; }); const f = folha(); const ok = placa('resposta rápida!', { h: 0.7, tam: 0.38, fundo: COR.verde, cor: '#ffffff' }); ok.position.set(1.75, 3.95, 0.1); const cf = confete(50); cf.position.set(1.6, 2.4, 0.4); S.add(r, c, b, f, ok, cf);
  S.cams([['banco', 0, [-1.8, 3.1, 11], [-0.5, 2.5, 0]], ['banco', 2.4, [0, 3.2, 13], [0.1, 2.7, 0]], ['errado', 0, [0.4, 3.4, 13.2], [0.3, 2.95, 0]], ['certo', 0, [0.2, 3.2, 12.8], [0.2, 2.9, 0]]]); S.titulos([['errado', 'regulamento inteiro: lento e caro', 1.6], ['certo', 'só o parágrafo certo', 0.6], ['certo', 'buscar o trecho certo = RAG', 6.6]]);
  return (t) => { const e = S.desde('errado'); const ce = S.p('certo', 0.6); const triste = e > 1.2 && ce < 0.5 ? 1 : 0; r.pose(t, { triste, fala: e < 0 ? 0.6 : 0, festa: ce > 0.9 && S.desde('certo') < 4 ? 0.8 : 0 }); c.pose(t, { fala: e < 0 ? 1 : 0, mexe: triste * 0.3, festa: ce > 0.9 && S.desde('certo') < 4 ? 0.7 : 0 }); escala(b, S.p('banco', 0.5, 0.9, pulo) * (1 - S.p('errado', 0.3)));
    ls.forEach((l, i) => { const k = clamp((e - 0.3 - i * 0.22) / 0.6); l.visible = k > 0 && ce < 1; l.position.set(1.3 + (acaso(i + 8) - 0.5) * 0.16 + ce * 6, 1.32 + i * 0.275 + (1 - quica(k)) * 5 + ce * 1.5, 0.25); l.rotation.z = Math.sin(t * 2.2) * 0.012 * i - ce; });
    const k = S.p('certo', 1.1, 0.7); f.visible = k > 0; f.position.set(mix(-3.5, 0.95, k), 2.2 + Math.sin(k * Math.PI) * 1.4 + Math.sin(t * 2) * 0.05, 1); f.rotation.set(0, Math.sin(t) * 0.2 + (1 - k) * 4, 0); escala(ok, S.p('certo', 0.5, 2.2, pulo)); cf.anima(S.desde('certo', 2.3)); };
}

export default { frase, cabeca, teclado, llm, casa: cenaCasa, porta, carta, embedding, senha, ordem1, salao, bloco, palpite, repete, abraco, quadrado, caderno, leitura, banco };
