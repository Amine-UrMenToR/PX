import { test } from 'node:test';
import assert from 'node:assert/strict';
import { detectLang, detectLangSure } from '../src/js/lang-detect.js';

test('French answers are detected', () => {
  assert.equal(detectLang("On divise par 2 : $x^2 - 4x + 3 = 0$. Les solutions sont donc $x = 1$ et $x = 3$."), 'fr');
  assert.equal(detectLang("L'équation n'a pas de solution réelle."), 'fr');
  assert.equal(detectLang('Il faut calculer la dérivée de la fonction.'), 'fr');
});

test('English answers are detected', () => {
  assert.equal(detectLang('Divide both sides by 2: $x^2 - 4x + 3 = 0$. The solutions are $x = 1$ and $x = 3$.'), 'en');
  assert.equal(detectLang('This is a photo of a cat sitting on the window.'), 'en');
});

test('maths alone falls back to the given language', () => {
  assert.equal(detectLang('$x^2 + 1 = 0$', 'fr'), 'fr');
  assert.equal(detectLang('$$\\frac{1}{2}$$', 'en'), 'en');
  assert.equal(detectLang('', 'fr'), 'fr');
});

test('code and commands are not counted as English words', () => {
  // `for i in range(10)` holds three English words; the sentence around it is French
  assert.equal(detectLang('La boucle `for i in range(10)` affiche les nombres.', 'en'), 'fr');
  assert.equal(detectLang('```bash\nfor f in *.txt; do echo "$f is here"; done\n```\nCette commande affiche les fichiers.', 'en'), 'fr');
  assert.equal(detectLang('Ouvrez /usr/share/the/file puis https://example.com/the/answer et voilà.', 'en'), 'fr');
});

test('detectLangSure waits instead of guessing', () => {
  assert.equal(detectLangSure('$$x = 2$$'), null);
  assert.equal(detectLangSure('```bash\nls -la\n```'), null);
  assert.equal(detectLangSure('La'), null);
  assert.equal(detectLangSure('La dérivée de la fonction est positive.'), 'fr');
  assert.equal(detectLangSure('The derivative of the function is positive.'), 'en');
});
