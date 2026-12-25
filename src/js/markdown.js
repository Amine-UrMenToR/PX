// Turns the model's Markdown + LaTeX into safe HTML for the screen.
// Maths is cut out before Markdown runs (so "\(" and "_" survive), the Markdown HTML is
// sanitized, then KaTeX output (built from text with `trust: false`) is put back.

import { marked } from 'marked';
import DOMPurify from 'dompurify';
import katex from 'katex';
import { replaceMath, mapBareMath, latexToSpeech } from './speechmath.js';
import { fixMath, openMathAt } from './mathfix.js';
import { rawPieces } from './chunker.js';
import { umlCard } from './uml-view.js';

const MACROS = {
  '\\R': '\\mathbb{R}', '\\N': '\\mathbb{N}', '\\Z': '\\mathbb{Z}', '\\Q': '\\mathbb{Q}', '\\C': '\\mathbb{C}',
  // commands of other packages, which KaTeX doesn't know
  '\\mathds': '\\mathbb', '\\Card': '\\operatorname{Card}', '\\card': '\\operatorname{card}',
  '\\Ker': '\\operatorname{Ker}', '\\rg': '\\operatorname{rg}', '\\pgcd': '\\operatorname{pgcd}', '\\ppcm': '\\operatorname{ppcm}',
  '\\Var': '\\operatorname{Var}', '\\Cov': '\\operatorname{Cov}', '\\E': '\\mathbb{E}',
  '\\wideparen': '\\overgroup', '\\overarc': '\\overgroup',
  '\\og': '\\text{« }', '\\fg': '\\text{ »}',
};

// The language a formula is said in when it can't be drawn (see drawOrSay).
let wordsLang = 'en';

const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Links in an answer open in a new tab, without access back to this page.
let linkHookInstalled = false;
function installLinkHook() {
  if (linkHookInstalled || !DOMPurify || typeof DOMPurify.addHook !== 'function') return;
  linkHookInstalled = true;
  DOMPurify.addHook('afterSanitizeAttributes', (node) => {
    if (node.tagName === 'A') {
      node.setAttribute('target', '_blank');
      node.setAttribute('rel', 'noopener noreferrer');
    }
  });
}

// The answer is re-rendered many times while it streams in; each formula is drawn once.
const texCache = new Map();
const canDraw = () => !!katex && typeof katex.renderToString === 'function';

export function renderTex(tex, display) {
  const key = (display ? 'D' : 'I') + wordsLang + tex;
  const hit = texCache.get(key);
  if (hit !== undefined) return hit;
  const html = canDraw() ? drawOrSay(tex, display) : `<code>${escapeHtml(tex)}</code>`;
  if (texCache.size > 400) texCache.clear();
  texCache.set(key, html);
  return html;
}

function draw(tex, display) {
  return katex.renderToString(tex, {
    displayMode: display,
    throwOnError: true,
    output: 'htmlAndMathml',
    strict: 'ignore',
    trust: false,
    macros: { ...MACROS },
    maxSize: 40,
    maxExpand: 500,
  });
}

/**
 * The formula drawn; one that KaTeX can't draw is written in words, as it is read aloud: never as
 * raw LaTeX.
 */
function drawOrSay(tex, display) {
  // (a label means nothing on the screen)
  const clean = tex.replace(/\\label\{[^{}]*\}/g, '').trim();
  // the second try: "a &= b \\ c &= d" written without \begin{aligned}
  const tries = [clean, `\\begin{aligned}${clean}\\end{aligned}`];
  for (const attempt of tries) {
    try { return draw(attempt, display); } catch { /* the next one */ }
  }
  let said = '';
  try { said = latexToSpeech(clean, wordsLang); } catch { /* shown as it is */ }
  return said ? `<span class="said">${escapeHtml(said)}</span>` : `<code>${escapeHtml(tex)}</code>`;
}

/** Formulas written without $ ("so x^2 = 4"): put between $…$ when KaTeX can draw them. */
function delimitBare(line, lang) {
  if (!/\\[a-zA-Z]+|[\^_]/.test(line) || !canDraw()) return line;
  return mapBareMath(line, lang, (run, punct) => {
    const tex = run.trim();
    const after = run.slice(run.trimEnd().length);
    // a Markdown mark, a word_with_underscores or a token of ours: text
    if (/[*`~]|__|@@|[A-Za-z]{2,}_/.test(tex)) return run + punct;
    try { draw(tex, false); } catch { return run + punct; }
    return `$${tex}$${after}${punct}`;
  });
}

/** Marks, while Markdown runs, where each piece read aloud starts (answer-view.js turns them into elements). */
export const PIECE_MARK = '\u2E3F';
const BLOCK_PREFIX = /^(\s*(?:(?:>|#{1,6}|[-*+]|\d{1,9}[.)])[ \t]+)*)([\s\S]*)$/;
const isTableRow = (s) => /^\s*\|/.test(s);

function markPiece(text, previous) {
  if (!text.trim()) return text;
  if (isTableRow(text)) return isTableRow(previous) ? text : `${PIECE_MARK}\n\n${text}`;     // a table: one mark, before it
  if (/^\s*@@K(?:CODE|UMLN)\d+@@\s*$/.test(text)) return /^[ \t]/.test(text) ? text : `${PIECE_MARK}\n\n${text}`;
  if (/^\s*(?:[-*_]\s*){3,}$/.test(text)) return text;                                        // a rule
  const [, prefix, rest] = BLOCK_PREFIX.exec(text);
  return `${prefix}${PIECE_MARK}${rest}`;
}

/**
 * Markdown with $…$, $$…$$, \(…\), \[…\] and \begin{…} maths → sanitized HTML.
 * `lang`: the language of the answer. `arriving`: the answer isn't finished, so a formula still
 * being written waits instead of showing its code. `marks`: PIECE_MARK before each piece read aloud.
 */
export function renderMarkdown(md, { lang = 'en', arriving = false, marks = false } = {}) {
  wordsLang = lang === 'fr' ? 'fr' : 'en';
  let text = String(md || '');
  if (arriving) {
    const open = openMathAt(text);
    if (open !== -1) text = text.slice(0, open);
  }
  // If the libraries failed to load (offline, blocked CDN), show plain, escaped text.
  if (!marked || typeof marked.parse !== 'function' || !DOMPurify || typeof DOMPurify.sanitize !== 'function') {
    return escapeHtml(text).split(/\n{2,}/).map((p) => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
  }
  const code = [];
  const maths = [];
  const drawings = [];
  const keepCode = (m) => { code.push(m); return `@@KCODE${code.length - 1}@@`; };
  const cutMaths = (s) => replaceMath(s, (tex, display) => {
    maths.push({ tex, display });
    const token = `@@KMATH${maths.length - 1}@@`;
    return display ? `\n\n${token}\n\n` : token;
  });
  const cutOut = (s) => {
    // 1. formulas wrapped in code marks become formulas; keep real code out of the maths scan
    const plain = fixMath(s)
      .replace(/^[ \t]*```[ \t]*(?:plantuml|puml|uml)\b[\s\S]*?(?:```|$(?![\s\S]))/gim, (m) => {
        const card = umlCard(m, wordsLang, arriving && !/```\s*$/.test(m));
        if (!card) return keepCode(m);
        drawings.push(card);
        return `@@KUMLN${drawings.length - 1}@@`;
      })
      .replace(/```[\s\S]*?(?:```|$)/g, keepCode)
      .replace(/`[^`\n]+`/g, keepCode);
    // 2. cut out the maths, then the formulas written without dollars
    return cutMaths(cutMaths(plain).split('\n').map((line) => delimitBare(line, lang)).join('\n'));
  };
  let src;
  if (marks) {
    let previous = '';
    src = rawPieces(text).map((raw) => {
      const marked_ = markPiece(cutOut(raw), previous);
      previous = raw;
      return marked_;
    }).join('');
  } else src = cutOut(text);
  // A full stop after a displayed formula would become a paragraph of its own.
  src = src.replace(/(@@KMATH\d+@@)\n\n[.,;:]+(?=\s|$)/g, '$1\n\n');
  // 3. put code back for Markdown to format
  src = src.replace(/@@KCODE(\d+)@@/g, (_, i) => code[Number(i)]);
  // 4. Markdown → sanitized HTML. An allow-list: text in a photo could make the AI write raw
  //    HTML, and an element carrying one of the app's own ids (or a form, dialog…) must never
  //    reach the page.
  let html = marked.parse(src, { async: false, gfm: true, breaks: true });
  installLinkHook();
  html = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'b', 'i', 'del', 's', 'code', 'pre', 'ul', 'ol', 'li', 'blockquote', 'hr',
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'sup', 'sub', 'span', 'a'],
    ALLOWED_ATTR: ['href', 'title', 'start', 'align', 'colspan', 'rowspan'],
    ALLOW_DATA_ATTR: false,
  });
  // the diagrams, drawn by uml-draw.js (every text in them escaped)
  html = html.replace(/<p>@@KUMLN(\d+)@@<\/p>|@@KUMLN(\d+)@@/g, (_, a, b) => drawings[Number(a ?? b)] || '');
  // 5. maths back in, rendered. A short inline formula stays on the same line as the
  //    punctuation after it (otherwise "x = 0" and its full stop can wrap apart).
  return html.replace(/@@KMATH(\d+)@@([.,;:!?)\]»”%]*)/g, (_, i, punct) => {
    const m = maths[Number(i)];
    if (!m) return punct;
    const rendered = renderTex(m.tex, m.display);
    if (!punct || m.display || m.tex.length > 48) return rendered + punct;
    return `<span class="nobr">${rendered}${punct}</span>`;
  });
}
