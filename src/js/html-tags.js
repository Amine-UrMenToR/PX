// What of an answer is HTML and what only looks like it: in "Si x<a alors f(x)>0" or "n<b et m>c" the
// signs are signs, and "<div>", "<h1>" or "<!-- … -->" in a sentence is something to show, not to obey.

// The marks of style an answer uses for its own text: a line break, and these when their pair is there.
const KNOWN = 'br|strong|em|b|i|u|del|s|sup|sub';
// alone, closing itself, or with attributes that have a value
const TAG = new RegExp(`<(/?)(${KNOWN})(\\s*/?|(?:\\s+[a-z-]+\\s*=\\s*(?:"[^"<>]*"|'[^'<>]*'|[^\\s"'<>]+))+\\s*/?)>`, 'gi');

/** Goes through the real tags of `text`: `tag(all)` gives what replaces each, `other(between)` the text between them. */
function eachTag(text, tag, other) {
  let out = '', at = 0;
  const lower = text.toLowerCase();
  for (const m of text.matchAll(TAG)) {
    const name = m[2].toLowerCase();
    // "a<b>c", "la balise <em>": a tag only when its pair is there
    if (name !== 'br' && !(m[1] ? new RegExp(`<${name}[\\s>]`).test(lower) : lower.includes(`</${name}>`))) continue;
    out += other(text.slice(at, m.index)) + tag(m[0]);
    at = m.index + m[0].length;
  }
  return out + other(text.slice(at));
}

/** The text with its tags taken out, every other "<" kept. */
export function stripTags(text) {
  return text.includes('<') ? eachTag(text, () => ' ', (s) => s) : text;
}

/** Markdown in which only real tags (and <https://…> links) are HTML: any other "<" is a sign. */
export function escapeSigns(text) {
  if (!text.includes('<')) return text;
  return eachTag(text, (s) => s, (s) => s.replace(/<(?!(?:https?:\/\/|mailto:)[^\s<>]+>)/g, '&lt;'));
}
