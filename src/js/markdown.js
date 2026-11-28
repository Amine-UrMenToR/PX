// Turns the model's Markdown + LaTeX into safe HTML for the screen.
// Maths is cut out before Markdown runs (so "\(" and "_" survive), the Markdown HTML is
// sanitized, then KaTeX output (built from text with `trust: false`) is put back.

import { marked } from 'marked';
import DOMPurify from 'dompurify';
import katex from 'katex';
import { replaceMath } from './speechmath.js';

const MACROS = {
  '\\R': '\\mathbb{R}', '\\N': '\\mathbb{N}', '\\Z': '\\mathbb{Z}', '\\Q': '\\mathbb{Q}', '\\C': '\\mathbb{C}',
};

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

export function renderTex(tex, display) {
  const key = (display ? 'D' : 'I') + tex;
  const hit = texCache.get(key);
  if (hit !== undefined) return hit;
  const html = renderTexUncached(tex, display);
  if (texCache.size > 400) texCache.clear();
  texCache.set(key, html);
  return html;
}

function renderTexUncached(tex, display) {
  if (!katex || typeof katex.renderToString !== 'function') return `<code>${escapeHtml(tex)}</code>`;
  try {
    return katex.renderToString(tex, {
      displayMode: display,
      throwOnError: false,
      output: 'htmlAndMathml',
      strict: 'ignore',
      trust: false,
      macros: { ...MACROS },
      maxSize: 40,
      maxExpand: 500,
    });
  } catch {
    return `<code>${escapeHtml(tex)}</code>`;
  }
}

/** Markdown with $…$, $$…$$, \(…\), \[…\] and \begin{…} maths → sanitized HTML. */
export function renderMarkdown(md) {
  // If the libraries failed to load (offline, blocked CDN), show plain, escaped text.
  if (!marked || typeof marked.parse !== 'function' || !DOMPurify || typeof DOMPurify.sanitize !== 'function') {
    return escapeHtml(md || '').split(/\n{2,}/).map((p) => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
  }
  const code = [];
  const maths = [];
  // 1. keep code out of the maths scan
  let src = String(md || '')
    .replace(/```[\s\S]*?(?:```|$)/g, (m) => { code.push(m); return `@@KCODE${code.length - 1}@@`; })
    .replace(/`[^`\n]+`/g, (m) => { code.push(m); return `@@KCODE${code.length - 1}@@`; });
  // 2. cut out the maths
  src = replaceMath(src, (tex, display) => {
    maths.push({ tex, display });
    const token = `@@KMATH${maths.length - 1}@@`;
    return display ? `\n\n${token}\n\n` : token;
  });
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
