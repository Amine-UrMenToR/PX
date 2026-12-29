// Splits an answer that is still arriving (Markdown with LaTeX) into pieces that can be
// read aloud one by one: at line breaks and sentence ends, never inside maths or code.
// Reading can then start after the first sentence instead of after the whole answer.

const ABBREVIATIONS = new Set(['e.g', 'i.e', 'etc', 'vs', 'cf', 'dr', 'mr', 'mrs', 'ms', 'st', 'fig', 'eq', 'p', 'pp',
  'approx', 'resp', 'm', 'mme', 'mlle', 'ex', 'env', 'no', 'n°', 'c.-à-d', 'c-à-d', 'c.à.d', 'cad']);

function wordBefore(text, i) {
  let j = i;
  while (j > 0 && /[A-Za-zÀ-ÿ.°-]/.test(text[j - 1])) j--;
  return text.slice(j, i).toLowerCase();
}

function isListMarker(text, i) {
  let j = i;
  while (j > 0 && /\d/.test(text[j - 1])) j--;
  if (j === i) return false;
  const lineStart = text.lastIndexOf('\n', j - 1) + 1;
  return /^\s*$/.test(text.slice(lineStart, j));
}

/**
 * Where the first complete piece of `text` ends (an index to cut at), or -1 when more text is
 * needed. `final` means no more text will come.
 */
export function findCut(text, final = false, { minLen = 24, maxLen = 320 } = {}) {
  const n = text.length;
  let mode = null;          // null | '$' | '$$' | '\\(' | '\\[' | 'env:name' | '```' | '~~~' | '`'
  let lastSoft = -1, lastSpace = -1;
  const row = /^\s*\|/.test(text);                        // a row of a table stays whole: its columns go together
  for (let i = 0; i < n; i++) {
    const c = text[i];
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
        const nx = text[i + 1];
        if (nx !== undefined && !/\s/.test(nx)) mode = '$';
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

/** Feed it text as it streams in; it hands back finished pieces. */
export class SpeechChunker {
  constructor(options = {}) {
    this.buffer = '';
    this.options = options;
    this.tables = !!options.tables;                       // '' before a table that follows a blank line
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
      const piece = this.buffer.slice(0, cut).trim();
      if (this.tables && /^[ \t]*\n\s*\|/.test(this.buffer)) out.push('');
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
