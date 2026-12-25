// The page that shows answers in the iPhone app (ios/SnapAloud/Resources/answer.html), checked in a
// real Chrome: formulas are drawn, no LaTeX is ever left as code, the sentence being read is marked.
// Usage: npm run build && node tools/e2e-answer.mjs      Screenshots go to test-output/.

import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { findBrowser } from './icons.mjs';
import { SpeechChunker } from '../src/js/chunker.js';
import { DIAGRAMS } from '../test/fixtures/diagrams.js';
import '../src/js/native-bridge.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'test-output');

const ANSWER = `### Exercice 1, question 1

On cherche le discriminant de l'équation. On a \`$x^2 - 5x + 6 = 0$\`, donc $\\Delta = b^2 - 4ac = 25 - 24 = 1$.

Réponse : $\\Delta = 1$.

### Exercice 1, question 2 a)

On applique la formule, puisque \\Delta > 0 :

$$x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$$

1. La première solution est $x_1 = 2$.
2. La seconde est \`x_2 = \\frac{5+1}{2} = 3\`.

Réponse : $S = \\{2 ; 3\\}$.

### Exercice 1, question 2 b)

\`\`\`latex
f(x) = \\begin{cases} x^2 & \\text{si } x \\geq 0 \\\\ 0 & \\text{sinon} \\end{cases}
\`\`\`

Réponse : $f$ est continue en $ 0 $, et \\(\\lim_{x \\to 0} f(x) = 0\\).

### Exercice 2

Le programme affiche \`Bonjour\`, avec \`printf("%d\\n", x);\` dans \`main.c\` :

\`\`\`c
#include <stdio.h>
int main(void) {
    printf("Bonjour\\n");
    return 0;
}
\`\`\`

| $A$ | $B$ | $S$ |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 1 |

Réponse : le *thread* affiche $\\overline{A \\cdot B}$.`;

const pieces = (md) => {
  const c = new SpeechChunker();
  return c.push(md).concat(c.flush()).map((piece, k) => ({ id: k + 1, md: piece }));
};

/** Text on the page that still looks like LaTeX (outside the copy KaTeX hides for screen readers). */
const rawCode = () => {
  const copy = document.getElementById('answer').cloneNode(true);
  for (const el of copy.querySelectorAll('.katex-mathml, pre, code')) el.remove();
  return (copy.textContent.match(/\\[a-zA-Z]+|\$|[\^_]\{|\u2E3F|@@/g) || []).join(' ');
};

const browser = await chromium.launch({ executablePath: findBrowser(), headless: true });
try {
  await mkdir(out, { recursive: true });
  const page = await browser.newPage({ viewport: { width: 330, height: 900 }, deviceScaleFactor: 2 });
  const problems = [];
  page.on('pageerror', (e) => problems.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
  page.on('request', (r) => { if (!/^(file|data):/.test(r.url())) problems.push(`network: ${r.url()}`); });
  // what WKWebView gives the page
  await page.addInitScript(() => {
    window.__posted = [];
    window.webkit = { messageHandlers: { answer: { postMessage: (m) => window.__posted.push(m) } } };
  });
  await page.goto(pathToFileURL(path.join(root, 'ios/SnapAloud/Resources/answer.html')).href);
  assert.ok(await page.evaluate(() => window.__posted.some((m) => m.ready)), 'says when it is ready');

  // 1. the whole answer
  const list = pieces(ANSWER);
  await page.evaluate(([md, p]) => window.SnapAnswer.show(md, p, 'fr', false, -1), [ANSWER, list]);
  assert.equal(await page.evaluate(rawCode), '', 'no LaTeX left as code');
  const seen = await page.evaluate(() => ({
    headings: [...document.querySelectorAll('h3')].map((h) => h.textContent),
    formulas: document.querySelectorAll('.katex').length,
    displays: document.querySelectorAll('.katex-display').length,
    blocks: [...document.querySelectorAll('pre')].map((x) => x.textContent.trim().split('\n').length),
    code: [...document.querySelectorAll('p code')].map((x) => x.textContent),
    rows: document.querySelectorAll('table tr').length,
    items: document.querySelectorAll('ol li').length,
    emptyParagraphs: [...document.querySelectorAll('p')].filter((x) => !x.textContent.trim()).length,
  }));
  assert.deepEqual(seen.headings, ['Exercice 1, question 1', 'Exercice 1, question 2 a)', 'Exercice 1, question 2 b)', 'Exercice 2']);
  assert.equal(seen.displays, 2);
  assert.deepEqual(seen.blocks, [5], 'the C program stays code, the LaTeX block does not');
  assert.deepEqual(seen.code, ['Bonjour', 'printf("%d\\n", x);', 'main.c']);
  assert.equal(seen.rows, 3);
  assert.equal(seen.items, 2);
  assert.equal(seen.emptyParagraphs, 0);
  assert.ok(seen.formulas >= 15, `formulas drawn: ${seen.formulas}`);

  // 2. the piece being read is marked, every one of them, and only it
  for (const p of list) {
    const now = await page.evaluate((id) => {
      window.SnapAnswer.mark(id);
      return [...document.querySelectorAll('.now')].map((el) => {
        const c = el.cloneNode(true);
        for (const x of c.querySelectorAll('.katex-mathml')) x.remove();
        return c.textContent;
      }).join('|');
    }, p.id);
    if (/^\|/.test(p.md)) { assert.match(now, /^A|S/, 'a row marks its table'); continue; }
    assert.ok(now, `nothing marked for: ${p.md}`);
    const word = (p.md.replace(/```\w*/g, ' ').replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$|`[^`]*`|\\\(.*?\\\)|\\[A-Za-z]+/g, ' ').match(/[A-Za-zÀ-ÿ]{5,}/) || [])[0];
    if (word && !/cases|begin|frac|sqrt|latex|include/.test(word)) assert.ok(now.includes(word), `${JSON.stringify(p.md)} marks ${JSON.stringify(now)}`);
  }
  await page.evaluate(() => window.SnapAnswer.mark(-1));
  assert.equal(await page.locator('.now').count(), 0);

  // 3. while it arrives, letter by letter: never a half-written formula on the screen
  for (let n = 1; n <= ANSWER.length; n += 3) {
    const part = ANSWER.slice(0, n);
    const bad = await page.evaluate(([md, f]) => {
      window.SnapAnswer.show(md, [], 'fr', true, -1);
      return new Function(`return (${f})()`)();
    }, [part, rawCode.toString()]).catch((e) => String(e));
    // (written without dollars, "\Delta > 0" is only recognised once the word is complete)
    if (bad && !/^\\(?:D|De|Del|Delt|b|be|beg|begi|begin|\()?$/.test(bad.trim())) assert.fail(`after ${JSON.stringify(part.slice(-40))}: ${bad}`);
  }

  // 4. the height follows the content
  await page.evaluate(([md, p]) => window.SnapAnswer.show(md, p, 'fr', false, 7), [ANSWER, list]);
  await page.waitForTimeout(200);
  const [posted, real] = await page.evaluate(() => [window.__posted.filter((m) => m.height).pop().height,
    Math.ceil(document.getElementById('answer').getBoundingClientRect().height)]);
  assert.equal(posted, real);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'nothing sticks out');
  await page.setViewportSize({ width: 330, height: real + 20 });
  await page.screenshot({ path: path.join(out, 'answer-light.png') });
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.evaluate(() => { document.body.style.background = '#1c1c1e'; });
  await page.screenshot({ path: path.join(out, 'answer-dark.png') });

  // 5. formulas KaTeX can't draw are written in words
  await page.evaluate(() => window.SnapAnswer.show('On a $\\truc{x} + 1$ et $\\ce{H2O}$ et $a &= b \\\\ c &= d$.', [], 'fr', false, -1));
  assert.equal(await page.evaluate(rawCode), '');
  assert.equal(await page.locator('.said').count(), 1);

  // 6. UML: each diagram drawn, and its steps following the voice
  await page.setViewportSize({ width: 350, height: 900 });
  for (const [name, source] of Object.entries(DIAGRAMS)) {
    const md = `### Question 1\n\n\`\`\`plantuml\n${source}\n\`\`\`\n\nFin de la question.`;
    const spoken = globalThis.SnapSpeech.speakPieces(md, 'fr').map((x, k) => ({ id: k + 1, md: x.md }));
    const steps = await page.evaluate(([m, p]) => {
      window.SnapAnswer.show(m, p, 'fr', false, -1);
      const card = document.querySelector('.uml-card');
      return p.map(({ id }) => { window.SnapAnswer.mark(id); return `${card.dataset.step}${card.classList.contains('now') ? '*' : ''}`; });
    }, [md, spoken]);
    const n = spoken.length - 3;                                       // the heading, what it is, …, the last sentence
    assert.deepEqual(steps, ['-1', '-1*', ...Array.from({ length: n }, (_, k) => `${k}*`), '-1'], name);
    // nothing written over a box it doesn't belong to: every text is inside the picture
    const outside = await page.evaluate(() => {
      const svg = document.querySelector('svg.uml'), all = svg.getBoundingClientRect();
      return [...svg.querySelectorAll('text')].filter((t) => { const r = t.getBoundingClientRect(); return r.left < all.left - 1 || r.right > all.right + 1 || r.top < all.top - 1 || r.bottom > all.bottom + 1; }).map((t) => t.textContent);
    });
    assert.deepEqual(outside, [], `${name}: text cut at the border`);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `${name}: sticks out`);
  }
  // by hand, then on the whole screen
  await page.evaluate(() => window.SnapAnswer.mark(-1));
  await page.click('[data-uml="next"]');
  await page.click('[data-uml="next"]');
  assert.equal(await page.textContent('.uml-count'), 'Étape 2 sur ' + await page.locator('.uml-steps > li').count());
  assert.equal(await page.locator('.uml-steps > li:visible').count(), 1);
  await page.click('[data-uml="zoom"]');
  const asked = await page.evaluate(() => window.__posted.filter((m) => m.zoom).pop());
  assert.equal(asked.step, 1);
  await page.evaluate((a) => window.SnapAnswer.zoom(a.zoom, a.lang, a.step), asked);
  await page.evaluate(() => window.SnapAnswer.step(3));
  assert.match(await page.textContent('.uml-count'), /Étape 4/);
  await page.click('[data-uml="in"]');
  assert.ok(await page.evaluate(() => document.querySelector('.uml-nav').getBoundingClientRect().bottom <= window.innerHeight), 'the buttons stay on the screen');

  assert.deepEqual(problems, []);
  console.log(`answer.html: ${seen.formulas} formulas drawn, ${list.length} pieces marked, nothing left as code`);
} finally {
  await browser.close();
}
