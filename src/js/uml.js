// UML diagrams. The AI writes a diagram in PlantUML (```plantuml … ```), a text notation it knows
// well. Here that text becomes a model, and the model becomes the steps to draw it by hand, in
// French or English. The same steps are read aloud, and shown one by one on the picture
// (uml-draw.js). No DOM: this also runs inside the iPhone app's speech engine.
//
//   parseUml(source)      → { type, title, … } or null when nothing can be drawn
//   umlSteps(model, lang) → [{ text, show }]  text: Markdown; show: keys of the elements it draws
//
// Keys: 'n:<id>' a node, 'i:<id>' and 'f:<id>' what marks a state of an automaton as initial and
// final, 'e:<k>' a link, 'g:<k>' a frame around nodes, 'm:<k>' an event of a
// sequence, 'heads' its objects, 'lanes' the swimlanes, 'a:<k>' a node of an activity.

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

function sourceLines(source) {
  return String(source || '').replace(/\r\n?/g, '\n').replace(/\/'[\s\S]*?'\//g, '')
    .replace(/^[ \t]*skinparam\b[^\n]*\{[^}]*\}/gim, '').replace(/^[ \t]*legend\b[\s\S]*?^[ \t]*end ?legend/gim, '').split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("'") && !/^@(?:start|end)uml/i.test(l)
      && !/^(?:skinparam|hide|show|scale|left to right|top to bottom|!|autonumber|center|header|footer|legend|endlegend|allowmixing|allow_mixing|set )/i.test(l));
}

function kindOf(lines) {
  const has = (re) => lines.some((l) => re.test(l));
  if (has(/^(?:start|stop)$/i) || has(/^:.*;$/) || has(/^\|[^|]+\|$/)) return 'activity';
  if (has(/^(?:abstract\s+class|abstract|class|interface|enum)\s+\S/i)) return 'class';
  if (has(/\[\*\]/) || has(/^state\s+\S/i)) return 'state';
  if (has(/^object\s+\S/i)) return 'object';
  if (has(/^usecase\s+\S/i) || has(/^\(.+\)/) || has(/(?:--|\.\.|->|\.>)\s*\(.+\)/)) return 'usecase';
  if (has(/^(?:participant|boundary|control|entity|collections|activate|alt|loop|opt)\b/i)) return 'sequence';
  if (has(/^(?:rectangle|node|component|database|package|cloud|storage|artifact)\b/i)) return 'object';
  if (has(new RegExp(`^(?:${NAME})\\s*<?-{1,2}>{0,2}\\s*(?:${NAME})\\s*:`, 'u'))) return 'sequence';
  if (has(LINK)) return 'class';
  return '';
}

/**
 * `skipped`: the lines that could not be read. The picture and the steps lack them, so they are shown
 * and said: a diagram with something missing must never look complete.
 */
export function parseUml(source) {
  const lines = sourceLines(source);
  const type = kindOf(lines);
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
  const add = (name, { id = '', kind, stereo = '' } = {}) => {
    const label = clean(unquote(name));
    const known = byKey.get(same(id || label));
    if (known) {
      if (kind && known.implied) { known.kind = kind; known.implied = false; known.group = group(); }
      if (stereo) known.stereo = stereo;
      return known;
    }
    const node = { id: `${nodes.length}`, label, kind: kind || type, stereo, group: group(), fields: [], methods: [], implied: !kind };
    nodes.push(node);
    byKey.set(same(id || label), node);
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
    return add(s);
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
    if (pair && type === 'class') {
      edges.push({ kind: 'assocclass', pair: [end(pair[0]).id, end(pair[1]).id], from: '', to: end(pair[2]).id, label: '', multFrom: '', multTo: '', dashed: true });
      continue;
    }
    m = LINK.exec(line);
    if (m) {
      const gFrom = groupAsNode(m[1]), gTo = groupAsNode(m[5]);
      const from = gFrom >= 0 ? null : end(m[1], 'from');
      const to = gTo >= 0 ? null : end(m[5], 'to');
      edges.push(link({ from: from ? from.id : `g${gFrom}`, to: to ? to.id : `g${gTo}`, arrow: m[3], multFrom: unquote(m[2]), multTo: unquote(m[4]), label: `${m[6] || ''} ${m[7] || ''}`.trim() }, type));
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
  for (const e of edges) { e.from = moved(e.from); e.to = moved(e.to); if (e.pair) e.pair = e.pair.map(moved); }
  if (!kept.length) return null;
  return { nodes: kept, edges, groups, notes: linked, skipped };
}

/** What a link is, from its arrow. The parent, the whole and the target of an arrow are always `to`, except for a diamond (`from`). */
function link({ from, to, arrow, multFrom, multTo, label }, type) {
  const left = /^(<\||[<*o+#x^}])/.exec(arrow)?.[1] || '';
  const right = /(\|>|[>*o+#x^{])$/.exec(arrow)?.[1] || '';
  const dashed = /\./.test(arrow);
  let text = clean(label).replace(/^[<>]\s+|\s+[<>]$/g, '');
  const stereo = /<<\s*(include|extends?|includes?|uses?)\s*>>/i.exec(text) || /^\s*(include|extend)s?\b/i.exec(text);
  const e = { from, to, multFrom, multTo, label: text, dashed, kind: 'assoc' };
  const swap = () => { [e.from, e.to] = [e.to, e.from]; [e.multFrom, e.multTo] = [e.multTo, e.multFrom]; };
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
      const rest = m[2].replace(/<<[^>]*>>|#\w+|order\s+\d+/gi, '').trim();
      const as = /^(.+?)\s+as\s+(.+)$/i.exec(rest);
      const flip = as && /^"/.test(as[2]) && !/^"/.test(as[1]);
      const k = add(as ? (flip ? as[2] : as[1]) : rest, as ? (flip ? as[1] : as[2]) : '', m[1].toLowerCase() === 'participant' ? 'object' : m[1].toLowerCase());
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
    if (from < 0 && to < 0) { skipped.push(line); continue; }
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
  const par = (s) => clean(s || '').replace(/^\(([\s\S]*)\)$/, '$1').trim();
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
  automaton: 'Automate',
  kinds: { class: 'Diagramme de classes', usecase: "Diagramme de cas d'utilisation", sequence: 'Diagramme de séquence', state: "Diagramme d'états-transitions", activity: "Diagramme d'activité", object: "Diagramme d'objets" },
};
const EN = {
  quote: (s) => `“${s}”`, and: 'and', none: 'nothing',
  automaton: 'Automaton',
  kinds: { class: 'Class diagram', usecase: 'Use case diagram', sequence: 'Sequence diagram', state: 'State diagram', activity: 'Activity diagram', object: 'Object diagram' },
};
const wordsOf = (lang) => (lang === 'fr' ? FR : EN);
/** « de » + « le point » → « du point » */
const from_ = (s) => (s.startsWith('le ') ? `du ${s.slice(3)}` : `de ${s}`);
const inWords = (items, w) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${w.and} ${items[items.length - 1]}`);
const code = (s) => `\`${String(s).replace(/`/g, "'")}\``;
const chunks = (list, n) => { const out = []; for (let k = 0; k < list.length; k += n) out.push(list.slice(k, k + n)); return out; };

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

export const umlKind = (model, lang) => (model.automaton ? wordsOf(lang).automaton : wordsOf(lang).kinds[model.type] || 'UML');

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
  const lost = model.skipped.length ? ` ${umlSkipped(model, lang)}` : '';
  return `${umlKind(model, lang)}.${title} ${n} ${lang === 'fr' ? (n > 1 ? 'étapes' : 'étape') : n > 1 ? 'steps' : 'step'}.${lost}`;
}

export function umlSteps(model, lang = 'fr') {
  const fr = lang === 'fr';
  const w = wordsOf(lang);
  const steps = [];
  const step = (text, show) => steps.push({ text: text.replace(/\s+/g, ' ').trim(), show });
  if (model.type === 'sequence') sequenceSteps(model, fr, w, step);
  else if (model.type === 'activity') activitySteps(model, fr, w, step);
  else if (model.automaton) automatonSteps(model, fr, w, step);
  else graphSteps(model, fr, w, step);
  return steps;
}

function automatonSteps({ nodes, edges, notes }, fr, w, step) {
  const name = (id) => w.quote(nodes[Number(id)].label);
  const all = (list) => inWords(list.map((n) => w.quote(n.label)), w);
  for (const part of chunks(nodes, 6)) {
    step(part.length > 1 ? (fr ? `${part.length} états, un cercle pour chacun, avec son nom dedans : ${all(part)}.` : `${part.length} states, a circle for each, with its name inside: ${all(part)}.`)
      : fr ? `Un état : un cercle, avec son nom dedans : ${all(part)}.` : `One state: a circle, with its name inside: ${all(part)}.`, part.map((n) => `n:${n.id}`));
  }
  for (const n of nodes) {
    if (n.fields.length) step(fr ? `Dans ${name(n.id)}, sous son nom : ${n.fields.map((m) => w.quote(m.text)).join(', ')}.` : `In ${name(n.id)}, under its name: ${n.fields.map((m) => w.quote(m.text)).join(', ')}.`, [`n:${n.id}`]);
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
    const above = e.label ? (fr ? `, avec ${w.quote(e.label)} écrit dessus` : `, with ${w.quote(e.label)} written on it`) : '';
    step(e.from === e.to ? (fr ? `Une boucle sur ${name(e.from)}${above}.` : `A loop on ${name(e.from)}${above}.`)
      : fr ? `Flèche de ${name(e.from)} vers ${name(e.to)}${above}.` : `Arrow from ${name(e.from)} to ${name(e.to)}${above}.`, [`e:${k}`]);
  });
  notes.forEach((n, k) => step(fr ? `Une note${n.on ? ` à côté de ${name(n.on)}` : ''} : ${w.quote(n.text)}.` : `A note${n.on ? ` next to ${name(n.on)}` : ''}: ${w.quote(n.text)}.`, [`t:${k}`]));
}

function graphSteps(model, fr, w, step) {
  const { nodes, edges, groups, notes, type } = model;
  const node = (id) => (String(id).startsWith('g') ? groups[Number(String(id).slice(1))] : nodes[Number(id)]);
  const isCode = type === 'class' || type === 'object';
  const name = (id) => {
    const n = node(id);
    if (n.kind === 'initial') return fr ? 'le point de départ' : 'the start point';
    if (n.kind === 'final') return fr ? 'le point final' : 'the end point';
    if (n.kind === 'bar') return fr ? 'la barre' : 'the bar';
    if (n.kind === 'choice' && !n.label) return fr ? 'le losange' : 'the diamond';
    return isCode && /^[\w:.]+$/.test(n.label) ? code(n.label) : w.quote(n.label);
  };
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
      step(fr ? `${where}, hors du rectangle, dessinez ${many ? `${list.length} bonshommes, un sous l'autre, avec leur nom dessous` : 'un bonhomme, avec son nom dessous'} : ${inWords(list.map((a) => w.quote(a.label)), w)}.`
        : `${where}, outside the rectangle, draw ${many ? `${list.length} stick figures, one below the other, each with its name underneath` : 'a stick figure with its name underneath'}: ${inWords(list.map((a) => w.quote(a.label)), w)}.`,
      list.map((a) => `n:${a.id}`));
    }
    for (const part of chunks(of('usecase'), 5)) {
      step(fr ? `Dans le rectangle, dessinez ${part.length > 1 ? `${part.length} ovales, avec un nom dans chacun` : 'un ovale, avec son nom dedans'} : ${inWords(part.map((n) => w.quote(n.label)), w)}.`
        : `Inside the rectangle, draw ${part.length > 1 ? `${part.length} ovals, with a name in each` : 'an oval with its name in it'}: ${inWords(part.map((n) => w.quote(n.label)), w)}.`,
      part.map((n) => `n:${n.id}`));
    }
  } else {
    groups.forEach((g, k) => { if (g.kind !== 'state') step(fr ? `Dessinez un grand cadre nommé ${w.quote(g.label)}.` : `Draw a large frame named ${w.quote(g.label)}.`, [`g:${k}`]); });
  }

  // 2. the boxes
  if (type === 'class') {
    for (const n of of('class', 'interface', 'enum', 'box')) {
      const what = n.kind === 'interface' ? (fr ? ', avec «interface» écrit au-dessus' : ', with «interface» written above it')
        : n.kind === 'enum' ? (fr ? ', avec «enumeration» écrit au-dessus' : ', with «enumeration» written above it')
          : n.isAbstract ? (fr ? ', en italique car la classe est abstraite' : ', in italics because the class is abstract') : '';
      const parts = n.fields.length && n.methods.length ? 3 : n.fields.length || n.methods.length ? 2 : 1;
      const list = (ms) => ms.map((m) => code(`${m.visibility ? `${m.visibility} ` : ''}${m.text}`)).join(', ');
      const caps = (ms) => ms.every((m) => m.text === m.text.toUpperCase());
      const under = [...n.fields, ...n.methods].filter((m) => m.isStatic).map((m) => code(m.text));
      step((fr ? `Classe ${code(n.label)} : un rectangle${parts > 1 ? ` coupé en ${parts} parties` : ''}. En haut, le nom ${code(n.label)}${what}.`
        : `Class ${code(n.label)}: a rectangle${parts > 1 ? ` cut into ${parts} parts` : ''}. At the top, the name ${code(n.label)}${what}.`), [`n:${n.id}`]);
      chunks(n.fields, 4).forEach((ms, k) => step(n.kind === 'enum' ? (fr ? `Dans ${code(n.label)}, les valeurs${caps(ms) ? ', en majuscules' : ''} : ${list(ms)}.` : `In ${code(n.label)}, the values${caps(ms) ? ', in capitals' : ''}: ${list(ms)}.`)
        : fr ? `Dans ${code(n.label)}, ${k ? 'les attributs suivants' : n.methods.length ? 'au milieu, les attributs' : 'en bas, les attributs'} : ${list(ms)}.` : `In ${code(n.label)}, ${k ? 'the next attributes' : n.methods.length ? 'in the middle, the attributes' : 'at the bottom, the attributes'}: ${list(ms)}.`, [`n:${n.id}`]));
      chunks(n.methods, 4).forEach((ms, k) => step(fr ? `Dans ${code(n.label)}, ${k ? 'les opérations suivantes' : 'en bas, les opérations'} : ${list(ms)}.`
        : `In ${code(n.label)}, ${k ? 'the next operations' : 'at the bottom, the operations'}: ${list(ms)}.`, [`n:${n.id}`]));
      if (under.length) step(fr ? `Soulignez ${inWords(under, w)} : c'est statique.` : `Underline ${inWords(under, w)}: static.`, [`n:${n.id}`]);
    }
  } else if (type === 'state') {
    const inside = (n) => (n.group >= 0 ? w.quote(groups[n.group].label) : '');
    for (const n of of('initial')) step(inside(n) ? (fr ? `Dans ${inside(n)}, un petit rond noir plein : son départ.` : `In ${inside(n)}, a small solid black dot: its start.`)
      : fr ? 'Le départ : un petit rond noir plein.' : 'The start: a small solid black dot.', [`n:${n.id}`]);
    const does = (g) => (g.fields && g.fields.length ? ` ${fr ? 'Sous son nom' : 'Under its name'} : ${g.fields.map((m) => w.quote(m.text)).join(', ')}.` : '');
    groups.forEach((g, k) => step(fr ? `L'état composite ${w.quote(g.label)} : un grand rectangle aux coins arrondis, son nom en haut. Les états qu'il contient vont dedans.${does(g)}`
      : `The composite state ${w.quote(g.label)}: a large rounded rectangle, its name at the top. The states it contains go inside.${does(g)}`, [`g:${k}`]));
    const states = of('state', 'box', 'class');
    for (const part of chunks(states, 5)) {
      step(fr ? `${part.length > 1 ? `${part.length} états : un rectangle aux coins arrondis pour chacun` : 'Un état : un rectangle aux coins arrondis'}, avec son nom : ${inWords(part.map((n) => w.quote(n.label)), w)}.`
        : `${part.length > 1 ? `${part.length} states: a rounded rectangle for each` : 'One state: a rounded rectangle'}, with its name: ${inWords(part.map((n) => w.quote(n.label)), w)}.`,
      part.map((n) => `n:${n.id}`));
    }
    for (const n of states) {
      if (n.fields.length) step(fr ? `Dans ${w.quote(n.label)}, sous un trait : ${n.fields.map((m) => w.quote(m.text)).join(', ')}.` : `In ${w.quote(n.label)}, under a line: ${n.fields.map((m) => w.quote(m.text)).join(', ')}.`, [`n:${n.id}`]);
    }
    if (of('choice').length) step(fr ? 'Un petit losange pour le choix.' : 'A small diamond for the choice.', of('choice').map((n) => `n:${n.id}`));
    if (of('bar').length) step(fr ? 'Une barre épaisse pour ce qui se passe en parallèle.' : 'A thick bar for what happens in parallel.', of('bar').map((n) => `n:${n.id}`));
    for (const n of of('final')) step(inside(n) ? (fr ? `Dans ${inside(n)}, un rond noir entouré d'un cercle : sa fin.` : `In ${inside(n)}, a black dot inside a circle: its end.`)
      : fr ? "La fin : un rond noir entouré d'un cercle." : 'The end: a black dot inside a circle.', [`n:${n.id}`]);
  } else if (type === 'object') {
    for (const n of nodes) {
      const extra = [...n.fields, ...n.methods].map((m) => code(m.text)).join(', ');
      const what = n.kind === 'actor' ? (fr ? 'un bonhomme nommé' : 'a stick figure named') : n.kind === 'database' ? (fr ? 'un cylindre nommé' : 'a cylinder named')
        : n.kind === 'object' ? (fr ? 'un rectangle, avec le nom souligné' : 'a rectangle, with the underlined name') : fr ? 'un rectangle nommé' : 'a rectangle named';
      step(`${fr ? 'Dessinez' : 'Draw'} ${what} ${name(n.id)}${extra ? (fr ? `. Dessous, sous un trait : ${extra}` : `. Below, under a line: ${extra}`) : ''}.`, [`n:${n.id}`]);
    }
  }

  // 3. the links. An actor's use cases are joined together.
  const done = new Set();
  if (type === 'usecase') {
    for (const a of of('actor')) {
      const mine = edges.map((e, k) => ({ e, k })).filter(({ e }) => e.kind === 'assoc' && (e.from === a.id || e.to === a.id) && node(e.from === a.id ? e.to : e.from).kind === 'usecase');
      for (const part of chunks(mine, 5)) {
        for (const { k } of part) done.add(k);
        step(fr ? `Reliez ${w.quote(a.label)} par un trait simple à ${inWords(part.map(({ e }) => name(e.from === a.id ? e.to : e.from)), w)}.`
          : `Join ${w.quote(a.label)} with a plain line to ${inWords(part.map(({ e }) => name(e.from === a.id ? e.to : e.from)), w)}.`, part.map(({ k }) => `e:${k}`));
      }
    }
  }
  edges.forEach((e, k) => {
    if (done.has(k)) return;
    const show = [`e:${k}`];
    if (e.kind === 'assocclass') {
      const [a, b] = e.pair;
      step(fr ? `Du milieu du trait entre ${name(a)} et ${name(b)}, tracez un trait en pointillés jusqu'à ${name(e.to)} : c'est la classe d'association.`
        : `From the middle of the line between ${name(a)} and ${name(b)}, draw a dashed line to ${name(e.to)}: it is the association class.`, show);
      return;
    }
    const A = name(e.from), B = name(e.to);
    const label = e.label ? (isCode && type === 'class' ? w.quote(e.label) : w.quote(e.label)) : '';
    const above = label ? (fr ? `, avec ${label} écrit dessus` : `, with ${label} written on it`) : '';
    const near = [e.multFrom && (fr ? `${code(e.multFrom)} à côté de ${A}` : `${code(e.multFrom)} next to ${A}`), e.multTo && (fr ? `${code(e.multTo)} à côté de ${B}` : `${code(e.multTo)} next to ${B}`)].filter(Boolean);
    const mults = near.length ? (fr ? ` Écrivez ${inWords(near, w)}.` : ` Write ${inWords(near, w)}.`) : '';
    const ab = howMany(e.multTo, fr), ba = howMany(e.multFrom, fr);
    const read = ab && ba && type === 'class' ? (fr ? ` Cela veut dire : pour un ${A}, ${ab} ${B} ; pour un ${B}, ${ba} ${A}.` : ` It means: for one ${A}, ${ab} ${B}; for one ${B}, ${ba} ${A}.`) : '';
    if (e.kind === 'inherit') {
      step(fr ? `Trait plein de ${A} vers ${B}, terminé par un triangle vide du côté de ${B} : ${A} hérite de ${B}.`
        : `Solid line from ${A} to ${B}, ending in an empty triangle on the side of ${B}: ${A} inherits from ${B}.`, show);
    } else if (e.kind === 'realize') {
      step(fr ? `Trait en pointillés de ${A} vers ${B}, terminé par un triangle vide du côté de ${B} : ${A} réalise l'interface ${B}.`
        : `Dashed line from ${A} to ${B}, ending in an empty triangle on the side of ${B}: ${A} implements ${B}.`, show);
    } else if (e.kind === 'compose' || e.kind === 'aggregate') {
      const full = e.kind === 'compose';
      step((fr ? `Trait plein entre ${A} et ${B}${above}, avec un losange ${full ? 'noir' : 'vide'} du côté de ${A} : ${full ? 'composition' : 'agrégation'}, ${A} est le tout et ${B} la partie.`
        : `Solid line between ${A} and ${B}${above}, with ${full ? 'a black' : 'an empty'} diamond on the side of ${A}: ${full ? 'composition' : 'aggregation'}, ${A} is the whole and ${B} the part.`) + mults + read, show);
    } else if (e.kind === 'include') {
      step(fr ? `Flèche en pointillés de ${A} vers ${B}, avec «include» écrit dessus : ${A} fait toujours ${B}.`
        : `Dashed arrow from ${A} to ${B}, with «include» written on it: ${A} always does ${B}.`, show);
    } else if (e.kind === 'extend') {
      step(fr ? `Flèche en pointillés de ${A} vers ${B}, avec «extend» écrit dessus${e.label ? ` et la condition ${w.quote(e.label)}` : ''} : ${A} s'ajoute à ${B}, mais pas toujours.`
        : `Dashed arrow from ${A} to ${B}, with «extend» written on it${e.label ? ` and the condition ${w.quote(e.label)}` : ''}: ${A} adds to ${B}, but not always.`, show);
    } else if (e.kind === 'transition') {
      step(e.from === e.to ? (fr ? `Flèche qui part ${from_(A)} et revient à ${A}${above}.` : `Arrow that leaves ${A} and comes back to ${A}${above}.`)
        : fr ? `Flèche ${from_(A)} vers ${B}${above}.` : `Arrow from ${A} to ${B}${above}.`, show);
    } else if (e.kind === 'depend' || e.kind === 'directed') {
      step((fr ? `Flèche ${e.kind === 'depend' ? 'en pointillés ' : ''}de ${A} vers ${B}${above}.` : `${e.kind === 'depend' ? 'Dashed arrow' : 'Arrow'} from ${A} to ${B}${above}.`) + mults + read, show);
    } else if (e.from === e.to) {
      step((fr ? `Trait qui part de ${A} et revient à ${A}${above}.` : `Line that leaves ${A} and comes back to ${A}${above}.`)
        + (near.length ? (fr ? ` Écrivez ${inWords([e.multFrom, e.multTo].filter(Boolean).map(code), w)} aux deux bouts.` : ` Write ${inWords([e.multFrom, e.multTo].filter(Boolean).map(code), w)} at its ends.`) : ''), show);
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
  const name = (k) => (/^[\w:. ]+$/.test(heads[k].label) && /[:_]|[a-z][A-Z]/.test(heads[k].label) ? code(heads[k].label) : w.quote(heads[k].label));
  step(fr ? `En haut, de gauche à droite, ${shown.length} ${shown.length > 1 ? 'participants' : 'participant'} : ${inWords(shown.map(({ h, k }) => `${name(k)}${h.kind === 'actor' ? ' (un bonhomme)' : ''}`), w)}. Sous chacun, une longue ligne verticale en pointillés : sa ligne de vie.`
    : `At the top, from left to right, ${shown.length} participant${shown.length > 1 ? 's' : ''}: ${inWords(shown.map(({ h, k }) => `${name(k)}${h.kind === 'actor' ? ' (a stick figure)' : ''}`), w)}. Under each one, a long vertical dashed line: its lifeline.`, ['heads']);
  let bars = false;
  const ops = [];
  events.forEach((e, k) => {
    const show = [`m:${k}`];
    if (e.t === 'activate') { bars = true; return; }
    if (e.t === 'message') {
      const way = e.to > e.from ? (fr ? 'vers la droite' : 'to the right') : fr ? 'vers la gauche' : 'to the left';
      const text = e.text ? (/[()]/.test(e.text) ? code(e.text) : w.quote(e.text)) : '';
      const above = text ? (fr ? `, avec ${text} écrit dessus` : `, with ${text} written on it`) : '';
      if (e.from === e.to) step(fr ? `Message ${e.n} : une flèche qui part de ${name(e.from)} et revient sur sa propre ligne${above}.` : `Message ${e.n}: an arrow that leaves ${name(e.from)} and comes back to its own line${above}.`, show);
      else if (e.kind === 'create') step(fr ? `Message ${e.n} : flèche en pointillés de ${name(e.from)} vers le rectangle ${name(e.to)}, dessiné seulement à cette hauteur : cet objet est créé ici${above}.` : `Message ${e.n}: dashed arrow from ${name(e.from)} to the box ${name(e.to)}, drawn only at this height: the object is created here${above}.`, show);
      else if (e.kind === 'reply') step(fr ? `Message ${e.n} : réponse, flèche en pointillés de ${name(e.from)} vers ${name(e.to)}, ${way}${above}.` : `Message ${e.n}: a reply, dashed arrow from ${name(e.from)} to ${name(e.to)}, ${way}${above}.`, show);
      else step(fr ? `Message ${e.n} : flèche pleine de ${name(e.from)} vers ${name(e.to)}, ${way}, à pointe ${e.kind === 'async' ? 'ouverte (asynchrone)' : 'noire (synchrone)'}${above}.`
        : `Message ${e.n}: solid arrow from ${name(e.from)} to ${name(e.to)}, ${way}, with ${e.kind === 'async' ? 'an open head (asynchronous)' : 'a black head (synchronous)'}${above}.`, show);
    } else if (e.t === 'open') {
      ops.push({ op: e.op, k });
      const why = { alt: fr ? 'un choix' : 'a choice', opt: fr ? 'facultatif' : 'optional', loop: fr ? 'une boucle' : 'a loop', par: fr ? 'en parallèle' : 'in parallel', break: fr ? 'une interruption' : 'an interruption' }[e.op];
      step(fr ? `Commencez un cadre autour des messages qui suivent. Dans son coin en haut à gauche : ${code(e.op)}${why ? ` (${why})` : ''}${e.guard ? `, puis la condition ${w.quote(e.guard)}` : ''}.`
        : `Start a frame around the next messages. In its top left corner: ${code(e.op)}${why ? ` (${why})` : ''}${e.guard ? `, then the condition ${w.quote(e.guard)}` : ''}.`, show);
    } else if (e.t === 'else') {
      step(fr ? `Dans le cadre, une ligne horizontale en pointillés, puis l'autre cas${e.guard ? ` : ${w.quote(e.guard)}` : ''}.` : `Inside the frame, a horizontal dashed line, then the other case${e.guard ? `: ${w.quote(e.guard)}` : ''}.`, show);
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
    step(fr ? `Tracez ${lanes.length} ${lanes.length > 1 ? 'colonnes côte à côte, les couloirs' : 'colonne, le couloir'}, avec en haut : ${inWords(lanes.map(w.quote), w)}.`
      : `Draw ${lanes.length} column${lanes.length > 1 ? 's side by side, the swimlanes' : ', the swimlane'}, headed: ${inWords(lanes.map(w.quote), w)}.`, ['lanes']);
  }
  const lane = (s) => (lanes.length > 1 ? (fr ? `, dans le couloir ${w.quote(s.lane)}` : `, in the lane ${w.quote(s.lane)}`) : '');
  const name = (s) => {
    if (s.kind === 'action' || (s.kind === 'decision' && s.text)) return w.quote(s.text);
    const words = fr ? { start: 'le départ', stop: 'la fin', flowend: 'la fin du flux', merge: 'le losange de fusion', fork: 'la barre', join: 'la barre de fin', decision: 'le losange' }
      : { start: 'the start', stop: 'the end', flowend: 'the end of the flow', merge: 'the merge diamond', fork: 'the bar', join: 'the closing bar', decision: 'the diamond' };
    return words[s.kind];
  };
  const order = [...shapes].sort((a, b) => orderOf(model, a.k) - orderOf(model, b.k));
  const placed = new Set();
  const inTo = (k) => arrows.map((a, n) => ({ ...a, n })).filter((a) => a.to === k);
  const pending = [];
  for (const s of order) {
    const coming = inTo(s.k);
    const now = coming.filter((a) => placed.has(a.from));
    for (const a of coming) if (!placed.has(a.from)) pending.push(a);
    placed.add(s.k);
    const from = now.map((a) => `${name(shapes[a.from])}${a.label ? (fr ? ` (avec ${w.quote(a.label)} écrit dessus)` : ` (with ${w.quote(a.label)} written on it)`) : ''}`);
    const arrow = now.length ? (fr ? `${now.length > 1 ? 'Flèches' : 'Flèche'} depuis ${inWords(from, w)}, vers ` : `${now.length > 1 ? 'Arrows' : 'Arrow'} from ${inWords(from, w)}, to `) : '';
    const what = {
      start: fr ? 'un rond noir plein, le départ' : 'a solid black dot, the start',
      stop: fr ? "un rond noir entouré d'un cercle, la fin" : 'a black dot inside a circle, the end',
      flowend: fr ? 'un cercle barré, la fin de ce flux' : 'a crossed circle, the end of this flow',
      action: fr ? `un rectangle aux coins arrondis, ${w.quote(s.text)}` : `a rounded rectangle, ${w.quote(s.text)}`,
      decision: fr ? `un losange, la décision${s.text ? ` ${w.quote(s.text)}` : ''}` : `a diamond, the decision${s.text ? ` ${w.quote(s.text)}` : ''}`,
      merge: fr ? 'un losange vide, où les chemins se rejoignent' : 'an empty diamond, where the paths meet',
      fork: fr ? 'une barre noire épaisse : la suite se fait en parallèle' : 'a thick black bar: what follows happens in parallel',
      join: fr ? 'une barre noire épaisse : on attend que tout soit fini' : 'a thick black bar: everything must be finished',
    }[s.kind];
    const text = `${arrow}${what}${lane(s)}.`;
    step(text[0].toUpperCase() + text.slice(1), [`a:${s.k}`, ...now.map((a) => `e:${a.n}`)]);
  }
  for (const a of pending) {
    step(fr ? `Flèche qui remonte ${from_(name(shapes[a.from]))}${a.label ? ` (avec ${w.quote(a.label)} écrit dessus)` : ''} vers ${name(shapes[a.to])} : on recommence.`
      : `Arrow back up from ${name(shapes[a.from])}${a.label ? ` (with ${w.quote(a.label)} written on it)` : ''} to ${name(shapes[a.to])}: it starts again.`, [`e:${a.n}`]);
  }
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
