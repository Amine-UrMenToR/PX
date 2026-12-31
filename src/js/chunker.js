// Splits an answer that is still arriving (Markdown with LaTeX) into pieces that can be
// read aloud one by one: at line breaks and sentence ends, never inside maths or code.
// Reading can then start after the first sentence instead of after the whole answer.

import { NEW_BLOCK, opensMath } from './mathfix.js';

const ABBREVIATIONS = new Set(['e.g', 'i.e', 'etc', 'vs', 'cf', 'dr', 'mr', 'mrs', 'ms', 'st', 'fig', 'eq', 'p', 'pp',
  'approx', 'resp', 'm', 'mme', 'mlle', 'ex', 'env', 'no', 'n°', 'apt', 'c.-à-d', 'c-à-d', 'c.à.d', 'cad']);

function wordBefore(text, i) {
  let j = i;
  while (j > 0 && /[A-Za-zÀ-ÿ.°-]/.test(text[j - 1])) j--;
  return text.slice(j, i).toLowerCase();
}

// "S. Martin", "J.-P. Morel": the point after an initial does not end the sentence. Words that start a
// sentence after a letter that is no name ("le groupe B. Le projet…", "la droite A. Montrons que…"):
const STARTERS = new Set(('le la les un une des du de ce cet cette ces cela ça il elle ils elles on je tu nous vous mon ma mes ton ta tes son sa ses notre nos votre vos '
  + 'leur leurs donc or car mais et ou si alors ainsi puis ensuite enfin comme pour par dans en sur avec sans à au aux soit soient quand lorsque quel quelle quels quelles '
  + 'qui que quoi où comment pourquoi chaque tout toute tous toutes plusieurs aucun aucune ici voici voilà après avant selon d\'après oui non faux vrai '
  + 'the a an this that these those it he she they we you i in at of for with by from as so then thus hence but and now let there here when where what who which how why '
  + 'its his her our their my your each every all some no yes not true false if is are after before because however finally').split(' '));
// before the initial of a name: nothing, a sign, or (in a language course) one of these
const BEFORE_NAME = /(?:^|[^\p{L}'’])(?:par|de|et|ou|à|avec|chez|selon|pour|contre|que|chercheur|monsieur|madame|m|mm|mme|mlle|dr|pr|prof|mr|mrs|ms|by|of|and|or|with|to|from|for|against|that|professor)\.?\s+$/iu;

/** "Ms. Martin", "Apt. 4": the point of a title before a name, or of a short word before a number. */
export function isShortened(text, i) {
  const before = text.slice(Math.max(0, i - 6), i), after = text.slice(i + 1, i + 6).trimStart();
  return (/(?:^|[^\p{L}])(?:Mrs?|Ms|Dr|Prof|Pr|St|Mme|Mlle|MM)$/u.test(before) && /^\p{Lu}/u.test(after))
    || (/(?:^|[^\p{L}])(?:[Aa]pt|[Ff]ig|[Vv]ol|pp?)$/u.test(before) && /^\d/.test(after));
}

/** Is the point at `i` the one of an initial before a name? null: the next word has not arrived whole. */
export function isInitial(text, i, final = false, prose = false) {
  const head = /(^|[\s(«"“'’])((?:\p{Lu}h?\.[ -]?)*\p{Lu}h?)$/u.exec(text.slice(Math.max(0, i - 40), i));
  if (!head) return false;
  const before = text.slice(Math.max(0, i - 40), i).slice(0, head.index + head[1].length);
  if (/[\p{L}\p{N}]\s+$/u.test(before) && !/\n[ \t]*$/.test(before) && !(prose && BEFORE_NAME.test(before))) return false;
  const after = /^[ \t\u00a0]+(\p{Lu}[\p{L}'’-]*\.?)?/u.exec(text.slice(i + 1, i + 42));
  if (!after) return false;
  if (i + 1 + after[0].length >= text.length && !final) return null;
  const next = after[1];
  if (!next) return false;
  if (/^\p{Lu}h?\.$/u.test(next) || /^(?:\p{Lu}h?\.-)/u.test(text.slice(i + 1).trimStart().slice(0, 4))) return true;    // "J. R. Martin"
  const word = next.replace(/\.$/, '').toLowerCase();
  // "Montrons", "Posez": an instruction, not a name
  return word.length > 1 && (prose || before.trim() || !/(?:ons|ez)$/.test(word)) && !STARTERS.has(word) && !/^(?:[cdjlmnst]|qu)['’]/.test(word);
}

/** T → . T * F: the dot of a parser's item, typed with a space before it, ends no sentence. Null: can't tell yet. */
function isItemMarker(text, i, final) {
  if (!/\s/.test(text[i - 1] || '')) return false;
  if (!/(?:→|⟶|->)[^.→>]*$/.test(text.slice(text.lastIndexOf('\n', i - 1) + 1, i))) return false;
  const rest = text.slice(i + 1);
  if (!final && /^[ \t\u00a0\u202f]*[A-ZÀ-Ý]?$/.test(rest)) return null;
  return !/^\s*(?:[A-ZÀ-Ý][a-zà-ÿ’']|\n|$)/.test(rest);              // (S' → S . On réduit: a new sentence)
}

function isListMarker(text, i) {
  let j = i;
  while (j > 0 && /\d/.test(text[j - 1])) j--;
  if (j === i) return false;
  const lineStart = text.lastIndexOf('\n', j - 1) + 1;
  return /^\s*$/.test(text.slice(lineStart, j));
}

/** "4!", "(n - k)!", "k!", "0, 1, …": a mark that belongs to a formula more often than to a sentence. */
const inFormula = (text, i) => (text[i] === '!' ? /(?:[\d)}]|(?:^|[^A-Za-zÀ-ÿ])[A-Za-z])$/.test(text.slice(Math.max(0, i - 2), i))
  : text[i] === '…' || text.slice(i - 2, i + 1) === '...');

/**
 * Where the first complete piece of `text` ends (an index to cut at), or -1 when more text is
 * needed. `final` means no more text will come.
 */
export function findCut(text, final = false, { minLen = 24, maxLen = 320, prose = false } = {}) {
  const n = text.length;
  let mode = null;          // null | '$' | '$$' | '\\(' | '\\[' | 'env:name' | '```' | '~~~' | '`'
  let lastSoft = -1, lastSpace = -1;
  const row = /^\s*\|/.test(text);                        // a row of a table stays whole: its columns go together
  for (let i = 0; i < n; i++) {
    const c = text[i];
    if (row && c === '\n' && text.slice(0, i).trim()) return i + 1;    // (whatever is still open in it)
    if (mode === null) {
      if (c === '\\') {
        const nx = text[i + 1];
        if (nx === '(' || nx === '[') { mode = '\\' + nx; i++; continue; }
        if (text.startsWith('\\begin{', i)) {
          const m = /^\\begin\{([a-zA-Z*]+)\}/.exec(text.slice(i, i + 48));
          if (m) { mode = 'env:' + m[1]; i += m[0].length - 1; continue; }
        }
        i++;
        continue;
      }
      if (c === '`') {
        if (text.startsWith('```', i)) { mode = '```'; i += 2; } else mode = '`';
        continue;
      }
      if (c === '~' && text.startsWith('~~~', i) && !text.slice(0, i).trim()) { mode = '~~~'; i += 2; continue; }
      if (c === '$') {
        if (text[i + 1] === '$') { mode = '$$'; i++; continue; }
        if (opensMath(text, i)) mode = '$';                // (not the marker of {$, )} or of w$)
        continue;
      }
      if (c === '\n') {
        if (text.slice(0, i).trim()) return i + 1;
        continue;
      }
      if (!row && (c === '.' || c === '!' || c === '?' || c === '…')) {
        const nx = text[i + 1];
        if (nx === undefined) break;                       // can't tell yet whether the sentence ends here
        if (/\s/.test(nx) && i + 1 >= minLen) {
          if (c === '.' && (ABBREVIATIONS.has(wordBefore(text, i)) || isListMarker(text, i))) continue;
          if (!prose && inFormula(text, i)) {                // 4! = 24, 1 + … + n: the formula goes on
            const after = /^[ \t\u00a0\u202f]*([\s\S]?)/.exec(text.slice(i + 1))[1];
            if (!after && !final) break;
            if (/[=≈≠≤≥<>∈×÷+*/−–,;-]/.test(after) && after) continue;
          }
          const marker = c === '.' && !prose && isItemMarker(text, i, final);
          if (marker === null) break;
          if (marker) continue;
          const initial = c === '.' && isInitial(text, i, final, prose);
          if (initial === null) break;
          if (initial) continue;
          if (prose && !final && /^[ \t\u00a0]+$/.test(text.slice(i + 1, i + 8))) break;   // (a closing mark may follow)
          // « Le chat dort. » — the closing quote or bracket belongs to this sentence
          const close = /^\s*[»”’)\]]+/.exec(text.slice(i + 1, i + 8));
          return i + 1 + (close ? close[0].length : 0);
        }
      }
      if ((c === ',' || c === ';' || c === ':') && /\s/.test(text[i + 1] || '')) lastSoft = i + 1;
      else if (c === ' ') lastSpace = i + 1;
      if (i >= maxLen && !row) {
        if (lastSoft > minLen) return lastSoft;
        if (lastSpace > minLen) return lastSpace;
      }
      continue;
    }
    // inside maths or code: only look for the end
    if (mode === '$') {
      if (c === '\\') { i++; continue; }
      if (c === '$') mode = null;
      else if (c === '\n' && text[i + 1] === '\n') mode = null;      // a lone $ (a price?) never spans paragraphs
      else if (c === '\n') {                               // nor two items of a list
        const next = text.slice(i + 1, i + 9);
        if (!final && next.length < 8 && !next.includes('\n')) return -1;
        if (next && NEW_BLOCK.test(next)) return i + 1;
      }
    } else if (mode === '$$') {
      if (c === '$' && text[i + 1] === '$') { mode = null; i++; }
    } else if (mode === '\\(' || mode === '\\[') {
      if (c === '\\' && text[i + 1] === (mode === '\\(' ? ')' : ']')) { mode = null; i++; }
    } else if (mode.startsWith('env:')) {
      const end = '\\end{' + mode.slice(4) + '}';
      if (text.startsWith(end, i)) { mode = null; i += end.length - 1; }
    } else if (mode === '```') {
      if (text.startsWith('```', i)) { mode = null; i += 2; }
    } else if (mode === '~~~') {
      if (c === '~' && text.startsWith('~~~', i) && /\n[ \t]*$/.test(text.slice(0, i))) { mode = null; i += 2; }
    } else if (mode === '`') {
      if (c === '`' || c === '\n') mode = null;
    }
  }
  return final && text.trim() ? n : -1;
}

/**
 * The same pieces for a whole text, uncut: each with the spaces and line breaks around it, so that
 * joined together they are the text again.
 */
export function rawPieces(text, options) {
  const out = [];
  let rest = String(text ?? '');
  while (rest) {
    const cut = findCut(rest, true, options);
    if (cut <= 0) break;
    out.push(rest.slice(0, cut));
    rest = rest.slice(cut);
  }
  if (rest) { if (out.length) out[out.length - 1] += rest; else out.push(rest); }
  return out;
}

const breaksIn = (space) => space.split('\n').length - 1;

/** Feed it text as it streams in; it hands back finished pieces. */
export class SpeechChunker {
  constructor(options = {}) {
    this.buffer = '';
    this.options = options;
    this.tables = !!options.tables;                       // '' before a table that follows a blank line
    this.breaks = 0;                                      // line breaks since the last piece
  }

  /** Add newly received text; returns the pieces that are now complete. */
  push(delta) {
    this.buffer += delta;
    return this.drain(false);
  }

  /** No more text is coming; returns whatever is left. */
  flush() {
    return this.drain(true);
  }

  drain(final) {
    const out = [];
    for (let guard = 0; guard < 5000; guard++) {
      const cut = findCut(this.buffer, final, this.options);
      if (cut <= 0) break;
      const raw = this.buffer.slice(0, cut), piece = raw.trim();
      if (this.tables && /^[ \t]*\n\s*\|/.test(this.buffer)) out.push('');
      else if (this.options.prose && piece) {              // a language course: '' after a blank line, '\n' on a new line
        const gap = this.breaks + breaksIn(raw.slice(0, raw.length - raw.trimStart().length));
        if (gap) out.push(gap > 1 ? '' : '\n');
      }
      this.breaks = piece ? breaksIn(raw.slice(raw.trimEnd().length)) : this.breaks + breaksIn(raw);
      this.buffer = this.buffer.slice(cut);
      if (piece) out.push(piece);
    }
    if (final) {
      if (this.buffer.trim()) out.push(this.buffer.trim());
      this.buffer = '';
    }
    return out;
  }
}
