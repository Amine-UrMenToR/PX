// A probability answer where the AI forgot the dollars ("P(A ∩ B) = 0,3"), put a formula between code
// marks (`P(A|B)`), or typed words in a formula as they are ($P(pile)$). All of it becomes formulas, so
// it is read like the others. For the voice only: the screen keeps what fixMath() gives.
import { fixMath, fixTex } from './mathfix.js';

// ── words in a formula ──
const L = 'A-Za-zÀ-ÖØ-öø-ÿœŒ';
const WORD = `(?:(?:[ldnscjmtLDNSCJMT]|[Qq]u)['’])?[${L}]{2,}(?:-[${L}]+)*`;
const ORDINAL = `\\d+(?:ère|er|re|nde|nd|ème|e|st|rd|th)(?![${L}])`;
const PHRASE = new RegExp(`\\\\[A-Za-z]+|(?:${ORDINAL} +)?${WORD}(?: +(?:${WORD}|${ORDINAL}|\\d+(?![\\d.,])|[${L}](?![${L}(_^])))*`, 'g');
const KEPT = /(\\(?:text[a-z]*|mbox|operatorname\*?|math[a-z]+|begin|end|color)\s*\{[^{}]*\})/;
const isWord = (w) => (w.length > 3 && /[a-zà-ÿ]{3}/.test(w) && /[aeiouyà-ÿœ]/i.test(w))
  || /^(?:as|roi|six|dix|sac|non|oui|pas|ace|red|odd|win)$/i.test(w);
/** $P(pile)$, $\{pile, face\}$: words without an accent, which fixTex() cannot tell from a product. */
function plainWords(tex) {
  return tex.split(KEPT).map((part, k) => (k % 2 ? part : part.replace(PHRASE, (run, at, whole) => {
    if (run[0] === '\\' || !run.split(/ +/).some(isWord)) return run;
    return /[_^]\s*$/.test(whole.slice(0, at)) ? `{\\text{${run}}}` : `\\text{${run}}`;
  }))).join('');
}

// ── maths typed in a sentence ──
// A small reader of maths. Each part takes a line `s` and a place in it, and gives where the maths ends
// and its LaTeX, or null when there is no maths there. Only the line is looked at, so an answer that
// arrives by pieces is read like the whole one.
const UP = '²³¹⁰ⁱ⁴-⁾ⁿᵃᵇᶜᵈᵉᵏˡᵐᵒᵖʳˢᵗᵘᵛʷˣʸᶻʲ', DOWN = '₀-₎ₐ-ₜᵢᵣᵤᵥⱼ', GAP = '[ \\t\\u00a0\\u202f]';
const RAISED = new RegExp(`^[${UP}](?:[·.,/]?[${UP}])*`), LOWERED = new RegExp(`^[${DOWN}](?:[,.]?[${DOWN}])*`);
const SPACES = new RegExp(`^${GAP}*`);
/** ⁻⁰·⁵ˣ is -0,5x. */
const fullSize = (small) => small.normalize('NFKC').replace(/\u2212/g, '-').replace(/(\d)[·.](?=\d)/g, '$1{,}');
const HELD = /^\uE0F2\d+\uE0F3/;                                   // a formula that was there already
const PAIR = { '(': ')', '{': '}', '[': ']' };
/** Just after the bracket that closes s[i], or -1. (]0 ; 1] is an interval: its brackets don't count.) */
function closing(s, i) {
  const open = [PAIR[s[i]]];
  for (let k = i + 1; k < s.length; k++) {
    const c = s[k];
    if (c === '(' || c === '{' || (c === '[' && s[i] === '[')) open.push(PAIR[c]);
    else if (c === open[open.length - 1]) { open.pop(); if (!open.length) return k + 1; }
    else if (c === ')' || c === '}') return -1;
  }
  return -1;
}
/** "n ; p", "A | B", "X = 1": what stands between two brackets, when all of it is maths. */
function list(text, ctx) {
  const s = /^\s*\d+(?:,\d+){2,}/.test(text) ? text.replace(/,(?=\S)/g, ', ') : text;                 // {0,1,2,3}
  for (let i = 0, tex = '';;) {
    const start = i + /^\s*/.exec(s.slice(i))[0].length, x = maths(s, start, ctx, true);
    if (!x) return null;
    const between = /^\s*(?:[,;]|\\?\||\\mid(?![A-Za-z]))\s*/.exec(s.slice(x.end));
    tex += x.tex + (between ? between[0].replace('\\|', '|') : '');
    if (!between) return /\S/.test(s.slice(x.end)) ? null : tex;
    i = x.end + between[0].length;
  }
}
/** The same with words: "X = 2 et Y = 3", "au moins un 6". */
const said = (s, ctx) => through(s, ctx, true, (x) => x.sure || x.relation || x.op || /^[A-Z](?![A-Za-z])/.test(x.tex), (tex) => tex);
const inside = (s, ctx) => (s.includes('\\') ? s : list(s, ctx) ?? said(s, ctx)).trim();
const EXPONENT = /^\^\s*(?:(\*|[-+−]?∞|[-+−](?:\d+(?:[.,]\d+)?)?[a-zλμθ]{0,2}(?![A-Za-z]))|(\d+(?:[.,]\d+)?|[A-Za-zλμ]))/;
const AFTER_E = /^\^\s*([-+−]?(?:\d+(?:[.,]\d+)?)?[a-zλμθ]{0,2})(?![A-Za-z])/;
/** What hangs on the thing that ends at s[k]: indices, exponents, A', n!. */
function hung(s, k, base, ctx) {
  const got = { end: k, tex: '', index: false, power: false };
  for (;;) {
    const t = s.slice(got.end, got.end + 200);
    let m = /^([_^]) *([({])/.exec(t), more;
    if (m) {
      const end = closing(s, got.end + m[0].length - 1);
      if (end < 0) return got;
      more = `${m[1]}{${inside(s.slice(got.end + m[0].length, end - 1), ctx)}}`;
      got.end = end;
    } else if ((m = RAISED.exec(t))) more = `^{${fullSize(m[0])}}`;
    else if ((m = LOWERED.exec(t))) more = `_{${fullSize(m[0])}}`;
    else if ((m = /^_([A-Za-z0-9\u0370-\u03ff]+)/.exec(t))) more = `_{${m[1]}}`;
    else if ((m = base === 'e' ? AFTER_E.exec(t) : EXPONENT.exec(t)) && (m[1] || m[2])) more = `^{${(m[1] || m[2]).replace('−', '-')}}`;
    else if (/[A-Za-z}]$/.test(base) && (m = /^['′’](?!\p{LC})/u.exec(t))) more = "'";
    else if (/(?:^.|\d|\))$/.test(base) && (m = /[\dnk)]$/.test(base) ? /^!/.exec(t) : /^!(?!=)/.exec(t))) more = '!';
    else return got;
    if (more[0] === '_') got.index = true;
    if (more[0] === '^') got.power = true;
    if (!/^[_^] *[({]/.test(t)) got.end += m[0].length;
    got.tex += more;
  }
}
const FUNCTION = /^(?:ln|log|exp|max|min)$/, WORDY = /^(?:P|E|V|N|n|Var|Card|card|Esp)$/;
const CALL = /^(?:[Vv]ar|[Cc]ov|[Cc]ard|[Cc]orr|Esp|exp|ln|log|max|min|[PpEVFfgGhHQσΦφρ])(?![\p{LC}\d])/u;
const LAW = /^(?:\\mathcal\{[A-Z]\}|[BPGEUHN]|[A-Z][a-zé]{2,}) ?(?=\()/;
const PRODUCT = /^(?:npq|np|nq|pq|nk|kp|kx|xf|xy|[ab][XYxy])(?![\p{LC}\d])/u;
const SHORT = /^(?:Med|Me|Mo|EI|IQR|CV|Cv|[xynfpcdaNF]i)(?![\p{LC}\d])/u;
const SETS = { ℕ: 'N', ℝ: 'R', ℤ: 'Z', ℚ: 'Q' };
/** The one thing that stands at s[k]: a number, a letter, P(…), a bracket, a root. `loose`: between brackets, where all is maths. */
function atom(s, k, ctx, loose) {
  const t = s.slice(k, k + 400), c = t[0];
  const give = (end, tex, what) => { const h = hung(s, end, tex, ctx); return { ...what, end: h.end, tex: tex + h.tex, index: h.index, power: h.power, sure: !!what.sure || (h.power && !/^[mshgldc]$/.test(tex)) || (h.index && /\p{LC}/u.test(tex)) }; };
  let m = HELD.exec(t);
  if (m) return { ...give(k + m[0].length, m[0], { named: true }), held: true };
  if (/^[-−–+](?=[\d\p{LC}(√∞Σ∑∫\\\uE0F2])/u.test(t)) { const x = atom(s, k + 1, ctx, loose); return x && { ...x, tex: (c === '+' ? '+' : '-') + x.tex }; }
  if ((m = /^(?:√|(?:sqrt|racine)(?= *\()) */.exec(t))) {                                            // √(npq), √V(X), √1,6
    const at = k + m[0].length, end = s[at] === '(' ? closing(s, at) : -1;
    if (end > 0) return give(end, `\\sqrt{${inside(s.slice(at + 1, end - 1), ctx)}}`, { named: true, sure: true });
    let x = atom(s, at, ctx, loose), more;
    if (!x) return null;
    while (!x.number && s[x.end] === '(' && (more = atom(s, x.end, ctx, loose))) x = { ...more, tex: x.tex + more.tex };
    return { ...x, tex: `\\sqrt{${x.tex}}`, number: false, named: true, sure: true };
  }
  if ((m = /^[Σ∑∏∫] ?/.exec(t))) {                                                                  // Σ nᵢxᵢ, Σ(k=0 à n) pₖ, ∫₀⁴ f(x) dx
    const at = k + 1, sign = { '∏': '\\prod', '∫': '\\int' }[c] ?? '\\sum';
    const range = /^ *\( *([a-z]) *(?:=|allant de|de) *([\w-]+) *(?:à|to|→|->|\.\.\.?|…) *([\w+∞-]+) *\)/.exec(s.slice(at)) ?? /^_([a-z]) *= *(\d+)\^([\w+∞-]+)/.exec(s.slice(at));
    const h = range ? { end: at + range[0].length, tex: `_{${range[1]} = ${range[2]}}^{${range[3]}}` } : hung(s, at, sign, ctx);
    const x = atom(s, h.end + SPACES.exec(s.slice(h.end))[0].length, ctx, loose);
    return x && { ...x, tex: `${sign}${h.tex} ${x.tex}`, number: false, named: true, sure: true, sum: true, integral: c === '∫' };
  }
  if ((m = /^lim(?!\p{LC})/u.exec(t))) {                                                             // lim pₙ, lim(n→+∞) pₙ
    const to = /^ *_? *[({]? *([a-z]|[ₙₖₓₜ]) *(?:→|⟶|->|\\to(?![A-Za-z])) *([-+−]?) *(∞|\\infty|\d+|[a-z](?![a-z]))[⁺⁻]? *[)}]?/.exec(s.slice(k + 3));
    const at = k + 3 + (to ? to[0].length : 0), x = atom(s, at + SPACES.exec(s.slice(at))[0].length, ctx, loose);
    return x && { ...x, tex: `\\lim${to ? `_{${fullSize(to[1])} \\to ${to[2].replace('−', '-')}${to[3]}}` : ''} ${x.tex}`, number: false, named: true, sure: true, sum: true };
  }
  // C(n,k) is written C with n below and k above
  if ((m = /^([CA])\( *(\d+|[a-zN](?: ?[-+−] ?\d+)?) *[,;] *(\d+|[a-zN](?: ?[-+−] ?\d+)?) *\)/.exec(t))) return give(k + m[0].length, `${m[1]}_{${m[2]}}^{${m[3]}}`, { named: true, call: true, sure: true });
  if ((m = CALL.exec(t))) {                                                                         // P(A), F_X(x), Var(X), P (A)
    const h = hung(s, k + m[0].length, m[0], ctx), apart = s[h.end] === ' ', at = h.end + (apart ? 1 : 0);
    const end = /[([{]/.test(s[at] ?? '') && !(s[at] === '{' && !/^P/.test(c)) ? closing(s, at) : -1;
    if (end > 0) {
      const words = s.slice(at + 1, end - 1), all = list(words, ctx), some = all ?? (WORDY.test(m[0]) && !apart ? said(words, ctx) : null);
      if (some != null && !(apart && !/[A-ZΩ\uE0F2]|^x$/.test(words))) {
        const name = FUNCTION.test(m[0]) ? `\\${m[0]}` : m[0].length > 1 ? `\\operatorname{${m[0]}}` : m[0];
        return give(end, `${name}${h.tex}${s[at] === '{' ? '\\{' : s[at]}${some}${s[at] === '{' ? '\\}' : PAIR[s[at]]}`, { named: true, call: true, sure: true });
      }
    }
  }
  if ((m = /^\d{1,3}(?:[\u00a0\u202f]\d{3})+(?:[.,]\d+)?|^\d+(?:[.,]\d+(?![.,]?\d))?/.exec(t))) {
    const end = k + m[0].length;
    if (/^(?:e|er|re|ère|ème|nde?|st|th|rd)(?![\p{LC}\d^⁻²³¹⁰-⁹ˣᵗᵏⁿ])/u.test(s.slice(end)) || (/^\p{LC}{2}/u.test(s.slice(end)) && !atom(s, end, ctx, loose))) return null;   // 2e, 10cm
    return give(end, m[0], { number: true });
  }
  if (c === '\\') {                                                                                 // LaTeX without its dollars
    m = /^\\(?:[dt]?frac|binom)(?=\{)|^\\(?:overline|bar|hat|text|math[a-z]+|sqrt|operatorname|vec|tilde)(?=\{)|^\\(?:[a-z]*(?:alpha|beta|gamma|delta|lambda|mu|sigma|theta|phi|rho|pi)|Omega|Phi|Sigma|omega|infty|emptyset|varnothing|[lc]?dots)(?![A-Za-z])/.exec(t);
    if (!m) return null;
    let end = k + m[0].length;
    for (let n = /frac|binom/.test(m[0]) ? 2 : s[end] === '{' ? 1 : 0; n > 0; n--) { if (s[end] !== '{' || (end = closing(s, end)) < 0) return null; }
    return give(end, s.slice(k, end), { named: true, sure: true });
  }
  if ((m = /^([ℕℝℤℚ])([*⁺₊]*)/.exec(t))) return { end: k + m[0].length, tex: `\\mathbb{${SETS[m[1]]}}${m[2] ? `^{${m[2].normalize('NFKC')}}` : ''}`, named: true, sure: true };
  if ((m = /^(?:∅|∞|…|\.\.\.)/.exec(t))) return { end: k + m[0].length, tex: m[0], number: true };
  if ((m = PRODUCT.exec(t) ?? (loose ? /^[A-Z]{2,3}(?![\p{LC}\d])/u.exec(t) : null))) return give(k + m[0].length, m[0], { named: true });
  if ((m = SHORT.exec(t))) return give(k + m[0].length, m[0][1] === 'i' ? `${m[0][0]}_{i}` : m[0], { named: true });
  if ((m = /^([A-Za-z])(\d+)(?![\p{LC}\d]|[.,]\d)/u.exec(t))) return { ...give(k + m[0].length, `${m[1]}_{${m[2]}}`, { named: true }), sure: false };   // X1
  if ((m = /^(?:[\u0370-\u03ff]|[A-Za-z](?=[PEVFf]\()|[A-Za-z](?![\p{LC}\d]|['’]\p{LC}))/u.exec(t))) return give(k + 1, c, { named: true });
  if (c === '(') {
    const end = closing(s, k), words = s.slice(k + 1, end - 1), all = end < 0 ? null : list(words, ctx), one = all == null ? null : maths(words.trim(), 0, ctx, true);
    return all == null ? null : give(end, `(${all})`, { group: true, named: one.named, op: one.op, relation: one.relation, bare: !one.op && !one.call });
  }
  if (c === '{') {                                                                                  // {0, 1, 2}, {pile, face}
    const end = closing(s, k), words = s.slice(k + 1, end - 1), all = end < 0 ? null : list(words, ctx) ?? (/^[\p{LC}\s,;'’-]+$/u.test(words) ? words : null);
    return all == null ? null : give(end, `\\{${all}\\}`, { named: true, sure: true });
  }
  if (c === '|' && !ctx.row && (m = /^\|([^|]{1,60})\|(?!\|)/.exec(t))) { const all = list(m[1], ctx); return all == null ? null : give(k + m[0].length, `|${all}|`, { named: true, sure: true }); }
  if (c !== '[' && c !== ']') return null;
  let depth = 0, end = k + 1;
  for (; end < s.length && !(depth === 0 && /[[\]]/.test(s[end])); end++) depth += /[({]/.test(s[end]) ? 1 : /[)}]/.test(s[end]) ? -1 : 0;
  const body = s.slice(k + 1, end), ends = end < s.length ? /^([^;]+);([^;]+)$/.exec(body) ?? /^ *([-+−]?\d+|[a-z]) *,()? *([-+−]?\d+|[a-z]) *$/.exec(body) : null;
  if (ends) { const [a, b] = [ends[1], ends[3] ?? ends[2]].map((x) => list(x, ctx)); if (a != null && b != null) return { end: end + 1, tex: `${c}${a.trim()} ; ${b.trim()}${s[end]}`, named: true, sure: true }; }
  const close = c === '[' ? closing(s, k) : -1, all = close < 0 ? null : list(s.slice(k + 1, close - 1), ctx);
  return all == null ? null : give(close, `[${all}]`, { group: true, named: /\p{LC}/u.test(all), op: true, sure: false });
}
const SIGN = /^(?:(<=>|⇔|=>|⇒|<=|⩽|>=|⩾|!=|==?|[≠≤≥<>≈≃≅∈∉⊂⊆~∼↪⤳]|→|⟶|->|\\(?:Leftrightarrow|Rightarrow|iff|implies|leq?|geq?|neq?|approx|simeq|in|notin|subset|sim|to)(?![A-Za-z]))|([∩∪∖]|\\(?:cap|cup|setminus)(?![A-Za-z]))|([-−–+×·⋅÷/.*]|\\(?:times|cdot|div|pm)(?![A-Za-z])))/;
const AS_TEX = { '<=>': '\\Leftrightarrow ', '⇔': '\\Leftrightarrow ', '=>': '\\Rightarrow ', '⇒': '\\Rightarrow ', '<=': '\\leq ', '⩽': '\\leq ', '>=': '\\geq ', '⩾': '\\geq ', '!=': '\\neq ', '==': '=', '~': '\\sim ', '∼': '\\sim ', '↪': '\\sim ', '⤳': '\\sim ', '→': '\\to ', '⟶': '\\to ', '->': '\\to ', '*': '\\times ', '.': '\\cdot ', '−': '-', '–': '-' };
const LETTERS = /^-?(?:[npqkxtuzNλμσθρπ]|npq?|n?q|pq)$/;
const solid = (x) => x.number || x.index || x.power || x.group || x.call || x.held || LETTERS.test(x.tex);
const follows = (s, end, what) => what.test(s.slice(end, end + 12));
/** What comes after x in the formula, with what stands between them. */
function next(s, x, ctx, loose, all) {
  const c = s[x.end] ?? '', gap = SPACES.exec(s.slice(x.end))[0], at = x.end + gap.length;
  let y;
  // 2p, np(1-p), P(A)P(B)
  if (/[\p{LC}([√\\\uE0F2]/u.test(c) && !(c === '\\' && SIGN.test(s.slice(x.end))) && (/[([]/.test(c) || x.number || x.index || x.power || x.group || x.call || /[\u0370-\u03ff]$/.test(x.tex) || /^[A-Za-z]$/.test(x.tex))
    && (y = atom(s, x.end, ctx, loose)) && !(y.group && y.bare && x.number)) return { y, between: '', sure: !!(y.group && y.op) };
  if (gap && c !== '\n') {
    if (all.integral && follows(s, at, /^d[a-z](?![\p{LC}\d])/u)) return { y: { end: at + 2, tex: s.slice(at, at + 2), named: true }, between: '\\,' };
    // 10 x 0,2, unless x is the variable of the line
    if (follows(s, at, /^x[ \u00a0]+\S/) && (y = atom(s, at + 1 + SPACES.exec(s.slice(at + 1))[0].length, ctx, loose)) && (!ctx.x || ((x.number || x.call) && (y.number || y.call)))) return { y, between: ' \\times ', op: true, sure: solid(x) && solid(y) };
    // C(n,k) p^k (1-p)^(n-k), 0,3 pₙ, Σ xᵢ P(X = xᵢ)
    const free = loose || all.relation || all.sum || x.power;
    if ((free || x.call || (x.number && /[.,]/.test(x.tex))) && follows(s, at, /^[\p{LC}\d(√Σ∑∫\\]/u) && !(s[at] === '\\' && SIGN.test(s.slice(at))) && (y = atom(s, at, ctx, loose))) {
      const factor = s[at] === '(' ? y.op && !y.relation : /\d/.test(s[at]) ? y.power && !x.number
        : y.power || y.index || y.call || y.sum || /^\\(?:sqrt|[dt]?frac|binom)/.test(y.tex) || (free && (/^(?:[pqkλμθ]|npq?|pq)$/.test(y.tex) || (ctx.x && y.tex === 'x') || (all.integral && y.tex === 't')));
      if (factor && !((y.call || y.index) && x.number && all.relation && !all.sum && !loose && follows(s, y.end, /^ *(?:[=≈≤≥<>]|\\approx)/))) return { y, between: ' ' };
    }
  }
  const sign = SIGN.exec(s.slice(at, at + 20));
  if (!sign || follows(s, at, /^<\/?[a-z]+ *\/?>/)) return null;
  const from = at + sign[0].length, gap2 = SPACES.exec(s.slice(from))[0], mark = sign[0];
  if (mark === '.' && (gap || gap2 || x.number || !/[\p{LC}(]/u.test(s[from] ?? ''))) return null;
  if (mark === '*' && (s[from] === '*' || !gap !== !gap2)) return null;
  const law = /^(?:[~∼↪⤳→⟶]|->|\\sim)$/.test(mark) && /^[A-Z](?:_\{[^{}]*\})?$|^\uE0F2\d+\uE0F3$/.test(x.tex) ? LAW.exec(s.slice(from + gap2.length)) : null;
  if (law) {                                                                                        // X ~ B(10 ; 0,2)
    const open = from + gap2.length + law[0].length, end = closing(s, open), args = end < 0 ? null : list(s.slice(open + 1, end - 1), ctx), name = law[0].trim();
    if (args != null) return { y: { end, tex: `${name[0] === '\\' ? name : name.length > 1 ? `\\text{${name}}` : `\\mathcal{${name}}`}(${args})`, named: true, sure: true }, between: ' \\sim ', relation: true };
  }
  y = atom(s, from + gap2.length, ctx, loose);
  if (!y || (/^(?:→|⟶|->)$/.test(mark) && !(LETTERS.test(x.tex) && /^[-+]?(?:∞|\d)/.test(y.tex)))) return null;
  const numbers = x.number && y.number, bothSolid = solid(x) && solid(y);
  const sure = !!sign[2] || (/^[+÷×]$/.test(mark) ? true : /^[-−–]$/.test(mark) ? bothSolid && !numbers : !!sign[3] && bothSolid);
  return { y, between: gap + (AS_TEX[mark] ?? mark) + gap2, relation: !!sign[1], op: !!sign[3], sure };
}
/** The maths that starts at s[i], as far as it goes, and whether it surely is maths. */
function maths(s, i, ctx, loose = false) {
  let x = atom(s, i, ctx, loose), tex = '';
  if (!x) return null;
  const all = { sure: false, named: false, typed: false, relation: false, op: false, sum: false, integral: false, call: false };
  const take = (y, step = {}) => {
    const percent = /^[ \u00a0\u202f]?\\?%/.exec(s.slice(y.end, y.end + 3));
    tex += (step.between ?? '') + y.tex + (percent ? ' \\%' : '');
    if (percent) y.end += percent[0].length;
    all.sure = all.sure || (!y.held && y.sure) || !!step.sure; all.named = all.named || !!y.named; all.typed = all.typed || !y.held || !!step.between;
    all.relation = all.relation || !!step.relation; all.op = all.op || !!step.op; all.sum = all.sum || !!y.sum; all.integral = all.integral || !!y.integral; all.call = all.call || !!y.call;
    x = y;
  };
  take(x);
  for (let step; (step = next(s, x, ctx, loose, all));) take(step.y, step);
  // k = 0, 1, …, n
  const more = all.relation && x.number && !loose ? /^(?: *, *(?:\d+(?![.,]?\d)|…|\.\.\.|[nNk](?: *[-+] *1)?(?![\p{LC}\d'’])))+/u.exec(s.slice(x.end)) : null;
  if (more && /…|\.\.\./.test(more[0])) { tex += more[0]; x = { ...x, end: x.end + more[0].length }; }
  return { ...all, end: x.end, tex, sure: all.typed && (all.sure || all.relation) };
}
const VARIABLE = /(?:^|[^\p{LC}])[A-Za-z]\( *x *[)|]|[^\p{LC}]x[²³⁴ⁿ^₀-₉_]|(?:^|[^\p{LC}])dx(?!\p{LC})|\dx(?![\p{LC}\d])|(?:^|[^\p{LC}])x *(?:[<>≤≥∈=]|\\[lg]eq)|[<>≤≥=∈] *x(?![\p{LC}])(?! +[\d(])/u;
/** A line piece by piece: `take` says which maths to keep, `write` how it is written. */
function through(s, ctx, loose, take, write) {
  let out = '';
  for (let i = 0; i < s.length;) {
    const before = s.slice(Math.max(0, i - 2), i);
    const x = /[\p{LC}\d_\\'’^]$|\p{LC}-$/u.test(before) || /^(?:\d{1,2}\/\d{1,2}\/\d{2,4}|(?:19|20)\d\d[/-](?:19|20)\d\d)(?!\d)/.test(s.slice(i, i + 12)) ? null : maths(s, i, ctx, loose);
    if (x && take(x) && !/^-\p{LC}/u.test(s.slice(x.end))) { out += write(x.tex, out, s[x.end] ?? ''); i = x.end; continue; }
    const skip = /^(?:\d{1,2}\/\d{1,2}\/\d{2,4}(?!\d)|(?:19|20)\d\d[/-](?:19|20)\d\d(?!\d)|(?:[ldnscjmtLDNSCJMT]|[Qq]u)['’](?=[A-Zσ](?:[(₀-₉_]))|[\p{LC}\d]+(?:['’.,-]?[\p{LC}\d]+)*|\\[A-Za-z]+|\uE0F2\d+\uE0F3|\uE0F6\d+\uE0F7|[\s\S])/u.exec(s.slice(i))[0];
    out += skip;
    i += skip.length;
  }
  return out;
}
const STYLED = /[ℬℰℋ𝒜-𝔃ℙ𝔸-𝕫𝐀-𝑧𝚨-𝟋𝟙]/gu, SCRIPT = /[ℬℰℋ𝒜-𝔃]/u;
const OVER = /(^|[=(] *)(\(?)((?:\d+ )?[\p{LC}][\p{LC}\d '’-]{2,70}?)(\)?) *\/ *(\(?)((?:\d+ )?[\p{LC}][\p{LC}\d '’-]{2,70}?)(\)?)(?= *(?:[=≈.,;)]|$))/gu;
const COUNTED = /cas|nombre|effectif|total|somme|issues|tirages|number|cases|outcomes|sum/i;
/** One line, its plain maths between dollars. */
function convert(line, held) {
  let s = line.replace(STYLED, (c) => (c === '𝟙' ? '\\mathbb{1}' : SCRIPT.test(c) ? `\\mathcal{${c.normalize('NFKC')}}` : c.normalize('NFKC')))
    .replace(/<(su[bp])>([^<>]{1,30})<\/\1>/g, (_, how, x) => (/^(?:e|er|re|ère|ème|nde?|st|th|rd)$/.test(x) ? x : `${how === 'sub' ? '_' : '^'}{${x}}`));
  const ctx = { x: VARIABLE.test(s), row: /^\s*\|.*\|\s*$/.test(s) };
  if (ctx.row) s = s.replace(/(\| *)([xynfpcdaNF])i(?= *\|)/g, (_, bar, x) => `${bar}${x}_{i}`);
  // P(A) = cas favorables / cas possibles
  if (s.includes('/')) s = s.replace(OVER, (all, before, a, up, b, c, down, d) => (!!a !== !!b || !!c !== !!d || !(before.includes('=') || (COUNTED.test(up) && COUNTED.test(down)) || (/^\d/.test(up) && /^\d/.test(down))) || !/\p{LC}{3}/u.test(up) || !/\p{LC}{3}/u.test(down) ? all
    : `${before}\uE0F2${held.push(`\\frac{\\text{${up.trim()}}}{\\text{${down.trim()}}}`) - 1}\uE0F3`));
  const write = (tex, out, after) => `${/[$\uE0F3]$/.test(out) ? ' ' : ''}$${plainWords(fixTex(tex.replace(/\uE0F2(\d+)\uE0F3/g, (_, n) => ` ${held[n]} `))).trim()}$${/[$\uE0F2]/.test(after) ? ' ' : ''}`;
  // = np(1 - p)
  const start = /^[\s>*-]*(?=[=≈≤≥<>])/.exec(s), sign = start && SIGN.exec(s.slice(start[0].length));
  if (sign && sign[1]) {
    const at = start[0].length + sign[0].length + SPACES.exec(s.slice(start[0].length + sign[0].length))[0].length, x = maths(s, at, ctx);
    if (x && (x.sure || x.op)) return start[0] + write(`${sign[0]} ${x.tex}`, '', s[x.end] ?? '') + through(s.slice(x.end), ctx, false, (y) => y.sure, write);
  }
  return through(s, ctx, false, (x) => x.sure, write);
}
const CODE = /==|&&|\|\||"|;\s*$|^\s*=\s*[A-Z]{2}|[A-Za-z_]\w*\.[a-z_]\w*\(|[A-Z]{3,}[.(]|\b(?:import|print|def|while|return|range|select|from)\b/;
const ONLY_WORDS = /^[\p{LC}\s\d,.:;'’()«»?!-]*$/u;
/** A line without a trace of code whose maths can all be read: the same with its maths between dollars. Null otherwise. */
function noCode(line) {
  if (CODE.test(line)) return null;
  const s = probaMaths(line);
  return s.includes('$') && ONLY_WORDS.test(s.replace(/\$[^$]+\$/g, ' ')) ? s : null;
}
/** `P(A|B)`, `X`: maths between code marks. Real code gives null. */
function codeMaths(code) {
  const s = code.trim();
  if (/^[A-Za-zΩλμσθ](?:_\w)?['′]?$/.test(s)) return `$${s}$`;
  return noCode(s);
}
/** A block without a language whose lines are maths and words: its lines, or null. */
function blockMaths(block) {
  const m = /^```[ \t]*(?:text|txt|plaintext|maths?)?[ \t]*\n([\s\S]*?)\n?[ \t]*```$/.exec(block);
  const lines = m ? m[1].split('\n').filter((l) => l.trim()) : [], read = lines.map(noCode);
  return read.some((l) => l != null) && lines.every((l, k) => read[k] != null || (!CODE.test(l) && ONLY_WORDS.test(l))) ? lines.map((l, k) => read[k] ?? l).join('\n') : null;
}
const LAW_CALL = /((?:^|[^\p{LC}])(?:[Ll]ois?|suit|suivent|suivant|binomiale|[Pp]oisson|g[ée]om[ée]trique|exponentielle|uniforme|[Bb]ernoulli|distribution|follows)\s+)([BPGEUHN])(\((?:[^()A-Z=]|\([^()]*\))*\))/gu;
const PART = /```[\s\S]*?(?:```|$)|``(?!`)[^\n]*?[^`]``(?!`)|`[^`\n]+`|\\\$|\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?:\\.|[^$\\\n])+\$/g;
/** « A' est le contraire de A »: the mark is silent in a sentence. */
const PRIMED = /(^|[\s(«"“,;:])([A-Z])['’′](?=$|[\s.,;:!?)»"”])/gm;

/** $\text{P}(A)$, $\Pr(A)$, $5C2$: the usual letters. */
const usual = (tex) => tex.replace(/\\(?:text|mathrm|mathbf|mathsf|operatorname)\s*\{\s*([PEV])\s*\}(?=\s*(?:\\left\s*)?[([_])/g, '$1').replace(/\\Pr(?![A-Za-z])/g, 'P')
  .replace(/(^|[^\w^{\\])(\d+|n) ?C ?(\d+|k)(?!\w)/g, '$1C_{$2}^{$3}');
const TYPED = /[$`(=∩∪<>≤≥≈~√Σ∑∫|{[\]^_×+²³¹⁰-₎ₐ-ₜᵢᵏᵗˣⱼℕ]|\d *\/ *\d|\p{LC} *\/ *\p{LC}|\d!|(?:^|[^\p{LC}])[\dnpkxt] *[-−] *[\dnpkxt](?![\p{LC}\d])|[A-Z]['’′](?![A-Za-zÀ-ÿ])/u;
/** $\bar A, $$\frac{1}{2}: a dollar that nothing closes. */
export const UNCLOSED = /(?:\\?\$){1,2}(?=\\[A-Za-z]{2}|[A-Za-z][_^])/g;
const LEFT_OUT = /\\[A-Za-z]{2}|[_^]\{|\\\{/;
/**
 * The answer with all its maths between dollars. Same as fixMath() for a text that has none outside.
 * `delimit`: puts LaTeX written without dollars between dollars, for the lines this pass can't read whole.
 */
export function probaMaths(text, delimit = null) {
  const s = fixMath(text).replace(/(?:\\\$){1,2}(?=\\[A-Za-z]{2}|[A-Za-z][_^])/g, '');
  if (!TYPED.test(s)) return s;
  const held = [], kept = [];
  const hold = (tex) => `\uE0F2${held.push(tex) - 1}\uE0F3`, keep = (m) => `\uE0F6${kept.push(m) - 1}\uE0F7`;
  return s.replace(PART, (m) => {
    if (m.startsWith('```')) return keep(blockMaths(m) ?? m);
    if (m[0] === '`') {
      const read = m[1] === '`' ? null : codeMaths(m.slice(1, -1)), one = read && /^\$([^$]+)\$$/.exec(read);
      return one ? hold(plainWords(fixTex(one[1]))) : keep(read ?? m);
    }
    if (m === '\\$') return keep(m);
    return /^\$[^$]/.test(m) ? hold(plainWords(usual(m.slice(1, -1)))) : keep(m.slice(0, 2) + plainWords(usual(m.slice(2, -2))) + m.slice(-2));
  }).replace(PRIMED, (_, before, letter) => `${before}${hold(`${letter}'`)}`).replace(LAW_CALL, (_, before, law, args) => `${before}${hold(`\\mathcal{${law}}${args}`)}`)
    .split('\n').map((typed) => {
      // ("5 $": money, it opens no formula)
      const line = typed.replace(UNCLOSED, '').replace(/\$/g, () => keep('\\$')), read = convert(line, held);
      // \sum_{$k=1$}^{n}, \boxed{$A = 3$}: a command was cut in pieces
      if (!delimit || !LEFT_OUT.test(line) || !LEFT_OUT.test(read.replace(/\$[^$]+\$/g, ' '))) return read;
      const whole = delimit(line).replace(/\$([^$]+)\$/g, (_, tex) => hold(plainWords(usual(tex.replace(/\uE0F2(\d+)\uE0F3/g, (__, n) => ` ${held[n]} `)))));
      return convert(whole, held);
    }).join('\n')
    .replace(/\uE0F2(\d+)\uE0F3/g, (_, n) => `$${held[n]}$`).replace(/\uE0F6(\d+)\uE0F7/g, (_, n) => kept[n]);
}
