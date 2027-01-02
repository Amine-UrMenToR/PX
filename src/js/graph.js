// Graphs of an answer that are not UML (uml.js): bars, histogram, curves, trees, Venn, linear
// programs, networks… The AI writes only the data, in a ```graph block; the app works out the rest
// (heights, cumulated values, points of a curve, graduations, vertices), so that nothing on the
// drawing is guessed. The block becomes a model, and the model becomes the steps to draw it by hand,
// in French or English. The same steps are written above the drawing (graph-draw.js) and read aloud.
// No DOM: this also runs inside the iPhone app's speech engine.
//
//   parseGraph(source, lang) → { kind, title, … } or null when nothing can be drawn
//   graphSteps(model, lang)  → [{ text, show }]  text: Markdown; show: keys of the elements it draws

import { tidy, near, commonStep, plainMaths, formula, readNumber, number, exact, fraction, product, graduate, graduateFractions } from './graph-maths.js';

/** The names of the code blocks that are drawn. */
export const GRAPH_NAMES = 'graphs?|graphes?|graphiques?|charts?|plots?';
export const DRAWN_NAMES = `plantuml|puml|uml|${GRAPH_NAMES}`;
const FENCE = new RegExp(`^\\s*\`\`\`[ \\t]*(?:${GRAPH_NAMES})(?![\\p{L}\\p{N}_-])[ \\t]*([^\\n]*)\\n([\\s\\S]*?)(?:\`\`\`\\s*)?$`, 'iu');

/** The data inside a ```graph block, or null when the block is something else. */
export function graphSource(md) {
  const m = FENCE.exec(String(md || ''));
  return m ? `${m[1].trim() ? `type: ${m[1].trim()}\n` : ''}${m[2]}` : null;
}

/** A block that can't be drawn is a list of its lines: never code. */
export function graphLines(source) {
  return String(source || '').split('\n').map((l) => l.trim()).filter((l) => l && !/^type\s*[:=]/i.test(l)).map((l) => `- ${l}`).join('\n');
}

/* ───────────────────────────────── reading the block ───────────────────────────────── */

const bare = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/’/g, "'").replace(/[\s_]+/g, ' ').trim();

const TYPES = [
  ['automaton', /automat|^(?:n?afn|n?afd|afnd|nfa|dfa|ndfa|fsm|e nfa)\b|state (?:machine|diagram|graph)|transition (?:graph|diagram)|(?:graphe|diagramme) (?:de|des) (?:transitions?|etats)/],
  ['cdf', /^(?:cdf|(?:fonction de )?repartition|(?:cumulative )?distribution(?: function)?|step ?(?:function|graph|chart|plot)?|escalier|staircase)$/],
  ['tree', /tree|arbre|^ast$|branch/], ['histogram', /^histo/], ['cumulative', /cumul|ogive/],
  ['bars', /^(?:bars?|batons?|barres?|bar ?(?:chart|graph|plot|diagram)|(?:diagramme|graphique) (?:en|a) (?:batons?|barres?)|columns?|column chart|tuyaux d'orgue|sticks?|stick ?(?:chart|diagram|plot))$/],
  ['line', /^(?:lines?|line ?(?:chart|graph|plot)|polygone?(?: .*)?|evolution|serie chronologique|time series)$/],
  ['curve', /^(?:curves?|courbes?|functions?|fonctions?|plot|densit[ey]s?(?: .*)?)$/], ['scatter', /scatter|nuage|^points?$/],
  ['pie', /^pie|camembert|circulaire|secteurs/], ['box', /^box|moustache|^boite/], ['venn', /venn|ensembles|^sets?$/],
  ['lp', /^(?:lp|pl)$|linear prog|programmation lin|programme lin|methode graphique|graphical|^region/], ['gantt', /gantt|planning|schedule|ordonnancement/],
  ['network', /network|reseau|^graphe?s?$|pert|mpm|^flows?$|flot|digraph|^cpm$/], ['timing', /timing|chronogramme|waveform/], ['circuit', /circuit|logigramme|gates?$|portes/],
];

const KEYS = {
  title: /^(?:title|titre|nom|name)$/, scale: /^(?:scale|echelle)$/,
  x: /^(?:x|axe (?:des )?x|x[ -]axis|abscisses?|axe horizontal|horizontal(?: axis)?)$/, y: /^(?:y|axe (?:des )?y|y[ -]axis|ordonnees?|axe vertical|vertical(?: axis)?)$/,
  polygon: /^(?:frequency )?polygone?$/, median: /^mediane?$/, falling: /^(?:decreasing|falling|decroissante?s?)$/, mean: /^(?:mean(?: point)?|moyenne|point moyen)$/,
  regression: /^(?:regression|least squares|moindres carres)$/, line: /^(?:line|droite|asymptote)s?$/, point: /^points?$/, shade: /^(?:shade|shaded|hachures?|hachurer?|zone|surface|area)$/,
  letters: /^(?:letters?|lettres?)$/, given: /^(?:given|params?|parameters?|parametres?|avec|with)$/, products: /^(?:products?|produits?)$/, sets: /^(?:sets?|ensembles?)$/,
  level: /^(?:level(?: line)?|(?:droite de )?niveau)$/,
  path: /^(?:(?:simplex )?path|chemin(?: du simplexe)?|bold|gras|critical path|chemin critique)$/, critical: /^(?:critical|critiques?|critical tasks|taches critiques)$/, one: /^(?:(?:one|single)(?: (?:row|line|bar))?|une (?:seule )?ligne|rows?|lignes?)$/,
  initial: /^(?:initial(?: states?)?|start(?: states?)?|etats? initia(?:l|ux)|initiale?|depart|debut)$/, final: /^(?:finals?(?: states?)?|accept(?:ing|s)?(?: states?)?|etats? (?:final|finaux|finals|acceptants?|accepteurs?|terminal|terminaux)|finaux|finales?|acceptants?|terminaux)$/,
  marks: /^(?:marks?|marques?)$/, corners: /^(?:corners?|vertices|vertex|sommets?)$/, max: /^(?:max(?:imi[sz]er?)?|maximum)$/, min: /^(?:min(?:imi[sz]er?)?|minimum)$/,
  window: /^(?:window|fenetre|(?:x )?range|interval(?:le)?)$/, bits: /^(?:bits?|message|(?:suite|sequence|bit sequence)(?: binaire)?)$/, inputs: /^(?:inputs?|entrees?)$/, outputs: /^(?:outputs?|sorties?)$/,
};
const OPTIONS = {
  bars: ['x', 'y'], line: ['x', 'y'], histogram: ['x', 'y', 'polygon'], cumulative: ['x', 'y', 'median', 'falling'], cdf: ['x', 'y'],
  curve: ['x', 'y', 'shade', 'point', 'line', 'given', 'letters', 'window'], scatter: ['x', 'y', 'line', 'regression', 'mean'], tree: ['products'], pie: [], box: ['x'],
  venn: ['sets', 'shade'], lp: ['x', 'y', 'max', 'min', 'corners', 'point', 'level', 'path'], network: ['path', 'marks'], automaton: ['initial', 'final', 'path'], gantt: ['x', 'critical', 'one'], timing: ['x', 'bits'], circuit: ['inputs', 'outputs'],
};
const yes = (s) => /^(?:yes|oui|true|vrai|1|on|both|les deux)$/.test(bare(s));

const MATHS = /\\[A-Za-z]|[_^=<>≤≥∩∪]|^\p{L}['′’]*$|^\p{Lu}['′’]*\d*$|^\p{L}\([^()]*\)$|^[-+*/(){}[\].,;:|&!%]$|^\p{Lu}{2}$/u;
const OPERATOR = /^(?:max|min|exp|ln|log|sin|cos|tan|lim|sup|inf|[Cc]ard|det|dim|mod|pgcd|ppcm|gcd|lcm|Var|Cov|Bin|Poiss|Bern|frac|dfrac|overline|bar|text|mathcal|mathbb|mathrm)$/;
const SMALL_WORD = /^(?:en|de|du|la|le|les|un|une|of|in|to|by|per|par|et|ou|or|and|sur|on|si|if|au|aux|à|the|au[- ]moins)$/i;
const GREEK_NAME = /(^|[^\\\p{L}])(alpha|beta|gamma|lambda|theta|sigma|epsilon|mu|omega|delta)(?![\p{L}{])/gu;
const GREEK_ALONE = /^(?:alpha|beta|gamma|lambda|theta|sigma|epsilon|mu|omega|delta)$/;
const FUNCTION_NAME = /(^|[^\\\p{L}{])(max|min|exp|ln|log|sin|cos|tan)(?![\p{L}}])/gu;
/** Words inside a formula: "P(succès)" → "P(\text{succès})", "E.val" → "E.\text{val}". (Not the words of a language on a, b, c.) */
const inText = (s) => s.replace(/(\\[A-Za-z]+(?:\s*\{[^{}]*\})?)|\p{L}{2,}\d*/gu, (w, command) => (command || OPERATOR.test(w) || /^(?:[a-c]+|\p{Lu}+\d*|.{2}\d*)$/u.test(w) && !/^(?:id|nb)\d*$/.test(w) || !/^\p{L}\p{Ll}+\d*$/u.test(w) ? w : `\\text{${w}}`));
const tidyMaths = (s) => inText(s.trim().replace(GREEK_NAME, '$1\\$2').replace(FUNCTION_NAME, '$1\\$2')).replace(/_(\d{2,}|[i-n]{2}(?![A-Za-z]))/g, '_{$1}').replace(/(\d),(?=\d)/g, '$1{,}')
  .replace(/<=|≤/g, '\\leq ').replace(/>=|≥/g, '\\geq ').replace(/!=|≠/g, '\\neq ').replace(/∩/g, '\\cap ').replace(/∪/g, '\\cup ').replace(/(\d) ?\* ?(?=[\p{L}\d\\(])/gu, '$1 \\times ')
  .replace(/(^|[^\\])%/g, '$1\\%').replace(/(\\(?:leq|geq|neq|cap|cup) ) +/g, '$1');
/** "Prix y_i (en €)" → words and formulas apart; null when it is all words, or all maths. */
function mixed(s) {
  const tokens = [];
  let depth = 0;
  for (const c of s) {
    if (/\s/.test(c) && !depth) { tokens.push(''); continue; }
    if (!tokens.length) tokens.push('');
    tokens[tokens.length - 1] += c;
    if (/[([{]/.test(c)) depth++; else if (/[)\]}]/.test(c) && depth) depth--;
  }
  const wordy = (t) => { const w = t.replace(/[,.;:!?]+$/, ''); return !/\\/.test(w) && (SMALL_WORD.test(w) || /^[\p{L}'’-]{3,}$/u.test(w) && !OPERATOR.test(w) && !GREEK_ALONE.test(w) && !/^\p{Lu}+$/u.test(w) && !/^[a-c]+$/.test(w)); };
  const kinds = tokens.map((t) => (!t ? '' : wordy(t) || /^\((?:[^()]*\s)?(?:[^\d\s()=]{1,3}|[^()]*\p{L}{3,}[^()]*)\)$/u.test(t) && !/[\\_^=]/.test(t) ? 'w' : 'm'));
  if (!kinds.includes('w') || !tokens.some((t, k) => kinds[k] === 'm' && (/\\[A-Za-z]|[_^=<>≤≥∩∪]/.test(t) || /^[b-xz]$/.test(t) || t === 'y' && (k === tokens.length - 1 || tokens[k + 1][0] === '(')))) return null;
  const out = [];
  tokens.forEach((t, k) => { if (!t) return; const last = out[out.length - 1]; if (last && kinds[k] === 'm' && last.m) last.text += ` ${t}`; else out.push({ m: kinds[k] === 'm', text: t }); });
  return out.map((o) => { if (!o.m) return o.text; const end = /\s*[,;:.]+$/.exec(o.text), body = end ? o.text.slice(0, -end[0].length) : o.text; return /[\p{L}\d]/u.test(body) ? `$${tidyMaths(body)}$${end ? end[0] : ''}` : o.text; }).join(' ');
}
/** A name as it goes into a sentence: maths between dollars, words as they are. */
export function named(raw) {
  const s = String(raw || '').trim().replace(/^"(.*)"$/, '$1').replace(/\\\((.*?)\\\)/g, '$$$1$$');
  if (/^\\?\$$/.test(s)) return '`$`';                                       // the end marker, not the mark of a formula
  if (s === '*') return '`*`';                                               // the leaf of a tree: the sign ("étoile"), not "fois"
  if (!s || s.includes('$')) return s;
  const rule = /^(\p{Lu}\d*['′’]?|<[^<>]+>)\s*(?:->|→|::=)\s*(\S.*)$/u.exec(s);                                              // a rule of a grammar: "S -> aSb"
  if (rule) return `$${inText(rule[1])} \\to ${inText(rule[2].replace(/ε/g, '\\varepsilon ')).replace(/\|/g, '\\mid ')}$`;
  if (/^(?:\p{Lu}\d*['′’]?|id\d*|num\d*)(?:_\w+)?\.\p{Ll}+$/u.test(s)) return `$${s.replace(/^(id|num)\d*/, '\\text{$&}').replace(/\.(\p{Ll}{2,})$/u, '.\\text{$1}')}$`;      // an attribute: "E.val"
  const signed = /^(\S(?:.*\S)?)\s*\(\s*([-+*/=%<>!&|^.:]{1,3}|=?\[ ?\]=?|[^\p{L}\d\s()])\s*\)$/u.exec(s);      // the operator of a circle: "t3 (*)"
  if (signed) return `${named(signed[1])} (\`${signed[2]}\`)`;
  const unit = /^(\p{L}(?:_\w+)?) (\([^()]*\))$/u.exec(s);                 // "t (s)"
  if (unit) return `$${unit[1]}$ ${unit[2]}`;
  if (GREEK_ALONE.test(s)) return `$\\${s}$`;
  const both = mixed(s);
  if (both) return both;
  if (!MATHS.test(s) || /\p{L}{4,} \p{L}{3,}/u.test(s.replace(/\\\w+(?:\{[^{}]*\})?/g, ''))) return s;
  return `$${/^[{}]$/.test(s) ? `\\${s}` : tidyMaths(s)}$`;
}

/** "label : value" → both parts; null without a value. The last colon separates. */
function pair(line) {
  const m = /^(.*\S)\s*:\s*(\S.*)$/.exec(line.trim()) || /^(.*\S)\s*=\s*([-+]?[\d.,/ ]+%?)$/.exec(line.trim());
  return m && { label: m[1].trim(), value: m[2].trim() };
}
/** "2 ; 5,5" → its parts. A comma separates only when it can't be the one of a decimal. */
function parts(text) {
  const s = String(text).trim().replace(/^\((.*)\)$/, '$1');
  return (s.includes(';') ? s.split(';') : /,\s/.test(s) ? s.split(/,\s+/) : /^[^,]+\.\d+,|,[^,]*\.\d/.test(s) ? s.split(',') : [s]).map((p) => p.trim()).filter(Boolean);
}
const numbersOf = (text, lang) => { const list = parts(text).map((p) => readNumber(p, lang)); return list.length && list.every(Boolean) ? list : null; };

/** A height, a count: "0,25", "≈ 0,25", "12 €", "30 min". (The unit is written on the axis.) */
function amount(raw, lang) {
  const s = String(raw || '').replace(/≈|\\(?:approx|simeq)(?![A-Za-z])|~/g, ' ').trim(), unit = /^([-+]?[\d\s.,/]*\d)\s*(?:€|\\?\$|°C?|\p{L}{1,10}(?:\/\p{L}{1,4})?)$/u.exec(s);
  return readNumber(s, lang) || (unit && readNumber(unit[1], lang));
}

/** "[0 ; 10[", "10 - 20", "moins de 10" → [0, 10]; null when it isn't a class. */
function interval(raw, lang) {
  const s = plainMaths(raw).replace(/^(?:classe|class)\s+/i, '');
  const inside = /^[[\](]\s*(.+?)\s*[[\])]$/.exec(s);
  let ends = null, m;
  if (inside) {
    const t = inside[1];
    ends = t.includes(';') ? t.split(';') : /,\s/.test(t) ? t.split(/,\s+/) : t.split(',').length === 2 ? t.split(',') : null;
  } else if ((m = /^(?:de |from |entre |between )?(-?\d[\d.,]*)\s*(?:-|à|a|to|et|and)\s*(-?\d[\d.,]*)$/i.exec(s))) ends = [m[1], m[2]];
  else if ((m = /^(?:moins de|less than|under|<)\s*(-?\d[\d.,]*)$/i.exec(s))) ends = ['-∞', m[1]];
  else if ((m = /^(?:plus de|more than|over|>)\s*(-?\d[\d.,]*)$/i.exec(s)) || (m = /^(-?\d[\d.,]*)\s*(?:et plus|and more|\+)$/i.exec(s))) ends = [m[1], '+∞'];
  const n = ends && ends.length === 2 ? ends.map((e) => readNumber(e, lang)) : null;
  return n && n.every(Boolean) && n[0].v < n[1].v ? n.map((e) => e.v) : null;
}

const STATES = /^\s*(?:(?:[ée]tats? )?(?:initia(?:l|ux)|fina(?:l|ux|ls))(?: states?)?\s*:|\[\*\]\s*-{1,2}>)/i, DELTA = /^\s*(?:δ|\\delta|delta)\s*\(\s*(.+)\s*,\s*([^,()]+?)\s*\)\s*=\s*(.+)$/;
function guessType(lines) {
  const has = (re) => lines.some((l) => re.test(l));
  if (has(/^\s*(?:max|min)\w*\s*[:=]?\s.*[xy]/i) && has(/<=|>=|≤|≥|\\leq?|\\geq?/)) return 'lp';
  if (has(/^\s*\S+\s*(?:-{1,2}>|--)\s*\S+/) || has(DELTA)) return has(STATES) || has(DELTA) ? 'automaton' : 'network';
  if (has(/^\s*\p{L}\w*\s*\(\s*\p{L}\s*\)\s*=|^\s*y\s*=/u)) return 'curve';
  const data = lines.map(pair).filter(Boolean);
  if (data.length && data.every((r) => /^[01](?:[ ,]*[01]){3,}$/.test(r.value))) return 'timing';
  if (data.length && data.filter((r) => interval(r.label, 'fr')).length * 2 > data.length) return 'histogram';
  if (lines.some((l, k) => k && /^\s+\S/.test(l) && !/^\s/.test(lines[0]))) return 'tree';
  if (!data.length && lines.length > 2 && lines.every((l) => numbersOf(l, 'fr')?.length === 2)) return 'scatter';
  return 'bars';
}

/**
 * `skipped`: the lines that could not be read; `warnings`: what doesn't add up. Both are shown and
 * said: a drawing with something wrong or missing must never look complete.
 */
export function parseGraph(source, lang = 'fr') {
  const lines = String(source || '').replace(/\r\n?/g, '\n').replace(/\t/g, '    ').split('\n').map((l) => l.trimEnd()).filter((l) => l.trim() && !/^\s*(?:#(?!\S)|\/\/|%%)/.test(l));
  let kind = '';
  const rest = lines.filter((l) => {
    const m = /^\s*(?:type|kind|genre)\s*[:=]\s*(.+)$/i.exec(l);
    if (!m) return true;
    const said = bare(m[1].replace(/["'.]/g, ' '));
    kind = kind || (TYPES.find(([, re]) => re.test(said)) || [''])[0];
    return false;
  });
  // ("bars" alone on the first line is the type too)
  if (!kind && rest.length > 1 && !/^\s/.test(rest[0]) && !/[:=;[\](){}$\\\d]|-[->]/.test(rest[0])) {
    const said = bare(rest[0].replace(/["'.]/g, ' '));
    kind = (TYPES.find(([, re]) => re.test(said)) || [''])[0];
    if (kind) rest.shift();
  }
  if (!rest.length) return null;
  if (!kind) kind = guessType(rest);
  else if (kind === 'network' && rest.some((l) => STATES.test(l))) kind = 'automaton';
  const model = { kind, title: '', scale: '', x: { label: '' }, y: { label: '' }, options: {}, skipped: [], warnings: [] };
  const allowed = ['title', 'scale', ...OPTIONS[kind]];
  const data = [];
  for (const l of rest) {
    const m = /^\s*([\p{L}][\p{L} '’-]{0,24}?)\s*:\s*(.*)$/u.exec(l), key = m && allowed.find((k) => KEYS[k].test(bare(m[1])));
    if (!key) { data.push(l); continue; }
    const value = m[2].trim();
    if (key === 'title' || key === 'scale') model[key] = value.replace(/^"(.*)"$/, '$1').replace(/[.\s]+$/, '');
    else if (key === 'x' || key === 'y') model[key].label = named(value);
    else (model.options[key] = model.options[key] || []).push(value);
  }
  model.has = (k) => !!model.options[k] && yes(model.options[k][0]);
  try { if (READ[kind](model, data, lang) === false) return null; } catch { return null; }
  return model;
}

/* bars: "0 : 0,4096". Numbers as names: thin sticks on a graduated axis; words: bars side by side. */
function readBars(m, lines, lang) {
  m.rows = [];
  for (const l of lines) {
    const r = pair(l), v = r && amount(r.value, lang);
    if (!v || !Number.isFinite(v.v)) { m.skipped.push(l.trim()); continue; }
    const at = readNumber(r.label, lang);
    m.rows.push({ label: at && Number.isFinite(at.v) ? at.md : named(r.label), at: at && Number.isFinite(at.v) ? at.v : null, value: v });
  }
  if (!m.rows.length) return false;
  m.numeric = m.rows.every((r) => r.at !== null) && new Set(m.rows.map((r) => r.at)).size === m.rows.length;
  if (m.numeric) {
    m.rows.sort((a, b) => a.at - b.at);
    const low = m.rows[0].at, high = m.rows[m.rows.length - 1].at, whole = m.rows.every((r) => Number.isInteger(r.at)), zero = low >= 0 && low <= (high - low) * 0.6, range = high - (zero ? 0 : low);
    Object.assign(m.x, graduate(low, high, { zero, whole, parts: whole && range <= 16 ? Math.max(range, 1) : 7 }));
  }
  Object.assign(m.y, heights(m.rows.map((r) => r.value)));
  if (/P\s*\(|\bp_?i\b|probab/i.test(m.y.label)) addUp(m, m.rows.map((r) => r.value), lang);
}
const heights = (values) => graduateFractions(values) || { ...graduate(Math.min(...values.map((x) => x.v)), Math.max(...values.map((x) => x.v)), { parts: 6 }), percent: values.every((x) => x.percent) };
/** What is written at a graduation. */
export function mark(axis, t, lang) {
  if (axis.names && axis.names.has(t)) return axis.names.get(t);
  if (axis.den) { const k = Math.round(t * axis.den); return k === axis.den ? '1' : k ? fraction(k, axis.den) : '0'; }
  return axis.percent ? `${number(t * 100, lang)}${lang === 'fr' ? ' %' : '%'}` : number(t, lang);
}
/** A height as it is found on the axis: 1/3 = 2/6 when the axis goes in sixths. */
const onAxis = (v, axis) => (axis.den && v.d && v.d !== axis.den && v.v && v.v !== 1 ? `$${v.md.replace(/\$/g, '')} = \\frac{${Math.round(v.v * axis.den)}}{${axis.den}}$` : v.md);

/** Probabilities that go over 1. (Under 1: a law without an end is cut somewhere.) */
function addUp(m, values, lang) {
  const sum = values.reduce((s, x) => s + x.v, 0);
  if (sum > 1.011) m.warnings.push(lang === 'fr' ? `La somme des probabilités fait ${number(sum, lang)}, et non 1.` : `The probabilities add up to ${number(sum, lang)}, not 1.`);
}

/* histogram: "[0 ; 10[ : 8". The value is the count (or the frequency) of the class; when the widths differ, height = value ÷ width. */
function readClasses(m, lines, lang) {
  m.rows = [];
  for (const l of lines) {
    const r = pair(l), at = r && interval(r.label, lang), v = r && amount(r.value, lang);
    if (!at || !v || !(v.v >= 0)) { m.skipped.push(l.trim()); continue; }
    m.rows.push({ a: at[0], b: at[1], value: v });
  }
  m.rows.sort((p, q) => p.a - q.a);
  // a class without an end is drawn as wide as its neighbour
  const { rows } = m, last = rows.length - 1;
  if (last > 0) {
    if (rows[0].a === -Infinity) { rows[0].a = tidy(rows[0].b - (rows[1].b - rows[1].a)); rows[0].open = true; }
    if (rows[last].b === Infinity) { rows[last].b = tidy(rows[last].a + (rows[last - 1].b - rows[last - 1].a)); rows[last].open = true; }
  }
  if (!rows.length || rows.some((r) => !Number.isFinite(r.a) || !Number.isFinite(r.b)) || rows.some((r, k) => k && r.a < rows[k - 1].b - 1e-9)) return false;
  m.bounds = [...new Set(rows.flatMap((r) => [r.a, r.b]))];
  Object.assign(m.x, { from: m.bounds[0], to: m.bounds[m.bounds.length - 1], ticks: m.bounds, list: true });
  m.total = tidy(rows.reduce((s, r) => s + r.value.v, 0));
  m.shares = Math.abs(m.total - 1) < 0.02 || rows.every((r) => r.value.percent) || (Math.abs(m.total - 100) < 0.5 && /%|fr[ée]q|f_i/i.test(m.y.label));
  return true;
}
function readHistogram(m, lines, lang) {
  if (!readClasses(m, lines, lang)) return false;
  const widths = m.rows.map((r) => tidy(r.b - r.a)), told = /densit|d_?i\b|corrig/i.test(m.y.label);
  m.unequal = widths.some((w) => Math.abs(w - widths[0]) > 1e-9);
  // (densities given as they are, where counts were expected: not divided again)
  m.divided = m.unequal && !(told && !m.shares && m.rows.some((r) => !Number.isInteger(r.value.v)));
  m.rows.forEach((r, k) => { r.width = widths[k]; r.height = m.divided ? tidy(r.value.v * (r.value.percent ? 100 : 1) / widths[k]) : r.value.v; });
  if (m.divided && !told) m.y.label = m.shares ? '$\\frac{f_i}{a_i}$' : '$d_i = \\frac{n_i}{a_i}$';
  Object.assign(m.y, m.divided ? graduate(0, Math.max(...m.rows.map((r) => r.height))) : heights(m.rows.map((r) => r.value)));
}

/**
 * What is added up is no longer what each value has: a staircase labelled "P(X = k)", or a cumulative
 * curve labelled "n_i", would be copied with the wrong name on its axis.
 */
function nameOfF(m) {
  const plain = (s) => s.replace(/\$/g, '').replace(/\\(?:left|right)(?![A-Za-z])/g, '').trim(), y = plain(m.y.label);
  const own = /^(?:\\math\w+\{\s*P\s*\}|[Pp])\s*\(\s*(\p{L})\s*=[^<>≤≥]*\)$/u.exec(y);
  if (!y || own || /^(?:p(?:_\{?\w+\}?)?|p\s*\(\s*\p{Ll}(?:_\{?\w+\}?)?\s*\)|probabilit(?:[ée]s?|y|ies))$/iu.test(y)) m.y.label = own && /\p{Lu}/u.test(own[1]) ? `$F_${own[1]}(x)$` : '$F(x)$';
  // (its variable is the one of the horizontal axis: F(x) over x, not over k)
  const of = /(?:\(|≤|<=|\\leq?(?:slant)?(?![A-Za-z]))\s*(\p{Ll})\s*\)$/u.exec(plain(m.y.label));
  if (of && /^(?:\p{L}(?:_\{?\w+\}?)?)?$/u.test(plain(m.x.label))) m.x.label = `$${of[1]}$`;
}
function nameOfTotal(m) {
  const y = m.y.label, letter = /^\$?([nf])(_\{?\w+\}?)?\$?$/.exec(y), word = /^((?:effectif|fr[ée]quence)(s?))(?=$| \()/i.exec(y), en = /^(count|frequenc(?:y|ies)|number)(?=s?(?:$| \())/i.exec(y);
  if (letter) m.y.label = `$${letter[1].toUpperCase()}${letter[2] || '_i'}$`;
  else if (word) m.y.label = `${word[1]} cumulé${/^f/i.test(word[1]) ? 'e' : ''}${word[2]}${y.slice(word[1].length)}`;
  else if (en) m.y.label = `Cumulative ${y.charAt(0).toLowerCase()}${y.slice(1)}`;
}

/* cumulative: the same data, added up by the app. */
function readCumulative(m, lines, lang) {
  if (!readClasses(m, lines, lang)) return false;
  nameOfTotal(m);
  const values = m.rows.map((r) => r.value.v), unit = m.rows.every((r) => r.value.percent) ? 1 : m.shares ? m.total : 0;
  // (given already added up: they rise to 1, or to 100 %)
  const rising = values.length > 2 && values.every((v, k) => !k || v >= values[k - 1]) && (Math.abs(values[values.length - 1] - 1) < 0.005 || (Math.abs(values[values.length - 1] - 100) < 0.05 && /%/.test(m.y.label)));
  let sum = 0;
  const up = values.map((v) => (rising ? v : (sum = tidy(sum + v))));
  m.total = up[up.length - 1];
  m.percent = !!unit && m.rows.every((r) => r.value.percent);
  const points = (list) => list.map(([x, y]) => ({ x, y }));
  m.curves = [];
  const falling = m.options.falling ? bare(m.options.falling[0]) : '';
  if (!yes(falling) || /both|les deux/.test(falling)) m.curves.push({ way: 1, points: points([[m.rows[0].a, 0], ...m.rows.map((r, k) => [r.b, up[k]])]) });
  if (yes(falling)) m.curves.push({ way: -1, points: points([[m.rows[0].a, m.total], ...m.rows.map((r, k) => [r.b, tidy(m.total - up[k])])]) });
  Object.assign(m.y, graduate(0, m.total), { percent: m.percent });
  if (m.has('median')) {
    const c = m.curves[0].points, half = m.total / 2, k = c.findIndex((p, i) => i && (c[i - 1].y - half) * (p.y - half) <= 0 && p.y !== c[i - 1].y);
    if (k > 0) m.median = { x: tidy(c[k - 1].x + (half - c[k - 1].y) / (c[k].y - c[k - 1].y) * (c[k].x - c[k - 1].x)), y: half };
  }
}

/* distribution function of a discrete variable: "0 : 0,1" (the probabilities, or the values of F). */
function readSteps(m, lines, lang) {
  if (readBars(m, lines, lang) === false || !m.numeric) return false;
  nameOfF(m);
  const values = m.rows.map((r) => r.value), sum = values.reduce((s, x) => s + x.v, 0), last = values[values.length - 1].v;
  const isF = values.length > 1 && Math.abs(last - 1) < 0.005 && sum > 1.02 && values.every((x, k) => !k || x.v >= values[k - 1].v);
  m.warnings = [];
  if (!isF && Math.abs(sum - 1) > 0.011) m.warnings.push(lang === 'fr' ? `La somme des probabilités fait ${number(sum, lang)}, et non 1.` : `The probabilities add up to ${number(sum, lang)}, not 1.`);
  let n = 0;
  const all = values.every((x) => x.d || Number.isInteger(x.v)) && values.some((x) => x.d);
  const den = all ? values.reduce((s, x) => s * (x.d || 1) / gcd(s, x.d || 1), 1) : 0;
  m.rows.forEach((r, k) => {
    n = isF ? r.value.v : tidy(n + r.value.v);
    const v = k === m.rows.length - 1 && Math.abs(n - 1) < 0.011 ? 1 : n;
    r.level = isF ? r.value : all && v !== 1 ? shorter(Math.round(v * den), den) : { v, md: number(v, lang) };
  });
  Object.assign(m.y, graduateFractions([...m.rows.map((r) => r.level), { v: 1 }]) || graduate(0, 1, { parts: 5 }));
  const { from, to, step } = m.x;
  Object.assign(m.x, { from: tidy(from - step), to: tidy(to + step), ticks: [tidy(from - step), ...m.x.ticks, tidy(to + step)] });
}
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const shorter = (n, d) => { const g = gcd(n, d) || 1; return { v: n / d, n: n / g, d: d / g, md: fraction(n / g, d / g) }; };

/* curve: "f(x) = 0,5*exp(-0,5*x) : 0 ; 8", one line for each piece. */
/** "f(x) = … : 0 ; 8", "f(x) = … on [0 ; 8[", "f(x) = …, x >= 0" → the formula, and where it holds. */
function piece(line) {
  const l = line.replace(/^\s*[-•]\s+/, '').trim(), colon = /^(.*\S)\s*:\s*(\S.*)$/.exec(l);
  const s = l.replace(/\\(?:text|mathrm|operatorname)\s*\{([^{}]*)\}/g, ' $1 ').replace(/\\q?quad(?![A-Za-z])|\\[,;:! ]/g, ' ');
  const m = colon || /^(.*\S)\s+(?:on|sur|for|pour|si|if|when|quand|lorsque)\s+(\S.*)$/i.exec(s) || /^(.*\S)\s*[,;]\s*(\S.*(?:[<>≤≥∈]|\\(?:in|leq?|geq?)(?![A-Za-z])).*)$/.exec(s);
  return m ? { label: m[1], value: m[2] } : { label: l, value: '' };
}
function readCurve(m, lines, lang) {
  m.functions = [];
  // "given: \lambda = 0,5": the value of a parameter. "letters: a = 2 ; b = 6": values for the look only, the drawing shows the letters.
  const given = {}, letters = new Map();
  const take = (text, shown) => parts(text).every((p) => {
    const e = /^([^=]+?)\s*=\s*(.+)$/.exec(p.replace(/\$/g, '')), v = e && readNumber(e[2], lang), name = e && plainMaths(e[1]);
    if (!v || !Number.isFinite(v.v) || !/^\p{L}(?:_\w+)?$/u.test(name) || name === 'y') return false;
    given[name] = v.v;
    if (shown) letters.set(v.v, `$${e[1].trim()}$`);
    return true;
  });
  (m.options.given || []).forEach((t) => take(t)); (m.options.letters || []).forEach((t) => take(t, true));
  m.letters = letters.size > 0;
  for (const l of lines) {
    if (take(l)) continue;
    let colon = piece(l), one, f;
    // ("x < 0 : 0", the condition first)
    const turned = colon.value && ORDER.test(colon.label) && !ORDER.test(colon.value);
    if (turned) colon = { label: colon.value, value: colon.label };
    const e = /^\s*([^=<>≤≥]+?)\s*=\s*(.+)$/.exec(colon.label.replace(/\$/g, '')), body = e ? e[2] : colon.label.replace(/\$/g, '');
    const head = e ? e[1] : turned ? `f(${(plainMaths(colon.value).match(/\p{L}/gu) || []).find((c) => !(c in given)) || 'x'})` : 'f(x)';
    const letter = (/\(\s*(\p{L})\s*\)/u.exec(plainMaths(head)) || [, 'x'])[1], ranges = domains(colon.value, letter, given);
    try { f = formula(body, [letter], given); } catch { m.skipped.push(l.trim()); continue; }
    const works = ([a, b]) => Number.isFinite(f({ [letter]: Number.isFinite(a) ? a + 1e-9 : Number.isFinite(b) ? b - 1e-9 : 0.5 }));
    if (!ranges || (ranges !== 'rest' && !ranges.every(works))) { m.skipped.push(l.trim()); continue; }
    const name = head.trim();
    one = m.functions.find((x) => x.name === name);
    if (!one) m.functions.push(one = { name, letter, pieces: [] });
    const add = ([a, b]) => one.pieces.push({ body: body.trim().replace(/[.;]$/, ''), a, b, f: (x) => f({ [letter]: x }) });
    if (ranges === 'rest') one.rest = () => around(one.pieces).filter(works).forEach(add); else ranges.forEach(add);
  }
  // "sinon": wherever nothing else was given
  for (const fn of m.functions) if (fn.rest) fn.rest();
  m.functions = m.functions.filter((fn) => fn.pieces.length);
  if (!m.functions.length) return false;
  const letter = m.functions[0].letter;
  m.points = (m.options.point || []).map((t) => numbersOf(t, lang)).filter((p) => p && p.length === 2);
  m.shades = (m.options.shade || []).map((t) => { const p = parts(t), n = p.slice(0, 2).map((x) => readNumber(x, lang)); return n.length === 2 && n.every(Boolean) ? { a: n[0].v, b: n[1].v, label: named(p[2] || '') } : null; }).filter(Boolean);
  const straight = readLines(m, lang, letter);
  // the window: the ends that are given, and as far as something still happens beyond
  const pieces = m.functions.flatMap((fn) => fn.pieces);
  const ends = [...pieces.flatMap((p) => [p.a, p.b]), ...m.points.map((p) => p[0].v), ...m.shades.flatMap((s) => [s.a, s.b]), ...straight.filter((s) => s.at !== undefined).map((s) => s.at)].filter(Number.isFinite);
  let low = ends.length ? Math.min(...ends) : -5, high = ends.length ? Math.max(...ends) : 5;
  const size = high - low || Math.abs(high) || 1;
  if (pieces.some((p) => p.b === Infinity)) high += Math.max(...pieces.filter((p) => p.b === Infinity).map((p) => reach(p, 1, low, high, size)));
  if (pieces.some((p) => p.a === -Infinity)) low -= Math.max(...pieces.filter((p) => p.a === -Infinity).map((p) => reach(p, -1, low, high, size)));
  const frame = (m.options.window || []).map((t) => numbersOf(t.replace(/^\s*[[\](]\s*|\s*[[\])]\s*$/g, ''), lang)).find((w) => w && w.length === 2 && w[0].v < w[1].v && w.every((v) => Number.isFinite(v.v)));
  if (frame) { low = Math.min(frame[0].v, ...m.points.map((p) => p[0].v)); high = Math.max(frame[1].v, ...m.points.map((p) => p[0].v)); }
  Object.assign(m.x, graduate(low, high, { zero: low > 0 ? low < (high - low) * 0.4 : true, parts: 8 }));
  for (const p of pieces) describe(p, m.x, lang);
  // a level that a curve gets closer to
  for (const p of pieces) for (const v of p.levels) if (v && !m.lines.some((s) => s.y !== undefined && Math.abs(s.y - v) < 1e-9)) m.lines.push({ md: `$y = ${tex(v, lang)}$`, y: v, slope: 0 });
  // (a curve without limit at one end: the height of its points, and a bit more)
  const heights = (p) => {
    if (!p.marks || !(p.opens || p.ends)) return p.line.map((q) => q.y);
    const ys = p.marks.map((q) => q.y), low = Math.min(...ys), high = Math.max(...ys), more = (high - low || Math.abs(high) || 1) * 0.6;
    return p.line.map((q) => Math.max(low - (p.opens < 0 || p.ends < 0 ? more : 0), Math.min(high + (p.opens > 0 || p.ends > 0 ? more : 0), q.y)));
  };
  const seen = [...pieces.flatMap(heights), ...m.points.map((p) => p[1].v), ...straight.filter((s) => s.y !== undefined).map((s) => s.y)].filter(Number.isFinite).sort((a, b) => a - b);
  // (a curve that shoots up is cut where it leaves the rest)
  const q = (share) => seen[Math.floor((seen.length - 1) * share)], span = q(0.95) - q(0.05) || 1;
  Object.assign(m.y, graduate(Math.max(seen[0], q(0.05) - 2 * span), Math.min(seen[seen.length - 1], q(0.95) + 2 * span), { parts: 6 }));
  // flat pieces only, or letters: only what counts is marked on the axes
  const flats = [...new Set(pieces.filter((p) => p.flat && !p.zero).map((p) => p.first.y))];
  if (m.letters || (pieces.every((p) => p.flat) && flats.length && flats.length < 4)) {
    const known = new Map([...letters].map(([v, md]) => [clear(v), md]));
    for (const p of pieces) {
      if (p.flat && !p.zero && !known.has(p.first.y)) known.set(p.first.y, p.md);
      else if (m.letters && !p.flat) for (const e of [p.a > -Infinity && p.first, p.b < Infinity && p.last]) if (e && e.y && !known.has(e.y)) known.set(e.y, number(e.y, lang));
    }
    const ys = [...new Set(pieces.flatMap((p) => (p.flat ? [p.first.y] : [p.a > -Infinity ? p.first.y : 0, p.b < Infinity ? p.last.y : p.levels[0] || 0])))].filter(Boolean).sort((a, b) => a - b);
    if (ys.length) Object.assign(m.y, { from: Math.min(0, ys[0] * 1.25), to: Math.max(0, ys[ys.length - 1] * 1.25), ticks: ys, list: true, names: known });
    if (m.letters) {
      const xs = [...new Set(pieces.flatMap((p) => [p.a, p.b]))].filter((v) => Number.isFinite(v)).sort((a, b) => a - b);
      if (xs.length) Object.assign(m.x, { ticks: xs, list: true, names: known });
    }
  }
  if (!m.x.label) m.x.label = `$${letter}$`;
  if (!m.y.label && m.functions.length === 1) m.y.label = named(m.functions[0].name);
  // where the curve jumps: a dashed line between both heights. (A density is 0 beyond its ends.)
  m.drops = [];
  for (const fn of m.functions) {
    fn.pieces.sort((a, b) => a.a - b.a);
    const area = fn.pieces.reduce((s, p) => s + p.line.slice(1).reduce((t, q, k) => t + (q.x - p.line[k].x) * (q.y + p.line[k].y) / 2, 0), 0);
    const density = Math.abs(area - 1) < 0.05 && fn.pieces.every((p) => p.line.every((q) => q.y >= 0)), top = Math.max(...fn.pieces.flatMap((p) => p.line.map((q) => Math.abs(q.y))));
    const jump = (x, y1, y2) => { if (fn.pieces.some((p) => (p.opens && p.a === x) || (p.ends && p.b === x))) return; if (Math.abs(x) > 1e-9 && Math.abs(y1 - y2) > top * 0.1) m.drops.push({ x, y1: Math.min(y1, y2), y2: Math.max(y1, y2) }); };
    fn.pieces.forEach((p, k) => {
      const before = fn.pieces[k - 1], after = fn.pieces[k + 1];
      if (before && Math.abs(before.b - p.a) < 1e-9) jump(p.a, before.last.y, p.first.y); else if (density && Number.isFinite(p.a)) jump(p.a, 0, p.first.y);
      if (density && Number.isFinite(p.b) && !(after && Math.abs(after.a - p.b) < 1e-9)) jump(p.b, p.last.y, 0);
    });
  }
}
const ORDER = /[<>≤≥]|\\(?:leq?|geq?|lt|gt)(?![A-Za-z])/;
const ELSEWHERE = /^(?:sinon|(?:partout )?ailleurs|otherwise|else(?:where)?|everywhere else)\.?$/i;
/** What is left of the line between and around these intervals. */
function around(pieces) {
  const out = [];
  let at = -Infinity;
  for (const p of [...pieces].sort((x, y) => x.a - y.a)) { if (p.a > at + 1e-9) out.push([at, p.a]); at = Math.max(at, p.b); }
  return at < Infinity ? [...out, [at, Infinity]] : out;
}
/** Where a piece holds: its intervals ("x < 0 ou x > 8" has two, "x ∉ [0 ; 8]" too), or 'rest' ("sinon"). */
function domains(text, letter, given) {
  const s = plainMaths(text);
  if (ELSEWHERE.test(s)) return 'rest';
  const out = new RegExp(`^(?:si|if|pour|for|sur|on)?\\s*${letter}\\s*(?:∉|notin)\\s*(.+)$`, 'i').exec(s), inside = out && domain(out[1], letter, given);
  if (out) return inside && around([{ a: inside[0], b: inside[1] }]);
  const list = s.split(/\s+(?:ou|or|et|and|cup|lor|vee|land|wedge)\s+|\s*[∪∨∧]\s*/).map((p) => domain(p, letter, given));
  if (list.length > 1 && list.every(Boolean)) {
    // "x >= 0 et x < 2" is one interval; "x < 0 et x > 8" is said of two
    const a = Math.max(...list.map((d) => d[0])), b = Math.min(...list.map((d) => d[1]));
    return a < b && /\s(?:et|and|land|wedge)\s|∧/.test(s) ? [[a, b]] : list;
  }
  const one = domain(text, letter, given);
  return one && [one];
}
/** "0 ; 8", "[0 ; +∞[", "x >= 0", "0 <= x < 2" → its two ends. */
function domain(text, letter, given) {
  let s = plainMaths(text).replace(/^(?:si|if|pour|for|sur|on|de|from)\s+/i, '');
  if (!s || /^(?:ℝ|R)$/.test(s)) return [-Infinity, Infinity];
  s = s.replace(new RegExp(`^${letter}\\s*∈\\s*`), '');
  const value = (t) => { const n = readNumber(t); if (n) return n.v; try { return formula(t, [], given)({}); } catch { return NaN; } };
  let m = new RegExp(`^(.+?)\\s*[<≤]\\s*${letter}\\s*[<≤]\\s*(.+)$`).exec(s), out;
  if (m) out = [value(m[1]), value(m[2])];
  else if ((m = new RegExp(`^${letter}\\s*([<≤>≥])\\s*(.+)$`).exec(s))) out = /[<≤]/.test(m[1]) ? [-Infinity, value(m[2])] : [value(m[2]), Infinity];
  else { const p = parts(s.replace(/^[[\](]\s*/, '').replace(/\s*[[\])]$/, '')); out = p.length === 2 ? p.map(value) : null; }
  return out && out[0] < out[1] ? out : null;
}
/** How far beyond `from` a piece without an end is worth drawing. */
function reach(p, way, low, high, size) {
  // (1/x from 0 on: what is right against 0 says nothing of the size)
  const from = way > 0 ? high : low, seen = [...Array.from({ length: 21 }, (_, k) => low + (high - low) * k / 20), ...(Number.isFinite(p.f(from)) ? [0.001, 0.01, 0.1, 0.3, 1] : [0.3, 1, 3]).map((k) => from + way * size * k)].filter((x) => x >= p.a && x <= p.b).map(p.f).filter(Number.isFinite);
  const end = limit(p, way), span = Math.max(...seen.map((y) => Math.abs(y - (end ?? 0))));
  if (Math.max(...seen) - Math.min(...seen) < 1e-9) return size * 0.25;
  if (end !== null) for (let d = size * 0.25; d < size * 1e6; d *= 1.2) if (Math.abs(p.f(from + way * d) - end) < span * 0.03) return d;
  return low === high ? size * 4 : size;
}
/** What a piece gets closer and closer to, far away; null when it goes on for ever. */
function limit(p, way) {
  const a = p.f(way * 1e8), b = p.f(way * 1e9);
  return Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) < 1e-6 * (1 + Math.abs(b)) ? clear(b) : null;
}
/** What a piece looks like between the ends of the axis: its points, flat, straight, rising… */
function describe(p, axis, lang) {
  const a = Math.max(p.a, axis.from), b = Math.min(p.b, axis.to), n = 160, eps = (b - a) * 1e-9;
  // (sin x / x in 0: its value right beside)
  const at = (x) => ({ x, y: Number.isFinite(p.f(x)) ? p.f(x) : p.f(Math.min(b - (Number.isFinite(p.b) ? eps : 0), Math.max(a + (Number.isFinite(p.a) ? eps : 0), x))) });
  // an end where the height has no limit (ln x and 1/x in 0): 1 up, -1 down, 0 elsewhere
  const open = (x, way) => {
    if (Number.isFinite(p.f(x))) return 0;
    // (nearer and nearer, it goes on growing, by as much or more each time: not x ln x, nor (1 - cos x)/x²)
    const [u, v, y] = [1e-2, 1e-4, 1e-6].map((k) => p.f(x + way * (b - a) * k)), before = v - u, then = y - v;
    return [u, v, y].every(Number.isFinite) && before * then > 0 && Math.abs(y) > Math.abs(v)
      && Math.abs(then) > Math.abs(before) * 0.5 && Math.abs(then) > Math.abs(y) * 5e-3 ? Math.sign(then) : 0;
  };
  p.opens = Number.isFinite(p.a) && a === p.a ? open(a, 1) : 0; p.ends = Number.isFinite(p.b) && b === p.b ? open(b, -1) : 0;
  const close = (k) => (k === 0 && p.opens ? a + (b - a) * 1e-3 : k === n && p.ends ? b - (b - a) * 1e-3 : a + (b - a) * k / n);
  p.line = Array.from({ length: n + 1 }, (_, k) => at(close(k))).map((q) => ({ x: q.x, y: Math.abs(q.y) < 1e-6 ? 0 : q.y }));
  const ys = p.line.map((q) => q.y), good = ys.filter(Number.isFinite), high = Math.max(...good), low = Math.min(...good), scale = Math.max(Math.abs(high), Math.abs(low)) || 1;
  p.first = { x: a, y: clear(p.line[0].y) }; p.last = { x: b, y: clear(p.line[n].y) };
  p.flat = high - low < 1e-7 * scale || high === low;
  p.zero = p.flat && Math.abs(high) < 1e-9;
  p.straight = !p.flat && ys.every((y, k) => Math.abs(y - (ys[0] + (ys[n] - ys[0]) * k / n)) < 1e-4 * scale);
  const up = ys.every((y, k) => !k || !(y < ys[k - 1] - 1e-9 * scale)), down = ys.every((y, k) => !k || !(y > ys[k - 1] + 1e-9 * scale));
  p.way = up ? 'up' : down ? 'down' : '';
  // how its height is written: as in the formula when it is a number there
  const told = readNumber(p.body, lang);
  p.md = told ? told.md : p.flat && /\p{L}/u.test(plainMaths(p.body)) ? `$${p.body.replace(/\$/g, '')}$` : number(p.first.y, lang);
  p.near = p.flat || p.straight ? null : p.b === Infinity ? limit(p, 1) : p.way === 'down' && !p.opens && low >= 0 && low < high * 0.04 ? 0 : null;
  p.start = p.flat || p.straight || p.a !== -Infinity ? null : limit(p, -1);
  p.levels = [p.near, p.start].filter((v) => v !== null);
  if (p.flat || p.straight) return;
  // the points to place: on graduations, and the top or the bottom of the curve
  const inside = axis.ticks.filter((t) => t > a + eps * 10 && t < b - eps * 10), marks = [a, ...inside, b];
  const every = Math.max(1, Math.ceil(marks.length / 6));
  // (beside an end without limit, a point close to it shows where the curve goes)
  const beside = [p.opens && a + axis.step / 2, p.ends && b - axis.step / 2].filter((x) => x !== 0 && x > a && x < b);
  p.marks = [...new Set([...marks.filter((_, k) => k % every === 0 || k === marks.length - 1), ...beside].map(tidy))].sort((c, d) => c - d);
  if (!p.way) {
    const k = ys.indexOf(high), l = ys.indexOf(low), turn = k > 0 && k < n ? k : l > 0 && l < n ? l : -1;
    if (turn > 0) {
      let u = p.line[turn - 1].x, v = p.line[turn + 1].x;
      const s = turn === k ? 1 : -1;
      for (let i = 0; i < 60; i++) { const c = u + (v - u) / 3, d = v - (v - u) / 3; if (s * p.f(c) < s * p.f(d)) u = c; else v = d; }
      const x = tidy(Number(((u + v) / 2).toFixed(4)));
      p.turn = { x, y: p.f(x), top: s > 0 };
      p.marks = [...p.marks.filter((t) => Math.abs(t - x) > axis.step * 0.3), x].sort((c, d) => c - d);
    }
  }
  p.marks = p.marks.map((x) => ({ x: tidy(x), y: clear(at(x).y) })).filter((q) => Number.isFinite(q.y) && !(p.opens && q.x <= a + eps) && !(p.ends && q.x >= b - eps));
}
const clear = (y) => (Math.abs(y) < 1e-6 ? 0 : tidy(Number(y.toPrecision(7))));

/** Straight lines to add: "y = 1", "x = 2", "y = 1,2x + 3". */
function readLines(m, lang, letter = 'x') {
  m.lines = [];
  for (const text of m.options.line || []) {
    const s = text.replace(/\$/g, '').trim(), e = /^\s*(.+?)\s*=\s*(.+)$/.exec(s);
    const v = e && readNumber(e[2], lang), left = e && bare(plainMaths(e[1]));
    if (v && left === letter.toLowerCase()) { m.lines.push({ md: named(s), at: v.v }); continue; }
    if (v) { m.lines.push({ md: named(s), y: v.v, slope: 0 }); continue; }
    try {
      const f = formula(e ? e[2] : s, [letter]), c = f({ [letter]: 0 }), a = tidy(f({ [letter]: 1 }) - c);
      if (Math.abs(f({ [letter]: 7 }) - (a * 7 + c)) > 1e-6 * (1 + Math.abs(c))) throw new Error('not straight');
      m.lines.push({ md: named(e ? s : `y = ${s}`), slope: a, zero: tidy(c), f: (x) => a * x + c });
    } catch { m.skipped.push(`line: ${text}`); }
  }
  return m.lines;
}

/* scatter: "2 ; 5,5" */
function readScatter(m, lines, lang) {
  m.points = [];
  for (const l of lines) {
    const t = l.trim().replace(/^[-•]\s+/, ''), r = pair(t), p = numbersOf(r ? r.value : t, lang);
    const one = !p && r ? [readNumber(r.label, lang), readNumber(r.value, lang)] : null;     // "2 : 5,5"
    if (p && p.length === 2) m.points.push({ x: p[0], y: p[1], label: r ? named(r.label) : '' });
    else if (p && p.length === 1 && r && readNumber(r.label, lang)) m.points.push({ x: readNumber(r.label, lang), y: p[0], label: '' });
    else if (one && one.every(Boolean)) m.points.push({ x: one[0], y: one[1], label: '' });
    else m.skipped.push(t);
  }
  if (m.points.length < 2) return false;
  const xs = m.points.map((p) => p.x.v), ys = m.points.map((p) => p.y.v), n = xs.length, mean = (list) => list.reduce((s, v) => s + v, 0) / n;
  const gx = tidy(mean(xs)), gy = tidy(mean(ys));
  if (m.has('mean') || (m.options.mean && !/^(?:no|non)$/.test(bare(m.options.mean[0])))) m.mean = { x: gx, y: gy };
  readLines(m, lang);
  if (m.has('regression') && !m.lines.length) {
    const a = xs.reduce((s, x, k) => s + (x - gx) * (ys[k] - gy), 0) / xs.reduce((s, x) => s + (x - gx) ** 2, 0), ra = Number(a.toFixed(4)), rb = Number((gy - a * gx).toFixed(4));
    if (Number.isFinite(a)) m.lines.push({ md: `$y = ${tex(ra, lang)}x ${rb < 0 ? '-' : '+'} ${tex(Math.abs(rb), lang)}$`, slope: ra, zero: rb, f: (x) => ra * x + rb });
  }
  const span = (list) => { const lo = Math.min(...list), hi = Math.max(...list); return [lo, hi, lo > 0 && lo < (hi - lo) * 1.5]; };
  const [xl, xh, xz] = span(xs);
  Object.assign(m.x, graduate(xl, xh, { zero: xz || xl <= 0 && xh >= 0, parts: 7 }));
  const more = m.lines.filter((l) => l.f).flatMap((l) => [l.f(xl), l.f(xh)]), [yl, yh, yz] = span([...ys, ...more]);
  Object.assign(m.y, graduate(yl, yh, { zero: yz || yl <= 0 && yh >= 0, parts: 6 }));
}
const tex = (v, lang) => number(v, lang).replace(/^\$|\$$/g, '').replace(/^(\d+),(\d)/, '$1{,}$2');

/* tree: indented lines. "A : 0,3" on most of them: a tree of probabilities, drawn from left to right.
 * Otherwise a tree of names (syntax tree, AST, branch and bound), the root at the top. */
function readTree(m, lines, lang) {
  const bullets = lines.length > 1 && lines.slice(1).every((l) => /^\s*(?:[-*•]\s+\S|[│├└─┬|`+\\\s-]*(?:──|--)\s*\S)/.test(l));
  const rows = lines.map((l) => {
    let text = l.replace(/^[\s│├└─┬]*(?:(?:\|--|`--|\+--|\\--)\s*)?/, '').replace(/^(?:\|\s+)+(?:--\s*)?/, '');
    if (bullets) text = text.replace(/^[-*•]\s+(?=\S)/, '');
    return { column: l.length - text.length, text: text.trim() };
  }).filter((r) => r.text);
  const valued = rows.filter((r) => { const p = pair(r.text); return p && (readNumber(p.value, lang) || p.value === '?'); }).length;
  // ("E.val = 14", or signs of their own: a tree of an expression, whatever its numbers)
  m.odds = valued > 0 && valued * 2 >= rows.length - 1 && !rows.some((r) => /^[\p{L}\d_'′]+\.\p{L}{2,}/u.test(r.text) || /^(?:[-+*/=;]|[()]|:=)$/.test(r.text));
  const root = { id: 'r', depth: 0, children: [], label: '', lines: [] };
  const stack = [{ column: -1, node: root }];
  m.nodes = [];
  for (const r of rows) {
    while (stack[stack.length - 1].column >= r.column) stack.pop();
    const parent = stack[stack.length - 1].node, p = m.odds ? pair(r.text) : null, value = p && (readNumber(p.value, lang) || (p.value === '?' ? { v: NaN, md: '?' } : null));
    // what is written on the branch: "[x_1 <= 2] S1", or "x_1 <= 2 -> S1"
    const on = m.odds ? null : /^\[([^\]]+)\]\s*(?:[-–—:]>?\s+|→\s*)?(\S.*)$/.exec(r.text) || /^([^<>≤≥=→]+(?:[<>]=?|[≤≥=])[^<>≤≥=→]+?)\s*(?:->|→)\s*(\S.*)$/.exec(r.text);
    const said = value ? p.label : on ? on[2] : r.text;
    const node = { id: `${m.nodes.length}`, depth: parent.depth + 1, parent, children: [], value: value || null, on: on ? named(on[1]) : '', lines: said.split(/\s+\|\s+/).map(named) };
    node.label = node.lines[0];
    const short = m.odds ? null : /^([A-Za-z]\w{0,3}|\d{1,2})\s*:\s*\S/.exec(said) || /^(\p{Lu}_?\d{1,2})[\s,(]+\S/u.exec(said);
    node.short = short && (/^\d/.test(short[1]) ? (lang === 'fr' ? `le nœud ${short[1]}` : `node ${short[1]}`) : named(short[1]));
    parent.children.push(node);
    m.nodes.push(node);
    stack.push({ column: r.column, node });
  }
  if (m.nodes.length < 2) return false;
  // one line above all the others, without a number: it is the root itself
  const first = root.children[0];
  m.root = root;
  if (root.children.length === 1 && !first.value) {
    if (m.odds && first.children.length && first.lines.length === 1 && /^(?:root|racine|start|debut|depart|origine?|arbre|tree)$/.test(bare(first.label))) { root.children = first.children; root.children.forEach((c) => { c.parent = root; }); m.nodes.shift(); } else { m.root = first; first.parent = null; }
  }
  const shift = (n, d) => { n.depth = d; n.children.forEach((c) => shift(c, d + 1)); };
  shift(m.root, 0);
  if (m.root === root) m.nodes.unshift(root);
  m.levels = Math.max(...m.nodes.map((n) => n.depth)) + 1;
  if (!m.odds) return;
  for (const n of m.nodes) {
    const list = n.children.map((c) => c.value);
    if (list.length > 1 && list.every((x) => x && Number.isFinite(x.v))) {
      const sum = list.reduce((s, x) => s + x.v, 0);
      if (Math.abs(sum - 1) > 0.011) m.warnings.push(lang === 'fr' ? `Les branches qui partent ${n === m.root ? 'de la racine' : `de ${n.label}`} font ${number(sum, lang)}, et non 1.` : `The branches that leave ${n === m.root ? 'the root' : n.label} add up to ${number(sum, lang)}, not 1.`);
    }
  }
  if (m.has('products')) {
    for (const n of m.nodes) {
      if (n.children.length) continue;
      const path = [];
      for (let k = n; k && k !== m.root; k = k.parent) path.unshift(k);
      if (!path.every((k) => k.value && Number.isFinite(k.value.v))) continue;
      // (P(A ∩ B) = 0,24 for events; the number alone when the branches have words)
      const value = product(path.map((k) => k.value), lang), events = path.every((k) => /^\$.*\$$/.test(k.label));
      n.end = { path: path.map((k) => k.label), value, md: events ? `$P(${path.map((k) => k.label.replace(/\$/g, '')).join(' \\cap ')}) = ${value.md.replace(/\$/g, '').replace(/(\d),(\d)/, '$1{,}$2')}$` : value.md };
    }
  }
}

/* pie: "Bus : 45" */
function readPie(m, lines, lang) {
  if (readBars(m, lines, lang) === false || m.rows.some((r) => !(r.value.v > 0))) return false;
  const total = m.rows.reduce((s, r) => s + r.value.v, 0);
  let from = 0;
  m.rows.forEach((r) => { r.share = r.value.v / total; r.from = from; from += r.share; });
  if (m.rows.every((r) => r.value.percent) && Math.abs(total - 1) > 0.006) m.warnings.push(lang === 'fr' ? `Les pourcentages font ${number(total * 100, lang)} %, et non 100 %.` : `The percentages add up to ${number(total * 100, lang)}%, not 100%.`);
}

/* box: "min : 2", "Q1 : 5"… or "Groupe A : 2 ; 5 ; 7 ; 9 ; 14" */
const FIVE = [/^(?:min(?:imum)?|x min)$/, /^(?:q ?1|premier quartile|first quartile)$/, /^(?:q ?2|me|med|mediane?)$/, /^(?:q ?3|troisieme quartile|third quartile)$/, /^(?:max(?:imum)?|x max)$/];
function readBox(m, lines, lang) {
  m.boxes = [];
  const one = [];
  for (const l of lines) {
    const r = pair(l), k = r ? FIVE.findIndex((re) => re.test(bare(r.label.replace(/[$_{}]/g, ' ')))) : -1;
    const list = numbersOf(r ? r.value : l, lang);
    if (k >= 0 && list && list.length === 1) one[k] = list[0];
    else if (list && list.length === 5) m.boxes.push({ label: r ? named(r.label) : '', five: list });
    else m.skipped.push(l.trim());
  }
  if (one.filter(Boolean).length === 5) m.boxes.unshift({ label: '', five: one });
  if (!m.boxes.length || m.boxes.some((b) => b.five.some((v, k) => k && v.v < b.five[k - 1].v))) return false;
  const all = m.boxes.flatMap((b) => b.five.map((v) => v.v)), lo = Math.min(...all), hi = Math.max(...all);
  Object.assign(m.x, graduate(lo, hi, { zero: lo >= 0 && lo < (hi - lo) * 0.5, parts: 8 }));
}

/* venn: one line for each region, with the letters of the circles it is inside, and only these. */
function readVenn(m, lines, lang) {
  m.sets = m.options.sets ? parts(m.options.sets[0].replace(/,/g, ';')).map(named) : [];
  const names = m.sets.map((s) => key(s)), told = names.length > 0;
  // (F for Football, when the sets are listed)
  const find = (s) => { const k = key(s), at = names.indexOf(k), like = names.flatMap((n, i) => (n.startsWith(k) ? [i] : [])); return at < 0 && told && k && like.length === 1 ? like[0] : at; };
  const add = (s) => { if (find(s) < 0) { names.push(key(s)); m.sets.push(named(s)); } return find(s); };
  m.regions = [];
  const said = [];
  for (const l of lines) {
    const r = pair(l), v = r && (readNumber(r.value, lang) || { v: NaN, md: named(r.value) });
    if (!v) { m.skipped.push(l.trim()); continue; }
    // (P(A), card(A), |A|: the set itself)
    const written = r.label.replace(/\$/g, '').trim().replace(/^(?:[PnN]|card|\\(?:operatorname|mathrm|text)\{[Cc]ard\})\s*(?:\\left)?\((.*?)(?:\\right)?\)$/, '$1').replace(/^\|(.*)\|$/, '$1');
    const label = written.replace(/\s+(?:only|alone|seul(?:e|ement)?)\b/gi, '').replace(/\s+(?:ou|or)\s+/gi, ' ∪ ').replace(/\\cup(?![A-Za-z])/g, '∪').replace(/\s+(?:et|and)\s+/gi, ' ∩ ');
    if (/^(?:none|outside|neither|dehors|aucun|hors|ailleurs|ni .*|exterieur|rest|reste)$/.test(bare(label))) { m.regions.push({ mask: 0, value: v }); said.push(0); continue; }
    if (/^(?:all (?:three|3|sets)|(?:tou(?:te)?s )?les (?:trois|3|deux|2)|the (?:three|two)|both)$/.test(bare(label))) { said.push('every'); m.regions.push({ mask: -1, value: v }); continue; }
    if (/^(?:\\Omega|Ω|total|en tout|all|tou(?:te)?s|univers|universe)$/i.test(label.trim())) { said.push(/^(?:all|tou)/i.test(label.trim()) ? 'all?' : 'all'); m.regions.push({ mask: -1, value: v }); continue; }
    let mask = 0;
    const outside = [...label.matchAll(/\\(?:overline|bar)\s*(?:\{([^{}]*)\}|(\w))/g)].map((x) => x[1] ?? x[2]);
    for (const s of label.replace(/\\(?:overline|bar)\s*(?:\{[^{}]*\}|\w)/g, ' ').split(/\\cap(?![A-Za-z])|[∩∪(),;&+]|\s+(?=\p{Lu}(?:\s|$))/u).map((x) => x.trim()).filter(Boolean)) mask |= 1 << add(s);
    outside.forEach(add);
    // (a union, a bracket: not one region)
    m.regions.push({ mask: /[∪()]/.test(label) ? -1 : mask, value: v });
    said.push(/\s(?:only|alone|seul(?:e|ement)?)\b/i.test(written) ? 'only' : label);
  }
  const shade = (m.options.shade || [''])[0].replace(/\$/g, '').trim();
  if (shade) for (const s of shade.replace(/\\(?:overline|bar|cap|cup|setminus|left|right)(?![A-Za-z])/g, ' ').match(/\p{Lu}[\p{L}\p{N}_]*/gu) || []) add(s);
  if (m.sets.length < 1 || m.sets.length > 3) return false;
  // ("all : 1" next to bigger numbers: those in all the sets, not everybody)
  const most = Math.max(...m.regions.filter((_, k) => said[k] !== 'all?').map((r) => r.value.v).filter(Number.isFinite));
  said.forEach((t, k) => { if (t === 'every' || t === 'all?') { const inner = t === 'every' || m.regions[k].value.v < most; said[k] = inner ? 'only' : 'all'; if (inner) m.regions[k].mask = (1 << m.sets.length) - 1; } });
  const total = m.regions[said.indexOf('all')];
  m.regions = eachRegion(m, said, find, lang);
  const sum = m.regions.reduce((s, r) => s + r.value.v, 0);
  if (total && Number.isFinite(sum) && (m.regions.length === 1 << m.sets.length ? Math.abs(sum - total.value.v) > 1e-6 * Math.max(1, sum) : sum > total.value.v + 1e-6)) m.warnings.push(lang === 'fr' ? `Les régions font ${number(sum, lang)}, et non ${number(total.value.v, lang)}.` : `The regions add up to ${number(sum, lang)}, not ${number(total.value.v, lang)}.`);
  if (shade) {
    const inside = setTest(shade, find);
    if (inside) m.shade = { md: named(shade), masks: Array.from({ length: 1 << m.sets.length }, (_, k) => k).filter(inside) };
    else m.skipped.push(`shade: ${shade}`);
  }
}
/**
 * What goes in each region. "A \cap B : 12" with three sets counts two regions: when some lines cover
 * several of them, the regions are found by solving; when that gives nothing sensible, a line is taken
 * for the region it names ("A": A only).
 */
function eachRegion(m, said, find, lang) {
  const size = 1 << m.sets.length, every = Array.from({ length: size }, (_, k) => k), shown = m.regions.filter((r) => r.mask >= 0);
  const rows = m.regions.map((r, k) => {
    const test = said[k] === 'all' ? () => true : said[k] === 0 || said[k] === 'only' ? (x) => x === r.mask : setTest(said[k], find);
    return test && Number.isFinite(r.value.v) ? { on: every.map((x) => (test(x) ? 1 : 0)), v: r.value.v } : null;
  });
  if (rows.every((r) => r && r.on.reduce((s, x) => s + x, 0) === 1)) return shown;
  if (rows.some((r) => !r)) return shown;
  // Gauss, exactly enough for counts and probabilities
  const a = rows.map((r) => [...r.on, r.v]), lead = [];
  let top = 0;
  for (let c = 0; c < size && top < a.length; c++) {
    const p = a.findIndex((r, k) => k >= top && Math.abs(r[c]) > 1e-9);
    if (p < 0) continue;
    [a[top], a[p]] = [a[p], a[top]];
    a[top] = a[top].map((x) => x / a[top][c]);
    a.forEach((r, k) => { if (k !== top && Math.abs(r[c]) > 1e-9) { const f = r[c]; a[k] = r.map((x, i) => x - f * a[top][i]); } });
    lead[top++] = c;
  }
  if (a.slice(top).some((r) => Math.abs(r[size]) > 1e-6)) return shown;                    // the numbers contradict each other
  const found = [];
  lead.forEach((c, k) => { if (a[k].slice(0, size).every((x, i) => i === c || Math.abs(x) < 1e-9)) found.push({ mask: c, v: tidy(Number(a[k][size].toFixed(9))) }); });
  if (!found.length || found.some((r) => r.v < 0)) return shown;
  const count = (x) => [0, 1, 1, 2, 1, 2, 2, 3][x], given = new Map(m.regions.map((r) => [tidy(r.value.v), r.value.md]));
  // from the middle outwards, as it is filled in by hand
  return found.sort((p, q) => count(q.mask) - count(p.mask) || p.mask - q.mask).map((r) => ({ mask: r.mask, value: { v: r.v, md: given.get(r.v) || exact(r.v, lang).md } }));
}
const key = (s) => plainMaths(s).replace(/\s+/g, '').toLowerCase();
/** "A \cap \overline{B}" → a test for a region, given by the bits of the sets it is inside. null when it can't be read. */
function setTest(source, find) {
  let s = source.replace(/\\(?:left|right)(?![A-Za-z])/g, '').replace(/\\(?:cap|wedge|land)(?![A-Za-z])/g, '∩').replace(/\\(?:cup|vee|lor)(?![A-Za-z])/g, '∪').replace(/\\setminus(?![A-Za-z])|\\backslash(?![A-Za-z])/g, '-').replace(/[−]/g, '-');
  for (let k = 0; k < 8 && /\\(?:overline|bar)/.test(s); k++) s = s.replace(/\\(?:overline|bar)\s*\{([^{}]*)\}/g, '¬($1)').replace(/\\(?:overline|bar)\s*(\w)/g, '¬$1');
  const tokens = s.match(/[∩∪()¬-]|[\p{L}\p{N}_]+|\S/gu) || [];
  let at = 0;
  const any = () => { let a = all(); while (tokens[at] === '∪') { at++; const l = a, r = all(); a = (m) => l(m) || r(m); } return a; };
  const all = () => { let a = one(); while (tokens[at] === '∩' || tokens[at] === '-') { const minus = tokens[at++] === '-', l = a, r = one(); a = minus ? (m) => l(m) && !r(m) : (m) => l(m) && r(m); } return a; };
  const one = () => {
    const t = tokens[at++];
    if (t === '¬') { const r = one(); return (m) => !r(m); }
    if (t === '(') { const r = any(); if (tokens[at++] !== ')') throw new Error(') missing'); return r; }
    const k = /^[\p{L}\p{N}_]+$/u.test(t || '') ? find(t) : -1;
    if (k < 0) throw new Error('unknown set');
    return (m) => !!(m & (1 << k));
  };
  try { const r = any(); return at === tokens.length ? r : null; } catch { return null; }
}

/* lp: "max: 3x + 5y", then the constraints, with or without a name ("Bois : x + 2y <= 14"); "corners: O(0 ; 0), P(4 ; 0)" the
   names the answer gives to the vertices, "points: A(0 ; 7), B(14 ; 0)" the ones that give the lines, "level: 12" a first
   line z = 12, "path: O -> P -> Q" the vertices the simplex goes through. */
const LABEL = /^\s*\$?\s*(?:(\(\s*\p{L}[\p{L}\p{N}_{}'’]{0,9}\s*\))\s*\$?\s*(?:[:.]|(?!\s*[-+−*/<>=≤≥\\]))|(\(\s*\d{1,2}\s*\))\s*\$?\s*:|(\p{L}[\p{L}\p{N}_{} '’.-]{0,34}?)\s*\$?\s*[:)])\s*/u;
const BEHIND = /\s+[([]\s*([^()[\]<>=≤≥]*(?:\p{L}{3}|\p{Lu}_?\{?\d)[^()[\]<>=≤≥]*)[)\]]\s*\$?\s*$/u;
/** The name of a constraint and the constraint: "(D_1) : x + y <= 4", "x + y <= 4 (bois)". */
function labelled(line) {
  const front = LABEL.exec(line), back = front ? null : BEHIND.exec(line), name = front ? front[1] || front[2] || front[3] : back ? back[1] : '';
  const rest = front ? line.slice(front[0].length) : back ? line.slice(0, back.index) : line, letter = /^\(?\s*(\p{L})_?\{?(\d+)\}?\s*\)?$/u.exec(name.trim());
  return { rest: rest.trim(), name: front && front[2] ? name.replace(/\s/g, '') : letter ? `$(${letter[1]}_${letter[2].length > 1 ? `{${letter[2]}}` : letter[2]})$` : named(name.replace(/^\(\s*|\s*\)$/g, '').trim()) };
}
const CORNER = /\$?(\p{Lu}(?:_?\{?\d+\}?)?['′’]?)\$?\s*[:=]?\s*\(([^()<>=≤≥]*)\)/u;
function readProgram(m, lines, lang) {
  const all = [...(m.options.max || []).map((t) => ['max', t]), ...(m.options.min || []).map((t) => ['min', t])], constraints = [], labels = [];
  const fr = lang === 'fr';
  m.corners = []; m.points = [];
  const corners = (text, into = m.corners) => { for (const [, name, at] of text.matchAll(new RegExp(CORNER.source, 'gu'))) { const p = numbersOf(at, lang) || [], q = p.length === 2 ? p : numbersOf(at.replace(/^([^,]*),([^,]*)$/, '$1 ; $2'), lang); if (q && q.length === 2) into.push({ name: name.replace(/_(\d{2,})$/, '_{$1}'), x: q[0].v, y: q[1].v }); else m.skipped.push(`${name}(${at})`); } };
  (m.options.corners || []).forEach((t) => corners(t));
  (m.options.point || []).forEach((t) => corners(t, m.points));
  const alone = new RegExp(`^\\s*(?:(?:[Ss]ommet|[Pp]oint|[Vv]ertex|[Cc]orner)\\s+)?${CORNER.source}\\s*[;.]?\\s*$`, 'u');
  for (const l of lines) {
    if (alone.test(l)) { corners(l); continue; }
    const goal = /^\s*(?:(max|min)[\p{L}]*\.?)\s*[:=]?\s*(.+)$/iu.exec(l.replace(/\$/g, ''));
    if (goal && !/[<>≤≥]|\\[lg]eq?/.test(l)) all.push([goal[1].toLowerCase(), goal[2]]); else { const c = labelled(l); constraints.push(c.rest); labels.push(c.name); }
  }
  const underscored = (t) => plainMaths(t.replace(/\$/g, '')).replace(/(\p{L})(\d+)(?!\w)/gu, '$1_$2');
  const texts = [...all.map((a) => a[1].replace(/^\s*\w+\s*(?:\([^()]*\))?\s*=\s*/, '')), ...constraints].map(underscored);
  const names = [...new Set(texts.flatMap((t) => t.match(/\p{L}(?:_\w+)?/gu) || []))].sort();
  if (names.length < 1 || names.length > 2) return false;
  if (names.length === 1) names.push(names[0] === 'x' ? 'y' : names[0] === 'y' ? 'x' : names[0].replace(/1$/, '2'));
  names.sort();
  m.names = names.map((n) => n.replace(/_(\w{2,})$/, '_{$1}'));
  const [p, q] = names;
  const linear = (t) => {
    const f = formula(t, names), at = (x, y) => f({ [p]: x, [q]: y }), c = at(0, 0), a = tidy(at(1, 0) - c), b = tidy(at(0, 1) - c);
    if (Math.abs(at(3, 5) - (3 * a + 5 * b + c)) > 1e-6 * (1 + Math.abs(c))) throw new Error('not linear');
    return { a, b, c: tidy(c) };
  };
  m.limits = [];
  texts.slice(all.length).forEach((t, k) => {
    if (/^[\p{L}_\d\s,;]+≥\s*0$/u.test(t) && /[,;]/.test(t)) return;                          // x, y ≥ 0
    const s = /^(.+?)\s*(≤|≥|=|<|>)\s*(.+)$/.exec(t);
    if (!s || /[≤≥=<>]/.test(s[3])) { m.skipped.push(constraints[k]); return; }
    try {
      const l = linear(s[1]), r = linear(s[3]), sign = s[2] === '<' ? '≤' : s[2] === '>' ? '≥' : s[2];
      let a = tidy(l.a - r.a), b = tidy(l.b - r.b), c = tidy(r.c - l.c), way = sign === '≤' ? 1 : sign === '≥' ? -1 : 0;
      if (!a && !b) return;
      if (c === 0 && way && ((a && !b && a * way < 0) || (b && !a && b * way < 0))) return;     // x ≥ 0: the axes themselves
      m.limits.push({ name: labels[k], md: `$${constraints[k].replace(/\$/g, '').replace(/(\d),(?=\d)/g, '$1{,}').replace(/<=|≤/g, '\\leq ').replace(/>=|≥/g, '\\geq ').replace(/([a-z])(\d+)(?!\w)/g, '$1_$2').replace(/\s*\*\s*/g, '')}$`, a, b, c, way });
    } catch { m.skipped.push(constraints[k]); }
  });
  if (!m.limits.length) return false;
  if (all.length) {
    try { const text = texts[0]; m.goal = { ...linear(text), way: all[0][0] === 'max' ? 1 : -1, md: all[0][1].replace(/\$/g, '').replace(/^\s*(\w+)\s*(?:\([^()]*\))?\s*=\s*/, '').replace(/([a-z])(\d+)(?!\w)/g, '$1_$2').replace(/\s*\*\s*/g, ''), name: (/^\s*\$?\s*(\w+)\s*(?:\([^()]*\))?\s*=/.exec(all[0][1]) || [, 'Z'])[1] }; } catch { m.skipped.push(all[0].join(': ')); }
  }
  const first = m.options.level && numbersOf(m.options.level[0].replace(/\$/g, '').replace(/^[^=]*=/, '').trim(), lang);
  m.level = first && first.length === 1 ? { z: first[0].v } : null;
  solve(m);
  if (m.options.level && !m.level) m.skipped.push(`level: ${m.options.level[0]}`);
  // the simplex goes from a vertex to the next one, along an edge
  const way = (m.options.path || []).flatMap((t) => t.replace(/\$/g, '').split(/\s*(?:-+>|→|\\to(?![A-Za-z])|--?|–|[,;])\s*/)).map((t) => t.trim()).filter(Boolean).map((t) => m.vertices.findIndex((v) => v.name === t));
  const edge = (a, b) => { const d = Math.abs(a - b); return d === 1 || d === m.vertices.length - 1; };
  m.path = way.length > 1 && way.every((v, k) => v >= 0 && (!k || edge(way[k - 1], v))) ? way : null;
  if (way.length && !m.path) m.skipped.push(`path: ${m.options.path.join(', ')}`);
  const place = (v) => `${fr ? 'de coordonnées' : 'with coordinates'} ${exact(v.x, lang).md} ${fr ? 'et' : 'and'} ${exact(v.y, lang).md}`;
  for (const c of m.lost) m.warnings.push(fr ? `Le point $${c.name}$, ${place(c)}, n'est pas un sommet de la région.` : `The point $${c.name}$, ${place(c)}, is not a vertex of the region.`);
  for (const v of m.missing) m.warnings.push(fr ? `Il manque le sommet $${v.name}$, ${place(v)}, dans la liste des sommets.` : `The vertex $${v.name}$, ${place(v)}, is missing from the list of vertices.`);
  for (const p of m.points) if (!p.on) m.warnings.push(fr ? `Le point $${p.name}$, ${place(p)}, n'est sur aucune droite.` : `The point $${p.name}$, ${place(p)}, is on none of the lines.`);
  if (!m.x.label) m.x.label = `$${m.names[0]}$`;
  if (!m.y.label) m.y.label = `$${m.names[1]}$`;
}
/** The vertices of the region, the best one, and a window that shows them. */
function solve(m) {
  const lines = [...m.limits, { a: 1, b: 0, c: 0, way: -1, axis: true }, { a: 0, b: 1, c: 0, way: -1, axis: true }];
  const on = (l, p) => Math.abs(l.a * p.x + l.b * p.y - l.c) <= (Math.abs(l.a) + Math.abs(l.b)) * (0.006 + 1e-3 * Math.max(Math.abs(p.x), Math.abs(p.y)));
  const ok = (x, y) => lines.every((l) => { const d = l.a * x + l.b * y - l.c, e = 1e-7 * (1 + Math.abs(l.c)); return l.way ? d * l.way <= e : Math.abs(d) <= e; });
  const found = [];
  lines.forEach((l, i) => lines.slice(i + 1).forEach((k) => {
    const det = l.a * k.b - k.a * l.b;
    if (Math.abs(det) < 1e-12) return;
    const x = tidy((l.c * k.b - k.c * l.b) / det), y = tidy((l.a * k.c - k.a * l.c) / det);
    if (ok(x, y) && !found.some((v) => Math.abs(v.x - x) < 1e-7 && Math.abs(v.y - y) < 1e-7)) found.push({ x: x + 0, y: y + 0 });
  }));
  // around the region, from the corner nearest to the origin
  const cx = found.reduce((s, v) => s + v.x, 0) / (found.length || 1), cy = found.reduce((s, v) => s + v.y, 0) / (found.length || 1);
  found.sort((u, v) => Math.atan2(u.y - cy, u.x - cx) - Math.atan2(v.y - cy, v.x - cx));
  const first = found.reduce((best, v, k) => (v.x + v.y < found[best].x + found[best].y - 1e-9 ? k : best), 0);
  m.vertices = [...found.slice(first), ...found.slice(0, first)];
  // each vertex has the name the answer gives to it (its numbers may be rounded there), or the next free letter
  const given = [...m.corners], letters = [...'PQRSTUVWXYZABCDEFGHIJ'].filter((c) => !given.some((g) => g.name === c) && !m.points.some((g) => g.name === c)), off = (a, b) => Math.abs(a - b) / (0.006 + 1e-3 * Math.abs(b));
  m.missing = [];
  for (const v of m.vertices) {
    const far = (c) => Math.max(off(c.x, v.x), off(c.y, v.y)), [c] = given.filter((g) => far(g) <= 1).sort((a, b) => far(a) - far(b));
    if (c) { v.name = c.name; given.splice(given.indexOf(c), 1); continue; }
    v.name = !v.x && !v.y ? 'O' : letters.shift();
    if (m.corners.length && v.name !== 'O') m.missing.push(v);
  }
  m.lost = given;
  m.empty = !m.vertices.length;
  // the window: the vertices and where the lines cut the axes
  const cut = (side) => m.limits.map((l) => (l[side] ? l.c / l[side] : NaN)).filter((v) => v > 1e-9 && Number.isFinite(v));
  const size = (side, axis) => {
    const far = Math.max(0, ...m.vertices.map((v) => v[axis])), cuts = cut(side), near = cuts.filter((v) => !far || v <= far * 2.6);
    return Math.max(far * 1.12, ...near, near.length ? 0 : Math.min(...(cuts.length ? cuts : [1])), far ? 0 : 1);
  };
  let w = size('a', 'x'), h = size('b', 'y');
  // (the points that give the lines are seen too, unless they are very far)
  for (const p of m.points) p.on = m.limits.some((l) => on(l, p));
  for (const p of m.points) if (p.on && p.x <= w * 2.6 && p.y <= h * 2.6) { w = Math.max(w, p.x * 1.02); h = Math.max(h, p.y * 1.02); }
  // without an end: something further out is still possible
  const far = 1e4 * Math.max(w, h);
  m.endless = !m.empty && Array.from({ length: 91 }, (_, k) => k * Math.PI / 180).some((t) => m.vertices.some((v) => ok(v.x + far * Math.cos(t), v.y + far * Math.sin(t))));
  Object.assign(m.x, graduate(0, w * (m.endless ? 1.25 : 1), { parts: 8 }));
  Object.assign(m.y, graduate(0, h * (m.endless ? 1.25 : 1), { parts: 8 }));
  for (const p of m.points) p.seen = p.on && p.x >= 0 && p.y >= 0 && p.x <= m.x.to * (1 + 1e-9) && p.y <= m.y.to * (1 + 1e-9);
  for (const l of m.limits) { l.points = twoPoints(l, m); l.own = m.points.map((p, k) => k).filter((k) => m.points[k].seen && on(l, m.points[k])); }
  if (!m.goal || m.empty) { m.level = null; return; }
  if (m.level) { m.level.points = twoPoints({ a: m.goal.a, b: m.goal.b, c: tidy(m.level.z - m.goal.c) }, m); if (m.level.points.length < 2) m.level = null; }
  const z = (v) => tidy(m.goal.a * v.x + m.goal.b * v.y + m.goal.c), values = m.vertices.map(z), best = m.goal.way > 0 ? Math.max(...values) : Math.min(...values);
  // (better and better along an edge without an end: no optimum)
  const runs = m.endless && Array.from({ length: 91 }, (_, k) => k * Math.PI / 180).some((t) => m.vertices.some((v) => ok(v.x + far * Math.cos(t), v.y + far * Math.sin(t)) && (z({ x: v.x + far * Math.cos(t), y: v.y + far * Math.sin(t) }) - best) * m.goal.way > 1e-6 * far));
  if (runs) { m.runs = true; return; }
  m.best = { z: best, at: m.vertices.filter((v, k) => Math.abs(values[k] - best) < 1e-7 * (1 + Math.abs(best))) };
  m.best.points = twoPoints({ a: m.goal.a, b: m.goal.b, c: tidy(best - m.goal.c) }, m);
}
/** Two points of the line a·x + b·y = c that are easy to place, inside the window. */
function twoPoints({ a, b, c }, m) {
  const X = m.x.to, Y = m.y.to, y = (x) => tidy((c - a * x) / b), x = (v) => tidy((c - b * v) / a);
  if (!b) return [{ x: tidy(c / a), y: 0 }, { x: tidy(c / a), y: Y }];
  if (!a) return [{ x: 0, y: tidy(c / b) }, { x: X, y: tidy(c / b) }];
  const inside = (p) => p.x >= -1e-9 && p.x <= X * (1 + 1e-9) && p.y >= -1e-9 && p.y <= Y * (1 + 1e-9);
  const list = [{ x: 0, y: y(0) }, { x: x(0), y: 0 }, { x: X, y: y(X) }, { x: x(Y), y: Y }].filter(inside);
  const apart = list.filter((p, k) => list.findIndex((o) => Math.hypot((o.x - p.x) / X, (o.y - p.y) / Y) < 1e-6) === k);
  if (apart.length < 2) return apart.length ? [apart[0], apart[0]] : [];
  // (from the end of the window back to a graduation that gives a simple number)
  const simple = (v) => Math.abs(v - Number(v.toFixed(1))) < 1e-9;
  if (!simple(apart[1].x) || !simple(apart[1].y)) {
    const t = [...m.x.ticks].reverse().map((v) => ({ x: v, y: y(v) })).find((p) => inside(p) && simple(p.y) && Math.abs(p.x - apart[0].x) > X * 0.25);
    if (t && !(apart[1].x === 0 || apart[1].y === 0)) return [apart[0], t];
  }
  return apart.slice(0, 2);
}

/** "A, {B, C} ; D" → its names: a comma inside brackets doesn't separate. */
function cutNames(text) {
  const out = [''];
  let depth = 0;
  for (const c of String(text)) {
    if (/[{([]/.test(c)) depth++; else if (/[})\]]/.test(c)) depth--;
    if (!depth && /[,;]/.test(c)) out.push(''); else out[out.length - 1] += c;
  }
  return out.map((p) => p.trim()).filter(Boolean);
}
/** The other ways of writing an arrow and what is on it → "A -> B : a". */
function arrowLine(t) {
  let m = DELTA.exec(t);
  if (m) return `${m[1]} -> ${/^\\?\{/.test(m[1]) ? m[3] : m[3].replace(/^\\?\{(.*?)\\?\}$/, '$1')} : ${m[2]}`;
  if ((m = /^(.+?)\s*(-{1,2}>|--)\s*\|(.+?)\|\s*(.+)$/.exec(t)) || (m = /^(\S+)\s*--?\s*([^\s>-](?:[^>-]*[^\s>-])?)\s*-{1,2}>\s*([^:]+)$/.exec(t))) return m.length > 4 ? `${m[1]} ${m[2]} ${m[4]} : ${m[3]}` : `${m[1]} -> ${m[3]} : ${m[2]}`;
  if ((m = /^(.+?)\s*\[\s*label\s*=\s*"?(.*?)"?\s*\]$/i.exec(t))) return `${m[1]} : ${m[2]}`;
  return t;
}
/** What is read on an arrow of an automaton: each symbol on its own, "a, b". */
function symbols(text) {
  const list = /^[,;]$/.test(text.trim()) ? [text.trim()] : text.split(/\s*[,;]\s*(?=\S)/).map((p) => p.trim()).filter(Boolean);
  return list.map((p) => (/^\\?\$$/.test(p) ? named(p) : /[$`]/.test(p) ? p : /^(?:\\(?:var)?epsilon|epsilon|eps|ε|ϵ)$/i.test(p) ? '$\\varepsilon$'
    : /^(?:\\[A-Za-z]|\p{L}['′]?$|\d+$|\p{L}_\w$)/u.test(p) || /^[\p{L} ]{4,}$/u.test(p) || /^\p{Lu}\p{L}*$/u.test(p) ? named(p) : `\`${p.replace(/^"(.*)"$/, '$1')}\``));
}

/*
 * network: "A -> B : 4" (an arrow), "A -- B : 4" (a line), "A : 0 | 3" what is written in a node, "path: A B D".
 * automaton: the same arrows, "initial: A", "final: C, D". The states are drawn from left to right.
 */
function readNetwork(m, lines, lang) {
  const auto = m.kind === 'automaton';
  m.nodes = []; m.edges = [];
  if (auto) { m.initial = []; m.finals = []; }
  const ids = new Map(), names = (m.options.marks || []).map((t) => parts(t).map(named))[0] || null;
  // "3 ; 5", "3 | 5", and "3, 5" when two things are written in each circle
  const marks = (text) => { const list = text.split(/\s*[|;]\s*/), more = text.split(names && names.length > 1 ? /\s*[,/]\s*/ : /,\s+/); return (list.length < 2 && more.length > 1 && more.length <= Math.max(2, names ? names.length : 2) ? more : list).map(named); };
  // (a and A are two nodes; in "path: a b" they may be the same)
  // (in the graph of an expression "t3 (*)" and "t3" are one circle, "t1, t4 (+)" too)
  const signed = (raw) => (auto ? null : /^(\S(?:.*\S)?)\s*\(\s*([-+*/=%<>!&|^.:]{1,3}|=?\[ ?\]=?|[^\p{L}\d\s()]|u?minus|u?plus|and|or|not|et|ou|non|div|mod)\s*\)$/iu.exec(raw.trim()));
  const operator = (sign) => (sign ? { short: named(sign[1]), sign: /^[-\u2212]$/.test(sign[2]) ? '$-$' : /^\w+$/.test(sign[2]) ? sign[2] : `\`${sign[2]}\`` } : { short: '', sign: '' });
  const id = (raw) => plainMaths((signed(raw) || [0, raw])[1]).replace(/\s+/g, ''), known = (raw) => { const k = id(raw); if (ids.has(k)) return ids.get(k); const near = [...ids].filter(([o]) => o.toLowerCase() === k.toLowerCase()); return near.length === 1 ? near[0][1] : undefined; };
  const add = (list, k) => { if (list && !list.includes(k)) list.push(k); };
  // the circle a name is written for: "t1" is the circle "t1, t2 (+)"
  const circles = new Map(), before = new Set();
  const circleOf = (raw) => { const k = id(raw); if (signed(raw) || circles.has(k)) return k; for (const [c, list] of circles) if (list.includes(k)) return c; return k; };
  const node = (raw, old) => {
    let s = raw.trim().replace(/^"(.*)"$/, '$1'), last = false;
    if (auto && /^\(\(.*\)\)$|^\*\S+$|^\S+\*$/.test(s)) { last = true; s = s.replace(/^\(\((.*)\)\)$/, '$1').replace(/^\*|\*$/g, ''); }
    s = s.replace(/^\((.*)\)$/, '$1');
    const k = old ? `${id(s)} ` : circleOf(s), sign = signed(s);
    if (old && /^\p{L}+$/u.test(s)) s += '_0';
    if (ids.has(k) && sign) Object.assign(m.nodes[ids.get(k)], { label: named(s), ...operator(sign) });
    if (!ids.has(k)) {
      const set = auto && /^\\?\{(.*?)\\?\}$/.exec(s);
      ids.set(k, m.nodes.length);
      m.nodes.push({ label: set ? `$\\{${cutNames(set[1]).join(', ')}\\}$` : named(s), ...operator(sign), marks: [] });
    }
    if (last) add(m.finals, ids.get(k));
    return ids.get(k);
  };
  const ARROW = /^(.+?)\s*(<-{1,2}>|-{1,2}>|→|\\to(?![A-Za-z])|\\rightarrow|<-{1,2}|←|--|—|–|\s-\s)\s*([^:]+?)\s*(?::\s*(.*))?$/;
  const join = (one, two, sign, text) => {
    const back = /^(?:<-{1,2}|←)$/.test(sign), from = back ? two : one, to = back ? one : two, twin = auto && m.edges.find((e) => e.from === from && e.to === to);
    const list = auto ? symbols(text) : [named(text)].filter(Boolean);
    // "A -> B : a" then "A -> B : b": one arrow, "a, b"
    if (twin) { for (const s of list) if (!twin.list.includes(s)) twin.list.push(s); twin.label = twin.list.join(', '); return; }
    m.edges.push({ from, to, list, label: list.join(', '), dummy: !auto && /^(?:(?:tache|arc|fleche) )?(?:fictive?|dummy)\b/.test(bare(text)), arrow: auto || /[<>→←]|to|arrow/.test(sign), both: !auto && /^<-+>$/.test(sign) });
  };
  const starts = new Set(auto ? [] : lines.map((l) => ARROW.exec(arrowLine(l.trim()))).filter(Boolean).map((e) => id(e[1])));
  const ends = (e) => (starts.has(id(e[3])) ? [e[3]] : cutNames(e[3]));
  /*
   * The graph of a block of instructions: a name alone is the circle that has it, unless that arrow closes a loop
   * ("a (+) -> b", then "b (-) -> a"): then it is the value the variable had before the block, a leaf of its own
   * (and so is the same name in the lines above that circle: "t1 (*) -> i", then "i (+) -> i").
   */
  const rows = auto ? [] : lines.map((l) => ARROW.exec(arrowLine(l.trim().replace(/;$/, '')))).filter((e) => e && !/^(?:<-{1,2}|←)$/.test(e[2]) && !ARROW.test(e[3]));
  for (const e of rows) for (const raw of [e[1], ...ends(e)]) { const s = signed(raw); if (s && !circles.has(id(raw))) circles.set(id(raw), cutNames(s[1]).map(id)); }
  if (circles.size) {
    const links = [], loose = [], old = new Set(), first = (k) => rows.findIndex((e) => circleOf(e[1]) === k);
    rows.forEach((e, i) => ends(e).forEach((raw) => {
      const from = circleOf(e[1]), to = circleOf(raw);
      if (signed(raw) || !circles.has(to)) links.push([from, to]); else loose.push([from, to, id(raw), from === to ? 0 : first(to) < i ? 1 : 2]);
    }));
    const reaches = (a, b, seen = []) => a === b || (!seen.includes(a) && (seen.push(a), links.some(([x, y]) => x === a && reaches(y, b, seen))));
    // (a circle already written is the one that is meant, before one that comes later)
    for (const l of loose.sort((p, q) => p[3] - q[3])) {
      if ((l[3] === 2 && old.has(l[2])) || reaches(l[1], l[0])) { old.add(l[2]); before.add(`${l[0]}>${l[2]}`); } else links.push(l);
    }
  }
  for (const l of lines) {
    // (the ";" of "q0 -> q1 : ;" is the sign that is read)
    const t = arrowLine(auto && /[:,]\s*;$/.test(l.trim()) ? l.trim() : l.trim().replace(/;$/, '')), start = auto && /^(?:\[\*\]|(?:start|d[ée]but|d[ée]part|init)(?!\w))?\s*(?:-{1,2}>|→|\\to(?![A-Za-z]))\s*([^:]+)$/i.exec(t), stop = auto && /^(.+?)\s*(?:-{1,2}>|→)\s*\[\*\]/.exec(t);
    if (start) { for (const s of cutNames(start[1])) add(m.initial, node(s)); continue; }
    if (stop) { add(m.finals, node(stop[1])); continue; }
    const e = ARROW.exec(t);
    if (e) {
      const text = (e[4] || '').trim(), next = ARROW.exec(e[3]);
      // "A -> B -> C": one arrow after the other; with something written on it, on which one?
      if (next && text) { m.skipped.push(t); continue; }
      if (next) { const stops = t.split(/\s*(?:<?-{1,2}>|→|--)\s*/).map(node); stops.slice(1).forEach((k, i) => join(stops[i], k, e[2], '')); continue; }
      const one = node(e[1]);
      for (const to of ends(e)) join(one, node(to, before.has(`${circleOf(e[1])}>${id(to)}`)), e[2], text);
      continue;
    }
    const r = pair(t), word = auto && r && cutNames(r.value).map((v) => ['initial', 'final'].find((k) => KEYS[k].test(bare(v))));
    if (word && word.length && word.every(Boolean)) { const k = node(r.label); word.forEach((w) => add(w === 'initial' ? m.initial : m.finals, k)); }
    else if (r) m.nodes[node(r.label)].marks = marks(r.value); else if (/^\S+$/.test(t)) node(t); else m.skipped.push(t);
  }
  if (!m.edges.length) return false;
  if (auto) {
    const none = /^(?:none|aucune?|no|non|-|∅|\\varnothing|\\emptyset)$/i;
    for (const [option, out] of [['initial', m.initial], ['final', m.finals]]) for (const text of m.options[option] || []) {
      const s = text.replace(/\$/g, '').replace(/[.\s]+$/, '').trim(), whole = known(s), inside = /^\\?\{(.*?)\\?\}$/.exec(s);
      if (none.test(s)) continue;
      const list = whole !== undefined ? [s] : cutNames(inside && cutNames(s).length === 1 ? inside[1] : s).flatMap((p) => (known(p) !== undefined ? [p] : p.split(/\s+(?:et|and)\s+|\s+/)));
      for (const p of list) if (known(p) === undefined) m.skipped.push(`${option}: ${p}`); else add(out, known(p));
    }
    if (!m.initial.length) m.warnings.push(lang === 'fr' ? "L'état initial n'est pas indiqué." : 'The initial state is not given.');
    // (the sets I_0, I_1… of an LR analysis have no final state)
    if (!m.finals.length && !m.options.final && !m.nodes.every((n) => /^\$?I_?\{?\d/.test(n.label))) m.warnings.push(lang === 'fr' ? "Aucun état final n'est indiqué." : 'No final state is given.');
  }
  const link = (a, b) => m.edges.find((e) => (e.from === a && e.to === b) || ((!e.arrow || e.both) && e.from === b && e.to === a));
  m.paths = [];
  for (const text of m.options.path || []) {
    const s = text.replace(/\$/g, '').replace(/\\(?:to|rightarrow)(?![A-Za-z])|→/g, '->');
    // "A-B ; C-D": edges on their own; "A B D", "A -> B -> D": one way through
    const several = /;/.test(s) || (/,/.test(s) && /-/.test(s)), groups = several ? s.split(/[;,]/) : [s];
    for (const g of groups) {
      const stops = g.trim().split(/\s*(?:-{1,2}>|--|-|,|\s)\s*/).filter(Boolean).map(known);
      const used = stops.slice(1).map((b, k) => link(stops[k], b));
      if (stops.length < 2 || stops.includes(undefined) || used.some((e) => !e)) { m.skipped.push(`path: ${g.trim()}`); continue; }
      used.forEach((e) => { e.bold = true; });
      m.paths.push({ stops, used, several });
    }
  }
  m.markNames = names;
}

/* gantt: "A : 0 -> 3", "A : 0 ; 3", "A : 0 - 3", "A : 0 à 3 jours" */
function readGantt(m, lines, lang) {
  m.bars = []; m.rows = [];
  for (const l of lines) {
    const r = pair(l.replace(/(\d)\s*(?:->|→|[-–—]|jusqu['’]à|à|to|until)\s*(?=\d[\d.,]*\s*\p{L}*\s*$)/u, '$1 ; ')), n = r && parts(r.value.replace(/^[[\](]|[[\])]$/g, '')).map((p) => amount(p, lang));
    if (!n || n.length !== 2 || !n[0] || !n[1] || !(n[1].v > n[0].v)) { m.skipped.push(l.trim()); continue; }
    const label = named(r.label);
    let row = m.rows.findIndex((x) => x.label === label);
    if (row < 0) row = m.rows.push({ label }) - 1;
    m.bars.push({ row, label, a: n[0], b: n[1] });
  }
  if (!m.bars.length) return false;
  m.one = (m.options.one || []).some((v) => !/^(?:no|non|false|faux|0)$/.test(bare(v)));
  const critical = (m.options.critical || []).flatMap((t) => t.replace(/\$/g, '').split(/\s*(?:->|→|-|,|;|\s)\s*/)).filter(Boolean).map(key);
  m.bars.forEach((b) => { b.critical = critical.includes(key(b.label)); });
  const end = Math.max(...m.bars.map((b) => b.b.v)), whole = m.bars.every((b) => Number.isInteger(b.a.v) && Number.isInteger(b.b.v));
  Object.assign(m.x, graduate(0, end, { whole, parts: whole && end <= 20 ? end : 10 }));
}

/*
 * timing: "H : 0 1 0 1 0 1", one level for each period. With "bits: 0 1 1 0", the line codes of a network
 * course: "NRZ : - + + -", and two levels for each bit when it changes in the middle ("Manchester : + - - + - + + -").
 */
function readTiming(m, lines, lang) {
  m.signals = [];
  m.message = ((m.options.bits || [])[0] || '').replace(/[^01]/g, '');
  const LEVEL = /[-+−–]?\s*V(?![A-Za-z])|[-+−–]1|0\s*V?(?![A-Za-z])|[1xX?+−–-]/g;
  for (const l of lines) {
    const r = pair(l), said = r && r.value.replace(/\$/g, ''), list = said && said.match(LEVEL);
    if (!list || said.replace(LEVEL, '').replace(/[\s,;|]+/g, '')) { m.skipped.push(l.trim()); continue; }
    // (a "-" alone is minus V in a line code, and a level nobody knows in a logic diagram)
    const volts = /\+|V|[-−–]1/.test(said) || (!!m.message && /[-−–]/.test(said));
    // ("RZ" is the name of a code, not R times Z)
    m.signals.push({ label: volts ? r.label : named(r.label), volts, bits: list.map((b) => (/^[xX?]$/.test(b) || (!volts && /^[-−–]$/.test(b)) ? null : /^0/.test(b) ? 0 : /^[-−–]/.test(b) ? -1 : 1)) });
  }
  if (!m.signals.length) return false;
  const sizes = m.signals.map((s) => s.bits.length), least = Math.min(...sizes), most = Math.max(...sizes);
  m.length = m.message.length || (most === 2 * least && sizes.every((k) => k === least || k === most) ? least : most);
  for (const s of m.signals) {
    s.half = s.bits.length === 2 * m.length;
    if (!s.half && s.bits.length !== m.length) m.warnings.push(lang === 'fr' ? `Le signal ${s.label} a ${s.bits.length} niveaux pour ${m.length} ${m.message ? 'bits' : 'périodes'}.` : `The signal ${s.label} has ${s.bits.length} levels for ${m.length} ${m.message ? 'bits' : 'periods'}.`);
  }
}

/* circuit: "S = A \cdot \overline{B} + C", "S = A xor B"; a name defined on one line can be used on the next ones */
function readCircuit(m, lines) {
  m.gates = []; m.outputs = []; m.inputs = [];
  const plain = (name) => name.replace(/\\(?:text|mathrm|operatorname)(?![A-Za-z])|[\s_{}$\\]/g, ''), listed = (k) => (m.options[k] || []).flatMap((t) => t.split(/\s*[,;]\s*/)).map((t) => t.replace(/\$/g, '').trim()).filter(Boolean);
  const rows = lines.map((l) => { const e = /^\s*([^=]+?)\s*=\s*(.+)$/.exec(l.replace(/\$/g, '').trim()); return { l: l.trim(), name: e && e[1], id: e && plain(e[1]), body: e && e[2] }; });
  const known = [...listed('inputs'), ...rows.filter((r) => r.name).map((r) => r.name)];
  const seen = new Map(), defined = new Map(), used = new Set(), all = [];
  const input = (name) => { const k = `i${plain(name)}`; if (!seen.has(k)) { seen.set(k, { input: m.inputs.length }); m.inputs.push({ label: named(name) }); } return seen.get(k); };
  const gate = (type, from) => {
    const k = `${type}(${from.map((f) => (f.input !== undefined ? `i${f.input}` : `g${f.gate}`)).join()})`;
    if (!seen.has(k)) { seen.set(k, { gate: m.gates.length }); m.gates.push({ type, from }); }
    return seen.get(k);
  };
  const build = (t) => {
    if (!t.name) return gate(t.type, t.from.map(build));
    const id = plain(t.name);
    if (!defined.has(id)) return input(t.name);
    used.add(id);
    return defined.get(id);
  };
  listed('inputs').forEach(input);
  for (const r of rows) {
    const tree = r.name && logic(r.body, known);
    if (!tree) { m.skipped.push(r.l); continue; }
    const from = build(tree);
    defined.set(r.id, from);
    all.push({ label: named(r.name), from, id: r.id });
  }
  const asked = listed('outputs').map(plain);
  m.outputs = all.filter((o) => (asked.length ? asked.includes(o.id) : !used.has(o.id)));
  if (!m.outputs.length) m.outputs = all;
  // the inputs that lead somewhere, in the order given
  const live = new Set([...m.gates.flatMap((g) => g.from), ...m.outputs.map((o) => o.from)].map((f) => f.input)), left = m.inputs.map((_, k) => k).filter((k) => live.has(k));
  m.inputs = left.map((k) => m.inputs[k]);
  for (const f of seen.values()) if (f.input !== undefined) f.input = left.indexOf(f.input);
  return m.outputs.length > 0 && m.gates.length > 0;
}
const OPERATORS = { and: '.', et: '.', or: '+', ou: '+', xor: '⊕', 'ou exclusif': '⊕', xnor: '⊙', nxor: '⊙', nand: '⊼', nor: '⊽', not: '¬', non: '¬' };
const GATE_OF = { '.': 'and', '+': 'or', '⊕': 'xor', '⊙': 'xnor', '⊼': 'nand', '⊽': 'nor' };
/** A Boolean expression → the gates that make it. null when it can't be read. `known`: names that are longer than a letter. */
function logic(source, known = []) {
  const flat = (t) => t.replace(/\\(?:text|mathrm|operatorname|mathbin)\s*\{([^{}]*)\}/g, ' $1 ').replace(/_\{\s*(\w+)\s*\}/g, '_$1');
  let s = flat(source.replace(/\\(?:left|right)(?![A-Za-z])/g, '')).replace(/\\(?:cdot|land|wedge|times)(?![A-Za-z])|[·∧*]|&&?/g, '.').replace(/\\(?:lor|vee)(?![A-Za-z])|∨|\|\|?/g, '+').replace(/\\oplus(?![A-Za-z])/g, '⊕').replace(/\\odot(?![A-Za-z])/g, '⊙')
    .replace(/\\uparrow(?![A-Za-z])/g, '⊼').replace(/\\downarrow(?![A-Za-z])/g, '⊽').replace(/\\(?:lnot|neg)(?![A-Za-z])|[!~/]/g, '¬').replace(/\\[,; ]/g, ' ')
    .replace(/(^|[^\p{L}\\_])(ou exclusif|xnor|nxor|xor|nand|nor|and|et|or|ou|not|non)(?![\p{L}\d_])/giu, (x, before, w) => `${before}${OPERATORS[w.toLowerCase()]}`);
  for (let k = 0; k < 12 && /\\(?:overline|bar)/.test(s); k++) s = s.replace(/\\(?:overline|bar)\s*\{([^{}\\]*)\}/g, '¬($1)').replace(/\\(?:overline|bar)\s*(\w)/g, '¬$1');
  const long = known.map((n) => flat(n).trim()).filter((n) => n.length > 1 && /^\p{L}[\w']*$/u.test(n)).sort((a, b) => b.length - a.length);
  const tokens = s.match(new RegExp(`${long.map((n) => `${n}(?![\\p{L}\\d_])|`).join('')}[.+⊕⊙⊼⊽()¬'′,]|\\p{Lu}\\p{Ll}+\\d*(?![\\p{L}_])|\\p{L}(?:_\\w+|\\d+)?|[01](?!\\d)|\\S`, 'gu')) || [];
  let at = 0;
  const chain = (next, sign, type) => () => { const list = [next()]; while (tokens[at] === sign || (type === 'and' && tokens[at] && /^[\p{L}(¬]/u.test(tokens[at]))) { if (tokens[at] === sign) at++; list.push(next()); } return list.length > 1 ? { type, from: list } : list[0]; };
  const not = (t) => (t.type === 'and' ? { ...t, type: 'nand' } : t.type === 'or' ? { ...t, type: 'nor' } : t.type === 'xor' ? { ...t, type: 'xnor' } : { type: 'not', from: [t] });
  const one = () => {
    const t = tokens[at++];
    let a;
    if (t === '¬') return not(one());
    if (t === '(') { a = or(); if (tokens[at++] !== ')') throw new Error(') missing'); } else if (GATE_OF[t] && tokens[at] === '(') {
      // (XOR(A, B))
      const list = [];
      do { at++; list.push(or()); } while (tokens[at] === ',');
      if (tokens[at++] !== ')') throw new Error(') missing');
      a = { type: GATE_OF[t], from: list };
    } else if (t && /^[\p{L}01]/u.test(t)) a = { name: t.replace(/_(\w{2,})$/, '_{$1}') }; else throw new Error('unexpected');
    while (tokens[at] === "'" || tokens[at] === '′') { at++; a = not(a); }
    return a;
  };
  const and = chain(chain(one, '⊼', 'nand'), '.', 'and'), same = chain(and, '⊙', 'xnor'), xor = chain(same, '⊕', 'xor'), or = chain(chain(xor, '⊽', 'nor'), '+', 'or');
  try { const r = or(); return at === tokens.length ? r : null; } catch { return null; }
}

const READ = {
  bars: readBars, line: readBars, histogram: readHistogram, cumulative: readCumulative, cdf: readSteps, curve: readCurve, scatter: readScatter, tree: readTree, pie: readPie,
  box: readBox, venn: readVenn, lp: readProgram, network: readNetwork, automaton: readNetwork, gantt: readGantt, timing: readTiming, circuit: readCircuit,
};

/* ───────────────────────────────── the steps, in words ───────────────────────────────── */

const NAMES = {
  fr: { bars: 'Diagramme en barres', line: 'Courbe', histogram: 'Histogramme', cumulative: 'Courbe cumulative', cdf: 'Fonction de répartition', curve: 'Courbe', scatter: 'Nuage de points', tree: 'Arbre', pie: 'Diagramme circulaire', box: 'Boîte à moustaches', venn: 'Diagramme de Venn', lp: 'Méthode graphique', network: 'Graphe', automaton: 'Automate', gantt: 'Diagramme de Gantt', timing: 'Chronogramme', circuit: 'Logigramme' },
  en: { bars: 'Bar chart', line: 'Line graph', histogram: 'Histogram', cumulative: 'Cumulative curve', cdf: 'Distribution function', curve: 'Curve', scatter: 'Scatter plot', tree: 'Tree', pie: 'Pie chart', box: 'Box plot', venn: 'Venn diagram', lp: 'Graphical method', network: 'Graph', automaton: 'Automaton', gantt: 'Gantt chart', timing: 'Timing diagram', circuit: 'Logic circuit' },
};
export function graphKind(m, lang) {
  if (m.kind === 'bars' && m.numeric && lang === 'fr') return 'Diagramme en bâtons';
  if (m.kind === 'timing' && m.signals.some((s) => s.volts)) return lang === 'fr' ? 'Codage en ligne' : 'Line code';
  if (m.kind === 'tree' && m.odds) return lang === 'fr' ? 'Arbre de probabilités' : 'Probability tree';
  return NAMES[lang === 'fr' ? 'fr' : 'en'][m.kind];
}

/** What to say when a line could not be read or a sum is wrong; '' when all is well. */
export function graphTrouble(m, lang) {
  const n = m.skipped.length, fr = lang === 'fr';
  return [n ? (fr ? `Attention, il manque quelque chose à ce dessin : ${n} ${n > 1 ? "lignes n'ont pas pu être lues" : "ligne n'a pas pu être lue"}.` : `Careful, something is missing from this drawing: ${n} ${n > 1 ? 'lines' : 'line'} could not be read.`) : '',
    ...m.warnings.map((w) => `${fr ? 'Attention' : 'Careful'} : ${w[0].toLowerCase()}${w.slice(1)}`.replace(fr ? '' : ' :', fr ? '' : ':'))].filter(Boolean).join(' ');
}

/** What the drawing is, in one line: "Diagramme en bâtons : loi de X". */
export function graphTitle(m, lang, between = lang === 'fr' ? ' : ' : ': ') {
  const kind = graphKind(m, lang), title = m.title ? named(m.title) : '';
  return !title ? kind : bare(title).startsWith(bare(kind)) ? title : `${kind}${between}${title}`;
}

/** One sentence before the steps: "Diagramme en bâtons. Loi de X. 7 étapes." */
export function graphIntro(m, lang) {
  const n = graphSteps(m, lang).length, trouble = graphTrouble(m, lang);
  return `${graphTitle(m, lang, '. ')}. ${n} ${lang === 'fr' ? (n > 1 ? 'étapes' : 'étape') : n > 1 ? 'steps' : 'step'}.${trouble ? ` ${trouble}` : ''}`;
}

export function graphSteps(m, lang = 'fr') {
  const fr = lang === 'fr', steps = [], n = (v, d) => number(v, lang, d);
  // (English: no space before ; and :)
  const close = (s) => s.split('$').map((p, k) => (k % 2 ? p : p.replace(/ +([;:])(?= |$)/g, '$1'))).join('$');
  const step = (show, french, english) => steps.push({ text: (fr ? french : close(english)).replace(/\s+/g, ' ').trim(), show: [].concat(show) });
  // (2,5 ; 7,5 et 15: not a comma between numbers that have one)
  const list = (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(fr && items.some((i) => /\d,\d/.test(i)) ? ' ; ' : ', ')} ${fr ? 'et' : 'and'} ${items[items.length - 1]}`);
  const label = (a) => (a.label ? `, ${a.label}` : '');
  const range = (a) => {
    const at = (t) => mark(a, t, lang);
    if (a.list) {
      // (classes of different widths: the marks are not at the same distance from each other)
      const marks = `${fr ? 'marquez' : 'mark'} ${list(a.ticks.map(at))}`, gaps = a.names ? [] : a.ticks.slice(1).map((t, i) => tidy(t - a.ticks[i])), by = gaps.some((g) => Math.abs(g - gaps[0]) > 1e-9) && commonStep(gaps);
      if (!by) return marks;
      return (a.to - a.from) / by > 20 ? `${marks}, ${fr ? "à l'échelle" : 'to scale'}`
        : fr ? `de ${at(a.from)} à ${at(a.to)}, gradué de ${at(by)} en ${at(by)} ; ${marks}` : `from ${at(a.from)} to ${at(a.to)}, a mark every ${at(by)}; ${marks}`;
    }
    if (a.den) return fr ? `de 0 à ${at(a.to)}, une graduation tous les ${at(a.step)}` : `from 0 to ${at(a.to)}, a mark every ${at(a.step)}`;
    return fr ? `de ${at(a.from)} à ${at(a.to)}, gradué de ${at(a.step)} en ${at(a.step)}` : `from ${at(a.from)} to ${at(a.to)}, a mark every ${at(a.step)}`;
  };
  const across = (a = m.x) => step('ax', `L'axe horizontal${label(a)} : ${range(a)}.`, `The horizontal axis${label(a)}: ${range(a)}.`);
  const upwards = (a = m.y) => step('ay', `L'axe vertical${label(a)} : ${range(a)}.`, `The vertical axis${label(a)}: ${range(a)}.`);
  const joined = (key) => step(key, 'Reliez les points par des segments.', 'Join the points with straight lines.');
  const dot = (key, x, y) => step(key, `En ${n(x)}, un point à la hauteur ${y}.`, `At ${n(x)}, a point at height ${y}.`);
  if (m.scale) step([], `L'échelle : ${m.scale}.`, `The scale: ${m.scale}.`);

  const SAY = {
    bars() {
      if (m.numeric) across(); else step('ax', `L'axe horizontal${label(m.x)} : marquez ${list(m.rows.map((r) => r.label))}.`, `The horizontal axis${label(m.x)}: mark ${list(m.rows.map((r) => r.label))}.`);
      upwards();
      m.rows.forEach((r, k) => (m.numeric ? step(`b:${k}`, `En ${r.label}, un bâton de hauteur ${onAxis(r.value, m.y)}.`, `At ${r.label}, a line of height ${onAxis(r.value, m.y)}.`)
        : step(`b:${k}`, `${r.label} : une barre de hauteur ${onAxis(r.value, m.y)}.`, `${r.label}: a bar of height ${onAxis(r.value, m.y)}.`)));
    },
    line() {
      if (m.numeric) across(); else step('ax', `L'axe horizontal${label(m.x)} : marquez ${list(m.rows.map((r) => r.label))}.`, `The horizontal axis${label(m.x)}: mark ${list(m.rows.map((r) => r.label))}.`);
      upwards();
      m.rows.forEach((r, k) => step(`b:${k}`, `En ${r.label}, un point à la hauteur ${onAxis(r.value, m.y)}.`, `At ${r.label}, a point at height ${onAxis(r.value, m.y)}.`));
      joined('join');
    },
    histogram() {
      across(); upwards(m.divided && !/densit/i.test(m.y.label) ? { ...m.y, label: `${fr ? 'la densité' : 'the density'} ${m.y.label}` } : m.y);
      m.rows.forEach((r, k) => {
        const h = m.divided ? `$\\frac{${plainTex(r.value, lang)}}{${tex(r.width, lang)}}$, ${near(r.height) ? (fr ? 'soit' : 'that is') : fr ? 'soit environ' : 'so about'} ${n(r.height)}` : r.value.md;
        const open = !r.open ? '' : fr ? ' (classe ouverte : même largeur que sa voisine)' : ' (open class: as wide as the one next to it)';
        step(`b:${k}`, `De ${n(r.a)} à ${n(r.b)}${open}, un rectangle de hauteur ${h}.`, `From ${n(r.a)} to ${n(r.b)}${open}, a rectangle of height ${h}.`);
      });
      if (m.has('polygon')) step('poly', `Le polygone : un point au milieu du haut de chaque rectangle, en ${list(m.rows.map((r) => n((r.a + r.b) / 2)))}, reliés par des segments.`, `The polygon: a point in the middle of the top of each rectangle, at ${list(m.rows.map((r) => n((r.a + r.b) / 2)))}, joined with straight lines.`);
    },
    cumulative() {
      across(); upwards();
      m.curves.forEach((c, i) => {
        if (m.curves.length > 1) step([], c.way > 0 ? 'La courbe croissante.' : 'La courbe décroissante, en pointillés.', c.way > 0 ? 'The rising curve.' : 'The falling curve, dashed.');
        c.points.forEach((p, k) => dot(`p:${i}:${k}`, p.x, level(p.y)));
        joined(`j:${i}`);
      });
      const median = m.median && `$Me ${near(m.median.x) ? '=' : '\\approx'} ${tex(m.median.x, lang)}$`;
      if (m.median) step('med', `La médiane : à la hauteur ${level(m.median.y)}, un trait pointillé jusqu'à la courbe, puis un autre vers le bas jusqu'à l'axe : ${median}.`, `The median: at height ${level(m.median.y)}, a dashed line to the curve, then another one down to the axis: ${median}.`);
    },
    cdf() {
      across(); upwards();
      const { rows } = m, last = rows.length - 1;
      step('s:-1', `Avant ${rows[0].label}, un trait sur l'axe, à la hauteur 0 ; rond vide en ${rows[0].label}.`, `Before ${rows[0].label}, a line on the axis, at height 0; an open circle at ${rows[0].label}.`);
      rows.forEach((r, k) => (k < last ? step(`s:${k}`, `De ${r.label} à ${rows[k + 1].label}, un trait horizontal à la hauteur ${onAxis(r.level, m.y)} ; rond plein en ${r.label}, rond vide en ${rows[k + 1].label}.`, `From ${r.label} to ${rows[k + 1].label}, a horizontal line at height ${onAxis(r.level, m.y)}; a filled circle at ${r.label}, an open circle at ${rows[k + 1].label}.`)
        : step(`s:${k}`, `À partir de ${r.label}, un trait horizontal à la hauteur ${r.level.md} ; rond plein en ${r.label}.`, `From ${r.label} on, a horizontal line at height ${r.level.md}; a filled circle at ${r.label}.`)));
    },
    curve() {
      across(); upwards();
      m.functions.forEach((fn, i) => {
        const many = m.functions.length > 1, dashed = i % 2 === 1;
        if (many) step([], `La courbe de ${named(fn.name)}${dashed ? ', en pointillés' : ''}.`, `The curve of ${named(fn.name)}${dashed ? ', dashed' : ''}.`);
        fn.pieces.forEach((p, k) => {
          const id = `c:${i}:${k}`, a = p.first.x, b = p.last.x;
          const X = (v) => (m.letters ? mark(m.x, v, lang) : n(v)), Y = (v) => (m.letters ? mark(m.y, v, lang) : n(v));
          const from = p.a === -Infinity && p.b === Infinity ? (fr ? 'Partout' : 'Everywhere') : p.a === -Infinity ? (fr ? `Avant ${X(b)}` : `Before ${X(b)}`) : p.b === Infinity ? (fr ? `À partir de ${X(a)}` : `From ${X(a)} on`) : fr ? `De ${X(a)} à ${X(b)}` : `From ${X(a)} to ${X(b)}`;
          if (p.zero) return step(id, `${from}, la courbe suit l'axe horizontal, à la hauteur 0.`, `${from}, the curve follows the horizontal axis, at height 0.`);
          if (p.flat) return step(id, `${from}, un trait horizontal à la hauteur ${p.md}.`, `${from}, a horizontal line at height ${p.md}.`);
          if (p.straight) return step(id, `De ${X(a)} à ${X(b)}, un segment : il part de la hauteur ${Y(p.first.y)} et arrive à la hauteur ${Y(p.last.y)}.`, `From ${X(a)} to ${X(b)}, a straight line: it starts at height ${Y(p.first.y)} and ends at height ${Y(p.last.y)}.`);
          const way = p.way === 'up' ? (fr ? 'qui monte' : 'that rises') : p.way === 'down' ? (fr ? 'qui descend' : 'that falls') : p.turn ? (p.turn.top ? (fr ? 'qui monte puis descend' : 'that rises, then falls') : fr ? 'qui descend puis remonte' : 'that falls, then rises') : '';
          const close = p.near === null ? '' : p.near === 0 ? (fr ? " et se rapproche de l'axe sans le toucher" : ' and gets closer to the axis without touching it') : fr ? ` et se rapproche de la hauteur ${Y(p.near)} sans l'atteindre` : ` and gets closer to height ${Y(p.near)} without reaching it`;
          const wall = (v) => (Math.abs(v) < 1e-9 ? (fr ? "l'axe vertical" : 'the vertical axis') : fr ? `la verticale en ${X(v)}` : `the vertical line at ${X(v)}`);
          const walls = [[p.opens, a], [p.ends, b]].filter((w) => w[0]).map(([s, v]) => (fr ? ` Contre ${wall(v)}, elle ${s > 0 ? 'monte' : 'descend'} sans fin, sans toucher.` : ` Against ${wall(v)}, it goes ${s > 0 ? 'up' : 'down'} for ever, without touching.`)).join('');
          if (m.letters && walls) return step(id, `${from}, une courbe ${way}${close}.${walls}`, `${from}, a curve ${way}${close}.${walls}`);
          if (m.letters) return step(id, `${from}, une courbe ${way} : elle part de la hauteur ${Y(p.first.y)}${close || ` et arrive à la hauteur ${Y(p.last.y)}`}.`, `${from}, a curve ${way}: it starts at height ${Y(p.first.y)}${close || ` and ends at height ${Y(p.last.y)}`}.`);
          p.marks.forEach((q, j) => {
            const top = p.turn && Math.abs(q.x - p.turn.x) < 1e-9;
            step(`q:${i}:${k}:${j}`, `En ${n(q.x)}, un point à la hauteur ${n(q.y)}${top ? (p.turn.top ? " : c'est le sommet" : " : c'est le point le plus bas") : ''}.`, `At ${n(q.x)}, a point at height ${n(q.y)}${top ? (p.turn.top ? ': it is the top' : ': it is the lowest point') : ''}.`);
          });
          return step(id, `Reliez ces points par une courbe ${way}${close}.${walls}`, `Join these points with a curve ${way}${close}.${walls}`);
        });
      });
      const X = (v) => (m.letters ? mark(m.x, v, lang) : n(v)), floor = m.drops.filter((d) => !d.y1 || !d.y2);
      if (floor.length) step('drop', `En ${list(floor.map((d) => X(d.x)))}, un trait vertical pointillé jusqu'à l'axe.`, `At ${list(floor.map((d) => X(d.x)))}, a dashed vertical line down to the axis.`);
      m.drops.filter((d) => d.y1 && d.y2).forEach((d) => step('drop', `En ${X(d.x)}, un trait vertical pointillé de la hauteur ${n(d.y1)} à la hauteur ${n(d.y2)}.`, `At ${X(d.x)}, a dashed vertical line from height ${n(d.y1)} to height ${n(d.y2)}.`));
      m.points.forEach((p, k) => step(`o:${k}`, `Marquez le point : en ${p[0].md}, à la hauteur ${p[1].md}.`, `Mark the point: at ${p[0].md}, height ${p[1].md}.`));
      straightLines();
      m.shades.forEach((s, k) => {
        const where = s.a === -Infinity ? (fr ? `jusqu'à ${n(s.b)}` : `up to ${n(s.b)}`) : s.b === Infinity ? (fr ? `à partir de ${n(s.a)}` : `from ${n(s.a)} on`) : fr ? `de ${n(s.a)} à ${n(s.b)}` : `from ${n(s.a)} to ${n(s.b)}`;
        step(`h:${k}`, `Hachurez la surface sous la courbe, ${where}${s.label ? ` : c'est ${s.label}` : ''}.`, `Shade the area under the curve, ${where}${s.label ? `: it is ${s.label}` : ''}.`);
      });
    },
    scatter() {
      across(); upwards();
      m.points.forEach((p, k) => step(`p:${k}`, `${p.label ? `${p.label} : en` : 'En'} ${p.x.md}, un point à la hauteur ${p.y.md}.`, `${p.label ? `${p.label}: at` : 'At'} ${p.x.md}, a point at height ${p.y.md}.`));
      if (m.mean) step('mean', `Le point moyen $G$ : en ${n(m.mean.x)}, à la hauteur ${n(m.mean.y)}.`, `The mean point $G$: at ${n(m.mean.x)}, height ${n(m.mean.y)}.`);
      straightLines();
    },
    tree() {
      const from = (node) => (node === m.root ? (fr ? 'De la racine' : 'From the root') : fr ? `De ${node.label}` : `From ${node.label}`);
      if (m.odds) {
        if (m.root.label) step(`n:${m.root.id}`, `À gauche, la racine : ${m.root.label}.`, `On the left, the root: ${m.root.label}.`);
        for (const node of byLevel(m)) {
          if (!node.children.length) continue;
          // the same name twice at this level: after what
          const twin = node !== m.root && m.nodes.some((x) => x !== node && x.children.length && x.label === node.label);
          const after = twin && node.parent && node.parent !== m.root ? (fr ? ` (après ${node.parent.label})` : ` (after ${node.parent.label})`) : '';
          const c = node.children, said = c.map((x) => (x.value ? `${x.label}, ${fr ? 'avec' : 'with'} ${x.value.md}` : x.label)).join(' ; ');
          step(c.map((x) => `n:${x.id}`), `${from(node)}${after}, ${c.length} ${c.length > 1 ? 'branches, de haut en bas' : 'branche'} : ${said}.`, `${from(node)}${after}, ${c.length} ${c.length > 1 ? 'branches, from top to bottom' : 'branch'}: ${said}.`);
        }
        m.nodes.filter((x) => x.end).forEach((x) => step(`z:${x.id}`, `Au bout de la branche ${x.end.path.join(', puis ')} : ${x.end.md}.`, `At the end of the branch ${x.end.path.join(', then ')}: ${x.end.md}.`));
        return;
      }
      const inside = (x) => x.lines.join(' ; ');
      const row = (depth) => (fr ? `Ligne ${depth}` : `Row ${depth}`), shift = m.root.label ? 1 : 0;
      step(m.root.children.length && !m.root.label ? m.root.children.map((x) => `n:${x.id}`) : `n:${m.root.id}`, `${row(1)}, ${m.root.label ? 'la racine' : 'de gauche à droite'} : ${m.root.label ? inside(m.root) : m.root.children.map(inside).join(', ')}.`, `${row(1)}, ${m.root.label ? 'the root' : 'from left to right'}: ${m.root.label ? inside(m.root) : m.root.children.map(inside).join(', ')}.`);
      for (const node of byLevel(m)) {
        if (!node.children.length || (node === m.root && !m.root.label)) continue;
        // the same name twice in a row: which one, from the left
        const own = node.short && byLevel(m).filter((x) => x.short === node.short).length === 1 ? node.short : node.label;
        const twins = byLevel(m).filter((x) => x.depth === node.depth && x.label === node.label), which = own === node.label && twins.length > 1 ? twins.indexOf(node) + 1 : 0;
        const under = `${row(node.depth + 1 + shift)}, ${which ? (fr ? `sous le ${which === 1 ? '1er' : `${which}e`} ${node.label}` : `under the ${which}${['th', 'st', 'nd', 'rd'][which % 10] && Math.floor(which / 10) !== 1 ? ['th', 'st', 'nd', 'rd'][which % 10] : 'th'} ${node.label}`) : fr ? `sous ${own}` : `under ${own}`}`;
        const c = node.children, said = c.map((x) => `${x.on ? (fr ? `branche ${x.on}, vers ` : `branch ${x.on}, to `) : ''}${inside(x)}`), long = said.some((s) => s.includes(' ; ') || s.includes(', '));
        step(c.map((x) => `n:${x.id}`), `${under}${c.length > 1 ? ', de gauche à droite' : ''} : ${said.join(long ? ' ; puis ' : ', ')}.`, `${under}${c.length > 1 ? ', from left to right' : ''}: ${said.join(long ? ' ; then ' : ', ')}.`);
      }
    },
    pie() {
      step('round', 'Un cercle, avec un premier trait du centre vers le haut.', 'A circle, with a first line from the centre to the top.');
      m.rows.forEach((r, k) => {
        const angle = n(r.share * 360, 1), share = n(r.share * 100, 1);
        step(`s:${k}`, `${k ? 'Ensuite' : "Dans le sens des aiguilles d'une montre"}, ${r.label} : un angle de ${angle} degrés, soit ${share} %.`, `${k ? 'Then' : 'Clockwise'}, ${r.label}: an angle of ${angle} degrees, which is ${share}%.`);
      });
    },
    box() {
      across();
      m.boxes.forEach((b, k) => {
        const [lo, q1, me, q3, hi] = b.five.map((v) => v.md), head = b.label ? `${b.label} : ` : '', on = (s) => (head ? `${head.replace(' :', fr ? ' :' : ':')}${s[0].toLowerCase()}${s.slice(1)}` : s);
        step(`b:${k}`, on(`Un rectangle de $Q_1$, ${q1}, à $Q_3$, ${q3}.`), on(`A rectangle from $Q_1$, ${q1}, to $Q_3$, ${q3}.`));
        step(`m:${k}`, `Dans le rectangle, un trait vertical à la médiane, ${me}.`, `In the rectangle, a vertical line at the median, ${me}.`);
        step(`w:${k}`, `À gauche, un trait de ${q1} jusqu'au minimum, ${lo} ; à droite, un trait de ${q3} jusqu'au maximum, ${hi}.`, `On the left, a line from ${q1} to the minimum, ${lo}; on the right, a line from ${q3} to the maximum, ${hi}.`);
      });
    },
    venn() {
      const { sets } = m, k = sets.length;
      step('omega', 'Un grand rectangle : $\\Omega$.', 'A large rectangle: $\\Omega$.');
      step(sets.map((_, i) => `c:${i}`), k === 1 ? `Dedans, un cercle : ${sets[0]}.` : k === 2 ? `Dedans, deux cercles qui se coupent : ${sets[0]} à gauche, ${sets[1]} à droite.` : `Dedans, trois cercles qui se coupent : ${sets[0]} en haut à gauche, ${sets[1]} en haut à droite, ${sets[2]} en bas.`,
        k === 1 ? `Inside, a circle: ${sets[0]}.` : k === 2 ? `Inside, two circles that overlap: ${sets[0]} on the left, ${sets[1]} on the right.` : `Inside, three circles that overlap: ${sets[0]} at the top left, ${sets[1]} at the top right, ${sets[2]} at the bottom.`);
      m.regions.forEach((r, i) => {
        const inside = sets.filter((_, j) => r.mask & (1 << j));
        const where = !inside.length ? (fr ? (k > 1 ? 'Hors des cercles' : 'Hors du cercle') : k > 1 ? 'Outside the circles' : 'Outside the circle')
          : inside.length === k && k > 1 ? (fr ? `Au milieu, dans ${k === 2 ? 'les deux cercles' : 'les trois cercles'}` : `In the middle, in ${k === 2 ? 'both circles' : 'all three circles'}`)
            : fr ? `Dans ${list(inside)} seulement` : `In ${list(inside)} only`;
        step(`r:${i}`, `${where} : ${r.value.md}.`, `${where}: ${r.value.md}.`);
      });
      if (m.shade) step('shade', `Hachurez ${m.shade.md}.`, `Shade ${m.shade.md}.`);
    },
    lp() {
      across(); upwards();
      const e = (v) => exact(v, lang), is = (name, v) => { const w = e(v); return `$${name} ${w.sign} ${w.tex}$`; };
      const [x, y] = m.names, at = (p) => `${is(x, p.x)}, ${is(y, p.y)}`;
      // (260/3 is placed at about 86,67)
      const about = (v) => (/\\frac/.test(e(v).tex) ? (fr ? `, environ ${n(v, 2)}` : `, about ${n(v, 2)}`) : ''), on = (p) => `${is(x, p.x)}${about(p.x)}, ${is(y, p.y)}${about(p.y)}`;
      m.limits.forEach((l, k) => {
        const [p, q] = l.points, zero = Math.abs(l.c) < 1e-9;
        const line = !l.b ? (fr ? `une droite verticale en ${e(l.c / l.a).md}${about(l.c / l.a)}` : `a vertical line at ${e(l.c / l.a).md}${about(l.c / l.a)}`) : !l.a ? (fr ? `une droite horizontale à la hauteur ${e(l.c / l.b).md}${about(l.c / l.b)}` : `a horizontal line at height ${e(l.c / l.b).md}${about(l.c / l.b)}`)
          : fr ? `la droite par le point ${on(p)} et le point ${on(q)}` : `the line through the point ${on(p)} and the point ${on(q)}`;
        const under = l.b ? l.b * l.way > 0 : l.a * l.way > 0;
        const side = !l.way ? (fr ? 'gardez la droite elle-même' : 'keep the line itself') : !l.b ? (fr ? `gardez la ${under ? 'gauche' : 'droite'}` : `keep the ${under ? 'left' : 'right'}`) : !l.a || zero ? (fr ? `gardez le ${under ? 'dessous' : 'dessus'}` : `keep the side ${under ? 'below' : 'above'}`)
          : (l.c * l.way > 0) ? (fr ? "gardez le côté de l'origine" : 'keep the side of the origin') : fr ? "gardez l'autre côté que l'origine" : 'keep the side away from the origin';
        // (the points have a name: they are placed first, and the line goes through them)
        const own = l.own.slice(0, 2).map((i) => m.points[i]), by = own.map((o, i) => `$${o.name}$${i ? ',' : fr ? ', de coordonnées' : ', with coordinates'} ${e(o.x).md} ${fr ? 'et' : 'and'} ${e(o.y).md}`);
        const put = own.length > 1 ? (fr ? `placez ${by.join(', et ')}, puis tracez la droite` : `place ${by.join(', and ')}, then draw the line`) : own.length && (!l.a || !l.b) ? (fr ? `placez ${by[0]}, puis ${line}` : `place ${by[0]}, then ${line}`) : line;
        const head = l.name ? `${l.name}${fr ? ' ' : ''}: ${l.md}` : l.md;
        step([`l:${k}`, ...l.own.map((i) => `a:${i}`)], `${head}${l.name ? ',' : ' :'} ${put} ; ${side}.`, `${head}${l.name ? ',' : ':'} ${put}; ${side}.`);
      });
      if (m.empty) { step([], "Aucun point ne vérifie toutes les contraintes : le domaine admissible est vide.", 'No point meets all the constraints: there is no feasible region.'); return; }
      step(['zone', ...m.vertices.map((_, k) => `v:${k}`)], `Hachurez le domaine admissible${m.endless ? " (il n'est pas borné)" : ''}. ${m.vertices.length > 1 ? 'Ses sommets' : 'Son sommet'} : ${m.vertices.map((v, k) => `$${v.name}$${k ? '' : ', de coordonnées'}${k ? ',' : ''} ${e(v.x).md} et ${e(v.y).md}`).join(' ; ')}.`,
        `Shade the feasible region${m.endless ? ' (it has no end)' : ''}. Its ${m.vertices.length > 1 ? 'vertices' : 'vertex'}: ${m.vertices.map((v, k) => `$${v.name}$${k ? ',' : ', with coordinates'} ${e(v.x).md} and ${e(v.y).md}`).join('; ')}.`);
      if (m.level) {
        const [p, q] = m.level.points, dx = m.goal.a * m.goal.way, dy = m.goal.b * m.goal.way, up = m.goal.way > 0;
        const to = [dx && (dx > 0 ? (fr ? 'la droite' : 'the right') : fr ? 'la gauche' : 'the left'), dy && (dy > 0 ? (fr ? 'le haut' : 'the top') : fr ? 'le bas' : 'the bottom')].filter(Boolean).join(fr ? ' et vers ' : ' and towards ');
        step('level', `En petits points, la droite de niveau ${is(m.goal.name, m.level.z)}, par le point ${on(p)} et le point ${on(q)} ; une flèche vers ${to} : $${m.goal.name}$ ${up ? 'augmente' : 'diminue'} de ce côté.`,
          `Dotted, the level line ${is(m.goal.name, m.level.z)}, through the point ${on(p)} and the point ${on(q)}; an arrow towards ${to}: $${m.goal.name}$ ${up ? 'grows' : 'falls'} on that side.`);
      }
      if (m.path) {
        const z = (v) => m.goal && e(tidy(m.goal.a * v.x + m.goal.b * v.y + m.goal.c)).md, legs = m.path.slice(1).map((v, k) => [m.vertices[m.path[k]], m.vertices[v]]);
        step('path', `Le chemin du simplexe, en gras, avec une flèche sur chaque côté : ${legs.map(([a, b]) => `de $${a.name}$ à $${b.name}$`).join(', puis ')}.${m.goal ? ` $${m.goal.name}$ vaut ${m.path.map((v) => z(m.vertices[v])).join(', puis ')}.` : ''}`,
          `The path of the simplex, bold, with an arrow on each side: ${legs.map(([a, b]) => `from $${a.name}$ to $${b.name}$`).join(', then ')}.${m.goal ? ` $${m.goal.name}$ is ${m.path.map((v) => z(m.vertices[v])).join(', then ')}.` : ''}`);
      }
      if (m.runs) step([], `$${m.goal.name}$ peut ${m.goal.way > 0 ? 'augmenter' : 'diminuer'} sans fin : il n'y a pas d'optimum.`, `$${m.goal.name}$ can ${m.goal.way > 0 ? 'grow' : 'fall'} without end: there is no optimum.`);
      if (m.best) {
        const { at: tops, z, points } = m.best, best = is(m.goal.name, z), value = `$${m.goal.name} = ${m.goal.md} ${e(z).sign} ${e(z).tex}$`;
        if (points.length === 2 && Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y) > 1e-9) step('goal', `En pointillés, la droite ${value}, par le point ${on(points[0])} et le point ${on(points[1])}.`, `Dashed, the line ${value}, through the point ${on(points[0])} and the point ${on(points[1])}.`);
        const v = tops[0];
        step('best', tops.length > 1 ? `Elle touche le domaine sur tout le segment $${tops.map((t) => t.name).join('')}$ : tous ses points sont optimaux, ${best}.` : `L'optimum est le sommet $${v.name}$ : ${at(v)}, ${best}.`,
          tops.length > 1 ? `It touches the region along the whole segment $${tops.map((t) => t.name).join('')}$: all its points are optimal, ${best}.` : `The optimum is the vertex $${v.name}$: ${at(v)}, ${best}.`);
      }
    },
    automaton() {
      const col = columns(m), name = (k) => m.nodes[k].label, one = m.nodes.length === 1, down = m.down;
      const line = (c, last) => (c.length > 1 ? `${list(c.map(name))}, ${last}` : name(c[0]));
      if (one) step('n:0', `1 rond, l'état ${name(0)}.`, `1 circle, the state ${name(0)}.`);
      else step(m.nodes.map((_, k) => `n:${k}`), `${m.nodes.length} ronds, un par état, ${down ? 'de haut en bas' : 'de gauche à droite'} : ${col.map((c) => line(c, down ? 'côte à côte' : "l'un sous l'autre")).join(' ; puis ')}.`,
        `${m.nodes.length} circles, one for each state, from ${down ? 'top to bottom' : 'left to right'}: ${col.map((c) => line(c, down ? 'side by side' : 'one below the other')).join(' ; then ')}.`);
      const first = m.initial, last = m.finals;
      if (first.length) step(first.map((k) => `i:${k}`), `Une petite flèche qui ne part d'aucun rond entre dans ${list(first.map(name))} : ${first.length > 1 ? 'les états initiaux' : "l'état initial"}.`, `A short arrow that comes from no circle goes into ${list(first.map(name))}: the initial state${first.length > 1 ? 's' : ''}.`);
      if (last.length) step(last.map((k) => `z:${k}`), `Un deuxième cercle à l'intérieur de ${list(last.map(name))} : ${last.length > 1 ? 'les états finaux' : "l'état final"}.`, `A second circle inside ${list(last.map(name))}: the final state${last.length > 1 ? 's' : ''}.`);
      SAY.network(true);
    },
    network(arrows = false) {
      // ("t1, t4": one circle, not two)
      const col = columns(m), name = (k) => (m.nodes[k].sign ? `${/,/.test(m.nodes[k].short) ? (fr ? 'le rond ' : 'the circle ') : ''}${m.nodes[k].short}` : m.nodes[k].label);
      const full = (k) => (m.nodes[k].sign ? `${name(k)} (${fr ? 'opérateur' : 'operator'} ${m.nodes[k].sign})` : m.nodes[k].label);
      const line = (c, last) => (c.length > 1 ? `${list(c.map(full))}, ${last}` : full(c[0])), { down } = m;
      const signs = !m.nodes.some((o) => o.sign) ? '' : fr ? ', le signe dans le rond et le nom à côté' : ', the sign inside the circle and the name next to it';
      if (!arrows) step(m.nodes.map((_, k) => `n:${k}`), `${m.nodes.length} ronds, ${down ? 'de haut en bas' : 'de gauche à droite'}${signs} : ${col.map((c) => line(c, down ? 'côte à côte' : "l'un sous l'autre")).join(' ; puis ')}.`,
        `${m.nodes.length} circles, from ${down ? 'top to bottom' : 'left to right'}${signs}: ${col.map((c) => line(c, down ? 'side by side' : 'one below the other')).join(' ; then ')}.`);
      // an arrow that carries a full stop or a comma: told as a character, or it would be taken for a pause
      const told = (text) => text.replace(/(^|, )(`?)([.,])\2(?=, |$)/g, (_, pre, q, c) => `${pre}${fr ? `le caractère ${c === '.' ? 'point' : 'virgule'}` : `the character ${c === '.' ? 'dot' : 'comma'}`}`);
      const two = m.markNames || (fr ? ['au plus tôt', 'au plus tard'] : ['earliest', 'latest']);
      col.flat().forEach((k) => {
        const { marks } = m.nodes[k];
        if (!marks.length) return;
        const said = marks.length > 1 ? marks.map((t, i) => (two[i] ? `${two[i]} ${t}` : t)).join(', ') : `${m.markNames ? `${m.markNames[0]} ` : ''}${marks[0]}`;
        step(`k:${k}`, `Dans le rond ${name(k)} : ${said}.`, `In circle ${name(k)}: ${said}.`);
      });
      m.edges.forEach((e, k) => {
        const task = /^\$?([^$()]+?)\s*\((-?[\d.,{}/]+)\)\$?$/.exec(e.label), value = task && (fr ? task[2] : task[2]).replace(/[{}]/g, ''), word = task && named(task[1]);
        const above = task ? (fr ? ` : ${word}, et ${value} entre parenthèses` : `: ${word}, and ${value} in brackets`) : e.label ? (fr ? ` : ${told(e.label)}` : `: ${told(e.label)}`) : '';
        // (two arrows between the same circles: the second one is told as such)
        const plain = !e.arrow || e.both, twins = m.edges.slice(0, k).filter((o) => plain === (!o.arrow || o.both) && ((o.from === e.from && o.to === e.to) || (plain && o.from === e.to && o.to === e.from))).length;
        const nth = (first, second, other) => (!twins ? first : twins === 1 ? second : other);
        if (e.from === e.to) step(`e:${k}`, `Une boucle sur ${name(e.from)}${above}.`, `A loop on ${name(e.from)}${above}.`);
        else if (e.arrow && !e.both) step(`e:${k}`, `${nth('Flèche', 'Une deuxième flèche', 'Encore une flèche')} ${e.dummy ? 'en pointillés, ' : ''}de ${name(e.from)} vers ${name(e.to)}${above}.`.replace(' de le ', ' du '), `${e.dummy ? nth('Dashed arrow', 'A second arrow, dashed,', 'Another arrow, dashed,') : nth('Arrow', 'A second arrow', 'Another arrow')} from ${name(e.from)} to ${name(e.to)}${above}.`);
        else step(`e:${k}`, `${nth('Un trait', 'Un deuxième trait', 'Encore un trait')}${e.both ? ' à deux flèches' : ''} entre ${name(e.from)} et ${name(e.to)}${above}.`, `${nth('A line', 'A second line', 'Another line')}${e.both ? ' with two arrows' : ''} between ${name(e.from)} and ${name(e.to)}${above}.`);
      });
      const edges = m.paths.filter((p) => p.several), whole = m.paths.filter((p) => !p.several), key = (p) => p.used.map((e) => `f:${m.edges.indexOf(e)}`);
      whole.forEach((p) => step(key(p), `En gras, le chemin ${p.stops.map(name).join(', ')}.`, `In bold, the path ${p.stops.map(name).join(', ')}.`));
      const way = (p) => (p.stops.length > 2 ? p.stops.map(name).join(', ') : fr ? `de ${name(p.stops[0])} à ${name(p.stops[1])}` : `from ${name(p.stops[0])} to ${name(p.stops[1])}`);
      if (edges.length) step(edges.flatMap(key), `En gras : ${edges.map(way).join(' ; ')}.`, `In bold: ${edges.map(way).join('; ')}.`);
    },
    gantt() {
      const a = { ...m.x, label: '' };
      step('ax', `L'axe du temps${label(m.x)} : ${range(a)}.`, `The time axis${label(m.x)}: ${range(a)}.`);
      if (m.one) {
        [...m.bars].sort((p, q) => p.a.v - q.a.v).forEach((b) => step(`b:${m.bars.indexOf(b)}`, `De ${b.a.md} à ${b.b.md} : ${b.label}.`, `From ${b.a.md} to ${b.b.md}: ${b.label}.`));
      } else {
        m.rows.forEach((r, k) => {
          const mine = m.bars.filter((b) => b.row === k);
          step(mine.map((b) => `b:${m.bars.indexOf(b)}`), `Ligne ${r.label} : une barre ${mine.map((b) => `de ${b.a.md} à ${b.b.md}`).join(', puis ')}.`, `Row ${r.label}: a bar ${mine.map((b) => `from ${b.a.md} to ${b.b.md}`).join(', then ')}.`);
        });
      }
      const hot = m.bars.filter((b) => b.critical);
      if (hot.length) step(hot.map((b) => `x:${m.bars.indexOf(b)}`), `Hachurez les tâches critiques : ${list(hot.map((b) => b.label))}.`, `Shade the critical tasks: ${list(hot.map((b) => b.label))}.`);
    },
    timing() {
      const { message } = m, bits = [...message].join(', ');
      if (message) step('ax', `Le temps, de gauche à droite : ${m.length} bits de même largeur, séparés par des traits verticaux pointillés. Au-dessus, les bits : ${bits}.`, `Time, from left to right: ${m.length} bits of the same width, separated by dashed vertical lines. Above, the bits: ${bits}.`);
      else step('ax', `Le temps, de gauche à droite : ${m.length} périodes de même largeur, séparées par des traits verticaux pointillés.`, `Time, from left to right: ${m.length} periods of the same width, separated by dashed vertical lines.`);
      m.signals.forEach((s, k) => {
        const level = (b) => (b === null ? (fr ? 'indéterminé' : 'unknown') : !s.volts || !b ? `${b}` : b > 0 ? '$+V$' : '$-V$');
        const runs = [], two = s.half && s.volts;
        s.bits.forEach((b) => { const l = runs[runs.length - 1]; if (l && l.b === b) l.n++; else runs.push({ b, n: 1 }); });
        const unit = message ? (fr ? ['bit', 'bits'] : ['bit', 'bits']) : fr ? ['période', 'périodes'] : ['period', 'periods'], half = message ? (fr ? ['demi-bit', 'demi-bits'] : ['half bit', 'half bits']) : fr ? ['demi-période', 'demi-périodes'] : ['half period', 'half periods'], of = s.half ? half : unit;
        if (two) {
          // the two halves of each bit
          const pairs = Array.from({ length: m.length }, (_, i) => [s.bits[2 * i], s.bits[2 * i + 1]]), shape = (p) => p.join(), swing = pairs.every((p) => p[0] && p[1] === -p[0]);
          const by = (b) => pairs.filter((_, i) => message[i] === b), one = (b) => new Set(by(b).map(shape)).size === 1, rule = message && one('0') && one('1');
          const way = (p) => (p[1] > p[0] ? (fr ? 'monte' : 'rises') : fr ? 'descend' : 'falls');
          const words = (p) => (p[0] === p[1] ? `${level(p[0])} ${fr ? 'pendant tout le bit' : 'for the whole bit'}` : fr ? `${level(p[0])} puis, au milieu du bit, ${level(p[1])}` : `${level(p[0])} then, in the middle of the bit, ${level(p[1])}`);
          if (swing) {
            const again = pairs.some((p, i) => i && shape(p) === shape(pairs[i - 1])), order = pairs.map(way).join(', ');
            step(`s:${k}`, `${s.label}, entre $+V$ et $-V$ : le trait change de niveau au milieu de chaque bit${rule ? ` ; il ${way(by('1')[0])} pour un 1, il ${way(by('0')[0])} pour un 0` : ''}. Bit par bit : ${order}.${again ? ' Entre deux bits qui vont dans le même sens, un trait vertical ramène au niveau de départ.' : ''}`,
              `${s.label}, between $+V$ and $-V$: the line changes level in the middle of each bit${rule ? ` ; it ${way(by('1')[0])} for a 1, it ${way(by('0')[0])} for a 0` : ''}. Bit by bit: ${order}.${again ? ' Between two bits that go the same way, a vertical line comes back to the starting level.' : ''}`);
          } else if (rule) step(`s:${k}`, `${s.label} : pour chaque 1, ${words(by('1')[0])} ; pour chaque 0, ${words(by('0')[0])}.`, `${s.label}: for each 1, ${words(by('1')[0])} ; for each 0, ${words(by('0')[0])}.`);
          else step(`s:${k}`, `${s.label}, bit par bit : ${pairs.map(words).join(' ; ')}.`, `${s.label}, bit by bit: ${pairs.map(words).join(' ; ')}.`);
          return;
        }
        const said = runs.map((r, i) => `${level(r.b)} ${fr ? 'pendant' : 'for'} ${r.n}${i ? '' : ` ${of[r.n > 1 ? 1 : 0]}`}`).join(fr ? ', puis ' : ', then ');
        const regular = !s.volts && runs.length > 3 && runs.every((r) => r.n === runs[0].n && r.b !== null), every = fr ? (runs[0].n > 1 ? `tous les ${runs[0].n} ${of[1]}`.replace(/^tous (?=.*période)/, 'toutes ') : `à chaque ${of[0]}`) : runs[0].n > 1 ? `every ${runs[0].n} ${of[1]}` : `at each ${of[0]}`;
        step(`s:${k}`, `${s.label} : ${regular ? `il part de ${runs[0].b} et change ${every}` : said}.`, `${s.label}: ${regular ? `it starts at ${runs[0].b} and changes ${every}` : said}.`);
      });
    },
    circuit() {
      step(m.inputs.map((_, k) => `i:${k}`), `À gauche, ${m.inputs.length > 1 ? `${m.inputs.length} entrées, l'une sous l'autre` : 'une entrée'} : ${list(m.inputs.map((i) => i.label))}.`, `On the left, ${m.inputs.length > 1 ? `${m.inputs.length} inputs, one below the other` : 'one input'}: ${list(m.inputs.map((i) => i.label))}.`);
      const G = fr ? { and: 'ET', or: 'OU', not: 'NON', nand: 'NON-ET', nor: 'NON-OU', xor: 'OU exclusif', xnor: 'NON-OU exclusif' } : { and: 'AND', or: 'OR', not: 'NOT', nand: 'NAND', nor: 'NOR', xor: 'XOR', xnor: 'XNOR' };
      const of = (f) => (f.input !== undefined ? m.inputs[f.input].label : fr ? `la sortie de la porte ${f.gate + 1}` : `the output of gate ${f.gate + 1}`);
      m.gates.forEach((g, k) => step(`g:${k}`, `Porte ${k + 1}, une porte ${G[g.type]} : ${g.from.length > 1 ? 'ses entrées sont' : 'son entrée est'} ${list(g.from.map(of))}.`, `Gate ${k + 1}, ${/^[AOX]/.test(G[g.type]) ? 'an' : 'a'} ${G[g.type]} gate: its ${g.from.length > 1 ? 'inputs are' : 'input is'} ${list(g.from.map(of))}.`));
      m.outputs.forEach((o, k) => step(`o:${k}`, `La sortie ${o.label} : ${of(o.from)}.`, `The output ${o.label}: ${of(o.from)}.`));
    },
  };
  function straightLines() {
    m.lines.forEach((l, k) => {
      if (l.at !== undefined) step(`d:${k}`, `En pointillés, la droite verticale ${l.md}.`, `Dashed, the vertical line ${l.md}.`);
      else if (!l.slope) step(`d:${k}`, `En pointillés, la droite horizontale ${l.md}.`, `Dashed, the horizontal line ${l.md}.`);
      else { const [a, b] = lineEnds(l, m); step(`d:${k}`, `La droite ${l.md} : en ${n(a.x)}, elle est à la hauteur ${n(a.y)} ; en ${n(b.x)}, à la hauteur ${n(b.y)}.`, `The line ${l.md}: at ${n(a.x)} it is at height ${n(a.y)}; at ${n(b.x)}, at height ${n(b.y)}.`); }
    });
  }
  function level(v) { return m.percent ? `${n(v * 100)}${fr ? ' %' : '%'}` : n(v); }
  SAY[m.kind]();
  return steps;
}

const plainTex = (x, lang) => (x.percent ? tex(tidy(x.v * 100), lang) : x.d ? `${x.n}/${x.d}` : tex(x.v, lang));

/** The nodes of a tree, a level after the other. */
export function byLevel(m) {
  const out = [m.root];
  for (let k = 0; k < out.length; k++) out.push(...out[k].children);
  return out;
}

/** Where a straight line enters and leaves the frame, on graduations when it can be. */
export function lineEnds(l, m) {
  const inside = m.x.ticks.filter((t) => { const y = l.f(t); return y >= m.y.from - 1e-9 && y <= m.y.to + 1e-9; });
  const ends = inside.length > 1 ? [inside[0], inside[inside.length - 1]] : [m.x.from, m.x.to];
  return ends.map((x) => ({ x, y: tidy(l.f(x)) }));
}

/**
 * The nodes of a network in columns, from left to right: after everything that leads to it, or, when it
 * goes round in circles or has no arrows, as far as it is from the first one. Each column from top to bottom.
 */
export function columns(m) {
  if (m.columns) return m.columns;
  const n = m.nodes.length, out = Array.from({ length: n }, () => []), arrows = m.edges.every((e) => e.arrow && !e.both), into = new Array(n).fill(0);
  for (const e of m.edges) { if (e.from === e.to) continue; out[e.from].push(e.to); into[e.to]++; if (!e.arrow || e.both) { out[e.to].push(e.from); } }
  let depth = new Array(n).fill(0);
  const left = [...into], order = [];
  if (arrows) {
    const ready = left.map((c, k) => (c ? -1 : k)).filter((k) => k >= 0);
    while (ready.length) { const k = ready.shift(); order.push(k); for (const t of out[k]) { depth[t] = Math.max(depth[t], depth[k] + 1); if (!--left[t]) ready.push(t); } }
  }
  // the graph of an expression: each circle below all those that use it, the left operand on the left
  const tops = m.nodes.some((k) => k.sign);
  if (order.length === n && Math.max(...depth) > 3 && !tops && !m.nodes.some((k) => k.marks.length)) {
    // (one long row: as near to the start as each one is, when no arrow then goes back)
    const close = into.map((c) => (c ? -1 : 0)), queue = close.flatMap((d, k) => (d ? [] : [k]));
    while (queue.length) { const k = queue.shift(); for (const t of out[k]) if (close[t] < 0) { close[t] = close[k] + 1; queue.push(t); } }
    if (m.edges.every((e) => close[e.to] >= close[e.from])) depth = close;
  }
  if (order.length < n || m.initial) {
    depth = new Array(n).fill(-1);
    const start = m.initial && m.initial.length ? m.initial : [arrows ? Math.max(0, into.indexOf(0)) : 0];
    for (let s = start, first = true; s[0] >= 0; s = [depth.indexOf(-1)], first = false) {
      const at = first ? 0 : Math.max(0, ...depth);
      for (const k of s) depth[k] = at;
      const queue = [...s];
      while (queue.length) { const k = queue.shift(); for (const t of out[k]) if (depth[t] < 0) { depth[t] = depth[k] + 1; queue.push(t); } }
    }
  }
  const col = Array.from({ length: Math.max(...depth) + 1 }, () => []);
  depth.forEach((d, k) => col[d].push(k));
  // fewer crossings: each node near the ones it is linked to in the columns before, then after
  const place = new Map();
  const settle = () => col.forEach((c) => c.forEach((k, i) => place.set(k, (i + 0.5) / c.length)));
  settle();
  const near_ = (k, side) => { const list = m.edges.flatMap((e) => (e.from === k ? [e.to] : e.to === k ? [e.from] : [])).filter((t) => t !== k && (side ? depth[t] < depth[k] : depth[t] > depth[k])); return list.length ? list.reduce((s, t) => s + place.get(t), 0) / list.length : place.get(k); };
  if (tops) {
    const rank = new Map(), visit = (k) => { if (rank.has(k)) return; rank.set(k, rank.size); out[k].forEach(visit); };
    into.forEach((c, k) => { if (!c) visit(k); });
    m.nodes.forEach((_, k) => visit(k));
    col.forEach((c) => c.sort((a, b) => rank.get(a) - rank.get(b)));
  } else for (let round = 0; round < 6; round++) { for (const c of round % 2 ? [...col].reverse() : col) { const goal = new Map(c.map((k) => [k, near_(k, round % 2 === 0)])); c.sort((a, b) => goal.get(a) - goal.get(b) || a - b); settle(); } }
  // (more states in a row than a sheet or a phone is wide: from top to bottom; long names on the lines too)
  const long = (s) => s.replace(/\\[A-Za-z]+|[${}]/g, '').length * 6.3, gap = (i) => Math.max(38, ...m.edges.filter((e) => Math.min(depth[e.from], depth[e.to]) === i && Math.abs(depth[e.from] - depth[e.to]) === 1).map((e) => long(e.label) + 26));
  m.down = tops ? true : m.kind === 'automaton' ? col.length > 6 : col.reduce((sum, _, i) => sum + 38 + (i ? gap(i - 1) : 0), 0) > 450;
  return (m.columns = col.filter((c) => c.length));
}
