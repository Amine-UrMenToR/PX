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

  // a quote with an empty line in it does not shift the marks that come after
  const quoted = '> Premier rappel.\n>\n> Second rappel.\n\nTroisième phrase.\n\nQuatrième phrase.';
  const quotedList = pieces(quoted);
  await page.evaluate(([md, p]) => window.SnapAnswer.show(md, p, 'fr', false, -1), [quoted, quotedList]);
  for (const p of quotedList) {
    const now = await page.evaluate((id) => {
      window.SnapAnswer.mark(id);
      return [...document.querySelectorAll('.now')].map((el) => el.textContent.trim()).join('|');
    }, p.id);
    const word = (p.md.match(/Premier|Second|Troisième|Quatrième/) || [])[0];
    if (!word) continue;
    assert.ok(now.includes(word) && now.match(/Premier|Second|Troisième|Quatrième/g).length === 1, `${JSON.stringify(p.md)} marks ${JSON.stringify(now)}`);
  }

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

  // Whatever comes right after a table is not one more row of it.
  for (const after of ['```plantuml\n@startuml\nclass A\n@enduml\n```', '```js\nlet a = 1;\n```', 'Fin.', '$$x = 1$$', '- un']) {
    for (const gap of ['\n', '\n\n']) {
      const rows = await page.evaluate((t) => {
        window.SnapAnswer.show(t, [], 'fr', false, -1);
        return document.querySelectorAll('table tr').length;
      }, `| a | b |\n|---|---|\n| 1 | 2 |${gap}${after}\n`);
      assert.equal(rows, 2, `rows of the table before ${JSON.stringify(gap + after)}`);
    }
  }
  // signs, bars and code that a page could take for something else
  const shown = async (md, pieces = []) => page.evaluate(([t, p]) => {
    window.SnapAnswer.show(t, p, 'fr', false, p.length ? p[p.length - 1].id : -1);
    const el = document.getElementById('answer');
    return { text: el.textContent, cells: [...el.querySelectorAll('td')].map((x) => x.textContent), marked: [...el.querySelectorAll('.now')].map((x) => x.textContent).join('|') };
  }, [md, pieces]);
  assert.match((await shown('Si x<a et n<b, alors List<String> et <b>gras</b>.')).text, /Si x<a et n<b, alors List<String> et gras\./);
  assert.deepEqual((await shown('| code | sens |\n|---|---|\n| `a || b` | ou |\n| `x | y` | bits |\n')).cells, ['a || b', 'ou', 'x | y', 'bits']);
  for (const md of ['1. Compiler :\n\n    ```bash\n    gcc main.c\n    ls -l\n    ```\n\n2. Fin.', 'Texte.\n\n    int a = 1;\n    int b = 2;\n']) {
    const pieces = globalThis.SnapSpeech.speakPieces(md, 'fr').map((x, k) => ({ id: k + 1, md: x.md }));
    for (const p of pieces) {
      const { marked } = await shown(md, pieces.slice(0, p.id));
      assert.ok(marked, `nothing marked for ${JSON.stringify(p.md)}`);
    }
  }
  // the steps of a drawing are sentences: signs and formulas are drawn in them, never their marks
  const steps = await page.evaluate((md) => {
    window.SnapAnswer.show(md, [], 'fr', false, -1);
    return [...document.querySelectorAll('.graph-card .uml-steps li')].map((li) => {
      for (const x of li.querySelectorAll('.katex-mathml')) x.remove();
      return li.textContent.replace(/\u00A0/g, ' ') + [...li.querySelectorAll('code')].map((x) => ` <${x.textContent}>`).join('');
    });
  }, '```graph\ntype: automaton\nstart: 0\nfinal: 2\n0 -> 1: .\n1 -> 2: $\n1 -> 1: a\n```');
  assert.ok(steps.some((s) => s === 'Flèche de 0 vers 1 : le caractère point.'), steps.join('\n'));
  assert.ok(steps.some((s) => s === 'Flèche de 1 vers 2 : $. <$>'), steps.join('\n'));
  assert.ok(steps.length > 4 && steps.every((s) => !/[`\\]/.test(s)), steps.join('\n'));

  await page.evaluate(([md, p]) => window.SnapAnswer.show(md, p, 'fr', false, 7), [ANSWER, list]);
  await page.setViewportSize({ width: 330, height: real + 20 });
  await page.screenshot({ path: path.join(out, 'answer-light.png') });
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.evaluate(() => { document.body.style.background = '#1c1c1e'; });
  await page.screenshot({ path: path.join(out, 'answer-dark.png') });

  // 5. formulas KaTeX can't draw are written in words
  await page.evaluate(() => window.SnapAnswer.show('On a $\\truc{x} + 1$ et $\\ce{H2O}$ et $a &= b \\\\ c &= d$.', [], 'fr', false, -1));
  assert.equal(await page.evaluate(rawCode), '');
  assert.equal(await page.locator('.said').count(), 1);

  // 5b. what an answer can hold that Markdown would spoil
  const rendered = (md) => page.evaluate((m) => {
    window.SnapAnswer.show(m, [{ id: 1, md: m }], 'fr', false, -1);
    const copy = document.getElementById('answer').cloneNode(true);
    for (const el of copy.querySelectorAll('.katex')) el.replaceWith(`[${el.querySelector('annotation').textContent.trim()}]`);
    return {
      text: copy.textContent.replace(/\s+/g, ' ').trim(), html: copy.innerHTML,
      items: [...copy.querySelectorAll('li')].map((li) => li.textContent.replace(/\s+/g, ' ').trim()),
      starts: [...copy.querySelectorAll('ol')].map((ol) => ol.children.length),
      cells: [...copy.querySelectorAll('td')].map((c) => c.textContent.trim()),
      code: [...copy.querySelectorAll('pre')].map((c) => c.textContent.trim()),
      em: [...copy.querySelectorAll('em')].map((c) => c.textContent),
    };
  }, md);
  let got = await rendered('1. Calcul :\n\n   $$x = 1$$\n\n   donc un.\n2. Suite\n   $$y = 2$$\n   fin\n3. $$z = 3$$\n4. b');
  assert.deepEqual(got.starts, [4], 'a displayed formula stays in its list');
  assert.deepEqual(got.items, ['Calcul : [x = 1] donc un.', 'Suite [y = 2] fin', '[z = 3]', 'b']);
  got = await rendered('- a\n  - b\n    $$k = 1$$\n    c\n- d');
  assert.deepEqual(got.items, ['a b [k = 1] c', 'b [k = 1] c', 'd']);
  got = await rendered('| $a$ | b |\n|---|---|\n| q_0 | q_1 |\n| 2^24 - 2 | O(n^2) |\n| $$x^2$$ | a \\| b |');
  assert.deepEqual(got.cells, ['[q_0]', '[q_1]', '[2^24 - 2]', '[O(n^2)]', '[x^2]', 'a | b']);
  got = await rendered('La balise <h1> puis <!-- un commentaire --> et <ul><li>x</li></ul>, <img src=x> <b>gras</b> et H<sub>2</sub>O');
  assert.equal(got.text, 'La balise <h1> puis <!-- un commentaire --> et <ul><li>x</li></ul>, <img src=x> gras et H2O');
  assert.match(got.html, /<b>/);
  got = await rendered('Voici :\n\n    if (a < b) x = a*b*c;\n\n~~~c\nint a < b;\n~~~\n\nfin');
  assert.deepEqual(got.code, ['if (a < b) x = a*b*c;', 'int a < b;']);
  got = await rendered('a*b*, 2*3*4, (a|b)*c*d, 2*x + 3*y, *mot* et *deux mots*');
  assert.deepEqual(got.em, ['mot', 'deux mots']);
  assert.ok(got.text.startsWith('a*b*, 2*3*4, (a|b)*c*d, 2*x + 3*y,'), got.text);
  // question numbers that jump stay as they were written
  assert.deepEqual(await page.evaluate(() => {
    window.SnapAnswer.show('1. a\n3. b\n4. c', [], 'fr', false, -1);
    let n = 0;
    return [...document.querySelectorAll('ol li')].map((li) => { n = li.value && li.hasAttribute('value') ? li.value : n + 1; return n; });
  }), [1, 3, 4]);
  // code in a list item, a table and a list in a quote: still what they are, and every piece is marked
  for (const [md, course] of [['- a\n  ```c\n  int x = 1;\n  ```\n- b', 'c'], ['> | a | b |\n> |---|---|\n> | 1 | 2 |\n>\n> - un\n> - deux', ''], ['Hello,\n\nI am writing to you.\nBest regards,\nSam', 'anglais']]) {
    const spoken = globalThis.SnapSpeech.speakPieces(md, 'fr', true, 'mixed', false, '', course).map((x, k) => ({ id: k + 1, md: x.md }));
    const r = await page.evaluate(([m, p]) => {
      window.SnapAnswer.show(m, p, 'fr', false, -1);
      return { pre: document.querySelectorAll('pre').length, rows: document.querySelectorAll('tr').length, items: document.querySelectorAll('li').length, text: document.body.innerText,
        marks: p.filter(({ id }) => { window.SnapAnswer.mark(id); return document.querySelectorAll('.now').length; }).length };
    }, [md, spoken]);
    assert.doesNotMatch(r.text, /```|[\uE000-\uF8FF]/, md);
    if (course === 'c') assert.deepEqual([r.pre, r.items], [1, 2]);
    if (!course) assert.deepEqual([r.rows, r.items], [2, 2]);
    assert.ok(r.marks >= Math.min(spoken.length, 2), `${r.marks} of ${spoken.length} pieces marked: ${md}`);
  }
  // the end marker $ of a parser is not the start of a formula
  got = await rendered('Suivant(E) = {$, )} et Suivant(F) = {*, +, $, )} avec $x^2$.');
  assert.equal(got.text, 'Suivant(E) = {$, )} et Suivant(F) = {*, +, $, )} avec [x^2].');
  got = await rendered('Trace :\n| Pile | Entrée | Action |\n|---|---|---|\n| $ E | id + id $ | E → T E\' |\n| $ E\' T | id $ | T → id |\n| `(a|b)*` | $(a|b)^*$ | <id, 1> |');
  assert.deepEqual(got.cells, ['$ E', 'id + id $', "E → T E'", "$ E' T", 'id $', 'T → id', '(a|b)*', '[(a|b)^*]', '<id, 1>']);
  assert.equal((await rendered('Donc $\\frac{a}{b')).text, 'Donc …');
  assert.equal((await rendered('Le prix est 5 $ et voilà')).text, 'Le prix est 5 $ et voilà');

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
