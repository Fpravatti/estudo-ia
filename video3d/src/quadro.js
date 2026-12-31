// Sala de aula: usada na parte de prova. A Dona Cida explica e a frase atual aparece na lousa.
import { THREE, caixa, cilindro, bola, grupo, texto, planta, livro, gente, palavra, robo, COR, bandeirinhas, mat } from './lib.js';

const semTag = (h) => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function desenha(tela, S) {
  const { c, x, px, pronto } = tela; const { seg, segs, si } = S.extra;
  x.clearRect(0, 0, c.width, c.height);
  const F = (peso, t) => `${peso} ${t}px "Nunito","Segoe UI",Roboto,system-ui,sans-serif`;
  let cab = ''; for (let i = si; i >= 0; i -= 1) if (segs[i].k === 'h') { cab = semTag(segs[i].h); break; }
  const capa = seg.k === 'h' || seg.k === 't';
  // pedaços com destaque: [palavra, forte, início de linha]
  let partes = [];
  if (seg.k === 'tr') {
    const cel = (h) => [...h.matchAll(/<t[dh]>(.*?)<\/t[dh]>/g)].map((m) => semTag(m[1]));
    let nomes = []; for (let i = si; i >= 0 && segs[i].b === seg.b; i -= 1) if (segs[i].k === 'th') nomes = cel(segs[i].h);
    const cs = cel(seg.h);
    cs.forEach((z, i) => { (i && cs.length > 2 ? `${nomes[i]}: ${z}` : z).split(' ').forEach((w, k) => partes.push([w, i === 0, i > 0 && k === 0])); });
  } else {
    seg.h.split(/(<strong>.*?<\/strong>)/).forEach((p) => { const f = p.startsWith('<strong>'); semTag(p).split(/(\s+)/).filter((w) => w.trim()).forEach((w, k) => partes.push([w, f, false, k === 0 && !/^\s/.test(semTag(p)) && partes.length > 0])); });
  }
  const larg = c.width - px * 0.5; let t = (capa ? 0.62 : 0.46) * px; let linhas;
  for (;;) {
    linhas = [[]]; let w = 0; x.font = F(800, t); const esp = x.measureText(' ').width;
    for (const [p, f, nova, cola] of partes) {
      x.font = F(f ? 900 : 700, t); const lw = x.measureText(p).width; const e = cola ? 0 : esp;
      if (nova || (w + e + lw > larg && linhas.at(-1).length)) { linhas.push([]); w = 0; if (nova) linhas.at(-1).topo = true; }
      if (linhas.at(-1).length) w += e;
      linhas.at(-1).push([p, f, w]); w += lw; linhas.at(-1).w = w;
    }
    if (linhas.length * t * 1.32 < c.height - px * (capa ? 0.4 : 1.1) || t < 12) break; t *= 0.94;
  }
  if (!capa && cab) { x.font = F(800, px * 0.27); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillStyle = '#9fe3c4'; x.fillText(cab, px * 0.25, px * 0.36, larg); x.fillRect(px * 0.25, px * 0.6, Math.min(larg, x.measureText(cab).width), 3); }
  const y0 = (capa ? c.height / 2 : c.height / 2 + px * 0.32) - (linhas.length - 1) * t * 0.66;
  x.textBaseline = 'middle'; x.textAlign = 'left';
  linhas.forEach((l, i) => { const ox = capa ? (c.width - l.w) / 2 : px * 0.25; l.forEach(([p, f, w]) => { x.font = F(f ? 900 : 700, t); x.fillStyle = f ? '#ffd766' : '#fdfdf8'; x.fillText(p, ox + w, y0 + i * t * 1.32); }); });
  pronto();
}

export default function quadro(S) {
  S.ambiente('sala', '#ffdcb8', '#e9b98a');
  S.add(caixa(30, 12, 0.3, '#ffe3c4', 0, 6, -2.6, 0.02), caixa(30, 0.35, 0.4, '#d99a6c', 0, 0.17, -2.4, 0.03));
  // lousa
  S.add(caixa(6.7, 4.15, 0.16, COR.madeira, 0.1, 4.25, -2.3, 0.1), caixa(6.35, 3.8, 0.1, mat('#2f6b58', { roughness: 0.9 }), 0.1, 4.25, -2.2, 0.04), caixa(5.6, 0.1, 0.32, COR.madeira, 0.1, 2.16, -2.1, 0.03),
    caixa(0.3, 0.07, 0.07, '#ffffff', -1.2, 2.25, -2.02, 0.02), caixa(0.3, 0.07, 0.07, COR.amarelo, -0.7, 2.25, -2.02, 0.02), caixa(0.5, 0.16, 0.2, '#6f769a', 1.7, 2.28, -2.02, 0.03));
  const t = texto(' ', { w: 6.2, h: 3.7, tam: 0.4 }); t.position.set(0.1, 4.25, -2.13); S.add(t);
  // mesa com maçã e livros
  const mesa = grupo(caixa(2.1, 0.14, 1, COR.madeira, 0, 1.05, 0, 0.05), caixa(1.9, 0.95, 0.8, COR.madeira2, 0, 0.5, 0, 0.05), livro(COR.coral, 0.9, 0.18, 0.62), livro(COR.agua, 0.8, 0.16, 0.6), bola(0.16, COR.vermelho, 0.65, 1.27, 0.1), cilindro(0.015, 0.015, 0.12, COR.madeira2, 0.65, 1.45, 0.1));
  mesa.children[2].position.set(-0.4, 1.12, 0); mesa.children[3].position.set(-0.36, 1.3, 0); mesa.children[3].rotation.y = 0.3;
  mesa.position.set(2.1, 0, 0.1); S.add(mesa);
  const cida = gente.cida(); cida.position.set(-2.75, 0, 0.5); cida.rotation.y = 0.35; cida.scale.setScalar(0.92); S.add(cida);
  const w = palavra('?', COR.agua, { semente: 3 }); w.position.set(0.1, 0, 0.9); w.scale.setScalar(0.62); S.add(w);
  const p = planta(0.9); p.position.set(4, 0, -1.3); const b = bandeirinhas(-4.6, 4.6, 7.35, -2.2, 14); S.add(p, b);
  S.cams([['_', 0, [0, 3.6, 13], [0, 3.25, -1]]]);
  let ant = -1;
  return (tt) => {
    if (S.extra.si !== ant) { ant = S.extra.si; desenha(t.tela, S); }
    const novo = Math.max(0, 1 - Math.abs(tt - S.extra.seg.t - 0.6) / 0.6);
    cida.pose(tt, { fala: 1, olhaY: -0.1 + Math.sin(tt * 0.5) * 0.25 });
    w.pose(tt, { festa: novo }); b.anima(tt);
  };
}
