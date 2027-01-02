// A grammar or an automaton typed without formula marks: E → TE' | ε, Premier(E) = {(, id},
// δ(q0, a) = q1, ε-fermeture({0}) = {0, 1, 3}, I0 = {S' → .S, S → .CC}, q0 --a--> q1, the stack $E'T.
// The screen shows it as it is typed; for the voice it is rewritten here as the formula (or the code) it
// stands for, so that it is said like the same thing between dollars. What isn't sure is left as it is.
// Pure functions, no DOM.

import { ACTING } from './signs.js';
import { markNamed, TERMINAL_WORD as WORD } from './grammarnames.js';

/** The end marker "\$" while a line is read: one character, a symbol like the others. */
const MARK = '\uE0F3';
/** In front of a character that stands for a formula or a piece of code put aside. */
const ASIDE = '\uE0F4';
const FIRST = 0xE100;

/* ─────────────────────────────── symbols ─────────────────────────────── */

const LETTERS = { 'ε': 'varepsilon', 'ϵ': 'varepsilon', 'λ': 'lambda', 'Λ': 'Lambda', 'α': 'alpha', 'β': 'beta', 'γ': 'gamma', 'ω': 'omega', 'Σ': 'Sigma', 'Γ': 'Gamma', '∅': 'emptyset', '⊥': 'bot' };
const QUOTED = /(?:'(?=[^'\s]{1,12}')|"(?=[^"\s]{1,12}")|‘(?=[^’\s]{1,12}’)|’(?=[^’\s]{1,12}’)|“(?=[^”\s]{1,12}”)|«[ \u00a0]?(?=[^»\s]{1,12}[ \u00a0]?»))([^'"’”»\s]+)(?:['"’”]|[ \u00a0]?»)/y;
const OPERATOR = /(?::=|<=|>=|<>|==|!=|->|=>|&&|\|\||\+\+|--|\*\*|[()[\]+\-−*/=<>!?;:&%#@~{}.])/y;
const at = (re, s, i) => { re.lastIndex = i; return re.exec(s); };
const skip = (s, i) => { while (s[i] === ' ' || s[i] === '\u00a0' || s[i] === '\t') i++; return i; };
const sign = (c) => `\\text{${c.replace('−', '-').replace(/[&%#{}]/g, '\\$&')}}`;

/** A run of letters: \text{id}, a word of its own (Expr, chiffre), or symbols side by side (TE, aSb, abb). */
function lettersOf(run) {
  if (WORD.test(run)) return [`\\text{${run}}`, 'terminal'];
  if (/^[A-Z][a-zà-ÿ]{2,}$/.test(run) && !/^[A-Z][a-d]+$/.test(run)) return [`\\text{${run}}`, 'word'];
  if (/^[a-zà-ÿ]{3,}$/.test(run) && !/^(?:[a-d]+|(.)\1+)$/.test(run)) return [`\\text{${run}}`, 'word'];
  return /^[A-Za-z]+$/.test(run) ? [run, 'letters'] : null;
}

/** The symbol typed at s[i], as TeX: { tex, end, kind }. Null for what is not a symbol. */
function symbolAt(s, i, rule) {
  const c = s[i];
  if (c === MARK || c === '$') return { tex: '\\$', end: i + 1, kind: 'sign' };
  if (LETTERS[c]) return { tex: `\\${LETTERS[c]} `, end: i + 1, kind: 'letters' };
  let m;
  if (!/[\p{L}\p{N}'’]/u.test(s[i - 1] || ' ') && (m = at(QUOTED, s, i))) {
    const inside = /^[\p{L}]+$/u.test(m[1]) ? `\\text{${m[1]}}` : symbols(m[1]);
    return inside ? { tex: inside, end: i + m[0].length, kind: 'sign' } : null;
  }
  if ((m = at(/([A-Za-zÀ-ÿ]+)(\d*)((?:_\{\w{1,4}\}|_\w)?)(['’′]*)/y, s, i))) {
    const run = lettersOf(m[1]);
    return run && { tex: `${run[0]}${m[2]}${m[3]}${"'".repeat(m[4].length)}`, end: i + m[0].length, kind: run[1] };
  }
  if ((m = at(/\d+/y, s, i))) return { tex: m[0], end: i + m[0].length, kind: 'letters' };
  if ((m = at(/[₀-₉]+/y, s, i))) return { tex: `_{${m[0].replace(/./g, (d) => d.charCodeAt(0) - 0x2080)}}`, end: i + m[0].length, kind: 'letters' };
  if ((m = at(/…|\.{3}/y, s, i))) return { tex: '\\dots ', end: i + m[0].length, kind: 'letters' };
  if ((m = at(/\^(?:\{([\w*+-]{1,6})\}|([\w*+]))/y, s, i))) return { tex: `^{${m[1] || m[2]}}`, end: i + m[0].length, kind: 'letters' };
  if (rule && /[.•·∙]/.test(c)) return { tex: '\\bullet ', end: i + 1, kind: 'sign' };
  if (rule && (m = at(/\|(?!\|)/y, s, i))) return { tex: ' \\mid ', end: i + 1, kind: 'sign' };
  if (/[→⟶]/.test(c)) return null;
  if ((m = at(OPERATOR, s, i))) return { tex: sign(m[0]), end: i + m[0].length, kind: 'sign' };
  return null;
}

/** The symbols of s from i up to a comma or `close` (up to the end without `close`), a rule's comma being one of them. */
function symbolsAt(s, i, { close = '', rule = false } = {}) {
  let tex = '', depth = 0, before = '', n = 0;
  for (; ;) {
    const from = i;
    i = skip(s, i);
    const c = s[i], gap = i > from;
    if (c === undefined) return close ? null : { tex, end: i, n };
    if (close && !depth && c === close) return { tex, end: i, n };
    if (c === ',') {
      // {L → L.,S, S → (L.)}: a comma ends the rule when another one follows
      if (!rule || (!depth && (/^,\s*(?:[A-Z][\w']*\s*(?:→|->)|\[|…|\.{3})/.test(s.slice(i, i + 24)) || new RegExp(`^,\\s*\\${close || ','}`).test(s.slice(i, i + 4))))) {
        return close ? { tex, end: i, n } : null;
      }
      tex += ' \\text{,}'; i++; n++; before = 'sign';
      continue;
    }
    // (inside M[…] and {…} a round bracket is a sign like the others)
    if (close === ')') { if (c === '(') depth++; else if (c === ')') depth--; }
    if (close === '}' && c === '{') return null;
    const x = symbolAt(s, i, rule);
    if (!x) return null;
    // "les états finaux" is a sentence
    if (gap && (x.kind === 'word' || before === 'word') && !(x.kind === 'sign' || before === 'sign' || before === '')) return null;
    tex += (gap && tex ? ' ' : '') + x.tex;
    i = x.end; before = x.kind; n++;
  }
}

/** A whole string of symbols as TeX, or null. */
function symbols(s, rule) {
  const x = symbolsAt(s, 0, { rule });
  return x && x.n ? x.tex : null;
}

/* ─────────────────────────────── sets and calls ─────────────────────────────── */

const CLOSURES = /(ε|ϵ|epsilon|e)\s?[-–‑]\s?(fermetures?|ferm|f|closure|cl[ôo]ture)(\s?)(?=\()/iy;
const NAMED = /(δ|Δ)(\*?)('?)(\s?)(?=\()|(D?tran|trans|transition|transiter|move|action|goto|successeur|table|fermeture|closure|prem|premiers?|suiv|suivants?|first|follow|nullable|annulable|firstpos|lastpos|followpos)(\s?)(?=[([])|([MTD])()(?=\[)/iy;
// (these take a state and a symbol)
const TWO = /^(?:D?tran|trans|transition|transiter|move|action|goto|successeur|table|M|T|D)$/i;
const RULE = /([A-Z][a-z]*\d*['’′]*)\s*(?:→|->|⟶)\s*/y;
const primes = (name) => name.replace(/[’′]/g, "'");

/** X → α.β at s[i], up to a comma followed by another rule, or `close`. */
function ruleAt(s, i, close) {
  const m = at(RULE, s, i);
  if (!m) return null;
  const right = symbolsAt(s, i + m[0].length, { close, rule: true });
  const left = right && symbols(primes(m[1]));
  return left && right.n ? { tex: `${left} \\to ${right.tex}`, end: right.end, strong: true } : null;
}

/** [A → α.β, a/b] */
function itemAt(s, i) {
  if (s[i] !== '[') return null;
  const from = skip(s, i + 1), m = at(RULE, s, from);
  if (!m) return null;
  let end = s.indexOf(']', from);
  // [S → a., ]]: the bracket itself may be what follows
  if (end > 0 && s[end + 1] === ']' && /,\s*$/.test(s.slice(from, end))) end++;
  if (end < 0) return null;
  const inside = s.slice(from + m[0].length, end), cut = inside.lastIndexOf(',');
  const next = cut < 0 ? '' : inside.slice(cut + 1).trim() || ',';
  const ahead = cut >= 0 && !/^[A-Z]/.test(next) && next.length <= 14;
  const right = symbols((ahead ? inside.slice(0, cut) : inside).trim(), true), left = symbols(primes(m[1]));
  const what = ahead ? next.split(/\/(?=.)/).map((t) => symbols(t.trim())) : [];
  if (!left || !right || what.includes(null)) return null;
  return { tex: `[${left} \\to ${right}${what.length ? `, ${what.join('/')}` : ''}]`, end: end + 1, strong: true };
}

/** What stands between two commas of a set or of a call. */
function elementAt(s, i, close) {
  i = skip(s, i);
  const next = s[skip(s, i + 1)];
  // a sign alone: Suivant(E) = {$, )}, M[F, (], {;, }}
  if (/[()[\]{},]/.test(s[i]) && (next === ',' || next === close)) return { tex: sign(s[i]), end: i + 1, strong: true };
  const whole = callAt(s, i) || setAt(s, i) || itemAt(s, i) || pairAt(s, i) || ruleAt(s, i, close);
  if (whole) {
    const after = s[skip(s, whole.end)];
    if (after === ',' || after === close) return whole;
  }
  const x = symbolsAt(s, i, { close });
  return x && x.n ? { tex: x.tex, end: x.end, strong: x.n === 1 && /^\\(?:text\{[^\p{L}]|\$)/u.test(x.tex) } : null;
}

/** The elements up to `close`: { list, end, strong }. */
function listAt(s, i, close) {
  const list = [];
  for (let strong = false; ;) {
    const x = elementAt(s, i, close);
    if (!x) return null;
    list.push(x.tex.trim());
    strong = strong || !!x.strong;
    i = skip(s, x.end);
    if (s[i] === close) return { list, end: i + 1, strong };
    if (s[i] !== ',') return null;
    i++;
  }
}

/** (q0, a) in a set or a call. */
function pairAt(s, i) {
  if (s[i] !== '(') return null;
  const x = listAt(s, i + 1, ')');
  return x && x.list.length > 1 ? { tex: `(${x.list.join(', ')})`, end: x.end, strong: x.strong } : null;
}

// *analyse syntaxique*, l'**item LR complet**: words shown in italics or in bold, whose stars are not written
const PHRASE = /(^|[\s([«"“:,;—–/'’])(\*{1,3})(?![\s*])([^*|\n]*[^\s*|])\2(?![*\p{L}\p{N}])/gu;

/** How many stars wait to be closed before `end`: 1 after "*L = {a, b}", 2 after "**L = {a, b}", 0 after "*mot* de {a, b}". */
function openStars(s, end) {
  const before = s.slice(0, end).replace(PHRASE, '$1');
  const open = [...before.matchAll(/(?:^|[\s([«"“:,;—–/'’])(\*{1,3})(?![\s*])/g)].pop();
  return open ? open[1].length : 0;
}

// q_0, \text{id}, 3: one name, not "a b" or "a = 1"
const ONE = String.raw`(?:\\text\{[^{}]*\}|\\[A-Za-z]+|[A-Za-z]\d{0,3}|\d{1,3})(?:_(?:\w|\{[^{}]*\}))?'*`;
const ONE_NAME = new RegExp(`^(?:${ONE}|\\(${ONE}(?:, ${ONE})+\\))$`);

/** {q0, q1} in a sentence is a set; x^{2}, \frac{a}{b} and the { Instr } a rule repeats are not. */
function namesOnly(s, i, list) {
  return list.length > 0 && !/[\^}\]$]/.test(s[i - 1] || ' ') && list.every((x) => ONE_NAME.test(x))
    && !(list.length === 1 && /(?:→|->|::=|⟶)[^.;:,]*$/.test(s.slice(0, i)));
}

/** {a, b}, {S' → .S, S → .CC}, {0, 1}* */
function setAt(s, i) {
  if (s[i] !== '{') return null;
  const built = builtSetAt(s, i);
  if (built) return built;
  const first = skip(s, i + 1);
  let x;
  if (s[first] === '}' && !/[,}]/.test(s[skip(s, first + 1)] || ' ')) x = { list: [], end: first + 1, strong: false };
  else x = listAt(s, i + 1, '}');
  if (!x) return null;
  let { end } = x, strong = x.strong || namesOnly(s, i, x.list), power = '';
  // {a, b}*, **L ⊂ {a, b}***: its own star, not one that ends italics (*L = {a, b}*)
  const up = at(/\^(?:\{([\w*+-]{1,6})\}|([\w*+]))|([*∗])(?=\**(?![\w*]))|([⁺ⁿ²])/y, s, end);
  const run = up && up[3] ? /^\**/.exec(s.slice(end + 1))[0].length + 1 : 0, open = run && openStars(s, end);
  if (up && (!run || (run === 1 ? open !== 1 : run === open + 1))) {
    power = `^{${up[1] || up[2] || (up[3] ? '*' : { '⁺': '+', 'ⁿ': 'n', '²': '2' }[up[4]])}}`;
    end += up[0].length;
    strong = true;
  }
  return { tex: `\\{${x.list.join(', ')}\\}${power}`, end, strong, set: true };
}

/** Premier(E), ε-fermeture({0, 1}), δ(q0, a), M[E, $], Action[0, id]: the name and what is in its brackets. */
function callAt(s, i) {
  const c = at(CLOSURES, s, i), m = c || at(NAMED, s, i);
  if (!m) return null;
  const from = i + m[0].length, open = s[from], word = c ? '' : m[5] || m[7] || '';
  // "Premier(s)", "Suivant(e)": a plural, a feminine
  if (/^\((?:s|e|es)\)/.test(s.slice(from, from + 4))) return null;
  const x = listAt(s, from + 1, open === '[' ? ']' : ')');
  if (!x || (TWO.test(word) && x.list.length < 2) || (open === '[' && x.list.length !== 2)) return null;
  // "Premier (E) = …" is a call, "la fermeture (voir plus bas)" is a sentence
  const spaced = c ? m[3] : m[4] || m[6];
  if (spaced && !/^\s*[=≠∪∩⊂⊆∈]/.test(s.slice(x.end, x.end + 4))) return null;
  const name = c ? `${/^e$/i.test(m[1]) ? m[1] : '\\varepsilon'}\\text{-${m[2]}}` : m[1] ? `${m[1] === 'Δ' ? '\\Delta' : '\\delta'}${m[2] ? '^{*}' : ''}${m[3]}` : m[7] || `\\text{${m[5]}}`;
  return { tex: `${name}${open}${x.list.join(', ')}${open === '[' ? ']' : ')'}`, end: x.end, strong: true, call: true };
}

/* ─────────────────────────────── chains: Premier(E) = Premier(T) = {(, id} ─────────────────────────────── */

const RELATION = /\s*(?:([=≠∪∩⊂⊆⊃⊇∈∉∖])|(\\)(?![A-Za-z$])|([-−–])(?=\s*(?:\{|ε|[PpFf]))|(U)(?=\s))\s*/y;
const RELATIONS = { '=': '=', '≠': '\\neq', '∪': '\\cup', '∩': '\\cap', '⊂': '\\subset', '⊆': '\\subseteq', '⊃': '\\supset', '⊇': '\\supseteq', '∈': '\\in', '∉': '\\notin', '∖': '\\setminus', '\\': '\\setminus', '-': '-', 'U': '\\cup' };
const ATOM = /(?:acc|accepter|accept|erreur|error|vrai|faux|true|false|oui|non)(?![\p{L}\p{N}])|(?:[A-Z][a-z]?|[a-z])(?:\d{1,3}|[₀-₉]+|_\w|_\{\w{1,4}\})?['’′]*|\d{1,4}|[ε∅ϵλΣΓ\uE0F3]/uy;

/** One side of a relation: a call, a set, an item, a name, (Premier(T) - {ε}). */
function termAt(s, i) {
  const whole = callAt(s, i) || setAt(s, i) || itemAt(s, i);
  if (whole) return whole;
  if (s[i] === '(') {
    const x = chainAt(s, skip(s, i + 1), true), end = x && skip(s, x.end);
    if (x && x.joined && s[end] === ')') return { tex: `(${x.tex})`, end: end + 1, strong: x.strong };
  }
  // ) ∈ Suivant(E)
  if (/[()[\]+*/;:=<>,-]/.test(s[i]) && /^.\s*[∈∉]/.test(s.slice(i, i + 4))) return { tex: sign(s[i]), end: i + 1, strong: false };
  const m = at(ATOM, s, i);
  // (E → TE' on the right is a rule, E.val an attribute)
  if (!m || /^(?:[\p{L}\p{N}_({[^'’]|\s*(?:→|->)|\.\p{L})/u.test(s.slice(i + m[0].length, i + m[0].length + 6))) return null;
  const tex = /^\p{L}{3,}$/u.test(m[0]) ? `\\text{${m[0]}}` : symbols(m[0]);
  return tex && { tex, end: i + m[0].length, strong: false };
}

/** A chain of terms and relations at s[i]; null unless something in it is sure to be a formula. */
function chainAt(s, i, inside) {
  const first = termAt(s, i);
  if (!first) return null;
  let { tex, end, strong } = first, last = first, best = null, joined = false;
  const keep = () => {
    if ((strong || inside) && !/^(?:[\p{L}\p{N}_({[^]|['’](?![\s.,;:)]|$))/u.test(s.slice(end, end + 2))) best = { tex, end, strong, joined };
  };
  keep();
  for (; ;) {
    const r = at(RELATION, s, end);
    if (!r) break;
    const op = r[1] || r[2] || (r[3] ? '-' : 'U'), next = termAt(s, end + r[0].length);
    if (!next || ((op === '-' || op === 'U') && !((last.call || last.set) && (next.call || next.set || /varepsilon/.test(next.tex))))) break;
    tex += ` ${RELATIONS[op]} ${next.tex}`;
    end = next.end; strong = strong || next.strong; last = next; joined = true;
    keep();
  }
  return best;
}

/** The formulas typed on a line, each handed to `hide` as $…$. */
function markChains(s, hide) {
  if (!/[([{]/.test(s)) return s;
  let out = '';
  for (let i = 0; i < s.length;) {
    const x = /[\p{L}\p{N}_\\]/u.test(s[i - 1] || ' ') || /[\s|]/.test(s[i]) ? null : chainAt(s, i);
    if (x) { out += hide(`$${x.tex}$`); i = x.end; } else out += s[i++];
  }
  return out;
}

/* ─────────────────────────────── q0 --a--> q1 ─────────────────────────────── */

const STATE = String.raw`(?:\{[^{}|\n]{1,40}\}|[A-Za-z](?:_?\d{1,3}|[₀-₉]+)?['’]?|[A-Z]{2,4}|\d{1,3})`;
const BY = String.raw`([^\s\-–—─>→|\uE0F4](?:[^\n\-–—─>→|\uE0F4]{0,14}[^\s\-–—─>→|\uE0F4])?)`;
const STEPS = [
  // --a-->, -- a -->, ──a──>, —a→, -a->
  new RegExp(String.raw`\s*(?:[-–—─]{2,}[ ]?|[–—─][ ]?|-)${BY}(?:[ ]?[-–—─]{2,}[>→]?|[ ]?[–—─][>→]?|-[>→]|→)\s*`, 'y'),
  // →^a, →(a), and →a after a state with a number
  /\s*→\s?(?:\^\{([^{}\n]{1,12})\}|\^(\S)|\(([^()\n]{1,8})\)(?=\s))\s*/y,
];
const STUCK = /\s*→([a-z0-9ε](?:,\s?[a-z0-9ε])*)\s+/y;
const FROM = new RegExp(String.raw`(^|[^\p{L}\p{N}_'’.\\-])(${STATE})(?=\s*[-–—─→])`, 'gu');
const stateTex = (s) => (s[0] === '{' ? (setAt(s, 0) || {}).tex : symbols(s));

/** q0 --a--> q1 --b--> q2: { tex, end } from the state at s[i]. */
function traceAt(s, i, state) {
  let tex = stateTex(state), end = i + state.length, steps = 0;
  if (!tex) return null;
  for (; ;) {
    const m = at(STEPS[0], s, end) || at(STEPS[1], s, end) || (/^(?:[qseQSE]_?\d+|\d+)$/.test(state) ? at(STUCK, s, end) : null);
    if (!m || (m[0].includes('-') && !/[>→]/.test(m[0]))) break;
    const label = (m[1] || m[2] || m[3]).trim().replace(/^\[(.*)\]$|^\((.+)\)$/, '$1$2');
    const by = label.split(/\s*,\s*/).map((t) => symbols(t));
    const to = at(new RegExp(`${STATE}(?![\\p{L}\\p{N}_({[])`, 'uy'), s, end + m[0].length), toTex = to && stateTex(to[0]);
    if (by.includes(null) || !toTex) break;
    tex += ` \\xrightarrow{${by.join(', ')}} ${toTex}`;
    end += m[0].length + to[0].length;
    state = to[0];
    steps++;
  }
  return steps ? { tex, end } : null;
}

function markTraces(s, hide) {
  if (!/[-–—─→]/.test(s)) return s;
  let out = '', from = 0;
  FROM.lastIndex = 0;
  for (let m; (m = FROM.exec(s));) {
    const i = m.index + m[1].length, x = i < from ? null : traceAt(s, i, m[2]);
    if (!x) { FROM.lastIndex = i + 1; continue; }
    out += s.slice(from, i) + hide(`$${x.tex}$`);
    from = x.end;
    FROM.lastIndex = Math.max(from - 1, i + 1);
  }
  return out + s.slice(from);
}

/* ─────────────────────────────── rules, words and stacks ─────────────────────────────── */

// a rule written without $ or `: E → TE', S → a S b | ε, R → + T { print('+') } R
const PLAIN_RULE = /(^\s*(?:[-*+]\s+|\d+[.)]\s+)?|[|:;,(]\s*|\s)([A-Z]'*\s*(?:→|->|::=)\s*)((?: ;(?=\s|$)|\{[^{}\n`\uE0F4]{0,90}\}|[^;\n`$\uE0F4]){1,120})/;
const isRuleWord = (t) => /^(?:[A-Za-z0-9'α-ω•·.()[\]+*/=<>|,\uE0F3-]{1,12}|:=|&&|[:;!?&%])$/.test(t) && !/\.\.|\d\.\d/.test(t)
  && !/[a-z]{3,}/.test(t.replace(/^(?:while|begin|end|print|read|write|int|float|char|bool|real|var|nombre)$|num|then|else|[a-d]{3}/g, ''))
  && !/^(?:et|ou|le|la|de|du|si|on|en|un|in|to|is|or|of|by|if[a-z]|il|au|ne|se|ce|at|as|we|it)$/.test(t)
  // "T → F (4)", "(LL(1))": the number of the rule, the kind of the grammar
  && !/^\(?(?:\([rR]?\d+\)|S?L[LR]\(\d\))/.test(t);
const NEW_SENTENCE = /^[A-Z][a-z]\s+(?!(?:id|num|nb)(?![\w]))[a-zà-ÿ]{2}/;
// S ⇒ aSb ⇒ aabb, S ⇒* w; not x ∈ A ⇒ x ∈ B
const DERIVATION = /(^|[\s(:;,«"“|])([A-Z]['’′]*\s*(?:⇒|⟹|=>)\s?[*∗+]?\s+)([^\n`$\uE0F4|;]{1,160})/;

/** E ⇒ E + T ⇒ id + T, S ⇒* w in code: a derivation as TeX, or null. */
export function derivationOf(code) {
  const s = code.trim();
  if (!/^[A-Z]['’′]*\s*(?:⇒|⟹|=>)/.test(s)) return null;
  const parts = s.split(/\s*(?:⇒|⟹|=>)(?:([*∗+])(?=\s|\p{L}|\())?\s*/u);
  let tex = '';
  for (let k = 0; k < parts.length; k += 2) {
    const side = symbols(parts[k], true), mark = parts[k - 1];
    if (!side) return null;
    tex += `${k ? ` \\Rightarrow${mark ? `^{${mark === '+' ? '+' : '*'}}` : ''} ` : ''}${side}`;
  }
  return tex;
}

function markDerivations(text) {
  const m = DERIVATION.exec(text);
  if (!m) return text;
  const from = m.index + m[1].length, start = from + m[2].length;
  let end = start, open = 0;
  for (const [, word, gap] of m[3].matchAll(/(\S+)(\s*)/g)) {
    open += word.split('(').length - word.split(')').length;
    // (L, S): the comma is one of the symbols; the bracket and the comma of the sentence are not
    const bare = word.length > 1 && !(open > 0 && word.endsWith(',')) ? word.replace(open < 0 ? /\)[.,:]?$/ : /[.,:]$/, '') : word;
    if (!/^(?:⇒|⟹|=>)[*∗+]?$/.test(bare) && !isRuleWord(bare)) break;
    end += bare.length;
    if (bare !== word) break;
    end += gap.length;
  }
  const side = text.slice(from, end).trimEnd(), rest = text.slice(from + side.length);
  if (end === start || /\S\s*[-+*]\s*$|[=≠∈∉<>≤≥∩∪⊂⊆−/^]\s*$/.test(text.slice(0, from)) || /^\s*[=≠∈∉<>≤≥∩∪⊂⊆]/.test(rest)) return text.slice(0, start) + markDerivations(text.slice(start));
  return `${text.slice(0, from)}\`${side}\`${markDerivations(rest)}`;
}

/** True when what follows the ";" of a rule is the rest of it. `first`: the rule opens its line. */
const endsRule = (rest, first) => !rest.trim() || (!/→|->|::=/.test(rest) && (first || rest.includes('|')) && rest.trim().split(/\s+/).every(isRuleWord));

function markRules(text, inTable) {
  const m = PLAIN_RULE.exec(text);
  if (!m) return text;
  const from = m.index + m[1].length;
  let end = from + m[2].length, tail = '';
  const choice = /^si\s/.test(m[3]);                                       // I → si C alors I sinon I
  for (const [all, word] of m[3].matchAll(/(\{[^{}]*\}|\S+)(\s*)/g)) {
    // { E.val = E1.val + T.val }, { print('+') }: what is done with the rule ({+, *} is a set)
    // E → T { + T }: what a rule repeats
    const again = /^\{\s*((?:,\s+)?[^\s,][^,]*)\}$/.exec(word);
    if (again && again[1].trim().split(/\s+/).every((w) => w === ',' || isRuleWord(w))) { tail += all; continue; }
    if (word[0] === '{' && word.length > 1) { if (!/=|\(|['"]/.test(word)) break; tail += all; continue; }
    const bare = word.length > 1 ? word.replace(/[.,:]$/, '') : word;
    // S' → S . On accepte: a new sentence, not the symbols O and n
    if (/(?:^|\s)[.•·]\s+$/.test(tail) && NEW_SENTENCE.test(m[3].slice(tail.length))) break;
    // X → Y ; | while Y do X: a terminal, when the rest of the line is the rule's too ("X → Y ; X → Z" are two rules)
    if (bare === ';' && !endsRule(text.slice(from + m[2].length + tail.length + all.length), !text.slice(0, m.index).trim() && !/[|:;,(]/.test(m[1]))) break;
    if ((inTable && bare.includes('|')) || !(isRuleWord(bare) || (choice && /^(?:si|alors|sinon|fsi)$/.test(bare)))) break;
    tail += bare === word ? all : bare;
    if (bare !== word) break;
  }
  tail = tail.trimEnd().replace(/\s+:$/, '');
  end += tail.length;
  const rule = tail ? `\`${m[2]}${tail}\`` : text.slice(from, end);
  return text.slice(0, from) + rule + markRules(text.slice(end), inTable);
}

// id + id * id, (id + num) * id in a sentence: a word of the language, its signs said one by one
const TERMINAL_WORDS = /(^|[\s«"“])((?:[([]\s*)*(?:id|num|nb)(?:\s*(?::=|[-+*/=<>()[\];\uE0F3]|\d+(?![\w.,])|(?:id|num|nb)(?![\p{L}\p{N}_])))+)/gu;
const markWords = (text) => text.replace(TERMINAL_WORDS, (all, pre, run) => {
  let word = run.replace(/[\s;]+$/, ''), lead = '';
  // "(le mot id + id)", "(id + id est un mot)": these brackets are the sentence's
  const count = (c) => word.split(c).length - 1;
  while (/\)$/.test(word) && count(')') > count('(')) word = word.slice(0, -1).trimEnd();
  while (/^\(/.test(word) && count('(') > count(')')) { const w = word.slice(1).trimStart(); lead += word.slice(0, word.length - w.length); word = w; }
  if ((word.match(/id|num|nb/g) || []).length < 2 || !/[-+*/=]/.test(word)) return all;
  return `${pre}${lead}\`${word.includes(MARK) ? spaced(word) || word : word}\`${run.slice(lead.length + word.length)}`;
});

const SYMBOL = /[A-Z]['’′]*|[a-z]+|\d+|:=|<=|>=|<>|==|!=|&&|[()[\]+*/=<>;:,!&?−-]|\uE0F3/y;
// small letters side by side that are symbols one after the other: aabb, xyz, ibtaea
const LETTERS_APART = /^(?!(?:de|ce|ca|be|bac|acc|add|by|day|way)$)(?:[a-e]+|[a-dw-z]+|(?=[a-z]*(?:ibt|bta))[abeist]+)$/;
// words that a language may have, and any sentence too
const LINK = /^(?:and|or|not|true|false|div|mod|et|ou|non|vrai|faux)$/;
// "En $", "On $": a word, and not the symbols O and n
const SHORT_WORD = /^(?:[EL]t|[EIO]n|[LD][ea]|[UA]n|[AD]u|Ou|Si|[AI][st]|I[fl]|To|Or|By)(?![A-Za-z'’′])/;
/**
 * $E'T, id+id$, begin id end$: its symbols one by one, as `$ E' T`. Null when it isn't a stack nor an input:
 * "la case $" is a piece of a sentence, and its words stay whole. `signs`: ")$" is one too.
 */
function spaced(s, signs = false) {
  const out = [];
  for (let i = skip(s, 0); i < s.length; i = skip(s, i)) {
    const m = at(SYMBOL, s, i);
    if (!m || SHORT_WORD.test(s.slice(i, i + 3))) return null;
    const t = m[0].replace(/[’′]/g, "'");
    i += m[0].length;
    if (!/^[a-z]{2,}$/.test(t) || WORD.test(t) || LINK.test(t)) out.push(t);
    else if (LETTERS_APART.test(t) || s[i] === MARK) out.push(...t);
    else return null;
  }
  // "fin $", "vrai ou $": only words
  const isWord = (t) => t.length > 1 && /^[a-z]+$/.test(t) && !/^(?:id|num|nb)$/.test(t);
  if (out.every((t) => t === MARK || isWord(t)) || (out.some((t) => LINK.test(t)) && !out.some((t) => /^(?:id|num|nb|[^\w\uE0F3]+)$/.test(t)))) return null;
  // "+, $, )" is a list; the comma of "$ ( L , S" and of ", a ) $" is a sign of the word
  const opens = (list, a, b) => list.reduce((d, t) => (d > 0 ? d : d + (t === a) - (t === b)), 0) > 0;
  if (out.some((t, k) => t === ',' && !opens(out.slice(0, k).reverse(), '(', ')') && !opens(out.slice(k + 1), ')', '('))) return null;
  return out.length > 1 && out.includes(MARK) && (signs || out.some((t) => /[A-Za-z0-9]/.test(t))) ? out.join(' ') : null;
}
// next to the end marker, without a space: aabb$, $0id5
const GLUED = /(^|[^\p{L}\p{N}_'’()[\]+*/=\uE0F3-])((?:id|num|[A-Z]['’′]*|[a-e]|[01]|[()[\]+*/=-])*\uE0F3(?:id|num|[A-Z]['’′]*|[a-e]|\d+|[()[\]+*/=-])*)(?![\p{L}\p{N}_])/gu;
// (a, a)$, ((a, b), a)$
const LISTED = /(^|[\s«"“])(\([^()\n]*(?:\([^()\n]*\)[^()\n]*)*\)\uE0F3)(?![\p{L}\p{N}_])/gu;
// $ E T', with spaces, in a sentence
const APART = /\uE0F3(?: (?:[A-Z]['’′]*|\d{1,2}|id|num|[()+*])(?![\p{L}\p{N}_'’]))+/gu;

/** The stacks and the inputs of a parser, which hold the end marker. */
function markStacks(line, code) {
  if (!line.includes(MARK)) return line;
  // a cell, a row read as "name : cell ; cell" or "name : Entrée, cell ; Action, cell", what follows "Pile :"
  const cells = line.split(/(\s*[:;]\s+[A-ZÀ-Ý][A-Za-zÀ-ÿ'’ ]{3,30},\s+|\s*\|\s*|\s+[:;]\s+|:\s+|;\s+|^\s*(?:[-*+]|\d+[.)])\s+)/).map((part, k) => {
    const s = k % 2 ? null : spaced(part.trim(), true);
    return s ? part.replace(part.trim(), () => code(s)) : part;
  }).join('');
  return cells.replace(LISTED, (all, pre, run) => { const s = spaced(run); return s ? pre + code(s) : all; }).replace(APART, (all) => (all.split(' ').length > 2 || /['’′]/.test(all) ? code(spaced(all)) : all))
    .replace(GLUED, (all, pre, run, i, line) => {
      let word = run, lead = '', tail = '';
      const count = (c) => word.split(c).length - 1;
      while (/^[([]/.test(word) && count('(') + count('[') > count(')') + count(']')) { lead += word[0]; word = word.slice(1); }
      while (/[)\]]$/.test(word) && count(')') + count(']') > count('(') + count('[')) { tail = word.slice(-1) + tail; word = word.slice(0, -1); }
      // "il reste )$", and not the bracket of the sentence
      const alone = /^\uE0F3[([]+$/.test(word) || (/^[)\]]+\uE0F3$/.test(word) && !/[([][^)\]]*$/.test(line.slice(0, i).replace(/\uE0F3\S*/g, '')));
      const s = alone || /[A-Za-z0-9]/.test(word) ? spaced(word, alone) : null;
      return s ? `${pre}${lead}${code(s)}${tail}` : all;
    });
}

/* ─────────────────────────────── tokens: <id, 1> <:=> <num, 60>, (num, 60), <expr> ::= <expr> + <terme> ─────────────────────────────── */

const SIGN = String.raw`(?:::=|:=|<=|>=|<>|==|!=|->|=>|&&|\|\||\+\+|--|\*\*|\.\.|[()[\]{}+*/=<>!?;:,.&%|−-])`;
const NAME = String.raw`[A-Za-zÀ-ÿ_](?:[\wÀ-ÿ'-]|[ ](?=[a-zà-ÿ]{2}))*`;
const VALUE = String.raw`[^\s<>,()](?:[^<>,()\n]{0,28}[^\s<>,()])?`;
const ANGLE = new RegExp(String.raw`<[ ]?(${SIGN}|${NAME})(?:[ ]?,[ ]?(${SIGN}|${VALUE}))?[ ]?>`, 'y');
const ROUND = new RegExp(String.raw`\([ ]?(${SIGN}|${NAME})[ ]?,[ ]?(${SIGN}|${VALUE})[ ]?\)`, 'y');
const ONE_SIGN = new RegExp(SIGN, 'y'), IS_SIGN = new RegExp(`^${SIGN}$`);
const BNF_RULE = /^<[^<>\n]{1,40}>\s*(?:::=|:=|→|->)/;
const HTML = /^(?:[abipqsu]|br|hr|h[1-6]|[uod]l|li|d[dt]|t[rdh]|table|tbody|thead|tfoot|div|span|su[bp]|code|pre|em|strong|small|big|mark|del|ins|kbd|img|html|head|body|title|form|input|label|select|option|button|script|style|link|meta|nav|header|footer|main|section|article|aside|details|summary|blockquote|figure|figcaption|caption|video|audio|canvas|svg|iframe|center|font|textarea)$/i;
// what stands first in (id, x), (NUM, 60), (IDENT, prix), (MC, if)
const TOKEN_NAME = /^(?:id(?:ent\w*)?|num\w*|nb|nombre|entier|r[eé]el|cha[iî]ne|string|cst|const\w*|mc|mot[-_ ]?cl[eé]\w*|key\w*|kw|op\w*|aff\w*|assign\w*|sep\w*|delim\w*|pv|integer|float|litt?[ée]ral)$/i;
const isPair = (name, value) => (IS_SIGN.test(name) !== IS_SIGN.test(value)
  // (les terminaux (id, +) are a list, (<=, INF_EGAL) is a pair)
  ? !WORD.test(name) && !WORD.test(value) && Math.max(name.length, value.length) > 1 && !/^[A-Z]\d?'*$/.test(name)
  : !IS_SIGN.test(name) && TOKEN_NAME.test(name) && !/\s/.test(value) && !(WORD.test(name) && WORD.test(value)));

/**
 * <id, 1> <:=> <num, 60>, (num, 60), <expr> ::= <expr> + <terme>: a list of { name, value, round },
 * { sign }, { tex }, { code } and { pause }. Null for anything else (<b>, List<String>, (a, b)).
 */
export function tokensOf(code) {
  const s = code.trim(), bnf = BNF_RULE.test(s), list = [];
  if (!/^[<(]/.test(s)) return null;
  let sure = bnf;
  for (let i = 0; i < s.length; i = skip(s, i)) {
    const m = at(ANGLE, s, i) || (bnf ? null : at(ROUND, s, i));
    if (m) {
      const [all, name, value] = m, round = all[0] === '(';
      if (round ? !isPair(name, value) : !bnf && value === undefined && HTML.test(name)) return null;
      sure = sure || round || value !== undefined || IS_SIGN.test(name) || /^[A-Z][A-Z\d_]+$/.test(name);
      list.push({ name, value, round });
      i += all.length;
      continue;
    }
    const dots = at(/…|\.{3}/y, s, i);
    if (dots) { list.push({ tex: '\\dots' }); i += dots[0].length; continue; }
    if (!bnf) {
      if (!/[,;]/.test(s[i]) || !list.length) return null;
      list.push({ pause: true });
      i++;
      continue;
    }
    if (/[→⟶]/.test(s[i])) { list.push({ to: true }); i++; continue; }
    const quoted = at(/'[^'\n]{1,12}'|"[^"\n]{1,12}"/y, s, i), c = quoted || at(ONE_SIGN, s, i), x = c ? null : symbolAt(s, i);
    if (!c && !x) return null;
    list.push(quoted ? { code: c[0] } : c ? (c[0] === '->' ? { to: true } : { sign: c[0] }) : { tex: x.tex });
    i = c ? i + c[0].length : x.end;
  }
  // (<=> and <-> alone are arrows)
  return sure && !(list.length === 1 && list[0].value === undefined && /^[=-]+$/.test(list[0].name)) ? list : null;
}

/** The tokens typed on a line and a BNF rule are code, said sign by sign. */
function markTokens(line, code) {
  const rule = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(<.*\S)\s*$/.exec(line);
  if (rule && BNF_RULE.test(rule[2]) && tokensOf(rule[2])) return rule[1] + code(rule[2]);
  if (!/[<(]/.test(line)) return line;
  let out = '';
  for (let i = 0; i < line.length;) {
    let end = 0;
    if (/[<(]/.test(line[i]) && !/[\p{L}\p{N}_)\]'’\uE0F4\uE100-\uF8FF]/u.test(line[i - 1] || ' ')) {
      const re = line[i] === '<' ? ANGLE : ROUND;
      for (let k = i, m; (m = at(re, line, k)); k = skip(line, end)) {
        if (re === ROUND && !tokensOf(m[0])) break;
        end = k + m[0].length;
      }
      if (end && !tokensOf(line.slice(i, end))) end = 0;
    }
    if (end) { out += code(line.slice(i, end)); i = end; } else out += line[i++];
  }
  return out;
}

/* ─────────────────────────────── signs on their own: the operator <=, | := | AFFECT | ─────────────────────────────── */

const LONE = String.raw`(?:::=|:=|<=|>=|<>|==|!=|->|=>|&&|\|\||\+\+|\*\*)`;
const NAMES_SIGN = String.raw`(?:op[ée]rateurs?|symboles?|signes?|lex[èe]mes?|termina(?:l|ux|ls)|caract[èe]res?|jetons?|unit[ée]s?|tokens?|operators?|symbols?|signs?|characters?)`;
// in a cell, in a list, after a colon: | := | AFFECT |, 4. <= : INF_EGAL, EGAL : ==
const CELL_SIGN = new RegExp(String.raw`((?:^|[|,;:(])\s*|^\s*(?:[-*+]|\d+[.)])\s+)(${LONE})(?=\s*(?:[|,;:)]|$))`, 'g');
// l'opérateur := est reconnu, le symbole ; est lu (but "Lexèmes : x, y" and "Jeton - valeur" are punctuation)
const NAMED_SIGN = new RegExp(String.raw`((?:^|[^\p{L}])${NAMES_SIGN}\s+)(?:(${LONE}|[+*=<>()[\]])(?=\s|[.,;:)]|$)|([-/:;,])(?=[.)]|\s+(?:et|ou|and|or|est|a|is|has|n'est|ne|puis|then)(?!\p{L})))`, 'giu');
// …, >= et <>
const NEXT_SIGN = /((?:,|\s(?:et|ou|and|or|puis|que|than|avant|before|pas|not|comme|as))\s+)(::=|:=|<=|>=|<>|==|!=|&&|\|\||[<>])(?=\s+\p{L}{2,}|\s*(?:[.,;:)]|$))/gu;
// les symboles ( et ) sont empilés: once a sign is named, those that follow it are too
const OTHER_SIGN = /((?:,|\s(?:et|ou|and|or|puis|then))\s+)([-+*/=()[\];:])(?=\s*(?:[.,)]|$)|\s+(?:et|ou|and|or|est|sont|is|are|a|ont|has|have|ne|n'est|puis|then)(?!\p{L}))/gu;
// on lit <= avant <
const BEFORE_WORD = new RegExp(String.raw`((?:^|[^\p{L}])\p{L}{2,}\s+)(${LONE})(?=\s+(?:avant|apr[èe]s|before|after|et|ou|and|or|est|is|puis|then|sont|are|comme|as|pour|for|devient|becomes)(?!\p{L}))`, 'gu');
const markSigns = (line, signs) => {
  const say = (all, pre, c, d) => { const sign = signs[c] || signs[typeof d === 'string' ? d : '']; return sign ? pre + sign : all; };
  const cells = line.replace(CELL_SIGN, say), named = cells.replace(NAMED_SIGN, say);
  return (named === cells ? named : named.replace(OTHER_SIGN, say).replace(OTHER_SIGN, say)).replace(NEXT_SIGN, say).replace(BEFORE_WORD, say);
};

/* ─────────────────────────────── signs typed as they are: on lit ( puis id, colonne * : r2 ─────────────────────────────── */

const ALONE = new RegExp(String.raw`(^|[\s(,])(${LONE}|[()[\]{}<>=+*/;|-])(?=$|[\s.,;:!?)\]])`, 'gu');
// Opérateurs : +, -, * and Priorité : * puis +
const NAMES_LIST = new RegExp(String.raw`(?:^|[^\p{L}])(?:${NAMES_SIGN}|priorit[ée]s?|associativit[ée]|priority|precedence|associativity)\s+(?:(?:est|sont|is|are)\s+|:\s*)?$`, 'iu');
// + * ( ) id: a list of terminals without commas (two operators side by side are never a calculation)
const SIDE_BY_SIDE = /^(?:[+*/] [-+*/)]|- [+*/)]|\( [+*/])$/;
const BULLET = /^\s*(?:(?:[-*+•–]|\d+[.)])\s+)?$/;
const TOKEN = String.raw`(?:id|num|nb|nombre|ident|\uE0F4[\uE100-\uF8FF]|[^\s,]{1,2}|\$)`;
const TOKENS_BEFORE = new RegExp(String.raw`(?:\s*${TOKEN}\s*(?:,|\s(?:et|ou|and|or|puis|then))\s*)+$`, 'u');
const JOINED = /^\s+(?:et|ou|puis|ni|and|or|nor|then|est|sont|is|are|as|a|has|à|to|on|we|it|alors|donc|so|avant|apr[èe]s|before|after|en|dans|in|at|into|comme|car|because|since|si|if|se|ne|n'|s'|doit|must|devient|becomes|par|by|with|avec|suivie?|followed|attendue?s?|manquante?s?|expected|missing)(?![\p{L}])/iu;
// (these want a complement: after them ";" isn't the end of a clause)
const WANTS = /(?:^|[^\p{L}])(?:sur|par|avec|contien(?:t|nent)|contenir|colonnes?|cases?|voit|vois|voir|rencontre[rz]?|remplac(?:e|er|ent)|ajout(?:e|er|ent|ons)|attend(?:re|u|ait)?|manque|est|sont|entre|on|with|contains?|columns?|cells?|sees?|finds?|expect(?:s|ed)?|adds?|replaces?|missing|is|are|by|of|between)\s+$/iu;
const WANTED = /^\s+(?:attendue?s?|manquante?s?|expected|missing)(?!\p{L})/iu;

/** The brackets of a line that are signs to write: not "(voir la case 3 )", "( cas 2 )", nor the label "a )". */
const NEAR = 160;                                                    // what stands before a sign is looked at this far: a long line costs no time
function loneBrackets(line) {
  const alone = new Set(), open = [], upTo = (i) => line.slice(Math.max(0, i - NEAR), i);
  for (let i = 0; i < line.length; i++) {
    const c = line[i], free = !line[i - 1] || /[\s(,]/.test(line[i - 1]), ends = !line[i + 1] || /[\s.,;:!?)\]]/.test(line[i + 1]);
    if (c === '(' || c === '[' || c === '{') {
      const close = { '(': ')', '[': ']', '{': '}' }[c];
      if (!free || !ends || (line[i + 1] === close && !/\([^()\s,]{1,6},\s*$/.test(upTo(i)))) { open.push({ c, i }); continue; } // f(), () => x
      const end = line.indexOf(close, i + 1), inside = end < 0 ? '' : line.slice(i + 1, end);
      const ordinary = end > 0 && (c === '{' || (/^\s.*\s$/.test(inside) && /\p{L}{3}/u.test(inside) && !/^\s+(?:et|ou|puis|and|or|then|est|is)(?!\p{L})/iu.test(inside) && !ACTING.test(upTo(i))));
      if (ordinary) open.push({ c, i }); else alone.add(i);
    } else if (c === ')' && line[i + 1] === ')' && /\(\s*[^()\s,]{1,6}\s*,\s*$/.test(upTo(i))) { // la case (3, ))
      alone.add(i);
    } else if (c === ')' || c === ']' || c === '}') {
      const pair = { ')': '(', ']': '[', '}': '{' }[c], at = open.map((x) => x.c).lastIndexOf(pair);
      if (at >= 0) { open.splice(at); continue; }
      if (free && ends && !(c === ')' && i < NEAR && /^\s*(?:[-*•]\s+)?(?:\p{L}|\d{1,2}|[ivx]{1,4})\s$/iu.test(line.slice(0, i)))) alone.add(i);
    }
  }
  return alone;
}
function sideBySide(line) {
  const found = new Set();
  let run = [];
  const close = () => {
    if (run.some((x, k) => k && SIDE_BY_SIDE.test(`${run[k - 1].t} ${x.t}`))) for (const x of run) found.add(x.i);
    run = [];
  };
  const bullet = (/^\s*(?:[-*+•–]\s+)?/.exec(line) || [''])[0].length;
  for (const m of line.slice(bullet).matchAll(/[^\s,]+/g)) {
    if (/^(?:[-+*/()[\]<>=;|$]|id|num|nb|nombre|ident|[A-Z]['’]?|[a-z]|\uE0F4[\uE100-\uF8FF])$/u.test(m[0])) run.push({ t: m[0], i: bullet + m.index }); else close();
  }
  close();
  return found;
}
function nameAlone(line, signs) {
  if (!/(?:^|[\s(,])(?:[()[\]{}<>=+*;|-]|[&=|:!+-]{2}|[<>]=|=>|->)(?:$|[\s.,;:!?)\]])/.test(line) || /^\s*\|.*\|\s*$/.test(line)) return line;
  const brackets = loneBrackets(line), run = sideBySide(line);
  return line.replace(ALONE, (all, pre, c, d, whole) => {
    const at = typeof d === 'number' ? d : 0, from = at + pre.length, left = line.slice(Math.max(0, from - NEAR), from), right = line.slice(from + c.length, from + NEAR), name = signs[c];
    if (!name) return all;
    if (run.has(from)) return `${pre}${name}`;
    if (c === '/') return all;
    const start = from < NEAR && BULLET.test(left), listed = TOKENS_BEFORE.exec(left), acted = ACTING.test(left) || NAMES_LIST.test(left) || (listed && NAMES_LIST.test(`${left.slice(0, listed.index)} `)) || (listed && (ACTING.test(left.slice(0, listed.index + 1).replace(/\S$/, '')) || ACTING.test(`${left.slice(0, listed.index)} `)));
    const wanted = WANTED.test(right), ends = /^\s*(?:$|[.,:!?)])/.test(right), inCase = /\(\s*[^()\s,]{1,6}\s*,\s*$/.test(left) && /^\s*\)/.test(right);
    let sure;
    if (/^[()[\]{}]$/.test(c)) sure = brackets.has(from);
    else if (start) sure = /^\s*:/.test(right) || (/^\s+(?:est|is|sont|are)(?!\p{L})/u.test(right) && !/^[-*+]$/.test(c));
    // T * F, a * (b + c), t1 * 2 (not 3 * 4, nor 3x₁ * 2, a formula of mathematics)
    else if (c === '*') sure = wanted || inCase || acted || (/(?:^|[^\p{L}\p{N}])(?:[\p{L}_][\w']*|\d+(?:[.,]\d+)?|\))\s+$/u.test(left) && /^\s+(?:[\p{L}_(]|\d+(?![\d\p{L}]))/u.test(right) && !(/\d\s*$/.test(left) && /^\s*\d/.test(right)) && !/[₀-₉⁰-⁹²³¹ᵢⱼₙ]/.test(line));
    else if (c === '==' || c === '&&' || c === '||') sure = true;
    else if (c === ';') sure = wanted || inCase || WANTS.test(left) || (acted && (/^\s*(?:$|[.,:)])/.test(right) || /^\s+(?:et|ou|and|or|est|is|on line|à la ligne)(?!\p{L})/u.test(right) || /^\s+(?:puis|then)\s+(?:id|num|nb|[^\p{L}\s]|\p{L}(?!\p{L}))/u.test(right)));
    else sure = wanted || inCase || (acted && (ends || JOINED.test(right)));
    return sure ? `${pre}${name}` : all;
  });
}

/* ─────────────────────────────── attributes: E.val := E1.val + T.val ─────────────────────────────── */

const ATTRIBUTE = /([A-Z]\d{0,2}['’′]*|id|num|nb|nombre)\.(?!(?:txt|pdf|exe|obj|java|html?|lex|yacc|tab|out|cpp|class|js|css|md|csv|docx?|py|sh)(?![\p{L}\p{N}]))([\p{Ll}][\p{L}\p{N}_]+)(?![(@/\p{L}\p{N}]|\.\p{L})/uy;
const EQUALS = /\s*(:=|\|\||[=+\-−*/])\s*/y;
// newtemp(), gen(E.place ':=' E1.place), ajouterType(id.entree, L.type): what an action calls
const CALL = /(?!(?:prem|suiv|first|follow|fermeture|closure|transiter|goto|action|sin|cos|log|max|min)\b)[a-zé_][\p{L}\p{N}_]{2,30}\((?:\s*\)|(?=[^()\n]*(?:(?:[A-Z]\d{0,2}|id|num)\.\p{Ll}|['"]))[^()\n]{1,90}\))/uy;
/** E.val = E1.val + T.val at s[i]: { tex, end, code: true when it holds a call }; null without an attribute. */
function equationAt(s, i) {
  let tex = '', depth = 0, seen = false, best = null, called = false;
  for (; ;) {
    while (s[i] === '(') { tex += '('; depth++; i = skip(s, i + 1); }
    const a = at(ATTRIBUTE, s, i), m = a || at(/\d+(?:\.\d+)?(?![\p{L}\p{N}])/uy, s, i) || (seen ? at(CALL, s, i) || at(/\p{Ll}{2,}(?![\p{L}\p{N}(_'’-])/uy, s, i) : null);
    if (!m) break;
    called = called || m[0].endsWith(')');
    const of = a && (/^[A-Z]/.test(a[1]) ? primes(a[1]) : `\\text{${a[1]}}`);
    tex += a ? `${of}.\\text{${a[2].replace(/_/g, '\\_')}}` : /^\d/.test(m[0]) ? m[0] : `\\text{${m[0]}}`;
    seen = seen || !!a;
    i += m[0].length;
    for (let j = skip(s, i); depth && s[j] === ')'; j = skip(s, i)) { tex += ')'; depth--; i = j + 1; }
    if (seen && !depth) best = { tex, end: i, code: called };
    const op = at(EQUALS, s, i);
    if (!op) break;
    tex += op[1] === '||' ? ' \\text{||} ' : ` ${op[1].replace('−', '-')} `;
    i += op[0].length;
  }
  return best;
}
function markAttributes(line, hide, code) {
  if (!/[A-Zdbme]\d{0,2}['’′]*\.\p{Ll}|\w\(\s*\)/u.test(line)) return line;
  let out = '';
  for (let i = 0; i < line.length;) {
    const free = !/[\p{L}\p{N}_.\\/@-]/u.test(line[i - 1] || ' '), x = free && /[A-Zin(\d]/.test(line[i]) ? equationAt(line, i) : null, call = free && !x && at(CALL, line, i);
    if (x) { out += x.code ? code(line.slice(i, x.end)) : hide(`$${x.tex}$`); i = x.end; }
    else if (call) { out += code(call[0]); i += call[0].length; } else out += line[i++];
  }
  return out;
}

// { E.val := E1.val + T.val }, { print('+') }, { x = 5; }: an action, not a set
const ACTION = /\{((?:[^{}\n|`$\uE0F4\uE0F3]|\|\|){2,120})\}/g;
const isAction = (s) => /:=|\p{L}{2}\s*\([^()]*['"]|=[^=]*;\s*$|\p{L}\w*\s*\([^()]*\)\s*;\s*$/u.test(s) || (/[A-Z]\d{0,2}['’′]*\.\p{Ll}{2,}\s*=/u.test(s) && !s.includes(','));
const markActions = (line, code) => line.replace(ACTION, (all, inside) => (isAction(inside) ? code(all) : all));

/* ─────────────────────────────── sets told by a condition: {a^n b^n | n ≥ 1} ─────────────────────────────── */

const IN_SET = /⇒(?:\s?[*∗+](?=\s))?|\^\{[^{}]{1,12}\}|_\{[^{}]{1,8}\}|\^\(([^()]{1,12})\)|>=|<=|!=|[≥≤≠∈∉∀∃{}]|\*(?![\p{L}\p{N}(])|[⁰¹²³⁴-⁹⁺⁻ⁿⁱᵏᵐ]+|\p{LC}[\p{LC}’'-]*\p{LC}/gu;
const AS_TEX = { '>=': '\\geq ', '≥': '\\geq ', '<=': '\\leq ', '≤': '\\leq ', '!=': '\\neq ', '≠': '\\neq ', '∈': '\\in ', '∉': '\\notin ',
  '∀': '\\forall ', '∃': '\\exists ', '{': '\\{', '}': '\\}' };
// aab, xy, aSb: symbols side by side, not a word of the condition
const LETTER_RUN = /^(?:[a-d]{2,}|[u-z]{2,4}|[u-z][a-d][u-z]|[A-Z]{2}|[a-z]{1,3}[A-Z][a-z]{0,3})$/;

function setText(part) {
  return part.trim().replace(IN_SET, (x, power, at, whole) => {
    if (AS_TEX[x]) return AS_TEX[x];
    if (x[0] === '⇒') return x.length < 2 ? '\\Rightarrow ' : `\\Rightarrow^{${x.endsWith('+') ? '+' : '*'}} `;
    if (power) return `^{${power}}`;
    if (/^[\^_]/.test(x)) return x;
    if (x === '*') return /[\p{L}\p{N})}]/u.test(whole[at - 1] || '') ? '^{*}' : '*';
    if (/^[⁰¹²³⁴-⁹⁺⁻ⁿⁱᵏᵐ]/.test(x)) return `^{${x.normalize('NFKD').replace(/\u2212/g, '-')}}`;
    return LETTER_RUN.test(x) ? x : `\\text{ ${x} }`;
  }).replace(/ \} *\\text\{ /g, ' ');
}

/** {w | w contient aa}, {(x, y) ∈ ℝ² | x ≤ y}: { tex, end }. Null for { lettre | chiffre }, {+ | -}, a block of code. */
export function builtSetAt(s, i) {
  if (s[i] !== '{') return null;
  let depth = 0, round = 0, bar = -1, end = -1;
  for (let k = i; k < s.length && k < i + 260; k++) {
    const c = s[k];
    if (/[\n`$\uE0F4\uE0F3&%#~]/.test(c) || (c === '\\' && s[k + 1] !== '|')) return null;
    if (c === '{') depth++;
    else if (c === '}') { if (!--depth) { end = k; break; } }
    else if (c === '(') round++;
    else if (c === ')') round--;
    else if ((c === '|' || c === '∣') && depth === 1 && round <= 0 && bar < 0) {
      if (s[k + 1] === '|') return null;
      bar = k;
    }
  }
  if (end < 0 || bar < 0) return null;
  const left = s.slice(i + 1, bar).replace(/\\$/, ''), right = s.slice(bar + 1, end);
  if (!left.trim() || /\p{LC}{4}/u.test(left)) return null;
  if (!/[=<>≤≥≠∈∉⊂⊆⇒]/.test(right) && !(right.match(/\p{L}{3,}/gu) || []).some((w) => !LETTER_RUN.test(w))) return null;
  return { tex: `\\{${setText(left)} \\mid ${setText(right)}\\}`, end: end + 1, strong: true, set: true };
}

/* ─────────────────────────────── regular expressions: (a|b)*abb ─────────────────────────────── */

const TEX_GAP = /(?:\s|~|\{\}|\\(?:left|right|displaystyle|[bB]igg?[lr]?)(?![A-Za-z])|\\[,;:!> ])+/y;
const TEX_NAME = /\\(varepsilon|epsilon|lambda|Lambda|emptyset|varnothing|Sigma|alpha|beta|gamma|omega)(?![A-Za-z])/y;
const TEX_WORD = /\\(?:text(?:it|bf|rm|tt|sf)?|math(?:rm|it|bf|tt|sf)|operatorname)\s*\{\s*([^{}]*?)\s*\}/y;
const INDEX = /\s*_\s*(?:\{([^{}]{1,8})\}|([A-Za-z0-9]))|([₀-₉]+)/y;
const CLASS = /\[\^?(?:\\.|[^\][\\\n`$\uE0F4])(?:\\.|[^\][\\\n`$\uE0F4]){0,40}\]/y;
const RANGED = /[a-z]\s*-\s*[a-z]|[A-Z]\s*-\s*[A-Z]|\d\s*-\s*\d|\\[tnrfsdw]/;
const POST = /\^\s*(?:\{\s*(\*|\+|\\ast|\\star)\s*\}|(\*|\+|\\(?:ast|star)(?![A-Za-z])))|([*∗⋆])(?!\*)|(⁺)|(\?)|(\+)(?!\+)/y;

// ls | wc: a pipe between two commands
const PIPE = /(?:^|\|)\s*(?:ls|cat|wc|grep|sort|uniq|head|tail|cut|awk|sed|more|less|tee|tr|xargs|find|ps|echo)(?![\p{L}\p{N}_])/u;

/**
 * The pieces of a regular expression, (a|b)*abb as typed or as (a \mid b)^{*} abb in a formula: [{ k, v }].
 * Null for anything else: something in it must be sure (a choice, a star, a class of characters).
 */
export function regexOf(text, tex = false) {
  const s = String(text).trim(), list = [];
  if (!tex && s.includes('|') && PIPE.test(s)) return null;
  let i = 0, depth = 0, real = false, big = false, last = '', m;
  const after = () => /^(?:close|set|post|power|code|sym)$/.test(last);
  const put = (k, v, end) => { list.push({ k, v }); last = k; i = end; };
  while (i < s.length) {
    const c = s[i];
    if ((m = at(tex ? TEX_GAP : /\s+/y, s, i))) { i += m[0].length; continue; }
    if ((m = at(tex ? /\\(?:mid|vert)(?![A-Za-z])|\\?\|(?!\|)/y : /\\?\|(?!\|)/y, s, i))) {
      if (!after()) return null;
      real = true;
      put('or', '|', i + m[0].length);
    } else if (c === '(') { depth++; put('open', c, i + 1); }
    else if (c === ')') {
      if (!after() || --depth < 0) return null;
      put('close', c, i + 1);
    } else if ((m = at(CLASS, s, i))) {
      // [(1 + 2) \times 3]: brackets of a calculation
      if (tex && /\\(?:times|cdot|div|pm|cup|cap|in|to|leq?|geq?|neq?|frac|sqrt|wedge|vee|land|lor)(?![A-Za-z])/.test(m[0])) return null;
      if (RANGED.test(m[0])) real = true;
      put('set', tex ? m[0].replace(/\\([_$%&#])/g, '$1').replace(/\s+/g, '') : m[0], i + m[0].length);
    } else if (/[-−+*/=<>.]/.test(c) && (/[-−]/.test(c) || !after()) && /^\s*(?:$|[|)?]|\\(?:mid|vert|right)(?![A-Za-z]))/.test(s.slice(i + 1))) {
      put('code', c === '−' ? '-' : c, i + 1);      // (+|-)?: a sign of the language
    } else if ((m = at(POST, s, i))) {
      const end = i + m[0].length, next = s[skip(s, end)] || '';
      // a + b: a choice in some books; [0-9]+ is a repetition
      if (m[6] && next && !/[)|*?\]]/.test(next) && !(tex && /^\\(?:mid|vert|right)/.test(s.slice(skip(s, end))))) {
        if (!after()) return null;
        put('plus', '+', end);
        continue;
      }
      if (!after()) return null;
      real = true;
      put('post', m[5] || m[6] || (m[4] || (m[1] || m[2]) === '+' ? '^+' : '*'), end);
    } else if ((m = at(/\^\s*(\{[^{}]{1,12}\}|[A-Za-z0-9])|([ⁿᵐᵏ²³])/y, s, i))) {
      if (!after()) return null;
      put('power', m[2] ? `^{${m[2].normalize('NFKD')}}` : `^${m[1]}`, i + m[0].length);
    } else if ((m = at(tex ? /\\(?:c|l)?dots(?![A-Za-z])|…|\.{3}/y : /…|\.{3}/y, s, i))) put('sym', '\\dots', i + m[0].length);
    else if ((m = at(tex ? /\\(?:backslash\s*|textbackslash\s*)?([.*+?])/y : /\\[^\s\p{L}\p{N}]|\\[tnrfsdw](?![A-Za-z])/uy, s, i))) put('code', tex ? `\\${m[1]}` : m[0], i + m[0].length);
    else if ((m = at(tex ? /\\cdot(?![A-Za-z])|[.·]/y : /[.·•]/y, s, i))) {
      const next = s[skip(s, i + m[0].length)] || '';
      // .* : any character; a.b: one after the other
      if (/[*+?]/.test(next)) put('code', '.', i + m[0].length);
      else if (!after() || !next) return null;
      else put('dot', '.', i + m[0].length);
    } else if ((m = at(tex ? /\\(cup|cap)(?![A-Za-z])|[∪∩]/y : /[∪∩]/y, s, i))) {
      if (!after()) return null;
      put('join', m[1] === 'cap' || c === '∩' ? '\\cap' : '\\cup', i + m[0].length);
    } else if (!tex && (m = at(/'(?:\\.|[^'\\\n]){1,12}'|"(?:\\.|[^"\\\n]){1,24}"|\{[A-Za-z_]\w*\}|\{\d+(?:,\d*)?\}/y, s, i))) put('code', m[0], i + m[0].length);
    else {
      let v = null, end = i;
      if (tex && (m = at(TEX_WORD, s, i))) {
        if (/^(?:[a-d]{2,}|[01]+)$/.test(m[1])) v = m[1].split('').join(' ');
        else if (/^[\p{L}][\p{L}\p{N}_-]*$/u.test(m[1])) v = m[0];
        else if (/^[^\s\p{L}\p{N}\\]{1,2}$/u.test(m[1])) { put('code', m[1], i + m[0].length); continue; }
      } else if (tex && (m = at(TEX_NAME, s, i))) v = m[0];
      else if (LETTERS[c]) { m = [c]; v = `\\${LETTERS[c]}`; }
      else if ((m = at(/[A-Za-zÀ-ÿ]+/y, s, i))) {
        const run = tex && !(m[0].length > 3 && /[aeiouy]/.test(m[0])) && !/^(?:id|num)$/.test(m[0]) ? [m[0], 'letters'] : lettersOf(m[0]);
        // E.val is an attribute
        if (!run || (!tex && last === 'dot' && m[0].length > 1 && run[1] !== 'letters')) return null;
        v = run[1] === 'letters' ? run[0].split('').join(' ') : run[0];
        const digits = at(/\d{1,2}(?!\d)/y, s, i + m[0].length);
        if (digits && !tex) { v += digits[0]; m = [m[0] + digits[0]]; }
      } else if ((m = at(/[01]+(?!\d)/y, s, i))) v = m[0].split('').join(' ');
      else if ((m = at(tex ? /\d(?!\d)/y : /\d+/y, s, i))) { v = m[0]; big = true; }
      if (v === null) return null;
      end = i + m[0].length;
      const index = at(INDEX, s, end);
      if (index) { v += `_{${(index[1] || index[2] || index[3].normalize('NFKD')).trim()}}`; end += index[0].length; }
      if ((m = at(/['’′]{1,2}/y, s, end))) { v += "'".repeat(m[0].length); end += m[0].length; }
      put('sym', v, end);
    }
  }
  if (depth || !real || !after()) return null;
  // 2 * n is a product unless it stands next to a choice
  if (tex && big && !list.some((t) => t.k === 'or')) return null;
  return list;
}

// the names a book gives to its classes of characters: lettre (lettre | chiffre)*
const CLASS_NAME = /^(?:lettres?|chiffres?|letters?|digits?|alpha|alphanum|id|num|signe|sign|exp|exposant|fraction|opt\w*)\s/i;

/** Where a regular expression typed at line[i] may stop, the longest first. */
function regexEnds(line, i, row) {
  const ends = [];
  let depth = 0;
  for (let k = i; k <= line.length && k < i + 120; k++) {
    const c = line[k];
    if (c === undefined || c === ASIDE || c === MARK || c === '`') { if (!depth) ends.push(k); break; }
    if (c === '\\') { k++; continue; }
    if (row && c === '|' && !depth) { ends.push(k); break; }
    if (c === '(' || c === '[') depth++;
    else if (c === ')' || c === ']') { if (--depth < 0) { ends.push(k); break; } }
    else if (!depth && /\s/.test(c)) {
      ends.push(k);
      if (!/^\s*(?:\|(?!\|)|[([])/.test(line.slice(k, k + 8)) && !/\|\s*$/.test(line.slice(i, k))) break;
    } else if (!depth && /[,;:!]/.test(c)) { ends.push(k); break; }
  }
  return ends.reverse().slice(0, 6);
}

/** True for what can only be a regular expression: 2*x, vrai | faux, (voir plus bas)? and [3] are not. */
function sureRegex(text) {
  // (id + id * id a deux arbres): a star of an expression touches what it repeats, and words side by side are a sentence
  if (text.length < 2 || !/[|*+∗⁺]|\[[^\]]*[-–\\]/.test(text) || /\s[*∗]\s|\p{L}['’]\p{L}{2}/u.test(text)) return false;
  if ((text.match(/\p{L}{2,}(?=\s+\p{L}{2,})/gu) || []).some((w) => !CLASS_NAME.test(`${w} `))) return false;
  const bare = text.replace(/\[[^\]]*\]|\{[^}]*\}/g, '').replace(/[A-Za-z]\d/g, 'x');
  if (!text.includes('|') && (/[2-9]/.test(bare) || (/[01]/.test(bare) && /[A-Za-z]/.test(bare)))) return false;
  const list = regexOf(text);
  if (!list) return false;
  if (list.some((t) => (t.k === 'set' && RANGED.test(t.v)) || (t.k === 'post' && t.v !== '?'))) return true;
  return list.some((t) => t.k === 'or') && !/[A-ZÀ-Þ][a-zà-ÿ]{2}/.test(text);
}

/** Where the phrases in italics or in bold of a line start, with where they end. */
function phrasesOf(line) {
  const found = new Map();
  for (const m of line.matchAll(PHRASE)) {
    if (/\s/.test(m[3]) && /\p{L}{3}/u.test(m[3])) found.set(m.index + m[1].length + m[2].length, m.index + m[0].length);
  }
  return found;
}

/** (a|b)*abb, r = [0-9]+, id → lettre (lettre | chiffre)* typed in a sentence, each as inline code. */
function markRegexes(line, code) {
  if (!/[|*+∗⁺]|\[[^\]\n]*[-–\\]/.test(line)) return line;
  const row = /^\s*\|/.test(line), phrases = phrasesOf(line);
  let done = '', from = 0;
  for (let i = 0; i < line.length; i++) {
    if (phrases.has(i)) { i = phrases.get(i) - 1; continue; }
    if (!/[([A-Za-zÀ-ÿ01ε∅Σλ.]/.test(line[i])) continue;
    // l'*axiome*: a word in italics, not the letter l and two stars
    if (/^(?:[cdjlmnst]|[CDJLMN])['’](?:\*{1,3}|_{1,3})\p{L}{2}/u.test(line.slice(i, i + 8))) continue;
    // **(a|b)*abb**: the stars that open an emphasis close it
    const stars = (/(?:^|[\s([«"“:,;|])(\*{1,3})$/.exec(line.slice(Math.max(0, i - 5), i)) || ['', ''])[1];
    if (!stars && /[\p{L}\p{N}_\\)\]*+?'’|^}]/u.test(line[i - 1] || ' ')) continue;
    const left = (/(?:^|[\s(:,;«])((?:[a-z][a-z_]{0,20}|[A-Z])\d?\s*(?:→|->|=)\s*)$/.exec(line.slice(from, i)) || ['', ''])[1];
    // **Expression régulière : (a|b)*abb**
    const bold = stars ? [] : line.slice(0, i).match(/\*{2,3}/g) || [], closing = stars || (bold.length % 2 ? bold[bold.length - 1] : '');
    let text = '';
    for (const end of regexEnds(line, i, row)) {
      text = line.slice(i, end).replace(/[.\s]+$/, '');
      if (closing && text.endsWith(closing)) text = text.slice(0, -closing.length);
      // "les mots de (a|b)*", "(a) (a|b)*": the word and the mark of the question stand before it
      // (on empile | et on avance: a sign of the sentence, not a choice)
      const spoken = !left && !stars && (ACTING.test(text.split('|')[0]) || /^\s+(?:et|puis|par|car|on|to|we|and|then|because)(?!\p{L})/u.test(text.split('|')[1] || ''));
      if (!spoken && sureRegex(text) && !(!left && /^(?:\(\w{1,3}\)|\p{L}{2,})\s+[([\p{L}]/u.test(text) && !CLASS_NAME.test(text))) break;
      text = '';
    }
    if (!text) continue;
    // L((a|b)*) = {ε, a, b, aa, …}
    if (!stars && text.endsWith(')')) text += (/^\s*=\s*\{[^{}|\n]*\}/.exec(line.slice(i + text.length)) || [''])[0];
    const start = stars ? i : i - left.length;
    done += line.slice(from, start) + code(line.slice(start, i) + text);
    from = i + text.length; i = from - 1;
  }
  return done + line.slice(from);
}

/* ─────────────────────────────── the text ─────────────────────────────── */

const CODE = /``(?!`)(?:[^`\n]|`(?!`))+``(?!`)|`[^`\n]+`/g;

/**
 * What is typed in a grammar answer, its rules, sets, traces and stacks written as formulas or as code.
 * `formulas`: replaceMath (speechmath.js). `say`: { signs, to, dollar }, the words for a sign alone in a cell,
 * for an arrow after a name, and for the end marker.
 */
export function typedGrammar(text, formulas, say) {
  const aside = [];
  const hide = (s) => ASIDE + String.fromCharCode(FIRST + aside.push(s.replace(/\s+(\$+)$/, (_, end) => end)) - 1);
  const code = (s) => hide(`\`${s.split(MARK).join('$')}\``);
  const hideCode = (s) => s.replace(CODE, (c) => code(c.slice(1, -1)));
  let s = formulas(String(text).replace(CODE, hide), (tex, display) => hide(display ? `$$${tex}$$` : `$${tex}$`), MARK);
  s = s.split('\n').map((line) => {
    if (/^\s*\|?[\s|:-]*$/.test(line)) return line;
    // (∣ typed for the bar of a choice)
    if (line.includes('∣') && !/^\s*\|/.test(line) && /→|->|::=/.test(line)) line = line.replace(/ ∣ /g, ' | ');
    line = hideCode(markNamed(line));
    line = markChains(markTraces(markTokens(hideCode(markDerivations(line)), code), hide), hide);
    line = markActions(hideCode(markRules(line, /^\s*\|/.test(line))), code);
    line = markRegexes(line, code);
    line = markAttributes(hideCode(markWords(line)), hide, code);
    return nameAlone(markStacks(markSigns(line, say.signs), code), say.signs)
      .replace(/((?:^|[|,:;])\s*)([()[\]*+/])(?=\s*(?:[|,;]|$))/g, (_, pre, c) => pre + say.signs[c])
      .replace(/(^|[^\w\uE0F4])([A-Z]'*)\s*(?:→|->)\s*/g, (_, pre, left) => `${pre}${left} ${say.to} `)
      .split(MARK).join(say.dollar);
  }).join('\n');
  // (a formula may stand in a formula put aside: from the last to the first)
  for (let k = 0; k < 3 && s.includes(ASIDE); k++) s = s.replace(/\uE0F4([\uE100-\uF8FF])/g, (all, c) => aside[c.charCodeAt(0) - FIRST] ?? all);
  return s;
}

/** Inline code that is one formula or one trace, as TeX: `Premier(E) = {(, id}`, `q0 --a--> q1`. Null for other code. */
export function formulaOf(code) {
  const s = code.trim(), values = equationAt(s, 0);
  if (values && values.end === s.length) return values.code ? null : values.tex;
  if (!/[([{]|[-–—─→]/.test(s)) return null;
  const chain = chainAt(s, 0, s.includes('{') && /^[A-ZΣΓ][\w₀-₉]{0,3}['’]?\s*[=∪∩⊂⊆∖]/.test(s));
  if (chain && chain.end === s.length) return chain.tex;
  const state = new RegExp(`^${STATE}(?=\\s*[-–—─→])`, 'u').exec(s), trace = state && traceAt(s, 0, state[0]);
  return trace && trace.end === s.length ? trace.tex : null;
}
