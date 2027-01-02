// The writing guide: a PDF of what Snap Aloud says → what to write.
//
//   npm run guide                             test-output/SnapAloud-guide.pdf (needs Chrome or Edge)
//   node tools/build-guide.mjs somewhere.pdf
//   node tools/build-guide.mjs --text         the rows as text, to read them over
//
// Every "you hear" line comes from the app's own speech code, so the guide can't disagree with it.
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import katex from 'katex';
import { ESSENTIALS, GREEK, LOOK_ALIKES, SECTIONS, TYPING } from './guide-rows.mjs';
import { toSpeakable } from '../src/js/speechmath.js';
import '../src/js/native-bridge.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/* ── what the app says ── */

/** The reading of `md`, without the marks that switch voices, the opening notice and the final full stop. */
function said(md, lang, options) {
  return tidy(toSpeakable(md, lang, options));
}

function tidy(reading) {
  const text = reading.replace(/[\uE000-\uF8FF]/g, '').replace(/\s+/g, ' ').trim();
  return text.replace(/^Code (en minuscules|in lower case)[^.]*\.\s*/, '').replace(/^(Lettres en majuscules|Letters in capitals)\.\s*/, '')
    .replace(/^,\s*/, '').replace(/([^.])\.$/, '$1');
}

const markdown = (row) => (typeof row === 'string' ? `$${row}$` : row.inline ? '`' + row.inline + '`' : '```' + row.lang + '\n' + row.code + '\n```');

function spoken(entry, { logic = false, course = '' } = {}) {
  const [row, note = ''] = Array.isArray(entry) ? entry : [entry];
  const isCode = typeof row === 'object';
  const md = markdown(row);
  const base = isCode ? { codeVoice: 'mixed' } : { logic };
  const out = { write: isCode ? row.inline || row.code : row, isCode, note };
  // (a section about a course is read the way the app reads an answer of that course)
  const say = (lang, how) => (course ? tidy(SnapSpeech.speakPieces(md, lang, Boolean(how.dictation), 'mixed', Boolean(how.shapes), undefined, course).map((piece) => piece.text).join(' ')) : said(md, lang, { ...base, ...how }));
  for (const lang of ['fr', 'en']) {
    const normal = say(lang, {});
    const dictation = say(lang, { dictation: true });
    const simple = isCode ? normal : say(lang, { shapes: true });
    for (const text of [normal, dictation, simple]) {
      if (!text || /[\\$_{}^]/.test(text)) throw new Error(`${out.write} [${lang}]: “${text}” is not a reading`);
    }
    out[lang] = { normal, dictation, simple };
  }
  return out;
}

/* ── page ── */

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const math = (tex) => katex.renderToString(tex, { throwOnError: true, displayMode: false, output: 'html' });
const written = (r) => (r.isCode ? `<code>${esc(r.write)}</code>` : math('\\displaystyle ' + r.write));

/** What is heard, then how it changes with Dictation and Simple symbols. */
function heard({ normal, dictation, simple }) {
  const extra = [];
  if (dictation !== normal && dictation === simple) extra.push(['Dictation, Simple symbols', dictation]);
  else {
    if (dictation !== normal) extra.push(['Dictation', dictation]);
    if (simple !== normal) {
      // usually only the look of the sign is added: show that, not the whole sentence again
      const looks = simple.match(/\([^()]*\)/g) || [];
      const rest = simple.replace(/ ?\([^()]*\)/g, '');
      extra.push(['Simple symbols', looks.length && rest === normal ? [...new Set(looks)].join(' ') : simple]);
    }
  }
  return `<div class="say">${esc(normal)}</div>` + extra.map(([k, v]) => `<div class="alt"><b>${k}</b> ${esc(v)}</div>`).join('');
}

const table = (section) => `<section><h2>${esc(section.title)} <i>${esc(section.fr)}</i></h2>
<table><thead><tr><th>You hear, in French</th><th>You hear, in English</th><th>You write</th></tr></thead><tbody>
${section.rows.map((row) => {
    const r = spoken(row, section);
    return `<tr><td>${heard(r.fr)}</td><td>${heard(r.en)}</td><td class="w">${written(r)}${r.note ? `<div class="note">${esc(r.note)}</div>` : ''}</td></tr>`;
  }).join('\n')}
</tbody></table></section>`;

const greek = () => `<section><h2>Greek letters <i>Lettres grecques</i></h2>
<p>With Dictation or Simple symbols the capital is said: “delta majuscule”, “capital delta”. In the normal reading it is said only when the small letter is in the same answer.</p>
<table class="greek"><thead><tr>${'<th>French</th><th>English</th><th>Small</th><th>Capital</th>'.repeat(2)}</tr></thead><tbody>
${Array.from({ length: Math.ceil(GREEK.length / 2) }, (_, i) => `<tr>${[GREEK[i], GREEK[i + Math.ceil(GREEK.length / 2)]].map((g) => {
    if (!g) return '<td></td><td></td><td></td><td></td>';
    const r = spoken(g[0]);
    return `<td>${esc(r.fr.normal)}</td><td>${esc(r.en.normal)}</td><td class="w">${math(g[0])}</td><td class="w">${g[1] ? math(g[1]) : ''}</td>`;
  }).join('')}</tr>`).join('\n')}
</tbody></table></section>`;

const lookAlikes = () => `<section><h2>Easy to mix up <i>À ne pas confondre</i></h2>
<p>As read with Dictation on. A comma is a short pause. In the normal reading many of these ends are only a pause, so turn on Dictation or Simple symbols when you copy formulas.</p>
<table class="pairs"><thead><tr><th>You hear</th><th>You write</th><th>You hear</th><th>You write</th></tr></thead><tbody>
${LOOK_ALIKES.map((pair) => `<tr>${pair.map((tex) => {
    const r = spoken(tex);
    return `<td><div class="say">${esc(r.fr.dictation)}</div><div class="alt">${esc(r.en.dictation)}</div></td><td class="w">${written(r)}</td>`;
  }).join('')}</tr>`).join('\n')}
</tbody></table></section>`;

const typing = () => `<section class="part"><h2>Code: how to type it <i>Code : comment le taper</i></h2>
<p>Said with Dictation on. Type everything in lower case unless you hear “majuscule” or “capital”.</p>
<table><thead><tr><th>You hear, in French</th><th>You hear, in English</th><th>You type</th></tr></thead><tbody>
${TYPING.map(({ fr, en, sample, type }) => {
    for (const [lang, phrase] of [['fr', fr], ['en', en]]) {
      const all = said(markdown(sample), lang, { codeVoice: 'mixed', dictation: true });
      if (!phrase.split(' … ').every((part) => all.includes(part))) throw new Error(`“${phrase}” is not said in: ${all}`);
    }
    return `<tr><td><div class="say">${esc(fr)}</div></td><td><div class="say">${esc(en)}</div></td><td class="w text">${type}</td></tr>`;
  }).join('\n')}
</tbody></table></section>`;

const essentials = () => `<div class="grid">${ESSENTIALS.map((row) => {
  const r = spoken(row);
  return `<div class="cell"><div class="sym">${written(r)}</div><div><div class="say">${esc(r.fr.normal)}</div><div class="alt">${esc(r.en.normal)}</div></div></div>`;
}).join('')}</div>`;

const CSS = `
@page { size: A4; margin: 13mm 12mm 14mm; }
* { box-sizing: border-box; }
body { font: 9.4pt/1.38 "Segoe UI", system-ui, sans-serif; color: #16202c; margin: 0; }
h1 { font-size: 21pt; line-height: 1.15; margin: 0 0 1mm; letter-spacing: -.01em; }
.lead { font-size: 10.5pt; color: #45525f; margin: 0 0 5mm; max-width: 165mm; }
h2 { font-size: 13pt; margin: 0 0 2mm; break-after: avoid; }
h2 i { font-style: normal; font-weight: 400; color: #5c6a78; margin-left: 2mm; font-size: 10.5pt; }
h3 { font-size: 10.5pt; margin: 5mm 0 2mm; }
p { margin: 0 0 2.5mm; max-width: 175mm; }
section { margin-top: 8mm; }
.part { break-before: page; }
table { width: 100%; border-collapse: collapse; table-layout: fixed; }
thead { display: table-header-group; }
tr { break-inside: avoid; }
th { text-align: left; font-size: 8.2pt; font-weight: 600; color: #45525f; padding: 0 2.5mm 1.2mm; border-bottom: 1.2pt solid #16202c; }
td { padding: 1.05mm 2.5mm; border-bottom: .5pt solid #d5dce3; vertical-align: middle; overflow-wrap: break-word; }
th:last-child, td.w { width: 27%; }
td.w { background: #eef5f4; font-size: 12pt; }
td.w.text { font-size: 9.4pt; }
code { font: 9.6pt/1.4 Consolas, "Cascadia Mono", monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
.alt { color: #5c6a78; font-size: 8.1pt; line-height: 1.32; margin-top: .4mm; }
.alt b { font-weight: 600; color: #0f6b63; }
.note { font-size: 8.1pt; color: #5c6a78; margin-top: .6mm; }
.pairs th:nth-child(2), .pairs td:nth-child(2), .pairs th:nth-child(4), .pairs td:nth-child(4) { width: 16%; }
.pairs td:nth-child(2) { border-right: 3mm solid #fff; }
.greek th, .greek td { width: 12.5%; }
.greek td:nth-child(4) { border-right: 3mm solid #fff; }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0 5mm; }
.cell { display: flex; align-items: center; gap: 2.5mm; padding: 1.1mm 0; border-bottom: .5pt solid #d5dce3; break-inside: avoid; }
.sym { flex: 0 0 21mm; text-align: center; background: #eef5f4; padding: 1.1mm .5mm; font-size: 11pt; }
.cell .alt { margin-top: 0; }
dl { display: grid; grid-template-columns: 37mm 1fr; gap: 1.2mm 3mm; margin: 0; }
dt { font-weight: 600; } dd { margin: 0; }
.first { break-after: page; }
.katex { font-size: 1.08em; }
`;

const html = () => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Snap Aloud: what you hear, what you write</title>
<link rel="stylesheet" href="${pathToFileURL(join(ROOT, 'node_modules/katex/dist/katex.min.css')).href}"><style>${CSS}</style></head><body>
<div class="first">
<h1>What you hear, what you write</h1>
<p class="lead">What Snap Aloud says for each sign, in French and in English, and how to write it down. This page is the summary; the full tables follow.</p>
<h3 style="margin-top:0">The ones you meet most</h3>
${essentials()}
<h3>Settings that help when you write</h3>
<dl>
<dt>Dictation</dt><dd>Reads slowly in short groups and waits while you write. It says where each bracket, root, exponent and fraction ends, and every sign and capital in code.</dd>
<dt>Simple symbols</dt><dd>Also says what a sign looks like: “appartient à (signe E arrondi)”. The tables show the words it adds, or the new sentence when it changes. Don’t write the words in brackets: they only describe the sign.</dd>
<dt>Words not to write</dt><dd>The speed of those descriptions and of the help in a dictation (“Fin du tableau”, “End of the table”): like the rest, faster, much faster, or described the first time only. You get no time to copy them, because nobody writes them.</dd>
<dt>Pause between words</dt><dd>Silence after each word, in milliseconds: 500 is half a second, 0 is normal reading.</dd>
<dt>Speed</dt><dd>How fast the words themselves are said.</dd>
</dl>
<h3>Small or capital letter?</h3>
<p>In Dictation: “grand F” or “capital F” is a capital, and a letter without it is small. When an answer has only capitals, the reading says so once at the start (“Lettres en majuscules”, “Letters in capitals”) and then just the letters. In the normal reading “grand” is said only when the small letter is there too.</p>
</div>
<h2>Words that tell you how to write <i>In Dictation</i></h2>
<dl>
<dt>Code</dt><dd>“Code en minuscules et sans accent, sauf si je le dis” holds for the whole block. Then only “majuscule” and “avec accent” are said.</dd>
<dt>Spaces</dt><dd>In a command or in what a program prints, “espace” is a space. If nothing is said before or after a sign, there is no space.</dd>
<dt>Names</dt><dd>“en un seul mot”: no space inside the name (dateNaissance). “avec S à la fin”: write the silent S (notes, Factures).</dd>
<dt>Tables</dt><dd>First its size: “Tableau à écrire: 3 colonnes, les titres et 4 lignes. Titres: Tâche; Durée; Prédécesseurs”, so you can draw the empty table. At the end: “Fin du tableau”. Each row starts with its name (“ligne A”, “Tâche B”) and its cells follow in the order of the columns; “vide” is an empty cell. When the cells are said with their column (“colonne b: …”), the columns that are not said stay empty.</dd>
<dt>Drawings</dt><dd>“Dessin à faire” starts a graph, an automaton, a tree or a curve: the app says how to draw it, step by step, until “Fin du dessin”. The finished drawing is under the text on the screen.</dd>
<dt>Read on the sheet</dt><dd>“Lecture du tableau” or “Lecture graphique” comes before values taken from a table or a graph of the exercise.</dd>
<dt>Big numbers</dt><dd>Said in parts, with a silence between them: “mille 23” is 1023, “18 mille 500” is 18500, “2 millions, 300 mille” is 2300000.</dd>
<dt>Paragraphs</dt><dd>In French and English language answers, “Nouveau paragraphe” and “À la ligne” are said, and the word asked for is spelled after its sentence.</dd>
</dl>
${lookAlikes()}
${SECTIONS.filter((s) => !s.code).map((s) => table(s) + (s.title.startsWith('Brackets') ? greek() : '')).join('\n')}
${typing()}
${SECTIONS.filter((s) => s.code).map(table).join('\n')}
</body></html>`;

/* ── run ── */

if (process.argv.includes('--text')) {
  for (const section of SECTIONS) {
    console.log(`\n## ${section.title}`);
    for (const row of section.rows) {
      const r = spoken(row, section);
      console.log(r.write, ...['fr', 'en'].map((l) => `\n   ${l} ${[...new Set([r[l].normal, r[l].dictation, r[l].simple])].join('\n      ')}`));
    }
  }
} else {
  const out = resolve(process.argv[2] || join(ROOT, 'test-output', 'SnapAloud-guide.pdf'));
  const executablePath = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
  if (!executablePath) throw new Error('Chrome or Edge is needed to make the PDF');
  const { chromium } = await import('playwright-core');
  mkdirSync(dirname(out), { recursive: true });
  const page0 = join(ROOT, 'test-output', 'guide.html');
  mkdirSync(dirname(page0), { recursive: true });
  writeFileSync(page0, html());
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(page0).href);
    await page.evaluate(() => document.fonts.ready);
    const wide = await page.evaluate(() => [...document.querySelectorAll('td, .sym')].filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent.slice(0, 60)));
    if (wide.length) console.warn('Wider than its cell on screen:', wide);
    await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: '<div style="width:100%;font:7.5pt Segoe UI,sans-serif;color:#5c6a78;padding:0 12mm;display:flex;justify-content:space-between"><span>Snap Aloud: what you hear, what you write</span><span class="pageNumber"></span></div>' });
  } finally {
    await browser.close();
    rmSync(page0, { force: true });
  }
  console.log(out);
}
