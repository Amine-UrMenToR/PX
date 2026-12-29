// Prose dictated to someone who writes it down without seeing the screen: names with an initial,
// paragraphs and lines, words to spell, cut quotations.
import test from 'node:test';
import assert from 'node:assert/strict';
import '../src/js/native-bridge.js';

const parts = (md, lang, course = '', dictation = true) => globalThis.SnapSpeech.speakPieces(md, lang, dictation, 'mixed', false, undefined, course).map((p) => p.text);
const heard = (...args) => parts(...args).join(' | ');

test('an initial and a title stay with the name', () => {
  assert.equal(heard('Le rapport a été rédigé par S. Verdier. Il est clair.', 'fr', 'langue'), 'Le rapport a été rédigé par S. Verdier. | Il est clair.');
  assert.match(heard('Selon J.-P. Aubrac, la ville change.', 'fr', 'langue'), /J\.-P\. Aubrac/);
  assert.match(heard('The novel was written by T. R. Hollis in 1950.', 'en', 'anglais'), /T\. R\. Hollis/);
  assert.match(heard('Dear Ms. Hollis,', 'en', 'anglais'), /^Dear Ms\. Hollis,$/);
  // outside the language courses too, where nothing else can be meant
  assert.match(heard('Le premier modèle (S. Lopez) date de 1990.', 'fr', 'java'), /\(S\. Lopez\)/);
});

test('a letter that is no initial still ends its sentence', () => {
  assert.match(heard('On trace la droite passant par A. Montrons que B est dessus.', 'fr'), /par grand A\. \| Montrons que grand B/);
  assert.match(heard('Je suis étudiante dans le groupe B. Le projet est fini.', 'fr', 'langue'), /groupe B\. \| Le projet/);
  assert.match(heard('We start from point A. Then we go to B.', 'en'), /point capital A\. \| Then/);
});

test('in a language course a new paragraph and a new line are said', () => {
  const letter = 'Madame,\n\nJe vous écris au sujet du stage.\n\nJe vous remercie.\n\nCordialement,\nZoé Lamy';
  assert.equal(heard(letter, 'fr', 'langue'), 'Madame, | À la ligne. | Je vous écris au sujet du stage. | Nouveau paragraphe. | Je vous remercie. | Nouveau paragraphe. | Cordialement, | À la ligne. | Zoé Lamy.');
  assert.match(heard('It rains.\n\nWe stay home.', 'en', 'anglais'), /New paragraph\. \| We stay/);
  assert.match(heard('> It rains.\n>\n> We stay home.', 'en', 'anglais'), /New paragraph\. \| We stay/);
  // not after a heading, not in a list, not in other courses, not in the normal reading
  assert.doesNotMatch(heard('### Question 1\n\nIl pleut.\n\n- un\n- deux\n\n### Question 2\n\nIl neige.', 'fr', 'langue'), /ligne|paragraphe/);
  assert.doesNotMatch(heard(letter, 'fr', 'java') + heard(letter, 'fr', 'langue', false), /ligne|paragraphe/);
});

test('words left out of a quotation are said', () => {
  assert.match(heard('Il écrit : « la ville […] change ».', 'fr', 'langue'), /la ville, (?:\| )?points de suspension entre crochets, (?:\| )?change/);
  assert.match(heard('He writes that "the town [...] changes".', 'en', 'anglais'), /an ellipsis in square brackets/);
});

test('in a language course a bold word is spelled after its group', () => {
  assert.equal(heard("Les lettres qu'elle a **écrites** sont là.", 'fr', 'langue'), "Les lettres qu'elle a écrites sont là. | écrites, E accent aigu, C, R, I, T, E, S.");
  const said = heard("**C'est** lui. Elles **appellent**. Il sait **où** elle **a** dormi. Un **demi-frère**.", 'fr', 'langue');
  for (const w of ["C'est, C majuscule, apostrophe, E, S, T.", 'appellent, A, deux P, E, deux L, E, N, T.', 'où, O, U accent grave.', 'a, A sans accent.', "demi-frère, D, E, M, I, trait d'union, F, R, E accent grave, R, E."]) assert.ok(said.includes(w), w);
  assert.match(heard("She **doesn't** agree.", 'en', 'anglais'), /doesn't, D, O, E, S, N, apostrophe, T\./);
  // a label, a heading, a long group, another course, the normal reading
  for (const [md, course, dictation] of [['**Thème** : la mer', 'langue', true], ['### Le **mot**', 'langue', true], ['Il a **vu que tout était fini** hier.', 'langue', true],
    ['Un **objet** simple.', 'java', true], ['Elle a **écrit**.', 'langue', false]]) assert.equal(parts(md, 'fr', course, dictation).length, 1, md);
});

test('an English term that sounds like the French word next to it', () => {
  assert.match(heard("L'*aggregation* (agrégation) est faible.", 'fr', 'uml'), /aggregation, \|? ?en anglais avec deux G/);
  assert.match(heard('La génération (*generation*) suit.', 'fr', 'java'), /generation, \|? ?en anglais\)/);
  assert.doesNotMatch(heard('Un *thread* (fil) et une *class* (classe).', 'fr', 'java'), /en anglais/);
  assert.doesNotMatch(heard("L'*aggregation* (agrégation) est faible.", 'fr', 'uml', false), /en anglais/);
});

test('an answer that arrives in bits is said with the same words', () => {
  const answers = [
    ["### Question 1\n\nMadame,\n\nJe vous écris, avec S. Verdier, au sujet du stage. Il a **réussi** « hier. » Merci.\n\nJ.-P. Aubrac l'a lu […] deux fois.\n\nCordialement,\nZoé Lamy\n\n| Mot | Sens |\n|---|---|\n| **pré** | |\n| mer | eau |\n\nFin du texte.\n", 'fr', 'langue'],
    ['Dear Ms. Hollis,\n\nI **received** the letter from T. R. Hollis. It was long.\n\nYours,\nAnn\n', 'en', 'anglais'],
    ['Le modèle (S. Verdier) est bon. Le point A. Montrons que B existe.\n\n- un\n- deux\n', 'fr', 'java'],
  ];
  for (const [md, lang, course] of answers) for (const dictation of [true, false]) for (const size of [1, 2, 7, 1000]) {
    const stream = globalThis.SnapSpeech.createStream(lang, lang, dictation, 'mixed', false, undefined, course);
    const got = [];
    for (let i = 0; i < md.length; i += size) got.push(...stream.push(md.slice(i, i + size)));
    got.push(...stream.finish());
    assert.equal(got.map((p) => p.text).join(' | '), heard(md, lang, course, dictation), `${course} ${dictation} ${size}`);
  }
});

test('nothing private is left in what is said', () => {
  for (const course of ['langue', 'java', '']) assert.doesNotMatch(heard("Il **a** vu S. Verdier […].\n\nL'*aggregation* (agrégation) **court**.", 'fr', course), /[\uE000-\uF8FF]/);
});

test('a capital alone in a sentence is said as one, a label is not', () => {
  assert.match(heard('Aucune case double : G est LR(0). $S \\to a S b$', 'fr', 'compilation'), /grand G est/);
  assert.match(heard("Bascule D : la sortie Q suit l'entrée D. $x = 1$", 'fr', 'architecture'), /Bascule grand D.*sortie grand Q.*entrée grand D/);
  assert.match(heard('Sens A → B. $x = 1$', 'fr', 'reseau'), /grand A flèche vers grand B/);
  assert.doesNotMatch(heard("En langage C, exercice B, tension de 5 V. Y a-t-il un reste ? A partir de là, l'état aba. $x = 1$", 'fr', 'architecture'), /grand/);
  assert.doesNotMatch(heard('I note it. A die is rolled. $x = 1$', 'en', 'proba'), /capital/);
});

test('a sum of digits is a sum, a sum of capitals is still a logic or', () => {
  const said = heard('$F = A + B$, $S = \\overline{A} \\cdot B$, $1 + 0 = 1$', 'fr', 'architecture');
  assert.match(said, /A ou B/);
  assert.match(said, /1 plus 0 égale 1/);
});
