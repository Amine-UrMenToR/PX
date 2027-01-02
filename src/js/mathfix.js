// An AI sometimes wraps a formula in code marks (`$x^2$`, ```latex … ```) or leaves spaces inside
// the dollars ($ x^2 $). It would then be shown, and read aloud, as code. This puts the formula
// back between plain $…$ or $$…$$, for the voice (speechmath.js) and the screen (markdown.js).
// Real code is left alone: \n and \t in a C string, $HOME, a path, a LaTeX document to type.

// A whole LaTeX document, or commands that only make sense in one: that is code to type.
const TEX_DOCUMENT = /\\(?:documentclass|usepackage|maketitle|section|subsection|chapter|newcommand|renewcommand|includegraphics|item|textbf|textit|begin\{(?:document|itemize|enumerate|tabular|figure|table|verbatim|center)\})(?![A-Za-z])/;

const TEX_COMMAND = new RegExp('\\\\(?:' + [
  '[dt]?frac', 'cfrac', 'sqrt', '[dt]?binom', 'sum', 'prod', 'i{0,2}int', 'oint', 'lim(?:sup|inf)?', 'sup', 'inf', 'max', 'min', 'log', 'ln', 'exp',
  'sin', 'cos', 'tan', 'arc(?:sin|cos|tan)', 'det', 'ker', 'dim', 'times', 'cdot', 'cdots', 'ldots', 'dots', 'div', 'pm', 'mp', 'ast', 'circ',
  'leq?', 'geq?', 'leqslant', 'geqslant', 'neq?', 'approx', 'equiv', 'sim', 'simeq', 'cong', 'propto', 'll', 'gg',
  'in', 'notin', 'ni', 'subset(?:eq)?', 'supset(?:eq)?', 'cup', 'cap', 'bigcup', 'bigcap', 'setminus', 'emptyset', 'varnothing',
  'forall', 'exists', 'nexists', 'neg', 'lnot', 'wedge', 'land', 'vee', 'lor', 'oplus', 'otimes', 'implies', 'iff', 'to', 'mapsto',
  '(?:long)?(?:left|right|leftright)arrow', '(?:Long)?(?:Left|Right|Leftright)arrow', 'infty', 'partial', 'nabla', 'angle', 'perp', 'parallel',
  'overline', 'underline', 'widehat', 'hat', 'bar', 'vec', 'overrightarrow', 'tilde', 'dot', 'ddot', 'boxed', 'mathbb', 'mathcal', 'mathrm', 'mathbf', 'mathfrak',
  'operatorname', 'left', 'right', 'lvert', 'rvert', 'lVert', 'rVert', 'lfloor', 'rfloor', 'lceil', 'rceil', 'langle', 'rangle',
  'alpha', 'beta', 'gamma', 'delta', 'varepsilon', 'epsilon', 'zeta', 'eta', 'theta', 'iota', 'kappa', 'lambda', 'mu', 'nu', 'xi', 'pi', 'rho', 'sigma',
  'tau', 'upsilon', 'varphi', 'phi', 'chi', 'psi', 'omega', 'Gamma', 'Delta', 'Theta', 'Lambda', 'Xi', 'Pi', 'Sigma', 'Phi', 'Psi', 'Omega',
  'begin\\{(?:aligned|align\\*?|cases|[pbvBV]?matrix|array|gathered|equation\\*?)\\}',
].join('|') + ')(?![A-Za-z])');

// Commands that mean nothing without what follows them: `\frac` alone names the command.
const LONE_COMMAND = /^\\[A-Za-z]+(?:\{\})*$/;
const NEEDS_ARGUMENT = /^\\(?:[dt]?frac|cfrac|sqrt|[dt]?binom|overline|underline|widehat|hat|bar|vec|overrightarrow|tilde|dot|ddot|boxed|mathbb|mathcal|mathrm|mathbf|mathfrak|operatorname|left|right)\b/;
// Strings, paths, comments, sed and vi commands, regular expressions: code, whatever they contain.
const LOOKS_LIKE_CODE = /[";#]|[A-Za-z]:\\|^\s*[:/~.]|\\[nt](?![A-Za-z])|\[\^?(?:a-z|A-Z|0-9)/;

const delimited = (s) => {
  const m = /^\s*(?:\$\$([\s\S]+)\$\$|\$([^$]+)\$|\\\(([\s\S]+)\\\)|\\\[([\s\S]+)\\\])\s*$/.exec(s);
  return m ? (m[1] ?? m[2] ?? m[3] ?? m[4]).trim() : null;
};

/** The formula written inside `…`, or null when it is code. */
function inlineFormula(code) {
  const inner = delimited(code);
  if (inner != null) {
    if (/^\s*\$/.test(code)) return /^[A-Z_][A-Z_0-9]+$/.test(inner) ? null : inner;     // `$HOME$` is no formula
    return TEX_COMMAND.test(inner) || /^[A-Za-z]\s*[=^_<>+]/.test(inner) ? inner : null;  // \(…\) also groups in grep and sed
  }
  if (!TEX_COMMAND.test(code) || TEX_DOCUMENT.test(code) || LOOKS_LIKE_CODE.test(code)) return null;
  if (LONE_COMMAND.test(code.trim()) && NEEDS_ARGUMENT.test(code.trim())) return null;
  return code.includes('$') ? null : code.trim();
}

/** The formulas of a fenced block, or null when it is code. */
function fencedFormulas(info, body) {
  const lang = info.trim().toLowerCase();
  const text = body.trim();
  if (!text || TEX_DOCUMENT.test(text)) return null;
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (!/^(?:latex|tex|math|katex|mathjax)$/.test(lang)) {
    // No language: a formula only when all of it is between dollars or \[ \]
    if (lang && !/^(?:text|plaintext|txt|markdown|md)$/.test(lang)) return null;
    return delimited(text) != null || lines.every((l) => delimited(l) != null && TEX_COMMAND.test(l)) ? text : null;
  }
  if (/\$|\\\[|\\\(/.test(text)) return text;                        // it has its own delimiters
  if (/\\\\|\\begin\{/.test(text)) return `$$${/\\begin\{/.test(text) ? text : `\\begin{aligned}${text}\\end{aligned}`}$$`;
  return lines.map((l) => `$$${l}$$`).join('\n');
}

// ── accents and marks ────────────────────────────────────────────────────────────────────────────
// succ\`es, \'echec: accents typed the LaTeX way inside \text{…}. Left as they are, a voice says the
// name of the sign: "succ accent grave es".
const TEX_ACCENTS = { '`': ['\u0300', /[aeu]/i], "'": ['\u0301', /e/i], '^': ['\u0302', /[aeiou]/i], '"': ['\u0308', /[aeiou]/i], '~': ['\u0303', /n/i] };
// é stands at the end of its syllable (d\'efectueux). Otherwise the sign is an apostrophe someone
// protected: c\'est, l\'ensemble, l\'expérience.
const AFTER_ACUTE = /^(?:e?s?(?!\p{L})|[aeiouyàâèéêîïôûü]|(?:[bcdfgjklmnpqrstvz]|[bcdfgkptv][lr]|ch|ph|th|gn|qu)[aeiouyàâèéêîïôûü\\])/iu;
const isLetter = (c) => /\p{L}/u.test(c);
/** The accents of LaTeX as letters. A sign that is no accent becomes the apostrophe or the quote it stands for. */
export function texAccents(tex) {
  if (!/\\[`'^"~c]/.test(tex)) return tex;
  return tex.replace(/\\([`'^"~])(?:\{\\?([A-Za-z])\}|\\?([A-Za-z])|)/g, (all, sign, a, b, at, whole) => {
    const [mark, letters] = TEX_ACCENTS[sign], c = a || b || '';
    const before = whole[at - 1] ?? '', after = whole.slice(at + all.length);
    const touches = isLetter(before) || isLetter(after[0] ?? '');
    const ok = c && letters.test(c)
      && (a || touches || (sign === '`' && /^a$/i.test(c) && /^\s+[a-zà-ÿ]/.test(after)))
      && !(/[A-Z]/.test(c) && /[a-zà-ÿ]/.test(before))
      && (sign !== "'" || AFTER_ACUTE.test(after))
      && (sign !== '"' || isLetter(before));
    if (ok) return (c + mark).normalize('NFC');
    return sign === "'" || sign === '"' ? sign + all.slice(2) : all;
  }).replace(/\\c(?:\{([cC])\}|[ \t]+([cC])(?![A-Za-z]))/g, (_, a, b) => ((a || b) === 'c' ? 'ç' : 'Ç'));
}

// Ā, B̄, x̄, p̂, u⃗: a letter and its mark typed as signs. A voice drops the mark (P(Ā) is then heard P(A))
// or describes it. LaTeX says it better: \overline{A}. A̅∩̅B̅ is one long bar, and so is (A ∪ B)̅.
const MACRON = 'ĀāĒēĪīŌōŪūȲȳḠḡ', HAT = 'ĈĉĜĝĤĥĴĵŜŝŴŵŶŷẐẑ';
const BARRED = `(?:[${MACRON}]|[A-Za-z][₀-₉]+[\\u0304\\u0305]|[^\\s$\`\\\\{}()\\u0300-\\u036f][\\u0304\\u0305])`;
const BAR_RUN = new RegExp(`${BARRED}(?:[ \\u0304\\u0305]*${BARRED})*`, 'gu');
const MARKED = new RegExp(`[${MACRON}${HAT}\\u0302-\\u0305\\u20d7]|\\p{L}[¯‾ˉ]`, 'u');
const MARKED_RUN = new RegExp(`(?:[^\\s$\`\\\\{}()\\u0300-\\u036f][\\u0302-\\u0305\\u20d7]|[${MACRON}${HAT}])+`, 'gu');
const FOREIGN_WORD = new RegExp(`[\\p{Ll}][${MACRON}${HAT}]|[${MACRON}${HAT}][\\p{Ll}]`, 'u');      // Tōkyō, Ōsaka
const unmarked = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
/** The marked letters of a formula, as LaTeX writes them. */
function markedLetters(tex) {
  if (!MARKED.test(tex)) return tex;
  return tex.replace(/(\p{L})[¯‾ˉ]/gu, '$1\u0305')
    .replace(/([A-Za-z]?)\(([^()$]*(?:\([^()$]*\)[^()$]*)*)\)[\u0304\u0305]/g, (_, f, x) => (f ? `${f}(\\overline{${unmarked(x)}})` : `\\overline{${unmarked(x)}}`))
    .replace(BAR_RUN, (run) => {
      const bare = unmarked(run).trim();
      return /[^\p{L}\s]/u.test(bare) ? `\\overline{${bare}}` : bare.replace(/\S/gu, '\\overline{$&}');
    })
    .replace(new RegExp(`[${HAT}]|\\p{L}\\u0302`, 'gu'), (c) => `\\hat{${unmarked(c)}}`)
    .replace(/(\p{L})\u0303/gu, '\\tilde{$1}')
    .replace(/([A-Z]{2})\u20d7/g, '\\overrightarrow{$1}').replace(/(\p{L})\u20d7/gu, '\\vec{$1}')
    .replace(/([_^])(\\(?:overline|hat|tilde|vec|overrightarrow)\{[^{}]*\})/g, '$1{$2}');
}
const FORMULA_WORD = /^[A-Za-z0-9\u0370-\u03ff()[\]{}=<>≤≥≠≈+\-−*/·×∩∪∈|,;.^_'′\\²³¹⁰-ₜ\u02b0-\u02e3\u1d2c-\u1d6aⱼ~∼]+$/;
const balanced = (s) => s.split('(').length === s.split(')').length && s.split('[').length === s.split(']').length;
/** The same in a sentence: "P(Ā) = 0,7" becomes "$P(\overline{A})$ = 0,7". */
function markedWords(text) {
  if (!MARKED.test(text)) return text;
  const long = (run) => (/\s/.test(run) && /[^\p{L}\s]/u.test(unmarked(run)) ? `$${markedLetters(run)}$` : run);
  return text.replace(/[A-Za-z]?\([^()$\n]*\)[\u0304\u0305]/g, (m) => `$${markedLetters(m)}$`).replace(BAR_RUN, long).replace(/[^\s$]+/g, (word) => {
    if (!MARKED.test(word) || (FOREIGN_WORD.test(word) && !/[\u0302-\u0305\u20d7]/.test(word))) return word;
    const [, before, inside, end] = /^([«"“'’*_]*)([\s\S]*?)([.,;:!?»"”*_]*)$/.exec(word);
    const tex = markedLetters(inside);
    if (balanced(inside) && FORMULA_WORD.test(tex) && !/[a-z]{2}/.test(tex.replace(/\\[a-z]+/g, ' '))) return `${before}$${tex}$${end}`;
    return word.replace(MARKED_RUN, (run) => `$${markedLetters(run)}$`);
  });
}
const TEXT_GROUP = /\\(?:text(?:rm|bf|it|sf|tt|normal)?|mbox|operatorname\*?)\s*\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g;

// $P(succès)$, $P(A et B)$, $ln(2)$, $Var(X)$: words typed in a formula as they are. They are drawn
// letter by letter without spaces, and spelled aloud. (Words without an accent alone, like $P(pile)$,
// look like a product: see probamath.js.)
const L = 'A-Za-zÀ-ÖØ-öø-ÿœŒ';
const A_WORD = `(?:(?:[ldnscjmtLDNSCJMT]|[Qq]u)['’][${L}]{2,}|[${L}]{2,}(?:-[${L}]{2,})+|[${L}]+)`;
const WORD_RUN = new RegExp(`\\\\[A-Za-z]+|\\\\[^A-Za-z]|${A_WORD}(?: +(?:\\d+(?= +[${L}])|${A_WORD}))*`, 'g');
const ACCENTED = /[À-ÖØ-öø-ÿœŒ]/;
const LINKING = /^(?:et|ou|si|sinon|avec|pour|donc|car|alors|sachant|où|and|or|if|then|else|given|where|otherwise)$/;
const LITTLE = /^(?:une?|des?|du|les?|la|aux?|en|par|sur|est|sont|the|of|is|are|an|by|on|at|to|in)$/;
const FUNCTION = /^(?:ln|log|exp|sin|cos|tan|max|min|Pr)$/, NAME = /^(?:[Vv]ar|[Cc]ov|[Cc]ard|Esp)$/;
const MAYBE_WORDS = new RegExp(`[À-ÖØ-öø-ÿœŒ]|(?:^|[^\\\\A-Za-z])(?:${[LINKING, LITTLE, FUNCTION, NAME].map((r) => r.source.slice(1, -1)).join('|')})(?![A-Za-z])|\\d\\s?%`);
function wordsInMaths(tex) {
  if (!MAYBE_WORDS.test(tex)) return tex;
  return tex.replace(/(\d\s?)%/g, '$1\\%').replace(WORD_RUN, (run, at, whole) => {
    if (run[0] === '\\') return run;
    const before = whole.slice(0, at), after = whole.slice(at + run.length);
    const words = run.split(/ +/), several = (w) => w.length > 1 && !/^(?:[A-Z]+|\d+)$/.test(w) && !FUNCTION.test(w) && !NAME.test(w);
    const calls = /^\s*(?:\\left\s*)?[([]|^\s*\\\{/.test(after);
    // the words of a sentence: from the first to the last, with the letters and numbers between them
    const sentence = words.some((w) => w === 'à' || (w.length > 1 && ACCENTED.test(w)))
      || (words.filter(several).length > 1 && words.some((w) => LITTLE.test(w)) && words.some((w) => /^[a-z'’-]{3,}$/.test(w) && !LINKING.test(w)));
    const wordy = words.map((w, i) => (sentence ? w === 'à' || several(w)
      : LINKING.test(w) && words.length + (/[^\s({[]\s*$/.test(before) ? 1 : 0) + (/^\s*[^\s)}\]]/.test(after) ? 1 : 0) > 1
        && (i > 0 || /(?:^|[\s()[\]{}|,;=\d])$/.test(before)) && (i < words.length - 1 || /^(?:$|[\s()[\]{}|,;=\d\\])/.test(after))
        && (words.length > 1 || /\s$/.test(before) || /^\s/.test(after))));
    let out = '', i = 0;
    const space = (k) => (k > 0 || /\s$/.test(before) ? ' ' : '');
    while (i < words.length) {
      if (wordy[i]) {
        const end = sentence ? wordy.lastIndexOf(true) : i;
        const more = end < words.length - 1 || /^\s/.test(after);
        const text = `\\text{${space(i)}${words.slice(i, end + 1).join(' ')}${more ? ' ' : ''}}`;
        out += /[_^]\s*$/.test(before) && i === 0 ? `{${text}}` : text;
        i = end + 1;
        continue;
      }
      const w = words[i], last = i === words.length - 1, next = words[i + 1];
      const called = last ? calls || (/^\s+[\d\\]/.test(after) && w !== 'max' && w !== 'min') || (w === 'log' && /^\s*_/.test(after)) : /^(?:\d+|[A-Za-z])$/.test(next);
      const asked = called && !(i === 0 && /[_^]\s*$/.test(before));
      out += (i > 0 && !wordy[i - 1] ? ' ' : '') + (asked && FUNCTION.test(w) ? `\\${w}` : asked && NAME.test(w) && (last || /^[A-Z]$/.test(next)) ? `\\operatorname{${w}}` : w);
      i++;
    }
    return out;
  });
}
// $2^10$, $C_10^3$, $(1-p)^(n-k)$, $10^-3$, $x >= 2$: typed as on a keyboard. LaTeX takes one sign after
// ^ or _, and draws >= as two signs.
const LOOSE = /[_^]\s*(?:\d\d|[-−]\s*[\dA-Za-z\\]|\()|[<>!=]=|=<|[=-]>|\\(?:sum|prod)\s*_[a-z]\s*=/, CODE_IN_IT = /&&|\|\||["#;]\s*$|==/;
const NUMBER = '\\d+(?:(?:[.,]|\\{,\\})\\d+)?';
const LOOSE_E = new RegExp(`((?:^|[^A-Za-z\\\\])e\\s*\\^)\\s*([-−](?:${NUMBER})?(?:\\\\[a-z]+ ?|[a-z](?![a-z]))?(?:[a-z](?![a-z]))?)(?![\\d}])`, 'g');
const LOOSE_POWER = new RegExp(`([_^])\\s*((?:[-−]\\s*)?${NUMBER}|[-−]\\s*[A-Za-z](?![A-Za-z]))`, 'g');
// R \to < \mid <= \mid <>, E \to E <= E: in a rule of a grammar these signs are written as they are typed
const RULE_START = /^\s*(?:\(?\d+\s*[:.)]\s*)?(?:[A-Z]\w*'*|\\(?:text|mathrm)\s*\{[^{}]*\}|<[^<>]*>|\\langle(?![A-Za-z])[^<>]*?\\rangle)\s*(?:\\(?:to|(?:long)?rightarrow)(?![A-Za-z])|::=)/;
const SIGN_ALONE = /(?:\\(?:to|rightarrow|mid)(?![A-Za-z])|\|)\s*(?:[<>!]=|=>|->|<>)|(?:[<>!]=|=>|->)\s*(?:\\mid(?![A-Za-z])|\||$)/;
const RULE_SIDE = /\\(?:to|(?:long)?rightarrow)(?![A-Za-z])(?:[\sA-Z'<>=!+*/().;|-]|id|num|\\(?:(?:text|mathrm)\s*\{[^{}]*\}|mid(?![A-Za-z])|(?:var)?epsilon(?![A-Za-z])|[,;:! ]))*$/;
export function tidyTex(tex) {
  // [0-9]^+\.[0-9]^+: \. is an accent in LaTeX, and \+ nothing at all
  if (/\\[.+*?]/.test(tex)) tex = tex.replace(/\\(?:text\w*|math\w+)\s*\{[^{}]*\}|\\\\|\\([.+*?])/g, (all, c) => (c ? `\\backslash ${c}` : all));
  if (!LOOSE.test(tex) || CODE_IN_IT.test(tex)) return tex;
  if (/[<>!]=|=>|->/.test(tex) && RULE_START.test(tex) && (SIGN_ALONE.test(tex) || RULE_SIDE.test(tex))) return tex;
  const tidy = (part) => part
    .replace(/(\\(?:sum|prod)\s*)_([a-z])\s*=\s*(\w)(?=\s*\^)/g, '$1_{$2=$3}')
    .replace(/(.?)\s*([_^])\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, (_, base, sign, x) => {
      // f^(n), x^(k+1), X_(1): the brackets may be part of the name
      const named = sign === '^' ? /[a-dfghuvxyzA-Z]/.test(base) : /[X-Z]/.test(base) && /^\s*\w\s*$/.test(x);
      return `${base}${sign}{${named ? `(${x})` : x}}`;
    })
    .replace(LOOSE_E, '$1{$2}')
    .replace(LOOSE_POWER, (all, sign, x) => (x.length === 1 ? all : `${sign}{${x.replace('−', '-')}}`))
    .replace(/<=+>/g, '\\Leftrightarrow ').replace(/=+>/g, '\\Rightarrow ').replace(/<=|=</g, '\\leq ').replace(/>=/g, '\\geq ')
    .replace(/(.?)!=/g, (all, before) => (/[\dnk)}]/.test(before) ? all : `${before}\\neq `)).replace(/-+>/g, '\\to ');
  let out = '', last = 0;
  for (const m of tex.matchAll(TEXT_GROUP)) { out += tidy(tex.slice(last, m.index)) + m[0]; last = m.index + m[0].length; }
  return out + tidy(tex.slice(last));
}
/** One formula, without its dollars: accents, marks, words, and A` or A´ for A'. */
// X ~ B(n, p): in LaTeX ~ is only a space
const FOLLOWS = /([A-Z](?:_\{?\w+\}?)?)\s*~\s*(?=\\(?:mathcal|mathscr|mathrm|text|operatorname)\s*\{|[BPGEUHN]\s*(?:\\left\s*)?\()/g;
export function fixTex(tex, words = true) {
  tex = tidyTex(tex);
  if (!/[\\`´~]/.test(tex) && !MARKED.test(tex) && !(words && MAYBE_WORDS.test(tex))) return tex;
  const s = texAccents(tex).replace(FOLLOWS, '$1 \\sim ');
  let out = '', last = 0;
  const maths = (part) => {
    const said = markedLetters(part.replace(/([A-Za-z\d)\]}])[`´]/g, "$1'"));
    return words ? wordsInMaths(said) : said;
  };
  for (const m of s.matchAll(TEXT_GROUP)) { out += maths(s.slice(last, m.index)) + m[0]; last = m.index + m[0].length; }
  return out + maths(s.slice(last));
}
// A formula, a piece of code, or a letter followed by a stray backtick (A` for A').
const SEGMENT = /\\\$|``(?!`)[^\n]*?[^`]``(?!`)|([A-Za-z])`(?=[\s),;:=.|∩∪]|$)|`[^`\n]+`|\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?:\\.|[^$\\\n])+\$/g;
/** Accents and marks of a whole answer. Code keeps its signs. */
function fixMarks(text) {
  // succ\`es: before the backticks are taken for code
  const s = text.replace(/(\p{L}?)\\`(?:\{([aeuAEU])\}|([aeuAEU]))(?=(\p{L}?)(\s+[a-zà-ÿ])?)/gu, (m, before, a, b, after, next) =>
    (before || after || (next && /a/i.test(a || b)) ? before + ((a || b) + '\u0300').normalize('NFC') : m))
    .replace(/\p{L}[\u0300-\u036f]+/gu, (m) => m.normalize('NFC'));
  let out = '', last = 0;
  const words = (part) => markedWords(/\\['"^c]/.test(part) ? texAccents(part) : part);
  const add = (part) => { out += (out.endsWith('$') && part.startsWith('$') ? ' ' : '') + part; };
  for (const m of s.matchAll(SEGMENT)) {
    add(words(s.slice(last, m.index)));
    last = m.index + m[0].length;
    if (m[1]) add(`${m[1]}'`);
    else if (/^(?:\\\$|`)/.test(m[0])) add(m[0]);
    else {
      const two = m[0].startsWith('$') && m[0][1] !== '$' ? 1 : 2, inside = m[0].slice(two, -two);
      // ("de 5$ à 10$" is no formula)
      const sure = two === 2 || (!/^\s|\s$/.test(inside) && !/^\d/.test(s.slice(last))) || MATHS_INSIDE.test(inside);
      add(m[0].slice(0, two) + fixTex(inside, sure) + m[0].slice(-two));
    }
  }
  add(words(s.slice(last)));
  return out;
}
const HAS_MARKS = new RegExp(`\\\\[\`'^"~]|\\\\c[ {]|[A-Za-z][\`´]|[A-Z}]\\s*~|[\\u0300-\\u036f]|${MARKED.source}`, 'u');

// ── the end marker of a grammar, typed as a bare dollar ──
// Suivant(E) = {$, )}, Action[1, $] = acc, the stack $E'T and the input id + id$: none of these dollars
// is the edge of a formula. Taken for one, "{$, )} et Suivant(T) = {+, $" would be shown and read as maths.

/** "]0 ; 1[" right after a dollar is an interval; "], [B → b, $]" closes a bracket opened before it. */
const INTERVAL = /^\][ \t]*(?:\\[A-Za-z]+|[ \t](?![A-Za-zÀ-ÿ]{2})|[^\s\\[\]=→,;$])+[,;][^[\]=→$\n]*[[\]]/;
/** What starts a new block of the text: a formula never goes on in it. */
export const NEW_BLOCK = /^[ \t]*(?:\||[-*•][ \t]|\d+[.)][ \t]|#{1,6}[ \t]|>|```|\n|$)/;

/** False when the dollar at `i` can't open a formula, by what is right after it: {$, )}, M[E, $], id$. */
export function opensMath(text, i) {
  const next = text[i + 1], then = text[i + 2];
  if (next === undefined || /\s/.test(next)) return false;
  if (then === '$') return true;                                     // $+$, $)$
  if (/[,;}"'’»”]/.test(next) || (next === '*' && then === '*') || (next === '/' && !/\d/.test(then || ''))) return false;   // ($/26$ is a prefix)
  if (/[.:!?]/.test(next)) return then !== undefined && !/\s/.test(then);
  if (next !== ')' && next !== ']') return true;
  const line = text.slice(text.lastIndexOf('\n', i - 1) + 1, i);     // f(w$), [A → a, $]
  return line.lastIndexOf(next === ')' ? '(' : '[') <= line.lastIndexOf(next) || (next === ']' && INTERVAL.test(text.slice(i + 1, i + 60)));
}

const HIDDEN = /```[\s\S]*?(?:```|$)|``(?!`)[^\n]*?[^`]``(?!`)|`[^`\n]+`|\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\\\$/g;
const TABLE_RULE = /^\s*\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)*\|?\s*$/;
/** $P(A|B)$, $|x|$: a bar that isn't between two cells. */
const BAR_IN_MATHS = /\$[^$|]*[({][^$|)}]*\|[^$]*[)}][^$|]*\$|\$[^$|]*\|[^$|\s][^$|]*\|\$/;
/** The columns of a parser at work: a bar between two of its cells is never in a formula. */
const PARSER_COLUMNS = /\|[\s*]*(?:pile|stack|entrée|input|tampon|buffer)(?![\p{L}\p{N}])/iu;
const PARSER_WORD = /(?:^|[^\p{L}])(?:piles?|stack|entrées?|input|tampon|buffer|marqueur|marker|cha[iî]ne|string|action|(?:premier|suivant|first|follow)(?=\s*\()|LL|LR|SLR|LALR)(?![\p{L}])/iu;
const SENTENCE = /(?:^|[\s(])(?:et|ou|car|est|sont|à|du|des|la|les|le|un|une|the|and|or|is|are|on|puis|dans|par|pour|avec|donc|devient|becomes|with|from)(?=[\s),.;:]|$)|(?:^|\s)[ld]['’][a-zà-ÿ]{3,}/i;

/** How deep in unescaped braces `t` ends (-1: it closes one it didn't open). */
function braceDepth(t) {
  let depth = 0;
  for (let i = 0; i < t.length; i++) {
    if (t[i] === '\\') i++;
    else if (t[i] === '{') depth++;
    else if (t[i] === '}' && --depth < 0) return -1;
  }
  return depth;
}
const count = (t, re) => (t.match(re) || []).length;
/** Can `t`, the text between two dollars, be a formula? `about`: the line speaks of a parser. */
function canBeFormula(t, about) {
  if (!t || braceDepth(t) || /\\[A-Za-z]+\s*\{[^{}]*$/.test(t)) return false;
  const loose = /^\s|\s$/.test(t);
  if (loose && (!MATHS_INSIDE.test(t) || /^\s*[,;)}\]/]/.test(t) || (/^\s/.test(t) && !/\s$/.test(t)))) return false;
  const words = t.replace(/\\(?:text[a-z]*|mathrm|operatorname)\s*\{[^{}]*\}/g, '').replace(/([\p{L}\p{N}}'])\([^()]*\)/gu, '$1');
  return !(SENTENCE.test(words) && (loose || (about && !t.includes('\\')))) && !(about && !t.includes('\\') && PARSER_WORD.test(words));
}
/** Is something still open in `t`: \{+, ( or [A \to a \bullet,? ([0, 1[ is closed; so is a lone sign) */
function unfinished(t) {
  if (/^\\?.$|^\\[A-Za-z]+$/.test(t.trim())) return false;
  const s = t.replace(/\\(?:left|right|[bB]igg?[lrm]?)\s*(?:\\[{}|]|[^\sA-Za-z\\])/g, '');
  return count(s, /\\\{/g) !== count(s, /\\\}/g) || count(s, /[[\]]/g) % 2 === 1 || /[,;]\s*$/.test(s);
}
/** A dollar in a set or between brackets, by what follows it: $, )\}   $ \}   $] */
const IN_LIST = /^\s*(?:[,;/)\]}]|\\\}|\\(?:right|[bB]igg?r?)(?![A-Za-z]))/;

/** The lines of `text`, a table being given cell by cell: [from, to, is it a cell]. */
function partsOfText(text, seen, table) {
  const lines = text.split('\n'), parts = [];
  let from = 0;
  lines.forEach((line, n) => {
    const at = from, end = at + line.length, hidden = seen.slice(at, end);
    from = end + 1;
    if (!/^\s*\|/.test(hidden)) {
      if (line.trim()) table.columns = table.rows = table.parser = 0;
      parts.push([at, end, false]);
      return;
    }
    const bars = [...hidden.matchAll(/\\.|\|/g)].filter((m) => m[0] === '|').map((m) => at + m.index);
    const cells = bars.map((bar, k) => [bar + 1, bars[k + 1] ?? end]).filter(([a, b], k) => k < bars.length - 1 || text.slice(a, b).trim());
    if (TABLE_RULE.test(line)) { table.columns = cells.length; return; }
    if (!table.rows) {
      table.parser = PARSER_COLUMNS.test(line);
      table.columns = TABLE_RULE.test(lines[n + 1] || '') && lines[n + 1].includes('|') ? count(lines[n + 1], /-+/g) : 0;
    }
    table.rows = (table.rows || 0) + 1;
    // (in the table of a parser, only in a row that would have a cell too many: $(E | )$ is two cells)
    const inside = (!table.parser || (table.columns && cells.length > table.columns)) && BAR_IN_MATHS.test(hidden), apart = !inside && (table.parser || (table.columns && cells.length <= table.columns));
    for (const [a, b] of cells) if (apart || (!inside && text.slice(a, b).trim() === '$')) parts.push([a, b, true]);
    if (!apart) parts.push([at, end, false]);
  });
  return parts;
}

/**
 * The answer with each dollar that is a sign of the text, not the edge of a formula, written "\$".
 * `table`: what is known of a table that comes row by row ({} to start with; kept from piece to piece).
 */
export function endMarkers(markdown, table = {}) {
  // $$E'T$ and $id$$ in a cell: a formula that starts, or ends, with the marker
  const text = markdown.includes('$$') ? markdown.replace(/^[ \t]*\|.*$/gm, (row) => row
    .replace(/(\|[ \t]*)\$\$(?!\$)([^$|]*[^$|\\])\$(?=[ \t]*(?:\||$))/g, (m, bar, t) => `${bar}$\\$${t}$`)
    .replace(/(\|[ \t]*)\$(?!\$)([^$|]*[^$|\\])\$\$(?=[ \t]*(?:\||$))/g, (m, bar, t) => `${bar}$${t}\\$$`)) : markdown;
  // (same length: what is code, or a formula of another kind, isn't looked at)
  const seen = text.replace(HIDDEN, (m) => m.replace(/[^\n]/g, '\uE0F2'));
  const parts = partsOfText(text, seen, table);
  const dollars = [...seen.matchAll(/\$/g)].map((m) => m.index);
  if (!dollars.length) return text;
  const signs = new Set(), done = new Set();
  for (const [from, to, cell] of parts) {
    const part = seen.slice(from, to), about = PARSER_WORD.test(part);
    const here = dollars.filter((p) => p >= from && p < to && !done.has(p));
    const fits = (t) => canBeFormula(t, about);
    for (let k = 0; k < here.length; k++) {
      const p = here[k], q = here[k + 1], opens = opensMath(seen, p);
      if (q !== undefined) {
        const inner = seen.slice(p + 1, q);
        // \text{si $x > 0$}: the formula goes on until its braces are closed
        if (opens && /\\[A-Za-z]+\s*\{[^{}]*$/.test(inner)) {
          let j = k + 1;
          while (j < here.length && braceDepth(seen.slice(p + 1, here[j])) > 0) j++;
          if (j < here.length) { k = j; continue; }
        }
        // $\{ $, ) \}$, $[A \to a \bullet, $]$: the marker inside a formula
        if (opens && unfinished(inner)) {
          let j = k + 1;
          const all = () => seen.slice(p + 1, here[j]), open = () => unfinished(all()) || /\s$/.test(all());
          while (j < here.length && open() && IN_LIST.test(seen.slice(here[j] + 1, to))) j++;
          if (j > k + 1 && j < here.length && !open() && !braceDepth(all()) && (all().includes('\\') || !(SENTENCE.test(all()) || PARSER_WORD.test(all())))) {
            for (let m = k + 1; m < j; m++) signs.add(here[m]);
            k = j;
            continue;
          }
        }
        if ((opens || /^\s/.test(inner)) && fits(inner)) { k++; continue; }
        // $, a ) \$$ and $id \$ $ are inputs: a dollar right after the marker closes a formula
        if (/\\\$[ \t]*$/.test(text.slice(p + 1, q)) && !SENTENCE.test(inner) && fits(inner.trim())) { k++; continue; }
      } else if (opens && !cell) {
        // a formula that goes on in the next line
        const next = dollars.find((d) => d > p), inner = next === undefined ? '' : seen.slice(p + 1, next);
        if (fits(inner) && !inner.split('\n').slice(1).some((l) => NEW_BLOCK.test(l))) { done.add(next); continue; }
      }
      // 5 $, $20: money, nothing changes; alone on its line: a formula set over several lines
      const before = seen.slice(from, p), after = seen.slice(p + 1, to);
      // (with a formula further on the line, "1500 $, atteint pour $x = 3$", the sign must not open anything)
      const formula = here.slice(k + 1).some((q) => !/\d\s?$/.test(seen.slice(from, q)) && !/^\d[\d.,]*(?:\s|[;:!?)]|$)/.test(seen.slice(q + 1, to)));
      if (cell || formula || !(/\d\s?$/.test(before) || /^\d/.test(after) || !(before + after).trim())) signs.add(p);
    }
    for (const p of here) done.add(p);
  }
  return signs.size ? text.replace(/\$/g, (c, i) => (signs.has(i) ? '\\$' : c)) : text;
}

const MATHS_INSIDE = /\\[a-zA-Z]+|[A-Za-z0-9)\]}]\s*[\^_=<>+]|^\s*[A-Za-z]\s*$|^\s+-?\d+(?:[.,]\d+)?\s+$/;

/** The answer with every formula between $…$ or $$…$$, as the rest of the app expects it. */
export function fixMath(markdown, table) {
  let s = String(markdown ?? '');
  // ~~~ is the other way to mark a block of code
  if (s.includes('~~~')) s = s.replace(/^([ \t]*)~~~+([^\n~]*)\n([\s\S]*?\n)[ \t]*~~~+[ \t]*$/gm, '$1```$2\n$3$1```');
  if (table || s.includes('$')) s = endMarkers(s, table);
  const marks = HAS_MARKS.test(s);
  if (!marks && !/[`$]|\\[([]/.test(s)) return s;
  const code = [];
  const keep = (m) => { code.push(m); return `\uE0F0${code.length - 1}\uE0F1`; };
  s = s.replace(/```([^\n`]*)\n([\s\S]*?)```/g, (m, info, body) => {
    const maths = fencedFormulas(info, body);
    return maths == null ? keep(m) : maths;
  });
  s = s.replace(/```[\s\S]*$/, keep);                                // a block still being written
  if (marks || (/[$\\]/.test(s) && MAYBE_WORDS.test(s))) s = fixMarks(s);
  s = s.replace(/`([^`\n]+)`/g, (m, c) => {
    const tex = inlineFormula(c);
    return tex == null ? keep(m) : `$${tex}$`;
  });
  // "$ x^2 $": spaces just inside the dollars
  s = s.replace(/(^|[^\\$])\$(?!\$)((?:\\.|[^$\\\n])+)\$(?!\$)/g, (m, pre, inner) =>
    (inner !== inner.trim() && (MATHS_INSIDE.test(inner) || /\\\$[ \t]+$/.test(inner)) ? `${pre}$${inner.trim()}$` : m));
  if (LOOSE.test(s)) s = s.replace(/(^|[^\\$])(\$\$?)(?!\$)((?:\\[\s\S]|[^$\\])+)\2(?!\$)|(\\[([])([\s\S]+?)(\\[)\]])/g, (m, pre, mark, inner, open, tex, close) =>
    (mark ? (inner.includes('\n\n') || (mark === '$' && inner.includes('\n')) ? m : `${pre}${mark}${tidyTex(inner)}${mark}`) : `${open}${tidyTex(tex)}${close}`));
  return s.replace(/\uE0F0(\d+)\uE0F1/g, (_, i) => code[Number(i)]);
}

/**
 * Where a formula that is still being written starts in `text` (an index), or -1. While an answer
 * arrives, "$\frac{1" must wait: shown as it is, it would be raw code on the screen.
 */
export function openMathAt(text) {
  const all = String(text ?? ''), last = all.lastIndexOf('\n') + 1;
  // (in the lines that are finished, the dollars that are signs are known)
  const s = endMarkers(all.slice(0, last)) + all.slice(last), at = mathAt(s);
  let i = 0;
  for (let j = 0; j < at; j++) if (s[j] === all[i]) i++;             // (back to a place in the text as it was)
  return at === -1 ? -1 : i;
}

/** The end of a text still being written that may become "$ 0 $" or "$ \frac{1}{2} $": no word in it. */
const MAY_BECOME = /^\$[ \t]+(?![,;)}\]/])(?:\\[A-Za-z]*|[^\p{L}\\$\n|]|\p{L}(?!\p{L}))*$/u;

function mathAt(s) {
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '`') {
      const fence = s.startsWith('```', i);
      const close = s.indexOf(fence ? '```' : '`', i + (fence ? 3 : 1));
      if (close === -1) {
        const line = s.indexOf('\n', i);
        // `$x^2: a formula may be coming. A code block is shown as it is written, once its language is known.
        if (fence) return line === -1 || /^```\s*(?:latex|tex|math|katex|mathjax)/i.test(s.slice(i, line)) ? i : -1;
        if (line === -1) return i;
        continue;                                                    // a stray backtick
      }
      i = close + (fence ? 2 : 0);
      continue;
    }
    if (c === '\\') {
      const two = s.substr(i, 2);
      if (two === '\\(' || two === '\\[') {
        const close = s.indexOf(two === '\\(' ? '\\)' : '\\]', i + 2);
        if (close === -1) return i;
        i = close + 1;
        continue;
      }
      const env = /^\\begin\{([a-zA-Z*]+)\}/.exec(s.slice(i, i + 48));
      if (env) {
        const end = `\\end{${env[1]}}`;
        const close = s.indexOf(end, i);
        if (close === -1) return i;
        i = close + end.length - 1;
        continue;
      }
      i++;
      continue;
    }
    if (c === '$') {
      const display = s[i + 1] === '$';
      if (display) {
        const close = s.indexOf('$$', i + 2);
        if (close === -1) return i;
        i = close + 1;
        continue;
      }
      if (s[i + 1] === undefined) return i;
      if (!opensMath(s, i)) {
        // "$ 0 $", written with spaces: whole, or on its way. A typed end marker is shown at once
        const inner = /^\$([ \t][^$\n]*)\$/.exec(s.slice(i, i + 400));
        if (inner && canBeFormula(inner[1], false)) i += inner[0].length - 1;
        else if (MAY_BECOME.test(s.slice(i, i + 400)) && !/\d\s?$/.test(s.slice(Math.max(0, i - 2), i))) return i;
        continue;
      }
      const paragraph = s.indexOf('\n\n', i);
      const close = s.indexOf('$', i + 1);
      if (close === -1) {
        // "5 $" or "$20 for both": money, not a formula
        const money = /\d\s?$/.test(s.slice(Math.max(0, i - 2), i)) || /^\$\d[\d.,]*\s+[A-Za-zÀ-ÿ]{2,}/.test(s.slice(i, i + 40));
        if (money || paragraph !== -1) continue;
        return i;
      }
      if (paragraph === -1 || close < paragraph) i = close;
    }
  }
  return -1;
}
