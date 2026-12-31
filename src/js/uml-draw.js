// Draws a UML diagram (the model made by uml.js) as SVG, the way it is drawn by hand: boxes in
// three parts, stick figures, lifelines, swimlanes. Every element carries its key (data-k), so that
// the page can show the drawing step by step (uml-view.js). No DOM: `measure(text, size, bold)` gives
// the width of a text, and a page passes a real one.

import dagre from '@dagrejs/dagre';
import { actorSides, associationLinks, activityOrder } from './uml.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const r1 = (n) => Math.round(n * 10) / 10;

/** Widths of a common sans-serif, close enough to place boxes when nothing can be measured. */
function guessWidth(text, size, bold) {
  let w = 0;
  for (const c of String(text)) w += /[iljI.,:;'|!()[\]]/.test(c) ? 0.3 : /[frt \-"/*]/.test(c) ? 0.38 : /[mwMW@%]/.test(c) ? 0.88 : /[A-Z_<>=+~#«»]/.test(c) ? 0.68 : 0.57;
  return w * size * (bold ? 1.07 : 1);
}

export let widthOf = guessWidth;
/** Draws with another way to measure the texts (a page passes a real one). */
export function measuring(measure, draw) {
  widthOf = measure || guessWidth;
  try { return draw(); } finally { widthOf = guessWidth; }
}

/** Lines of at most `max` px (a long word stays whole). */
function wrap(text, max, size = 13, bold = false) {
  const out = [];
  let line = '';
  // (a French "?" stays with the word before it)
  for (const word of String(text).replace(/\s+([?!:;»])/g, '\u00A0$1').replace(/«\s+/g, '«\u00A0').split(/[ \t\n\r]+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && widthOf(next, size, bold) > max) { out.push(line); line = word; } else line = next;
  }
  if (line || !out.length) out.push(line);
  return out;
}
const widest = (lines, size, bold) => Math.max(0, ...lines.map((l) => widthOf(l, size, bold)));

/* ───────────────────────────────── pieces of SVG ───────────────────────────────── */

const text = (x, y, s, { size = 13, anchor = 'middle', cls = '' } = {}) => (s === '' ? ''
  : `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}"${anchor === 'start' ? '' : ` text-anchor="${anchor}"`}${cls ? ` class="${cls}"` : ''}>${esc(s)}</text>`);
/** Several lines, centred on y. */
const block = (x, y, lines, { size = 13, gap = size + 4, ...rest } = {}) => lines
  .map((l, k) => text(x, y + size * 0.36 + (k - (lines.length - 1) / 2) * gap, l, { size, ...rest })).join('');
const rect = (x, y, w, h, { r = 0, cls = 'box' } = {}) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} class="${cls}"/>`;
const segment = (x1, y1, x2, y2, cls = 'ln') => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" class="${cls}"/>`;
const shape = (points, cls) => `<path d="M${points.map((p) => `${r1(p.x)} ${r1(p.y)}`).join('L')}Z" class="${cls}"/>`;
const element = (key, inner) => `<g data-k="${esc(key)}">${inner}</g>`;

function stick(x, y) {                                               // y: top of the head; 44 px high
  return `<circle cx="${r1(x)}" cy="${r1(y + 7)}" r="7" class="box"/>`
    + `<path d="M${r1(x)} ${r1(y + 14)}V${r1(y + 30)}M${r1(x - 12)} ${r1(y + 20)}H${r1(x + 12)}M${r1(x)} ${r1(y + 30)}L${r1(x - 10)} ${r1(y + 44)}M${r1(x)} ${r1(y + 30)}L${r1(x + 10)} ${r1(y + 44)}" class="ln"/>`;
}

/** The end of a line: at `tip`, coming from `from`. Returns the drawing and where the line itself stops. */
function ending(kind, tip, from) {
  const len = Math.hypot(tip.x - from.x, tip.y - from.y) || 1;
  const ux = (tip.x - from.x) / len, uy = (tip.y - from.y) / len;
  const at = (back, side) => ({ x: tip.x - ux * back - uy * side, y: tip.y - uy * back + ux * side });
  if (kind === 'open') { const a = at(10, 5), b = at(10, -5); return { svg: `<path d="M${r1(a.x)} ${r1(a.y)}L${r1(tip.x)} ${r1(tip.y)}L${r1(b.x)} ${r1(b.y)}" class="ln"/>`, stop: tip }; }
  if (kind === 'full') return { svg: shape([tip, at(10, 5), at(10, -5)], 'ink'), stop: at(8, 0) };
  if (kind === 'triangle') return { svg: shape([tip, at(15, 8), at(15, -8)], 'box'), stop: at(15, 0) };
  if (kind === 'diamond' || kind === 'diamondfull') return { svg: shape([tip, at(10, 6), at(20, 0), at(10, -6)], kind === 'diamond' ? 'box' : 'ink'), stop: at(20, 0) };
  return { svg: '', stop: tip };
}

/** A line through points, its corners slightly rounded, with what it carries at each end. */
function line(points, { start = '', end = '', dashed = false, corner = 7 } = {}) {
  const p = points.filter((q, k) => !k || Math.hypot(q.x - points[k - 1].x, q.y - points[k - 1].y) > 0.5).map((q) => ({ ...q }));
  if (p.length < 2) return '';
  const a = ending(start, p[0], p[1]), b = ending(end, p[p.length - 1], p[p.length - 2]);
  p[0] = a.stop; p[p.length - 1] = b.stop;
  let d = `M${r1(p[0].x)} ${r1(p[0].y)}`;
  for (let k = 1; k < p.length - 1; k++) {
    const q = p[k], l1 = Math.hypot(q.x - p[k - 1].x, q.y - p[k - 1].y) || 1, l2 = Math.hypot(p[k + 1].x - q.x, p[k + 1].y - q.y) || 1;
    const c = Math.min(corner, l1 / 2, l2 / 2);
    d += `L${r1(q.x - (q.x - p[k - 1].x) / l1 * c)} ${r1(q.y - (q.y - p[k - 1].y) / l1 * c)}Q${r1(q.x)} ${r1(q.y)} ${r1(q.x + (p[k + 1].x - q.x) / l2 * c)} ${r1(q.y + (p[k + 1].y - q.y) / l2 * c)}`;
  }
  d += `L${r1(p[p.length - 1].x)} ${r1(p[p.length - 1].y)}`;
  return `<path d="${d}" class="ln${dashed ? ' dash' : ''}"/>${a.svg}${b.svg}`;
}

/** The point at a share (0 to 1) of a line's length. */
function along(points, share) {
  const parts = points.slice(1).map((q, k) => Math.hypot(q.x - points[k].x, q.y - points[k].y));
  let left = parts.reduce((s, x) => s + x, 0) * share;
  for (let k = 0; k < parts.length; k++) {
    if (left <= parts[k] || k === parts.length - 1) { const t = parts[k] ? left / parts[k] : 0; return { x: points[k].x + (points[k + 1].x - points[k].x) * t, y: points[k].y + (points[k + 1].y - points[k].y) * t }; }
    left -= parts[k];
  }
  return points[0];
}

/**
 * { svg, width, height } for a model of uml.js. `label`: what the picture is, for VoiceOver.
 */
export function drawUml(model, { measure, label = 'UML' } = {}) {
  return measuring(measure, () => framed(model.type === 'sequence' ? drawSequence(model) : model.type === 'activity' ? drawActivity(model)
    : model.type === 'usecase' ? drawUseCases(model) : model.automaton ? drawAutomaton(model) : drawGraph(model), label));
}
/** The whole picture, from what is drawn and the room it takes. */
function framed(d, label) {
  const pad = 10, width = Math.ceil(d.x2 - d.x1 + 2 * pad), height = Math.ceil(d.y2 - d.y1 + 2 * pad);
  const svg = `<svg class="uml" xmlns="http://www.w3.org/2000/svg" viewBox="${r1(d.x1 - pad)} ${r1(d.y1 - pad)} ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${esc(label)}">${d.svg}</svg>`;
  return { svg, width, height };
}

// (graph-draw.js draws with the same pieces)
export { esc, r1, wrap, rect, segment, shape, element, ending, bounds, framed };

/* ─────────────────────── classes, states, objects: placed by dagre ─────────────────────── */

const memberText = (m) => `${m.visibility ? `${m.visibility} ` : ''}${m.text}`;

/** Size of a node, and how it is drawn around its centre. */
function nodeShape(n, type) {
  if (n.kind === 'initial') return { w: 18, h: 18, draw: (x, y) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="8" class="ink"/>` };
  if (n.kind === 'final') return { w: 24, h: 24, draw: (x, y) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="11" class="box"/><circle cx="${r1(x)}" cy="${r1(y)}" r="6.5" class="ink"/>` };
  if (n.kind === 'bar') return { w: 90, h: 6, draw: (x, y) => rect(x - 45, y - 3, 90, 6, { cls: 'ink' }) };
  if (n.kind === 'choice') return { w: 28, h: 28, draw: (x, y) => shape([{ x, y: y - 14 }, { x: x + 14, y }, { x, y: y + 14 }, { x: x - 14, y }], 'box') };
  if (n.kind === 'actor') {
    const lines = [...(n.stereo ? [`«${n.stereo}»`] : []), ...wrap(n.label, 110)];
    const w = Math.max(30, widest(lines, 13)), h = 48 + lines.length * 17;
    return { w, h, draw: (x, y) => stick(x, y - h / 2) + block(x, y - h / 2 + 48 + lines.length * 8.5, lines, { cls: 'lab' }) };
  }
  if (n.kind === 'usecase') return oval(n);
  const stereo = n.kind === 'interface' ? '«interface»' : n.kind === 'enum' ? '«enumeration»' : n.stereo ? `«${n.stereo}»` : '';
  const isState = type === 'state';
  const under = type === 'object' && n.kind === 'object';
  const names = wrap(n.label, 210, 14, !isState);
  const head = 12 + names.length * 18 + (stereo ? 15 : 0);
  const parts = [n.fields, n.methods].filter((p) => p.length).map((p) => p.map((m) => ({ s: memberText(m), m })));
  const inner = Math.max(widest(names, 14, !isState), widthOf(stereo, 12), ...parts.map((p) => widest(p.map((l) => l.s), 13)));
  const w = Math.max(isState ? 80 : 90, inner + 24);
  const h = head + parts.reduce((s, p) => s + p.length * 18 + 10, 0) + (isState && !parts.length ? 6 : 0);
  return {
    w, h,
    draw: (x, y) => {
      const x0 = x - w / 2, y0 = y - h / 2;
      let out = rect(x0, y0, w, h, { r: isState ? 12 : 0 });
      if (stereo) out += text(x, y0 + 17, stereo, { size: 12 });
      out += block(x, y0 + (stereo ? 15 : 0) + (parts.length ? head - (stereo ? 15 : 0) : h - (stereo ? 15 : 0)) / 2, names, { size: 14, gap: 18, cls: `${isState ? '' : 'b'}${n.isAbstract ? ' i' : ''}${under ? ' u' : ''}`.trim() });
      let at = y0 + head;
      for (const p of parts) {
        out += segment(x0, at, x0 + w, at);
        p.forEach((l, k) => { out += text(x0 + 12, at + 18 + k * 18, l.s, { anchor: 'start', cls: `${l.m.isStatic ? 'u' : ''}${l.m.isAbstract ? ' i' : ''}`.trim() }); });
        at += p.length * 18 + 10;
      }
      return out;
    },
  };
}

function oval(n) {
  const lines = wrap(n.label, 112);
  const w = Math.max(96, widest(lines, 13) * 1.28 + 22), h = 30 + lines.length * 17;
  return { w, h, draw: (x, y) => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(w / 2)}" ry="${r1(h / 2)}" class="box"/>${block(x, y, lines)}` };
}

function noteShape(t) {
  const lines = wrap(t, 170, 12);
  const w = widest(lines, 12) + 26, h = lines.length * 16 + 14;
  return {
    w, h,
    draw: (x, y) => {
      const a = x - w / 2, b = y - h / 2;
      return `<path d="M${r1(a)} ${r1(b)}H${r1(a + w - 10)}L${r1(a + w)} ${r1(b + 10)}V${r1(b + h)}H${r1(a)}Z" class="box"/><path d="M${r1(a + w - 10)} ${r1(b)}V${r1(b + 10)}H${r1(a + w)}" class="ln"/>${block(x - 3, y, lines, { size: 12, gap: 16 })}`;
    },
  };
}

/* ─────────────────────── automata: circles, read from left to right ─────────────────────── */

/** From left to right as in a book; from top to bottom when that would be too wide for a phone. */
function drawAutomaton(model) {
  const across = layAutomaton(model, true);
  if (across.x2 - across.x1 <= 460) return across;
  const down = layAutomaton(model, false);
  return down.x2 - down.x1 < across.x2 - across.x1 ? down : across;
}

function layAutomaton({ nodes, edges, notes }, across) {
  const g = new dagre.graphlib.Graph({ multigraph: true });
  g.setGraph({ rankdir: across ? 'LR' : 'TB', nodesep: 26, ranksep: 30, edgesep: 18, marginx: 0, marginy: 0 });
  g.setDefaultEdgeLabel(() => ({}));
  const shapes = nodes.map((n) => {
    const lines = [n.label, ...n.fields.map((m) => m.text)];
    const h = Math.max(38, lines.length * 17 + 16), w = Math.max(h, widest(lines, 14) + (lines.length > 1 ? 30 : 20));
    const ring = (x, y, more, cls) => rect(x - w / 2 - more, y - h / 2 - more, w + 2 * more, h + 2 * more, { r: r1(h / 2 + more), cls });
    return { lines, w: w + (n.accepting ? 8 : 0), h: h + (n.accepting ? 8 : 0), ring };
  });
  const loops = nodes.map((n) => edges.findIndex((e) => e.from === n.id && e.to === n.id));
  const loopWidth = (k) => 32 + widthOf(edges[k].label, 13);
  nodes.forEach((n, k) => {
    const s = shapes[k], loop = loops[k] >= 0;
    // the room of a loop is counted on both sides, so that the state stays in the middle of its place
    g.setNode(n.id, { width: Math.max(s.w + (loop && !across ? 2 * loopWidth(loops[k]) : 0), loop && across ? widthOf(edges[loops[k]].label, 13) + 8 : 0), height: s.h + (loop && across ? 84 : 0) });
  });
  for (const n of nodes) if (n.initial) { g.setNode(`i${n.id}`, { width: 2, height: 2 }); g.setEdge(`i${n.id}`, n.id, { weight: 4 }, 'i'); }
  edges.forEach((e, k) => { if (e.from !== e.to) g.setEdge(e.from, e.to, across ? { width: widthOf(e.label, 13) + 16, height: 34, labelpos: 'c' } : { width: 2 * widthOf(e.label, 13) + 14, height: 16, labelpos: 'c' }, `e${k}`); });
  notes.forEach((n, k) => { const s = noteShape(n.text); g.setNode(`t${k}`, { width: s.w, height: s.h }); if (n.on) g.setEdge(n.on, `t${k}`, {}, 't'); });
  dagre.layout(g);

  const box = bounds();
  /** Where the line from the centre of a state towards `q` leaves its outline (a circle stretched sideways). */
  const rim = (id, q) => {
    const c = g.node(id), s = shapes[Number(id)], r = s.h / 2, flat = s.w / 2 - r;
    const dx = q.x - c.x, dy = q.y - c.y, len = Math.hypot(dx, dy) || 1;
    let low = 0, high = r + flat + 1;
    for (let k = 0; k < 24; k++) {
      const t = (low + high) / 2, x = Math.abs(dx / len * t), y = dy / len * t;
      if (Math.hypot(Math.max(0, x - flat), y) < r) low = t; else high = t;
    }
    return { x: c.x + dx / len * low, y: c.y + dy / len * low };
  };
  let svg = '';
  const label = (x, y, s, anchor = 'middle') => {
    const w = widthOf(s, 13);
    box.add(anchor === 'middle' ? x - w / 2 : x, y - 12, w, 16);
    return text(x, y, s, { anchor, cls: 'lab' });
  };
  edges.forEach((e, k) => {
    if (e.from === e.to) {
      const c = g.node(e.from), s = shapes[Number(e.from)];
      const turn = (along_, out) => (across ? { x: c.x + along_, y: c.y - out } : { x: c.x + out, y: c.y + along_ });
      const far = (across ? s.h : s.w) / 2;
      const a = rim(e.from, turn(-far * 0.55, far)), b = rim(e.from, turn(far * 0.55, far));
      const c1 = turn(-24, far + 30), c2 = turn(24, far + 30), tip = ending('full', b, c2);
      const at = turn(0, far + 24);
      box.add(Math.min(a.x, b.x, at.x) - 6, Math.min(a.y, b.y, at.y) - 2, across ? 36 : 30, across ? 20 : 30);
      svg += element(`e:${k}`, `<path d="M${r1(a.x)} ${r1(a.y)}C${r1(c1.x)} ${r1(c1.y)} ${r1(c2.x)} ${r1(c2.y)} ${r1(tip.stop.x)} ${r1(tip.stop.y)}" class="ln"/>${tip.svg}`
        + (across ? label(at.x, at.y - 5, e.label) : label(at.x + 5, at.y + 4, e.label, 'start')));
      return;
    }
    const laid = g.edge(e.from, e.to, `e${k}`), inner = laid.points.slice(1, -1);
    const points = [rim(e.from, inner[0]), ...inner, rim(e.to, inner[inner.length - 1])];
    points.forEach((q) => box.add(q.x, q.y));
    const hollow = laid.y > (points[0].y + points[points.length - 1].y) / 2 + 4;            // the line dips here: the symbol goes under it
    svg += element(`e:${k}`, line(points, { end: 'full', corner: 26 }) + (across ? label(laid.x, laid.y + (hollow ? 16 : -6), e.label) : label(laid.x + 6, laid.y + 4, e.label, 'start')));
  });
  notes.forEach((n, k) => {
    const c = g.node(`t${k}`), s = noteShape(n.text);
    box.add(c.x - s.w / 2, c.y - s.h / 2, s.w, s.h);
    svg += element(`t:${k}`, (n.on ? line(g.edge(n.on, `t${k}`, 't').points, { dashed: true }) : '') + s.draw(c.x, c.y));
  });
  nodes.forEach((n, k) => {
    const c = g.node(n.id), s = shapes[k];
    box.add(c.x - s.w / 2, c.y - s.h / 2, s.w, s.h);
    if (n.initial) {
      const from = g.node(`i${n.id}`);
      box.add(from.x, from.y);
      svg += element(`i:${n.id}`, line([from, rim(n.id, from)], { end: 'full' }));
    }
    svg += (n.accepting ? element(`f:${n.id}`, s.ring(c.x, c.y, 4, 'box')) : '') + element(`n:${n.id}`, s.ring(c.x, c.y, 0, 'box') + block(c.x, c.y, s.lines, { size: 14, gap: 17 }));
  });
  return { svg, ...box.get() };
}

const ENDS = {
  inherit: { end: 'triangle' }, realize: { end: 'triangle', dashed: true }, compose: { start: 'diamondfull' }, aggregate: { start: 'diamond' },
  directed: { end: 'open' }, depend: { end: 'open', dashed: true }, include: { end: 'open', dashed: true }, extend: { end: 'open', dashed: true },
  transition: { end: 'open' }, assoc: {},
};

/* The messages of a communication diagram stand one under the other beside their link, each after a
 * small arrow that goes the way of the message. */
const ARROW = 28;
function messageRows(e) {
  const rows = e.messages.map((m) => { const lines = wrap(m.text, 170, 12); return { m, lines, h: Math.max(26, lines.length * 15 + 4) }; });
  return { rows, height: rows.reduce((s, x) => s + x.h, 0) };
}
function drawMessages(e, x, y, way) {
  const { rows, height } = messageRows(e);
  let at = y - height / 2, out = '';
  for (const { m, lines, h } of rows) {
    const cx = x + ARROW / 2 - 3, cy = at + h / 2, u = way(m);
    out += line([{ x: cx - u.x * 11, y: cy - u.y * 11 }, { x: cx + u.x * 11, y: cy + u.y * 11 }], { end: 'open' });
    out += lines.map((l, n) => text(x + ARROW, cy + 4 + (n - (lines.length - 1) / 2) * 15, l, { size: 12, anchor: 'start', cls: 'lab' })).join('');
    at += h;
  }
  return out;
}

function drawGraph(model) {
  const { nodes, edges, groups, notes, type } = model;
  const g = new dagre.graphlib.Graph({ multigraph: true, compound: true });
  const mults = edges.some((e) => e.multFrom || e.multTo || e.roleFrom || e.roleTo);
  // at an end: how many and the role; the qualifier in a small box against the class
  const endText = (e, side) => [e[`mult${side}`], e[`role${side}`]].filter(Boolean).join(' ');
  const qualBox = (q) => ({ w: widthOf(q, 12) + 12, h: 20 });
  const quals = edges.some((e) => e.qualFrom || e.qualTo);
  g.setGraph({ rankdir: 'TB', nodesep: 34, ranksep: (mults ? 62 : 44) + (groups.length ? 26 : 0) + (quals ? 20 : 0), edgesep: 22, marginx: 0, marginy: 0 });
  g.setDefaultEdgeLabel(() => ({}));
  const shapes = new Map();
  groups.forEach((x, k) => { g.setNode(`g${k}`, {}); });
  groups.forEach((x, k) => { if (x.parent >= 0) g.setParent(`g${k}`, `g${x.parent}`); });
  const labels = edges.map((e) => (e.messages ? e.messages.flatMap((m) => wrap(m.text, 170, 12)) : e.label ? wrap(e.label, 150, 12) : []));
  for (const n of nodes) {
    const s = nodeShape(n, type);
    shapes.set(n.id, s);
    const self = Math.max(0, ...edges.map((e, k) => (e.from === n.id && e.to === n.id ? Math.max(36 + (e.messages ? ARROW : 0) + widest(labels[k], 12), 12 + widthOf(endText(e, 'From'), 12), 12 + widthOf(endText(e, 'To'), 12)) + (e.qualFrom || e.qualTo ? qualBox(e.qualFrom || e.qualTo).w : 0) : 0)));
    g.setNode(n.id, { width: s.w + 2 * self, height: s.h });
    if (n.group >= 0) g.setParent(n.id, `g${n.group}`);
  }
  notes.forEach((n, k) => { const s = noteShape(n.text); shapes.set(`t${k}`, s); g.setNode(`t${k}`, { width: s.w, height: s.h }); });

  // dagre links nodes only: a frame is linked through one of its nodes, and the line cut at the frame
  const within = (n, k) => { for (let x = n.group; x >= 0; x = groups[x].parent) if (x === k) return true; return false; };
  const inside = (id, leaving) => {
    if (!String(id).startsWith('g')) return id;
    const k = Number(id.slice(1));
    const mine = nodes.filter((n) => within(n, k));
    if (!mine.length) return null;
    const pick = leaving ? mine[mine.length - 1] : mine.find((n) => n.kind === 'initial') || mine[0];
    return pick.id;
  };
  const size = (k) => (edges[k].messages ? { width: ARROW + widest(labels[k], 12) + 6, height: messageRows(edges[k]).height + 4, labelpos: 'r', labeloffset: 4 } : labels[k].length ? { width: widest(labels[k], 12) + 10, height: labels[k].length * 15 + 4, labelpos: 'c' } : {});
  // an association that has a class of its own passes through a point, where the dashed line starts
  const joints = new Map();
  associationLinks(edges).forEach(({ on }, k) => {
    if (on >= 0) { joints.set(on, k); g.setNode(`j${on}`, { width: 2, height: 2 }); }
  });
  const up = (e) => e.kind === 'inherit' || e.kind === 'realize';         // the parent is drawn above
  const ends = edges.map((e) => [inside(e.from, true), inside(e.to, false)]);
  edges.forEach((e, k) => {
    if (e.kind === 'assocclass') {
      const on = [...joints].find(([, x]) => x === k);
      if (on) g.setEdge(`j${on[0]}`, e.to, {}, `e${k}`);
      else for (const x of e.pair) g.setEdge(x, e.to, {}, `e${k}${x}`);
      return;
    }
    const [a, b] = ends[k];
    if (a === null || b === null) return;
    if (joints.has(k)) { g.setEdge(a, `j${k}`, size(k), `e${k}a`); g.setEdge(`j${k}`, b, {}, `e${k}b`); return; }
    if (a === b) return;
    if (up(e)) g.setEdge(b, a, { ...size(k), weight: 3 }, `e${k}`); else g.setEdge(a, b, size(k), `e${k}`);
  });
  notes.forEach((n, k) => { const on = n.on && inside(n.on, true); if (on) g.setEdge(on, `t${k}`, {}, `t${k}`); });
  dagre.layout(g);

  const frames = groups.map((x, k) => {
    const c = g.node(`g${k}`);
    const top = 22 + (x.fields ? x.fields.length * 16 : 0);
    return c && c.width ? { x: c.x - c.width / 2 - 4, y: c.y - c.height / 2 - top, w: Math.max(c.width + 8, widthOf(x.label, 13, true) + 28), h: c.height + top + 6 } : null;
  });
  const box = bounds();
  let svg = '';
  groups.forEach((x, k) => {
    const f = frames[k];
    if (!f) return;
    box.add(f.x, f.y, f.w, f.h);
    svg += element(`g:${k}`, rect(f.x, f.y, f.w, f.h, { r: x.kind === 'state' ? 14 : 0, cls: 'frame' })
      + text(f.x + (x.kind === 'state' ? f.w / 2 : 10), f.y + 18, x.label, { anchor: x.kind === 'state' ? 'middle' : 'start', cls: 'b' })
      + (x.fields || []).map((m, n) => text(f.x + 12, f.y + 34 + n * 16, m.text, { size: 12, anchor: 'start' })).join('')
      + (x.kind === 'state' ? segment(f.x, f.y + 26 + (x.fields ? x.fields.length * 16 : 0), f.x + f.w, f.y + 26 + (x.fields ? x.fields.length * 16 : 0)) : ''));
  });
  const cut = (points, id, atEnd) => {                                    // stop the line at a frame's border
    if (!String(id).startsWith('g')) return points;
    const f = frames[Number(id.slice(1))];
    if (!f) return points;
    const p = atEnd ? [...points] : [...points].reverse();
    const isIn = (q) => q.x > f.x && q.x < f.x + f.w && q.y > f.y && q.y < f.y + f.h;
    let k = p.findIndex(isIn);
    if (k <= 0) return points;
    let out = p[k - 1], inn = p[k];
    for (let n = 0; n < 20; n++) { const mid = { x: (out.x + inn.x) / 2, y: (out.y + inn.y) / 2 }; if (isIn(mid)) inn = mid; else out = mid; }
    const kept = [...p.slice(0, k), out];
    return atEnd ? kept : kept.reverse();
  };
  let links = '';
  const texts = [];                                                      // where the ends of links are written: never one on another
  const taken = (r) => texts.some((o) => r.x < o.x + o.w + 3 && o.x < r.x + r.w + 3 && r.y < o.y + o.h && o.y < r.y + r.h);
  const lines = edges.map((e, k) => {
    const [a, b] = ends[k] || [];
    if (e.kind === 'assocclass' || a === null || b === null || a === b) return [];
    if (joints.has(k)) return [...g.edge(a, `j${k}`, `e${k}a`).points, ...g.edge(`j${k}`, b, `e${k}b`).points];
    return (up(e) ? g.edge(b, a, `e${k}`) : g.edge(a, b, `e${k}`)).points;
  });
  /** The qualifier at the start of `p`, a box against the class `id`: its drawing, and the line that is left. */
  const qualify = (p, id, q) => {
    const b = boxesAt.find((o) => o.id === id);
    if (!q || !b) return { p, svg: '' };
    const { w, h } = qualBox(q), [o] = p;
    const flat = o.y > b.y + 1 && o.y < b.y + b.h - 1, way = flat ? (o.x > b.x + b.w / 2 ? 1 : -1) : o.y > b.y + b.h / 2 ? 1 : -1;
    const x = flat ? (way > 0 ? b.x + b.w : b.x - w) : Math.max(b.x, Math.min(b.x + b.w - w, o.x - w / 2)), y = flat ? o.y - h / 2 : way > 0 ? b.y + b.h : b.y - h;
    const edge = flat ? { x: way > 0 ? x + w : x, y: o.y } : { x: Math.max(x + 2, Math.min(x + w - 2, o.x)), y: way > 0 ? y + h : y };
    let k = 1;                                                           // the points that the box covers are left out
    while (k < p.length - 1 && (flat ? (p[k].x - edge.x) * way <= 4 : (p[k].y - edge.y) * way <= 4)) k++;
    box.add(x, y, w, h);
    return { p: [edge, ...p.slice(k)], svg: rect(x, y, w, h, { cls: 'box' }) + text(x + w / 2, y + 14, q, { size: 12 }) };
  };
  const boxesAt = nodes.map((n) => { const c = g.node(n.id), s = shapes.get(n.id); return { id: n.id, x: c.x - s.w / 2, y: c.y - s.h / 2, w: s.w, h: s.h }; });
  const free = (points, except) => points.slice(1).every((q, n) => boxesAt.every((b) => b.id === except || !crosses(points[n], q, b)));
  edges.forEach((e, k) => {
    let points, at = null;
    if (e.kind === 'assocclass') {
      const on = [...joints].find(([, x]) => x === k);
      let paths = null;
      if (on) {
        // the shortest way that crosses no box
        const j = g.node(`j${on[0]}`), b = boxesAt[Number(e.to)], c = { x: b.x + b.w / 2, y: b.y + b.h / 2 };
        const side = { x: c.x > j.x ? b.x : b.x + b.w, y: c.y }, top = { x: c.x, y: c.y > j.y ? b.y : b.y + b.h };
        const from = { x: j.x, y: j.y }, laid = g.edge(`j${on[0]}`, e.to, `e${k}`).points;
        const ways = [[from, { x: c.x, y: j.y }, top], [from, side], [from, top], [from, ...laid.slice(1)], [from, { x: j.x + (c.x > j.x ? 14 : -14), y: j.y }, { x: j.x + (c.x > j.x ? 14 : -14), y: c.y }, side]];
        paths = [ways.find((p) => free(p, e.to)) || ways[3]];
      } else paths = e.pair.map((x) => g.edge(x, e.to, `e${k}${x}`).points);
      paths.flat().forEach((q) => box.add(q.x, q.y));
      links += element(`e:${k}`, paths.map((p) => line(p, { dashed: true })).join(''));
      return;
    }
    const [a, b] = ends[k];
    if (a === null || b === null) return;
    if (a === b) {                                                         // from a box to itself: a loop on its right
      const c = boxesAt[Number(a)], x = c.x + c.w, y = c.y + c.h / 2, d = Math.min(12, c.h / 3);
      const lines = labels[k], w = widest(lines, 12) + (e.messages ? ARROW : 0);
      const from = qualify([{ x, y: y - d }, { x: x + 24, y: y - d }], a, e.qualFrom), to = qualify([{ x, y: y + d }, { x: x + 24, y: y + d }], a, e.qualTo);
      const wide = Math.max(0, ...[e.qualFrom, e.qualTo].filter(Boolean).map((q) => qualBox(q).w)), one = endText(e, 'From'), two = endText(e, 'To');
      const loop = [from.p[0], { x: x + 24 + wide, y: y - d }, { x: x + 24 + wide, y: y + d }, to.p[0]];
      links += element(`e:${k}`, from.svg + to.svg + line(loop, ENDS[e.kind] || {}) + (e.messages ? drawMessages(e, x + 30, y, () => ({ x: 0, y: 1 })) : '') + (e.messages ? [] : lines).map((l, n) => text(x + 30 + wide, y + 4 + (n - (lines.length - 1) / 2) * 15, l, { size: 12, anchor: 'start', cls: 'lab' })).join('')
        + (one ? text(x + 5 + wide, y - d - 5, one, { size: 12, anchor: 'start', cls: 'lab' }) : '') + (two ? text(x + 5 + wide, y + d + 14, two, { size: 12, anchor: 'start', cls: 'lab' }) : ''));
      box.add(x, y - d - 16, wide + Math.max(34 + w, 5 + widthOf(one, 12), 5 + widthOf(two, 12)), 2 * d + 32);
      if (e.messages) box.add(x, y - messageRows(e).height / 2, 34 + w, messageRows(e).height);
      return;
    }
    if (joints.has(k)) {
      const one = g.edge(a, `j${k}`, `e${k}a`), two = g.edge(`j${k}`, b, `e${k}b`), j = g.node(`j${k}`);
      points = [...one.points.slice(0, -1), { x: j.x, y: j.y }, ...two.points.slice(1)];
      at = one;
    } else if (up(e)) { at = g.edge(b, a, `e${k}`); points = [...at.points].reverse(); } else { at = g.edge(a, b, `e${k}`); points = at.points; }
    if (e.messages && at.x !== undefined && points.length > 2) {           // straight beside its messages: it never crosses an arrow
      const n = points.slice(1, -1).reduce((best, q, i) => (Math.abs(q.y - at.y) < Math.abs(points[best].y - at.y) ? i + 1 : best), 1);
      const { x } = points[n], half = Math.sign(points[points.length - 1].y - points[0].y) * messageRows(e).height / 2;
      points = [...points.slice(0, n), { x, y: at.y - half }, { x, y: at.y + half }, ...points.slice(n + 1)];
    }
    const whole = points;
    points = cut(cut(points, e.from, false), e.to, true);
    const bare = points;
    const first = qualify(points, e.from, e.qualFrom);
    const last = qualify([...first.p].reverse(), e.to, e.qualTo);
    points = [...last.p].reverse();
    points.forEach((q) => box.add(q.x, q.y));
    let inner = first.svg + last.svg + line(points, ENDS[e.kind] || {});
    if (e.messages) {
      const c = at.x !== undefined ? at : along(points, 0.5), w = ARROW + widest(labels[k], 12), h = messageRows(e).height;
      const p = points[0], q = points[points.length - 1], len = Math.hypot(q.x - p.x, q.y - p.y) || 1, u = { x: (q.x - p.x) / len, y: (q.y - p.y) / len };
      inner += drawMessages(e, c.x - w / 2, c.y, (m) => (m.from === e.from ? u : { x: -u.x, y: -u.y }));
      box.add(c.x - w / 2, c.y - h / 2, w, h);
    } else if (labels[k].length) {
      const c = at.x !== undefined && bare === whole ? { x: at.x, y: at.y } : along(points, 0.5);
      inner += block(c.x, c.y, labels[k], { size: 12, gap: 15, cls: 'lab' });
      box.add(c.x - widest(labels[k], 12) / 2, c.y - labels[k].length * 8, widest(labels[k], 12), labels[k].length * 16);
    }
    for (const [m, p, gap, id] of [[endText(e, 'From'), points, e.kind === 'compose' || e.kind === 'aggregate' ? 28 : 14, e.from], [endText(e, 'To'), [...points].reverse(), e.kind === 'directed' ? 18 : 14, e.to]]) {
      if (!m) continue;
      const len = p.slice(1).reduce((s, q, n) => s + Math.hypot(q.x - p[n].x, q.y - p[n].y), 0) || 1;
      // beside the line, on the side it leans away from
      const b = boxesAt.find((o) => o.id === id);
      const flat = !!b && p[0].y > b.y + 1 && p[0].y < b.y + b.h - 1;             // the line leaves the box by its side
      const lean = flat ? p[1].x > p[0].x : p[1].x <= p[0].x + 1, wide = widthOf(m, 12);
      const spot = (more, right) => {
        const q = along(p, Math.min(0.45, (gap + more) / len));
        const x = flat ? p[0].x + (right ? 7 : -7) + (gap > 20 ? (right ? 20 : -20) : 0) : q.x + (right ? 6 : -6);
        const y = flat ? Math.min(p[0].y, q.y) - 8 - more : q.y + (p[1].y < p[0].y ? 0 : 8);
        return { right, tx: x, ty: y, x: right ? x : x - wide, y: y - 12, w: wide, h: 16 };
      };
      const spots = [0, 16, 32].flatMap((more) => (flat ? [spot(more, lean)] : [spot(more, lean), spot(more, !lean)]));
      const at = spots.find((r) => !taken(r) && !lines.some((x, n) => n !== k && x.slice(1).some((o, i) => crosses(x[i], o, r)))) || spots.find((r) => !taken(r)) || spots[0];
      texts.push(at);
      inner += text(at.tx, at.ty, m, { size: 12, anchor: at.right ? 'start' : 'end', cls: 'lab' });
      box.add(at.x, at.y, at.w, at.h);
    }
    links += element(`e:${k}`, inner);
  });
  notes.forEach((n, k) => {
    const c = g.node(`t${k}`), s = shapes.get(`t${k}`), on = n.on && inside(n.on, true);
    box.add(c.x - s.w / 2, c.y - s.h / 2, s.w, s.h);
    links += element(`t:${k}`, (on ? line(g.edge(on, `t${k}`, `t${k}`).points, { dashed: true }) : '') + s.draw(c.x, c.y));
  });
  let boxes = '';
  for (const n of nodes) {
    const c = g.node(n.id), s = shapes.get(n.id);
    box.add(c.x - s.w / 2, c.y - s.h / 2, s.w, s.h);
    boxes += element(`n:${n.id}`, s.draw(c.x, c.y));
  }
  return { svg: svg + links + boxes, ...box.get() };
}

/** Whether a segment passes through a box (its border doesn't count). */
function crosses(p, q, b) {
  let t0 = 0, t1 = 1;
  for (const [from, d, lo, hi] of [[p.x, q.x - p.x, b.x + 2, b.x + b.w - 2], [p.y, q.y - p.y, b.y + 2, b.y + b.h - 2]]) {
    if (Math.abs(d) < 1e-6) { if (from <= lo || from >= hi) return false; continue; }
    const a = (lo - from) / d, c = (hi - from) / d;
    t0 = Math.max(t0, Math.min(a, c)); t1 = Math.min(t1, Math.max(a, c));
  }
  return t0 < t1;
}

function bounds() {
  let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
  return {
    add(x, y, w = 0, h = 0) { x1 = Math.min(x1, x); y1 = Math.min(y1, y); x2 = Math.max(x2, x + w); y2 = Math.max(y2, y + h); },
    get: () => ({ x1, y1, x2, y2 }),
  };
}

/* ───────────────────────────────────── use cases ───────────────────────────────────── */

/**
 * Actors on both sides of the system. Each use case has a row of its own, and a column by how far
 * it is from the actors (what it includes, what extends it): a line that follows its own row, then
 * the space between two columns, never crosses an oval.
 */
function drawUseCases(model) {
  const { nodes, edges, groups, notes } = model;
  const by = (id) => nodes[Number(id)];
  const isCase = (id) => !String(id).startsWith('g') && by(id).kind !== 'actor';
  const cases = nodes.filter((n) => n.kind !== 'actor');
  const actors = nodes.filter((n) => n.kind === 'actor');
  const sides = actorSides(model);
  // the shallow and the deep end of each link between two cases
  const pairs = edges.map((e, k) => ({ e, k })).filter(({ e }) => e.kind !== 'assocclass' && e.from !== e.to && isCase(e.from) && isCase(e.to))
    .map(({ e, k }) => (e.kind === 'extend' || e.kind === 'inherit' ? { k, near: e.to, far: e.from } : { k, near: e.from, far: e.to }));
  const depth = new Map(cases.map((n) => [n.id, 0]));
  for (let round = 0; round < Math.min(cases.length, 5); round++) {
    for (const { near, far } of pairs) if (depth.get(far) < depth.get(near) + 1 && depth.get(near) < 4) depth.set(far, depth.get(near) + 1);
  }
  // actors: a parent right above its children
  const parentOf = new Map(edges.filter((e) => e.kind === 'inherit' && !isCase(e.from) && !isCase(e.to) && !String(e.from + e.to).includes('g')).map((e) => [e.from, e.to]));
  const family = [];
  const addActor = (a) => { if (family.includes(a)) return; family.push(a); for (const b of actors) if (parentOf.get(b.id) === a.id) addActor(b); };
  for (const a of actors) if (!parentOf.has(a.id)) addActor(a);
  for (const a of actors) addActor(a);
  const casesOf = (a) => edges.filter((e) => e.kind !== 'inherit' && (e.from === a.id || e.to === a.id)).map((e) => (e.from === a.id ? e.to : e.from)).filter(isCase);
  // rows: the cases of each actor, each followed by what hangs from it
  const rows = [];
  const addCase = (id) => { if (rows.includes(id)) return; rows.push(id); for (const p of pairs) if (p.near === id && !pairs.some((q) => q.far === p.far && q.near !== id && !rows.includes(q.near))) addCase(p.far); };
  for (const side of ['left', 'right']) for (const a of family) if (sides.get(a.id) === side) for (const id of casesOf(a)) if (side === 'left' || depth.get(id) === 0) addCase(id);
  for (const n of cases) if (depth.get(n.id) === 0) addCase(n.id);
  for (const n of cases) addCase(n.id);
  // the cases of a same frame together
  const chain = (id) => { const out = []; for (let k = by(id).group; k >= 0; k = groups[k].parent) out.unshift(k); return out; };
  const order = [];
  const together = (list, level) => {
    const seen = new Set();
    for (const id of list) {
      const k = chain(id)[level];
      if (k === undefined) { order.push(id); continue; }
      if (seen.has(k)) continue;
      seen.add(k);
      together(list.filter((x) => chain(x)[level] === k), level + 1);
    }
  };
  together(rows, 0);

  const ovals = new Map(cases.map((n) => [n.id, oval(n)]));
  const columns = Math.max(0, ...depth.values()) + 1;
  const gutter = 104;
  const left = family.filter((a) => sides.get(a.id) === 'left'), right = family.filter((a) => sides.get(a.id) === 'right');
  const figure = (a) => nodeShape(a, 'usecase');
  const leftW = Math.max(0, ...left.map((a) => figure(a).w)), rightW = Math.max(0, ...right.map((a) => figure(a).w));
  const x0 = left.length ? leftW + (parentOf.size ? 90 : 62) : 0;        // the system's left border
  const colX = [], colW = [];
  let x = x0 + 26;
  for (let c = 0; c < columns; c++) {
    colX.push(x);
    colW.push(Math.max(0, ...cases.filter((n) => depth.get(n.id) === c).map((n) => ovals.get(n.id).w)));
    x += colW[c] + gutter;
  }
  const x1 = Math.max(x - gutter + 26, x0 + Math.max(0, ...groups.map((g) => widthOf(g.label, 14, true))) + 40);
  // y of each row, with room for the names of the frames
  const at = new Map();
  const spans = groups.map(() => null);
  let y = 0, opened = [];
  for (const id of order) {
    const mine = chain(id);
    let common = 0;
    while (common < opened.length && opened[common] === mine[common]) common++;
    y += (opened.length - common) * 14;
    for (const k of mine.slice(common)) { spans[k] = { top: y, bottom: y, level: mine.indexOf(k) }; y += 34; }
    opened = mine;
    const o = ovals.get(id);
    at.set(id, { x: colX[depth.get(id)] + o.w / 2, y: y + o.h / 2, w: o.w, h: o.h });
    y += o.h + 20;
    for (const k of mine) spans[k].bottom = y;
  }
  const height = y;
  const box = bounds();
  let svg = '';
  groups.forEach((g, k) => {
    const s = spans[k];
    if (!s) return;
    const inset = s.level * 9, inner = Math.max(0, ...groups.map((o, n) => (n !== k && spans[n] && spans[n].top > s.top && spans[n].bottom <= s.bottom ? 1 : 0))) * 6;
    box.add(x0 + inset, s.top, x1 - x0 - 2 * inset, s.bottom - s.top + inner);
    svg += element(`g:${k}`, rect(x0 + inset, s.top, x1 - x0 - 2 * inset, s.bottom - s.top + inner, { cls: 'frame' }) + text((x0 + x1) / 2, s.top + 21, g.label, { size: 14, cls: 'b' }));
  });
  // each actor beside its use cases, without overlapping
  const place = (list, cx) => {
    const sizes = list.map(figure);
    const wish = list.map((a, k) => { const c = casesOf(a).map((id) => at.get(id).y); return (c.length ? c.reduce((s, v) => s + v, 0) / c.length : null) ?? (k ? null : height / 2); });
    if (cx > x0) { const o = list.map((a, k) => k).sort((p, q) => (wish[p] ?? 0) - (wish[q] ?? 0)); return stack(o.map((k) => list[k]), o.map((k) => sizes[k]), o.map((k) => wish[k]), cx); }
    return stack(list, sizes, wish, cx);
  };
  const stack = (list, sizes, wish, cx) => {
    const ys = [];
    list.forEach((a, k) => { const least = k ? ys[k - 1] + sizes[k - 1].h / 2 + sizes[k].h / 2 + (parentOf.has(a.id) ? 46 : 26) : -Infinity; ys.push(Math.max(least, wish[k] ?? least)); });
    // push back up what went below the last row
    const over = list.length ? ys[ys.length - 1] + sizes[sizes.length - 1].h / 2 - Math.max(height, sizes.reduce((s, z) => s + z.h + 30, -30)) : 0;
    if (over > 0) { let low = Infinity; for (let k = ys.length - 1; k >= 0; k--) { ys[k] = Math.min(ys[k], low === Infinity ? ys[k] - over : low - sizes[k].h / 2); low = ys[k] - sizes[k].h / 2 - 30; } }
    list.forEach((a, k) => at.set(a.id, { x: cx, y: ys[k], w: sizes[k].w, h: sizes[k].h, s: sizes[k] }));
  };
  place(left, leftW / 2);
  place(right, x1 + 62 + rightW / 2);

  let links = '';
  let detours = 0;
  const colOf = (id) => depth.get(id);
  // several arrows on the same side of an oval: each its own point
  const slots = new Map();
  for (const { k, near, far } of pairs) {
    if (colOf(near) === colOf(far)) continue;
    for (const [id, other, side] of [[near, far, 1], [far, near, -1]]) { const key = `${id}${side}`; if (!slots.has(key)) slots.set(key, []); slots.get(key).push({ k, y: at.get(other).y }); }
  }
  for (const s of slots.values()) s.sort((a, b) => a.y - b.y);
  const spot = (id, side, k) => {
    const o = at.get(id), s = slots.get(`${id}${side}`) || [], n = s.findIndex((x) => x.k === k);
    const dy = s.length > 1 ? (n - (s.length - 1) / 2) * Math.min(13, o.h * 0.6 / (s.length - 1)) : 0;
    return { x: o.x + side * o.w / 2 * Math.sqrt(1 - (dy / (o.h / 2)) ** 2), y: o.y + dy };
  };
  edges.forEach((e, k) => {
    const A = at.get(e.from), B = at.get(e.to);
    if (!A || !B) return;
    const style = ENDS[e.kind] || {};
    let points, where = null;
    const caseA = isCase(e.from), caseB = isCase(e.to);
    if (caseA && caseB && e.from !== e.to) {
      const near = colOf(e.from) <= colOf(e.to) ? e.from : e.to, far = near === e.from ? e.to : e.from;
      const N = at.get(near), F = at.get(far);
      if (colOf(near) === colOf(far)) {
        const out = colX[colOf(near)] + colW[colOf(near)] + 24;
        points = [{ x: N.x + N.w / 2, y: N.y }, { x: out, y: N.y }, { x: out, y: F.y }, { x: F.x + F.w / 2, y: F.y }];
        where = { x: out, y: (N.y + F.y) / 2 };
      } else {
        const c = colOf(far);
        const n = spot(near, 1, k), q = spot(far, -1, k), p = { x: Math.max(n.x, colX[c - 1] + colW[c - 1]), y: n.y };
        points = [n, p, q];
        where = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 };
      }
      if (near !== e.from) points.reverse();
    } else if (caseA !== caseB) {
      const actor = caseA ? e.to : e.from, use = caseA ? e.from : e.to;
      const P = at.get(actor), C = at.get(use);
      const isLeft = sides.get(actor) !== 'right';
      const from = { x: P.x + (isLeft ? 1 : -1) * 17, y: P.y - P.h / 2 + 20 };
      // several actors for the same use case: each line at its own height
      const others = edges.map((o, n) => ({ o, n })).filter(({ o }) => o.kind !== 'inherit' && [o.from, o.to].includes(use) && [o.from, o.to].some((i) => i !== use && at.get(i) && !isCase(i) && (sides.get(i) !== 'right') === isLeft))
        .sort((p, q) => at.get(p.o.from === use ? p.o.to : p.o.from).y - at.get(q.o.from === use ? q.o.to : q.o.from).y);
      const dy = (others.findIndex(({ n }) => n === k) - (others.length - 1) / 2) * Math.min(12, C.h * 0.6 / Math.max(1, others.length - 1));
      const tip = { x: C.x - (isLeft ? 1 : -1) * C.w / 2 * Math.sqrt(1 - (dy / (C.h / 2)) ** 2), y: C.y + dy };
      points = [from, { x: isLeft ? colX[0] : colX[columns - 1] + colW[columns - 1], y: tip.y }, tip];
      if (caseA) points.reverse();
    } else {
      const same = sides.get(e.from) === sides.get(e.to);
      const upper = A.y < B.y ? A : B, lower = A.y < B.y ? B : A;
      const list = sides.get(e.from) === 'left' ? left : right;
      const next = same && Math.abs(list.findIndex((a) => a.id === e.from) - list.findIndex((a) => a.id === e.to)) === 1;
      if (next) points = [{ x: upper.x, y: upper.y + upper.h / 2 + 2 }, { x: lower.x, y: lower.y - lower.h / 2 - 2 }];
      else if (same) {
        const dir = sides.get(e.from) === 'left' ? -1 : 1, far = upper.x + dir * (Math.max(leftW, rightW) / 2 + 14 + 12 * detours++);
        points = [{ x: upper.x + dir * 17, y: upper.y - upper.h / 2 + 20 }, { x: far, y: upper.y - upper.h / 2 + 20 }, { x: far, y: lower.y - lower.h / 2 + 20 }, { x: lower.x + dir * 17, y: lower.y - lower.h / 2 + 20 }];
      } else points = [{ x: upper.x, y: upper.y }, { x: lower.x, y: lower.y }];
      if (upper !== A) points.reverse();
    }
    points.forEach((q) => box.add(q.x, q.y));
    let inner = line(points, { ...style, corner: 3 });
    const words = e.kind === 'include' ? ['«include»'] : e.kind === 'extend' ? ['«extend»', ...(e.label ? wrap(e.label, 110, 12) : [])] : e.label ? wrap(e.label, 110, 12) : [];
    if (words.length) {
      const c = where || along(points, 0.5);
      inner += block(c.x, c.y - (words.length > 1 ? 0 : 7), words, { size: 12, gap: 14, cls: 'lab' });
    }
    links += element(`e:${k}`, inner);
  });
  let boxes = '';
  for (const n of nodes) {
    const c = at.get(n.id), s = n.kind === 'actor' ? c.s : ovals.get(n.id);
    box.add(c.x - s.w / 2, c.y - s.h / 2, s.w, s.h);
    boxes += element(`n:${n.id}`, s.draw(c.x, c.y));
  }
  let nx = x0;
  notes.forEach((n, k) => {
    const s = noteShape(n.text), cx = nx + s.w / 2, cy = height + 40 + s.h / 2, on = n.on && at.get(n.on);
    links += element(`t:${k}`, (on ? line([{ x: cx, y: cy - s.h / 2 }, { x: on.x, y: on.y + on.h / 2 }], { dashed: true }) : '') + s.draw(cx, cy));
    box.add(nx, cy - s.h / 2, s.w, s.h);
    nx += s.w + 20;
  });
  return { svg: svg + boxes + links, ...box.get() };
}

/* ───────────────────────────────────── sequence ───────────────────────────────────── */

function drawSequence(model) {
  const { heads, events } = model;
  const boxes = heads.map((h) => {
    if (h.kind === 'actor') return { ...nodeShape({ kind: 'actor', label: h.label, stereo: h.stereo }), actor: true };
    const lines = wrap(h.label, 120, 13, true);
    const stereo = h.stereo ? `«${h.stereo}»` : '', over = stereo ? 15 : 0;
    const w = Math.max(64, widest(lines, 13, true) + 20, widthOf(stereo, 12) + 20), h2 = lines.length * 17 + 14 + over;
    return { w, h: h2, draw: (x, y) => rect(x - w / 2, y - h2 / 2, w, h2) + (stereo ? text(x, y - h2 / 2 + 17, stereo, { size: 12 }) : '') + block(x, y + over / 2, lines, { cls: 'b' }) };
  });
  const words = events.map((e) => (e.t === 'message' ? (e.text ? wrap(e.text, 190, 12) : []) : e.t === 'note' ? [] : []));
  // room between the lifelines: what is written on the arrows
  const gaps = heads.slice(1).map((h, k) => Math.max(70, (boxes[k].w + boxes[k + 1].w) / 2 + 18));
  let tail = 20;
  events.forEach((e, k) => {
    if (e.t === 'note') { const w = noteShape(e.text).w + 24; if (e.at < gaps.length) gaps[e.at] = Math.max(gaps[e.at], w); else tail = Math.max(tail, w); return; }
    if (e.t !== 'message') return;
    const w = widest(words[k], 12) + 26;
    if (e.from === e.to) { if (e.from < gaps.length) gaps[e.from] = Math.max(gaps[e.from], w + 34); else tail = Math.max(tail, w + 34); return; }
    const [a, b] = [Math.min(e.from, e.to), Math.max(e.from, e.to)];
    const extra = e.kind === 'create' ? boxes[e.to].w / 2 : 0;
    const have = gaps.slice(a, b).reduce((s, g) => s + g, 0);
    if (have < w + extra) for (let n = a; n < b; n++) gaps[n] += (w + extra - have) / (b - a);
  });
  const cx = [boxes[0].w / 2];
  gaps.forEach((g, k) => cx.push(cx[k] + g));
  const top = Math.max(...boxes.filter((_, k) => heads[k].created < 0).map((b) => b.h), 30);
  const lifeTop = heads.map(() => top + 4);
  const lifeEnd = heads.map(() => null);
  let y = top + 16;
  const parts = [];                                                    // drawings in order, kept apart by key
  const bars = [], active = heads.map(() => []);
  const offset = (k) => (active[k].length ? 5 * active[k].length : 0);
  const frames = [];
  let created = '';
  const box = bounds();
  const touch = (...cols) => { for (const f of frames) for (const c of cols) { f.a = Math.min(f.a, c); f.b = Math.max(f.b, c); } };
  events.forEach((e, k) => {
    const key = `m:${k}`;
    if (e.t === 'message') {
      const lines = words[k];
      y += 14 + lines.length * 15;
      touch(e.from, e.to);
      const block_ = (x, anchor) => lines.map((l, n) => text(x, y - 6 - (lines.length - 1 - n) * 15, l, { size: 12, anchor, cls: 'lab' })).join('');
      const x1 = cx[e.from], x2 = cx[e.to];
      // what comes right after tells whether the arrow lands on a new bar
      const lands = events[k + 1] && events[k + 1].t === 'activate' && events[k + 1].at === e.to ? 5 : 0;
      if (e.from === e.to && !e.found) {
        const o = offset(e.from);
        parts.push(element(key, line([{ x: x1 + o, y }, { x: x1 + o + 30, y }, { x: x1 + Math.max(o, lands), y: y + 18 }].flatMap((p, n) => (n === 1 ? [p, { x: p.x, y: p.y + 18 }] : [p])), { end: e.kind === 'async' ? 'open' : 'full', dashed: e.kind === 'reply', corner: 3 })
          + lines.map((l, n) => text(x1 + o + 36, y + 13 - (lines.length - 1) * 7 + n * 15, l, { size: 12, anchor: 'start', cls: 'lab' })).join('')));
        box.add(x1 + 36, y - 10, widest(lines, 12), 30);
        y += 22;
      } else if (e.kind === 'create') {
        const b = boxes[e.to];
        y = Math.max(y, y - 0);
        const dir = x2 > x1 ? 1 : -1;
        y += Math.max(0, b.h / 2 - 14);
        parts.push(element(key, line([{ x: x1 + dir * offset(e.from), y }, { x: x2 - dir * b.w / 2, y }], { end: 'open', dashed: true }) + block_((x1 + x2 - dir * b.w / 2) / 2, 'middle')));
        parts.push(element(key, b.draw(x2, y)));
        for (const f of frames) f.edge = Math.max(f.edge || 0, x2 + b.w / 2 + 12);
        box.add(x2 - b.w / 2, y - b.h / 2, b.w, b.h);
        lifeTop[e.to] = y + b.h / 2 + (b.actor ? 4 : 0);
        y += b.h / 2;
      } else {
        const dir = e.found ? 1 : x2 > x1 ? 1 : -1;
        const a = e.found ? { x: x2 - 60, y } : { x: x1 + dir * offset(e.from) * (dir > 0 ? 1 : active[e.from].length ? 1 : 0), y };
        const b = { x: x2 - dir * Math.max(offset(e.to), lands), y };
        parts.push(element(key, line([a, b], { end: e.kind === 'reply' || e.kind === 'async' ? 'open' : 'full', dashed: e.kind === 'reply' }) + block_((a.x + b.x) / 2, 'middle')));
        box.add(Math.min(a.x, b.x), y);
      }
      y += 8;
    } else if (e.t === 'activate') active[e.at].push(y - 8);
    else if (e.t === 'deactivate') {
      const from = active[e.at].pop();
      if (from !== undefined) bars.push({ at: e.at, from, to: y - 8, level: active[e.at].length });
    } else if (e.t === 'destroy') {
      y += 14;
      while (active[e.at].length) bars.push({ at: e.at, from: active[e.at].pop(), to: y - 8, level: active[e.at].length });
      const c = cx[e.at];
      parts.push(element(key, `<path d="M${r1(c - 9)} ${r1(y - 9)}L${r1(c + 9)} ${r1(y + 9)}M${r1(c + 9)} ${r1(y - 9)}L${r1(c - 9)} ${r1(y + 9)}" class="ln thick"/>`));
      lifeEnd[e.at] = y;
      y += 14;
    } else if (e.t === 'open') {
      y += 12;
      frames.push({ key, topIndex: k, op: e.op, top: y, a: Infinity, b: -Infinity, guard: e.guard, depth: frames.length, cuts: [], w: widthOf(e.op, 12, true) + 22 });
      const g = widthOf(e.guard, 12);
      const f = frames[frames.length - 1];
      f.least = f.w + 12 + g + 10;
      y += 22;
    } else if (e.t === 'else') {
      const f = frames[frames.length - 1];
      y += 12;
      if (f) { f.cuts.push({ key, y, guard: e.guard }); f.least = Math.max(f.least, widthOf(e.guard, 12) + 24); }
      y += e.guard ? 18 : 6;
    } else if (e.t === 'close') {
      const f = frames.pop();
      y += 12;
      if (f) {
        const first = f.a === Infinity ? 0 : f.a, last = f.a === Infinity ? heads.length - 1 : f.b;
        const pad = 34 - Math.min(f.depth, 3) * 7;
        const x = cx[first] - pad;
        let right = Math.max(cx[last] + pad, f.edge || 0);
        // the text of a message to itself stays inside
        events.forEach((m, n) => { if (m.t === 'message' && m.from === m.to && m.from === last && n < k && n > f.topIndex) right = Math.max(right, cx[last] + 44 + widest(words[n], 12)); });
        const w = Math.max(right - x, f.least);
        parts.unshift(element(f.key, rect(x, f.top, w, y - f.top, { cls: 'frame' })));
        parts.push(element(f.key, `<path d="M${r1(x)} ${r1(f.top)}H${r1(x + f.w)}V${r1(f.top + 11)}L${r1(x + f.w - 9)} ${r1(f.top + 19)}H${r1(x)}Z" class="box"/>${text(x + 8, f.top + 14, f.op, { size: 12, anchor: 'start', cls: 'b' })}`
          + (f.guard ? text(x + f.w + 10, f.top + 15, f.guard, { size: 12, anchor: 'start', cls: 'lab' }) : '')));
        for (const c of f.cuts) parts.push(element(c.key, segment(x, c.y, x + w, c.y, 'ln dash') + (c.guard ? text(x + 10, c.y + 15, c.guard, { size: 12, anchor: 'start', cls: 'lab' }) : '')));
        box.add(x, f.top, w, y - f.top);
        if (frames.length && f.a !== Infinity) touch(f.a, f.b);
      }
      y += 6;
    } else if (e.t === 'ref') {
      y += 12;
      const a = Math.min(...e.over), b = Math.max(...e.over);
      const lines = wrap(e.text, 220, 12);
      const w = Math.max(cx[b] - cx[a] + 60, widest(lines, 12) + 30, 90), x = (cx[a] + cx[b]) / 2 - w / 2, h = 26 + lines.length * 16;
      touch(a, b);
      parts.push(element(key, rect(x, y, w, h) + `<path d="M${r1(x)} ${r1(y)}H${r1(x + 38)}V${r1(y + 10)}L${r1(x + 30)} ${r1(y + 18)}H${r1(x)}" class="ln"/>${text(x + 8, y + 13, 'ref', { size: 12, anchor: 'start', cls: 'b' })}${block(x + w / 2, y + 18 + lines.length * 8, lines, { size: 12, gap: 16 })}`));
      box.add(x, y, w, h);
      y += h + 8;
    } else if (e.t === 'note') {
      const s = noteShape(e.text);
      y += 10;
      parts.push(element(key, s.draw(cx[e.at] + 14 + s.w / 2, y + s.h / 2)));
      box.add(cx[e.at] + 14, y, s.w, s.h);
      y += s.h + 4;
    }
  });
  y += 16;
  active.forEach((open, k) => { while (open.length) { const from = open.pop(); bars.push({ at: k, from, to: y - 10, level: open.length }); } });
  let lines = '', tops = '';
  heads.forEach((h, k) => {
    const dashed = segment(cx[k], lifeTop[k], cx[k], lifeEnd[k] ?? y, 'ln life');
    const b = boxes[k];
    if (h.created < 0) { tops += b.draw(cx[k], top - b.h / 2); lines += dashed; box.add(cx[k] - b.w / 2, top - b.h, b.w, b.h); } else created += element(`m:${h.created}`, dashed);
    box.add(cx[k], y);
  });
  const barsSvg = bars.sort((a, b) => a.level - b.level).map((b) => rect(cx[b.at] - 5 + b.level * 5, b.from, 10, Math.max(8, b.to - b.from), { cls: 'box' })).join('');
  const framesFirst = parts.filter((p) => /class="frame"/.test(p)).join(''), rest = parts.filter((p) => !/class="frame"/.test(p)).join('');
  return { svg: framesFirst + element('heads', lines + tops) + created + (barsSvg ? element('bars', barsSvg) : '') + rest, ...box.get() };
}

/* ───────────────────────────────────── activity ───────────────────────────────────── */

/**
 * Blocks inside blocks: each takes a width in every swimlane, side by side when its branches run
 * next to each other. The lines follow the edges of these blocks.
 */
function drawActivity(model) {
  const { lanes, shapes, root, arrows } = model;
  const count = Math.max(1, lanes.length);
  const laneOf = (s) => Math.max(0, lanes.indexOf(s.lane));
  const GAP = 34;
  const dims = shapes.map((s) => {
    if (s.kind === 'action') { const l = wrap(s.text, 132); return { w: Math.max(70, widest(l, 13) + 26), h: l.length * 17 + 16, lines: l }; }
    if (s.kind === 'decision') {
      const l = s.text ? wrap(s.text, 92, 12) : [];
      return l.length ? { w: Math.max(80, widest(l, 12) * 1.35 + 44 + l.length * 6), h: 34 + l.length * 20, lines: l } : { w: 28, h: 28, lines: l };
    }
    if (s.kind === 'merge') return { w: 26, h: 26 };
    if (s.kind === 'fork' || s.kind === 'join') return { w: 60, h: 6 };
    return s.kind === 'start' ? { w: 18, h: 18 } : { w: 24, h: 24 };
  });
  const zero = () => new Array(count).fill(0);
  const labelW = (g) => (g ? widthOf(`[${g}]`, 12) : 0);

  // 1. the width each block needs in each lane
  const measureList = (list) => {
    const w = zero();
    for (const b of list) measureBlock(b).forEach((v, l) => { w[l] = Math.max(w[l], v); });
    return w;
  };
  const measureBlock = (b) => {
    const w = zero();
    const need = (s, extra = 0) => { const l = laneOf(s); w[l] = Math.max(w[l], dims[s.k].w + 24 + extra); };
    if (b.t === 'if' || b.t === 'fork') {
      for (const br of b.branches) {
        br.w = measureList(br.list);
        if (!br.list.length) br.w[laneOf(b.s)] = 44;                    // the line that goes straight to the end
        const l = br.w.findIndex((v) => v > 0);
        if (b.t === 'if') br.w[l] = Math.max(br.w[l], labelW(br.guard) + 34);
        br.w.forEach((v, n) => { w[n] += v; });
      }
      const here = laneOf(b.s), shared = b.branches.filter((br) => br.w[here] > 0).length;
      need(b.s, b.t === 'if' && shared < 2 ? 40 : 0);
      // the lines leave the diamond by its sides, and go down beside it
      if (b.t === 'if' && shared > 1) w[here] = Math.max(w[here], shared * (dims[b.s.k].w + 26) * (shared > 2 ? 0.8 : 1));
      if (b.join) need(b.join);
    } else if (b.t === 'while' || b.t === 'repeat') {
      b.bw = measureList(b.list);
      const head = b.s || b.first, here = laneOf(head);
      b.bw.forEach((v, n) => { w[n] = v; });
      need(head);
      b.side = 26;
      w[here] += 2 * b.side + Math.max(labelW(b.out), 0) * 0.5;
      if (b.first) need(b.first);
    } else need(b.s);
    return w;
  };
  const full = measureList(root);
  const names = lanes.map((l) => wrap(l, 150, 13, true));
  const laneW = full.map((v, l) => Math.max(v + 16, lanes.length ? widest(names[l], 13, true) + 28 : 0));
  const laneX = [];
  laneW.reduce((x, w, l) => { laneX[l] = x; return x + w; }, 0);
  const header = lanes.length ? Math.max(...names.map((n) => n.length)) * 17 + 16 : 0;

  // 2. where each shape goes. `room`: [{x, w}] per lane
  const at = [];
  const put = (s, room, y) => { const r = room[laneOf(s)], d = dims[s.k]; at[s.k] = { x: r.x + r.w / 2, y: y + d.h / 2, w: d.w, h: d.h }; return y + d.h; };
  const placeList = (list, room, y) => {
    list.forEach((b, k) => { y = placeBlock(b, room, y + (k ? GAP : 0)); });
    return y;
  };
  const placeBlock = (b, room, y) => {
    if (b.t === 'if' || b.t === 'fork') {
      y = put(b.s, room, y);
      const start = y + (b.t === 'if' ? GAP + 6 : GAP);
      const used = room.map(() => 0);
      const total = room.map((_, l) => b.branches.reduce((s, br) => s + br.w[l], 0));
      let low = start;
      for (const br of b.branches) {
        const mine = room.map((r, l) => {
          const w = total[l] ? r.w * br.w[l] / total[l] : 0;
          const part = { x: r.x + used[l], w };
          used[l] += w;
          return part;
        });
        // a shape in a lane where this branch has no room of its own (never for a measured branch)
        br.room = mine.map((m, l) => (m.w ? m : room[l]));
        const home = br.w[laneOf(b.s)] > 0 ? laneOf(b.s) : br.w.findIndex((v) => v > 0);
        br.x = br.room[home].x + br.room[home].w / 2;
        low = Math.max(low, br.list.length ? placeList(br.list, br.room, start) : start);
      }
      if (b.merge) return put(b.merge, room, low + GAP - 6);
      if (b.join) return put(b.join, room, low + GAP);
      return low;
    }
    if (b.t === 'while' || b.t === 'repeat') {
      const here = laneOf(b.s || b.first);
      const inner = room.map((r, l) => (l === here ? { x: r.x + b.side, w: r.w - 2 * b.side } : r));
      b.left = room[here].x + 10;
      b.right = room[here].x + room[here].w - 10;
      if (b.t === 'while') { y = put(b.s, inner, y); if (b.list.length) y = placeList(b.list, inner, y + GAP); b.bottom = y + 16; return y + 20; }
      y = put(b.first, inner, y);
      if (b.list.length) y = placeList(b.list, inner, y + GAP);
      return b.s ? put(b.s, inner, y + GAP) : y;
    }
    return put(b.s, room, y);
  };
  const bottom = placeList(root, laneW.map((w, l) => ({ x: laneX[l] + 8, w: w - 16 })), header + 16);

  // 3. a bar is as wide as what it opens or closes
  for (const s of shapes) {
    if (s.kind !== 'fork' && s.kind !== 'join') continue;
    const xs = arrows.filter((a) => (s.kind === 'fork' ? a.from : a.to) === s.k).map((a) => at[s.kind === 'fork' ? a.to : a.from].x);
    const c = at[s.k];
    c.a = Math.min(c.x - 24, ...xs.map((x) => x - 18));
    c.b = Math.max(c.x + 24, ...xs.map((x) => x + 18));
  }

  // 4. the lines
  const box = bounds();
  const taken = new Map();                                              // the sides of a diamond already used
  const arrive = (points, to) => {                                      // from the last point to the shape
    const p = points[points.length - 1], T = at[to], s = shapes[to];
    const topY = T.y - T.h / 2;
    if ((s.kind === 'join' || s.kind === 'fork') && p.x > T.a + 4 && p.x < T.b - 4) return [...points, { x: p.x, y: topY }];
    if (Math.abs(p.x - T.x) < 1.5) return [...points, { x: T.x, y: topY }];
    if (s.kind === 'merge' && p.y < T.y) return [...points, { x: p.x, y: T.y }, { x: T.x + (p.x > T.x ? T.w / 2 : -T.w / 2), y: T.y }];
    return [...points, { x: p.x, y: topY - 17 }, { x: T.x, y: topY - 17 }, { x: T.x, y: topY }];
  };
  const paths = arrows.map((a) => {
    const F = at[a.from], T = at[a.to], s = shapes[a.from];
    const under = { x: F.x, y: F.y + F.h / 2 };
    let label = null;
    if (a.back) {
      const b = a.back;
      if (b.t === 'repeat') {
        label = { x: F.x - F.w / 2 - 4, y: F.y - 7, anchor: 'end' };
        return { points: [{ x: F.x - F.w / 2, y: F.y }, { x: b.left, y: F.y }, { x: b.left, y: T.y }, { x: T.x - T.w / 2, y: T.y }], label };
      }
      const last = Math.max(b.bottom - 6, under.y + 8);
      return { points: [under, { x: F.x, y: last }, { x: b.left, y: last }, { x: b.left, y: T.y }, { x: T.x - T.w / 2, y: T.y }], label };
    }
    if (a.out) {
      const b = a.out;
      label = { x: F.x + F.w / 2 + 4, y: F.y - 7, anchor: 'start' };
      return { points: arrive([{ x: F.x + F.w / 2, y: F.y }, { x: b.right, y: F.y }, { x: b.right, y: b.bottom }], a.to), label };
    }
    if (s.kind === 'fork') { const x = T.x; return { points: arrive([{ x: x > F.a && x < F.b ? x : F.x, y: under.y }], a.to), label }; }
    if (s.kind === 'decision' && a.branch) {
      const goal = a.branch.list.length ? T.x : a.branch.x;
      if (Math.abs(goal - F.x) < 1.5) return { points: arrive([under], a.to), label: { x: F.x + 6, y: under.y + 14, anchor: 'start' } };
      const side = goal > F.x ? 1 : -1, used = taken.get(`${a.from}${side}`);
      if (Math.abs(goal - F.x) > F.w / 2 + 6 && !used) {
        taken.set(`${a.from}${side}`, true);
        label = { x: goal + side * 5, y: F.y + 16, anchor: side > 0 ? 'start' : 'end' };
        return { points: arrive([{ x: F.x + side * F.w / 2, y: F.y }, { x: goal, y: F.y }], a.to), label };
      }
      label = { x: goal + side * 5, y: under.y + 28, anchor: side > 0 ? 'start' : 'end' };
      return { points: arrive([under, { x: F.x, y: under.y + 12 }, { x: goal, y: under.y + 12 }], a.to), label };
    }
    if (a.label) label = { x: F.x + 6, y: under.y + 15, anchor: 'start' };
    return { points: arrive([under], a.to), label };
  });

  let svg = '';
  if (lanes.length) {
    const right = laneX[count - 1] + laneW[count - 1], end = bottom + 14;
    svg += element('lanes', rect(0, 0, right, end, { cls: 'frame' }) + segment(0, header, right, header)
      + lanes.map((l, k) => (k ? segment(laneX[k], 0, laneX[k], end) : '') + block(laneX[k] + laneW[k] / 2, header / 2, names[k], { cls: 'b' })).join(''));
    box.add(0, 0, right, end);
  }
  let links = '';
  arrows.forEach((a, k) => {
    const { points, label } = paths[k];
    points.forEach((p) => box.add(p.x, p.y));
    let inner = line(points, { end: 'open', corner: 4 });
    if (a.label && label) {
      const w = widthOf(a.label, 12);
      inner += text(label.x, label.y, a.label, { size: 12, anchor: label.anchor, cls: 'lab' });
      box.add(label.anchor === 'end' ? label.x - w : label.x, label.y - 12, w, 14);
    }
    links += element(`e:${k}`, inner);
  });
  let nodes = '';
  for (const k of activityOrder(model)) {
    const s = shapes[k], c = at[k], d = dims[k];
    let inner;
    if (s.kind === 'action') inner = rect(c.x - c.w / 2, c.y - c.h / 2, c.w, c.h, { r: 12 }) + block(c.x, c.y, d.lines);
    else if (s.kind === 'decision' || s.kind === 'merge') {
      inner = shape([{ x: c.x, y: c.y - c.h / 2 }, { x: c.x + c.w / 2, y: c.y }, { x: c.x, y: c.y + c.h / 2 }, { x: c.x - c.w / 2, y: c.y }], 'box') + (d.lines && d.lines.length ? block(c.x, c.y, d.lines, { size: 12, gap: 14 }) : '');
    } else if (s.kind === 'fork' || s.kind === 'join') { inner = rect(c.a, c.y - 3, c.b - c.a, 6, { cls: 'ink' }); box.add(c.a, c.y - 3, c.b - c.a, 6); }
    else if (s.kind === 'start') inner = `<circle cx="${r1(c.x)}" cy="${r1(c.y)}" r="9" class="ink"/>`;
    else if (s.kind === 'stop') inner = `<circle cx="${r1(c.x)}" cy="${r1(c.y)}" r="12" class="box"/><circle cx="${r1(c.x)}" cy="${r1(c.y)}" r="7" class="ink"/>`;
    else inner = `<circle cx="${r1(c.x)}" cy="${r1(c.y)}" r="12" class="box"/><path d="M${r1(c.x - 8)} ${r1(c.y - 8)}l16 16m0 -16l-16 16" class="ln"/>`;
    box.add(c.x - c.w / 2, c.y - c.h / 2, c.w, c.h);
    nodes += element(`a:${k}`, inner);
  }
  return { svg: svg + links + nodes, ...box.get() };
}
