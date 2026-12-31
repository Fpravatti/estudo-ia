'use strict';
/* Vídeo animado das aulas. Não é um arquivo de vídeo: são cenas desenhadas na hora,
   acompanhando o mesmo áudio da aula. As cenas vêm de L.video (ver tools/cenas.py). */

const Video = (() => {
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ruído fixo: a mesma célula aparece sempre na mesma ordem, então o ruído "some aos poucos"
  const N = 22;
  const RUIDO = (() => {
    let s = 7;
    const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    return Array.from({ length: N * N }, () => [rnd(), 90 + Math.floor(rnd() * 150)]);
  })();
  function nevoaSvg(q) {
    const r = RUIDO.map(([lim, tom], i) => (lim * 100 < q ? `<rect x="${i % N}" y="${Math.floor(i / N)}" width="1.03" height="1.03" fill="rgb(${tom},${tom},${tom})"/>` : '')).join('');
    return `<svg viewBox="0 0 ${N} ${N}" aria-hidden="true">${r}</svg>`;
  }

  function inner(it) {
    const p = String(it.t ?? '').split('|');
    if (it.k === 'emoji') return `<span class="g">${it.e}</span>${it.t ? `<small>${esc(it.t)}</small>` : ''}`;
    if (it.k === 'carta') {
      return `<b>${esc(p[0])}</b>${p.slice(1).map((r) => { const m = /^(.*) (\S+)$/.exec(r) || [0, r, '']; return `<span class="ln"><i>${esc(m[1])}</i><em>${esc(m[2])}</em></span>`; }).join('')}`;
    }
    if (it.k === 'barra') return `<span class="ln"><i>${esc(p[0])}</i><em>${esc(p[2] ?? `${p[1]}%`)}</em></span><span class="trilho"><u style="width:${Math.max(1, Number(p[1]) || 0)}%"></u></span>`;
    if (it.k === 'nevoa') return `<span class="g">${p[0]}</span>${nevoaSvg(Number(p[1]) || 0)}`;
    return `<span class="g">${esc(it.t)}</span>`;
  }

  // estado do palco depois de aplicar os passos da cena até "ate"
  function aplica(estado, ops) {
    for (const o of ops) {
      if (o.o === '-') { estado.delete(o.i); continue; }
      if (o.o === '+') { estado.set(o.i, { k: o.k, e: o.e, x: o.x, y: o.y, s: o.s, t: o.t, a: o.a, b: o.b, f: o.f || [], st: '' }); continue; }
      const it = estado.get(o.i);
      if (!it) continue;
      if (o.o === '>') { it.x = o.x; it.y = o.y; if (o.s) it.s = o.s; }
      if (o.o === '=') { it.t = o.t; if (o.f) it.f = o.f; }
      if (o.o === '*') it.st = 'hl';
      if (o.o === '/') it.st = 'dim';
    }
    return estado;
  }

  function setas(estado) {
    let out = '';
    for (const it of estado.values()) {
      if (it.k !== 'seta') continue;
      const a = estado.get(it.a); const b = estado.get(it.b);
      if (!a || !b) continue;
      const dx = b.x - a.x; const dy = b.y - a.y; const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len; const uy = dy / len;
      // recuo para a seta não ficar por baixo dos itens (caixas são largas e baixas)
      const folga = (n) => {
        const h = n.k === 'emoji' || n.k === 'nevoa' ? n.s * 0.6 : 7;
        const w = n.k === 'emoji' || n.k === 'nevoa' ? n.s * 0.6 : n.s / 2 + 1;
        return Math.min(Math.abs(ux) > 0.01 ? w / Math.abs(ux) : 1e9, Math.abs(uy) > 0.01 ? h / Math.abs(uy) : 1e9);
      };
      const fa = folga(a); const fb = folga(b);
      if (fa + fb > len - 3) continue;
      const x1 = a.x + ux * fa; const y1 = a.y + uy * fa; const x2 = b.x - ux * fb; const y2 = b.y - uy * fb;
      const w = it.s * 0.55; const p = 2.4 + w; const cls = it.f.join(' ');
      out += `<g class="${cls}"><line x1="${x1}" y1="${y1}" x2="${x2 - ux * p * 0.8}" y2="${y2 - uy * p * 0.8}" stroke-width="${w}"/>
        <polygon points="${x2},${y2} ${x2 - ux * p - uy * p * 0.6},${y2 - uy * p + ux * p * 0.6} ${x2 - ux * p + uy * p * 0.6},${y2 - uy * p - ux * p * 0.6}"/>
        ${it.t ? `<text x="${(x1 + x2) / 2 + Math.abs(uy) * 4}" y="${(y1 + y2) / 2 - Math.abs(ux) * 2.5}">${esc(it.t)}</text>` : ''}</g>`;
    }
    return out;
  }

  // ajusta o DOM ao estado, reaproveitando itens para o CSS animar a mudança
  function desenha(palco, estado) {
    const vistos = new Set();
    for (const [id, it] of estado) {
      if (it.k === 'seta') continue;
      vistos.add(id);
      let el = palco.querySelector(`[data-id="${id}"]`);
      const novo = !el;
      if (novo) { el = document.createElement('div'); el.dataset.id = id; }
      const html = inner(it);
      if (el._h !== html) { el.innerHTML = html; el._h = html; }
      el.className = `v v-${it.k} ${it.f.map((f) => `f-${f}`).join(' ')} ${it.st}${it.k === 'texto' && it.y > 85 ? ' base' : ''}${novo ? ' entra' : ''}`;
      el.style.left = `${it.x}%`; el.style.top = `${it.y}%`; el.style.setProperty('--s', it.s);
      if (novo) palco.append(el);
    }
    palco.querySelectorAll('[data-id]').forEach((el) => { if (!vistos.has(el.dataset.id)) el.remove(); });
    let svg = palco.querySelector('.v-setas');
    if (!svg) { svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('class', 'v-setas'); palco.prepend(svg); }
    const s = setas(estado);
    if (svg._h !== s) { svg.innerHTML = s; svg._h = s; }
  }

  // cartão automático: título da parte + frase atual
  function desenhaAuto(palco, L, si) {
    const segs = L.segs; const s = segs[si];
    let h = '';
    for (let i = si; i >= 0; i -= 1) if (segs[i].k === 'h') { h = segs[i].h; break; }
    let corpo;
    if (s.k === 'tr') {
      const cel = (x) => [...x.matchAll(/<t[dh]>(.*?)<\/t[dh]>/g)].map((m) => m[1]);
      let cab = []; for (let i = si; i >= 0 && segs[i].b === s.b; i -= 1) if (segs[i].k === 'th') cab = cel(segs[i].h);
      const c = cel(s.h);
      corpo = `<table>${c.map((x, i) => `<tr><td>${i && c.length > 2 ? `<small>${cab[i] || ''}</small>` : ''}${i ? x : `<strong>${x}</strong>`}</td></tr>`).join('')}</table>`;
    }
    else corpo = `<p>${s.h}</p>`;
    palco.innerHTML = s.k === 'h' || s.k === 't' ? `<div class="v-auto capa"><p>${s.h}</p></div>`
      : `<div class="v-auto"><h4>${h}</h4>${corpo}</div>`;
    const p = palco.querySelector('.v-auto > p');
    if (p) p.classList.toggle('longo', p.textContent.length > 130);
  }

  /* Cria um vídeo dentro de "el". update(t) desenha o instante t. */
  function mount(el, L) {
    el.innerHTML = '<div class="palco"></div><p class="legenda" aria-hidden="true"></p>';
    const palco = el.firstChild; const leg = el.lastChild;
    let passo = -2; let segAtual = -1; let estado = new Map();
    function update(t) {
      const V = L.video; const segs = L.segs;
      let p = -1; while (p + 1 < V.length && V[p + 1].t <= t) p += 1;
      let si = 0; while (si + 1 < segs.length && segs[si + 1].t <= t + 0.15) si += 1;
      const auto = p < 0 || V[p].auto;
      if (si !== segAtual) { leg.innerHTML = segs[si].k === 'tr' ? '' : segs[si].h || ''; }
      if (auto) {
        if (p !== passo || si !== segAtual) { palco.className = 'palco bg-auto'; desenhaAuto(palco, L, si); }
      } else if (p !== passo) {
        const seguido = p === passo + 1 && passo >= 0 && !V[p].n;
        if (seguido) aplica(estado, V[p].ops);
        else {
          let ini = p; while (ini > 0 && !V[ini].n) ini -= 1;
          estado = new Map();
          for (let i = ini; i <= p; i += 1) aplica(estado, V[i].ops);
          palco.innerHTML = '';
          palco.className = `palco bg-${V[ini].bg || 'quente'}`;
        }
        desenha(palco, estado);
      }
      el.classList.toggle('sem-legenda', !!auto);
      passo = p; segAtual = si;
    }
    return { el, id: L.id, update };
  }

  return { mount };
})();
