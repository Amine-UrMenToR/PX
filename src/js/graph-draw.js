// The drawing of a graph block (graph.js), as one makes it on paper: one ink, dashes to tell curves
// apart, hatching for areas, names written next to what they name. Every element carries the key of
// the step that says it (graphSteps), so that the picture follows the voice.

import { mark, byLevel, lineEnds, columns, named } from './graph.js';
import { exact, near, number, plainMaths } from './graph-maths.js';
import { esc, r1, wrap, rect, segment, shape, element, ending, bounds, framed, measuring, widthOf } from './uml-draw.js';

/* ───────────────────────── a name or a formula, as SVG text ───────────────────────── */

const LETTERS = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', rho: 'ρ', sigma: 'σ',
  tau: 'τ', phi: 'φ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω', Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Pi: 'Π', Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
  infty: '∞', emptyset: '∅', varnothing: '∅', ldots: '…', dots: '…', cdots: '…', lvert: '|', rvert: '|', vert: '|', prime: '′', circ: '°', sum: 'Σ', prod: 'Π', int: '∫', partial: '∂', ell: 'ℓ', neg: '¬', lnot: '¬',
  langle: '⟨', rangle: '⟩', lfloor: '⌊', rfloor: '⌋', lceil: '⌈', rceil: '⌉', backslash: '\\', forall: '∀', exists: '∃', dagger: '†', bullet: '•', star: '⋆', vdash: '⊢',
};
const LINKS = {
  leq: '≤', le: '≤', leqslant: '≤', geq: '≥', ge: '≥', geqslant: '≥', neq: '≠', ne: '≠', approx: '≈', simeq: '≈', sim: '~', in: '∈', notin: '∉', subset: '⊂', subseteq: '⊆', cap: '∩', cup: '∪', mid: '|', to: '→',
  rightarrow: '→', longrightarrow: '→', leftarrow: '←', Rightarrow: '⇒', implies: '⇒', Leftrightarrow: '⇔', iff: '⇔', wedge: '∧', land: '∧', vee: '∨', lor: '∨', oplus: '⊕', otimes: '⊗', times: '×', cdot: '·', div: '÷', pm: '±', setminus: '\\',
};
const SETS = { N: 'ℕ', Z: 'ℤ', Q: 'ℚ', R: 'ℝ', C: 'ℂ' };
const PLAIN = { up: 0, size: 1, bars: [] };

/** LaTeX → runs of text { s, st: { up, size, bars } }, added to `out`. */
function maths(source, out, style = PLAIN) {
  const src = source;
  let i = 0;
  const put = (s, st = style) => { const last = out[out.length - 1]; if (last && last.st === st) last.s += s; else out.push({ s, st }); };
  const small = style.size < 1;
  const braces = () => {
    let depth = 0;
    const from = i;
    for (; i < src.length; i++) { if (src[i] === '\\') { i++; continue; } if (src[i] === '{') depth++; else if (src[i] === '}' && !--depth) { i++; return src.slice(from + 1, i - 1); } }
    return src.slice(from + 1);
  };
  const next = () => {                                                  // what a command or an index takes
    while (src[i] === ' ') i++;
    if (src[i] === '{') return braces();
    if (src[i] === '\\') {
      const from = i, name = /^\\(?:[A-Za-z]+|[\s\S])/.exec(src.slice(i));
      i += name ? name[0].length : 1;
      while (src[i] === '{') braces();
      return src.slice(from, i);
    }
    return src[i++] || '';
  };
  const last = () => { for (let k = out.length - 1; k >= 0; k--) { const s = out[k].s.trimEnd(); if (s) return s[s.length - 1]; } return ''; };
  const link = (s) => put(small ? s : ` ${s} `);
  const whole = (s) => (/[-+]|\\(?:cap|cup|times|cdot|pm)(?![A-Za-z])/.test(s.replace(/\{[^{}]*\}/g, '')) ? `(${s})` : s);
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '{') { const inner = braces(); if (inner === ',') put(','); else maths(inner, out, style); continue; }
    if (c === '}') { i++; continue; }
    if (c === '^' || c === '_') {
      i++;
      const what = next();
      if (c === '^' && /^\\(?:prime|circ)$/.test(what)) { put(LETTERS[what.slice(1)]); continue; }
      maths(what, out, { up: style.up + (c === '^' ? 0.4 : -0.24) * style.size, size: style.size * 0.74, bars: style.bars });
      continue;
    }
    if (c === '\\') {
      const name = (/^\\([A-Za-z]+|[\s\S])/.exec(src.slice(i)) || ['\\', ''])[1];
      i += name.length + 1;
      if (/^(?:overline|bar|overbar|widebar)$/.test(name)) maths(next(), out, { ...style, bars: [...style.bars, { level: 1 }] });
      else if (/^(?:hat|widehat|tilde|widetilde|vec)$/.test(name)) { maths(next(), out, style); put(/hat/.test(name) ? '\u0302' : /tilde/.test(name) ? '\u0303' : '\u20D7', out[out.length - 1].st); }
      else if (/^(?:text|mathrm|operatorname|textbf|textit|mathbf|mathit|mbox|texttt|mathcal|mathsf|textrm|mathtt)$/.test(name)) put(next().replace(/\\([_%#&{}$])/g, '$1'));
      else if (name === 'mathbb') { const s = next(); put(SETS[s] || s); }
      else if (/^[dtc]?frac$/.test(name)) { const a = next(), b = next(); maths(whole(a), out, style); put('/'); maths(/^\s*(?:[\p{L}\d.,]+|\\[A-Za-z]+|\p{L}(?:_|\^)(?:\w|\{[^{}]*\}))\s*$/u.test(b) || whole(b) !== b ? whole(b) : `(${b})`, out, style); }
      else if (name === 'sqrt') { if (src[i] === '[') i = src.indexOf(']', i) + 1; const s = next(); put('√'); maths(/^\s*(?:[\p{L}\d]+|\\[A-Za-z]+)\s*$/u.test(s) ? s : `(${s})`, out, style); }
      else if (/^[dt]?binom$/.test(name)) { const a = next(), b = next(); put('C('); maths(a, out, style); put(', '); maths(b, out, style); put(')'); }
      else if (/^(?:left|right|[bB]igg?[lr]?)$/.test(name)) { if (src[i] === '.') i++; }
      else if (/^(?:displaystyle|textstyle|limits|nolimits|!)$/.test(name)) continue;
      else if (/^(?:quad|qquad|,|;|:|\s)$/.test(name)) put(' ');
      else if (name === '|') put('‖');
      else if (LINKS[name]) link(LINKS[name]);
      else if (LETTERS[name] !== undefined) put(LETTERS[name]);
      else if (/^[A-Za-z]/.test(name)) put(`${/[\p{L}\d)]$/u.test(last()) ? ' ' : ''}${name}${/^\s*[\p{L}\d\\]/u.test(src.slice(i)) ? ' ' : ''}`);
      else put(name);
      continue;
    }
    i++;
    if (/[=<>≤≥≈≠∩∪∈→]/.test(c)) link(c);
    else if (/[-+−*×·]/.test(c)) {
      const s = c === '-' ? '−' : c === '*' ? '×' : c;
      if (/[\p{L}\d)\]}|′!%∞]/u.test(last())) link(s); else put(s);
    } else if (c === ':' && src[i] === '=') { i++; link(':='); }
    else if (c === ':') put(`${/\s/.test(src[i - 2] || '') ? ' ' : ''}:${/\s/.test(src[i] || '') ? ' ' : ''}`);
    else if (c === ';') put(' ; ');
    else if (c === ',') put(', ');
    else if (c === "'") put('′');
    else if (c !== '&' && c !== '~') put(c);
    else put(' ');
  }
}

/** Words and $maths$ → runs. */
function runsOf(md) {
  const out = [];
  String(md === undefined || md === null ? '' : md).replace(/\\\$/g, '\uE000').split('$').forEach((part, k) => {
    if (k % 2) maths(part, out);
    else if (part) out.push({ s: part.replace(/\*\*|`/g, '').replace(/\\([_%#&{}*])/g, '$1'), st: PLAIN });
  });
  for (const r of out) r.s = r.s.replace(/\uE000/g, '$').replace(/ {2,}/g, ' ');
  if (out.length) { out[0].s = out[0].s.trimStart(); out[out.length - 1].s = out[out.length - 1].s.trimEnd(); }
  // two spaces that meet
  for (let k = 1; k < out.length; k++) if (/\s$/.test(out[k - 1].s)) out[k].s = out[k].s.trimStart();
  const runs = out.filter((r) => r.s);
  // a bar over a bar is drawn higher
  for (const r of runs) for (let k = r.st.bars.length - 2; k >= 0; k--) r.st.bars[k].level = Math.max(r.st.bars[k].level, r.st.bars[k + 1].level + 1);
  return runs;
}
const spanOf = (runs, size) => runs.reduce((w, r) => w + widthOf(r.s, size * r.st.size), 0);
const wide = (md, size = 12) => spanOf(runsOf(md), size);

/** A text whose baseline is at y: { svg, box }. */
function write(x, y, md, { size = 12, anchor = 'middle', cls = 'lab' } = {}) {
  const runs = runsOf(md), w = spanOf(runs, size), left = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  if (!runs.length) return { svg: '', box: null };
  const attr = `font-size="${size}"${cls ? ` class="${cls}"` : ''}`;
  let top = y - size * 0.76, low = y + size * 0.22, at = left, svg = '';
  if (runs.length === 1 && !runs[0].st.bars.length) svg = `<text x="${r1(x)}" y="${r1(y)}" ${attr}${anchor === 'start' ? '' : ` text-anchor="${anchor}"`}>${esc(runs[0].s)}</text>`;
  else {
    const bars = new Map();
    let inner = '';
    for (const r of runs) {
      const own = size * r.st.size, base = y - size * r.st.up, end = at + widthOf(r.s, own);
      inner += `<tspan x="${r1(at)}" y="${r1(base)}"${r.st.size === 1 ? '' : ` font-size="${r1(own)}"`}>${esc(r.s.replace(/ /g, '\u00A0'))}</tspan>`;
      top = Math.min(top, base - own * 0.76); low = Math.max(low, base + own * 0.22);
      for (const b of r.st.bars) { const have = bars.get(b) || { from: at, to: end, y: Infinity }; have.to = end; have.y = Math.min(have.y, base - own * 0.84 - 2.6 * (b.level - 1)); bars.set(b, have); }
      at = end;
    }
    svg = cls.includes('lab') ? `<text font-size="${size}" class="${cls.replace('lab', 'halo')}">${inner}</text><text font-size="${size}" class="${cls.replace(/\s*lab\s*/, '') || 'txt'}">${inner}</text>` : `<text ${attr}>${inner}</text>`;
    for (const b of bars.values()) { svg += `<path d="M${r1(b.from + 0.4)} ${r1(b.y)}H${r1(b.to - 0.4)}" class="over"/>`; top = Math.min(top, b.y - 1); }
  }
  return { svg, box: { x1: left, y1: top, x2: left + w, y2: low } };
}

/* ───────────────────────── the sheet everything is drawn on ───────────────────────── */

function sheet(lang) {
  const b = bounds(), under = [], main = [], over = [], taken = [], strokes = [];
  const s = {
    lang,
    room: (x1, y1, x2, y2) => b.add(x1, y1, x2 - x1, y2 - y1),
    /** Something drawn: `layer` 'under' for what lies behind. */
    draw(key, svg, layer) { if (svg) (layer === 'under' ? under : main).push(element(key, svg)); },
    text(key, x, y, md, options = {}) {
      const t = write(x, y, md, options);
      if (!t.box) return null;
      over.push(element(key, t.svg));
      b.add(t.box.x1, t.box.y1, t.box.x2 - t.box.x1, t.box.y2 - t.box.y1);
      if (options.hold !== false) taken.push(t.box);
      return t.box;
    },
    /** Several lines, centred on y. */
    lines(key, x, y, list, { size = 12, gap = size + 3, ...rest } = {}) { list.forEach((l, k) => s.text(key, x, y + size * 0.36 + (k - (list.length - 1) / 2) * gap, l, { size, ...rest })); },
    /** Written upwards, from (x, y). */
    upright(key, x, y, md, size = 11) {
      const t = write(x, y, md, { size, anchor: 'start' });
      if (!t.box) return;
      over.push(element(key, `<g transform="rotate(-90 ${r1(x)} ${r1(y)})">${t.svg}</g>`));
      const box = { x1: x - size * 0.8, y1: y - (t.box.x2 - t.box.x1), x2: x + size * 0.3, y2: y };
      b.add(box.x1, box.y1, box.x2 - box.x1, box.y2 - box.y1);
      taken.push(box);
    },
    line(key, points, cls = 'ln', layer) {
      if (points.length < 2) return;
      s.draw(key, `<path d="M${points.map((p) => `${r1(p.x)} ${r1(p.y)}`).join('L')}" class="${cls}"/>`, layer);
      points.forEach((p, k) => { b.add(p.x, p.y); if (k) strokes.push([points[k - 1], p]); });
    },
    dot(key, x, y, r = 3) { s.draw(key, `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" class="ink"/>`); s.hold(x - r, y - r, x + r, y + r); },
    ring(key, x, y, r = 3.6) { s.draw(key, `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" class="box"/>`); s.hold(x - r, y - r, x + r, y + r); },
    hold(x1, y1, x2, y2) { taken.push({ x1, y1, x2, y2 }); b.add(x1, y1, x2 - x1, y2 - y1); },
    stroke(p, q, key) { strokes.push([p, q, key]); },
    /** Of these centres, the first where a text w × h touches nothing, or the least bad one. */
    spot(w, h, places, clear = 0, own) {
      let best = places[0], low = Infinity;
      places.forEach((p, k) => {
        const box = { x1: p.x - w / 2 - 2, y1: p.y - h / 2 - 1, x2: p.x + w / 2 + 2, y2: p.y + h / 2 + 1 };
        let cost = k * 0.4 + (p.cost || 0);
        for (const t of taken) { const dx = Math.min(box.x2, t.x2) - Math.max(box.x1, t.x1), dy = Math.min(box.y2, t.y2) - Math.max(box.y1, t.y1); if (dx > 0 && dy > 0) cost += 30 + dx * dy; }
        for (const [a, c] of strokes) cost += inBox(a, c, box) * 2;
        if (clear) { const wider = { x1: box.x1 - clear, y1: box.y1 - clear, x2: box.x2 + clear, y2: box.y2 + clear }; for (const [a, c, key] of strokes) cost += inBox(a, c, wider) * (own && key !== own ? 0.5 : 0.12); }
        if (cost < low) { low = cost; best = p; }
      });
      return best;
    },
    /** A name at the best of these places (centres). */
    name(key, md, places, options = {}) {
      const size = options.size || 12, w = wide(md, size), p = s.spot(w, size, places(w), options.clear, options.clear && key);
      return s.text(key, p.x, p.y + size * 0.36, md, options);
    },
    done: () => ({ svg: under.join('') + main.join('') + over.join(''), ...b.get() }),
  };
  return s;
}

/** How much of a segment is inside a box. */
function inBox(a, c, box) {
  let t0 = 0, t1 = 1;
  const dx = c.x - a.x, dy = c.y - a.y;
  for (const [p, q] of [[-dx, a.x - box.x1], [dx, box.x2 - a.x], [-dy, a.y - box.y1], [dy, box.y2 - a.y]]) {
    if (Math.abs(p) < 1e-9) { if (q < 0) return 0; continue; }
    const t = q / p;
    if (p < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t);
    if (t0 >= t1) return 0;
  }
  return (t1 - t0) * Math.hypot(dx, dy);
}

/** Slanted lines wherever `inside(x, y)` is true. */
function hatch(box, inside, gap = 8) {
  let d = '';
  for (let c = Math.ceil((box.x1 + box.y1) / gap) * gap; c <= box.x2 + box.y2; c += gap) {
    let from = null, x = Math.max(box.x1, c - box.y2);
    const end = Math.min(box.x2, c - box.y1);
    for (; x <= end + 1e-9; x++) {
      const on = inside(x, c - x);
      if (on && from === null) from = x;
      if (!on && from !== null) { if (x - from > 1.5) d += `M${r1(from)} ${r1(c - from)}L${r1(x - 1)} ${r1(c - x + 1)}`; from = null; }
    }
    if (from !== null && end - from > 1.5) d += `M${r1(from)} ${r1(c - from)}L${r1(end)} ${r1(c - end)}`;
  }
  return d && `<path d="${d}" class="hatch"/>`;
}

const clamp = (v, low, high) => Math.max(low, Math.min(high, v));
/** Places for a text next to the point (x, y): above it first. */
const around = (x, y) => (w) => [[0, -1], [-1, -0.7], [1, -0.7], [-1, 0.75], [1, 0.75], [0, 1.1]].map(([dx, dy]) => ({ x: x + dx * (w / 2 + 6), y: y + dy * 12 }));
/** The two centres where a text w × h lies against a line that goes from p towards q, at the point `t` of the way. */
function beside(p, q, t, w, h = 11, off = 3.5) {
  const len = Math.hypot(q.x - p.x, q.y - p.y) || 1, nx = (q.y - p.y) / len, ny = (p.x - q.x) / len, d = (w / 2) * Math.abs(nx) + (h / 2) * Math.abs(ny) + off, x = p.x + (q.x - p.x) * t, y = p.y + (q.y - p.y) * t;
  const up = ny < 0 || (Math.abs(ny) < 1e-9 && nx > 0) ? 1 : -1;       // above it first (to the right of a vertical one)
  return [{ x: x + nx * d * up, y: y + ny * d * up }, { x: x - nx * d * up, y: y - ny * d * up }];
}
const arrow = (x1, y1, x2, y2) => { const e = ending('full', { x: x2, y: y2 }, { x: x1, y: y1 }); return segment(x1, y1, e.stop.x, e.stop.y) + e.svg; };

/* ───────────────────────── two axes ───────────────────────── */

/**
 * The axes of a model, drawn. `left`/`right`: room kept inside the frame on each side; `cross`: the vertical
 * axis goes through 0 when 0 is in the range; `ticks`: what is written under the horizontal one when it isn't
 * a scale; `ceiling`: room above the highest graduation; `low`: what is written stays under the frame, that many
 * pixels lower.
 */
function axes(s, m, { w = 270, h = 190, left = 0, right = 0, cross = false, ticks = null, ceiling = 0, low = null, both = false }) {
  const { lang } = s, up = Boolean(m.y.ticks);
  const X = (v) => left + ((v - m.x.from) / (m.x.to - m.x.from || 1)) * (w - left - right);
  const Y = (v) => h - ((v - m.y.from) / (m.y.to - m.y.from || 1)) * h;
  const x0 = cross && m.x.from < 0 && m.x.to >= 0 ? X(0) : 0, y0 = up && m.y.from < 0 && m.y.to >= 0 ? Y(0) : h;
  const scale = !ticks, marks = ticks || m.x.ticks.map((t) => ({ x: X(t), md: mark(m.x, t, lang), zero: Math.abs(t) < 1e-9 }));
  const corner = up && scale && m.y.ticks.some((t) => Math.abs(t) < 1e-9) && marks.some((t) => t.zero && Math.abs(t.x - x0) < 0.5);   // one 0 for both
  if (both && scale) s.draw('ax', marks.map((t) => segment(t.x, 0, t.x, h, 'grid')).join(''), 'under');
  // the horizontal one
  s.draw('ax', arrow(Math.min(0, x0), y0, w + 16, y0) + marks.map((t) => segment(t.x, y0 - (scale ? 3 : 0), t.x, y0 + 4)).join(''));
  s.room(Math.min(0, x0), y0, w + 16, y0); s.stroke({ x: Math.min(0, x0), y: y0 }, { x: w + 16, y: y0 });
  const size = 11.5, under = (low === null ? y0 : h + low) + 16, shown = marks.filter((t) => !(corner && t.zero)).map((t) => ({ ...t, lines: t.max ? cut(t.md, t.max, size) : [t.md] })).map((t) => ({ ...t, w: Math.max(...t.lines.map((l) => wide(l, size))) }));
  let every = 1, rows = 1;
  const place = (list, count) => { const end = new Array(count).fill(-Infinity); return list.every((t) => { const k = end.findIndex((e) => t.x - t.w / 2 > e + 4); if (k < 0) return false; end[k] = t.x + t.w / 2; t.row = k; return true; }); };
  if (ticks || m.x.list || m.x.names) { while (rows < 4 && !place(shown, rows)) rows++; } else while (every < 12 && !place(shown.filter((_, k) => k % every === 0), 1)) every++;
  let floor = under;
  shown.forEach((t, k) => {
    if (k % every) return;
    t.lines.forEach((l, i) => { const y = under + ((t.row || 0) + i) * 14; floor = Math.max(floor, y); s.text('ax', t.x, y, l, { size }); });
  });
  if (m.x.label) {
    const lw = wide(m.x.label, 12.5);
    if (lw <= 46) s.text('ax', w + 20, y0 + 4.5, m.x.label, { size: 12.5, anchor: 'start' });
    else { floor += 16; s.text('ax', w + 16, floor, m.x.label, { size: 12.5, anchor: 'end' }); }
  }
  // the vertical one
  const tip = -16 - ceiling;
  if (up) {
    s.draw('ay', m.y.ticks.filter((t) => Math.abs(Y(t) - y0) > 0.5).map((t) => segment(0, Y(t), w, Y(t), 'grid')).join(''), 'under');
    s.draw('ay', arrow(x0, h, x0, tip) + m.y.ticks.map((t) => segment(x0 - 4, Y(t), x0 + (Math.abs(Y(t) - y0) > 0.5 ? 3 : 0), Y(t))).join(''));
    s.room(x0, tip, x0, h); s.stroke({ x: x0, y: tip }, { x: x0, y: h });
    for (const t of m.y.ticks) if (!(corner && Math.abs(t) < 1e-9)) s.text('ay', x0 - 7, Y(t) + 4, mark(m.y, t, lang), { size, anchor: 'end' });
    if (corner) s.text('ax', x0 - 6, y0 + 14, '0', { size, anchor: 'end' });
    if (m.y.label) s.text('ay', x0 - (wide(m.y.label, 12.5) < 40 ? 6 : 12), tip - 8, m.y.label, { size: 12.5, anchor: 'start' });
  }
  return { X, Y, x0, y0, w, h, floor };
}
/** Words cut into lines; a formula stays whole. */
const cut = (md, max, size) => (/\$/.test(md) ? [md] : wrap(md, max, size));

/** The value of each bar, above it (upwards when there is no room beside), and the room it asks for. */
function values(rows, slot, height, full = 180) {
  const w = Math.max(...rows.map((r) => wide(r.md, 11))), turned = w > slot - 3, need = turned ? w + 8 : 17;
  if (rows.length > 26) return { ceiling: 0, low: rows.some((r) => r.v < 0) ? 0 : null, draw() {} };
  return {
    ceiling: Math.max(0, ...rows.map((r) => (r.v < 0 ? 0 : need - height(r.v) - 12))),
    /** …and under the frame, for the bars that go down. */
    low: rows.some((r) => r.v < 0) ? Math.max(0, ...rows.map((r) => (r.v < 0 ? height(r.v) + need - full : 0))) : null,
    draw(s, key, x, y, r, off = 5) { if (turned) s.upright(key, x + 4, r.v < 0 ? y + off + w + 2 : y - off, r.md, 11); else s.text(key, x, r.v < 0 ? y + off + 9 : y - off, r.md, { size: 11 }); },
  };
}

const DRAW = {
  bars(s, m) {
    const line = m.kind === 'line', n = m.rows.length, h = 180;
    const rows = m.rows.map((r) => ({ md: r.value.md, v: r.value.v })), up = (v) => h - ((v - m.y.from) / (m.y.to - m.y.from || 1)) * h;
    let g, at, slot, width = 0;
    if (m.numeric) {
      const count = Math.round((m.x.to - m.x.from) / (m.x.step || 1)) || 1, w = clamp(count * 22 + 44, 262, 540);
      slot = (w - 44) / count * Math.min(1, ...m.rows.slice(1).map((r, k) => (r.at - m.rows[k].at) / (m.x.step || 1)));
      const v = values(rows, slot, up);
      g = axes(s, m, { w, h, left: 26, right: 18, ceiling: v.ceiling, low: m.y.from < 0 ? v.low || 0 : null });
      at = (k) => g.X(m.rows[k].at);
      if (!line) m.rows.forEach((r, k) => { s.draw(`b:${k}`, segment(at(k), g.y0, at(k), g.Y(r.value.v), 'ln stick')); v.draw(s, `b:${k}`, at(k), g.Y(r.value.v), rows[k]); });
    } else {
      const word = Math.max(...m.rows.flatMap((r) => (/\$/.test(r.label) ? [r.label] : r.label.split(/\s+/)).map((p) => wide(p, 11.5))));
      slot = clamp(Math.max(262 / n, word + 8), 30, 110);
      width = Math.min(46, slot * 0.62);
      const v = values(rows, slot, up), w = slot * n + 14;
      at = (k) => 8 + slot * (k + 0.5);
      g = axes(s, { ...m, x: { ...m.x, from: 0, to: 1, step: 1 } }, { w, h, ceiling: v.ceiling, low: m.y.from < 0 ? v.low || 0 : null, ticks: m.rows.map((r, k) => ({ x: at(k), md: r.label, max: slot - 5 })) });
      m.rows.forEach((r, k) => {
        const y = g.Y(r.value.v);
        if (line) return;
        if (Math.abs(y - g.y0) > 0.2) s.draw(`b:${k}`, rect(at(k) - width / 2, Math.min(y, g.y0), width, Math.abs(y - g.y0), { cls: 'fill' }));
        v.draw(s, `b:${k}`, at(k), y, rows[k]);
      });
    }
    if (line) {
      s.line('join', m.rows.map((r, k) => ({ x: at(k), y: g.Y(r.value.v) })), 'ln');
      m.rows.forEach((r, k) => s.dot(`b:${k}`, at(k), g.Y(r.value.v)));
      if (rows.length <= 26) rows.forEach((r, k) => s.name(`b:${k}`, r.md, around(at(k), g.Y(r.v)), { size: 11 }));
    }
  },

  histogram(s, m) {
    const span = m.x.to - m.x.from, thin = Math.min(...m.rows.map((r) => r.b - r.a)), left = m.x.from ? 16 : 0, w = clamp((26 * span) / thin, 262, 540), h = 180;
    const say = (v) => (m.y.percent ? `${number(v * 100, s.lang)}${s.lang === 'fr' ? ' %' : '%'}` : number(v, s.lang));
    const rows = m.rows.map((r) => ({ md: m.divided ? number(r.height, s.lang) : r.value.md || say(r.height), v: r.height })), poly = m.has('polygon');
    const v = values(rows, (thin / span) * (w - left - 10), (y) => h - (y / m.y.to) * h - (poly ? 4 : 0));
    const g = axes(s, m, { w, h, left, right: 10, ceiling: v.ceiling });
    m.rows.forEach((r, k) => {
      const x = g.X(r.a), y = g.Y(r.height);
      if (r.height) s.draw(`b:${k}`, rect(x, y, g.X(r.b) - x, g.y0 - y, { cls: 'fill' }));
      if (!poly) v.draw(s, `b:${k}`, g.X((r.a + r.b) / 2), y, rows[k]);
    });
    if (!poly) return;
    const tops = m.rows.map((r) => ({ x: g.X((r.a + r.b) / 2), y: g.Y(r.height) }));
    s.line('poly', tops, 'ln');
    tops.forEach((p) => s.dot('poly', p.x, p.y));
    if (rows.length <= 26) tops.forEach((p, k) => s.name(`b:${k}`, rows[k].md, around(p.x, p.y), { size: 11 }));
  },

  cumulative(s, m) {
    const g = axes(s, m, { w: clamp(m.x.ticks.length * 34, 262, 480), h: 190, left: m.x.from ? 16 : 0, right: 10 });
    const say = (v) => (m.percent ? `${number(v * 100, s.lang)}${s.lang === 'fr' ? ' %' : '%'}` : number(v, s.lang));
    m.curves.forEach((c, i) => {
      const at = c.points.map((p) => ({ x: g.X(p.x), y: g.Y(p.y), v: p.y }));
      s.line(`j:${i}`, at, `ln${c.way < 0 ? ' dash' : ''}`);
      at.forEach((p, k) => s.dot(`p:${i}:${k}`, p.x, p.y));
    });
    if (m.median) {
      const x = g.X(m.median.x), y = g.Y(m.median.y);
      s.draw('med', segment(g.x0, y, x, y, 'ln dash') + segment(x, y, x, g.y0, 'ln dash'));
      s.stroke({ x: g.x0, y }, { x, y }); s.stroke({ x, y }, { x, y: g.y0 });
      s.text('med', x, g.floor + 16, `$Me ${near(m.median.x) ? '=' : '\\approx'} ${number(m.median.x, s.lang).replace(',', '{,}')}$`, { size: 12 });
    }
    m.curves.forEach((c, i) => c.points.forEach((p, k) => {
      if (!p.y) return;
      const x = g.X(p.x), y = g.Y(p.y), side = c.way > 0 ? -1 : 1;
      s.name(`p:${i}:${k}`, say(p.y), (w) => [[side, -1], [-side, 1], [0, -1], [side, 1], [-side, -1]].map(([dx, dy]) => ({ x: x + dx * (w / 2 + 5), y: y + dy * (dx ? 8 : 12) })), { size: 11 });
    }));
  },

  cdf(s, m) {
    const { rows } = m, last = rows.length - 1, count = m.x.ticks.length - 1;
    const g = axes(s, m, { w: clamp(count * 36, 262, 540), h: 190, cross: rows[0].at >= 0, left: m.x.from > 0 || rows[0].at < 0 ? 12 : 0, right: 6 });
    s.line('s:-1', [{ x: g.X(m.x.from), y: g.y0 }, { x: g.X(rows[0].at), y: g.y0 }], 'ln thick');
    s.ring('s:-1', g.X(rows[0].at), g.y0);
    rows.forEach((r, k) => {
      const a = g.X(r.at), b = k < last ? g.X(rows[k + 1].at) : g.X(m.x.to), y = g.Y(r.level.v);
      s.line(`s:${k}`, [{ x: a, y }, { x: b, y }], 'ln thick');
      if (k < last) s.ring(`s:${k}`, b, y);
      s.dot(`s:${k}`, a, y, 3.4);
    });
    rows.forEach((r, k) => {
      const a = g.X(r.at), b = k < last ? g.X(rows[k + 1].at) : g.X(m.x.to);
      if (wide(r.level.md, 11) < b - a + 12) s.text(`s:${k}`, (a + b) / 2, g.Y(r.level.v) - 7, r.level.md, { size: 11 });
    });
  },

  curve(s, m) {
    const many = m.functions.length > 1, names = m.x.names ? [...m.x.names.values()] : [];
    const g = axes(s, m, { w: clamp(names.reduce((n, t) => n + wide(t) + 14, 0), 262, 420), h: 190, cross: true, left: m.x.from > 0 ? 16 : 0, right: 6 });
    const pen = (p) => ({ x: g.X(p.x), y: g.Y(p.y) }), low = m.y.from - 1e-9, high = m.y.to + 1e-9;
    const height = (x, i = 0) => { const p = m.functions[i].pieces.find((q) => x >= q.first.x - 1e-9 && x <= q.last.x + 1e-9); const y = p ? p.f(x) : NaN; return Number.isFinite(y) ? y : NaN; };
    // the areas, under everything
    m.shades.forEach((z, k) => {
      const a = Math.max(z.a, m.x.from), b = Math.min(z.b, m.x.to), box = { x1: g.X(a), x2: g.X(b), y1: 0, y2: g.h }, back = (px) => a + ((px - box.x1) / (box.x2 - box.x1 || 1)) * (b - a);
      const top = [];
      for (let q = 0; q <= 40; q++) { const x = a + ((b - a) * q) / 40, y = height(x); if (Number.isFinite(y)) top.push(g.Y(clamp(y, m.y.from, m.y.to))); }
      if (!top.length) return;
      let d = hatch(box, (px, py) => { const y = height(back(px)); if (!Number.isFinite(y)) return false; const edge = g.Y(clamp(y, m.y.from, m.y.to)); return y >= 0 ? py >= edge + 1 && py <= g.y0 - 0.5 : py <= edge - 1 && py >= g.y0 + 0.5; }, 7);
      for (const [end, v] of [[z.a, a], [z.b, b]]) { const y = height(v); if (Number.isFinite(end) && y) d += segment(g.X(v), g.y0, g.X(v), g.Y(clamp(y, m.y.from, m.y.to))); }
      s.draw(`h:${k}`, d, 'under');
      z.box = { x1: box.x1, x2: box.x2, y1: Math.min(...top), y2: g.y0 };
    });
    m.functions.forEach((fn, i) => {
      const cls = `ln curve${i % 2 ? ' dash' : ''}`;
      fn.pieces.forEach((p, k) => {
        const pts = p.flat || p.straight ? [p.first, p.last] : p.line, runs = [[]];
        pts.forEach((q, j) => {
          const on = q.y >= low && q.y <= high, before = pts[j - 1];
          if (before) {
            const was = before.y >= low && before.y <= high;
            if (on !== was) { const edge = (on ? before.y : q.y) > high ? m.y.to : m.y.from, t = (edge - before.y) / (q.y - before.y || 1); runs[runs.length - 1].push({ x: before.x + t * (q.x - before.x), y: edge }); if (!on) runs.push([]); }
          }
          if (on) runs[runs.length - 1].push(q);
        });
        runs.forEach((r) => s.line(`c:${i}:${k}`, r.map(pen), cls));
        (p.marks || []).forEach((q, j) => { if (!m.letters && !p.flat && !p.straight && q.y >= low && q.y <= high) s.dot(`q:${i}:${k}:${j}`, g.X(q.x), g.Y(q.y), 2.8); });
      });
    });
    m.drops.forEach((d) => s.line('drop', [{ x: g.X(d.x), y: g.Y(clamp(d.y1, m.y.from, m.y.to)) }, { x: g.X(d.x), y: g.Y(clamp(d.y2, m.y.from, m.y.to)) }], 'ln dash'));
    m.points.forEach((p, k) => s.dot(`o:${k}`, g.X(p[0].v), g.Y(p[1].v), 3.4));
    drawLines(s, m, g);
    if (many) m.functions.forEach((fn, i) => {
      const places = [], md = named(fn.name), w = wide(md, 12), step = (m.x.to - m.x.from) / 48;
      const track = (j) => Array.from({ length: 97 }, (_, q) => m.x.from + (step * q) / 2).map((x) => ({ x: g.X(x), y: g.Y(height(x, j)), on: height(x, j) <= m.y.to && height(x, j) >= m.y.from })).filter((q) => q.on);
      const others = m.functions.flatMap((_, j) => (j === i ? [] : track(j)));
      for (let q = 2; q < 47; q++) {
        const x = m.x.to - step * q, y = height(x, i), z = height(x - step / 4, i);
        if (![y, z].every((v) => v <= m.y.to && v >= m.y.from)) continue;
        for (const c of beside({ x: g.X(x), y: g.Y(y) }, { x: g.X(x - step / 4), y: g.Y(z) }, 0, w, 11, 4)) {
          // never among the graduations, on the other side of the axis, nor nearer to another curve
          if (c.y < 6 || (y >= 0 ? c.y > g.y0 - 9 : c.y < g.y0 + 20)) continue;
          const away = Math.min(60, ...others.map((o) => Math.hypot(Math.max(0, Math.abs(o.x - c.x) - w / 2), o.y - c.y)));
          places.push({ ...c, cost: Math.max(0, 34 - away) });
        }
      }
      if (places.length) s.name(`c:${i}:${fn.pieces.length - 1}`, md, () => places.sort((a, b) => a.cost - b.cost).slice(0, 40), { size: 12 });
    });
    m.shades.forEach((z, k) => {
      if (!z.label || !z.box) return;
      const x = (z.box.x1 + z.box.x2) / 2, w = wide(z.label, 12);
      const inside = { x, y: (Math.max(z.box.y1, g.Y(Math.abs(height((Math.max(z.a, m.x.from) + Math.min(z.b, m.x.to)) / 2)))) + z.box.y2) / 2 };
      if (w < z.box.x2 - z.box.x1 - 6 && z.box.y2 - z.box.y1 > 34) { s.text(`h:${k}`, inside.x, inside.y + 4, z.label, { size: 12 }); return; }
      const p = s.spot(w, 12, [22, 34, 48, 64, 84].flatMap((d) => [12, 30, 54, -20, -44, 80].map((dx) => ({ x: Math.max(x + dx + (dx < 0 ? -w / 2 : w / 2 - 12), g.x0 + w / 2 + 6), y: z.box.y1 - d }))).filter((q) => q.y > 4));
      s.draw(`h:${k}`, segment(clamp(x + (p.x - x) * 0.3, p.x - w / 2 + 4, p.x + w / 2 - 4), p.y + 8, inside.x, inside.y + 2, 'thin'));
      s.text(`h:${k}`, p.x, p.y + 4, z.label, { size: 12 });
    });
  },

  scatter(s, m) {
    const g = axes(s, m, { w: 262, h: 190, cross: true, left: m.x.from > 0 ? 14 : 0, right: 8, both: true });
    drawLines(s, m, g);
    m.points.forEach((p, k) => s.dot(`p:${k}`, g.X(p.x.v), g.Y(p.y.v), 3.4));
    const round = (x, y) => (w) => [[1, -1], [-1, -1], [1, 1], [-1, 1], [0, -1.4], [0, 1.4]].map(([dx, dy]) => ({ x: x + dx * (w / 2 + 6), y: y + dy * 10 }));
    if (m.mean) { s.ring('mean', g.X(m.mean.x), g.Y(m.mean.y), 5); s.dot('mean', g.X(m.mean.x), g.Y(m.mean.y), 1.6); s.name('mean', '$G$', round(g.X(m.mean.x), g.Y(m.mean.y)), { size: 13 }); }
    m.points.forEach((p, k) => { if (p.label) s.name(`p:${k}`, p.label, round(g.X(p.x.v), g.Y(p.y.v)), { size: 11.5 }); });
  },

  tree(s, m) { (m.odds ? branches : family)(s, m); },

  pie(s, m) {
    const r = 92, at = (share, d = r) => ({ x: d * Math.sin(2 * Math.PI * share), y: -d * Math.cos(2 * Math.PI * share) });
    s.draw('round', `<circle cx="0" cy="0" r="${r}" class="frame"/>${segment(0, 0, 0, -r)}`);
    s.room(-r, -r, r, r); s.stroke({ x: 0, y: 0 }, { x: 0, y: -r });
    m.rows.forEach((q, k) => { const p = at(q.from + q.share); if (q.share < 1) { s.draw(`s:${k}`, segment(0, 0, p.x, p.y)); s.stroke({ x: 0, y: 0 }, p); } });
    for (let k = 0; k < 48; k++) s.stroke(at(k / 48), at((k + 1) / 48));
    const out = [];
    m.rows.forEach((q, k) => {
      const share = `${number(q.share * 100, s.lang, 1)}${s.lang === 'fr' ? ' %' : '%'}`, mid = q.from + q.share / 2, list = [...cut(q.label, 74, 11.5), share];
      const w = Math.max(...list.map((l) => wide(l, 11.5))), hh = list.length * 14, c = at(mid, r * (q.share > 0.45 ? 0.5 : 0.62));
      // (inside when its four corners are in the sector)
      const fits = [[-1, -1], [1, -1], [-1, 1], [1, 1]].every(([dx, dy]) => { const x = c.x + (dx * w) / 2, y = c.y + (dy * hh) / 2; let t = Math.atan2(x, -y) / (2 * Math.PI); if (t < 0) t += 1; return Math.hypot(x, y) < r - 3 && t > q.from + 0.004 && t < q.from + q.share - 0.004; });
      if (fits || q.share > 0.99) { s.lines(`s:${k}`, fits ? c.x : 0, fits ? c.y : 0, list, { size: 11.5, gap: 14 }); return; }
      const o = at(mid, r + 9), one = list.length === 2 && w < 90 ? [`${list[0]} ${share}`] : list;
      out.push({ k, o, list: one, h: one.length * 14, right: o.x >= 0, y: o.y + (o.y / r) * 6 });
    });
    // outside: one under the other on each side, the ones that would touch pushed apart
    for (const right of [true, false]) {
      const side = out.filter((t) => t.right === right).sort((a, b) => a.y - b.y);
      for (let k = 1; k < side.length; k++) side[k].y = Math.max(side[k].y, side[k - 1].y + (side[k - 1].h + side[k].h) / 2 + 2);
      const over = side.length ? side[side.length - 1].y - Math.max(r + 8, side[side.length - 1].o.y) : 0;
      if (over > 0) for (let k = side.length - 1, limit = Infinity; k >= 0; k--) { side[k].y = Math.min(side[k].y, limit, k === side.length - 1 ? side[k].y - over : Infinity); limit = side[k].y - (side[k].h + (side[k - 1] ? side[k - 1].h : 0)) / 2 - 2; }
      for (const t of side) {
        // (never over the circle: as far out as this height asks)
        const edge = Math.sqrt(Math.max(0, (r + 7) ** 2 - Math.max(0, Math.abs(t.y) - t.h / 2) ** 2)), x = (right ? 1 : -1) * Math.max(Math.abs(t.o.x), edge), rim = at(m.rows[t.k].from + m.rows[t.k].share / 2), moved = Math.abs(t.y - t.o.y) > 9;
        const from = moved ? x + (right ? 8 : -8) : x;
        if (moved) s.draw(`s:${t.k}`, segment(rim.x, rim.y, from - (right ? 3 : -3), t.y, 'thin'));
        s.lines(`s:${t.k}`, from, t.y, t.list, { size: 11.5, gap: 14, anchor: right ? 'start' : 'end' });
      }
    }
  },

  box(s, m) {
    const gap = 74, h = gap * m.boxes.length, tall = 30;
    const g = axes(s, { ...m, y: { label: '' } }, { w: 270, h, left: 8, right: 8 });
    m.boxes.forEach((b, k) => {
      const y = gap * k + 46, [lo, q1, me, q3, hi] = b.five.map((v) => g.X(v.v));
      s.draw(`w:${k}`, segment(lo, y, q1, y) + segment(q3, y, hi, y) + segment(lo, y - 7, lo, y + 7) + segment(hi, y - 7, hi, y + 7));
      s.draw(`b:${k}`, rect(q1, y - tall / 2, q3 - q1, tall, { cls: 'fill' }));
      s.draw(`m:${k}`, segment(me, y - tall / 2, me, y + tall / 2, 'ln thick'));
      if (b.label) s.text(`b:${k}`, 0, y - 32, b.label, { size: 12, anchor: 'start', cls: 'lab b' });
      // the five numbers above, on a second row when two of them touch
      const keys = [`w:${k}`, `b:${k}`, `m:${k}`, `b:${k}`, `w:${k}`], end = [-Infinity, -Infinity];
      b.five.forEach((v, i) => { const x = g.X(v.v), w = wide(v.md, 11), row = x - w / 2 > end[0] + 4 ? 0 : 1; if (x - w / 2 <= end[row]) return; end[row] = x + w / 2; s.text(keys[i], x, y - tall / 2 - 5 - (row ? 12 : 0), v.md, { size: 11 }); });
    });
  },

  venn(s, m) {
    const k = m.sets.length, r = k === 3 ? 60 : 64;
    const [w, h] = k === 1 ? [240, 172] : k === 2 ? [292, 190] : [300, 262];
    const c = k === 1 ? [{ x: 112, y: 96 }] : k === 2 ? [{ x: 104, y: 106 }, { x: 188, y: 106 }] : [{ x: 112, y: 92 }, { x: 188, y: 92 }, { x: 150, y: 158 }];
    const which = (x, y) => c.reduce((n, p, i) => n | (Math.hypot(x - p.x, y - p.y) < r ? 1 << i : 0), 0), names = m.sets.map((n) => wide(n, 13));
    if (m.shade) {
      const wanted = new Set(m.shade.masks);
      s.draw('shade', hatch({ x1: 1, y1: 1, x2: w - 1, y2: h - 1 }, (x, y) => wanted.has(which(x, y)), 8), 'under');
      s.text('shade', w / 2, h + 18, `${s.lang === 'fr' ? 'Hachuré' : 'Shaded'}${s.lang === 'fr' ? ' ' : ''}: ${m.shade.md}`, { size: 12.5 });
    }
    s.draw('omega', rect(0, 0, w, h, { cls: 'frame' })); s.room(0, 0, w, h);
    s.text('omega', w - 9, 18, '$\\Omega$', { size: 14, anchor: 'end' });
    c.forEach((p, i) => {
      s.draw(`c:${i}`, `<circle cx="${p.x}" cy="${p.y}" r="${r}" class="frame"/>`);
      for (let q = 0; q < 40; q++) s.stroke({ x: p.x + r * Math.cos((q * Math.PI) / 20), y: p.y + r * Math.sin((q * Math.PI) / 20) }, { x: p.x + r * Math.cos(((q + 1) * Math.PI) / 20), y: p.y + r * Math.sin(((q + 1) * Math.PI) / 20) });
      const out = i === 2 ? { x: p.x + r * 0.72 + names[i] / 2 + 2, y: p.y + r * 0.82 } : { x: i ? Math.min(p.x + r * 0.35, w - 26 - names[i] / 2) : Math.max(p.x - r * 0.35, names[i] / 2 + 6), y: p.y - r - 5 };
      s.text(`c:${i}`, out.x, out.y, m.sets[i], { size: 13, cls: 'lab b' });
    });
    // each number in the widest place of its region
    m.regions.forEach((q, i) => {
      let best = null, room = -1;
      for (let x = 8; x < w - 8; x += 3) for (let y = 10; y < h - 8; y += 3) {
        if (which(x, y) !== q.mask) continue;
        const d = Math.min(x * 0.7, (w - x) * 0.7, y, h - y, ...c.map((p) => Math.abs(Math.hypot(x - p.x, y - p.y) - r)));
        if (d > room + 1e-6 || (!q.mask && d > 13 && x + y > best.x + best.y)) { room = Math.max(d, room); best = { x, y }; }
      }
      if (best) s.text(`r:${i}`, best.x, best.y + 4.5, q.value.md, { size: 12.5 });
    });
  },

  lp(s, m) {
    const g = axes(s, m, { w: 262, h: 236, both: true }), pen = (p) => ({ x: g.X(p.x), y: g.Y(p.y) });
    const ok = (x, y) => m.limits.every((l) => (l.way ? l.way * (l.a * x + l.b * y - l.c) <= 1e-9 : Math.abs(l.a * x + l.b * y - l.c) < 1e-9));
    const back = (px, py) => [m.x.from + (px / g.w) * (m.x.to - m.x.from), m.y.from + ((g.h - py) / g.h) * (m.y.to - m.y.from)];
    if (!m.empty) s.draw('zone', hatch({ x1: 0, y1: 0, x2: g.w, y2: g.h }, (x, y) => ok(...back(x, y)), 8) || (m.vertices.length === 2 ? segment(pen(m.vertices[0]).x, pen(m.vertices[0]).y, pen(m.vertices[1]).x, pen(m.vertices[1]).y, 'ln thick') : ''), 'under');
    const through = (l) => clipLine(l, m);
    const seen = m.limits.map((l) => through(l));
    seen.forEach((ends, k) => {
      if (!ends) return;
      const [p, q] = ends.map(pen), l = m.limits[k];
      s.line(`l:${k}`, [p, q], 'ln');
      if (!l.way) return;
      // two small arrows towards the side that is kept
      const len = Math.hypot(q.x - p.x, q.y - p.y) || 1, inX = l.way * (l.a / (m.x.to - m.x.from)) * g.w, inY = -l.way * (l.b / (m.y.to - m.y.from)) * g.h;
      let nx = (q.y - p.y) / len, ny = (p.x - q.x) / len;
      if (nx * inX + ny * inY > 0) { nx = -nx; ny = -ny; }
      const corners = m.vertices.map(pen), free = (t) => Math.min(99, ...corners.map((c) => Math.hypot(p.x + (q.x - p.x) * t - c.x, p.y + (q.y - p.y) * t - c.y)));
      const pick = (list) => list.find((t) => free(t) > 24) || [...list].sort((a, b) => free(b) - free(a))[0];
      for (const t of len > 90 ? [pick([0.14, 0.22, 0.3, 0.38]), pick([0.86, 0.78, 0.7, 0.62])] : [pick([0.5, 0.65, 0.35, 0.8])]) {
        const x = p.x + (q.x - p.x) * t, y = p.y + (q.y - p.y) * t, tip = { x: x + nx * 13, y: y + ny * 13 }, a = 4;
        s.draw(`l:${k}`, segment(x, y, tip.x, tip.y, 'thin side') + `<path d="M${r1(tip.x - nx * 5 + ny * a)} ${r1(tip.y - ny * 5 - nx * a)}L${r1(tip.x)} ${r1(tip.y)}L${r1(tip.x - nx * 5 - ny * a)} ${r1(tip.y - ny * 5 + nx * a)}" class="thin side"/>`);
        s.stroke({ x, y }, tip);
      }
    });
    if (m.best && m.best.points.length === 2) {
      const ends = clipLine({ a: m.goal.a, b: m.goal.b, c: m.goal.a * m.best.at[0].x + m.goal.b * m.best.at[0].y }, m);
      if (ends) s.line('goal', ends.map(pen), 'ln dash');
    }
    const first = m.level && clipLine({ a: m.goal.a, b: m.goal.b, c: m.level.z - m.goal.c }, m);
    if (first) {
      // the first level line, and the side where the objective gets better
      const [p, q] = first.map(pen), len = Math.hypot(q.x - p.x, q.y - p.y) || 1, toX = m.goal.way * m.goal.a / (m.x.to - m.x.from) * g.w, toY = -m.goal.way * m.goal.b / (m.y.to - m.y.from) * g.h;
      let nx = (q.y - p.y) / len, ny = (p.x - q.x) / len;
      if (nx * toX + ny * toY < 0) { nx = -nx; ny = -ny; }
      s.line('level', [p, q], 'ln dots');
      const x = (p.x + q.x) / 2, y = (p.y + q.y) / 2;
      s.draw('level', arrow(x, y, x + nx * 26, y + ny * 26)); s.stroke({ x, y }, { x: x + nx * 26, y: y + ny * 26 });
    }
    if (m.path) m.path.slice(1).forEach((v, k) => {
      const a = pen(m.vertices[m.path[k]]), b = pen(m.vertices[v]), t = 0.58, x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
      s.line('path', [a, b], 'ln thick'); s.draw('path', arrow(a.x, a.y, x, y));
    });
    const middle = m.vertices.length ? pen({ x: m.vertices.reduce((n, v) => n + v.x, 0) / m.vertices.length, y: m.vertices.reduce((n, v) => n + v.y, 0) / m.vertices.length }) : { x: 0, y: 0 };
    if (m.best) {
      const tops = m.best.at.map(pen);
      if (tops.length > 1) s.line('best', tops, 'ln thick');
      tops.forEach((p) => s.ring('best', p.x, p.y, 6.5));
    }
    m.vertices.forEach((v, k) => { const p = pen(v); s.dot(`v:${k}`, p.x, p.y, 3.2); });
    // the coordinates are written beside the name: Q(6 ; 4); 8/3 on one line
    const coord = (v) => { const f = /^(-?)\\[dt]?frac\{(\d+)\}\{(\d+)\}$/.exec(exact(v, s.lang).tex); return f ? `${f[1]}${f[2]}/${f[3]}` : number(v, s.lang).replace(',', '{,}'); };
    const full = (v) => `${v.name}(${coord(v.x)}${s.lang === 'fr' ? ' ; ' : ', '}${coord(v.y)})`, same = (p, v) => Math.abs(p.x - v.x) < 0.006 + 1e-3 * Math.abs(v.x) && Math.abs(p.y - v.y) < 0.006 + 1e-3 * Math.abs(v.y);
    m.vertices.forEach((v, k) => {
      const p = pen(v), a = Math.atan2(p.y - middle.y, p.x - middle.x), turn = [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2, 1.6, -1.6, 2, -2, 2.5, -2.5, 3.1];
      if (v.name === 'O') { s.text(`v:${k}`, p.x + 9, p.y - 7, '$O$', { size: 12.5 }); return; }
      // (a point of a line that is a vertex too: both names)
      const twin = m.points.filter((o) => o.seen && same(o, v)).map((o) => `${o.name} = `).join('');
      // (the name is centred on its place: its width moves it away from the point)
      s.name(`v:${k}`, `$${twin}${full(v)}$`, (width) => [13, 18, 25].flatMap((d) => turn.map((t) => {
        const c = Math.cos(a + t), x = p.x + c * (d - 5 + width / 2), y = p.y + (d - 1) * Math.sin(a + t);
        return { x, y, cost: d / 4 + Math.abs(t) + [x - width / 2, x, x + width / 2].filter((u) => ok(...back(u, y))).length };
      })).filter((q) => q.x - width / 2 > 3 && q.x + width / 2 < g.w + 40 && q.y < g.h - 4), { size: m.vertices.length > 6 ? 10.5 : 11.5, cls: 'lab b' });
    });
    m.points.forEach((o, k) => {
      if (!o.seen) return;
      const p = pen(o);
      if (m.vertices.some((v) => same(o, v))) { s.dot(`a:${k}`, p.x, p.y, 3.2); return; }
      s.ring(`a:${k}`, p.x, p.y, 2.8);
      s.name(`a:${k}`, `$${o.name}$`, () => [12, 17].flatMap((d) => [-0.8, 0.8, -2.3, 2.3, -1.57, 1.57, 0, 3.14].map((t) => ({ x: p.x + d * Math.cos(t), y: p.y + d * Math.sin(t), cost: d / 4 + (ok(...back(p.x + d * Math.cos(t), p.y + d * Math.sin(t))) ? 3 : 0) }))).filter((q) => q.y < g.h - 6), { size: 12 });
    });
    const along = (ends, w) => {
      const [p, q] = ends.map(pen), all = [3.5, 9, 16].flatMap((off) => [0.08, 0.92, 0.18, 0.82, 0.28, 0.72, 0.4, 0.6, 0.5].flatMap((t) => beside(p, q, t, w, 11, off).map((c) => ({ ...c, cost: off })))), inside = all.filter((c) => c.x - w / 2 > 4 && c.x + w / 2 < g.w + 30 && c.y > -8 && c.y < g.h - 7);
      return inside.length ? inside : all;
    };
    seen.forEach((ends, k) => { const l = m.limits[k]; if (ends) s.name(`l:${k}`, l.name && wide(`${l.name} : ${l.md}`, 11) < 128 ? `${l.name} : ${l.md}` : l.name || l.md, (w) => along(ends, w), { size: 11 }); });
    if (m.best && m.best.points.length === 2) {
      const ends = clipLine({ a: m.goal.a, b: m.goal.b, c: m.goal.a * m.best.at[0].x + m.goal.b * m.best.at[0].y }, m), z = number(m.best.z, s.lang).replace(',', '{,}');
      if (ends) s.name('goal', `$${m.goal.name} ${near(m.best.z) ? '=' : '\\approx'} ${z}$`, (w) => along(ends, w), { size: 11.5 });
    }
    if (first) s.name('level', `$${m.goal.name} = ${number(m.level.z, s.lang).replace(',', '{,}')}$`, (w) => along(first, w), { size: 11.5 });
  },

  network(s, m) { drawNetwork(s, m); },
  automaton(s, m) { drawNetwork(s, m); },

  gantt(s, m) {
    const rows = m.one ? 1 : m.rows.length, tall = m.one ? 34 : 24, count = m.x.list ? 0 : m.x.ticks.length - 1;
    const wanted = m.one ? Math.max(...m.bars.map((b) => ((wide(b.label, 11.5) + 5) * (m.x.to - m.x.from)) / (b.b.v - b.a.v || 1))) : 0;
    const w = clamp(Math.max(count * 17, wanted), 262, 520), h = rows * tall + (m.one ? 10 : 6);
    const g = axes(s, { ...m, y: { label: '' } }, { w, h, both: true });
    m.bars.forEach((b, k) => {
      const x = g.X(b.a.v), end = g.X(b.b.v), y = (m.one ? 4 : b.row * tall + 3), high = m.one ? h - 4 - 4 : tall - 7;
      s.draw(`b:${k}`, rect(x, y, end - x, high, { cls: 'fill' }));
      if (b.critical) s.draw(`x:${k}`, hatch({ x1: x + 1, y1: y + 1, x2: end - 1, y2: y + high - 1 }, () => true, 7));
      if (m.one) s.text(`b:${k}`, (x + end) / 2, y + high / 2 + 4, b.label, { size: 11.5 });
      else if (m.bars.filter((c) => c.row === b.row).length > 1 && b.label !== m.rows[b.row].label) s.text(`b:${k}`, (x + end) / 2, y + high / 2 + 4, b.label, { size: 11 });
    });
    if (!m.one) m.rows.forEach((r, i) => { const own = m.bars.findIndex((b) => b.row === i); s.text(`b:${own}`, -8, i * tall + 3 + (tall - 7) / 2 + 4, r.label, { size: 12, anchor: 'end' }); });
    s.draw('ax', segment(0, 0, 0, h));
  },

  timing(s, m) {
    const unit = clamp(262 / m.length, 20, 40), w = unit * m.length;
    // (long names: each one above its row, not beside it)
    const over = Math.max(...m.signals.map((sig) => wide(sig.label, 13))) + w > 300 && m.signals.some((sig) => wide(sig.label, 13) > 40) ? 17 : 0;
    const tall = (sig) => (sig.volts ? 58 : 42) + over, h = m.signals.reduce((sum, sig) => sum + tall(sig), 6);
    for (let t = 1; t <= m.length; t++) s.draw('ax', segment(unit * t, 0, unit * t, h, 'ln life'), 'under');
    s.draw('ax', segment(0, -2, 0, h) + arrow(0, h, w + 16, h)); s.room(0, 0, w + 16, h);
    s.text('ax', w + 20, h + 4, '$t$', { size: 12.5, anchor: 'start' });
    // (the bits of the message above, or the number of each period below)
    for (let t = 1; t <= m.length; t++) if (m.message) s.text('ax', unit * (t - 0.5), -7, m.message[t - 1] || '', { size: 13 }); else s.text('ax', unit * (t - 0.5), h + 15, String(t), { size: 10.5 });
    let top = 0;
    m.signals.forEach((sig, k) => {
      const y1 = top + over + 11, y0 = top + over + (sig.volts ? 31 : 36), low = top + over + 51, key = `s:${k}`, runs = [[]], wide = sig.half ? unit / 2 : unit;
      sig.bits.forEach((b, t) => {
        if (b === null) { s.draw(key, segment(wide * t, y1, wide * (t + 1), y1, 'thin') + segment(wide * t, y0, wide * (t + 1), y0, 'thin') + segment(wide * t, y0, wide * (t + 1), y1, 'thin') + segment(wide * t, y1, wide * (t + 1), y0, 'thin')); runs.push([]); return; }
        const y = b > 0 ? y1 : b < 0 ? low : y0;
        runs[runs.length - 1].push({ x: wide * t, y }, { x: wide * (t + 1), y });
      });
      if (sig.volts) s.draw(key, segment(0, y0, w, y0, 'thin'));
      runs.forEach((r) => s.line(key, r, 'ln wave'));
      if (over) s.text(key, 5, y1 - 8, sig.label, { size: 13, anchor: 'start' });
      else s.text(key, sig.volts ? -28 : -20, (sig.volts ? y0 : (y0 + y1) / 2) + 4, sig.label, { size: 13, anchor: 'end' });
      s.text(key, -6, y1 + 4, sig.volts ? '+V' : '1', { size: 10, anchor: 'end' }); s.text(key, -6, y0 + 3, '0', { size: 10, anchor: 'end' });
      if (sig.volts) s.text(key, -6, low + 3, '−V', { size: 10, anchor: 'end' });
      top += tall(sig);
    });
  },

  circuit(s, m) { drawCircuit(s, m); },
};
DRAW.line = DRAW.bars;

/** The part of a·x + b·y = c that is in the window; null when there is none. */
function clipLine({ a, b, c }, m) {
  const ends = [], add = (x, y) => { if (x > m.x.from - 1e-6 && x < m.x.to + 1e-6 && y > m.y.from - 1e-6 && y < m.y.to + 1e-6 && !ends.some((p) => Math.abs(p.x - x) + Math.abs(p.y - y) < 1e-6)) ends.push({ x, y }); };
  if (b) { add(m.x.from, (c - a * m.x.from) / b); add(m.x.to, (c - a * m.x.to) / b); }
  if (a) { add((c - b * m.y.from) / a, m.y.from); add((c - b * m.y.to) / a, m.y.to); }
  return ends.length < 2 ? null : [ends[0], ends[ends.length - 1]].sort((p, q) => p.x - q.x || q.y - p.y);
}

/** The straight lines added to a curve or to a cloud of points. */
function drawLines(s, m, g) {
  m.lines.forEach((l, k) => {
    const key = `d:${k}`, size = 11.5;
    if (l.at !== undefined) {
      const x = g.X(l.at);
      s.line(key, [{ x, y: g.y0 }, { x, y: 0 }], 'ln dash');
      s.name(key, l.md, (w) => [8, 22, 40, 60].flatMap((y) => [{ x: x + w / 2 + 6, y }, { x: x - w / 2 - 6, y }]), { size });
    } else if (!l.slope) {
      const y = g.Y(l.y);
      s.line(key, [{ x: 0, y }, { x: g.w, y }], 'ln dash');
      s.name(key, l.md, (w) => [g.w - w / 2, g.w - w / 2 - 40, g.w * 0.5, g.x0 + w / 2 + 8].flatMap((x) => [{ x, y: y - 9 }, { x, y: y + 10 }]), { size });
    } else {
      const ends = clipLine({ a: -l.slope, b: 1, c: l.f(0) }, m) || lineEnds(l, m), [p, q] = ends.map((e) => ({ x: g.X(e.x), y: g.Y(e.y) }));
      s.line(key, [p, q], 'ln');
      s.name(key, l.md, (w) => { const all = [0.85, 0.7, 0.55, 0.4, 0.25].flatMap((t) => beside(p, q, t, w)), inside = all.filter((c) => c.y > 2 && c.y < g.h - 6 && c.x - w / 2 > g.x0 + 3 && c.x + w / 2 < g.w + 8); return inside.length ? inside : all; }, { size });
    }
  });
}

/* ───────────────────────── trees ───────────────────────── */

/** A probability tree: the root on the left, the results at the right end. */
function branches(s, m) {
  const leaves = m.nodes.filter((n) => !n.children.length), size = 13, gap = clamp(300 / leaves.length, 28, 42);
  leaves.forEach((n, k) => { n.y = k * gap; });
  for (const n of byLevel(m).reverse()) if (n.children.length) n.y = (n.children[0].y + n.children[n.children.length - 1].y) / 2;
  const depth = Math.max(...m.nodes.map((n) => n.depth)), left = [], right = [];
  const names = m.nodes.reduce((all, n) => { all[n.depth] = Math.max(all[n.depth] || 0, wide(n.label, size)); return all; }, []), ends = Math.max(0, ...m.nodes.map((n) => (n.end ? wide(n.end.md, 12) + 14 : 0)));
  const branch = clamp((326 - ends - names.reduce((a, b) => a + b + 5, 0)) / (depth || 1), 58, 92);
  let x = 0;
  for (let d = 0; d <= depth; d++) {
    const here = m.nodes.filter((n) => n.depth === d), w = names[d] || 0;
    if (d) x += Math.max(branch, Math.max(0, ...here.map((n) => (n.value ? wide(n.value.md, 11.5) : 0))) + 34);
    left[d] = x; x += w; right[d] = x + 5;
    x += 5;
  }
  if (!m.root.label) { left[0] = 0; right[0] = 3; }
  for (const n of byLevel(m)) {
    const key = `n:${n.id}`;
    if (n.parent) {
      const p = n.parent, from = { x: p === m.root && !p.label ? 0 : left[p.depth] + wide(p.label, size) + 5, y: p.y }, to = { x: left[n.depth] - 5, y: n.y };
      if (n.value) {
        // the branch stops before its number and goes on after it
        const t = 0.56, at = (u) => ({ x: from.x + (to.x - from.x) * u, y: from.y + (to.y - from.y) * u });
        const hole = Math.min((wide(n.value.md, 11.5) / 2 + 3.5) / Math.abs(to.x - from.x), 9 / (Math.abs(to.y - from.y) || 1e-6));
        s.line(key, [from, at(t - hole)], 'ln');
        s.line(key, [at(t + hole), to], 'ln');
        s.text(key, at(t).x, at(t).y + 4, n.value.md, { size: 11.5 });
      } else s.line(key, [from, to], 'ln');
    } else if (!n.label) s.dot(`n:${n.children[0] ? n.children[0].id : n.id}`, 0, n.y, 2.6);
    if (n.label) s.text(key, left[n.depth], n.y + 4.5, n.label, { size, anchor: 'start' });
  }
  const end = Math.max(...m.nodes.filter((n) => n.end).map((n) => left[n.depth] + wide(n.label, size)), 0) + 14;
  m.nodes.forEach((n) => { if (n.end) s.text(`z:${n.id}`, end, n.y + 4.5, n.end.md, { size: 12, anchor: 'start' }); });
}

/** Any other tree: the root at the top, each row under the other. */
function family(s, m) {
  const boxed = m.nodes.some((n) => n.lines.length > 1), size = boxed ? 11.5 : 13.5, step = size + 3.5, side = boxed ? 8 : 4, apart = boxed ? 14 : 12;
  const own = (n) => (n === m.root && !n.label ? 6 : Math.max(...n.lines.map((l) => wide(l, size))) + 2 * side), tall = (n) => (n === m.root && !n.label ? 0 : n.lines.length * step + (boxed ? 10 : 2));
  // from the leaves up: how far each branch reaches to the left and to the right, row by row
  const reach = new Map();
  for (const n of byLevel(m).reverse()) {
    n.w = own(n); n.h = tall(n);
    const on = n.on ? wide(n.on, 11) : 0;
    if (!n.children.length) { reach.set(n, [[-n.w / 2, n.w / 2]]); continue; }
    let all = null;
    const at = [];
    n.children.forEach((c, k) => {
      const mine = reach.get(c);
      if (!k) { all = mine.map((r) => [...r]); at.push(0); return; }
      const shift = Math.max(...mine.slice(0, all.length).map((r, d) => all[d][1] - r[0] + apart), at[k - 1] + (c.on || n.children[k - 1].on ? (wide(c.on || '', 11) + wide(n.children[k - 1].on || '', 11)) + 16 : 0));
      at.push(shift);
      mine.forEach((r, d) => { if (all[d]) all[d][1] = r[1] + shift; else all.push([r[0] + shift, r[1] + shift]); });
    });
    const mid = (at[0] + at[at.length - 1]) / 2;
    n.children.forEach((c, k) => { c.dx = at[k] - mid; });
    reach.set(n, [[-Math.max(n.w, on) / 2, Math.max(n.w, on) / 2], ...all.map((r) => [r[0] - mid, r[1] - mid])]);
  }
  const depth = Math.max(...m.nodes.map((n) => n.depth), 0), rows = [];
  let y = 0;
  for (let d = 0; d <= depth; d++) {
    const here = byLevel(m).filter((n) => n.depth === d), h = Math.max(...here.map((n) => n.h)), below = byLevel(m).filter((n) => n.depth === d + 1);
    rows.push({ y, h });
    const spread = Math.max(0, ...below.map((n) => Math.abs(n.dx || 0)));
    y += h + (below.some((n) => n.on) ? 46 : clamp(20 + spread * 0.12, 24, 40));
  }
  m.root.x = 0;
  for (const n of byLevel(m)) {
    if (n.parent) n.x = n.parent.x + n.dx;
    const row = rows[n.depth], top = row.y, key = `n:${n.id}`;
    n.top = top;
    if (n.parent) {
      const p = n.parent, from = { x: p.x, y: p.top + p.h + (boxed ? 0 : 1) }, to = { x: n.x, y: top - (boxed ? 0 : 2) };
      s.line(key, [from, to], 'ln');
      if (n.on) s.text(key, from.x + (to.x - from.x) * 0.55, from.y + (to.y - from.y) * 0.55 + 4, n.on, { size: 11 });
    }
    if (n === m.root && !n.label) continue;
    if (boxed) { s.draw(key, rect(n.x - n.w / 2, top, n.w, n.h, { r: 6 })); s.room(n.x - n.w / 2, top, n.x + n.w / 2, top + n.h); }
    s.lines(key, n.x, top + n.h / 2, n.lines, { size, gap: step, cls: boxed ? '' : 'lab' });
  }
}

/* ───────────────────────── networks ───────────────────────── */

function drawNetwork(s, m) {
  const col = columns(m), size = 13, marked = m.nodes.some((n) => n.marks.length), two = m.nodes.some((n) => n.marks.length > 1);
  const w = m.nodes.map((n) => wide(n.sign || n.label, size)), inner = Math.max(0, ...m.nodes.flatMap((n) => n.marks.map((t) => wide(t, 11.5))));
  const longest = Math.max(...w), rings = m.finals && m.finals.length ? 3.6 : 0, down = !!m.down;
  const r = marked ? clamp(Math.max(longest / 2 + 6, two ? inner + 7 : inner / 2 + 9), 20, 30) : clamp(longest / 2 + 7 + rings, 15 + rings, 32);
  const names = m.edges.map((e) => (e.label ? wide(e.label, 11.5) : 0));
  // the columns; where an arrow jumps over one, a little more room between the rows
  const inCol = new Map(col.flatMap((c, i) => c.map((k) => [k, i])));
  const jump = m.edges.some((e) => Math.abs(inCol.get(e.from) - inCol.get(e.to)) !== 1), row = 2 * r + (jump ? 40 : 32);
  const at = [];
  const loops = [...new Set(m.edges.filter((e) => e.from === e.to).map((e) => e.from))], side = new Map(), wordy = Math.max(0, ...m.edges.map((e, k) => (e.from === e.to ? names[k] : 0)));
  // many arrows between few circles: farther apart, as wide as a phone
  const crowded = m.edges.length > 12 && m.edges.length > 1.5 * m.nodes.length, spread = crowded && !down ? clamp((372 - (col.length * 2 * r + (col.length - 1) * 38)) / Math.max(1, col.length - 1), 0, 64) : 0;
  const place = (more) => { let x = 0; col.forEach((c, i) => {
    if (i) x += down ? 2 * r + 34 : 2 * r + Math.max(38 + spread, ...m.edges.map((e, k) => (Math.min(inCol.get(e.from), inCol.get(e.to)) === i - 1 && Math.abs(inCol.get(e.from) - inCol.get(e.to)) === 1 ? names[k] + 26 : 0)));
    c.forEach((k, j) => {
      const across = (j - (c.length - 1) / 2) * (down ? 2 * r + Math.max(46, ...names.map((v) => v + 24)) + (more ? 34 + wordy : 0) : row + (more ? 16 : 0) + (crowded ? 22 : 0));
      at[k] = down ? { x: across, y: x } : { x, y: across };
    });
  }); };
  place(false);
  // a loop is on the side of its circle where the fewest arrows are: above it when it can be
  const WAYS = [['above', -90], ['below', 90], ['right', 0], ['left', 180]];
  let between = false;
  for (const k of loops) {
    const to = m.edges.flatMap((e) => (e.from === e.to ? [] : e.from === k ? [e.to] : e.to === k ? [e.from] : [])).map((o) => (Math.atan2(at[o].y - at[k].y, at[o].x - at[k].x) * 180) / Math.PI);
    if ((m.initial || []).includes(k)) to.push(down ? -90 : 180);
    const c = col[inCol.get(k)], j = c.indexOf(k), next = (way) => (way === (down ? 'left' : 'above') ? j > 0 : way === (down ? 'right' : 'below') ? j < c.length - 1 : false);
    const free = (angle) => Math.min(100, ...to.map((t) => Math.abs(((angle - t + 540) % 360) - 180)));
    const [way] = WAYS.map(([name, angle], i) => [name, free(angle) - i * 4 - (next(name) ? 40 : 0) - (i > 1 && !down ? 20 : 0)]).reduce((p, q) => (q[1] > p[1] + 1e-9 ? q : p));
    side.set(k, way);
    if (next(way)) between = true;
  }
  if (between) place(true);
  /** What a loop takes up, its text included. */
  const around_ = (k) => {
    const { x: X, y: Y } = at[k], far = r + 26, way = side.get(k);
    return way === 'above' ? { x1: X - 20, y1: Y - far - 16, x2: X + 20, y2: Y - r * 0.8 } : way === 'below' ? { x1: X - 20, y1: Y + r * 0.8, x2: X + 20, y2: Y + far + 16 }
      : way === 'right' ? { x1: X + r * 0.8, y1: Y - 20, x2: X + far + wordy + 6, y2: Y + 20 } : { x1: X - far - wordy - 6, y1: Y - 20, x2: X - r * 0.8, y2: Y + 20 };
  };
  // columns of the same height next to each other: half a row down for one in two, so that the lines don't pile up
  at.forEach((p, k) => s.hold(p.x - r, p.y - r, p.x + r, p.y + r, k));
  const same = (a, b) => m.edges.filter((e) => (e.from === a && e.to === b) || (e.from === b && e.to === a));
  const paths = m.edges.map((e) => {
    if (e.from === e.to) return null;
    const p = at[e.from], q = at[e.to], len = Math.hypot(q.x - p.x, q.y - p.y) || 1, ux = (q.x - p.x) / len, uy = (q.y - p.y) / len;
    const group = same(e.from, e.to), turn = e.from < e.to ? 1 : -1, first = group.length > 1 ? (group.indexOf(e) - (group.length - 1) / 2) * 34 * turn : 0;
    let best = null, low = Infinity;
    for (const bend of group.length > 1 ? [first, first * 1.6] : [0, 26, -26, 44, -44, 64, -64, 88, -88, 116, -116]) {
      const c = { x: (p.x + q.x) / 2 - uy * bend, y: (p.y + q.y) / 2 + ux * bend }, curve = (t) => ({ x: (1 - t) ** 2 * p.x + 2 * t * (1 - t) * c.x + t * t * q.x, y: (1 - t) ** 2 * p.y + 2 * t * (1 - t) * c.y + t * t * q.y });
      let cost = Math.abs(bend) * 0.12;
      for (let t = 0.04; t < 1; t += 0.04) { const z = curve(t); at.forEach((o, k) => { if (k !== e.from && k !== e.to) { const d = Math.hypot(z.x - o.x, z.y - o.y); if (d < r + 7) cost += 20 + (r + 7 - d); } }); for (const k of loops) { const q_ = around_(k); if (z.x > q_.x1 && z.x < q_.x2 && z.y > q_.y1 && z.y < q_.y2) cost += 12; } for (const k of m.initial || []) if (down ? Math.abs(z.x - at[k].x) < 6 && z.y < at[k].y && z.y > at[k].y - r - 26 : Math.abs(z.y - at[k].y) < 6 && z.x < at[k].x && z.x > at[k].x - r - 28) cost += 12; }
      if (cost < low) { low = cost; best = { c, curve, bend }; }
      if (!cost) break;
    }
    return best;
  });
  const drawn = paths.map((path, k) => {
    const e = m.edges[k];
    if (!path) return null;
    const { c, bend } = path, p = at[e.from], q = at[e.to];
    const rim = (o, to) => { const len = Math.hypot(to.x - o.x, to.y - o.y) || 1; return { x: o.x + ((to.x - o.x) / len) * r, y: o.y + ((to.y - o.y) / len) * r }; };
    const a = rim(p, bend ? c : q), b = rim(q, bend ? c : p);
    const tail = e.both ? ending('full', a, bend ? c : b) : { svg: '', stop: a }, head = e.arrow || e.both ? ending('full', b, bend ? c : a) : { svg: '', stop: b };
    const d = `M${r1(tail.stop.x)} ${r1(tail.stop.y)}${bend ? `Q${r1(c.x)} ${r1(c.y)} ` : 'L'}${r1(head.stop.x)} ${r1(head.stop.y)}`;
    // the line as it is drawn: from one circle to the other, not from centre to centre
    const u = tail.stop, v = head.stop, curve = (t) => (bend ? { x: (1 - t) ** 2 * u.x + 2 * t * (1 - t) * c.x + t * t * v.x, y: (1 - t) ** 2 * u.y + 2 * t * (1 - t) * c.y + t * t * v.y } : { x: u.x + (v.x - u.x) * t, y: u.y + (v.y - u.y) * t });
    for (let t = 0; t < 0.95; t += 0.1) s.stroke(curve(t), curve(t + 0.1), `e:${k}`);
    for (let t = 0; t <= 1; t += 0.1) { const z = curve(t); s.room(z.x, z.y, z.x, z.y); }
    return { d, ends: tail.svg + head.svg, curve, bend };
  });
  const bold = new Set(m.paths.flatMap((p) => p.used.map((e) => m.edges.indexOf(e))));
  m.edges.forEach((e, k) => {
    const key = `e:${k}`, fat = `f:${k}`;
    if (drawn[k]) {
      const dash = e.dummy ? ' dash' : '';
      s.draw(key, `<path d="${drawn[k].d}" class="ln${dash}"/>${drawn[k].ends}`);
      if (bold.has(k)) s.draw(fat, `<path d="${drawn[k].d}" class="ln fat${dash}"/>${drawn[k].ends}`);
      return;
    }
    // (u along the side the loop is on, v away from the circle)
    const p = at[e.from], way = side.get(e.from), put = (u, v) => (way === 'above' ? { x: p.x + u, y: p.y - v } : way === 'below' ? { x: p.x + u, y: p.y + v } : way === 'right' ? { x: p.x + v, y: p.y + u } : { x: p.x - v, y: p.y + u });
    const a = put(-r * 0.5, r * 0.87), b = put(r * 0.5, r * 0.87), c1 = put(-22, r + 32), c2 = put(22, r + 32), head = e.arrow ? ending('full', b, c2) : { svg: '', stop: b };
    s.draw(key, `<path d="M${r1(a.x)} ${r1(a.y)}C${r1(c1.x)} ${r1(c1.y)} ${r1(c2.x)} ${r1(c2.y)} ${r1(head.stop.x)} ${r1(head.stop.y)}" class="ln"/>${head.svg}`);
    const from = put(-16, 0), to = put(16, r + 26);
    s.room(Math.min(from.x, to.x), Math.min(from.y, to.y), Math.max(from.x, to.x), Math.max(from.y, to.y));
    // (nothing written on another arrow comes over it)
    const curve = (t) => { const g = (i) => (1 - t) ** 3 * a[i] + 3 * t * (1 - t) ** 2 * c1[i] + 3 * t * t * (1 - t) * c2[i] + t ** 3 * b[i]; return { x: g('x'), y: g('y') }; };
    for (let t = 0; t < 0.95; t += 0.1) s.stroke(curve(t), curve(t + 0.1));
    if (!e.label) return;
    if (way === 'above' || way === 'below') s.text(key, p.x, way === 'above' ? p.y - r - 30 : p.y + r + 38, e.label, { size: 11.5 });
    else s.text(key, p.x + (way === 'right' ? 1 : -1) * (r + 30), p.y + 4, e.label, { size: 11.5, anchor: way === 'right' ? 'start' : 'end' });
  });
  m.edges.forEach((e, k) => {
    if (!e.label || !drawn[k]) return;
    const { curve, bend } = drawn[k], off = 3 + (bold.has(k) ? 2.5 : 0);
    // a bent line comes back towards a text laid along it: a little farther there
    s.name(`e:${k}`, e.label, (lw) => [0.5, 0.42, 0.58, 0.34, 0.66, 0.26, 0.74].flatMap((t) => (bend ? [off + 1, off + 4, off + 8] : [off]).flatMap((d, j) => beside(curve(t), curve(t + 0.02), 0, lw, 10, d).map((c, i) => ({ ...c, cost: i + j * 0.8 })))), { size: 11.5, clear: 5 });
  });
  for (const k of m.initial || []) {
    const p = at[k], a = down ? { x: p.x, y: p.y - r - 24 } : { x: p.x - r - 26, y: p.y }, b = down ? { x: p.x, y: p.y - r } : { x: p.x - r, y: p.y };
    s.draw(`i:${k}`, arrow(a.x, a.y, b.x, b.y));
    s.room(Math.min(a.x, b.x) - 1, Math.min(a.y, b.y) - 1, b.x, b.y);
    s.stroke(a, b);
  }
  m.nodes.forEach((n, k) => {
    const p = at[k], key = `n:${k}`;
    s.draw(key, `<circle cx="${r1(p.x)}" cy="${r1(p.y)}" r="${r1(r)}" class="box"/>`);
    if (rings && m.finals.includes(k)) s.draw(`z:${k}`, `<circle cx="${r1(p.x)}" cy="${r1(p.y)}" r="${r1(r - rings)}" class="frame"/>`);
    // (a long name: written smaller, inside its circle)
    if (!marked) { const fit = Math.min(size, (size * 2 * (r - rings - 3)) / (w[k] || 1)); s.text(key, p.x, p.y + fit * 0.36, n.sign || n.label, { size: r1(fit), cls: '', hold: false }); return; }
    s.text(key, p.x, p.y - (n.marks.length ? 4 : -4.6), n.label, { size, cls: 'b', hold: false });
    if (!n.marks.length) return;
    s.draw(`k:${k}`, segment(p.x - r, p.y, p.x + r, p.y) + (n.marks.length > 1 ? segment(p.x, p.y, p.x, p.y + r) : ''));
    n.marks.slice(0, 2).forEach((t, i) => s.text(`k:${k}`, p.x + (n.marks.length > 1 ? (i ? 1 : -1) * r * 0.42 : 0), p.y + 13.5, t, { size: 11.5, cls: '', hold: false }));
  });
  // the DAG of a block: the operator inside its circle, the names that have its value next to it
  m.nodes.forEach((n, k) => {
    if (!n.sign || !n.short) return;
    const p = at[k], far = r + 5, slant = r * 0.72 + 4;
    s.name(`n:${k}`, n.short, (lw) => [[1, 0, 0], [-1, 0, 0.4], [1, -1, 1], [-1, -1, 1.4], [1, 1, 2], [-1, 1, 2.4]].flatMap(([x, y, cost]) => [0, 7].map((more, i) => (
      { x: p.x + x * ((y ? slant : far) + more + lw / 2), y: p.y + y * (slant + more * 0.6), cost: cost + i * 0.7 }))), { size: 12, cls: 'b' });
  });
}

/* ───────────────────────── logic circuits ───────────────────────── */

/** The outline of a gate 34 wide, h high, its left side at x, its middle at y. */
function gate(type, x, y, h) {
  const t = y - h / 2, b = y + h / 2, not = /^(?:not|nand|nor|xnor)$/.test(type), end = x + (type === 'not' ? 24 : 34);
  const body = type === 'not' ? `M${r1(x)} ${r1(y - 12)}L${r1(end)} ${r1(y)}L${r1(x)} ${r1(y + 12)}Z`
    : /and/.test(type) ? `M${r1(x)} ${r1(t)}H${r1(end - 17)}C${r1(end + 5)} ${r1(t)} ${r1(end + 5)} ${r1(b)} ${r1(end - 17)} ${r1(b)}H${r1(x)}Z`
      : `M${r1(x)} ${r1(t)}Q${r1(x + 9)} ${r1(y)} ${r1(x)} ${r1(b)}Q${r1(x + 22)} ${r1(b)} ${r1(end)} ${r1(y)}Q${r1(x + 22)} ${r1(t)} ${r1(x)} ${r1(t)}Z`;
  return {
    svg: `<path d="${body}" class="box"/>${/^x/.test(type) ? `<path d="M${r1(x - 5)} ${r1(t)}Q${r1(x + 4)} ${r1(y)} ${r1(x - 5)} ${r1(b)}" class="ln"/>` : ''}${not ? `<circle cx="${r1(end + 4)}" cy="${r1(y)}" r="4" class="box"/>` : ''}`,
    out: end + (not ? 8 : 0),
    // (the back of an OR is hollow: its wires go a little further)
    pin: (py) => (type === 'not' || /and/.test(type) ? x : x + 4.5 * (1 - ((py - y) / (h / 2)) ** 2) - (/^x/.test(type) ? 5 : 0)),
  };
}

function drawCircuit(s, m) {
  const id = (f) => (f.input !== undefined ? `i${f.input}` : `g${f.gate}`), items = new Map(), column = [];
  m.inputs.forEach((n, k) => items.set(`i${k}`, { id: `i${k}`, col: 0, input: k, h: 18 }));
  const depth = (k, seen = []) => { const it = items.get(`g${k}`); if (it) return it.col; if (seen.includes(k)) return 1; const col = 1 + Math.max(0, ...m.gates[k].from.map((f) => (f.input !== undefined ? 0 : depth(f.gate, [...seen, k])))); items.set(`g${k}`, { id: `g${k}`, col, gate: k, h: Math.max(28, m.gates[k].from.length * 12 + 6) }); return col; };
  m.gates.forEach((_, k) => depth(k));
  const end = Math.max(0, ...[...items.values()].map((i) => i.col)) + 1;
  m.outputs.forEach((o, k) => items.set(`o${k}`, { id: `o${k}`, col: end, output: k, h: 18 }));
  // each signal, and the columns it has to cross
  const nets = new Map(), sink = (f, to) => { const from = id(f); if (!nets.has(from)) nets.set(from, { from, to: [] }); nets.get(from).to.push(to); };
  m.gates.forEach((g, k) => g.from.forEach((f) => sink(f, `g${k}`)));
  m.outputs.forEach((o, k) => sink(o.from, `o${k}`));
  for (let c = 0; c <= end; c++) column.push([...items.values()].filter((i) => i.col === c));
  for (const n of nets.values()) {
    n.col = items.get(n.from).col; n.last = Math.max(...n.to.map((t) => items.get(t).col)); n.lane = [];
    for (let c = n.col + 1; c < n.last; c++) { const it = { id: `${n.from}@${c}`, col: c, net: n, h: 8 }; items.set(it.id, it); column[c].push(it); n.lane[c] = it; }
  }
  const sources = (it) => (it.net ? [it.net] : it.gate !== undefined ? m.gates[it.gate].from.map((f) => nets.get(id(f))) : [nets.get(id(m.outputs[it.output].from))]).map((n) => (n.lane[it.col - 1] || items.get(n.from)));
  column[0].forEach((it, k) => { it.y = k * 46; });
  const settle = (c) => {
    const list = column[c];
    for (const it of list) it.want = sources(it).reduce((n, q) => n + q.y, 0) / sources(it).length;
    list.sort((a, b) => a.want - b.want || (a.gate || 0) - (b.gate || 0));
    let low = -Infinity;
    for (const it of list) { it.y = Math.max(it.want, low + it.h / 2); low = it.y + it.h / 2 + 16; }
    const off = list.reduce((n, it) => n + it.y - it.want, 0) / (list.length || 1);
    for (const it of list) it.y -= off;
    list.forEach((it, k) => {
      const from = sources(it)[0].y, above = list[k - 1], under = list[k + 1];
      if (!it.net || Math.abs(from - it.y) > 9) return;
      if ((!above || from - above.y > (above.h + it.h) / 2 + 5) && (!under || under.y - from > (under.h + it.h) / 2 + 5)) it.y = from;
    });
  };
  for (let c = 1; c <= end; c++) settle(c);
  // where each wire enters a gate: from top to bottom, in the order in which they come
  const pins = new Map();
  m.gates.forEach((g, k) => {
    const it = items.get(`g${k}`), n = g.from.length, order = g.from.map((f, j) => ({ j, y: (nets.get(id(f)).lane[it.col - 1] || items.get(id(f))).y })).sort((a, b) => a.y - b.y || a.j - b.j);
    order.forEach((o, r) => pins.set(`${k}:${o.j}`, it.y + (r - (n - 1) / 2) * 12));
  });
  // a wire that arrives nearly straight arrives straight
  for (const [name, y] of pins) { const [k, j] = name.split(':').map(Number), it = items.get(`g${k}`), n = nets.get(id(m.gates[k].from[j])), src = n.lane[it.col - 1] || items.get(n.from); if (m.gates[k].from.length === 1 && Math.abs(src.y - y) < 9) { pins.set(name, src.y); it.y = src.y; } }
  // the channels between the columns, one track for each wire that goes up or down
  const lefts = [0];
  const inputs = Math.max(...m.inputs.map((n) => wide(n.label, 13)));
  let x = inputs + 8;
  const outs = [x], tracks = [];
  for (let c = 1; c <= end; c++) {
    const here = [...nets.values()].filter((n) => n.col < c && n.last >= c).map((n) => {
      const src = n.lane[c - 1] || items.get(n.from), goals = [];
      if (n.lane[c]) goals.push(n.lane[c].y);
      m.gates.forEach((g, k) => { if (items.get(`g${k}`).col === c) g.from.forEach((f, j) => { if (id(f) === n.from) goals.push(pins.get(`${k}:${j}`)); }); });
      if (c === end) m.outputs.forEach((o, k) => { if (id(o.from) === n.from) goals.push(items.get(`o${k}`).y); });
      return { n, y: src.y, goals };
    });
    const bent = here.filter((t) => t.goals.some((y) => Math.abs(y - t.y) > 0.6)), down = bent.filter((t) => Math.max(...t.goals) > t.y + 0.6).sort((a, b) => b.y - a.y), up = bent.filter((t) => !down.includes(t)).sort((a, b) => a.y - b.y);
    const start = x + 12;
    [...up, ...down].forEach((t, i) => { t.x = start + i * 9; });
    here.forEach((t) => { if (t.x === undefined) t.x = start; });
    tracks[c] = here;
    x = start + Math.max(0, bent.length - 1) * 9 + 14;
    lefts[c] = x;
    x += c === end ? 0 : Math.max(...column[c].map((i) => (i.gate === undefined ? 0 : m.gates[i.gate].type === 'not' ? 34 : 44)));
    outs[c] = x;
  }
  const shapes = m.gates.map((g, k) => { const it = items.get(`g${k}`); return gate(g.type, lefts[it.col], it.y, it.h); });
  const route = (f, target, col, py, px) => {                            // from its source to a pin, column after column
    const n = nets.get(id(f)), src = items.get(n.from), out = [{ x: src.input !== undefined ? inputs + 6 : shapes[src.gate].out, y: src.y }];
    const joints = [];
    for (let c = src.col + 1; c <= col; c++) {
      const t = tracks[c].find((q) => q.n === n), goal = c === col ? py : n.lane[c].y, y = out[out.length - 1].y;
      if (Math.abs(goal - y) > 0.6) out.push({ x: t.x, y }, { x: t.x, y: goal });
      const ys = [y, ...t.goals], lowest = Math.max(...ys), highest = Math.min(...ys);
      for (const at of new Set([y, goal])) { const arms = (Math.abs(at - y) < 0.6) + t.goals.some((q) => Math.abs(q - at) < 0.6) + (at > highest + 0.6) + (at < lowest - 0.6); if (arms > 2) joints.push({ x: t.x, y: at }); }
      if (c === col) out.push({ x: px, y: goal });
    }
    return { out, joints };
  };
  const wire = (key, f, target, col, py, px) => { const { out, joints } = route(f, target, col, py, px); s.line(key, out, 'ln', 'under'); joints.forEach((p) => s.dot(key, p.x, p.y, 2.6)); };
  m.inputs.forEach((n, k) => { const y = items.get(`i${k}`).y; s.text(`i:${k}`, inputs, y + 4.5, n.label, { size: 13, anchor: 'end' }); s.draw(`i:${k}`, segment(inputs + 6, y, inputs + 14, y)); });
  m.gates.forEach((g, k) => {
    const it = items.get(`g${k}`);
    g.from.forEach((f, j) => { const py = pins.get(`${k}:${j}`); wire(`g:${k}`, f, `g${k}`, it.col, py, shapes[k].pin(py)); });
    s.draw(`g:${k}`, shapes[k].svg);
    s.hold(lefts[it.col], it.y - it.h / 2, shapes[k].out, it.y + it.h / 2);
    s.text(`g:${k}`, lefts[it.col] + (g.type === 'not' ? 12 : 16), it.y - it.h / 2 - (g.type === 'not' ? 1 : 4), String(k + 1), { size: 10 });
  });
  m.outputs.forEach((o, k) => { const it = items.get(`o${k}`); wire(`o:${k}`, o.from, `o${k}`, end, it.y, lefts[end] + 6); s.text(`o:${k}`, lefts[end] + 10, it.y + 4.5, o.label, { size: 13, anchor: 'start' }); });
}

/** { svg, width, height } for a model of graph.js. `label`: what the picture is, for VoiceOver. */
export function drawChart(model, { measure, label = 'Graph', lang = 'fr' } = {}) {
  return measuring(measure, () => {
    const s = sheet(lang);
    DRAW[model.kind](s, model);
    return framed(s.done(), plainMaths(label));
  });
}
