// UML diagrams. The AI writes a diagram in PlantUML (```plantuml … ```), a text notation it knows
// well. Here that text becomes a model, and the model becomes the steps to draw it by hand, in
// French or English. The same steps are read aloud, and shown one by one on the picture
// (uml-draw.js). No DOM: this also runs inside the iPhone app's speech engine.
//
//   parseUml(source)      → { type, title, … } or null when nothing can be drawn
//   umlSteps(model, lang) → [{ text, show }]  text: Markdown; show: keys of the elements it draws
//   umlSteps(model, lang, { spoken: true, dictation, voices }) → the same steps, in the words to say
//
// Keys: 'n:<id>' a node, 'i:<id>' and 'f:<id>' what marks a state of an automaton as initial and
// final, 'e:<k>' a link, 'g:<k>' a frame around nodes, 'm:<k>' an event of a
// sequence, 'heads' its objects, 'lanes' the swimlanes, 'a:<k>' a node of an activity.

import { codeToSpeech } from './codespeech.js';

const FENCE = /^\s*```[ \t]*(?:plantuml|puml|uml)\b[^\n]*\n([\s\S]*?)(?:```\s*)?$/i;

/** The PlantUML inside a fenced block, or null when the block is something else. */
export function umlSource(md) {
  const m = FENCE.exec(String(md || ''));
  return m ? m[1] : null;
}

const unquote = (s) => String(s || '').trim().replace(/^"([\s\S]*)"$/, '$1').trim();
const clean = (s) => String(s || '').replace(/\\n/g, ' ').replace(/<\/?[bui]>/gi, '').replace(/\s+/g, ' ').trim();
/** Accents and spaces count for nothing when a name is used again. */
const same = (s) => clean(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const NAME = String.raw`"[^"]+"|\([^()]+\)|:[^:]+:|\[\*\]|\[[^\]]+\]|[\p{L}\p{N}_.$@]+(?:['’-][\p{L}\p{N}_]+)*(?:<[^<>]*>)?`;
const ARROW = String.raw`(?:<\||[<*o+#x^}])?[-.=]+(?:\[[^\]]*\])?(?:left|right|up|down|le|ri|do|[lrud])?[-.=]*(?:\|>|[>*o+#x^{])?`;
const LINK = new RegExp(`^(${NAME})\\s*("[^"]*")?\\s*(${ARROW})\\s*("[^"]*")?\\s*(${NAME})\\s*(<<[^>]+>>)?\\s*(?::\\s*(.*))?$`, 'u');
const PAIR = String.raw`\(\s*([\p{L}\p{N}_."]+)\s*,\s*([\p{L}\p{N}_."]+)\s*\)`;
const ASSOC_CLASS = [new RegExp(`^${PAIR}\\s*[.-]+>?\\s*(${NAME})`, 'u'), new RegExp(`^(${NAME})\\s*<?[.-]+\\s*${PAIR}`, 'u')];

// a qualified association, "Compagnie [numero] "1" -- "0..1" Vol": the qualifier stands between a class and its link
const QUALIFIED = [new RegExp(`^(${NAME})\\s*\\[([^\\][*]+)\\]\\s*(?=["\\-.<o*+#x^}=])`, 'u'), new RegExp(`\\[([^\\][*]+)\\]\\s*(${NAME})(?=\\s*(?::|$))`, 'u')];
/** A line without its qualifiers, that LINK can read, and the qualifiers. */
function qualified(line) {
  if (!line.includes('[') || LINK.test(line)) return { line, from: '', to: '' };
  const a = QUALIFIED[0].exec(line);
  const rest = a ? `${a[1]} ${line.slice(a[0].length)}` : line;
  const colon = rest.search(/\s:\s/), head = colon < 0 ? rest : rest.slice(0, colon), b = LINK.test(rest) ? null : QUALIFIED[1].exec(head);
  const out = b ? `${head.slice(0, b.index)} ${b[2]}${colon < 0 ? '' : rest.slice(colon)}` : rest;
  return LINK.test(out) ? { line: out, from: a ? clean(a[2]) : '', to: b ? clean(b[1]) : '' } : { line, from: '', to: '' };
}
const endsOf = (a, b, type) => {
  if (type !== 'class' && type !== 'object') return { multFrom: unquote(a), multTo: unquote(b) };
  const [multFrom, roleFrom] = endOf(a), [multTo, roleTo] = endOf(b);
  return { multFrom, multTo, roleFrom, roleTo };
};
/** What is written at the end of a link: "0..1 responsable" is a multiplicity and a role. */
function endOf(s) {
  const t = clean(unquote(s));
  const m = /^((?:\d+|\*|[nm])(?:\s*\.\.\s*(?:\d+|\*|[nm]))?(?:\s*,\s*\d+(?:\.\.(?:\d+|\*))?)*)(?:\s+(.+))?$/i.exec(t);
  if (m) return [m[1].replace(/\s+/g, ''), m[2] || ''];
  const r = /^(.+?)\s+((?:\d+|\*)(?:\.\.(?:\d+|\*))?)$/.exec(t);
  return r ? [r[2], r[1]] : /^[+\-#~]?\s*\p{L}/u.test(t) ? ['', t] : [t, ''];
}

function sourceLines(source) {
  return String(source || '').replace(/\r\n?/g, '\n').replace(/\/'[\s\S]*?'\//g, '')
    .replace(/^[ \t]*skinparam\b[^\n]*\{[^}]*\}/gim, '').replace(/^[ \t]*legend\b[\s\S]*?^[ \t]*end ?legend/gim, '').split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("'") && !/^@(?:start|end)uml/i.test(l)
      && !/^(?:skinparam|hide|show|scale|left to right|top to bottom|!|autonumber|center|header|footer|legend|endlegend|allowmixing|allow_mixing|set )/i.test(l));
}

// a message of a communication diagram: "1: payer()", "1.2 : getTotal()", "2 [ok]: envoyer()", "3*: lire()"
const NUMBERED = /^\d+(?:\.\d+)*[a-z]?\s*(?:\*\s*)?(?:\[[^\]]*\]\s*)?:/i;

/** Said by its title, or plain lines (no arrow head) that carry numbered messages. */
function isCommunication(lines) {
  if (lines.some((l) => /^title\s.*\b(?:communication|collaboration)\b/i.test(l))) return lines.some((l) => LINK.test(l));
  if (lines.some((l) => /^(?:(?:abstract|class|interface|enum|state|usecase|activate|deactivate|alt|opt|loop)\b|start$|:|\||\[\*\]|\()/i.test(l))) return false;
  const links = lines.map((l) => LINK.exec(l)).filter(Boolean);
  return links.some((m) => /^[-.]+$/.test(m[3])) && links.every((m) => !m[7] || NUMBERED.test(m[7].replace(/^[<>]\s+/, '')));
}

function kindOf(lines) {
  const has = (re) => lines.some((l) => re.test(l));
  if (isCommunication(lines)) return 'object';
  if (has(/^(?:start|stop)$/i) || has(/^:.*;$/) || has(/^\|[^|]+\|$/)) return 'activity';
  if (has(/^(?:abstract\s+class|abstract|class|interface|enum)\s+\S/i)) return 'class';
  if (has(/\[\*\]/) || has(/^state\s+\S/i)) return 'state';
  if (has(/^object\s+\S/i)) return 'object';
  if (has(/^usecase\s+\S/i) || has(/^\(.+\)/) || has(/(?:--|\.\.|->|\.>)\s*\(.+\)/)) return 'usecase';
  if (has(/^(?:participant|boundary|control|entity|collections|activate|alt|loop|opt)\b/i)) return 'sequence';
  if (has(/^(?:rectangle|node|component|database|package|cloud|storage|artifact)\b/i)) return 'object';
  if (has(new RegExp(`^(?:${NAME})\\s*<?-{1,2}>{0,2}\\s*(?:${NAME})\\s*:`, 'u'))) return 'sequence';
  if (has(LINK) || lines.some((l) => qualified(l).line !== l)) return 'class';
  return '';
}

/**
 * `skipped`: the lines that could not be read. The picture and the steps lack them, so they are shown
 * and said: a diagram with something missing must never look complete.
 */
export function parseUml(source) {
  let lines = sourceLines(source);
  const type = kindOf(lines);
  if (type === 'object') lines = lines.map((l) => l.replace(/^participant\s+/i, 'object '));
  if (!type) return null;
  let title = '';
  const rest = lines.filter((l) => {
    const m = /^title\s+(.+)$/i.exec(l);
    if (m) title = clean(m[1]);
    return !m;
  });
  const model = type === 'sequence' ? parseSequence(rest) : type === 'activity' ? parseActivity(rest) : parseGraph(rest, type);
  if (!model) return null;
  const automaton = type === 'state' && asAutomaton(model, title);
  return { type, title, ...(automaton || model) };
}

const ACCEPTING = /^(?:final(?:e|s)?|accept(?:ing|ant|ation)?|terminal)$/i;
const STARTING = /^(?:initiale?|start)$/i;

/**
 * An automaton (course of compilation) is written like a state diagram, its final states marked
 * `state 3 <<final>>`. It is drawn otherwise: circles, an arrow that comes from nowhere for the
 * initial state, a second circle for each final one, and one arrow for all the symbols that lead
 * from one state to another. null for a state diagram of UML.
 */
function asAutomaton(model, title) {
  const { nodes, edges, groups, notes, skipped } = model;
  if (groups.length || nodes.some((n) => n.kind === 'choice' || n.kind === 'bar')) return null;
  if (!nodes.some((n) => ACCEPTING.test(n.stereo)) && !/\b(?:automat(?:e|on)s?|AF[NDG]|[ND]FA)\b/i.test(title)) return null;
  const states = nodes.filter((n) => n.label);
  if (!states.length) return null;
  // in the order they are named (0, 1, 2 … 10; A, B …), the initial one first, the empty set last
  const starts = new Set(edges.filter((e) => !(nodes.find((n) => n.id === e.from) || {}).label).map((e) => e.to));
  const rank = (n) => (starts.has(n.id) || n.kind === 'initial' || STARTING.test(n.stereo) ? 0 : /[\p{L}\p{N}]/u.test(n.label) ? 1 : 2);
  states.sort((a, b) => rank(a) - rank(b) || a.label.localeCompare(b.label, 'fr', { numeric: true }));
  const ids = new Map(states.map((n, k) => [n.id, `${k}`]));
  const out = states.map((n) => ({
    ...n, id: ids.get(n.id), kind: 'state', stereo: '',
    initial: n.kind === 'initial' || STARTING.test(n.stereo), accepting: n.kind === 'final' || ACCEPTING.test(n.stereo),
  }));
  const links = [];
  for (const e of edges) {
    const from = ids.get(e.from), to = ids.get(e.to);
    if (from === undefined && to !== undefined) { out[Number(to)].initial = true; continue; }          // [*] --> A
    if (to === undefined && from !== undefined) { out[Number(from)].accepting = true; continue; }      // A --> [*]
    if (from === undefined) continue;
    const known = links.find((x) => x.from === from && x.to === to);
    const symbols = e.label.split(/\s*,\s*/).filter(Boolean);
    if (!symbols.length && e.label.trim()) symbols.push(e.label.trim());                               // the comma itself
    if (!known) links.push({ ...e, from, to, symbols });
    else known.symbols.push(...symbols.filter((s) => !known.symbols.includes(s)));
  }
  return { automaton: true, nodes: out, edges: links.map(({ symbols, ...e }) => ({ ...e, label: symbols.join(', ') })), groups, notes: notes.map((n) => ({ ...n, on: ids.get(n.on) || '' })), skipped };
}

/* ─────────────────────────── classes, use cases, states, objects ─────────────────────────── */

function member(line) {
  let s = line.replace(/;$/, '').trim();
  const isStatic = /\{(?:static|classifier)\}/i.test(s);
  const isAbstract = /\{abstract\}/i.test(s);
  s = s.replace(/\{(?:static|classifier|abstract|field|method)\}/gi, '').trim();
  const v = /^([-+#~])\s*/.exec(s);
  const text = clean(v ? s.slice(v[0].length) : s);
  return { visibility: v ? v[1] : '', text, isStatic, isAbstract, method: /\(/.test(text) };
}

function parseGraph(lines, type) {
  const nodes = [], edges = [], groups = [], notes = [], skipped = [];
  const byKey = new Map();
  const open = [];                       // what the next "}" closes
  const group = () => { for (let k = open.length - 1; k >= 0; k--) if (open[k].group !== undefined) return open[k].group; return -1; };
  const add = (name, { id = '', kind, stereo = '', inner = false } = {}) => {
    const label = clean(unquote(name)), key = same(id || label);
    // class Pile<T>, linked as Pile further on: one box
    const short = type === 'class' ? key.replace(/\s*<.*>$/, '') || key : key, other = byKey.get(short);
    // (Comparable<Personne> and Comparable<Voiture> stay two boxes)
    const known = byKey.get(key) || (other && same(other.label) === short ? other : undefined);
    if (known) {
      if (short !== key && !known.label.includes('<') && !id) { known.label = label; byKey.set(key, known); }
      if (inner && known.implied && known.group < 0) known.group = group();
      if (kind && known.implied) { known.kind = kind; known.implied = false; known.group = group(); }
      if (stereo) known.stereo = stereo;
      return known;
    }
    const node = { id: `${nodes.length}`, label, kind: kind || type, stereo, group: group(), fields: [], methods: [], implied: !kind };
    nodes.push(node);
    byKey.set(key, node);
    if (!byKey.has(short)) byKey.set(short, node);
    if (!byKey.has(same(label))) byKey.set(same(label), node);
    return node;
  };
  /** A name at one end of a link. `side`: 'from' or 'to', for the start and end points of states. */
  const end = (raw, side) => {
    const s = raw.trim();
    if (s === '[*]') {
      const g = group();
      const key = `[*]${side}${g}`;
      if (byKey.has(key)) return byKey.get(key);
      const node = { id: `${nodes.length}`, label: '', kind: side === 'from' ? 'initial' : 'final', stereo: '', group: g, fields: [], methods: [] };
      nodes.push(node);
      byKey.set(key, node);
      return node;
    }
    if (/^\(.*\)$/.test(s)) return add(s.slice(1, -1), { kind: 'usecase' });
    if (/^:.*:$/.test(s)) return add(s.slice(1, -1), { kind: 'actor' });
    if (/^\[.*\]$/.test(s)) return add(s.slice(1, -1), { kind: 'box' });
    // (a state linked before its frame opens, then the source of a link inside it, is inside)
    return add(s, { inner: type === 'state' && side === 'from' });
  };
  const groupAsNode = (raw) => groups.findIndex((g) => g.key === same(unquote(raw)));

  let note = null;
  for (const line of lines) {
    if (note) {
      if (/^end ?note$/i.test(line)) { note.text = clean(note.text); note = null; } else note.text += ` ${line}`;
      continue;
    }
    const top = open[open.length - 1];
    if (line === '}' || /^}\s*$/.test(line)) { open.pop(); continue; }
    if (top && top.node) {               // inside the braces of a class or an object
      if (/^(?:--|\.\.|==|__)/.test(line)) continue;
      const m = member(line);
      if (m.text) (m.method ? top.node.methods : top.node.fields).push(m);
      continue;
    }
    let m = /^note\s+(?:(?:left|right|top|bottom|over)(?:\s+of)?\s+([^:]+?)|(?:on|"[^"]*")[^:]*?|as\s+\S+)\s*(?::\s*(.*))?$/i.exec(line);
    if (m || /^note\b/i.test(line)) {
      const quoted = /^note\s+"([^"]*)"/i.exec(line);
      const one = { text: clean(quoted ? quoted[1] : (m && m[2]) || ''), on: m && m[1] ? same(unquote(m[1])) : '' };
      notes.push(one);
      if (!one.text) note = one;
      continue;
    }
    m = /^(abstract\s+class|abstract|class|interface|enum|object|state|usecase|actor|rectangle|package|namespace|node|component|database|cloud|storage|frame|folder|artifact|boundary|control|entity)\s+(.+)$/i.exec(line);
    if (m) {
      let kind = m[1].toLowerCase().replace(/\s+/g, ' ');
      let rest = m[2].trim();
      const opens = /\{\s*$/.test(rest);
      const inline = /\{(.*)\}\s*$/.exec(rest);
      rest = rest.replace(/\{[^{}]*\}?\s*$/, '').trim();
      const stereo = [...rest.matchAll(/<<\s*([^>]+?)\s*>>/g)].map((x) => x[1]).join(', ');
      rest = rest.replace(/<<[^>]+>>/g, '').replace(/#\w+/g, '').trim();
      const parents = [];
      rest = rest.replace(/\s+(extends|implements)\s+([\p{L}\p{N}_,\s]+?)(?=\s+(?:extends|implements)\s|$)/giu, (_, how, who) => {
        for (const p of who.split(',')) if (p.trim()) parents.push([how.toLowerCase(), p.trim()]);
        return '';
      }).trim();
      // `state X : entry / …`, `class X : - nom`
      let extra = '';
      rest = rest.replace(new RegExp(`^(${NAME}(?:\\s+as\\s+\\S+)?)\\s*:\\s*(.+)$`, 'u'), (_, a, b) => { extra = b; return a; });
      const as = /^(.+?)\s+as\s+(.+)$/i.exec(rest);
      let name = as ? as[1] : rest, id = as ? as[2] : '';
      if (as && /^["(:]/.test(as[2]) && !/^["(:]/.test(as[1])) { name = as[2]; id = as[1]; }
      name = name.trim().replace(/^\(([\s\S]*)\)$/, '$1').replace(/^:([\s\S]*):$/, '$1');
      id = unquote(id).replace(/^\((.*)\)$/, '$1');
      const frame = /^(?:rectangle|package|namespace|node|component|cloud|storage|frame|folder)$/.test(kind);
      if (opens && (frame || kind === 'state')) {
        const label = clean(unquote(name));
        groups.push({ label, key: same(id || label), kind: kind === 'state' ? 'state' : frame ? kind : 'frame', parent: group() });
        open.push({ group: groups.length - 1 });
        continue;
      }
      let isAbstract = false;
      if (kind.startsWith('abstract')) { kind = 'class'; isAbstract = true; }
      if (frame || ['artifact', 'boundary', 'control', 'entity'].includes(kind)) kind = 'box';
      if (kind === 'state' && /^(?:choice|fork|join|start|end)$/i.test(stereo)) {
        kind = { choice: 'choice', fork: 'bar', join: 'bar', start: 'initial', end: 'final' }[stereo.toLowerCase()];
      }
      const node = add(name, { id, kind, stereo: /^(?:choice|fork|join|start|end)$/i.test(stereo) ? '' : stereo });
      if (isAbstract) node.isAbstract = true;
      if (extra) { const one = member(extra); (one.method && type !== 'state' ? node.methods : node.fields).push(one); }
      if (inline) for (const part of inline[1].split(/[;\n]/)) if (part.trim()) { const one = member(part); (one.method ? node.methods : node.fields).push(one); }
      if (opens && !inline) open.push({ node });
      for (const [how, who] of parents) {
        edges.push({ from: node.id, to: add(who).id, kind: how === 'extends' && node.kind !== 'interface' ? 'inherit' : how === 'extends' ? 'inherit' : 'realize', label: '', multFrom: '', multTo: '', dashed: how !== 'extends' });
      }
      continue;
    }
    let pair = null;
    m = ASSOC_CLASS[0].exec(line);
    if (m) pair = [m[1], m[2], m[3]];
    else if ((m = ASSOC_CLASS[1].exec(line))) pair = [m[2], m[3], m[1]];
    if (pair && (type === 'class' || type === 'object')) {
      edges.push({ kind: 'assocclass', pair: [end(pair[0]).id, end(pair[1]).id], from: '', to: end(pair[2]).id, label: '', multFrom: '', multTo: '', dashed: true });
      continue;
    }
    const q = type === 'class' || type === 'object' ? qualified(line) : { line, from: '', to: '' };
    m = LINK.exec(q.line);
    if (m) {
      const gFrom = groupAsNode(m[1]), gTo = groupAsNode(m[5]);
      const from = gFrom >= 0 ? null : end(m[1], 'from');
      const to = gTo >= 0 ? null : end(m[5], 'to');
      const ends = [from ? from.id : `g${gFrom}`, to ? to.id : `g${gTo}`];
      const e = link({ from: ends[0], to: ends[1], arrow: m[3], ...endsOf(m[2], m[4], type), qualFrom: q.from, qualTo: q.to, label: `${m[6] || ''} ${m[7] || ''}`.trim() }, type);
      if (type === 'object' && m[7]) e.messages = messagesOf(m[7], ends, [e.from, e.to]);
      edges.push(e);
      continue;
    }
    m = /^\(([^()]+)\)(?:\s+as\s+\(?([^()]+?)\)?)?$/.exec(line);
    if (m) { add(m[1], { id: m[2] || '', kind: 'usecase' }); continue; }
    m = /^:([^:]+):(?:\s+as\s+(\S+))?$/.exec(line);
    if (m) { add(m[1], { id: m[2] || '', kind: 'actor' }); continue; }
    // "Livre : - titre : String", "Emprunte : entry / noter la date"
    m = new RegExp(`^(${NAME})\\s*:\\s*(.+)$`, 'u').exec(line);
    if (m && (type === 'class' || type === 'state' || type === 'object')) {
      const node = end(m[1], 'from');
      const one = member(m[2]);
      (one.method && type === 'class' ? node.methods : node.fields).push(one);
      continue;
    }
    skipped.push(line);
  }
  // a name only met in links: what it is depends on the diagram
  for (const n of nodes) {
    if (!n.implied) continue;
    n.kind = type === 'usecase' ? (n.group >= 0 ? 'usecase' : 'actor') : type;
  }
  // a frame that is also named in links ("Expediee --> …", then "state Expediee {"): one thing, the frame
  const ids = new Map(), kept = [];
  for (const n of nodes) {
    const g = n.kind === 'actor' ? -1 : groups.findIndex((x) => byKey.get(x.key) === n);
    if (g >= 0) { ids.set(n.id, `g${g}`); groups[g].fields = n.fields; continue; }
    ids.set(n.id, `${kept.length}`);
    kept.push(n);
  }
  const linked = notes.map((n) => ({ text: n.text, on: n.on && byKey.get(n.on) ? ids.get(byKey.get(n.on).id) : '' })).filter((n) => n.text);
  for (const n of kept) n.id = ids.get(n.id);
  const moved = (id) => ids.get(id) || id;
  for (const e of edges) { e.from = moved(e.from); e.to = moved(e.to); if (e.pair) e.pair = e.pair.map(moved); for (const x of e.messages || []) { x.from = moved(x.from); x.to = moved(x.to); } }
  if (!kept.length) return null;
  const messages = type === 'object' && asCommunication(kept, edges);
  return { nodes: kept, edges: messages || edges, groups, notes: linked, skipped, ...(messages && { communication: true }) };
}

/** The numbered messages written on a link, each with its direction: the arrow's, or "<" and ">" beside the text. Null when they are not numbered. */
function messagesOf(label, [left, right], [from, to]) {
  const out = [];
  for (const line of label.split(/\\n/)) {
    const mark = /^\s*([<>])\s|\s([<>])\s*$/.exec(line);
    const text = clean(line.replace(/^\s*[<>]\s+|\s+[<>]\s*$/g, ''));
    if (!NUMBERED.test(text)) { if (!out.length) return null; if (text) out[out.length - 1].text += ` ${text}`; continue; }
    const way = mark && (mark[1] || mark[2]);
    out.push({ text, from: way === '<' ? right : way ? left : from, to: way === '<' ? left : way ? right : to });
  }
  return out.length ? out : null;
}

/** Objects that send each other numbered messages: one line for two objects, with all its messages. Null for a diagram of objects. */
function asCommunication(nodes, edges) {
  const speaks = (id) => { const n = nodes[Number(id)]; return !!n && (n.kind === 'object' || n.kind === 'actor' || n.label.includes(':')); };
  const sent = edges.filter((e) => e.messages), plain = edges.filter((e) => !e.messages && e.label);
  if (!sent.length || plain.length > sent.length || !sent.every((e) => speaks(e.from) && speaks(e.to))) return null;
  const out = [];
  for (const e of edges) {
    const known = e.messages && out.find((x) => x.messages && ((x.from === e.from && x.to === e.to) || (x.from === e.to && x.to === e.from)));
    if (known) known.messages.push(...e.messages);
    else out.push(e.messages ? { ...e, kind: 'assoc', dashed: false, label: '' } : e);
  }
  return out;
}

/** What a link is, from its arrow. The parent, the whole and the target of an arrow are always `to`, except for a diamond (`from`). */
function link({ from, to, arrow, multFrom, multTo, roleFrom = '', roleTo = '', qualFrom = '', qualTo = '', label }, type) {
  const left = /^(<\||[<*o+#x^}])/.exec(arrow)?.[1] || '';
  const right = /(\|>|[>*o+#x^{])$/.exec(arrow)?.[1] || '';
  const dashed = /\./.test(arrow);
  let text = clean(label).replace(/^[<>]\s+|\s+[<>]$/g, '');
  const stereo = /<<\s*(include|extends?|includes?|uses?)\s*>>/i.exec(text) || /^\s*(include|extend)s?\b/i.exec(text);
  const e = { from, to, multFrom, multTo, label: text, dashed, kind: 'assoc', ...(roleFrom && { roleFrom }), ...(roleTo && { roleTo }), ...(qualFrom && { qualFrom }), ...(qualTo && { qualTo }) };
  const swap = () => {
    for (const [x, y] of [['from', 'to'], ['multFrom', 'multTo'], ['roleFrom', 'roleTo'], ['qualFrom', 'qualTo']]) {
      const a = e[x], b = e[y];
      if (a === undefined) delete e[y]; else e[y] = a;
      if (b === undefined) delete e[x]; else e[x] = b;
    }
  };
  if (type === 'usecase' && stereo && !/\|/.test(left + right)) {
    e.kind = /^ext/i.test(stereo[1]) ? 'extend' : 'include';
    e.label = text.replace(/<<[^>]*>>/g, '').replace(/^\s*(?:include|extend)s?\b/i, '').replace(/^[\s:,]+/, '').trim();
    e.dashed = true;
    if (left === '<' && right !== '>') swap();
    return e;
  }
  if (/^(?:<\||\^)$/.test(left) || /^(?:\|>|\^)$/.test(right)) {
    e.kind = dashed ? 'realize' : 'inherit';
    if (/^(?:<\||\^)$/.test(left)) swap();
    return e;
  }
  if (type === 'state') { e.kind = 'transition'; e.dashed = false; if (left === '<' && right !== '>') swap(); return e; }
  if (left === '*' || right === '*' || left === 'o' || right === 'o') {
    e.kind = left === '*' || right === '*' ? 'compose' : 'aggregate';
    if (right === '*' || right === 'o') swap();
    e.dashed = false;
    return e;
  }
  if (left === '<' && right !== '>') swap();
  const arrowed = left === '<' || right === '>';
  if (arrowed) e.kind = dashed ? 'depend' : 'directed';
  if (type === 'usecase' && e.kind === 'directed') e.kind = 'assoc';
  return e;
}

const LINES = ['assoc', 'directed', 'aggregate', 'compose'];
/**
 * The link that each association class hangs on, and all the links between its two classes: { on, links }.
 * With several links it is the last one written before it that has no class yet, or else the next one.
 */
export function associationLinks(edges) {
  const out = new Map(), taken = new Set();
  edges.forEach((e, k) => {
    if (e.kind !== 'assocclass') return;
    const [a, b] = e.pair;
    const links = edges.map((x, n) => ({ x, n })).filter(({ x }) => LINES.includes(x.kind) && x.from !== x.to && ((x.from === a && x.to === b) || (x.from === b && x.to === a))).map(({ n }) => n);
    const open = links.filter((n) => !taken.has(n)), before = open.filter((n) => n < k);
    const on = before.length ? before[before.length - 1] : open.length ? open[0] : -1;
    if (on >= 0) taken.add(on);
    out.set(k, { on, links });
  });
  return out;
}

/* ───────────────────────────────────── sequence ───────────────────────────────────── */

function parseSequence(lines) {
  const heads = [], events = [], skipped = [];
  const byKey = new Map();
  const add = (name, id = '', kind = 'object') => {
    const label = clean(unquote(name));
    const key = same(unquote(id) || label);
    if (byKey.has(key)) return byKey.get(key);
    const k = heads.length;
    heads.push({ label, kind, created: -1 });
    byKey.set(key, k);
    if (!byKey.has(same(label))) byKey.set(same(label), k);
    return k;
  };
  const who = String.raw`"[^"]+"|:?[\p{L}\p{N}_.$@]+(?:\s*:\s*[\p{L}\p{N}_]+(?=\s*[<-]))?`;
  const message = new RegExp(`^(${who}|\\[)\\s*(<{0,2}[-]{1,2}(?:\\[[^\\]]*\\])?>{0,2}[ox\\\\/]?)\\s*(${who}|\\])\\s*((?:(?:\\+\\+|--|\\*\\*|!!)\\s*)*)(?:#\\w+\\s*)?(?::\\s*(.*))?$`, 'u');
  let depth = 0, last = null, note = null;
  let creating = -1;
  for (const line of lines) {
    if (note) {
      if (/^end ?note$/i.test(line)) { note.text = clean(note.text); note = null; } else note.text += ` ${line}`;
      continue;
    }
    let m = /^(?:create\s+)?(participant|actor|boundary|control|entity|database|collections|queue)\s+(.+)$/i.exec(line);
    if (m) {
      const stereo = /<<\s*([^<>]+?)\s*>>/.exec(m[2]);
      const rest = m[2].replace(/<<[^>]*>>|#\w+|order\s+\d+/gi, '').trim();
      const as = /^(.+?)\s+as\s+(.+)$/i.exec(rest);
      const flip = as && /^"/.test(as[2]) && !/^"/.test(as[1]);
      const k = add(as ? (flip ? as[2] : as[1]) : rest, as ? (flip ? as[1] : as[2]) : '', m[1].toLowerCase() === 'participant' ? 'object' : m[1].toLowerCase());
      if (stereo) heads[k].stereo = clean(stereo[1]);
      if (/^create/i.test(line)) creating = k;
      continue;
    }
    if ((m = /^create\s+(.+)$/i.exec(line))) { creating = add(m[1]); continue; }
    if ((m = /^(activate|deactivate|destroy)\s+(.+?)(?:\s+#\w+)?$/i.exec(line))) {
      events.push({ t: m[1].toLowerCase(), at: add(m[2]) });
      continue;
    }
    if ((m = /^(alt|opt|loop|par|break|critical|group|neg|strict|seq)\b\s*(.*)$/i.exec(line))) {
      depth++;
      events.push({ t: 'open', op: m[1].toLowerCase(), guard: guardOf(m[2]) });
      continue;
    }
    if ((m = /^(?:else|also|and)\b\s*(.*)$/i.exec(line))) { if (depth) events.push({ t: 'else', guard: guardOf(m[1]) }); continue; }
    if (/^end$/i.test(line)) { if (depth) { depth--; events.push({ t: 'close' }); } continue; }
    if ((m = /^ref\s+over\s+([^:]+?)(?:\s*:\s*(.*))?$/i.exec(line))) {
      events.push({ t: 'ref', over: m[1].split(',').map((x) => add(x)), text: clean(m[2]) });
      continue;
    }
    if ((m = /^note\b/i.exec(line))) {
      const text = /:\s*(.+)$/.exec(line);
      const over = /(?:of|over)\s+([^:]+?)(?:\s*:|$)/i.exec(line);
      const one = { t: 'note', at: over ? add(over[1].split(',')[0]) : last ? last.to : 0, text: text ? clean(text[1]) : '' };
      events.push(one);
      if (!text) note = one;
      continue;
    }
    if ((m = /^return\b\s*(.*)$/i.exec(line)) && last) {
      last = { t: 'message', from: last.to, to: last.from, kind: 'reply', text: clean(m[1]) };
      events.push(last);
      continue;
    }
    if (/^(?:==|\.\.\.|\|\|)/.test(line)) continue;
    m = message.exec(line);
    if (!m) { skipped.push(line); continue; }
    let [, a, arrow, b] = m;
    const suffix = m[4].match(/\+\+|--|\*\*|!!/g) || [];      // only what stands before the colon: "B : i++" is text
    if (/^</.test(arrow)) { [a, b] = [b, a]; }
    // a message from outside the picture ("[-> A"): from the first object's left
    const from = a === '[' || a === ']' ? -1 : add(a), to = b === '[' || b === ']' ? -1 : add(b);
    if (to < 0) { skipped.push(line); continue; }
    let text = unquote(clean(m[5])).replace(/<<\s*([^<>]+?)\s*>>/g, '«$1»');
    const create = creating === to && to >= 0 ? true : suffix.includes('**') || /«\s*create\s*»/i.test(text);
    if (create && to >= 0) heads[to].created = events.length;
    creating = -1;
    last = { t: 'message', from: from < 0 ? to : from, to: to < 0 ? from : to, found: from < 0, kind: create ? 'create' : /--/.test(arrow) ? 'reply' : />>|<</.test(arrow) ? 'async' : 'sync', text };
    if (suffix.includes('++')) last.activates = true;
    events.push(last);
    if (last.activates) events.push({ t: 'activate', at: last.to });
    if (suffix.includes('--')) events.push({ t: 'deactivate', at: last.from });
    if (suffix.includes('!!')) events.push({ t: 'destroy', at: last.to });
  }
  while (depth-- > 0) events.push({ t: 'close' });
  if (!heads.length || !events.some((e) => e.t === 'message' || e.t === 'ref')) return null;
  let n = 0;
  for (const e of events) if (e.t === 'message') e.n = ++n;
  return { heads, events, skipped };
}

const guardOf = (s) => { const t = clean(s).replace(/^\[([\s\S]*)\]$/, '$1').trim(); return t ? `[${t}]` : ''; };

/* ───────────────────────────────────── activity ───────────────────────────────────── */

/**
 * An activity is a tree: a list of blocks. {t: 'start'|'stop'|'end'|'action'|'if'|'while'|'repeat'|'fork'}.
 * Each one drawn as a shape gets a number `k` and its swimlane.
 */
function parseActivity(lines) {
  const lanes = [], shapes = [], skipped = [];
  let lane = '';
  const partitions = [];                           // the lanes to come back to after "partition X { … }"
  const setLane = (name) => { lane = clean(name.replace(/^#\w+\|/, '')); if (!lanes.includes(lane)) lanes.push(lane); };
  const shape = (kind, text = '') => { const s = { k: shapes.length, kind, text: clean(text), lane }; shapes.push(s); return s; };
  // several lines of one action: ":Remplir\nle formulaire;"
  const joined = [];
  for (const l of lines) {
    const prev = joined[joined.length - 1];
    if (prev && /^:/.test(prev) && !/[;|<>/\]}]$/.test(prev)) joined[joined.length - 1] = `${prev} ${l}`;
    else joined.push(l);
  }
  const root = [];
  const stack = [{ list: root }];
  const top = () => stack[stack.length - 1];
  const push = (b) => top().list.push(b);
  let label = '';                                  // "-> texte;": on the next arrow
  const labelled = (b) => { if (label) { b.label = label; label = ''; } return b; };
  const par = (s) => clean(s || '').replace(/^\(([\s\S]*)\)$/, '$1').trim().replace(/^\[([^\][]*)\]$/, '$1').trim();   // ("([oui])" too)
  for (const line of joined) {
    let m;
    if ((m = /^\|(?:#\w+\|)?([^|]+)\|$/.exec(line))) { setLane(m[1]); continue; }
    if ((m = /^(?:partition|group)\s+(.+?)\s*\{$/i.exec(line))) { partitions.push(lane); setLane(unquote(m[1])); continue; }
    if (line === '}' && partitions.length) { const back = partitions.pop(); if (back) lane = back; continue; }
    if (/^start$/i.test(line)) { push(labelled({ t: 'start', s: shape('start') })); continue; }
    if ((m = /^(stop|end|kill|detach)$/i.exec(line))) { push(labelled({ t: 'stop', s: shape(/^(?:kill|detach)$/i.test(m[1]) ? 'flowend' : 'stop') })); continue; }
    if ((m = /^:([\s\S]*?)[;|<>/\]}]?$/.exec(line)) && line.startsWith(':')) { push(labelled({ t: 'action', s: shape('action', m[1]) })); continue; }
    if ((m = /^->\s*(.*?);?$/.exec(line))) { label = clean(m[1]); continue; }
    if ((m = /^if\s*\((.*?)\)\s*(?:then|is|equals)?\s*(\(.*\))?\s*(?:then)?$/i.exec(line))) {
      const b = labelled({ t: 'if', s: shape('decision', m[1]), branches: [{ guard: par(m[2]), list: [] }] });
      push(b);
      stack.push({ block: b, list: b.branches[0].list, lane });
      continue;
    }
    if ((m = /^(?:\(.*?\)\s*)?else\s*if\s*\((.*?)\)\s*(?:then)?\s*(\(.*\))?$/i.exec(line)) && top().block?.t === 'if') {
      // "elseif": a decision inside the "else" branch
      const outer = stack.pop();
      const branch = { guard: '', list: [] };
      outer.block.branches.push(branch);
      lane = outer.lane;
      const b = { t: 'if', s: shape('decision', m[1]), branches: [{ guard: par(m[2]), list: [] }] };
      branch.list.push(b);
      stack.push({ block: b, list: b.branches[0].list, lane, chained: outer });
      continue;
    }
    if ((m = /^else\s*(\(.*\))?$/i.exec(line)) && top().block?.t === 'if') {
      const branch = { guard: par(m[1]), list: [] };
      top().block.branches.push(branch);
      top().list = branch.list;
      continue;
    }
    if (/^endif$/i.test(line)) {
      let ended = top();
      while (ended && ended.block?.t === 'if') {
        stack.pop();
        if (ended.block.branches.length === 1) ended.block.branches.push({ guard: '', list: [] });
        ended.block.merge = null;
        ended = ended.chained ? ended.chained : null;
        if (ended) stack.push(ended);
      }
      continue;
    }
    if ((m = /^switch\s*\((.*?)\)$/i.exec(line))) {
      const b = labelled({ t: 'if', s: shape('decision', m[1]), branches: [] });
      push(b);
      stack.push({ block: b, list: [], lane });
      continue;
    }
    if ((m = /^case\s*(\(.*\))?$/i.exec(line)) && top().block) {
      const branch = { guard: par(m[1]), list: [] };
      top().block.branches.push(branch);
      top().list = branch.list;
      continue;
    }
    if (/^endswitch$/i.test(line)) { stack.pop(); continue; }
    if ((m = /^while\s*\((.*?)\)\s*(?:is|equals)?\s*(\(.*\))?$/i.exec(line))) {
      const b = labelled({ t: 'while', s: shape('decision', m[1]), guard: par(m[2]), out: '', list: [] });
      push(b);
      stack.push({ block: b, list: b.list });
      continue;
    }
    if ((m = /^end\s*while\s*(\(.*\))?$/i.exec(line))) { if (top().block?.t === 'while') { top().block.out = par(m[1]); stack.pop(); } else skipped.push(line); continue; }
    if (/^repeat$/i.test(line) || (m = /^repeat\s*:(.*);$/i.exec(line))) {
      const b = labelled({ t: 'repeat', first: shape('merge'), list: [], s: null, guard: '', out: '' });
      push(b);
      stack.push({ block: b, list: b.list });
      if (m && m[1]) push({ t: 'action', s: shape('action', m[1]) });
      continue;
    }
    if ((m = /^repeat\s*while\s*\((.*?)\)\s*(?:is|equals)?\s*(\([^()]*\))?\s*(?:not\s*(\(.*\)))?$/i.exec(line))) {
      const b = top().block;
      if (b?.t === 'repeat') { b.s = shape('decision', m[1]); b.guard = par(m[2]); b.out = par(m[3]); stack.pop(); } else skipped.push(line);
      continue;
    }
    if (/^(?:fork|split)$/i.test(line)) {
      const b = labelled({ t: 'fork', s: shape('fork'), branches: [{ list: [] }], join: null });
      push(b);
      stack.push({ block: b, list: b.branches[0].list });
      continue;
    }
    if (/^(?:fork|split)\s+again$/i.test(line) && top().block?.t === 'fork') {
      const branch = { list: [] };
      top().block.branches.push(branch);
      top().list = branch.list;
      continue;
    }
    if (/^end\s*(?:fork|merge|split)\b/i.test(line) && top().block?.t === 'fork') { top().block.join = shape('join'); stack.pop(); continue; }
    skipped.push(line);
  }
  if (!shapes.some((s) => s.kind === 'action')) return null;
  for (const s of shapes) if (lanes.length && !s.lane) s.lane = lanes[0];
  const flow = flowOf(root, shapes);
  return { lanes, shapes, root, arrows: flow, skipped };
}

/** The arrows of an activity: [{from, to, label}], and the diamond that closes each decision. */
function flowOf(root, shapes) {
  const arrows = [];
  // `exits`: where the flow comes from: [{from, label}]
  const connect = (exits, to, extra = '') => { for (const x of exits) arrows.push({ from: x.from, to, label: x.label || extra || '', ...(x.branch && { branch: x.branch }), ...(x.out && { out: x.out }) }); };
  const walk = (list, exits) => {
    for (const b of list) {
      if (b.t === 'start' || b.t === 'action') { connect(exits, b.s.k, b.label); exits = [{ from: b.s.k }]; }
      else if (b.t === 'stop') { connect(exits, b.s.k, b.label); exits = []; }
      else if (b.t === 'if') {
        connect(exits, b.s.k, b.label);
        let outs = [];
        for (const br of b.branches) outs = outs.concat(walk(br.list, [{ from: b.s.k, label: br.guard ? `[${br.guard}]` : '', branch: br }]));
        if (outs.length > 1) {
          b.merge = { k: shapes.length, kind: 'merge', text: '', lane: b.s.lane };
          shapes.push(b.merge);
          connect(outs, b.merge.k);
          exits = [{ from: b.merge.k }];
        } else exits = outs;
      } else if (b.t === 'while') {
        connect(exits, b.s.k, b.label);
        const outs = walk(b.list, [{ from: b.s.k, label: b.guard ? `[${b.guard}]` : '' }]);
        const first = arrows.length;
        connect(outs, b.s.k);
        for (const a of arrows.slice(first)) a.back = b;
        exits = [{ from: b.s.k, label: b.out ? `[${b.out}]` : '', out: b }];
      } else if (b.t === 'repeat') {
        connect(exits, b.first.k, b.label);
        const outs = walk(b.list, [{ from: b.first.k }]);
        if (b.s) {
          connect(outs, b.s.k);
          arrows.push({ from: b.s.k, to: b.first.k, label: b.guard ? `[${b.guard}]` : '', back: b });
          exits = [{ from: b.s.k, label: b.out ? `[${b.out}]` : '' }];
        } else exits = outs;
      } else if (b.t === 'fork') {
        connect(exits, b.s.k, b.label);
        let outs = [];
        for (const br of b.branches) outs = outs.concat(walk(br.list, [{ from: b.s.k }]));
        if (b.join) { connect(outs, b.join.k); exits = outs.length ? [{ from: b.join.k }] : []; } else exits = outs;
      }
    }
    return exits;
  };
  walk(root, []);
  return arrows;
}

/* ─────────────────────────────── how to draw it, in words ─────────────────────────────── */

const FR = {
  quote: (s) => `« ${s} »`, and: 'et', none: 'rien',
  automaton: 'Automate', communication: 'Diagramme de communication',
  kinds: { class: 'Diagramme de classes', usecase: "Diagramme de cas d'utilisation", sequence: 'Diagramme de séquence', state: "Diagramme d'états-transitions", activity: "Diagramme d'activité", object: "Diagramme d'objets" },
  oneWord: 'en un seul mot', noAccent: 'sans accent', allCaps: 'en majuscules', allSmall: 'en minuscules', cap: (x) => `avec ${x} en majuscule`, caps: (x) => `avec ${x} en majuscules`, only: (s) => s.replace('avec', 'avec seulement'),
  small: 'petit', big: 'grand', openQuote: 'ouvrez les guillemets', closeQuote: 'fermez les guillemets', degree: 'degré',
  nth: ['premier', 'deuxième', 'troisième', 'quatrième', 'cinquième', 'sixième', 'septième', 'huitième', 'neuvième'],
  square: 'entre crochets', guillemets: 'entre guillemets', dot: 'point', dots: 'point point', star: 'étoile',
  signs: { '()': 'parenthèses', '(': 'parenthèse ouvrante', ')': 'parenthèse fermante', '[': 'crochet ouvrant', ']': 'crochet fermant', '{': 'accolade ouvrante', '}': 'accolade fermante',
    '/': 'slash', ':': 'deux-points', ':=': 'deux-points égal', '=': 'égal', '==': 'double égal', '!=': "point d'exclamation égal", '<': 'inférieur à', '>': 'supérieur à', '<=': 'inférieur ou égal à', '>=': 'supérieur ou égal à',
    '+': 'plus', '-': 'moins', '*': 'étoile', '%': 'pourcent', '..': 'point point', '&&': 'et commercial et commercial', '||': 'barre barre', '_': 'tiret bas', ',': 'virgule' },
};
const EN = {
  quote: (s) => `“${s}”`, and: 'and', none: 'nothing',
  automaton: 'Automaton', communication: 'Communication diagram',
  kinds: { class: 'Class diagram', usecase: 'Use case diagram', sequence: 'Sequence diagram', state: 'State diagram', activity: 'Activity diagram', object: 'Object diagram' },
  oneWord: 'one word', noAccent: '', allCaps: 'all caps', allSmall: 'in lower case', cap: (x) => `with a capital ${x}`, caps: (x) => `with capitals ${x}`, only: (s) => s.replace('with', 'with only'),
  small: 'small', big: 'capital', openQuote: 'open quote', closeQuote: 'close quote', degree: 'degree sign',
  nth: ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth'],
  square: 'in square brackets', guillemets: 'in guillemets', dot: 'point', dots: 'dot dot', star: 'star',
  signs: { '()': 'parentheses', '(': 'open parenthesis', ')': 'close parenthesis', '[': 'open bracket', ']': 'close bracket', '{': 'open brace', '}': 'close brace',
    '/': 'slash', ':': 'colon', ':=': 'colon equals', '=': 'equals', '==': 'double equals', '!=': 'exclamation mark equals', '<': 'less than', '>': 'greater than', '<=': 'less than or equal to', '>=': 'greater than or equal to',
    '+': 'plus', '-': 'minus', '*': 'star', '%': 'percent', '..': 'dot dot', '&&': 'and and', '||': 'bar bar', '_': 'underscore', ',': 'comma' },
};
const wordsOf = (lang) => (lang === 'fr' ? FR : EN);
/** « de » + « le point » → « du point » */
const from_ = (s) => (s.startsWith('le ') ? `du ${s.slice(3)}` : `de ${s}`);
const inWords = (items, w) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${w.and} ${items[items.length - 1]}`);
const chunks = (list, n) => { const out = []; for (let k = 0; k < list.length; k += n) out.push(list.slice(k, k + n)); return out; };

/* ── the words: as they are shown, or as they are said ── */

const JOINED = /\p{Ll}\p{Lu}/u;
/** The pieces of a name: créerNuméroSuivi → créer, Numéro, Suivi. */
const piecesOf = (word) => word.split('_').flatMap((p) => p.replace(/(\p{Ll})(\p{Lu})/gu, '$1 $2').replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, '$1 $2')
  .replace(/(\p{L})(\d)/gu, '$1 $2').replace(/(\d)(\p{L})/gu, '$1 $2').split(' ')).filter(Boolean);
const isCaps = (word) => /\p{Lu}[\d_]*\p{Lu}/u.test(word) && word === word.toUpperCase();

// Usual names of these diagrams that take an accent in French: without it in the answer, that is said.
const ACCENTED = new Set(('abonne abonnes abonnee acces role activite adherent adherents adhesion aeroport agregation annee annulee arret arreter arrivee beneficiaire bibliotheque ' +
  'caracteristique categorie cle cles completer controle controler cout creation creee creer creneau credite crediter debiter debut declarer declencher decrementer delai demarrer ' +
  'departement depense deposer depot desactiver deselectionner detail details deverrouille deverrouiller duree echeance echec ecole ecran ecrire ecriture editer editeur edition electrique element elements ' +
  'eleve eleves employe employes energie entete entree envoyee epreuve equipage equipages equipe equipes etage etape etapes etat etats etudiant etudiants evaluation evaluer evenement evenements ' +
  'expediee expedier fermee generateur generer genere hopital identite incrementer intitule libelle liberer livree materiel medecin medecins memoire methode metier modele modifiee negocier numero numeros ' +
  'operateur operation operations payee periode prefere prenom prenoms preparation preparer preparee presence presenter prevenir probleme propriete quantite reception recuperer reduction reference referentiel ' +
  'pret prets prete pretes refusee region reglement regler remuneration reparation reparer repertoire reponse repondre reseau reservation reservations reserver resultat resultats reussi salarie salaries scenario seance seances securite siege sieges ' +
  'selection selectionner serie societe specialite supprimee systeme telecharger telephone temperature terminee tete theme unite universite validee vehicule vehicules velo velos verification verifier videotheque').split(' '));

// what a label is made of: «stereotype», a number, a name, a sign, anything else
const LABEL = /«\s*[^«»]*»|\d+(?:[.,:]\d+)*|[\p{L}_$][\p{L}\p{N}_$]*|\(\)|\.\.(?!\.)|:=|[=!<>]=|&&|\|\||[()[\]{}<>=/:+*%,]|\s+|[\s\S]/gu;

/**
 * How names and labels are put in a step. `quote`: a label to write; `code`: a line of code to write;
 * `ref`: what is already on the drawing; `mult`: a multiplicity. Shown, they are Markdown. Spoken,
 * they are words: a listener must be able to write "sInscrire(m : Module)" from them alone. In
 * dictation a joined name is said to be one word, with its capitals: whole the first time, then only
 * "en un seul mot" when it is written again, and nothing when it is only pointed at. A small letter
 * that is said by its name could be a capital one: "petit V", "I D, en minuscules", "N B Heures, avec
 * seulement H en majuscule".
 */
function wording(lang, { spoken = false, dictation = false, voices = 'answer' } = {}) {
  const w = wordsOf(lang);
  const tick = (s) => `\`${String(s).replace(/`/g, "'")}\``;
  if (!spoken) {
    return {
      ...w, dictation: false, next: () => {}, raw: w.quote, code: tick, mult: tick, values: tick, stereo: (s) => `«${s}»`,
      quote: (s) => (/[\p{L}\p{N}]\(|_|\p{Ll}\p{Lu}/u.test(s) && !/['’]/.test(s) ? tick(s) : w.quote(s)),
      ref: (s, isCode) => (isCode ? tick(s) : w.quote(s)),
    };
  }
  const known = new Set(), here = new Set();                             // names said so far; in this step
  const isSpecial = (word) => /\p{L}/u.test(word) && (JOINED.test(word) || word.includes('_') || isCaps(word) || /\p{L}{2}\d|\d\p{L}{2}/u.test(word)
    || (dictation && lang === 'fr' && ACCENTED.has(word.toLowerCase())));
  const isLetter = (word) => /^\p{L}\d*$/u.test(word);
  const spelled = (piece, name) => /^\p{Ll}{2,4}$/u.test(piece) && ` ${name} `.includes(` ${piece.toUpperCase().split('').join(' ')} `);
  /** In dictation: a name of small letters only that could be heard as an abbreviation in capitals. */
  const small = new Map();
  const isSmall = (word) => {
    if (!dictation || !/^\p{Ll}{2,4}\d*$/u.test(word)) return false;
    if (!small.has(word)) small.set(word, /\d/.test(word) || spelled(word, codeToSpeech(word, lang, { inline: true, voices }).trim()));
    return small.get(word);
  };
  const hint = (word, name, write, inCaps) => {
    if (!dictation || here.has(word)) return '';
    const again = known.has(word);
    if (again && !write) return '';
    here.add(word);
    known.add(word);
    const pieces = piecesOf(word);
    const joined = !word.includes('_') && pieces.length > 1 && (JOINED.test(word) || name.split(' ').some((p) => /\p{L}{2}/u.test(p))) && !isSmall(word);
    if (again) return joined ? w.oneWord : '';
    const capitals = pieces.filter((p) => /^\p{Lu}/u.test(p)).map((p) => (p.length > 1 && isCaps(p) ? (p.length <= 3 ? p.split('').join(' ') : p.toLowerCase()) : p[0]));
    const inside = capitals.length > (/^\p{Lu}/u.test(word) ? 1 : 0);        // a capital at the start only is how names of classes are written
    const said = capitals.length && inWords(capitals, w), some = said && (said.length === 1 ? w.cap(said) : w.caps(said));
    return [joined && w.oneWord, isSmall(word) ? w.allSmall : isCaps(word) ? !inCaps && w.allCaps : inside && (pieces.some((p) => spelled(p, name)) ? w.only(some) : some),
      lang === 'fr' && pieces.some((p) => ACCENTED.has(p.toLowerCase())) && w.noAccent].filter(Boolean).join(', ');
  };
  /** One name, then how it is written. */
  const nameOf = (word, write, inCaps) => {
    if (isLetter(word)) return `${write ? `${/^\p{Ll}/u.test(word) ? w.small : w.big} ` : ''}${word[0].toUpperCase()}${word.length > 1 ? ` ${word.slice(1)}` : ''}`;
    let name = codeToSpeech(word, lang, { inline: true, voices }).trim();
    if (JOINED.test(word) && !name.includes(' ')) name = piecesOf(word).join(' ');         // nouvelÉtat
    const how = hint(word, name.replace(/[^\p{L}\p{N}\s]/gu, ''), write, inCaps);
    return how ? `${name}, ${how},` : name;
  };
  const tidy = (s) => s.replace(/\s+/g, ' ').replace(/ ([,.])/g, '$1').replace(/,(?:\s*,)+/g, ',').trim();
  const text = (s, write) => {
    const calls = [];                                                    // for each open parenthesis: is it a call?
    let prev = '', open = false;
    const quotes = dictation && (String(s).match(/"/g) || []).length % 2 === 0;
    // a letter alone is a name between two signs: "poser(x)", "x = 3"; not in "l'heure", "20 °C"
    const signAt = (all, k, way) => { const x = /^\s+$/.test(all[k + way] || '') ? all[k + 2 * way] : all[k + way]; return x === undefined ? 1 : /^(?:[()=<>:+*,]|[:=!<>]=|\(\))$/.test(x) ? 2 : 0; };
    const alone = (all, k) => { const a = signAt(all, k, -1), b = signAt(all, k, 1); return a && b && a + b > 2; };
    const out = (String(s).match(LABEL) || []).map((t, k, all) => {
      const before = prev;
      prev = t;
      if (t === '"' && quotes) { open = !open; return ` ${open ? w.openQuote : w.closeQuote} `; }
      if (t === '°' && open && /^n$/i.test(before)) return ` ${w.degree} `;
      if (/^«/.test(t)) { const x = t.slice(1, -1).trim(); return dictation && x ? ` ${x} ${w.guillemets} ` : t; }
      if (/^\d/.test(t)) return /^\d+(?:\.\d+)+$/.test(t) ? t.split('.').join(` ${w.dot} `) : t;
      if (/^[\p{L}_$]/u.test(t)) return isSpecial(t) || (dictation && write && isLetter(t) && alone(all, k)) ? nameOf(t, write) : t;
      if (t === '(') calls.push(/^[\p{L}_$]/u.test(before));
      const inCall = calls[calls.length - 1];
      if (t === ')') calls.pop();
      if (t === ',') return inCall ? ` ${w.signs[t]} ` : t;
      if (t === '-') return /^\s/.test(all[k + 1] || '') && /^\s/.test(before) ? w.signs[t] : t;
      return Object.prototype.hasOwnProperty.call(w.signs, t) ? ` ${w.signs[t]} ` : t;
    }).join('');
    return tidy(out);
  };
  /** A line of code: the code reader says it; the names that need more words are put back after it. */
  const code = (s, write = true, inCaps = false) => {
    const names = [];
    // (a class called A is written like every class, with a capital)
    const src = String(s).replace(/[\p{L}_$][\p{L}\p{N}_$]*/gu, (word) => {
      if (!isSpecial(word) && !(dictation && !isCaps(word) && ((isLetter(word) && !(word === s && /^\p{Lu}/u.test(word))) || isSmall(word)))) return word;
      names.push(word);
      const n = names.length - 1;
      return `zouav${String.fromCharCode(97 + Math.floor(n / 26) % 26, 97 + n % 26)}`;
    });
    if (names.length > 600) return codeToSpeech(s, lang, { inline: true, voices });
    let said = codeToSpeech(src, lang, { inline: true, dictation, voices });
    // the capital of a class name is not said, and "()" is one sign
    said = said.replace(lang === 'fr' ? /majuscule (?=[^\p{L}\s]?\p{Lu})/gu : /capital (?=[^\p{L}\s]?\p{Lu})/gu, '');
    said = lang === 'fr' ? said.replace(/parenthèse ouvrante parenthèse fermante/g, w.signs['()']) : said.replace(/open parenthesis close parenthesis/g, w.signs['()']);
    if (dictation) said = said.replace(lang === 'fr' ? / espace (?=ouvrez les guillemets)/g : / space (?=open quote)/g, ' ');
    return tidy(said.replace(/zouav([a-z])([a-z])/g, (_, a, b) => nameOf(names[(a.charCodeAt(0) - 97) * 26 + b.charCodeAt(0) - 97], write, inCaps)));
  };
  const quoted = (s, write) => {
    const guard = /^\s*\[([^\][]*)\]\s*$/.exec(s);
    const said = text(guard ? guard[1] : s, write).replace(/,$/, '');
    return guard ? `${w.quote(said)} ${w.square}` : w.quote(said);
  };
  return {
    ...w, dictation, next: () => here.clear(), raw: w.quote,
    quote: (s) => quoted(s, true),
    code: (s) => code(s),
    values: (s) => code(s, true, true),
    stereo: (s) => { const first = dictation && !known.has(`«${s}`); known.add(`«${s}`); return first ? `${w.quote(text(s, true))} ${w.guillemets}` : `«${s}»`; },
    ref: (s, isCode) => (isCode ? code(s, false) : quoted(s, false)),
    mult: (s) => String(s).replace(/\.\./g, ` ${w.dots} `).replace(/\*/g, w.star).trim(),
  };
}

/** "0..*" → "0 à plusieurs" for a sentence. */
function howMany(m, fr) {
  const s = String(m || '').trim().replace(/\s+/g, '');
  const many = fr ? 'plusieurs' : 'many';
  const word = (x) => (/^(?:\*|n|m)$/i.test(x) ? many : x);
  const r = /^(\w+)\.\.(\w+|\*)$/.exec(s);
  if (r) return `${word(r[1])} ${fr ? 'à' : 'to'} ${word(r[2])}`;
  if (/^(?:\*|n)$/i.test(s)) return `0 ${fr ? 'à' : 'to'} ${many}`;
  return /^\d+$/.test(s) ? s : '';
}

export const umlKind = (model, lang) => (model.automaton ? wordsOf(lang).automaton : model.communication ? wordsOf(lang).communication : wordsOf(lang).kinds[model.type] || 'UML');

/** What to say when a part of the diagram could not be read; '' when nothing is missing. */
export function umlSkipped(model, lang) {
  const n = model.skipped.length;
  if (!n) return '';
  if (lang === 'fr') return `Attention, il manque quelque chose à ce dessin : ${n} ${n > 1 ? "lignes n'ont pas pu être lues" : "ligne n'a pas pu être lue"}.`;
  return `Careful, something is missing from this drawing: ${n} ${n > 1 ? 'lines' : 'line'} could not be read.`;
}

/** One sentence before the steps: "Diagramme de classes. Gestion de stock. 12 étapes." */
export function umlIntro(model, lang) {
  const n = umlSteps(model, lang).length;
  const title = model.title ? ` ${model.title}${/[.!?]$/.test(model.title) ? '' : '.'}` : '';
  const kind = umlKind(model, lang), told = same(model.title || '').startsWith(same(kind));      // the title says it already
  const lost = model.skipped.length ? ` ${umlSkipped(model, lang)}` : '';
  return `${told ? title.trim() : `${kind}.${title}`} ${n} ${lang === 'fr' ? (n > 1 ? 'étapes' : 'étape') : n > 1 ? 'steps' : 'step'}.${lost}`;
}

/** `how`: { spoken, dictation, voices }, for the words to say instead of the Markdown to show. As many steps either way. */
export function umlSteps(model, lang = 'fr', how = {}) {
  const fr = lang === 'fr';
  const w = wording(lang, how);
  const steps = [];
  const step = (text, show) => {
    steps.push({ text: text.replace(/,(?=\s*[.;:](?:\s|$))/g, '').replace(/,\s*,/g, ',').replace(/\s+/g, ' ').trim(), show });
    w.next();
  };
  if (model.type === 'sequence') sequenceSteps(model, fr, w, step);
  else if (model.type === 'activity') activitySteps(model, fr, w, step);
  else if (model.automaton) automatonSteps(model, fr, w, step);
  else graphSteps(model, fr, w, step);
  return steps;
}

function automatonSteps({ nodes, edges, notes }, fr, w, step) {
  const name = (id) => w.raw(nodes[Number(id)].label);
  const all = (list) => inWords(list.map((n) => w.raw(n.label)), w);
  for (const part of chunks(nodes, 6)) {
    step(part.length > 1 ? (fr ? `${part.length} états, un cercle pour chacun, avec son nom dedans : ${all(part)}.` : `${part.length} states, a circle for each, with its name inside: ${all(part)}.`)
      : fr ? `Un état : un cercle, avec son nom dedans : ${all(part)}.` : `One state: a circle, with its name inside: ${all(part)}.`, part.map((n) => `n:${n.id}`));
  }
  for (const n of nodes) {
    if (n.fields.length) step(fr ? `Dans ${name(n.id)}, sous son nom : ${n.fields.map((m) => w.raw(m.text)).join(', ')}.` : `In ${name(n.id)}, under its name: ${n.fields.map((m) => w.raw(m.text)).join(', ')}.`, [`n:${n.id}`]);
  }
  for (const n of nodes) {
    if (n.initial) step(fr ? `Une petite flèche qui ne part de rien et arrive sur ${name(n.id)} : c'est l'état initial.` : `A short arrow that comes from nothing and points to ${name(n.id)}: it is the initial state.`, [`i:${n.id}`]);
  }
  const finals = nodes.filter((n) => n.accepting);
  if (finals.length) {
    step(finals.length > 1 ? (fr ? `Un deuxième cercle autour de ${all(finals)} : ce sont les états finaux.` : `A second circle around ${all(finals)}: they are the final states.`)
      : fr ? `Un deuxième cercle autour de ${all(finals)} : c'est l'état final.` : `A second circle around ${all(finals)}: it is the final state.`, finals.map((n) => `f:${n.id}`));
  }
  edges.forEach((e, k) => {
    const above = e.label ? (fr ? `, avec ${w.raw(e.label)} écrit dessus` : `, with ${w.raw(e.label)} written on it`) : '';
    step(e.from === e.to ? (fr ? `Une boucle sur ${name(e.from)}${above}.` : `A loop on ${name(e.from)}${above}.`)
      : fr ? `Flèche de ${name(e.from)} vers ${name(e.to)}${above}.` : `Arrow from ${name(e.from)} to ${name(e.to)}${above}.`, [`e:${k}`]);
  });
  notes.forEach((n, k) => step(fr ? `Une note${n.on ? ` à côté de ${name(n.on)}` : ''} : ${w.raw(n.text)}.` : `A note${n.on ? ` next to ${name(n.on)}` : ''}: ${w.raw(n.text)}.`, [`t:${k}`]));
}

function graphSteps(model, fr, w, step) {
  const { nodes, edges, groups, notes, type } = model;
  const { code } = w;
  const node = (id) => (String(id).startsWith('g') ? groups[Number(String(id).slice(1))] : nodes[Number(id)]);
  const isCode = type === 'class' || type === 'object';
  const isName = (label) => isCode && /^[\w:.]+$/.test(label);
  const frame = (k) => w.ref(groups[k].label);
  // two diamonds, two bars: which one
  const which = (n) => {
    const alike = nodes.filter((x) => x.kind === n.kind && x.group === n.group);
    return alike.length > 1 ? ` ${alike.indexOf(n) + 1}` : '';
  };
  const name = (id) => {
    const n = node(id);
    const its = n.group >= 0 && ['initial', 'final'].includes(n.kind) ? frame(n.group) : '';
    if (n.kind === 'initial') return its ? (fr ? `le départ de ${its}${which(n)}` : `the start of ${its}${which(n)}`) : `${fr ? 'le point de départ' : 'the start point'}${which(n)}`;
    if (n.kind === 'final') return its ? (fr ? `la fin de ${its}${which(n)}` : `the end of ${its}${which(n)}`) : `${fr ? 'le point final' : 'the end point'}${which(n)}`;
    if (n.kind === 'bar') return `${fr ? 'la barre' : 'the bar'}${which(n)}`;
    if (n.kind === 'choice') return `${fr ? 'le losange' : 'the diamond'}${which(n)}`;
    return w.ref(n.label, isName(n.label));
  };
  const written = (n) => (isName(n.label) ? code(n.label) : w.quote(n.label));
  const over = (n) => (n.stereo ? (fr ? `avec ${w.stereo(n.stereo)} au-dessus du nom` : `with ${w.stereo(n.stereo)} above the name`) : '');
  const labelOf = (n) => `${w.quote(n.label)}${n.stereo ? ` (${over(n)})` : ''}`;
  const of = (...kinds) => nodes.filter((n) => kinds.includes(n.kind));

  // 1. what holds the rest: the system, the packages
  if (type === 'usecase') {
    groups.forEach((g, k) => step(fr ? `Au milieu, dessinez un grand rectangle : le système. Écrivez ${w.quote(g.label)} en haut, à l'intérieur.`
      : `In the middle, draw a large rectangle: the system. Write ${w.quote(g.label)} at the top, inside.`, [`g:${k}`]));
    const actors = of('actor');
    const sides = actorSides(model);
    for (const side of ['left', 'right']) {
      const list = actors.filter((a) => sides.get(a.id) === side);
      if (!list.length) continue;
      const many = list.length > 1;
      const where = fr ? (side === 'left' ? 'À gauche' : 'À droite') : side === 'left' ? 'On the left' : 'On the right';
      step(fr ? `${where}, hors du rectangle, dessinez ${many ? `${list.length} bonshommes, un sous l'autre, avec leur nom dessous` : 'un bonhomme, avec son nom dessous'} : ${inWords(list.map(labelOf), w)}.`
        : `${where}, outside the rectangle, draw ${many ? `${list.length} stick figures, one below the other, each with its name underneath` : 'a stick figure with its name underneath'}: ${inWords(list.map(labelOf), w)}.`,
      list.map((a) => `n:${a.id}`));
    }
    // (one system: what is outside it is said; several: which one each oval is in)
    const cases = of('usecase');
    for (const at of groups.length ? [...groups.keys(), -1] : [-1]) {
      for (const part of chunks(cases.filter((n) => n.group === at), 5)) {
        const where = at >= 0 ? (groups.length > 1 ? (fr ? `Dans le rectangle ${frame(at)}` : `Inside the rectangle ${frame(at)}`) : fr ? 'Dans le rectangle' : 'Inside the rectangle')
          : groups.length ? (fr ? 'Hors du rectangle' : 'Outside the rectangle') : fr ? 'Au milieu' : 'In the middle';
        step(fr ? `${where}, dessinez ${part.length > 1 ? `${part.length} ovales, avec un nom dans chacun` : 'un ovale, avec son nom dedans'} : ${inWords(part.map((n) => w.quote(n.label)), w)}.`
          : `${where}, draw ${part.length > 1 ? `${part.length} ovals, with a name in each` : 'an oval with its name in it'}: ${inWords(part.map((n) => w.quote(n.label)), w)}.`,
        part.map((n) => `n:${n.id}`));
      }
    }
  } else {
    groups.forEach((g, k) => {
      if (g.kind === 'state') return;
      const inIt = nodes.filter((n) => n.group === k && n.label).map((n) => name(n.id));
      const holds = inIt.length ? (fr ? ` Dedans, vous mettrez ${inWords(inIt, w)}.` : ` It will hold ${inWords(inIt, w)}.`) : '';
      const where = g.parent >= 0 ? (fr ? `Dans ${frame(g.parent)}, dessinez` : `Inside ${frame(g.parent)}, draw`) : fr ? 'Dessinez' : 'Draw';
      step(fr ? `${where} un grand cadre nommé ${w.quote(g.label)}.${holds}` : `${where} a large frame named ${w.quote(g.label)}.${holds}`, [`g:${k}`]);
    });
  }

  // 2. the boxes
  if (type === 'class') {
    for (const n of of('class', 'interface', 'enum', 'box')) {
      const what = n.kind === 'interface' ? (fr ? `, avec ${w.stereo('interface')} écrit au-dessus` : `, with ${w.stereo('interface')} written above it`)
        : n.kind === 'enum' ? (fr ? `, avec ${w.stereo('enumeration')} écrit au-dessus` : `, with ${w.stereo('enumeration')} written above it`)
          : n.isAbstract ? (fr ? ', en italique car la classe est abstraite' : ', in italics because the class is abstract') : '';
      const also = n.stereo && !['interface', 'enum'].includes(n.kind) ? `, ${over(n)}` : '';
      const parts = n.fields.length && n.methods.length ? 3 : n.fields.length || n.methods.length ? 2 : 1;
      const list = (ms) => ms.map((m) => (n.kind === 'enum' && caps(ms) ? w.values : code)(`${m.visibility ? `${m.visibility} ` : ''}${m.text}`)).join(', ');
      const caps = (ms) => ms.every((m) => m.text === m.text.toUpperCase());
      const under = [...n.fields, ...n.methods].filter((m) => m.isStatic);
      step((fr ? `Classe ${code(n.label)} : un rectangle${parts > 1 ? ` coupé en ${parts} parties` : ''}. En haut, le nom ${code(n.label)}${what}${also}.`
        : `Class ${code(n.label)}: a rectangle${parts > 1 ? ` cut into ${parts} parts` : ''}. At the top, the name ${code(n.label)}${what}${also}.`), [`n:${n.id}`]);
      chunks(n.fields, 4).forEach((ms, k) => step(n.kind === 'enum' ? (fr ? `Dans ${code(n.label)}, les valeurs${caps(ms) ? ', en majuscules' : ''} : ${list(ms)}.` : `In ${code(n.label)}, the values${caps(ms) ? ', in capitals' : ''}: ${list(ms)}.`)
        : fr ? `Dans ${code(n.label)}, ${k ? 'les attributs suivants' : n.methods.length ? 'au milieu, les attributs' : 'en bas, les attributs'} : ${list(ms)}.` : `In ${code(n.label)}, ${k ? 'the next attributes' : n.methods.length ? 'in the middle, the attributes' : 'at the bottom, the attributes'}: ${list(ms)}.`, [`n:${n.id}`]));
      chunks(n.methods, 4).forEach((ms, k) => step(fr ? `Dans ${code(n.label)}, ${k ? 'les opérations suivantes' : 'en bas, les opérations'} : ${list(ms)}.`
        : `In ${code(n.label)}, ${k ? 'the next operations' : 'at the bottom, the operations'}: ${list(ms)}.`, [`n:${n.id}`]));
      if (under.length) step(fr ? `Soulignez ${inWords(under.map((m) => w.ref(m.text, true)), w)} : c'est statique.` : `Underline ${inWords(under.map((m) => w.ref(m.text, true)), w)}: static.`, [`n:${n.id}`]);
    }
  } else if (type === 'state') {
    const does = (g) => (g.fields && g.fields.length ? ` ${fr ? 'Sous son nom' : 'Under its name'} : ${g.fields.map((m) => w.quote(m.text)).join(', ')}.` : '');
    const frames = groups.map((g, k) => k).filter((k) => groups[k].kind === 'state');
    /** What stands directly in a frame, or outside them all (-1). */
    const content = (k) => {
      const mine = (...kinds) => of(...kinds).filter((n) => (frames.includes(n.group) ? n.group : -1) === k);
      const where = () => (k >= 0 ? (fr ? `Dans ${frame(k)}, ` : `In ${frame(k)}, `)
        : !frames.length ? '' : frames.length > 1 ? (fr ? 'Hors des grands rectangles, ' : 'Outside the large rectangles, ') : fr ? `Hors de ${frame(frames[0])}, ` : `Outside ${frame(frames[0])}, `);
      const first = (text) => { const t = `${where()}${text}`; return t[0].toUpperCase() + t.slice(1); };
      for (const n of mine('initial')) step(k >= 0 ? first(fr ? 'un petit rond noir plein : son départ.' : 'a small solid black dot: its start.')
        : first(fr ? 'le départ : un petit rond noir plein.' : 'the start: a small solid black dot.'), [`n:${n.id}`]);
      const states = mine('state', 'box', 'class');
      for (const part of chunks(states, 5)) {
        step(first(fr ? `${part.length > 1 ? `${part.length} états : un rectangle aux coins arrondis pour chacun` : 'un état : un rectangle aux coins arrondis'}, avec son nom : ${inWords(part.map(labelOf), w)}.`
          : `${part.length > 1 ? `${part.length} states: a rounded rectangle for each` : 'one state: a rounded rectangle'}, with its name: ${inWords(part.map(labelOf), w)}.`),
        part.map((n) => `n:${n.id}`));
      }
      for (const n of states) {
        if (n.fields.length) step(fr ? `Dans ${name(n.id)}, sous un trait : ${n.fields.map((m) => w.quote(m.text)).join(', ')}.` : `In ${name(n.id)}, under a line: ${n.fields.map((m) => w.quote(m.text)).join(', ')}.`, [`n:${n.id}`]);
      }
      for (const [kind, one, many] of [['choice', fr ? 'un petit losange pour le choix' : 'a small diamond for the choice', fr ? 'petits losanges pour les choix' : 'small diamonds for the choices'],
        ['bar', fr ? 'une barre épaisse pour ce qui se passe en parallèle' : 'a thick bar for what happens in parallel', fr ? 'barres épaisses pour ce qui se passe en parallèle' : 'thick bars for what happens in parallel']]) {
        const list = mine(kind);
        if (list.length === 1) step(first(`${one}.`), [`n:${list[0].id}`]);
        else if (list.length) step(first(fr ? `${list.length} ${many} : ${inWords(list.map((n) => name(n.id)), w)} (n'écrivez pas ces numéros).` : `${list.length} ${many}: ${inWords(list.map((n) => name(n.id)), w)} (do not write these numbers).`), list.map((n) => `n:${n.id}`));
      }
      for (const n of mine('final')) step(k >= 0 ? first(fr ? "un rond noir entouré d'un cercle : sa fin." : 'a black dot inside a circle: its end.')
        : first(fr ? "la fin : un rond noir entouré d'un cercle." : 'the end: a black dot inside a circle.'), [`n:${n.id}`]);
    };
    for (const k of frames) {
      const g = groups[k], text = fr ? `L'état composite ${w.quote(g.label)} : un grand rectangle aux coins arrondis, son nom en haut.` : `The composite state ${w.quote(g.label)}: a large rounded rectangle, its name at the top.`;
      const where = frames.includes(g.parent) ? (fr ? ` Il est dans ${frame(g.parent)}.` : ` It is inside ${frame(g.parent)}.`) : '';
      step(`${text}${where}${does(g)}`, [`g:${k}`]);
      content(k);
    }
    content(-1);
  } else if (type === 'object') {
    for (const n of nodes) {
      const extra = () => [...n.fields, ...n.methods].map((m) => code(m.text)).join(', ');
      const what = n.kind === 'actor' ? (fr ? 'un bonhomme nommé' : 'a stick figure named') : n.kind === 'database' ? (fr ? 'un cylindre nommé' : 'a cylinder named')
        : n.kind === 'object' ? (fr ? 'un rectangle, avec le nom souligné' : 'a rectangle, with the underlined name') : fr ? 'un rectangle nommé' : 'a rectangle named';
      step(`${fr ? 'Dessinez' : 'Draw'} ${what} ${written(n)}${n.stereo ? `, ${over(n)}` : ''}${n.fields.length + n.methods.length ? (fr ? `. Dessous, sous un trait : ${extra()}` : `. Below, under a line: ${extra()}`) : ''}.`, [`n:${n.id}`]);
    }
  }

  // 3. the links. An actor's use cases are joined together.
  const done = new Set();
  if (type === 'usecase') {
    for (const a of of('actor')) {
      const mine = edges.map((e, k) => ({ e, k })).filter(({ e }) => e.kind === 'assoc' && (e.from === a.id || e.to === a.id) && node(e.from === a.id ? e.to : e.from).kind === 'usecase');
      for (const part of chunks(mine, 5)) {
        for (const { k } of part) done.add(k);
        step(fr ? `Reliez ${name(a.id)} par un trait simple à ${inWords(part.map(({ e }) => name(e.from === a.id ? e.to : e.from)), w)}.`
          : `Join ${name(a.id)} with a plain line to ${inWords(part.map(({ e }) => name(e.from === a.id ? e.to : e.from)), w)}.`, part.map(({ k }) => `e:${k}`));
      }
    }
  }
  const hung = associationLinks(edges);
  // the class of a link comes after its link
  const inOrder = edges.map((e, k) => ({ e, k, at: hung.has(k) ? Math.max(k, hung.get(k).on) : k })).sort((x, y) => x.at - y.at || (hung.has(x.k) ? 1 : 0) - (hung.has(y.k) ? 1 : 0) || x.k - y.k);
  inOrder.forEach(({ e, k }) => {
    if (done.has(k)) return;
    const show = [`e:${k}`];
    if (e.kind === 'assocclass') {
      const [a, b] = e.pair;
      // two links between these classes: the one it hangs on is said by its name, or else by its rank
      const { on, links } = hung.get(k), its = on >= 0 && links.length > 1 ? edges[on].label : '';
      const rank = on >= 0 && links.length > 1 && (!its || links.filter((n) => edges[n].label === its).length > 1) ? `${w.nth[links.indexOf(on)] || links.indexOf(on) + 1} ` : '';
      const which = its ? ` ${w.ref(its)}` : '';
      step(fr ? `Du milieu du ${rank}trait${which} entre ${name(a)} et ${name(b)}, tracez un trait en pointillés jusqu'à ${name(e.to)} : c'est ${type === 'object' ? "l'objet de ce lien" : "la classe d'association"}.`
        : `From the middle of the ${rank}line${which} between ${name(a)} and ${name(b)}, draw a dashed line to ${name(e.to)}: it is the ${type === 'object' ? 'object of this link' : 'association class'}.`, show);
      return;
    }
    const A = name(e.from), B = name(e.to);
    if (e.messages) {
      // each message: a small arrow of its own beside the line, that says who sends it
      e.messages.forEach((m, n) => {
        const text = w.quote(m.text), itself = m.from === m.to;
        const a = name(m.from), b = name(m.to);
        const drawn = n ? '' : itself ? (fr ? `Trait qui part de ${A} et revient à ${A}. ` : `Line that leaves ${A} and comes back to ${A}. `) : fr ? `Trait simple entre ${A} et ${B}. ` : `Plain line between ${A} and ${B}. `;
        const arrow = itself ? (fr ? `${n ? `Sur la boucle de ${a}` : 'À côté'}, une petite flèche` : `${n ? `On the loop of ${a}` : 'Beside it'}, a small arrow`)
          : fr ? `${n ? 'Sur le même trait' : 'À côté'}, une petite flèche de ${a} vers ${b}` : `${n ? 'On the same line' : 'Beside it'}, a small arrow from ${a} to ${b}`;
        step(`${drawn}${arrow}${fr ? `, avec ${text}` : `, with ${text}`}.`, show);
      });
      return;
    }
    const label = e.label ? w.quote(e.label) : '';
    const above = label ? (fr ? `, avec ${label} écrit dessus` : `, with ${label} written on it`) : '';
    // at each end: how many, and the role. A link from a class to itself: one end, then the other
    const itself = e.from === e.to, diamond = e.kind === 'compose' || e.kind === 'aggregate';
    const near = [[e.multFrom, e.roleFrom, A, itself && (diamond ? (fr ? 'du côté du losange' : 'on the side of the diamond') : e.kind === 'assoc' ? (fr ? 'à un bout' : 'at one end') : fr ? 'au départ de la flèche' : 'where the arrow starts')],
      [e.multTo, e.roleTo, B, itself && (e.kind === 'assoc' || diamond ? (fr ? "à l'autre bout" : 'at the other end') : fr ? 'à la pointe' : 'at its head')]]
      .filter(([m, r]) => m || r).map(([m, r, x, at]) => `${[m && w.mult(m), r && `${fr ? 'le rôle' : 'the role'} ${w.quote(r)}`].filter(Boolean).join(` ${w.and} `)} ${at || (fr ? `à côté de ${x}` : `next to ${x}`)}`);
    const small = [[e.qualFrom, itself ? (fr ? 'À un bout' : 'At one end') : fr ? `Du côté de ${A}` : `On the side of ${A}`], [e.qualTo, itself ? (fr ? "À l'autre bout" : 'At the other end') : fr ? `Du côté de ${B}` : `On the side of ${B}`]].filter(([q]) => q).map(([q, at]) => (fr ? ` ${at}, le trait part d'un petit rectangle collé à la classe, avec ${w.quote(q)} écrit dedans : association qualifiée.`
      : ` ${at}, the line starts from a small rectangle against the class, with ${w.quote(q)} written in it: a qualified association.`)).join('');
    const mults = small + (near.length ? (fr ? ` Écrivez ${near.join(e.roleFrom || e.roleTo || itself ? ', et ' : ' et ')}.` : ` Write ${near.join(e.roleFrom || e.roleTo || itself ? ', and ' : ' and ')}.`) : '');
    const ab = howMany(e.multTo, fr), ba = howMany(e.multFrom, fr);
    // (not in dictation: it sounds like something more to write)
    const read = ab && ba && type === 'class' && !itself && !w.dictation && !small ? (fr ? ` Cela veut dire : pour un ${A}, ${ab} ${B} ; pour un ${B}, ${ba} ${A}.` : ` It means: for one ${A}, ${ab} ${B}; for one ${B}, ${ba} ${A}.`) : '';
    if (e.kind === 'inherit') {
      step(fr ? `Trait plein de ${A} vers ${B}, terminé par un triangle vide du côté de ${B} : ${A} hérite de ${B}.`
        : `Solid line from ${A} to ${B}, ending in an empty triangle on the side of ${B}: ${A} inherits from ${B}.`, show);
    } else if (e.kind === 'realize') {
      step(fr ? `Trait en pointillés de ${A} vers ${B}, terminé par un triangle vide du côté de ${B} : ${A} réalise l'interface ${B}.`
        : `Dashed line from ${A} to ${B}, ending in an empty triangle on the side of ${B}: ${A} implements ${B}.`, show);
    } else if (e.kind === 'compose' || e.kind === 'aggregate') {
      const full = e.kind === 'compose';
      if (itself) step((fr ? `Trait plein qui part de ${A} et revient à ${A}${above}, avec un losange ${full ? 'noir' : 'vide'} à un bout : ${full ? 'composition' : 'agrégation'}.`
        : `Solid line that leaves ${A} and comes back to ${A}${above}, with ${full ? 'a black' : 'an empty'} diamond at one end: ${full ? 'composition' : 'aggregation'}.`) + mults, show);
      else step((fr ? `Trait plein entre ${A} et ${B}${above}, avec un losange ${full ? 'noir' : 'vide'} du côté de ${A} : ${full ? 'composition' : 'agrégation'}, ${A} est le tout et ${B} la partie.`
        : `Solid line between ${A} and ${B}${above}, with ${full ? 'a black' : 'an empty'} diamond on the side of ${A}: ${full ? 'composition' : 'aggregation'}, ${A} is the whole and ${B} the part.`) + mults + read, show);
    } else if (e.kind === 'include') {
      step(fr ? `Flèche en pointillés de ${A} vers ${B}, avec ${w.stereo('include')} écrit dessus : ${A} fait toujours ${B}.`
        : `Dashed arrow from ${A} to ${B}, with ${w.stereo('include')} written on it: ${A} always does ${B}.`, show);
    } else if (e.kind === 'extend') {
      step(fr ? `Flèche en pointillés de ${A} vers ${B}, avec ${w.stereo('extend')} écrit dessus${e.label ? ` et la condition ${w.quote(e.label)}` : ''} : ${A} s'ajoute à ${B}, mais pas toujours.`
        : `Dashed arrow from ${A} to ${B}, with ${w.stereo('extend')} written on it${e.label ? ` and the condition ${w.quote(e.label)}` : ''}: ${A} adds to ${B}, but not always.`, show);
    } else if (e.kind === 'transition') {
      step(e.from === e.to ? (fr ? `Flèche qui part ${from_(A)} et revient à ${A}${above}.` : `Arrow that leaves ${A} and comes back to ${A}${above}.`)
        : fr ? `Flèche ${from_(A)} vers ${B}${above}.` : `Arrow from ${A} to ${B}${above}.`, show);
    } else if (e.kind === 'depend' || e.kind === 'directed') {
      step((fr ? `Flèche ${e.kind === 'depend' ? 'en pointillés ' : ''}${itself ? `qui part de ${A} et revient à ${A}` : `de ${A} vers ${B}`}${above}.` : `${e.kind === 'depend' ? 'Dashed arrow' : 'Arrow'} ${itself ? `that leaves ${A} and comes back to ${A}` : `from ${A} to ${B}`}${above}.`) + mults + read, show);
    } else if (e.from === e.to) {
      step((fr ? `Trait qui part de ${A} et revient à ${A}${above}.` : `Line that leaves ${A} and comes back to ${A}${above}.`) + mults, show);
    } else {
      step((fr ? `Trait simple entre ${A} et ${B}${above}.` : `Plain line between ${A} and ${B}${above}.`) + mults + read, show);
    }
  });
  notes.forEach((n, k) => step(fr ? `Une note (rectangle au coin plié)${n.on ? `, reliée à ${name(n.on)} par des pointillés` : ''} : ${w.quote(n.text)}.`
    : `A note (rectangle with a folded corner)${n.on ? `, joined to ${name(n.on)} by a dashed line` : ''}: ${w.quote(n.text)}.`, [`t:${k}`]));
}

/** Which side of the system each actor stands: the ones who start things left, helpers and other systems right. */
export function actorSides(model) {
  const sides = new Map();
  const actors = model.nodes.filter((n) => n.kind === 'actor');
  for (const a of actors) sides.set(a.id, /second|system|syst[eè]me|externe|external/i.test(a.stereo) ? 'right' : 'left');
  // an actor and the one it inherits from stay together
  for (const e of model.edges) if (e.kind === 'inherit' && sides.has(e.from) && sides.has(e.to)) sides.set(e.from, sides.get(e.to));
  return sides;
}

function sequenceSteps(model, fr, w, step) {
  const { heads, events } = model;
  const shown = heads.map((h, k) => ({ h, k })).filter(({ h }) => h.created < 0);
  const { code } = w;
  const isName = (k) => /^[\w:. ]+$/.test(heads[k].label) && /[:_]|[a-z][A-Z]/.test(heads[k].label);
  const name = (k) => w.ref(heads[k].label, isName(k));
  const over = (h) => (h.stereo ? (fr ? ` (avec ${w.stereo(h.stereo)} au-dessus du nom)` : ` (with ${w.stereo(h.stereo)} above the name)`) : '');
  const written = (k) => `${isName(k) ? code(heads[k].label) : w.quote(heads[k].label)}${over(heads[k])}`;
  step(fr ? `En haut, de gauche à droite, ${shown.length} ${shown.length > 1 ? 'participants' : 'participant'} : ${inWords(shown.map(({ h, k }) => `${written(k)}${h.kind === 'actor' ? ' (un bonhomme)' : ''}`), w)}. Sous chacun, une longue ligne verticale en pointillés : sa ligne de vie.`
    : `At the top, from left to right, ${shown.length} participant${shown.length > 1 ? 's' : ''}: ${inWords(shown.map(({ h, k }) => `${written(k)}${h.kind === 'actor' ? ' (a stick figure)' : ''}`), w)}. Under each one, a long vertical dashed line: its lifeline.`, ['heads']);
  let bars = false;
  const ops = [];
  events.forEach((e, k) => {
    const show = [`m:${k}`];
    if (e.t === 'activate') { bars = true; return; }
    if (e.t === 'message') {
      const way = e.to > e.from ? (fr ? 'vers la droite' : 'to the right') : fr ? 'vers la gauche' : 'to the left';
      const above = !e.text ? '' : e.kind === 'create' ? '' : fr ? `, avec ${w.quote(e.text)} écrit dessus` : `, with ${w.quote(e.text)} written on it`;
      const on = () => (!e.text ? '' : fr ? `, avec ${w.quote(e.text)} écrit dessus` : `, with ${w.quote(e.text)} written on it`);
      if (e.found) step(fr ? `Message ${e.n} : une flèche qui arrive du bord gauche du dessin sur la ligne de ${name(e.to)}${above}.` : `Message ${e.n}: an arrow from the left edge of the drawing to the line of ${name(e.to)}${above}.`, show);
      else if (e.from === e.to) step(fr ? `Message ${e.n} : une flèche qui part de ${name(e.from)} et revient sur sa propre ligne${above}.` : `Message ${e.n}: an arrow that leaves ${name(e.from)} and comes back to its own line${above}.`, show);
      else if (e.kind === 'create') step(fr ? `Message ${e.n} : flèche en pointillés de ${name(e.from)} vers le rectangle ${written(e.to)}, dessiné seulement à cette hauteur : cet objet est créé ici${on()}.` : `Message ${e.n}: dashed arrow from ${name(e.from)} to the box ${written(e.to)}, drawn only at this height: the object is created here${on()}.`, show);
      else if (e.kind === 'reply') step(fr ? `Message ${e.n} : réponse, flèche en pointillés de ${name(e.from)} vers ${name(e.to)}, ${way}${above}.` : `Message ${e.n}: a reply, dashed arrow from ${name(e.from)} to ${name(e.to)}, ${way}${above}.`, show);
      else step(fr ? `Message ${e.n} : flèche pleine de ${name(e.from)} vers ${name(e.to)}, ${way}, à pointe ${e.kind === 'async' ? 'ouverte (asynchrone)' : 'noire (synchrone)'}${above}.`
        : `Message ${e.n}: solid arrow from ${name(e.from)} to ${name(e.to)}, ${way}, with ${e.kind === 'async' ? 'an open head (asynchronous)' : 'a black head (synchronous)'}${above}.`, show);
    } else if (e.t === 'open') {
      ops.push({ op: e.op, k });
      const why = { alt: fr ? 'un choix' : 'a choice', opt: fr ? 'facultatif' : 'optional', loop: fr ? 'une boucle' : 'a loop', par: fr ? 'en parallèle' : 'in parallel', break: fr ? 'une interruption' : 'an interruption' }[e.op];
      step(fr ? `Commencez un cadre autour des messages qui suivent. Dans son coin en haut à gauche : ${code(e.op)}${why ? ` (${why})` : ''}${e.guard ? `, puis la condition ${w.quote(e.guard)}` : ''}.`
        : `Start a frame around the next messages. In its top left corner: ${code(e.op)}${why ? ` (${why})` : ''}${e.guard ? `, then the condition ${w.quote(e.guard)}` : ''}.`, show);
    } else if (e.t === 'else') {
      const next = (ops[ops.length - 1] || {}).op === 'par' ? (fr ? 'ce qui se fait en même temps' : 'what happens at the same time') : fr ? "l'autre cas" : 'the other case';
      step(fr ? `Dans le cadre, une ligne horizontale en pointillés, puis ${next}${e.guard ? ` : ${w.quote(e.guard)}` : ''}.` : `Inside the frame, a horizontal dashed line, then ${next}${e.guard ? `: ${w.quote(e.guard)}` : ''}.`, show);
    } else if (e.t === 'close') {
      const { op, k: opened } = ops.pop();
      step(fr ? `Fermez le cadre ${code(op)}.` : `Close the ${code(op)} frame.`, [`m:${opened}`]);
    } else if (e.t === 'ref') step(fr ? `Un cadre ${code('ref')} sur ${inWords(e.over.map(name), w)} : ${w.quote(e.text)}.` : `A ${code('ref')} frame over ${inWords(e.over.map(name), w)}: ${w.quote(e.text)}.`, show);
    else if (e.t === 'note') step(fr ? `Une note à côté de ${name(e.at)} : ${w.quote(e.text)}.` : `A note next to ${name(e.at)}: ${w.quote(e.text)}.`, show);
    else if (e.t === 'destroy') step(fr ? `Une grande croix en bas de la ligne de ${name(e.at)} : l'objet est détruit.` : `A large cross at the bottom of the line of ${name(e.at)}: the object is destroyed.`, show);
  });
  if (bars) step(fr ? "Pour finir, un rectangle étroit sur la ligne de vie de chaque objet, du message qu'il reçoit jusqu'à sa réponse : il est actif." : 'Last, a narrow rectangle on the lifeline of each object, from the message it receives to its reply: it is active.', ['bars']);
}

function activitySteps(model, fr, w, step) {
  const { lanes, shapes, arrows } = model;
  if (lanes.length) {
    step(fr ? `Tracez ${lanes.length} ${lanes.length > 1 ? 'colonnes côte à côte, les couloirs' : 'colonne, le couloir'}, avec en haut : ${inWords(lanes.map((x) => w.quote(x)), w)}.`
      : `Draw ${lanes.length} column${lanes.length > 1 ? 's side by side, the swimlanes' : ', the swimlane'}, headed: ${inWords(lanes.map((x) => w.quote(x)), w)}.`, ['lanes']);
  }
  const lane = (s) => (lanes.length > 1 ? (fr ? `, dans le couloir ${w.ref(s.lane)}` : `, in the lane ${w.ref(s.lane)}`) : '');
  // a diamond or a bar with no name: which one, when there are several and it is not the one just drawn
  const about = activityMarks(model);
  const alike = (s) => shapes.filter((x) => x.kind === s.kind).length > 1;
  let latest = -1;
  const order = [...shapes].sort((a, b) => orderOf(model, a.k) - orderOf(model, b.k));
  // two shapes with the same text: the first, the second, once both are on the paper
  const twins = (s) => (s.text ? order.filter((x) => x.kind === s.kind && same(x.text) === same(s.text)) : [s]);
  const placed = new Set();
  const rank = (s) => { const all = twins(s); return all.filter((x) => placed.has(x.k)).length > 1 ? `${fr ? 'le' : 'the'} ${w.nth[all.indexOf(s)] || all.indexOf(s) + 1} ` : ''; };
  const texted = (s) => `${rank(s)}${w.ref(s.text)}`;
  const name = (s, precise = false) => {
    if (s.kind === 'action') return texted(s);
    if (s.kind === 'decision' && s.text) return precise ? `${rank(s) || (fr ? 'le ' : 'the ')}${fr ? 'losange' : 'diamond'} ${w.ref(s.text)}` : texted(s);
    const words = fr ? { start: 'le départ', stop: 'la fin', flowend: 'la fin du flux', merge: 'le losange de fusion', fork: 'la barre', join: 'la barre de fin', decision: 'le losange' }
      : { start: 'the start', stop: 'the end', flowend: 'the end of the flow', merge: 'the merge diamond', fork: 'the bar', join: 'the closing bar', decision: 'the diamond' };
    const mark = (precise || (alike(s) && s.k !== latest)) && about.get(s.k);
    if (!mark) return words[s.kind];
    const x = texted(shapes[mark.k]);
    const at = { above: fr ? 'au-dessus de' : 'above', under: fr ? 'sous' : 'under', of: fr ? 'de la décision' : 'of the decision' }[mark.where];
    return `${words[s.kind]} ${fr && at.endsWith(' de') ? `${at.slice(0, -3)} ${from_(x)}` : at === 'de la décision' ? (x.startsWith('le ') ? `du ${x.slice(3).replace(/ /, ' losange ')}` : `${at} ${x}`) : `${at} ${x}`}${mark.where === 'above' && lanes.length > 1 ? lane(s) : ''}`;
  };
  const inTo = (k) => arrows.map((a, n) => ({ ...a, n })).filter((a) => a.to === k);
  const pending = [];
  for (const s of order) {
    const coming = inTo(s.k);
    const now = coming.filter((a) => placed.has(a.from));
    for (const a of coming) if (!placed.has(a.from)) pending.push(a);
    placed.add(s.k);
    const from = now.map((a) => `${name(shapes[a.from])}${a.label ? (fr ? ` (avec ${w.quote(a.label)} écrit dessus)` : ` (with ${w.quote(a.label)} written on it)`) : ''}`);
    // several arrows, one with words on it: each arrow is said for itself
    const apart = now.length > 1 && now.some((a) => a.label);
    const arrow = !now.length ? '' : apart ? (fr ? `Flèche depuis ${from.join(', et flèche depuis ')}, vers ` : `Arrow from ${from.join(', and arrow from ')}, to `)
      : fr ? `${now.length > 1 ? 'Flèches' : 'Flèche'} depuis ${inWords(from, w)}, vers ` : `${now.length > 1 ? 'Arrows' : 'Arrow'} from ${inWords(from, w)}, to `;
    const nth = twins(s).indexOf(s), more = nth > 0 ? `${w.nth[nth] || nth + 1} ` : '';
    const what = {
      start: fr ? 'un rond noir plein, le départ' : 'a solid black dot, the start',
      stop: fr ? "un rond noir entouré d'un cercle, la fin" : 'a black dot inside a circle, the end',
      flowend: fr ? 'un cercle barré, la fin de ce flux' : 'a crossed circle, the end of this flow',
      action: fr ? `un ${more}rectangle aux coins arrondis, ${w.quote(s.text)}` : `a ${more}rounded rectangle, ${w.quote(s.text)}`,
      decision: fr ? `un ${more}losange, la décision${s.text ? ` ${w.quote(s.text)}` : ''}` : `a ${more}diamond, the decision${s.text ? ` ${w.quote(s.text)}` : ''}`,
      merge: fr ? 'un losange vide, où les chemins se rejoignent' : 'an empty diamond, where the paths meet',
      fork: fr ? 'une barre noire épaisse : la suite se fait en parallèle' : 'a thick black bar: what follows happens in parallel',
      join: fr ? 'une barre noire épaisse : on attend que tout soit fini' : 'a thick black bar: everything must be finished',
    }[s.kind];
    const text = `${arrow}${what}${lane(s)}.`;
    latest = s.k;
    step(text[0].toUpperCase() + text.slice(1), [`a:${s.k}`, ...now.map((a) => `e:${a.n}`)]);
  }
  for (const a of pending) {
    step(fr ? `Flèche qui remonte ${from_(name(shapes[a.from], shapes[a.from].kind === 'decision'))}${a.label ? ` (avec ${w.quote(a.label)} écrit dessus)` : ''} vers ${name(shapes[a.to], true)} : on recommence.`
      : `Arrow back up from ${name(shapes[a.from], shapes[a.from].kind === 'decision')}${a.label ? ` (with ${w.quote(a.label)} written on it)` : ''} to ${name(shapes[a.to], true)}: it starts again.`, [`e:${a.n}`]);
  }
}

/** What tells an unnamed diamond or bar of an activity from the others: { where: 'above' | 'under' | 'of', k: the shape with a text }. */
function activityMarks({ root, shapes, arrows }) {
  const marks = new Map();
  const beside = (s, where) => {                                         // the nearest text along the arrows
    const seen = new Set([s.k]);
    for (let k = s.k; ;) {
      const a = arrows.find((x) => (where === 'above' ? x.from === k : x.to === k) && !x.back);
      k = a ? (where === 'above' ? a.to : a.from) : -1;
      if (k < 0 || seen.has(k)) return;
      seen.add(k);
      if (shapes[k].text) { marks.set(s.k, { where, k }); return; }
      if (shapes[k].kind !== 'merge') return;
    }
  };
  const walk = (list) => {
    for (const b of list) {
      if (b.t === 'repeat') beside(b.first, 'above');
      if (b.t === 'if' && b.merge && b.s.text) marks.set(b.merge.k, { where: 'of', k: b.s.k });
      if (b.t === 'fork') { beside(b.s, 'under'); if (b.join) beside(b.join, 'under'); }
      for (const br of b.branches || []) walk(br.list);
      if (b.list) walk(b.list);
    }
  };
  walk(root);
  return marks;
}

/** The order in which an activity's shapes are drawn: down each branch, the closing diamond after its branches. */
export function activityOrder(model) {
  const out = [];
  const walk = (list) => {
    for (const b of list) {
      if (b.t === 'repeat') { out.push(b.first.k); walk(b.list); if (b.s) out.push(b.s.k); continue; }
      out.push(b.s.k);
      if (b.branches) for (const br of b.branches) walk(br.list);
      if (b.list) walk(b.list);
      if (b.merge) out.push(b.merge.k);
      if (b.join) out.push(b.join.k);
    }
  };
  walk(model.root);
  return out;
}
const orders = new WeakMap();
function orderOf(model, k) {
  if (!orders.has(model)) orders.set(model, activityOrder(model));
  return orders.get(model).indexOf(k);
}
