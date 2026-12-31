// A sign named on its own: the stack holds '(', read « ; », the symbol $\{$, | **)** |, "%d\n".
//
// Written like that it is a mark of the sentence, and nobody hears it. Here it becomes inline code, `(`, the one
// form that says the name of a sign in every course. Only what is read aloud goes through this, not the screen.

const CODE = /(```[\s\S]*?(?:```|$)|``(?!`)(?:[^`\n]|`(?!`))+``(?!`)|`[^`\n]+`)/;
const SIGN = String.raw`(?:::=|:=|<=|>=|<>|===?|!==?|->|=>|&&|\|\||\+\+|--|<<|>>|[-+*/%]=|\.{2,3}|\\?[()[\]{}<>=+*/%!?;:,.&|#@_^~$→←-]|\\)`;
const bare = (sign) => (sign.length === 2 && sign[0] === '\\' ? sign[1] : sign);

/* ─────────────────────────────── **(** ─────────────────────────────── */

const BOLD = new RegExp(String.raw`(^|[\s|([«"“'‘’:])(\*\*|__)(${SIGN})\2(?=$|[\s|)\].,;:!?»"”'’])`, 'g');
const NAMING = /(?:^|[^\p{L}])(?:symboles?|signes?|caract[èe]res?|op[ée]rateurs?|touches?|lex[èe]mes?|jetons?|tokens?|termina(?:l|ux|ls)|s[ée]parateurs?|d[ée]limiteurs?|symbols?|signs?|characters?|operators?|keys?|separators?|delimiters?)\s+(?:est\s+|is\s+)?$/iu;
// on lit X, on empile X, la colonne X, contient X: what comes next may be a sign
export const ACTING = /(?:^|[^\p{L}])(?:lis|lit|lire|lue?s?|sur|(?:r[ée])?empil(?:e|es|er|ent|ons|ée?s?)|d[ée]pil(?:e|es|er|ent|ons|ée?s?)|d[ée]cal(?:e|er|ent|ons)|consomm(?:e|er|ent)|contien(?:t|nent)|contenir|colonnes?|cases?|avec|par|pour|de|d[èe]s|vois|voit|voir|rencontre[rz]?|trouve[rz]?|attend(?:s|re|u|ait)?|ajout(?:e|er|ent|ons)|remplac(?:e|er|ent)|reconna[iî]t|manque|est|sont|entre|apr[èe]s|avant|devant|suivi|reads?|reading|on|push(?:es|ed)?|pop(?:s|ped)?|shift(?:s|ed)?|consumes?|contains?|columns?|cells?|with|sees?|finds?|expect(?:s|ed)?|adds?|replaces?|missing|is|are|by|of|for|between|after|before|token|lookahead)\s+$/iu;
// id, X et num: one of a list; X est un terminal, X manquante à la ligne 3: what the sentence is about
const LISTED = /(?:^|[\s\p{L}\d)`$'"»])(?:[,(]|\s(?:et|ou|puis|ni|and|or|then|nor))\s*$/iu;
const SUBJECT = /^\s+(?:est|is|manquante?|attendue?|missing|expected|(?:et|ou|and|or)\s+\S+\s+(?:sont|are))(?!\p{L})/iu;
// (a colon, a dash, an arrow in bold are most often the layout of the line, not a sign to write)
const LAYOUT = /^(?:[:.,!?|→←-]|--|\.{2,3})$/;

/** **(** → `(`: alone in a cell always; in a sentence, unless the sign only sets the line out. */
export function boldSigns(text, letters) {
  if (!/\*\*|__/.test(text)) return text;
  return text.split(CODE).map((part, k) => (k % 2 ? part : part.replace(BOLD, (all, pre, mark, sign, at, whole) => {
    const c = bare(sign), start = at + pre.length, end = at + all.length;
    const before = whole.slice(Math.max(0, start - 200), start), then = whole.slice(end, end + 200);
    const cell = /\|\s*$/.test(before) && /^\s*\|/.test(then);
    const line = before.split('\n').pop(), after = then.split('\n')[0];
    const sure = cell || !LAYOUT.test(c) || (letters && /[,.|!?]/.test(c)) || NAMING.test(line) || ACTING.test(line) || LISTED.test(line) || SUBJECT.test(after)
      || (/^\s*(?:(?:[-*+•–]|\d+[.)])\s+)?$/.test(line) && /^\s*:/.test(after)); // - **-** : d4
    return sure ? `${pre}\`${c}\`` : all;
  }))).join('');
}

const ARROW = String.raw`(?:→|->|⟶|⇒|=>|\$\\(?:to|(?:long)?rightarrow|Rightarrow)\$)`;
const BOLD_LEFT = new RegExp(String.raw`^([ \t]*(?:(?:[-*+•]|\(?\d+[.):])[ \t]+)?)(\*\*|__)([A-Z][a-z]{0,8}\d?['’′]*)\2([ \t]*${ARROW}.*)$`, 'gm');
const BOLD_WHOLE = new RegExp(String.raw`\*\*([A-Z]\d?['’′]*[ \t]*(?:→|->|⟶|⇒|=>)(?:[^*\n${'`'}$]|\*(?!\*)){1,160})\*\*`, 'g');
/** **S** → **aS** | b, **S → aS | b**: the rules are the same in bold. */
export const boldRules = (text) => (/\*\*|__/.test(text) ? text
  .replace(BOLD_LEFT, (_, lead, mark, name, rest) => `${lead}${name}${rest.replace(/(\*\*|__)([^*_\n]+)\1/g, '$2')}`)
  .replace(BOLD_WHOLE, (_, rule) => `\`${rule.trim()}\``) : text);

/** S $\to$ aSb, $S$ $\to$ $aSb$: a rule cut into pieces, whole again. */
export const joinedRules = (text) => (/\$\\(?:to|(?:long)?rightarrow)\$/.test(text) ? text
  .replace(/(^|[^\p{L}\p{N}_$\\])(\$?)([A-Z]'*(?:_\w)?)\2[ \t]*\$\\(?:to|(?:long)?rightarrow)\$[ \t]*\$([^$\n]+)\$/gmu, (_, pre, mark, left, right) => `${pre}$${left} \\to ${right}$`)
  .replace(/((?:^|[^\p{L}\p{N}_$\\])[A-Z]'*)[ \t]*\$\\(?:to|(?:long)?rightarrow)\$[ \t]*(?=[^\s.,;:|$])/gmu, (_, left) => `${left} → `) : text);

/* ─────────────────────────────── '(', « ; », $\{$ ─────────────────────────────── */

const ASIDE = '\uE0F4', FIRST = 0xE100;
const BEFORE = String.raw`(^|[\s([{,;:|=*«>])`, AFTER = String.raw`(?=$|[\s.,;:!?)\]}|*»<])`;
const SINGLE = new RegExp(String.raw`${BEFORE}['‘’](${SIGN}|')['’]${AFTER}`, 'gm');
const DOUBLE = new RegExp(String.raw`${BEFORE}(["“”])(${SIGN})(["”])${AFTER}`, 'gm');
const FRENCH = new RegExp(String.raw`(«[\s\u00A0\u202F]?)(${SIGN})([\s\u00A0\u202F]?»)`, 'g');
// '\n', '\0', '\x41': a character of a program, its quotes are part of it; ' ' and " " too
const ESCAPED = new RegExp(String.raw`${BEFORE}['‘’](\\(?:[nrtabfv?'"\\]|x[0-9A-Fa-f]{1,2}|[0-7]{1,3}))['’]${AFTER}`, 'gm');
const SPACE = /(^|[\s([|,])(?:'( )'|"( )")(?=$|[\s.,;:!?)\]|])/gm;
// "Bonjour\n", printf("%d\n", x); — \n is the end of a line, not the start of \nu
const NEW_LINE = /\\(?:0(?!\d)|n(?!(?:u|eq?|abla|ot|otin|i|mid|eg|[lg]eq\w*|subset\w*|supset\w*|parallel|exists|[ew]arrow|ewline|onumber|atural)(?![A-Za-z]))|t(?!(?:o|au|heta|imes|ext\w*|ilde|op|anh?|frac|riangle\w*|hinspace|ag|iny|herefore)(?![A-Za-z]))|r(?!(?:ho|ight\w*|angle|m|times|floor|ceil|brace|brack|eal)(?![A-Za-z])))/;
const isProgram = (s) => NEW_LINE.test(s) && !/^["“]?(?:[A-Za-z]:\\|\\\\)/.test(s);
const CALL = /(^|[\s(:|])([A-Za-z_]\w*(?:\.\w+)*\((?:[^()"`\n]|"(?:\\.|[^"\\`\n])*"|\([^()"`\n]*\))*\)\s?;?)/gm;
const STRING = /(^|[^\p{L}\p{N}"])("(?:\\.|[^"\\`\n]){1,80}")/gmu;

const TEX_SIGN = { '\\lbrace': '{', '\\rbrace': '}', '\\ast': '*', '\\mid': '|', '\\vert': '|', '\\lvert': '|', '\\rvert': '|', '\\backslash': '\\', '\\lt': '<', '\\gt': '>',
  '\\colon': ':', '\\lparen': '(', '\\rparen': ')', '\\lbrack': '[', '\\rbrack': ']', '\\ldots': '...', '\\|': '||', '\\to': '→', '\\rightarrow': '→', '\\longrightarrow': '→' };
const LONE = new RegExp(`^${SIGN}$`);
/** The sign a formula is made of, and nothing else: \{, \text{(}, {;}. Null for any other formula. */
function signOf(tex) {
  let s = tex.replace(/\\[,;:! ](?=\s*\S)|~/g, ' ').trim();
  for (let k = 0, m; k < 3 && (m = /^(?:\\(?:text\w*|math\w+|mbox|operatorname)\s*)?\{([\s\S]*)\}$/.exec(s)); k++) s = m[1].trim();
  s = TEX_SIGN[s] || s.replace(/\\([{}&%#_$])/g, '$1');
  return LONE.test(s) ? bare(s) : null;
}
// what a formula already says by itself: "plus", "inférieur", and elsewhere than in a compiler "fois", "égale", "tend vers"
const SAID_BY_GRAMMARS = /^(?:[-+<>$]|<=|>=|:=)$/, SAID_BY_MATHS = /^(?:[-+*/=<>%^~$\\→←]|<=|>=|<>|=>|:=|\.{2,3})$/, SAID_BY_PROGRAMS = /^(?:[-+<>$]|<=|>=)$/;
const POINTS = /^[|,.:;!?]$/;

/**
 * '(' → `(`, « ; » → « `;` », $\{$ → `{`, '\n' → `'\n'`, printf("%d\n", x); → code.
 * `formulas(text, fn, dollar)` walks the formulas (replaceMath); `letters`: an answer about grammars, where the
 * quotes of '(' only show a symbol (elsewhere they are part of what a program writes); `program`: a course of
 * programming, where $*$ is a star, not "fois", and $p->next$ is code.
 */
export function wrappedSigns(text, formulas, letters, program = false) {
  if (!/['"‘’“”«$]|\\[([]/.test(text)) return text;
  const aside = [];
  let found = false;
  const hide = (s) => ASIDE + String.fromCharCode(FIRST + aside.push(s) - 1);
  const code = (s) => { found = true; return hide(`\`${s}\``); };
  const said = letters ? SAID_BY_GRAMMARS : program ? SAID_BY_PROGRAMS : SAID_BY_MATHS;
  let s = text.split(CODE).map((part, k) => (k % 2 ? hide(part) : part)).join('');
  s = formulas(s, (tex, display) => {
    const field = program && !display && /^\s*[a-z_]\w*(?:\s*(?:->|\\to(?![A-Za-z]))\s*[a-z_]\w+)+\s*$/.test(tex);
    if (field) return code(tex.replace(/\s*(?:->|\\to(?![A-Za-z]))\s*/g, '->').trim());
    const c = display ? null : signOf(tex);
    return hide(display ? `$$${tex}$$` : `$${tex}$`) + (c && !said.test(c) ? `\uE0F8${c}\uE0F8` : '');
  }, '\\$');
  // (next to another formula, "|" and "," belong to it: $P(A$ $|$ $B)$)
  s = s.replace(/\uE0F4[\uE100-\uF8FF]\uE0F8([^\uE0F8]+)\uE0F8/g, (all, c, at, whole) => (
    POINTS.test(c) && (/[\uE100-\uF8FF]\s*$/.test(whole.slice(0, at)) || /^\s*\uE0F4/.test(whole.slice(at + all.length))) ? all.slice(0, 2) : code(c)));
  if (/['"‘’“”«]/.test(s)) {
    // (typed by the reader of formulas: '\\' has become '\')
    s = s.replace(CALL, (all, pre, call) => (isProgram(call) ? pre + code(call) : all))
      .replace(ESCAPED, (_, pre, c) => pre + code(`'${c}'`))
      .replace(SPACE, (_, pre, one) => pre + code(one ? "' '" : '" "'))
      .replace(SINGLE, (_, pre, c) => pre + code(letters && c !== '\\' && c !== "'" ? bare(c) : `'${c === '\\' ? '\\\\' : c === "'" ? "\\'" : bare(c)}'`))
      .replace(FRENCH, (_, open, c, close) => open + code(bare(c)) + close)
      .replace(DOUBLE, (_, pre, open, c, close) => pre + open + code(bare(c)) + close)
      .replace(STRING, (all, pre, string) => (isProgram(string) ? pre + code(string) : all));
  }
  if (!found) return text;
  for (let k = 0; k < 3 && s.includes(ASIDE); k++) s = s.replace(/\uE0F4([\uE100-\uF8FF])/g, (all, c) => aside[c.charCodeAt(0) - FIRST] ?? all);
  return s;
}

/* ─────────────────────────────── | ( | : a cell of a table ─────────────────────────────── */

/** A cell that is one sign and nothing else, as inline code; any other cell as it is. `.` and `$` have their own words. */
export const signCell = (cell, letters) => {
  if (!cell || cell.length > 4 || !LONE.test(cell)) return cell;
  const c = bare(cell);
  return /^(?:[-.$%→←]|\.{2,3}|->|--)$/.test(c) || (!letters && /^(?:[-+/=<>^~]|<=|>=|=>|<>|:=)$/.test(c)) ? cell : `\`${c}\``;
};
