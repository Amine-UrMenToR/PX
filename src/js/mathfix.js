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

const MATHS_INSIDE = /\\[a-zA-Z]+|[A-Za-z0-9)\]}]\s*[\^_=<>+]|^\s*[A-Za-z]\s*$|^\s+-?\d+(?:[.,]\d+)?\s+$/;

/** The answer with every formula between $…$ or $$…$$, as the rest of the app expects it. */
export function fixMath(markdown) {
  let s = String(markdown ?? '');
  // ~~~ is the other way to mark a block of code
  if (s.includes('~~~')) s = s.replace(/^([ \t]*)~~~+([^\n~]*)\n([\s\S]*?\n)[ \t]*~~~+[ \t]*$/gm, '$1```$2\n$3$1```');
  if (!/[`$]/.test(s)) return s;
  const code = [];
  const keep = (m) => { code.push(m); return `\uE0F0${code.length - 1}\uE0F1`; };
  s = s.replace(/```([^\n`]*)\n([\s\S]*?)```/g, (m, info, body) => {
    const maths = fencedFormulas(info, body);
    return maths == null ? keep(m) : maths;
  });
  s = s.replace(/```[\s\S]*$/, keep);                                // a block still being written
  s = s.replace(/`([^`\n]+)`/g, (m, c) => {
    const tex = inlineFormula(c);
    return tex == null ? keep(m) : `$${tex}$`;
  });
  // "$ x^2 $": spaces just inside the dollars
  s = s.replace(/(^|[^\\$])\$(?!\$)([^$\n]+)\$(?!\$)/g, (m, pre, inner) =>
    (inner !== inner.trim() && MATHS_INSIDE.test(inner) ? `${pre}$${inner.trim()}$` : m));
  return s.replace(/\uE0F0(\d+)\uE0F1/g, (_, i) => code[Number(i)]);
}

/**
 * Where a formula that is still being written starts in `text` (an index), or -1. While an answer
 * arrives, "$\frac{1" must wait: shown as it is, it would be raw code on the screen.
 */
export function openMathAt(text) {
  const s = String(text ?? '');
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
