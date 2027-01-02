// The answer as the iPhone app shows it: a page of its own (ios/SnapAloud/Resources/answer.html,
// made by tools/build.mjs) with the formulas drawn by KaTeX, inside a web view that has no network.
// Swift calls SnapAnswer.show(…) as the answer arrives and SnapAnswer.mark(id) as it is read.

import 'katex/contrib/mhchem';                                       // \ce{H2O}
import { renderMarkdown, PIECE_MARK, isTableRow, CODE_IN_ITEM, EMPTY_QUOTE } from './markdown.js';
import { rawPieces } from './chunker.js';
import { fixMath } from './mathfix.js';
import { wireCards, showStep, fullCard, stepForPiece } from './uml-view.js';
import { DRAWN_NAMES } from './graph.js';

const root = document.getElementById('answer');
const post = (message) => {
  try { window.webkit.messageHandlers.answer.postMessage(message); } catch { /* not in the app */ }
};

/** id of a piece read aloud → the number of the passage it belongs to on the page */
let passages = new Map();
let current = -1;
/** number of a passage that is a UML drawing → the ids of the pieces it is read in */
let drawings = new Map();
let last = '';
/** The step shown on each drawing: it stays when the answer is shown again. */
const steps = new Map();
const cards = () => [...root.querySelectorAll('.uml-card[data-step]')];

/** Puts each passage in elements carrying its number, where renderMarkdown left its marks. */
function numberPassages() {
  let n = -1;
  const visit = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = node.data.split(PIECE_MARK);
      if (parts.length === 1 && (n < 0 || !node.data.trim())) return;
      const out = document.createDocumentFragment();
      parts.forEach((text, k) => {
        if (k) n++;
        if (!text) return;
        if (n < 0 || !text.trim()) { out.append(text); return; }
        const span = document.createElement('span');
        span.dataset.n = n;
        span.textContent = text;
        out.append(span);
      });
      node.replaceWith(out);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    // drawn formulas, code blocks and tables are passages as a whole (a block of code made by four
    // spaces holds the marks of its lines: each line is then a passage)
    if (!(node.matches('pre') && node.textContent.includes(PIECE_MARK)) && node.matches('.katex, .katex-display, .said, pre, table, .uml-card')) {
      if (n >= 0) node.dataset.n = n;
      return;
    }
    const empty = node.matches('p') && node.textContent.split(PIECE_MARK).join('').trim() === '' && !node.querySelector('.katex');
    for (const child of [...node.childNodes]) visit(child);
    if (empty) node.remove();                                        // it only held the mark of what follows
  };
  for (const child of [...root.childNodes]) visit(child);
}

function showCurrent() {
  for (const el of root.querySelectorAll('.now')) el.classList.remove('now');
  const n = passages.get(current);
  if (n !== undefined) for (const el of root.querySelectorAll(`[data-n="${n}"]`)) el.classList.add('now');
}

/** The drawing being read follows the voice; the one that has just been read is shown whole. */
let followed = -1;
function followVoice() {
  const n = passages.get(current);
  cards().forEach((card, k) => {
    const mine = Number(card.dataset.n);
    if (n !== undefined && mine === n && drawings.has(n)) { followed = k; go(card, k, stepForPiece(drawings.get(n), current, card)); }
    else if (followed === k && n !== undefined) { followed = -1; go(card, k, -1); }
  });
}
function go(card, k, step) {
  if (Number(card.dataset.step) === step) return;
  steps.set(k, step);
  showStep(card, step);
  post({ step, drawing: k });
}

const INDENTED_CODE = new RegExp(`^[ \\t]+\`\`\`(?![ \\t]*(?:${DRAWN_NAMES})(?![\\p{L}\\p{N}_-]))`, 'iu');

/**
 * Which passage each spoken piece belongs to. `pieces`: [{id, md}] in reading order, each with the
 * piece of Markdown it was made from (several can come from the same one).
 */
export function matchPassages(markdown, pieces) {
  return placePieces(markdown, pieces, false).found;
}

/** A language course is cut differently ("M. Dupont" stays whole): the cut that finds more of the pieces is the one used. */
function placePieces(markdown, pieces, prose) {
  const raw = rawPieces(markdown, { prose });
  const list = raw.map((s) => s.trim());
  // the number a passage gets on the page: table rows after the first, rules and blanks have no mark
  let count = -1;
  const numbers = list.map((s, k) => {
    const unmarked = !s || /^(?:[-*_]\s*){3,}$/.test(s) || (isTableRow(s) && k > 0 && isTableRow(list[k - 1])) || EMPTY_QUOTE.test(s) || startsCode(raw[k])
      || INDENTED_CODE.test(fixMath(raw[k]));                         // (under an item of a list)
    if (!unmarked) count++;
    return Math.max(count, 0);
  });
  const found = new Map();
  let at = 0;
  for (const { id, md } of pieces) {
    let k = at;
    while (k < list.length && list[k] !== md) k++;
    if (k === list.length) continue;
    at = k;
    found.set(id, numbers[k]);
  }
  return { found, prose, missing: pieces.length - found.size };
}
const startsCode = (raw) => { const m = CODE_IN_ITEM.test(raw) && raw.slice(raw.indexOf('```')); return !!m && !DRAWN_START.test(m); };
const DRAWN_START = new RegExp(`^\`\`\`[ \\t]*(?:${DRAWN_NAMES})(?![\\p{L}\\p{N}_-])`, 'iu');

function show(markdown, pieces, lang, arriving, now) {
  document.documentElement.lang = lang === 'fr' ? 'fr' : 'en';
  if (!markdown.startsWith(last.slice(0, 60)) || !markdown) { steps.clear(); followed = -1; }     // another answer
  last = markdown;
  let cut = placePieces(markdown, pieces || [], false);
  if (cut.missing) { const other = placePieces(markdown, pieces || [], true); if (other.missing < cut.missing) cut = other; }
  root.innerHTML = renderMarkdown(markdown, { lang, arriving, marks: true, prose: cut.prose });
  numberPassages();
  passages = cut.found;
  drawings = new Map();
  for (const card of cards()) {
    const n = Number(card.dataset.n);
    drawings.set(n, [...passages].filter(([, at]) => at === n).map(([id]) => id));
  }
  cards().forEach((card, k) => { if ((steps.get(k) ?? -1) >= 0) showStep(card, steps.get(k)); });
  mark(now);
  size();
}

function mark(id) {
  const before = current;
  current = id;
  showCurrent();
  if (id !== before) followVoice();
}

let sent = -1;
function size() {
  const height = Math.ceil(root.getBoundingClientRect().height);
  if (height === sent) return;
  sent = height;
  post({ height });
}

/** This page as a sheet of its own: one drawing on the whole screen. */
let sheet = null;
function zoom(source, lang, step) {
  document.documentElement.lang = lang === 'fr' ? 'fr' : 'en';
  sheet = fullCard(source, lang === 'fr' ? 'fr' : 'en', step);
  document.body.classList.add('full');
  root.replaceChildren(...(sheet ? [sheet] : []));
}

wireCards(root, {
  zoom: (card) => post({ zoom: card.dataset.source, lang: card.dataset.lang, step: Number(card.dataset.step), drawing: cards().indexOf(card) }),
  moved: (card) => { if (!sheet) steps.set(cards().indexOf(card), Number(card.dataset.step)); },
});

window.SnapAnswer = { show, mark, zoom, step: (k) => { if (sheet) showStep(sheet, k); } };
new ResizeObserver(size).observe(root);
// the fonts of the formulas load a moment after the first one is drawn
if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);
post({ ready: true });
