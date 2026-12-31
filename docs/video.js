'use strict';
/* Vídeo das aulas no estilo "gráficos": texto, linhas e diagramas desenhados num canvas,
   acompanhando o mesmo áudio. Não é arquivo de vídeo, então funciona offline e pesa pouco.
   - As cenas ficam em cenas-mXX.js: CENAS[aula] = { marca: (s) => {...} }.
   - Cada cena é uma função do tempo: pausar, voltar e avançar sempre dão o quadro certo.
   - "quando" (q) aceita: marca do texto ('pizza2'), palavra falada ('geladeira'), várias palavras
     ('quase zero'), '#2' (2ª vez), '@marca' (a partir da marca), '+1.5' (segundos depois). */
const CENAS = {};

const Video = (() => {
  const C = { tinta: '#101c2e', cinza: '#5f6d84', claro: '#8a98ae', linha: '#d3d9e2', trilho: '#e4e8ef', azul: '#1c4fd6', azulC: '#e3eafb', tijolo: '#b4472f', tijoloC: '#f8e6e1', verde: '#1d7a52', verdeC: '#dff1e8', fundo: '#f7f8fa', branco: '#ffffff' };
  const F = '"Segoe UI",Roboto,system-ui,sans-serif';
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const mix = (a, b, k) => a + (b - a) * k;
  const sai = (k) => 1 - (1 - k) ** 3;
  const vai = (k) => k * k * (3 - 2 * k);
  const acaso = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const norm = (s) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]+/g) || [];
  const erros = [];

  // ícones de linha, grade de 24
  const O = (r, x = 12, y = 12) => `M${x} ${y + r}a${r} ${r} 0 1 0 0-${2 * r} ${r} ${r} 0 0 0 0 ${2 * r}`;
  const IC = {
    casa: 'M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6', predio: 'M5 21V3h14v18M3 21h18M9 7h1.500M13.5 7H15M9 11h1.500M13.5 11H15M9 15h1.500M13.5 15H15',
    pessoa: `${O(4, 12, 7)}M4 21c0-5 4-7 8-7s8 2 8 7`, grupo: `${O(3.5, 9, 7.5)}M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 4.500a3.2 3.2 0 0 1 0 6.200M17.5 14.300c2.5.6 4 2.4 4 5.7`,
    livro: 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14', doc: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6', lupa: `${O(6.5, 10.5, 10.5)}M15.5 15.5 21 21`,
    cel: 'M7 3h10v18H7zM11 18h2', play: 'M3 5h18v14H3zM10 9l5 3-5 3z', carrinho: `M3 4h2l2.5 11h10L20 7H6${O(1, 9, 19)}${O(1, 16, 19)}`, caixa: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',
    garrafa: 'M10 3h4v4l2 3v11H8V10l2-3zM8 14h8', sapato: 'M3 17V9c2 2 4 2 5 0l6 5c3 1 6 1 7 3v1H3zM10 11l-1.5 1.500M12 12.600l-1.5 1.5', meia: 'M9 3h6v9l-5.5 7a3 3 0 0 1-5-3.500L9 10zM9 6h6',
    camisa: 'M8 4 3 7l2 4 2-1v10h10V10l2 1 2-4-5-3c-1 2-7 2-8 0z', fruta: 'M12 7c5-3 8 1 7 6s-5 8-8 7-7-4-6-8 3-6 7-5zM12 7c0-2 1-3 3-4', liquid: 'M7 3h10l-2 11H9zM9 14h6l2 7H7z',
    relogio: `${O(9)}M12 7v5l3.5 2`, moeda: `${O(9)}M14.7 9.200c-1-1.6-5.2-1.5-5.2.6 0 2.6 5.4 1.4 5.4 4.2 0 2.3-4.5 2.3-5.6.6M12 6.300v11.4`, foto: `M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5${O(1.2, 15.5, 9)}`,
    banco: 'M3 9l9-5 9 5zM5 9v8M10 9v8M14 9v8M19 9v8M3 20h18', carro: `M5 16H3v-4l3-1 2-4h8l3 4 2 1v4h-2M9 16h6${O(2, 7, 16)}${O(2, 17, 16)}`, taxi: `M5 16H3v-4l3-1 2-4h8l3 4 2 1v4h-2M9 16h6M10 7V4.500h4V7${O(2, 7, 16)}${O(2, 17, 16)}`,
    panela: 'M5 10h14v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM2 12h3M19 12h3M9 7c0-2 1-2 1-4M14 7c0-2 1-2 1-4', fogo: 'M12 21c-4 0-6-3-6-6 0-4 4-6 4-12 4 2 8 7 8 12 0 3-2 6-6 6M12 21c-2 0-3-1.500-3-3 0-2 2-2.500 2.500-5 2 1.500 3.500 3 3.500 5s-1.500 3-3 3', geladeira: 'M6 3h12v18H6zM6 10h12M9 6v2M9 13v3',
    chip: 'M7 7h10v10H7zM10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4', musica: `M9 18V5l10-2v13${O(2.5, 6.5, 18)}${O(2.5, 16.5, 16)}`, bola: `${O(9)}M12 8l4 3-1.5 4.500h-5L8 11zM12 3v5M20.5 10 16 11M17.5 19l-3-3.500M6.5 19l3-3.500M3.5 10 8 11`,
    olho: `M2 12c3-5 6.5-7 10-7s7 2 10 7c-3 5-6.5 7-10 7s-7-2-10-7${O(3)}`, volume: 'M4 9v6h4l5 4V5L8 9zM16 9c1.5 2 1.5 4 0 6M18.5 6.500c3 3.5 3 7.5 0 11', alvo: `${O(9)}${O(5)}${O(1)}`, pneu: `${O(9)}${O(4)}M12 3v5M12 16v5M3 12h5M16 12h5`,
    escudo: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z', check: 'M4 12l5 6L20 6', x: 'M5 5l14 14M19 5 5 19', lampada: 'M9 18h6M10 21h4M9 15.500c-2.5-1.5-3.5-3.5-3.5-6a6.5 6.5 0 0 1 13 0c0 2.5-1 4.5-3.5 6z', lua: 'M20 14A8.5 8.5 0 1 1 10 4a7 7 0 0 0 10 10',
    torneira: 'M4 8h9a5 5 0 0 1 5 5v2h-4v-2a1 1 0 0 0-1-1H4zM9 8V4M6 4h6M16 18v3', ferramenta: 'M15 6a4.5 4.5 0 0 0-5.5 6L4 17.5 6.5 20 12 14.500a4.5 4.5 0 0 0 6-5.500l-3 2.500L12.5 9z', bolo: 'M4 20h16v-8H4zM4 16c2.7 2 2.7-1 5.3 0s2.7 2 5.4 0 2.6 1 5.3 0M8 12V8M12 12V8M16 12V8',
    filme: 'M3 5h18v14H3zM7 5v14M17 5v14M3 9.500h4M3 14.500h4M17 9.500h4M17 14.500h4', placar: 'M3 6h18v12H3zM12 6v12M7 10v4M16 10h2v4h-2z', chat: 'M3 5h18v12H10l-5 4v-4H3z', estrela: 'M12 3l2.8 5.8 6.2.8-4.5 4.3 1.1 6.200L12 17l-5.6 3.1 1.1-6.200L3 9.600l6.2-.8z',
    ajuste: `M4 7h9M17 7h3M4 17h3M11 17h9${O(2, 15, 7)}${O(2, 9, 17)}`, cao: 'M6 9 4 4l5 2h6l5-2-2 5v5c0 4-3 6-6 6s-6-2-6-6zM9.5 11.500v1M14.5 11.500v1M11 15h2l-1 1.200z', calc: 'M6 3h12v18H6zM9 6h6v3H9zM9 13h.5M12 13h.5M15 13h.5M9 17h.5M12 17h.5M15 17h.5',
    porta: 'M6 21V3h12v18M3 21h18M14.5 12v1', saude: 'M9 4h6v5h5v6h-5v5H9v-5H4V9h5z', tesoura: `${O(2.5, 6, 6)}${O(2.5, 6, 18)}M8 7.5 20 18M8 16.5 20 6`, alerta: 'M12 3 2 20h20zM12 9v5M12 17v.5', ciclo: 'M20 12a8 8 0 1 1-2.5-5.800M20 3v4.500h-4.5', pao: 'M4 10c0-3 3-5 8-5s8 2 8 5c0 1-.5 2-2 2v7H6v-7c-1.5 0-2-1-2-2z', cafe: 'M5 9h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10h2a2 2 0 0 1 0 5h-2M9 3v3M13 3v3', carta: 'M4 6h16v12H4zM4 7l8 6 8-6',
    mala: 'M5 8h14v12H5zM9 8V5h6v3M9 11.5v5M15 11.5v5', sofa: 'M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4M3 11h3v4h12v-4h3v7H3zM5 18v2M19 18v2', aviao: 'M12 2c1 0 1.5 1 1.5 3v4l7 4v2l-7-2v4l2 2v1.5l-3.5-1-3.5 1V19l2-2v-4l-7 2v-2l7-4V5c0-2 .5-3 1.5-3z',
    sol: `${O(4)}M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2`, etiqueta: 'M4 4h8l8 8-8 8-8-8zM8 8v.5', lapis: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3', caminhao: `M5 16H2V6h11v10H9M13 10h5l3 3v3h-2M13 16h2${O(2, 7, 16)}${O(2, 17, 16)}`,
    filtro: 'M4 5h16l-6 8v6l-4-2v-4z', cadeado: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 14v3', gaveta: 'M4 3h16v18H4zM4 9h16M4 15h16M11 6h2M11 12h2M11 18h2', gato: 'M7 21c-2-4-1-8 1-10L7 5l3 2h4l3-2-1 6c2 2 3 6 1 10zM17 19c3 1 4-1 3-4', janela: 'M4 4h16v16H4zM12 4v16M4 12h16', site: 'M3 4h18v16H3zM3 8.5h18M6 6.3v.1M9 6.3v.1',
    toque: 'M9 13V5a1.5 1.5 0 0 1 3 0v6l5 1.5c1.5.5 2 1.5 1.7 3L17.5 21H10l-5-6c1-1.5 2.5-1 4 .5z', onibus: `M4 5h16v12H4zM4 11h16M9 5v6M15 5v6${O(1.6, 8, 18)}${O(1.6, 16, 18)}`, nota: 'M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21zM9 8h6M9 12h6M9 16h3', balanca: `M4 20h16M6 20l1-9h10l1 9M12 11V8${O(3, 12, 5)}`,
  };
  const icp = {};

  // "3 1200 ..." => [[palavra, segundos], ...]
  function palavras(L) { if (!L._pal) { const p = (L.fala || '').split(' '); L._pal = []; for (let i = 0; i + 1 < p.length; i += 2) L._pal.push([p[i], p[i + 1] / 100]); } return L._pal; }

  // ---------------------------------------------------------- pincel: tudo em coordenadas de 0 a 1000
  function pincel(x) {
    const s = { x, C, mix, clamp, acaso, t: 0, y: 250 };
    s.quando = (w) => {
      if (w === undefined || w === null) return s.ini;
      if (typeof w === 'number') return w;
      if (s.memo.has(w)) return s.memo.get(w);
      const m = /^([^#@+]*?)(?:#(\d+))?(?:@([a-z0-9]+))?([+~][\d.]+)?$/.exec(w); let r; const [, nome, n, de, mais] = m || [];
      const base = de ? s.T[de] : s.ini;
      if (!m || base === undefined) r = undefined;
      else if (!nome) r = base;
      else if (nome in s.T && !n && !de && s.T[nome] >= s.ini - 0.01 && s.T[nome] < s.fim_) r = s.T[nome];
      else { const q = norm(nome); const P = palavras(s.L); let k = Number(n || 1); for (let i = 0; i < P.length && r === undefined; i += 1) if (P[i][1] >= base - 0.05 && q.every((z, j) => P[i + j]?.[0] === z) && (k -= 1) === 0) r = P[i][1] - 0.12; }
      if (r === undefined || r > s.fim_) { erros.push(`${s.nome}: "${w}"${r ? ' fora da cena' : ''}`); r = s.ini; }
      if (mais) r += (mais[0] === '~' ? -1 : 1) * Number(mais.slice(1));
      s.memo.set(w, r); return r;
    };
    s.E = (w, d = 0.7) => sai(clamp((s.t - s.quando(w)) / d));
    s.V = (w, d = 1) => vai(clamp((s.t - s.quando(w)) / d));
    s.fonte = (tam, peso = 600) => { x.font = `${peso} ${tam}px ${F}`; };
    s.larg = (str, tam, peso) => { s.fonte(tam, peso); return x.measureText(str).width; };
    s.quebra = (str, max) => { const ls = []; for (const par of String(str).split('\n')) { let l = ''; for (const w of par.split(' ')) { const n = l ? `${l} ${w}` : w; if (l && x.measureText(n).width > max) { ls.push(l); l = w; } else l = n; } ls.push(l); } return ls; };
    s.com = (a, f) => { if (a <= 0.004) return; x.save(); x.globalAlpha *= Math.min(1, a); f(); x.restore(); };
    /* texto; devolve o número de linhas. "linhas" limita as linhas diminuindo a letra */
    s.txt = (str, px, py, tam, { q, a, cor = C.tinta, peso = 600, al = 'left', max = al === 'right' ? px - 70 : al === 'center' ? 2 * Math.min(px - 40, 960 - px) : 930 - px, linhas = 9, meio = false, sobe = 12, ent = 1.24 } = {}) => {
      const k = a ?? s.E(q); let ls; let f = tam;
      for (;;) { s.fonte(f, peso); ls = s.quebra(str, max); if ((ls.length <= linhas && ls.every((l) => x.measureText(l).width <= max + 1)) || f < 22) break; f -= 2; }
      s.com(k, () => { x.fillStyle = cor; x.textAlign = al; x.textBaseline = meio ? 'middle' : 'alphabetic'; const y0 = meio ? py - (ls.length - 1) * f * ent / 2 : py; ls.forEach((l, i) => x.fillText(l, px, y0 + i * f * ent + (1 - k) * sobe)); });
      s.f = f; return ls.length;
    };
    s.ret = (px, py, w, h, { q, a, cor, borda, e = 3, r = 8 } = {}) => { if (w <= 0 || h <= 0) return; s.com(a ?? s.E(q), () => { x.beginPath(); x.roundRect(px, py, w, h, Math.min(r, w / 2, h / 2)); if (cor) { x.fillStyle = cor; x.fill(); } if (borda) { x.strokeStyle = borda; x.lineWidth = e; x.stroke(); } }); };
    s.lin = (x1, y1, x2, y2, { q, k, cor = C.linha, e = 3, traco, a = 1 } = {}) => { const v = k ?? s.V(q); if (v <= 0) return; s.com(a, () => { x.strokeStyle = cor; x.lineWidth = e; x.lineCap = 'round'; if (traco) x.setLineDash(traco); x.beginPath(); x.moveTo(x1, y1); x.lineTo(mix(x1, x2, v), mix(y1, y2, v)); x.stroke(); }); };
    s.seta = (x1, y1, x2, y2, { q, k, cor = C.claro, e = 5, a = 1 } = {}) => { const v = k ?? s.V(q, 0.7); if (v <= 0.02) return; const X = mix(x1, x2, v); const Y = mix(y1, y2, v); const g = Math.atan2(y2 - y1, x2 - x1); const p = 12 + e * 2; s.com(a, () => { x.strokeStyle = x.fillStyle = cor; x.lineWidth = e; x.lineCap = 'round'; x.beginPath(); x.moveTo(x1, y1); x.lineTo(X - Math.cos(g) * p * 0.7, Y - Math.sin(g) * p * 0.7); x.stroke(); x.beginPath(); x.moveTo(X, Y); [0.45, -0.45].forEach((d) => x.lineTo(X - Math.cos(g + d) * p, Y - Math.sin(g + d) * p)); x.fill(); }); };
    s.arco = (x1, y1, x2, y2, alto, { q, k, cor = C.linha, e = 3, a = 1 } = {}) => { const v = k ?? s.V(q, 0.9); if (v <= 0) return; const cx = (x1 + x2) / 2; const cy = Math.min(y1, y2) - alto; s.com(a, () => { x.strokeStyle = cor; x.lineWidth = e; x.lineCap = 'round'; x.beginPath(); for (let i = 0; i <= 36; i += 1) { const u = i / 36 * v; x.lineTo((1 - u) ** 2 * x1 + 2 * u * (1 - u) * cx + u * u * x2, (1 - u) ** 2 * y1 + 2 * u * (1 - u) * cy + u * u * y2); } x.stroke(); }); };
    s.bola = (px, py, r, { q, a, cor = C.claro, borda, e = 3 } = {}) => { if (r <= 0) return; s.com(a ?? s.E(q), () => { x.beginPath(); x.arc(px, py, r, 0, 7); if (cor) { x.fillStyle = cor; x.fill(); } if (borda) { x.strokeStyle = borda; x.lineWidth = e; x.stroke(); } }); };
    s.ic = (nome, cx, cy, tam, { q, a, cor = C.azul, e = 1.5 } = {}) => { if (!IC[nome]) { erros.push(`ícone ${nome}`); return; } icp[nome] ||= new Path2D(IC[nome]); s.com(a ?? s.E(q), () => { x.translate(cx - tam / 2, cy - tam / 2); x.scale(tam / 24, tam / 24); x.strokeStyle = cor; x.lineWidth = e; x.lineCap = x.lineJoin = 'round'; x.stroke(icp[nome]); }); };

    // ---- peças prontas
    /* cabeçalho: assunto + título. O título pode trocar: [['texto'], ['quando', 'outro texto'], ...] */
    s.cab = (k, tit) => {
      s.txt(k, 70, 92, 36, { cor: C.azul, peso: 700, linhas: 1 }); let v = tit; let q;
      if (Array.isArray(tit)) for (const p of tit) { if (p.length === 1) [v] = p; else if (s.t >= s.quando(p[0])) [q, v] = p; }
      const n = s.txt(v, 70, 164, 56, { q: q ?? '+0.15', peso: 700, linhas: 2, max: 860, ent: 1.16 }); s.y = 164 + (n - 1) * s.f * 1.16 + 78; return s.y;
    };
    /* frase de conclusão, no pé */
    s.pe = (str, q, cor = C.tinta) => { const k = s.E(q); if (k <= 0) return; let f = 46; let ls; for (;;) { s.fonte(f, 700); ls = s.quebra(str, 834); if (ls.length === 1 || f <= 40) break; f -= 2; } const y0 = 938 - (ls.length - 1) * f * 1.2; s.ret(70, y0 - f * 0.86, 8, ls.length * f * 1.2 - f * 0.08, { a: k, cor: C.azul, r: 2 }); s.txt(str, 98, y0, f, { a: k, peso: 700, cor, max: 834, ent: 1.2 }); };
    /* frase com palavras destacadas; '/' quebra a linha. Devolve a posição de cada palavra */
    s.frase = (str, y, { tam = 66, marca = {}, apaga, q, passo = 0.06, ent = 2.4, x0 = 70, esp = 0.42, cores = {} } = {}) => {
      const pos = {}; let px = x0; let py = y; const vis = {}; const ds = apaga ? s.V(apaga, 0.7) : 0; const t0 = s.quando(q);
      str.split(' ').forEach((w, i) => { if (w === '/') { px = x0; py += tam * ent; return; } const base = w.replace(/[.,?"“”…]/g, ''); vis[base] = (vis[base] || 0) + 1; const id = vis[base] > 1 ? `${base}${vis[base]}` : base; const lw = s.larg(w, tam, 600); const wb = s.larg(base || w, tam, 600); pos[id] = { x: px + wb / 2, y: py, x1: px, w: wb, topo: py - tam * 0.95, pe: py + tam * 0.36 };
        const m = marca[id] !== undefined ? s.V(marca[id], 0.6) : 0; const k = s.E(t0 + i * passo, 0.5); if (m > 0) s.ret(px - 14, py - tam * 0.98, wb + 28, tam * 1.36, { a: m * k, cor: cores[id] || C.azul }); s.txt(w, px, py, tam, { a: k * (marca[id] !== undefined ? 1 : 1 - ds * 0.55), cor: m > 0.5 ? C.branco : C.tinta, max: 2000, peso: 600 }); px += lw + tam * esp; });
      return pos;
    };
    s.liga = (pos, a, b, q, { forte = false, alto = 50, cor } = {}) => { const A = pos[a]; const B = pos[b]; if (A && B) s.arco(A.x, A.topo, B.x, B.y > A.y + 5 ? B.topo : B.y < A.y - 5 ? B.pe : B.topo, B.y === A.y ? alto + Math.abs(A.x - B.x) * 0.12 : -10, { q, cor: cor || (forte ? C.azul : C.linha), e: forte ? 8 : 4 }); };
    /* barras: [nome, valor, quando, texto] */
    s.barras = (it, { y = s.y + 62, passo = 150, max = 100, forte = 0, tam = 54, dec = 0, un = '%', cor = C.azul } = {}) => it.forEach(([n, v, q, tx], i) => { const Y = y + i * passo; const a = s.E(q, 0.5); const g = s.V(q, 1); const f = i === forte || forte === 'todas'; const dir = tx ?? `${(v * g).toFixed(dec).replace('.', ',')}${un}`; const w = s.larg(dir, f ? tam + 12 : tam, 700); s.txt(n, 70, Y, tam, { a, peso: f ? 700 : 500, linhas: 1, max: 840 - w }); s.txt(dir, 930, Y, f ? tam + 12 : tam, { a, al: 'right', peso: 700, cor: f ? cor : C.cinza, max: 860 }); s.ret(70, Y + 26, 860, 22, { a, cor: C.trilho, r: 4 }); s.ret(70, Y + 26, Math.max(5, 860 * v / max * g), 22, { a, cor: f ? cor : C.claro, r: 4 }); });
    /* linhas: [ícone ou número, texto, quando, apoio, cor] */
    s.linhas = (it, { y = s.y, passo = 150, tam = 50 } = {}) => it.forEach(([i, t, q, sub, cor = C.azul], n) => { const Y = y + n * passo; const a = s.E(q); if (n) s.lin(70, Y, 930, Y, { k: a, e: 2 }); const m = Y + passo / 2; if (IC[i]) s.ic(i, 112, m, 78, { a, cor }); else s.txt(String(i), 112, m, 60, { a, cor, peso: 700, al: 'center', meio: true, max: 90 }); if (sub) { s.txt(t, 184, m - tam * 0.42, tam, { a, peso: 700, meio: true, linhas: 1, max: 746 }); s.txt(sub, 184, m + tam * 0.58, 38, { a, cor: C.cinza, peso: 500, meio: true, linhas: 1, max: 746 }); } else s.txt(t, 184, m, tam, { a, meio: true, max: 746, linhas: 2 }); });
    /* dois cartões lado a lado: {ic, t, sub, v, q, cor, off} */
    s.par = (A, B, { y = s.y, h = 430 } = {}) => [A, B].forEach((c, i) => { const X = i ? 512 : 70; const w = 418; const a = s.E(c.q) * (c.off ? 1 - 0.6 * s.V(c.off) : 1); const cor = c.cor || C.azul; s.ret(X, y, w, h, { a, cor: C.branco, borda: C.linha }); s.ret(X, y, w, 10, { a, cor, r: 3 }); let yy = y + (c.v ? 150 : 128); if (c.ic) s.ic(c.ic, X + w / 2, y + 122, 130, { a, cor }); if (c.ic) yy = y + 256; if (c.v) s.txt(c.v, X + w / 2, yy, 104, { a, al: 'center', cor, peso: 700, max: w - 40, linhas: 1 }); if (c.v) yy += 80; const n = s.txt(c.t, X + w / 2, yy, 44, { a, al: 'center', peso: 700, max: w - 44, linhas: 2 }); if (c.sub) s.txt(c.sub, X + w / 2, yy + n * 54 + 2, 37, { a: a * s.E(c.qs ?? c.q), al: 'center', cor: C.cinza, peso: 500, max: w - 44, linhas: 3 }); });
    /* carta com notas de 0 a 10 */
    s.carta = (X, Y, w, tit, rows, { q, cor = C.azul, a, rq } = {}) => { const k = a ?? s.E(q); const h = 118 + rows.length * 96; s.ret(X, Y, w, h, { a: k, cor: C.branco, borda: C.linha }); s.ret(X, Y, w, 10, { a: k, cor, r: 3 }); s.txt(tit, X + 30, Y + 76, 48, { a: k, peso: 700, cor, max: w - 50, linhas: 1 }); rows.forEach(([n, v], i) => { const y = Y + 146 + i * 96; const g = s.V(rq?.[i] ?? q, 0.9) * k; s.txt(n, X + 30, y, 38, { a: k, peso: 500, max: w - 120, linhas: 1 }); s.txt(String(Math.round(v * g)), X + w - 30, y, 42, { a: k, al: 'right', peso: 700, max: 100 }); s.ret(X + 30, y + 16, w - 60, 14, { a: k, cor: C.trilho, r: 3 }); s.ret(X + 30, y + 16, (w - 60) * v / 10 * g, 14, { a: k, cor, r: 3 }); }); return h; };
    /* balão de mensagem (cliente à esquerda, sistema à direita) */
    s.msg = (str, y, q, { dir = false, w = 700, tam = 46, a } = {}) => { s.fonte(tam, 600); const n = s.quebra(str, w - 72).length; const h = n * tam * 1.24 + 52; const X = dir ? 930 - w : 70; const k = a ?? s.E(q); s.ret(X, y, w, h, { a: k, cor: dir ? C.azul : C.branco, borda: dir ? null : C.linha, r: 18 }); s.txt(str, X + 36, y + 34 + tam * 0.72, tam, { a: k, max: w - 72, cor: dir ? C.branco : C.tinta }); return y + h; };
    s.selo = (str, px, py, q, { cor = C.azul, tam = 44, a, al = 'left' } = {}) => { const w = s.larg(str, tam, 700) + 44; const X = al === 'center' ? px - w / 2 : al === 'right' ? px - w : px; const k = a ?? s.E(q, 0.5); s.ret(X, py - tam, w, tam * 1.55, { a: k, cor }); s.txt(str, X + 22, py + tam * 0.12, tam, { a: k, cor: C.branco, peso: 700, max: 900, sobe: 0 }); return w; };
    s.medidor = (n, y, v, { q, cor = C.azul, tx, a } = {}) => { const k = a ?? s.E(q); s.txt(n, 70, y, 40, { a: k, cor: C.cinza, peso: 500 }); if (tx) s.txt(tx, 930, y, 44, { a: k, al: 'right', peso: 700, cor, max: 600 }); s.ret(70, y + 22, 860, 24, { a: k, cor: C.trilho, r: 4 }); s.ret(70, y + 22, 860 * v, 24, { a: k, cor, r: 4 }); };
    s.doc = (px, py, w, h, { q, a, hi = [], n = 7, cor = C.azul, borda = C.linha } = {}) => { const k = a ?? s.E(q); s.ret(px, py, w, h, { a: k, cor: C.branco, borda, r: 5 }); for (let i = 0; i < n; i += 1) s.ret(px + w * 0.12, py + h * (0.13 + i * 0.78 / n), w * (i % 4 === 3 ? 0.45 : 0.76), Math.max(4, h * 0.34 / n), { a: k, cor: hi.includes(i) ? cor : '#cbd3df', r: 3 }); };
    /* grade de cartões: [ícone, texto, quando, {sub, qs, cor, on: quando acende, off: quando apaga}] */
    s.grade = (it, { y = s.y, cols = 2, h = 220, gap = 20, tam = 42, ict = 96 } = {}) => it.forEach(([i, t, q, o = {}], n) => { const w = (860 - gap * (cols - 1)) / cols; const X = 70 + (n % cols) * (w + gap); const Y = y + Math.floor(n / cols) * (h + gap); const l = o.on ? s.V(o.on, 0.5) : 0; const a = s.E(q) * (o.off ? 1 - 0.65 * s.V(o.off) : 1); const cor = l > 0.5 ? C.branco : o.cor || C.azul; s.ret(X, Y, w, h, { a, cor: C.branco, borda: o.cor && o.borda !== false ? o.cor : C.linha }); if (l) s.ret(X, Y, w, h, { a: a * l, cor: o.cor || C.azul }); const nl = o.sub ? 36 : 0; if (i) s.ic(i, X + w / 2, Y + (h - nl) * 0.38, Math.min(ict, h * 0.5), { a, cor }); s.txt(t, X + w / 2, i ? Y + h - 34 - nl * 1.1 : Y + h / 2 - nl * 0.5, tam, { a, al: 'center', meio: !i, peso: 700, max: w - 24, linhas: i ? 1 : 2, cor: l > 0.5 ? C.branco : C.tinta }); if (o.sub) s.txt(o.sub, X + w / 2, Y + h - 24, 34, { a: a * s.E(o.qs ?? q), al: 'center', cor: l > 0.5 ? C.branco : C.cinza, peso: 500, max: w - 24, linhas: 1 }); });
    /* etapas em fila, com setas: [ícone, texto, quando, apoio] */
    s.fila = (it, { y = s.y + 40, h = 260, tam = 40, cor = C.azul, on } = {}) => { const n = it.length; const g = 34; const w = (860 - g * (n - 1)) / n; it.forEach(([i, t, q, sub, c], k) => { const X = 70 + k * (w + g); const a = s.E(q); const l = on?.[k] ? s.V(on[k], 0.5) : 0; s.ret(X, y, w, h, { a, cor: l > 0.5 ? c || cor : C.branco, borda: C.linha }); s.ic(i, X + w / 2, y + h * 0.38, Math.min(110, w * 0.5), { a, cor: l > 0.5 ? C.branco : c || cor }); s.txt(t, X + w / 2, y + h - 38, tam, { a, al: 'center', peso: 700, max: w - 14, linhas: 1, cor: l > 0.5 ? C.branco : C.tinta }); if (sub) s.txt(sub, X + w / 2, y + h + 50, 36, { a, al: 'center', cor: C.cinza, max: w + 20, linhas: 2 }); if (k) s.seta(X - g + 2, y + h / 2, X - 3, y + h / 2, { q, e: 4 }); }); };
    /* bilhete ou prompt: linhas [texto, quando, {cor, tag, qt}]; devolve onde termina */
    s.bilhete = (it, { y = s.y, x: px = 70, w = 860, tam = 46, q, a, tit, ent = 1.25 } = {}) => { const m = it.map(([t, , o = {}]) => { s.fonte(tam, 600); return s.quebra(t, w - 80 - (o.tag ? 0 : 0)).length; }); const h = 56 + (tit ? 50 : 0) + m.reduce((z, n) => z + n * tam * ent + 16, 0); const k = a ?? s.E(q); s.ret(px, y, w, h, { a: k, cor: C.branco, borda: C.linha }); if (tit) s.txt(tit, px + 40, y + 58, 34, { a: k, cor: C.cinza, peso: 700 }); let Y = y + 28 + (tit ? 50 : 0); it.forEach(([t, qq, o = {}], i) => { const H = m[i] * tam * ent + 16; const e = o.tag ? s.V(o.tag, 0.5) : 0; if (e) { s.ret(px + 14, Y + 2, w - 28, H - 4, { a: k * e, cor: o.fundo || C.azulC, r: 6 }); s.ret(px + 14, Y + 2, 8, H - 4, { a: k * e, cor: o.cor || C.azul, r: 2 }); } s.txt(t, px + 40, Y + tam, tam, { a: k * s.E(qq), max: w - 80, cor: o.cor && !o.tag ? o.cor : C.tinta }); if (o.rot && e) s.txt(o.rot, px + w - 30, Y - 6 + H, 30, { a: k * e, al: 'right', cor: C.azul, peso: 700, max: 400 }); Y += H; }); return y + h; };
    /* o nome técnico, em destaque: nome + tradução */
    s.termo = (nome, sub, y, q, { cor = C.azul, qs } = {}) => { const k = s.E(q); s.ret(70, y, 860, sub ? 190 : 140, { a: k, cor }); s.txt(nome, 500, y + (sub ? 72 : 72), 66, { a: k, al: 'center', meio: true, peso: 700, cor: C.branco, max: 800, linhas: 1 }); if (sub) s.txt(sub, 500, y + 142, 40, { a: k * s.E(qs ?? q), al: 'center', meio: true, cor: '#dbe5fb', max: 800, linhas: 1 }); };
    /* ficha: [campo, valor, quando, cor] */
    s.ficha = (tit, it, { y = s.y, x: px = 70, w = 860, q, a, passo = 104, tam = 46, div = 0.42 } = {}) => { const k = a ?? s.E(q); const h = 96 + it.length * passo; s.ret(px, y, w, h, { a: k, cor: C.branco, borda: C.linha }); s.ret(px, y, w, 76, { a: k, cor: C.azul }); s.txt(tit, px + 34, y + 40, 40, { a: k, meio: true, peso: 700, cor: C.branco, max: w - 60, linhas: 1 }); it.forEach(([c, v, qq, cor], i) => { const Y = y + 86 + i * passo; if (i) s.lin(px + 24, Y, px + w - 24, Y, { k, e: 2 }); s.txt(c, px + 34, Y + passo / 2, 38, { a: k, meio: true, cor: C.cinza, peso: 500, max: w * div - 40, linhas: 1 }); if (v) s.txt(v, px + w * div, Y + passo / 2, tam, { a: k * s.E(qq ?? q), meio: true, peso: 700, cor: cor || C.tinta, max: w * (1 - div) - 30, linhas: 1 }); }); return y + h; };
    /* sala ilustrada: cor do sofá, caixa em volta, recorte, ruído só no sofá, gato */
    s.sala = (px, py, w, { q, a, sofa = '#8a97ad', caixa = 0, mascara = 0, fura = 0, ruido = 0, gato = 0, almofada = '#ffffff', brilho = 1 } = {}) => s.com(a ?? s.E(q), () => {
      x.save(); x.beginPath(); x.rect(px, py, w, w); x.clip(); x.translate(px, py); x.scale(w / 100, w / 100); const f = (cor, p) => { x.fillStyle = cor; x.fill(new Path2D(p)); };
      x.save(); x.globalAlpha *= brilho; f('#dce6f8', 'M0 0h100v100H0z'); f('#aebcd6', 'M0 72h100v28H0z'); f('#ffffff', 'M10 12h22v26H10z'); f('#bcd0f2', 'M12 14h8v22h-8zM22 14h8v22h-8z'); f('#14233f', 'M85 34h1.5v42H85zM80 22h11l3 13H77z'); f('#93a5c6', 'M18 84h64l6 9H12z'); x.restore();
      const S = 'M22 58q0-10 8-10h40q8 0 8 10v2h2q5 0 5 6v14H15V66q0-6 5-6h2zM20 80h4v4h-4zM76 80h4v4h-4z'; f(sofa, S); x.save(); x.globalAlpha *= 0.16; f('#0b1730', 'M24 65h52v8H24zM49.6 49h.8v16h-.8z'); x.restore();
      if (ruido > 0) { x.save(); x.clip(new Path2D(S)); for (let i = 0; i < 900; i += 1) if (acaso(i + 5) < ruido) { const g = 70 + Math.floor(acaso(i * 1.3 + 77) * 175); x.fillStyle = `rgb(${g},${g},${g + 6})`; x.fillRect(12 + (i % 36) * 2.1, 46 + Math.floor(i / 36) * 1.6, 2.2, 1.7); } x.restore(); }
      if (almofada) f(almofada, 'M60 53h11v11H60z');
      if (gato > 0) { x.save(); x.globalAlpha *= gato; f('#14233f', 'M30 65q-2-9 8-10h9l1-4 2.5 2h2.5l2.5-2 .5 6q0 5-5 6l-1 2zM31 64q-6 1-6-5 0-2 1.5-2 0 4 5 4z'); x.restore(); }
      if (mascara > 0) { x.save(); x.globalAlpha *= mascara; x.strokeStyle = C.azul; x.lineWidth = 1.4; x.setLineDash([3, 1.5]); x.stroke(new Path2D(S)); x.globalAlpha *= 0.3; f(C.azul, S); x.restore(); }
      if (fura > 0) { x.save(); x.globalAlpha *= fura; f('#ffffff', 'M60 53h11v11H60z'); x.restore(); }
      if (caixa > 0) { x.save(); x.globalAlpha *= caixa; x.strokeStyle = C.tijolo; x.lineWidth = 1.3; x.strokeRect(12, 45, 76, 42); x.restore(); }
      x.restore(); x.strokeStyle = C.linha; x.lineWidth = 4; x.strokeRect(px, py, w, w);
    });
    s.risco = (px, py, tam, str, q, cor = C.cinza) => s.lin(px - 6, py - tam * 0.3, px + s.larg(str, tam, 600) + 6, py - tam * 0.3, { q, cor, e: 5 });
    /* foto ilustrada com ruído de 0 a 1 (sempre os mesmos pontos, então ele "some aos poucos") */
    s.foto = (px, py, w, { ruido = 0, tipo = 'cao', q, a, borda = C.linha } = {}) => s.com(a ?? s.E(q), () => {
      x.save(); x.beginPath(); x.rect(px, py, w, w); x.clip(); x.translate(px, py); x.scale(w / 100, w / 100);
      if (ruido < 1 && tipo !== 'nada') {
        const f = (cor, p) => { x.fillStyle = cor; x.fill(new Path2D(p)); };
        x.fillStyle = tipo === 'praia' ? '#dce6f8' : tipo === 'bolo' ? '#dce6f8' : '#dce6f8'; x.fillRect(0, 0, 100, 100);
        if (tipo === 'praia') { f('#ffffff', 'M78 22a9 9 0 1 0 .1 0'); f('#1c4fd6', 'M0 48h100v24H0z'); f('#aebcd6', 'M0 68q50-10 100 2v30H0z'); f('#14233f', 'M20 62q16-20 32 0z'); f('#14233f', 'M35 60h2v24h-2z'); } else if (tipo === 'bolo') { f('#aebcd6', 'M0 74h100v26H0z'); f('#2f5fdb', 'M22 48h56v30H22z'); f('#ffffff', 'M22 44h56v10q-7 8-14 0t-14 0-14 0-14 0z'); f('#14233f', 'M36 30h4v14h-4zM48 30h4v14h-4zM60 30h4v14h-4z'); f('#5b7fe0', 'M38 22q4 5 0 8-4-3 0-8M50 22q4 5 0 8-4-3 0-8M62 22q4 5 0 8-4-3 0-8'); } else {
          f('#aebcd6', 'M0 74q50-10 100 0v26H0z'); f('#1c4fd6', 'M10 26C10 36 14 43 22 45C36 47 48 45 57 42C62 39 64 33 66 27C67 21 71 18 77 18C80 18 82 20 84 23L94 27C96 31 93 34 88 34L82 35C79 39 78 43 77 48C76 55 74 59 71 62L72 84H78V88H66L63 66C54 69 46 68 39 66L35 72L39 84H44V88H33L27 72L24 84H29V88H18L19 68C15 62 14 54 15 49C9 44 6 35 7 27Z'); f('#14233f', 'M71 19C65 20 63 27 65 35C69 37 73 34 74 28C75 24 74 20 71 19Z');
        }
      }
      if (ruido > 0) { const n = 28; const d = 100 / n; for (let i = 0; i < n * n; i += 1) if (acaso(i + 3) < ruido) { const g = 60 + Math.floor(acaso(i * 1.7 + 900) * 180); x.fillStyle = `rgb(${g},${g},${g + 6})`; x.fillRect((i % n) * d, Math.floor(i / n) * d, d + 0.3, d + 0.3); } }
      x.restore(); x.strokeStyle = borda; x.lineWidth = 4; x.strokeRect(px, py, w, w);
    });
    return s;
  }

  // ---------------------------------------------------------- texto corrido (parte de prova): páginas montadas sozinhas
  const semTag = (h) => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
  const fichas = (h) => { const out = []; let cola = false; h.split(/(<strong>.*?<\/strong>)/).filter(Boolean).forEach((p) => { const f = p.startsWith('<strong>'); const z = semTag(p); if (/^\s/.test(z)) cola = false; z.split(/\s+/).filter(Boolean).forEach((w, i) => { out.push([w, f, cola && i === 0]); }); cola = !/\s$/.test(z); }); return out; };
  function texto(s, segs, si) {
    const { x } = s; const seg = segs[si]; const capa = seg.k === 'h' || seg.k === 't';
    if (capa) { s.ini = seg.t; s.memo.clear(); s.ret(70, 400, 90 * s.V(undefined, 0.8), 10, { a: 1, cor: C.azul, r: 2 }); const partes = semTag(seg.h).split(/(?<=aula \d+\.) /); if (partes.length > 1) { s.txt(partes[0], 70, 360, 40, { cor: C.azul, peso: 700 }); } s.txt(partes.at(-1).replace(/\.$/, ''), 70, 500, 76, { peso: 700, linhas: 4, max: 860, q: '+0.1' }); return; }
    let cab = ''; for (let i = si; i >= 0; i -= 1) if (segs[i].k === 'h') { cab = semTag(segs[i].h); break; }
    x.save(); s.txt(cab, 70, 92, 36, { a: 1, cor: C.azul, peso: 700, linhas: 1 }); s.lin(70, 122, 930, 122, { k: 1, e: 2 });
    const tab = seg.k === 'tr'; let a = si; let b = si; const igual = (z) => z && z.b === seg.b && z.k === seg.k; while (igual(segs[a - 1])) a -= 1; while (igual(segs[b + 1])) b += 1;
    const cel = (h) => [...h.matchAll(/<t[dh]>(.*?)<\/t[dh]>/g)].map((m) => m[1]); let nomes = []; if (tab) for (let i = si; i >= 0 && segs[i].b === seg.b; i -= 1) if (segs[i].k === 'th') nomes = cel(segs[i].h).map(semTag);
    const itens = []; for (let i = a; i <= b; i += 1) itens.push(tab ? cel(segs[i].h).flatMap((c, j) => { const f = fichas(c).map(([w, g, z]) => [w, g || j === 0, z]); if (j && nomes.length > 2) f.unshift([`${nomes[j]}:`, false, false, true]); if (j && f.length) f[0] = [...f[0].slice(0, 3), f[0][3], true]; return f; }) : fichas(segs[i].h));
    const bloco = tab || seg.k === 'li'; const letras = itens.reduce((n, f) => n + f.reduce((m, w) => m + w[0].length + 1, 0), 0); const tam = bloco ? 48 : letras < 130 ? 66 : letras < 240 ? 58 : 52; const alt = tam * 1.3; const max = 1000 - 140 - (seg.k === 'li' ? 44 : 0);
    const monta = (f, X0) => { const ls = [[]]; let px = X0; for (const [w, g, cola, fraca, nova] of f) { const lw = s.larg(w, tam, g ? 700 : 500); const e = px === X0 || cola ? 0 : tam * 0.26; if (nova || (px + e + lw > max && ls.at(-1).length)) { ls.push([]); px = 0; } else px += e; ls.at(-1).push([w, g, px, fraca]); px += lw; } return { ls, px }; };
    // cada item: linhas prontas; parágrafos continuam na mesma linha
    const pag = [[]]; let y = 0; let px = 0;
    itens.forEach((f, i) => {
      if (bloco) { const m = monta(f, 0); const h = m.ls.length * alt + 46; if (y + h > 770 && pag.at(-1).length) { pag.push([]); y = 0; } pag.at(-1).push({ i: a + i, y, ls: m.ls }); y += h; } else {
        let m = monta(f, px ? px + tam * 0.26 : 0); if (y + m.ls.length * alt > 740 && pag.at(-1).length) { pag.push([]); y = 0; m = monta(f, 0); } pag.at(-1).push({ i: a + i, y, ls: m.ls }); y += (m.ls.length - 1) * alt; px = m.px;
      }
    });
    const P = pag.find((p) => p.some((z) => z.i === si)) || pag[0]; const base = 212;
    for (const it of P) {
      const sg = segs[it.i]; const k = sai(clamp((s.t + 0.15 - sg.t) / 0.5)); if (k <= 0) continue; const passou = it.i < si ? 0.55 : 1; const dx = seg.k === 'li' ? 44 : 0;
      if (seg.k === 'li') s.ret(70, base + it.y - tam * 0.52, 16, 16, { a: k * passou, cor: C.azul, r: 2 });
      it.ls.forEach((l, j) => l.forEach(([w, g, X, fraca]) => { const v = /^(Falso|Falsa)\b/.test(w) ? C.tijolo : /^(Verdadeiro|Verdadeira)\b/.test(w) ? C.verde : null; s.txt(w, 70 + dx + X, base + it.y + j * alt, tam, { a: k * passou, max: 2000, peso: g || v ? 700 : 500, cor: v || (fraca ? C.cinza : g ? C.azul : C.tinta), sobe: 8 }); }));
      if (tab && it !== P.at(-1)) s.lin(70, base + it.y + it.ls.length * alt - 14, 930, base + it.y + it.ls.length * alt - 14, { k, e: 2 });
    }
    if (pag.length > 1) pag.forEach((p, i) => s.ret(70 + i * 44, 955, 34, 8, { a: 1, cor: p === P ? C.azul : C.linha, r: 3 }));
    x.restore();
  }

  /* Cria um vídeo dentro de "el". update(t, tocando) desenha o instante t. */
  function mount(el, L) {
    el.innerHTML = '<div class="palco"><canvas aria-hidden="true"></canvas></div><p class="legenda" aria-hidden="true"></p>';
    const palco = el.firstChild; const leg = el.lastChild; const cv = palco.firstChild; const x = cv.getContext('2d');
    const def = CENAS[L.id] || {}; const T = {}; L.video.forEach((p) => { T[p.m] = p.t; });
    const cenas = L.video.filter((p) => def[p.m] || p.m.startsWith('auto')).map((p, i, l) => ({ m: p.m, ini: p.t, fim: l[i + 1]?.t ?? L.duration, f: def[p.m] }));
    const s = pincel(x); Object.assign(s, { T, L, memo: new Map() }); let atual; let segAtual = -1; let ult = 0; let tAnt = -1; let tU = 0;
    const ro = new ResizeObserver(() => { if (!el.isConnected) { ro.disconnect(); return; } tAnt = -1; update(tU); }); ro.observe(palco);
    function update(t, tocando) {
      tU = t; const ag = performance.now(); if (tocando ? ag - ult < 28 : t === tAnt) return; ult = ag; tAnt = t;
      const lado = Math.round(palco.clientWidth * Math.min(2, window.devicePixelRatio || 1)); if (!lado) return; if (cv.width !== lado) cv.width = cv.height = lado;
      const segs = L.segs; let si = 0; while (si + 1 < segs.length && segs[si + 1].t <= t + 0.15) si += 1;
      let c = null; for (const z of cenas) if (z.ini <= t) c = z; else break;
      if (c !== atual) { atual = c; s.memo.clear(); }
      x.setTransform(lado / 1000, 0, 0, lado / 1000, 0, 0); x.globalAlpha = 1; x.fillStyle = C.fundo; x.fillRect(0, 0, 1000, 1000);
      s.t = t; s.ini = c ? c.ini : 0; s.fim_ = c ? c.fim : 1e9; s.nome = `${L.id.slice(0, 6)} ${c?.m}`;
      const livre = !c?.f;
      if (livre) texto(s, segs, si); else s.com(Math.max(0.005, clamp((c.fim - t) / 0.22)), () => c.f(s));
      if (si !== segAtual) { segAtual = si; leg.innerHTML = segs[si].k === 'tr' ? '' : segs[si].h || ''; }
      el.classList.toggle('sem-legenda', livre);
    }
    return { el, id: L.id, update, cenas };
  }

  return { mount, erros, icones: IC };
})();
