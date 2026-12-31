// A drawing in an answer. A UML diagram: the picture, and under it how to draw it, one step at a time.
// A graph (bars, tree, curve, Venn…): how to draw it, all in words, and the picture under them. Each
// step adds its elements to the picture (in colour) while what comes later stays a faint trace.
// The voice moves it along (stepForPiece); the arrows do it by hand.

import { umlSource, parseUml, umlSteps, umlKind, umlSkipped } from './uml.js';
import { drawUml } from './uml-draw.js';
import { graphSource, parseGraph, graphSteps, graphTitle, graphTrouble } from './graph.js';
import { drawChart } from './graph-draw.js';

const WORDS = {
  fr: { full: 'Dessin complet', step: (k, n) => `Étape ${k} sur ${n}`, prev: 'Étape précédente', next: 'Étape suivante', zoom: 'Agrandir', close: 'Fermer', smaller: 'Plus petit', bigger: 'Plus grand', arriving: 'Le diagramme arrive…', hint: 'Appuyez sur › pour le dessiner étape par étape.' },
  en: { full: 'Full drawing', step: (k, n) => `Step ${k} of ${n}`, prev: 'Previous step', next: 'Next step', zoom: 'Enlarge', close: 'Close', smaller: 'Smaller', bigger: 'Larger', arriving: 'The diagram is on its way…', hint: 'Press › to draw it step by step.' },
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** How a formula inside a sentence is shown; markdown.js gives it (KaTeX). */
let formula = (tex) => esc(tex);
export const showFormulas = (draw) => { formula = draw; };

let pen = null;
/** The real width of a text on this page, when there is one. */
function measurer() {
  if (pen === null) {
    try {
      const context = document.createElement('canvas').getContext('2d');
      pen = (text, size, bold) => { context.font = `${bold ? '600 ' : ''}${size}px -apple-system, system-ui, "Segoe UI", Roboto, sans-serif`; return context.measureText(text).width; };
      if (!(pen('Diagramme', 13) > 0)) pen = undefined;
    } catch { pen = undefined; }
  }
  return pen;
}

const cache = new Map();

/** The HTML of a ```plantuml or a ```graph block; '' when it can't be drawn (it is then shown as code, or as a list). */
export function umlCard(md, lang = 'en', arriving = false) {
  const w = WORDS[lang] || WORDS.en;
  if (arriving) return `<div class="uml-card uml-wait">${w.arriving}</div>`;
  const key = lang + md;
  if (cache.has(key)) return cache.get(key);
  const html = makeCard(md, lang, w);
  if (cache.size > 30) cache.clear();
  cache.set(key, html);
  return html;
}

/** What a card shows: the picture, the steps, what could not be read. Null when nothing can be drawn. */
function readBlock(md, lang) {
  const data = graphSource(md), source = data == null && umlSource(md);
  const model = data != null ? parseGraph(data, lang) : source && parseUml(source);
  if (!model) return null;
  if (data != null) {
    const name = graphTitle(model, lang);
    return { model, name, steps: graphSteps(model, lang), lost: graphTrouble(model, lang), picture: drawChart(model, { measure: measurer(), label: name, lang }) };
  }
  return { model, steps: umlSteps(model, lang), lost: umlSkipped(model, lang), picture: drawUml(model, { measure: measurer(), label: `${umlKind(model, lang)}${model.title ? `, ${model.title}` : ''}` }) };
}

/** A sentence with formulas between dollars and signs between backticks; each stays on the same line as the punctuation after it. */
const sentence = (s) => s.replace(/ (?=[;:!?](?:\s|$))/g, '\u00A0').split(/(`[^`]+`\u00A0?[.,;:]*|\$[^$]+\$\u00A0?[.,;:]*)/).map((part, k) => {
  if (k % 2 === 0) return esc(part);
  const end = part.lastIndexOf(part[0]), inside = part.slice(1, end);
  const drawn = part[0] === '`' ? `<code>${esc(inside)}</code>` : formula(inside, false);
  return end < part.length - 1 ? `<span class="nobr">${drawn}${part.slice(end + 1)}</span>` : drawn;
}).join('');

function makeCard(md, lang, w) {
  let block;
  try { block = readBlock(md, lang); } catch { return ''; }
  if (!block) return '';
  const { model, picture, steps, lost, name } = block;
  if (!(picture.width > 0 && picture.height > 0) || /NaN|Infinity|undefined/.test(picture.svg.replace(/<text[\s\S]*?<\/text>/g, '').replace(/aria-label="[^"]*"/, ''))) return '';
  const words = (s) => esc(s).replace(/`([^`]*)`/g, '<code>$1</code>');
  // the whole drawing fits the width, down to 40 % of its size; below that it scrolls
  const svg = picture.svg.replace('<svg ', `<svg data-w="${picture.width}" style="width:100%;min-width:${Math.round(picture.width * 0.4)}px;max-width:${picture.width}px" `);
  const start = `data-step="-1" data-lang="${lang === 'fr' ? 'fr' : 'en'}" data-source="${esc(md)}">`;
  const missing = lost ? `<p class="uml-lost">${name === undefined ? esc(lost) : sentence(lost)}${model.skipped.map((l) => ` <code>${esc(l)}</code>`).join('')}</p>` : '';
  // a graph: the words first, all of them, and the drawing under them
  if (name !== undefined) return `<div class="uml-card graph-card" ${start}<p class="graph-name">${sentence(name)}</p>${missing}`
    + `<ol class="uml-steps">${steps.map((s) => `<li data-show="${esc(s.show.join(' '))}">${sentence(s.text)}</li>`).join('')}</ol>`
    + `<div class="uml-scroll">${svg}</div>`
    + `<div class="uml-nav"><button type="button" data-uml="prev" aria-label="${w.prev}">‹</button><button type="button" data-uml="full" class="uml-count">${w.full}</button><button type="button" data-uml="next" aria-label="${w.next}">›</button>`
    + `<button type="button" data-uml="zoom" class="uml-zoom">${w.zoom}</button></div></div>`;
  return `<div class="uml-card" ${start}${missing}`
    + `<div class="uml-scroll">${svg}</div>`
    + `<div class="uml-nav"><button type="button" data-uml="prev" aria-label="${w.prev}">‹</button><button type="button" data-uml="full" class="uml-count">${w.full}</button><button type="button" data-uml="next" aria-label="${w.next}">›</button>`
    + `<button type="button" data-uml="zoom" class="uml-zoom">${w.zoom}</button></div>`
    + `<p class="uml-hint">${w.hint}</p>`
    + `<ol class="uml-steps">${steps.map((s) => `<li data-show="${esc(s.show.join(' '))}">${words(s.text)}</li>`).join('')}</ol></div>`;
}

const stepsOf = (card) => [...card.querySelectorAll('.uml-steps > li')];

/** Shows step k (0, 1, …), or the whole drawing (-1). */
export function showStep(card, k) {
  const steps = stepsOf(card), w = WORDS[card.dataset.lang] || WORDS.en;
  if (!steps.length) return;
  k = Math.max(-1, Math.min(steps.length - 1, k));
  card.dataset.step = k;
  const first = new Map();                                              // when each element is drawn
  steps.forEach((li, n) => { for (const key of li.dataset.show.split(' ')) if (!first.has(key)) first.set(key, n); });
  const now = new Set(k >= 0 ? steps[k].dataset.show.split(' ') : []);
  for (const g of card.querySelectorAll('svg.uml [data-k]')) {
    const key = g.getAttribute('data-k');
    g.classList.toggle('new', now.has(key));
    g.classList.toggle('later', k >= 0 && !now.has(key) && (first.get(key) ?? -1) > k);
  }
  steps.forEach((li, n) => li.classList.toggle('on', n === k));
  card.classList.toggle('stepping', k >= 0);
  card.querySelector('.uml-count').textContent = k < 0 ? w.full : w.step(k + 1, steps.length);
  card.querySelector('[data-uml="prev"]').disabled = k < 0;
  card.querySelector('[data-uml="next"]').disabled = k === steps.length - 1;
  reveal(card);
}

/** Scrolls the drawing so that what this step adds can be seen. */
function reveal(card) {
  const box = card.querySelector('.uml-scroll'), added = [...card.querySelectorAll('svg.uml .new')];
  if (!added.length || (box.scrollWidth <= box.clientWidth + 1 && box.scrollHeight <= box.clientHeight + 1)) return;
  const at = box.getBoundingClientRect(), all = added.map((g) => g.getBoundingClientRect());
  const x1 = Math.min(...all.map((r) => r.left)) - at.left, x2 = Math.max(...all.map((r) => r.right)) - at.left;
  const y1 = Math.min(...all.map((r) => r.top)) - at.top, y2 = Math.max(...all.map((r) => r.bottom)) - at.top;
  if (x1 < 0 || x2 > box.clientWidth) box.scrollLeft += x2 - x1 > box.clientWidth ? x1 - 12 : (x1 + x2 - box.clientWidth) / 2;
  if (y1 < 0 || y2 > box.clientHeight) box.scrollTop += y2 - y1 > box.clientHeight ? y1 - 12 : (y1 + y2 - box.clientHeight) / 2;
}

/** The buttons of the cards inside `root`. `zoom(card)`: shows a card on the whole screen. `moved(card)`: a step was chosen by hand. */
export function wireCards(root, { zoom, moved } = {}) {
  root.addEventListener('click', (event) => {
    const button = event.target.closest && event.target.closest('[data-uml]');
    const card = button && button.closest('.uml-card');
    if (!card) return;
    const what = button.dataset.uml, k = Number(card.dataset.step);
    if (what === 'zoom') { if (zoom) zoom(card); return; }
    if (what === 'in' || what === 'out') { resize(card, what === 'in' ? 1.25 : 0.8); return; }
    if (what === 'full' && k < 0) return;
    showStep(card, what === 'next' ? k + 1 : what === 'prev' ? k - 1 : -1);
    if (moved) moved(card);
  });
}

function resize(card, by) {
  const svg = card.querySelector('svg.uml'), box = card.querySelector('.uml-scroll');
  const old = svg.getBoundingClientRect().width || 1, natural = Number(svg.dataset.w);
  const width = Math.max(Math.min(natural, box.clientWidth) * 0.5, Math.min(natural * 4, old * by));
  const share = [(box.scrollLeft + box.clientWidth / 2) / old, (box.scrollTop + box.clientHeight / 2) / old];
  svg.style.cssText = `width:${width}px;min-width:0;max-width:none`;
  box.scrollLeft = share[0] * width - box.clientWidth / 2;
  box.scrollTop = share[1] * width - box.clientHeight / 2;
}

/** The same card for the whole screen: its size can be changed, with two fingers too. */
export function fullCard(md, lang, step = -1) {
  const w = WORDS[lang] || WORDS.en;
  const holder = document.createElement('div');
  holder.innerHTML = umlCard(md, lang);
  const card = holder.firstElementChild;
  if (!card || !card.dataset.source) return null;
  card.classList.add('uml-full');
  const svg = card.querySelector('svg.uml'), natural = Number(svg.dataset.w);
  svg.style.minWidth = `${Math.round(natural * 0.4)}px`;               // seen whole first, then larger with + or two fingers
  svg.style.maxWidth = `${Math.round(natural * 1.5)}px`;
  const zoom = card.querySelector('[data-uml="zoom"]');
  zoom.outerHTML = `<span class="uml-sizes"><button type="button" data-uml="out" aria-label="${w.smaller}">−</button><button type="button" data-uml="in" aria-label="${w.bigger}">+</button></span>`;
  // two fingers (Safari); elsewhere the buttons do it
  let last = 1;
  card.addEventListener('gesturestart', (e) => { e.preventDefault(); last = 1; });
  card.addEventListener('gesturechange', (e) => { e.preventDefault(); if (e.scale > 0) { resize(card, e.scale / last); last = e.scale; } });
  queueMicrotask(() => showStep(card, step));
  return card;
}

/**
 * The step each piece read aloud is about: `ids` of the pieces made from one drawing, in order. The last
 * ones are its steps; what comes before says what the drawing is (-1: the whole drawing).
 */
export const stepForPiece = (ids, id, card) => Math.max(-1, ids.indexOf(id) - (ids.length - stepsOf(card).length));
