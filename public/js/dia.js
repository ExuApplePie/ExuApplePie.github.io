/* Diagram player for project pages: step diagrams with a moving dot and captions. Ported from the Sports Better showcase. */
/* Diagram player shared by both pages: step diagrams, sequence diagrams and clickable maps. */
{
const NS = 'http://www.w3.org/2000/svg';
const still = matchMedia('(prefers-reduced-motion: reduce)');
let uid = 0;
const S = (tag, attrs = {}, text) => {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (text != null) e.textContent = text;
  return e;
};
const H = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};
/* The point where a line from the box centre towards (tx, ty) leaves the box. */
const leave = (n, tx, ty) => {
  const dx = tx - n.x, dy = ty - n.y;
  const k = 1 / Math.max(Math.abs(dx) / (n.w / 2 + 5) || 0, Math.abs(dy) / (n.h / 2 + 5) || 0, 1e-6);
  return [n.x + dx * k, n.y + dy * k];
};

/* Draw boxes and arrows. nodes: {key: {x, y, t, s, w, h, k, lines}}, edges: [[from, to, label, {bend, dash, lx, ly}]] */
function draw(def) {
  const id = 'a' + (++uid);
  const svg = S('svg', { viewBox: `0 0 ${def.w} ${def.h}`, role: 'img', 'aria-label': def.claim || def.title });
  svg.style.minWidth = Math.min(def.w * .78, def.min || 620) + 'px';
  const defs = S('defs'), mk = S('marker', { id, viewBox: '0 0 8 8', refX: 7, refY: 4, markerUnits: 'userSpaceOnUse', markerWidth: 11, markerHeight: 11, orient: 'auto-start-reverse' });
  mk.append(S('path', { d: 'M0 0L8 4L0 8z', fill: 'currentColor' })); defs.append(mk); svg.append(defs);
  for (const g of def.groups || []) {
    const box = S('g', { class: 'grp' });
    box.append(S('rect', { x: g.x, y: g.y, width: g.w, height: g.h, rx: 10 }), S('text', { x: g.x + 12, y: g.y + 19 }, g.t));
    svg.append(box);
  }
  const N = {}, E = [], gE = S('g'), gN = S('g');
  for (const k in def.nodes) {
    const n = { w: 142, h: 52, ...def.nodes[k] };
    if (n.lines) n.h = 32 + n.lines.length * 16;
    const g = S('g', { class: 'node ' + (n.k || '') });
    g.append(S('rect', { x: n.x - n.w / 2, y: n.y - n.h / 2, width: n.w, height: n.h, rx: 7 }));
    if (n.lines) {
      g.append(S('text', { x: n.x - n.w / 2 + 10, y: n.y - n.h / 2 + 18, class: 'nt', 'text-anchor': 'start' }, n.t));
      g.append(S('line', { x1: n.x - n.w / 2, x2: n.x + n.w / 2, y1: n.y - n.h / 2 + 25, y2: n.y - n.h / 2 + 25 }));
      n.lines.forEach((l, i) => g.append(S('text', { x: n.x - n.w / 2 + 10, y: n.y - n.h / 2 + 41 + i * 16, class: 'nl', 'text-anchor': 'start' }, l)));
    } else {
      const t = n.t.split('\n'), s = n.s ? n.s.split('\n') : [], total = t.length * 16 + s.length * 13;
      let y = n.y - total / 2 + 12.5;
      for (const l of t) { g.append(S('text', { x: n.x, y, class: 'nt' }, l)); y += 16; }
      y -= 1;
      for (const l of s) { g.append(S('text', { x: n.x, y, class: 'ns' }, l)); y += 13; }
    }
    gN.append(g); N[k] = { ...n, g };
  }
  for (const [a, b, label, o = {}] of def.edges || []) {
    const A = N[a], B = N[b];
    const mx = (A.x + B.x) / 2 + (o.bx || 0), my = (A.y + B.y) / 2 + (o.by || 0), bent = o.bx || o.by;
    const p = leave(A, bent ? mx : B.x, bent ? my : B.y), q = leave(B, bent ? mx : A.x, bent ? my : A.y);
    const g = S('g', { class: 'edge' + (o.dash ? ' dash' : '') });
    const path = S('path', { d: bent ? `M${p}Q${mx} ${my} ${q}` : `M${p}L${q}`, 'marker-end': `url(#${id})` });
    if (o.both) path.setAttribute('marker-start', `url(#${id})`);
    g.append(path);
    if (label) {
      const cx = bent ? (p[0] + q[0]) / 4 + mx / 2 : (p[0] + q[0]) / 2, cy = bent ? (p[1] + q[1]) / 4 + my / 2 : (p[1] + q[1]) / 2;
      const flat = Math.abs(q[1] - p[1]) < 14;
      label.split('\n').forEach((l, i, all) => g.append(S('text', { x: cx + (o.lx || 0), y: cy + (o.ly ?? (flat ? -7 : 4)) + (i - (flat ? all.length - 1 : 0)) * 13 }, l)));
    }
    gE.append(g); E.push({ g, path, a, b });
  }
  svg.append(gE, gN);
  return { svg, N, E };
}

/* The control strip: back, play, next, scrubber, speed. go(i, animate) shows a step. */
function controls(count, go, label) {
  const bar = H('div', 'ctl'), n = ++uid;
  const mk = (t, name) => { const b = H('button', '', t); b.type = 'button'; b.setAttribute('aria-label', name); return b; };
  const back = mk('Back', 'Previous step'), play = mk('Play', 'Play ' + label), next = mk('Next', 'Next step');
  play.className = 'play';
  const scrub = H('input'); Object.assign(scrub, { type: 'range', min: 0, max: count - 1, value: 0, id: 'scrub' + n });
  scrub.setAttribute('aria-label', 'Step in ' + label);
  const speed = H('select'); speed.id = 'speed' + n; speed.setAttribute('aria-label', 'Speed');
  for (const [v, t] of [[.5, '0.5×'], [1, '1×'], [2, '2×'], [4, '4×']]) { const o = H('option', '', t); o.value = v; speed.append(o); }
  speed.value = '1';
  const pos = H('span', 'pos');
  let i = 0, timer = 0;
  const show = (k, anim) => { i = Math.max(0, Math.min(count - 1, k)); scrub.value = i; pos.textContent = `${i + 1} / ${count}`; go(i, anim, +speed.value); };
  const stop = () => { clearTimeout(timer); timer = 0; play.textContent = 'Play'; };
  const tick = () => { timer = setTimeout(() => { if (i >= count - 1 || !bar.isConnected || !bar.offsetParent) return stop(); show(i + 1, true); tick(); }, 2900 / +speed.value); };
  play.onclick = () => { if (timer) return stop(); if (i >= count - 1) show(0, true); play.textContent = 'Pause'; tick(); };
  back.onclick = () => { stop(); show(i - 1, true); };
  next.onclick = () => { stop(); show(i + 1, true); };
  scrub.oninput = () => { stop(); show(+scrub.value, false); };
  bar.append(back, play, next, scrub, pos, speed);
  show(0, false);
  return bar;
}
const say = steps => {
  const box = H('div', 'say'), h = H('strong'), p = H('p'), m = H('span', 'metric');
  box.setAttribute('aria-live', 'polite'); box.append(h, p, m);
  return [box, i => { const s = steps[i]; h.textContent = s.h; p.textContent = s.t; m.textContent = s.m || ''; box.classList.toggle('bad', !!s.bad); }];
};

/* A step diagram: each step lights an arrow (e) or boxes (on) and explains itself. */
function flow(el, def) {
  const { svg, N, E } = draw(def), wrap = H('div', 'scroll dia'); wrap.append(svg);
  const dot = S('circle', { r: 6, class: 'dot', visibility: 'hidden' }); svg.append(dot);
  const [box, tell] = say(def.steps); let raf = 0;
  const go = (i, anim, sp = 1) => {
    cancelAnimationFrame(raf);
    const s = def.steps[i], es = s.e == null ? [] : [].concat(s.e), lit = new Set(s.on || []);
    es.forEach(k => { lit.add(E[k].a); lit.add(E[k].b); });
    for (const k in N) { N[k].g.classList.toggle('lit', lit.has(k)); N[k].g.classList.toggle('bad', !!s.bad && lit.has(k)); }
    E.forEach((e, k) => e.g.classList.toggle('lit', es.includes(k)));
    tell(i);
    if (!es.length) { dot.setAttribute('visibility', 'hidden'); return; }
    const path = E[es[0]].path, len = path.getTotalLength(), t0 = performance.now(), ms = 1100 / sp, back = s.rev;
    const at = k => { const p = path.getPointAtLength(len * (back ? 1 - k : k)); dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y); };
    dot.setAttribute('visibility', 'visible');
    dot.classList.toggle('bad', !!s.bad);
    if (!anim || still.matches) return at(1);
    const run = now => { const k = Math.min(1, (now - t0) / ms); at(k * k * (3 - 2 * k)); if (k < 1) raf = requestAnimationFrame(run); };
    raf = requestAnimationFrame(run);
  };
  el.append(wrap); const bar = controls(def.steps.length, go, def.title); el.append(bar, box);
}

/* A sequence diagram: actors [{t, s}], msgs [[from, to, text, detail, {ret, bad}]] */
function seq(el, def) {
  const gap = def.gap || 150, w = def.actors.length * gap + 20, top = 56, row = 38, h = top + def.msgs.length * row + 26, id = 'q' + (++uid);
  const svg = S('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': def.claim || def.title }); svg.style.minWidth = Math.min(w * .85, 760) + 'px';
  const defs = S('defs'), mk = S('marker', { id, viewBox: '0 0 8 8', refX: 7, refY: 4, markerUnits: 'userSpaceOnUse', markerWidth: 11, markerHeight: 11, orient: 'auto' });
  mk.append(S('path', { d: 'M0 0L8 4L0 8z', fill: 'currentColor' })); defs.append(mk); svg.append(defs);
  const X = i => 10 + gap / 2 + i * gap;
  def.actors.forEach((a, i) => {
    const g = S('g', { class: 'node' });
    g.append(S('line', { x1: X(i), x2: X(i), y1: 44, y2: h - 6, class: 'life' }), S('rect', { x: X(i) - gap / 2 + 6, y: 4, width: gap - 12, height: 40, rx: 7 }), S('text', { x: X(i), y: a.s ? 21 : 28, class: 'nt' }, a.t));
    if (a.s) g.append(S('text', { x: X(i), y: 36, class: 'ns' }, a.s));
    svg.append(g);
  });
  const rows = def.msgs.map((m, i) => {
    const [a, b, text, , o = {}] = m, y = top + i * row + 24, g = S('g', { class: 'edge msg' + (o.ret ? ' dash' : '') }), x1 = X(a), x2 = X(b);
    g.append(S('rect', { x: 0, y: y - 23, width: w, height: row - 2, class: 'band-hit' }));
    if (a === b) g.append(S('path', { d: `M${x1} ${y - 6}h26v12h-22`, 'marker-end': `url(#${id})` }), S('text', { x: x1 + 34, y: y + 4, 'text-anchor': 'start' }, text));
    else g.append(S('path', { d: `M${x1} ${y}L${x2 + (x2 > x1 ? -3 : 3)} ${y}`, 'marker-end': `url(#${id})` }), S('text', { x: (x1 + x2) / 2, y: y - 7 }, text));
    svg.append(g); return g;
  });
  const steps = def.msgs.map(m => ({ h: m[2], t: m[3] || '', bad: m[4]?.bad })), [box, tell] = say(steps);
  const go = i => { rows.forEach((g, k) => { g.classList.toggle('lit', k === i); g.classList.toggle('past', k < i); }); tell(i); };
  const wrap = H('div', 'scroll dia'); wrap.append(svg);
  el.append(wrap); const bar = controls(steps.length, go, def.title); el.append(bar, box);
  rows.forEach((g, i) => g.addEventListener('click', () => { const r = bar.querySelector('input'); r.value = i; r.dispatchEvent(new Event('input')); }));
}

/* A clickable map: choosing a box fills the panel beside it with that part's detail. */
function map(el, def, open) {
  const { svg, N } = draw(def), wrap = H('div', 'scroll dia'); wrap.append(svg); el.replaceChildren(wrap);
  for (const k in N) {
    const g = N[k].g; g.classList.add('hit'); g.setAttribute('tabindex', 0); g.setAttribute('role', 'button'); g.setAttribute('aria-label', N[k].t.replace('\n', ' '));
    const pick = () => { for (const j in N) N[j].g.classList.toggle('lit', j === k); open(k); };
    g.addEventListener('click', pick);
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
  }
  return k => N[k]?.g.dispatchEvent(new Event('click'));
}
window.Dia = { draw, flow, seq, map, H };
}
