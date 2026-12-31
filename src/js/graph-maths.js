// What a graph needs to know about numbers: reading the ones the AI writes (0,25 · 0.25 · 3/8 ·
// \frac{3}{8} · 37,5 %), working out a function without ever running it as code, and choosing the
// graduations of an axis. No DOM.

/** 0.1 + 0.2 is 0.3. */
export const tidy = (v) => (Number.isFinite(v) ? Number(v.toPrecision(12)) + 0 : v);

const GREEK = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', Delta: 'Δ', epsilon: 'ε', varepsilon: 'ε', lambda: 'λ', Lambda: 'Λ', mu: 'μ', nu: 'ν', pi: 'π', rho: 'ρ', sigma: 'σ', Sigma: 'Σ', tau: 'τ', theta: 'θ', phi: 'φ', varphi: 'φ', Phi: 'Φ', omega: 'ω', Omega: 'Ω' };
const UPPER = '⁰¹²³⁴⁵⁶⁷⁸⁹', LOWER = '₀₁₂₃₄₅₆₇₈₉';

/** LaTeX → one line of plain maths: "\frac{3}{8}e^{-2x}" → "((3)/(8))e^(-2x)". */
export function plainMaths(source) {
  let s = String(source ?? '').replace(/\$/g, '').replace(/\{\s*,\s*\}/g, ',').replace(/\\%/g, '%')
    .replace(/\\[,;:! ]|~|\\q?quad(?![A-Za-z])|[\u00A0\u202F\u2009]/g, ' ')
    .replace(/\\(?:left|right|displaystyle|[bB]igg?[lr]?|limits)(?![A-Za-z])/g, '').replace(/[−–]/g, '-')
    .replace(/\\(?:cdot|times|ast)(?![A-Za-z])|[×·∙]/g, '*').replace(/\\div(?![A-Za-z])|÷/g, '/')
    .replace(/\\(?:leqslant|leq|le)(?![A-Za-z])|<=/g, '≤').replace(/\\(?:geqslant|geq|ge)(?![A-Za-z])|>=/g, '≥')
    .replace(/\\lt(?![A-Za-z])/g, '<').replace(/\\gt(?![A-Za-z])/g, '>').replace(/\\infty(?![A-Za-z])/g, '∞')
    .replace(/\\in(?![A-Za-z])/g, '∈').replace(/\\([{}])/g, '$1')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (d) => `^${[...d].map((c) => UPPER.indexOf(c)).join('')}`)
    .replace(/[₀₁₂₃₄₅₆₇₈₉]+/g, (d) => `_${[...d].map((c) => LOWER.indexOf(c)).join('')}`)
    .replace(/\\[dtc]?frac\s*(\d)\s*(\d)/g, '(($1)/($2))')
    .replace(/(^|[^\\\p{L}])(alpha|beta|gamma|lambda|theta|sigma|mu)(?!\p{L})/gu, (all, before, name) => before + GREEK[name])
    .replace(/\\([A-Za-z]+)/g, (all, name) => GREEK[name] ?? (/^(?:[dtc]?frac|sqrt|text|mathrm|mathbb|operatorname)$/.test(name) ? all : ` ${name}`));
  for (let k = 0; k < 12 && s.includes('{'); k++) {
    const before = s;
    s = s.replace(/\\[dtc]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '(($1)/($2))').replace(/\\sqrt\s*\{([^{}]*)\}/g, ' sqrt($1)')
      .replace(/_\{\s*([\p{L}\p{N}]+)\s*\}/gu, '_$1').replace(/\\(?:text|mathrm|mathbb|operatorname)\s*\{([^{}]*)\}/g, ' $1 ').replace(/\^\{([^{}]*)\}/g, '^($1)');
    if (s === before) s = s.replace(/\{([^{}]*)\}/g, '($1)');
  }
  return s.replace(/\s+/g, ' ').trim();
}

const FUNCTIONS = { exp: Math.exp, ln: Math.log, log: Math.log10, sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, abs: Math.abs };
const CONSTANTS = { e: Math.E, 'π': Math.PI, pi: Math.PI };

/**
 * A formula → a function of the values of its letters. `names`: the letters it may hold (x, t…).
 * Throws when something in it isn't known. Nothing is ever run as code.
 */
export function formula(source, names = ['x'], given = {}) {
  const words = [...Object.keys(FUNCTIONS), ...names, ...Object.keys(given), ...Object.keys(CONSTANTS)].sort((a, b) => b.length - a.length);
  const tokens = [];
  let s = plainMaths(source);
  while ((s = s.trimStart())) {
    const number = /^(?:\d{1,3}(?: \d{3})+(?!\d)|\d+)(?:[.,]\d+)?/.exec(s);
    const word = number ? null : words.find((w) => s.startsWith(w) && !/^_\w/.test(s.slice(w.length)));
    if (number) { tokens.push({ v: Number(number[0].replace(/ /g, '').replace(',', '.')) }); s = s.slice(number[0].length); }
    else if (word) { tokens.push({ name: word }); s = s.slice(word.length); }
    else if (/^[-+*/^()[\]|%]/.test(s)) { tokens.push({ op: s[0] === '[' ? '(' : s[0] === ']' ? ')' : s[0] }); s = s.slice(1); }
    else throw new Error(`not a formula: ${s}`);
  }
  let at = 0, open = 0;                                              // open: how many |…| we are in
  const op = (c) => tokens[at] && tokens[at].op === c;
  const starts = () => { const t = tokens[at]; return !!t && ('v' in t || !!t.name || t.op === '(' || (t.op === '|' && !open)); };
  const need = (c) => { if (!op(c)) throw new Error(`${c} missing`); at++; };
  const sum = () => {
    let a = product();
    while (op('+') || op('-')) { const minus = op('-'); at++; const l = a, r = product(); a = minus ? (e) => l(e) - r(e) : (e) => l(e) + r(e); }
    return a;
  };
  const product = () => {
    let a = signed();
    for (;;) {
      const l = a;
      if (op('*')) { at++; const r = signed(); a = (e) => l(e) * r(e); }
      else if (op('/')) { at++; const r = signed(); a = (e) => l(e) / r(e); }
      else if (starts()) { const r = power(); a = (e) => l(e) * r(e); }
      else return a;
    }
  };
  const signed = () => {
    if (op('-')) { at++; const r = signed(); return (e) => -r(e); }
    if (op('+')) { at++; return signed(); }
    return power();
  };
  const power = () => {
    const base = tokens[at] && tokens[at].name === 'e', a = atom();
    if (!op('^')) return a;
    at++;
    // "e^-0,5x" is written for e^(-0,5x)
    const bare = base && !op('(');
    let b = signed();
    while (bare && starts()) { const l = b, r = power(); b = (e) => l(e) * r(e); }
    return (e) => a(e) ** b(e);
  };
  const atom = () => {
    const t = tokens[at++];
    if (!t) throw new Error('unfinished');
    let a;
    if ('v' in t) a = () => t.v;
    else if (t.name && FUNCTIONS[t.name]) {
      const f = FUNCTIONS[t.name];
      let inside;
      if (op('(')) { at++; inside = sum(); need(')'); } else { inside = power(); while (starts() && !FUNCTIONS[tokens[at].name]) { const l = inside, r = power(); inside = (e) => l(e) * r(e); } }
      a = (e) => f(inside(e));
    } else if (t.name) a = names.includes(t.name) ? (e) => e[t.name] : () => given[t.name] ?? CONSTANTS[t.name];
    else if (t.op === '(') { const was = open; open = 0; const inside = sum(); open = was; need(')'); a = inside; }
    else if (t.op === '|') { open++; const inside = sum(); open--; need('|'); a = (e) => Math.abs(inside(e)); }
    else throw new Error(`unexpected ${t.op}`);
    if (op('%')) { at++; const l = a; a = (e) => l(e) / 100; }
    return a;
  };
  const out = sum();
  if (at < tokens.length) throw new Error('something left');
  return out;
}

const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));

/**
 * A number as the AI writes it → { v, md, n, d }: its value, how it goes into a sentence (Markdown),
 * and n/d when it is a fraction. null when it isn't a number.
 */
export function readNumber(raw, lang = 'fr') {
  const text = String(raw ?? '').trim();
  if (!text) return null;
  const s = plainMaths(text), fr = lang === 'fr';
  const f = /^([-+]?)\(*([-+]?)(\d+)\)*\s*\/\s*\(*(\d+)\)*$/.exec(s);
  if (f && Number(f[4])) {
    const n = Number(f[3]) * ((f[1] === '-') !== (f[2] === '-') ? -1 : 1), d = Number(f[4]);
    return { v: n / d, n, d, md: fraction(n, d) };
  }
  // (1,200 is one thousand two hundred in English)
  const m = /^([-+]?)\s*(\d{1,3}(?:[ ']\d{3})+|\d*)(?:([.,])(\d+))?\s*(%?)$/.exec(!fr && /^[-+]?[1-9]\d{0,2}(?:,\d{3})+(?![\d,])/.test(s) ? s.replace(/,/g, '') : s);
  if (m && (m[2] || m[4])) {
    const whole = m[2].replace(/[ ']/g, '') || '0', v = Number(`${m[1] === '-' ? '-' : ''}${whole}${m[4] ? `.${m[4]}` : ''}`);
    const shown = `${whole}${m[4] ? `${fr ? ',' : '.'}${m[4]}` : ''}`;
    return { v: m[5] ? v / 100 : v, percent: !!m[5], md: `${m[1] === '-' ? `$-${shown.replace(',', '{,}')}$` : shown}${m[5] ? (fr ? ' %' : '%') : ''}` };
  }
  // (1.5e-3 as a program prints it)
  const e = /^([-+]?\d+(?:[.,]\d+)?)[eE]([-+]?\d+)$/.exec(s);
  if (e) return { v: Number(`${e[1].replace(',', '.')}e${e[2]}`), md: `$${e[1].replace(/[.,]/, fr ? '{,}' : '.')} \\times 10^{${Number(e[2])}}$` };
  if (/^[-+]?\s*(?:∞|inf(?:inity|ini)?|oo)$/i.test(s)) return { v: s[0] === '-' ? -Infinity : Infinity, md: s[0] === '-' ? '$-\\infty$' : '$+\\infty$' };
  try {
    const v = formula(text, [])({});
    return Number.isFinite(v) ? { v, md: `$${text.replace(/\$/g, '')}$` } : null;
  } catch { return null; }
}

export const fraction = (n, d) => (d === 1 ? number(n) : `$${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}$`);
/** The product of numbers read by readNumber: a fraction when they all are, a decimal otherwise. */
export function product(list, lang) {
  if (list.some((x) => x.d) && list.every((x) => x.d || Number.isInteger(x.v))) {
    const n = list.reduce((s, x) => s * (x.d ? x.n : x.v), 1), d = list.reduce((s, x) => s * (x.d || 1), 1), g = gcd(n, d) || 1;
    return { v: n / d, n: n / g, d: d / g, md: fraction(n / g, d / g) };
  }
  const v = tidy(list.reduce((s, x) => s * x.v, 1));
  return { v, md: number(v, lang) };
}

/** Nothing after the fourth decimal: written "=", and not "≈". (28736,8421… is not: its size doesn't make it exact.) */
export const near = (v) => { const r = tidy(v); return Math.abs(r - Number(r.toFixed(4))) < 1e-9; };
/** The largest step that falls on every gap of an axis: 6000 for 6000, 12000 and 18000. */
export const commonStep = (gaps) => gaps.map((g) => Math.round(g * 1e4)).reduce((a, b) => gcd(a, b), 0) / 1e4;

/** A calculated number, rounded as it is written by hand (28736,84 ; 0,0417), with the comma or the point of the language. */
export function number(v, lang = 'fr', digits = 0) {
  let r = tidy(v);
  if (!Number.isFinite(r)) return r > 0 ? '$+\\infty$' : '$-\\infty$';
  r = Math.abs(r) >= 0.01 || r === 0 ? Number(r.toFixed(digits || (Math.abs(r) >= 100 && !near(r) ? 2 : 4))) : Number(r.toPrecision(2));
  let s = String(Math.abs(r));
  if (s.includes('e')) s = Math.abs(r) < 1 ? Math.abs(r).toFixed(10).replace(/0+$/, '') : String(Math.round(Math.abs(r)));
  if (lang === 'fr') s = s.replace('.', ',');
  return r < 0 ? `$-${s.replace(',', '{,}')}$` : s;
}

/**
 * A calculated number as it is written on a drawing: 2,5 when it stops there, a fraction when it is one
 * (1/3, and not 0,3333), rounded with ≈ otherwise. → { md, tex, sign: '=' or '\\approx' }
 */
export function exact(v, lang = 'fr') {
  const r = tidy(v), bare = (s) => s.replace(/^\$|\$$/g, '').replace(/^(\d+),(\d)/, '$1{,}$2');
  const short = near(r);
  if (!short) for (let d = 3; d <= 200; d++) {
    const n = Math.round(r * d);
    if (n && Math.abs(n) < 10000 && Math.abs(r - n / d) < 1e-9 * Math.max(1, Math.abs(r))) { const md = fraction(n, d); return { md, tex: bare(md), sign: '=' }; }
  }
  const md = number(r, lang);
  return short ? { md, tex: bare(md), sign: '=' } : { md: `$\\approx ${bare(md)}$`, tex: bare(md), sign: '\\approx' };
}

/** The graduations of an axis: 1, 2 or 5 (× 10, 100, 0,1 …) at a time, about `parts` of them. */
export function graduate(low, high, { parts = 6, zero = true, whole = false } = {}) {
  if (zero) { low = Math.min(0, low); high = Math.max(0, high); }
  if (!(high > low)) high = low + 1;
  const raw = (high - low) / parts, p = 10 ** Math.floor(Math.log10(raw));
  let step = tidy([1, 2, 5, 10].find((k) => k * p >= raw * 0.999) * p);
  if (whole) step = Math.max(1, Math.round(step));
  const first = Math.floor(tidy(low / step)), last = Math.ceil(tidy(high / step));
  return { from: tidy(first * step), to: tidy(last * step), step, ticks: Array.from({ length: last - first + 1 }, (_, k) => tidy((first + k) * step)) };
}

/** An axis in 36ths when the heights are 1/36, 2/36 … ; null when the values are not fractions like that. */
export function graduateFractions(values) {
  const parts = values.filter((x) => x.d && x.d > 1);
  if (!parts.length || values.some((x) => !x.d && !Number.isInteger(x.v))) return null;
  const den = parts.reduce((s, x) => s * x.d / gcd(s, x.d), 1);
  const top = Math.max(...values.map((x) => Math.round(x.v * den)));
  if (den > 120 || top > 30 || values.some((x) => x.v < 0)) return null;
  const by = [1, 2, 5, 10].find((k) => top / k <= 10), last = Math.ceil(top / by);
  return { from: 0, to: last * by / den, step: by / den, den, by, ticks: Array.from({ length: last + 1 }, (_, k) => k * by / den) };
}
