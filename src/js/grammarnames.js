/**
 * Grammars whose symbols are words: Expr → Expr + Terme | Terme, ListeInstr → …, stmt ::= …
 *
 * The readers of a grammar (speechmath.js, grammartext.js) know symbols of one letter. Here every name of a
 * rule is lent a letter the rule doesn't use, the rule is read like any other one, and the names come back in
 * what is said. A rule is a piece of code, a formula or a run typed in a sentence: each is treated on its own.
 */
import { codeToSpeech } from './codespeech.js';

/** The terminals of a language that are words, alone or one after the other. */
export const TERMINAL_WORD = /^(?:id|num|nb|nombre|if|then|else|begin|end|while|do|int|float|char|bool|real|var|program|print|read|write|return|for|si|alors|sinon|fin|fsi|pour|fpour|d[eé]but|tantque|faire|entier|r[eé]el)$/;

// the letters lent, those with a meaning of their own in a grammar answer (G, S, L, E, M, I) last
const POOL = 'XYZWKHJVUBCQFRPDATNOGSLEMI';
const SLOT = 0xF700, ONE = '[\\uF700-\\uF71F]';

// Premier(E), Action[0, id], "si", "avec": the words around the symbols
const CALL = /^(?:premiers?|suivants?|prem|suiv|first|follow|actions?|goto|transiter|transition|fermeture|closure|successeurs?|r[èe]gles?|table|erreur|error|axiome|start|accept(?:er)?|si|sinon|alors|donc|et|ou|avec|car|où|or|and|with|where|if|then|else)$/i;
// PLUS, POINT: said as words they would be signs
const SIGN_WORD = /^(?:PLUS|MOINS|MINUS|FOIS|TIMES|MULT\w*|DIV\w*|[EÉ]GALE?|EQUALS?|POINT\w*|DOT|VIRGULE|COMMA|STAR|[EÉ]TOILE|BARRE|SLASH|DOLLAR|EPSILON)$/;
// "Résultat → …", "Étape → …": the beginning of a sentence
const LABEL = /^(?:[ée]tapes?|entr[ée]es?|sorties?|r[ée]sultats?|conclusions?|valeurs?|r[èe]gles?|donc|exemples?|remarques?|notes?|attention|r[ée]ponses?|solutions?|cas|oui|non|vrai|faux|puis|ensuite|enfin|step|input|output|results?|value|rules?|so|examples?|answer|yes|no|true|false|next|phase|figure|tableau|graphe?|arbre|automate|grammaire|langage|compilateur|analyse(?:ur)?|afn|afd|nfa|dfa)$/i;

/** Expr, ListeInstr, Op: a capital, and a small letter further on. */
const isWord = (w) => w.length > 1 && /^\p{Lu}/u.test(w) && /\p{Ll}/u.test(w) && !CALL.test(w);
/** In a grammar of letters, Sab, Tid and Cc are symbols side by side. */
const isLong = (w) => isWord(w) && /^\p{Lu}+\p{Ll}{2}/u.test(w) && !/^\p{Lu}(?:[a-d]+|[v-z]+|id|num|nb)$/u.test(w);
/** PROGRAMME, LISTE_INST: capitals that a voice says as a word. */
const isCapitals = (w) => /^\p{Lu}[\p{Lu}\d_]{3,}$/u.test(w) && !SIGN_WORD.test(w) && !/(?:^| )\p{L} \p{L}(?: |$)/u.test(codeToSpeech(w, 'fr', { inline: true, letters: true }));
// LL(1), SLR(1): the kind of a grammar
const PARSER = /(?:^|[^A-Za-z])(?:LA|S)?L[LR]\s*\(/;
const isSmall = (w) => /^\p{Ll}[\p{L}_]+$/u.test(w) && !CALL.test(w);

/** The names put aside: `slot` gives each one a character of its own, `lend` a letter that the rest doesn't use. */
function loan() {
  const names = new Map();
  let count = 0;
  return {
    get size() { return names.size; },
    slot(name) {
      if (!names.has(name)) names.set(name, String.fromCharCode(SLOT + names.size));
      count++;
      return names.get(name);
    },
    /** `text` with a letter for each name, and what to say for each letter. Null when the letters run out. */
    lend(text, rest = text) {
      const used = new Set((rest.match(/[A-Za-z]+/g) || []).filter((run) => run.length < 4).join('').toUpperCase());
      const free = [...POOL].filter((c) => !used.has(c)), given = new Map(), of = new Map();
      if (names.size > Math.min(free.length, 26)) return null;
      for (const [name, slot] of names) { given.set(free[of.size], name); of.set(slot, free[of.size]); }
      return { text: text.replace(new RegExp(`([A-Za-z])?(${ONE})`, 'g'), (_, pre, slot) => `${pre ? `${pre} ` : ''}${of.get(slot)}`), given, count };
    },
  };
}

/* ─────────────────────────────── code ─────────────────────────────── */

const CODE_ARROW = /→|⟶|->|::=|⇒|⟹|=>/;
const LAST_WORD = /([\p{L}_][\p{L}_]*(?:\d+[\p{L}_]+)*)\d*['’′]*\s*$/u;
const CODE_CHAIN = new RegExp(`(?:→|⟶|->)\\s*(?:${ONE}|[A-Z])[\\d'’′]*\\s*(?:→|⟶|->)`);

/** Expr → Expr + Terme | Terme in code: { text: "X → X + Y | Y", given, count }. Null when its symbols are letters. */
export function lendCode(code, small = false) {
  const at = code.search(CODE_ARROW);
  if (at < 1) return null;
  const left = (LAST_WORD.exec(code.slice(0, at)) || [])[1] || '', caps = isCapitals(left);
  const named = isWord(left) || caps || (small && isSmall(left) && left.length > 1);
  if (!named && !/^\p{Lu}$/u.test(left)) return null;
  const names = loan();
  const text = code.replace(/([\p{L}_][\p{L}_]*(?:\d+[\p{L}_]+)*)(\d*['’′]*)|(['"‘“])[^'"’”\s]{1,12}['"’”]/gu, (all, word, end) => (
    word && (word === left ? named : named ? isWord(word) || (caps && isCapitals(word)) : isLong(word)) ? names.slot(word) + end : all));
  if (!names.size || CODE_CHAIN.test(text)) return null;
  if (!/→|⟶|->|::=/.test(text)) {
    // Récursive ⇒ Ambiguë: not a derivation, which has a sign, a terminal or a second step
    const [, right = '', more] = text.split(/(?:⇒|⟹|=>)[*∗+]?/);
    if (more === undefined && (PARSER.test(right) || !(/[+*=;|ε]/.test(right) || (right.match(/\p{L}+/gu) || []).some((w) => TERMINAL_WORD.test(w))))) return null;
  }
  return names.lend(text);
}

/* ─────────────────────────────── formulas ─────────────────────────────── */

const PRIMES = "(?:'|\\^\\s*\\{?\\s*\\\\prime\\s*\\}?|_\\s*(?:\\{\\w+\\}|\\w)|\\d)*";
const ARROW = '(?:\\\\(?:to|(?:long)?rightarrow)(?![A-Za-z])|→|⟶|::=)', DOUBLE = '(?:\\\\(?:Right|Longright)arrow(?![A-Za-z])|\\\\implies(?![A-Za-z])|⇒|⟹)';
const SYMBOL = `(?:${ONE}|[A-Z])${PRIMES}`;
const HAS_ARROW = new RegExp(`${ARROW}|${DOUBLE}`);
const TEX_CHAIN = new RegExp(`${ARROW}\\s*${SYMBOL}\\s*${ARROW}`);
const TEX_LEFTS = new RegExp(`(${SYMBOL})\\s*&?\\s*(?:${ARROW})`, 'g'), ALL_ARROWS = new RegExp(ARROW, 'g');
const TEX_TOKEN = /\\(?:text\w*|math(?:it|rm|sf|tt|bf|normal)|operatorname\*?|mbox)\s*\{([^{}]*)\}|\\[A-Za-z]+\*?|\\[^A-Za-z]|\p{L}+/gu;
const IN_GROUP = /^\s*([\p{L}_][\p{L}_]*(?:\d+[\p{L}_]+)*)(\d*)(['’′]*)((?:\.[\p{L}_]{1,12})?)\s*$/u;
const DERIVES = new RegExp(`^\\s*${SYMBOL}\\s*${DOUBLE}`);
const LEFT_GROUP = new RegExp(`\\\\(?:text\\w*|math(?:it|rm|sf|tt|bf|normal)|operatorname\\*?|mbox)\\s*\\{([^{}]*)\\}${PRIMES}\\s*&?\\s*(?:${ARROW}|${DOUBLE})`, 'g');

/** \text{Expr} \to \text{Expr} + \text{Terme}: { text: "X \to X + Y", given, count }. Null when its symbols are letters. */
export function lendTex(tex) {
  if (!HAS_ARROW.test(tex) || !/\p{L}{2}/u.test(tex)) return null;
  const inGroup = (s) => IN_GROUP.exec(s.replace(/\\_/g, '_'));
  // the names on the left of the rules, in small letters or in capitals too
  const lefts = new Set([...tex.matchAll(LEFT_GROUP)].map((m) => (inGroup(m[1]) || [])[1]).filter((w) => w && w.length > 1 && (isWord(w) || isSmall(w) || isCapitals(w))));
  const caps = [...lefts].some(isCapitals), names = loan();
  const text = tex.replace(TEX_TOKEN, (all, group) => {
    if (group === undefined) return all[0] !== '\\' && isLong(all) ? names.slot(all) : all;
    const [, word, index, primes, value] = inGroup(group) || [];
    if (!word || !(lefts.has(word) || isWord(word) || (caps && isCapitals(word)))) return all;
    const slot = names.slot(word);
    return value ? `\\text{${slot}${index}${primes}${value}}` : slot + index + primes.replace(/[’′]/g, "'");
  });
  if (!names.size || TEX_CHAIN.test(text)) return null;
  const arrows = (text.match(ALL_ARROWS) || []).length;
  if (arrows ? (text.match(TEX_LEFTS) || []).length !== arrows : !derives(text)) return null;
  return names.lend(text, text.replace(/\\[A-Za-z]+/g, ' '));
}

/** Expr \Rightarrow Expr + Terme: only symbols, and a sign, a terminal or a second step that no sentence has. */
export function derives(text) {
  if (!DERIVES.test(text)) return false;
  const bare = text.replace(/\\(?:text\w*|math\w+)\s*\{\s*([\p{L}\d]{1,12}|[^\p{L}\s]{1,2})\s*\}/gu, ' $1 ');
  if (PARSER.test(bare) || /\\(?:text|math|in|not|neg|lnot|neq?|leq?|geq?|forall|exists|land|lor)/.test(bare.replace(/\\(?:left|leqslant)(?![A-Za-z])/g, ''))) return false;
  return bare.match(new RegExp(DOUBLE, 'g')).length > 1 || /[+*=;/-]|\\(?:var)?epsilon/.test(bare.replace(/\^\s*\{?\s*[*+]\s*\}?/g, ''))
    || (bare.replace(/\\[A-Za-z]+/g, ' ').match(/\p{L}+/gu) || []).some((w) => TERMINAL_WORD.test(w));
}

/* ─────────────────────────────── what is said ─────────────────────────────── */

/**
 * The names back in what is said: "grand X donne X plus Y" is "Expr donne Expr plus Terme". `told`: the names
 * whose spelling has been given already. Null when a letter was lost on the way.
 */
export function namesBack(said, { given, count }, lang, dictation, told = new Set()) {
  const fr = !/^en/i.test(lang), glued = said.includes('\uE0D0');
  let found = 0;
  const back = said.replace(new RegExp(`(^|[^\\p{L}\\p{N}])(?:(?:grand|capital)[ \\uE0D0])?([${[...given.keys()].join('')}])(?![\\p{L}\\p{N}])`, 'gu'), (_, pre, letter) => {
    const name = given.get(letter), first = !told.has(name);
    found++;
    told.add(name);
    let word = codeToSpeech(name, lang, { inline: true, dictation: dictation && first, letters: true });
    // ListeInstr is one name, "Liste Instr" would be two
    if (first && !dictation && /\p{Ll}\p{Lu}|\p{Lu}{2}\p{Ll}/u.test(name)) word += fr ? ', en un mot' : ', one word';
    if (word.includes(',')) word += ',';
    return pre + (glued ? word.replace(/ /g, '\uE0D0') : word);
  });
  return found === count ? back.replace(/,(?=\s*(?:[,.;:]|$))/g, '') : null;
}

/* ─────────────────────────────── typed in a sentence ─────────────────────────────── */

const TYPED = /(^\s*(?:[-*+]\s+|\(?[Rr]?\d+\s?[.):]\s*)?|[|:;,(]\s*|\s)([\p{L}_][\p{L}_]*(?:\d+[\p{L}_]+)*)(\d*['’′]*\s*)(→|⟶|->|::=|⇒|⟹|=>)/gu;
const PIECE = /\s+|([\p{L}_][\p{L}\d_]*['’′]*)|(['"‘“«])\s?[^'"’”»\s]{1,12}\s?['"’”»]|(→|⟶|->|::=)|((?:⇒|⟹|=>)[*∗+]?)|(:=|<=|>=|<>|==|!=|&&|\|\||[|+*/=<>()[\];:,.!?&%#•·∙ε\uE0F3−-]|\d+)/uy;

// words of a sentence, no grammar has them
const PROSE = /^(?:est|sont|à|aux?|la|les?|de|du|des|une?|car|donc|on|et|ou|où|par|avec|sans|dans|sur|qui|que|se|ne|il|elle|cette?|is|are|the|of|an|and|or|because|so|we|it|by|with|in|to|has|have|gives?|donnent?|devient|becomes?|puis)$/i;

/** Expr → Expr + Terme | Terme typed in a sentence, as inline code. (`Compilateur → code objet` is left as it is.) */
export function markNamed(line) {
  if (!CODE_ARROW.test(line) || !/\p{L}{3}/u.test(line)) return line;
  const row = /^\s*\|/.test(line);
  let out = '', from = 0;
  TYPED.lastIndex = 0;
  for (let m; (m = TYPED.exec(line));) {
    const start = m.index + m[1].length, end = start < from ? 0 : namedEnd(line, m, row);
    if (!end) { TYPED.lastIndex = m.index + m[0].length; continue; }
    out += `${line.slice(from, start)}\`${line.slice(start, end)}\``;
    from = end;
    TYPED.lastIndex = Math.max(end, m.index + 1);
  }
  return out + line.slice(from);
}

/** Where the rule or the derivation that starts with this match ends. 0 when it isn't one. */
function namedEnd(line, m, row) {
  const [all, lead, name, , arrow] = m, begin = m.index + all.length;
  const caps = isCapitals(name), small = isSmall(name) && name.length > 2, letter = /^\p{Lu}$/u.test(name);
  if (LABEL.test(name) || !(letter || caps || small || (isWord(name) && name.length > 2))) return 0;
  // le mot → …: a name in small letters stands at the beginning, or after a colon
  if (small && !/^$|^\s*$|[|:;,(\d.)]\s*$|^\s*[-*+]\s+$/.test(lead)) return 0;
  // (Source → Lexer → …: steps, or the middle of a derivation)
  if (/(?:→|⟶|->|⇒|⟹|=>)[*∗+]?\s*$/.test(line.slice(Math.max(0, m.index - 4), m.index + lead.length)) || PARSER.test(line.slice(begin, begin + 12))) return 0;
  const step = /[⇒⟹]|=>/.test(arrow);
  let end = begin, names = 0, sign = false, sure = false, unknown = 0, known = 0, before = '';
  PIECE.lastIndex = begin;
  for (let p; (p = PIECE.exec(line));) {
    const [piece, word, quote, single, double, c] = p, next = line.slice(p.index + piece.length);
    if (/^\s/.test(piece)) { before = ' '; continue; }
    const apart = before === ' ';
    before = '';
    if (word) {
      const bare = word.replace(/[\d'’′]+$/, '');
      // … Terme. On calcule
      if (bare === name) sure = true;
      else if (isWord(bare) && bare.length > 2) names++;
      else if (TERMINAL_WORD.test(bare)) known++;
      else if (!/^[A-Za-z]$|^\p{Lu}{2,}$/u.test(bare)) {
        // Expr → Expr + Terme est récursive: the sentence goes on
        if (`${bare} ${next}`.split(/[^\p{L}]+/u).some((w) => PROSE.test(w))) break;
        unknown++;
      }
    } else if (quote) sure = true;
    else if (single) {
      // Expr → Terme, Terme → Facteur: the end of the first one; a → b → c: steps
      return 0;
    } else if (double) { if (!step) return 0; if (/^\s*$/.test(line.slice(begin, p.index))) return 0; sure = true; }
    else if (c === '|') { if (row) break; sure = true; }
    else if (c === '.' || c === ':' || c === ',' || c === ';') {
      if (!next.trim()) { if (c === ';' && apart) { sign = true; end = p.index + 1; } break; }
      // (a comma or a point stuck to a word is the sentence's; "; Terme → …" is another rule)
      if (c !== ';' && (!apart || c === '.' || c === ':')) break;
      if (/^\s*[\p{L}_][\p{L}\d_]*['’′]*\s*(?:→|⟶|->|::=)/u.test(next)) break;
      sign = true;
    } else if (/^[+*=<>ε]|^:=$/.test(c) || ((c === '(' || c === '[') && /^\s/.test(next))) sign = true;
    end = p.index + piece.length;
  }
  if (end === begin) return 0;
  const rest = line.slice(end);
  // the next rule: its name was read as a symbol of this one
  if (/^\s*(?:→|⟶|->|::=)/.test(rest)) return 0;
  if (letter && !names) return 0;
  if (small && !sure) return 0;
  if (unknown && !small && !(sure || known || /[;ε]|:=/.test(line.slice(begin, end)))) return 0;
  return sure || known || (sign && (names || /\p{L}/u.test(line.slice(begin, end)))) || (names > 1 && !unknown && /^\s*(?:(?:[-*+]|\d+[.)])\s+)?$/.test(lead) && !rest.trim()) ? end : 0;
}

/* ─────────────────────────────── rules in rows ─────────────────────────────── */

const LAYOUT = /^\s*(?:\\left\s*\\?[{[(|.]\s*)?\\begin\s*\{(aligned|align\*?|alignedat|alignat\*?|array|cases|gathered|gather\*?|split|eqnarray\*?|matrix)\}(?:\s*\[\w\])?([\s\S]*?)\\end\s*\{\1\}\s*(?:\\right\s*\\?[}\])|.]\s*)?[.,]?\s*$/;
const ROW = new RegExp(`^(?:\\(?\\d+\\s*[:.)]\\s*)?(?:[A-Z]|\\\\(?:text\\w*|math\\w+|operatorname)\\s*\\{\\s*(?:\\p{L}|\\\\?_|\\d)+'*\\s*\\})${PRIMES}\\s*${ARROW}`, 'u');
const MORE = /^(?:\\(?:mid|vert)(?![A-Za-z])|\|)/;

/** Rules written one under the other, aligned on their arrows: E \to E + T \mid T \\ T \to F. Other formulas come back as they are. */
export function ruleRows(tex) {
  const m = LAYOUT.exec(tex);
  if (!m) return tex;
  const body = /^(?:array|alignedat|alignat)/.test(m[1]) ? m[2].replace(/^\s*\{(?:[^{}]|\{[^{}]*\})*\}/, '') : m[2], rules = [];
  for (const row of body.split(/\\\\(?:\s*\[[^\]]*\])?/).map((r) => r.replace(/\\hline(?![A-Za-z])/g, '').replace(/\\&|&/g, (c) => (c === '&' ? ' ' : c)).trim())) {
    if (!row) continue;
    if (ROW.test(row)) rules.push(row);
    else if (rules.length && MORE.test(row)) rules[rules.length - 1] += ` ${row}`;
    else return tex;
  }
  return rules.length ? rules.join(' \\\\ ') : tex;
}
