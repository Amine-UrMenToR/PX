// What a university course in French needs read aloud well: English terms in an English voice,
// keys, Linux permissions and options, vi commands, numbers in any base, Boolean algebra, and
// products of numbers in probability. Snippets written for these tests.
import { test } from 'node:test';
import { rawPieces } from '../src/js/chunker.js';
import assert from 'node:assert/strict';
import { codeToSpeech, stripVoices } from '../src/js/codespeech.js';
import { toSpeakable, spokenParts, isLogicTopic, topicsOf } from '../src/js/speechmath.js';
import '../src/js/native-bridge.js';
import { isNetworkTopic } from '../src/js/netspeech.js';
import { buildPrompt, languageRule } from '../src/js/prompt.js';

test('a French answer keeps English terms in italics, said by the English voice', () => {
  const parts = spokenParts('Le *thread* principal attend, puis le *pipe* transmet la sortie.', 'fr', { codeVoice: 'mixed' });
  assert.deepEqual(parts[0].segments, [
    { text: 'Le', lang: 'fr' }, { text: 'thread', lang: 'en' }, { text: 'principal attend, puis le', lang: 'fr' },
    { text: 'pipe', lang: 'en' }, { text: 'transmet la sortie.', lang: 'fr' },
  ]);
  assert.equal(parts[0].text, 'Le thread principal attend, puis le pipe transmet la sortie.');
  // the French term in brackets stays French; several words are one English stretch
  const bracket = spokenParts('La *binomial distribution* (loi binomiale) donne $E(X) = np$.', 'fr', { codeVoice: 'english' });
  assert.deepEqual(bracket[0].segments.map((s) => s.lang), ['fr', 'en', 'fr']);
  assert.equal(bracket[0].segments[1].text, 'binomial distribution');
  // French emphasis (accents), bold and list marks are not English terms
  assert.equal(spokenParts("C'est *très* utile et **important**.", 'fr', { codeVoice: 'mixed' })[0].segments, undefined);
  assert.equal(spokenParts('* une liste\n* deux éléments', 'fr', { codeVoice: 'mixed' })[0].segments, undefined);
  // one voice for everything, or an English answer: italics are simply read
  assert.equal(spokenParts('Le *thread* attend.', 'fr', { codeVoice: 'answer' })[0].segments, undefined);
  assert.equal(spokenParts('The *thread* waits.', 'en', { codeVoice: 'mixed' })[0].segments, undefined);
  assert.equal(toSpeakable('Le *hardware* et le *software*.', 'fr'), 'Le hardware et le software.');
});

test('keys are said by their names', () => {
  assert.equal(toSpeakable('Tapez `<Esc>` puis `:wq`.', 'fr'), 'Tapez Échap puis deux-points W Q.');
  assert.equal(toSpeakable('Appuyez sur `Ctrl+D`, `Ctrl-C`, `^C`, `<C-r>` ou `Ctrl+Shift+T`.', 'fr'),
    'Appuyez sur Contrôle D, Contrôle C, Contrôle C, Contrôle R ou Contrôle Maj T.');
  assert.equal(toSpeakable('Press `Ctrl+D`, then `<Esc>` and `<CR>`.', 'en'), 'Press Control D, then Escape and Enter.');
  // the names the prompt asks for (`Esc`, `Enter`) are said in the language of the answer
  assert.equal(toSpeakable('Appuyez sur `Esc`, tapez `:wq` puis `Enter`.', 'fr'), 'Appuyez sur Échap, tapez deux-points W Q puis Entrée.');
  assert.equal(toSpeakable('Press `Esc`, type `:wq`, then `Enter`.', 'en'), 'Press Escape, type colon W Q, then Enter.');
  // code that only looks like a key stays code: a variable `tab`, the HTML tags <b> and <del>
  assert.equal(codeToSpeech('tab', 'fr', { inline: true }), 'tab');
  assert.doesNotMatch(codeToSpeech('<b>', 'fr', { inline: true }), /Contrôle|Échap/);
  assert.doesNotMatch(codeToSpeech('<del>', 'fr', { inline: true }), /Suppr/);
  // the French voice says them, even with the code in an English voice
  const mixed = spokenParts('Appuyez sur `Ctrl+D` pour finir.', 'fr', { codeVoice: 'mixed' });
  assert.equal(mixed[0].segments, undefined);
});

test('upper and lower case are told apart where they change the meaning', () => {
  assert.equal(toSpeakable('Les options `-E` et `-e`, puis `ls -R`.', 'fr'),
    'Les options tiret majuscule E et tiret E, puis L S tiret majuscule R.');
  assert.equal(toSpeakable('Tapez `5yy`, puis `G`, puis `4G`, puis `gg`, puis `ZZ`.', 'fr'),
    'Tapez 5 Y Y, puis majuscule G, puis 4 majuscule G, puis G G, puis Z Z en majuscules.');
  assert.equal(codeToSpeech('date "+%Y%m%d"', 'fr', { language: 'bash' }),
    'date entre guillemets plus pourcent majuscule Y pourcent M pourcent D.');
});

test('Linux permissions are read letter by letter, a dash never "moins"', () => {
  assert.equal(toSpeakable('Les droits `-rw-r--r--` donnent 644.', 'fr'),
    'Les droits tiret R W tiret R tiret tiret R tiret tiret donnent 644.');
  assert.equal(codeToSpeech('drwxr-x---', 'fr', { inline: true }), 'D R W X R tiret X tiret tiret tiret');
  assert.equal(codeToSpeech('chmod 754 script.sh', 'fr', { inline: true }), 'C H mod 7 5 4 script point S H');
});

test('vi commands: no seconds in :10,20s, and a vi block is not read as units', () => {
  assert.equal(codeToSpeech(':10,20s/^/# /', 'fr', { inline: true }),
    'deux-points 10 virgule 20 S slash accent circonflexe slash dièse slash');
  assert.doesNotMatch(toSpeakable('```vim\n:10,20s/a/b/g\n```', 'fr'), /seconde/);
  assert.match(codeToSpeech('sleep 10s', 'fr', { inline: true }), /10 secondes/);
});

test('numbers in any base from 2 to 16, with a fractional part', () => {
  assert.equal(toSpeakable('$(1011{,}101)_2$', 'fr'), '1 0 1 1 virgule 1 0 1 en base 2.');
  assert.equal(toSpeakable('$(243)_5$ et $(2056)_7$', 'fr'), '2 4 3 en base 5 et 2 0 5 6 en base 7.');
  assert.equal(toSpeakable('$(0{,}625)_{10} = (0{,}101)_2$', 'fr'), '0,625 en base 10 égale 0 virgule 1 0 1 en base 2.');
  assert.equal(toSpeakable('$(1011.101)_2$', 'en'), '1 0 1 1 point 1 0 1 in base 2.');
  // a digit too big for the base is not a number in that base
  assert.doesNotMatch(toSpeakable('$(129)_8$', 'fr'), /en base/);
});

test('Boolean algebra is recognised in French, accents included', () => {
  assert.ok(isLogicTopic('Remplissons la table de vérité.'));
  assert.ok(isLogicTopic('les tables de vérité'));
  assert.ok(isLogicTopic('les lois de De Morgan'));
  assert.ok(!isLogicTopic('la vérité est ailleurs'));
  assert.equal(toSpeakable('Dans la table de vérité, $\\overline{A \\cdot B} = \\overline{A} + \\overline{B}$.', 'fr'),
    'Dans la table de vérité, non entre parenthèses A et B, égale non A ou non B.');
});

test('a power of a number right after a factor is multiplied; a lone number is not', () => {
  assert.equal(toSpeakable('$P(X=2)=\\binom{5}{2}(0{,}3)^2(0{,}7)^3$', 'fr'),
    'P de X égale 2, égale 2 parmi 5 fois 0,3 au carré fois 0,7 au cube.');
  assert.equal(toSpeakable('$\\binom{n}{k}p^k(1-p)^{n-k}$', 'fr'), 'K parmi N, fois P puissance K, fois entre parenthèses 1 moins P, le tout puissance N moins K.');
  // bits in groups of 4, a function of a number, the normal table: no "fois"
  assert.equal(toSpeakable('$0100\\ 1101$', 'fr'), '0100 1101.');
  assert.equal(toSpeakable('$1011~0110$', 'fr'), '1011 0110.');
  assert.equal(toSpeakable('$(0100\\,1101)_2$', 'fr'), '0 1 0 0 1 1 0 1 en base 2.');
  assert.equal(toSpeakable('$\\Phi(1{,}96)$', 'fr'), 'phi de 1,96.');
  assert.equal(toSpeakable('$f(2)$ et $F(0{,}5)$', 'fr'), 'F de 2 et grand F de 0,5.');
});

test('French words in italics stay in the French voice', () => {
  for (const md of ['La compétence *pragmatique* est utile.', 'Une *fonction* et un *exemple*.', 'Un *dictionnaire* et un *processeur*.']) {
    assert.equal(spokenParts(md, 'fr', { codeVoice: 'mixed' })[0].segments, undefined, md);
  }
  // English terms with endings English shares with French (-ion, -ment, -el) are still English
  const parts = spokenParts('Une *exception*, un *statement* et un *kernel*.', 'fr', { codeVoice: 'mixed' });
  assert.deepEqual(parts[0].segments.filter((s) => s.lang === 'en').map((s) => s.text.replace(/[.,]$/, '')),
    ['exception', 'statement', 'kernel']);
});

test('CSS that starts with a colon keeps its units', () => {
  assert.equal(codeToSpeech(':root { font-size: 16px; }', 'fr', { language: 'css' }),
    'deux-points root accolade ouvrante font tiret size deux-points 16 pixels point-virgule accolade fermante.');
  assert.match(toSpeakable('```css\n:hover {\n    margin: 2px;\n}\n```', 'fr'), /2 pixels/);
});

test('French answers keep English terms in italics; English and transcribing do not', () => {
  for (const rule of [languageRule('solve', 'fr', 'fr'), languageRule('auto', 'auto', 'fr')]) {
    assert.match(rule, /keep in English the technical and scientific terms/);
    assert.match(rule, /in italics/);
    assert.match(rule, /\*inheritance\* \(héritage\)/);
    assert.match(rule, /about the French language itself/);
  }
  assert.match(languageRule('auto', 'auto', 'fr'), /If you write in French/);
  assert.doesNotMatch(languageRule('solve', 'en', 'en'), /italics/);
  assert.doesNotMatch(languageRule('read', 'fr', 'fr'), /italics/);
});

test('course rules: Java, vi, Linux, web, C, architecture; none when transcribing or describing', () => {
  const solve = buildPrompt({ mode: 'solve', lang: 'fr', uiLang: 'fr' }).system;
  assert.match(solve, /- Java: one public class per file/);
  assert.match(solve, /javac \*\.java/);
  assert.match(solve, /implements ActionListener with addActionListener\(this\)/);
  assert.match(solve, /vi is not bash/);
  assert.match(solve, /normal user without root/);
  assert.match(solve, /function \(\) \{\} rather than arrow functions/);
  assert.match(solve, /fgets, then remove/);
  assert.match(solve, /give the exact output in a ```text block/);
  assert.match(solve, /A truth table is a table: the inputs in order 000, 001, 010/);
  assert.match(solve, /Karnaugh map is a table with its rows and columns in the order 00, 01, 11, 10/);
  assert.match(solve, /Always write the base of a number/);
  assert.match(solve, /A Markdown table only where the answer is a table/);
  assert.match(solve, /hints of the editor/);
  for (const mode of ['read', 'describe']) {
    const s = buildPrompt({ mode, lang: 'fr', uiLang: 'fr' }).system;
    assert.doesNotMatch(s, /Java: one public class/);
    assert.doesNotMatch(s, /A truth table is a table/);
  }
  assert.match(buildPrompt({ mode: 'read' }).user, /without the line numbers printed beside it/);
});

test('every rule example the prompt gives is read correctly by the speech engine', () => {
  // what the prompt asks the model to write must come out right when spoken
  const said = stripVoices(spokenParts('Le *thread* (fil) : tapez `5yy` puis `:wq`, ou `Ctrl+D`. Les droits `rwxr-xr--` (754).',
    'fr', { codeVoice: 'mixed' }).map((p) => p.text).join(' '));
  assert.equal(said, 'Le thread (fil): tapez 5 Y Y puis deux-points W Q, ou Contrôle D. Les droits R W X R tiret X R tiret tiret (754).');
});

test('probability and sets: symmetric difference, arrangements, Card', () => {
  assert.equal(toSpeakable('$A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)$', 'fr'),
    'A différence symétrique B égale entre parenthèses A privé de B, union entre parenthèses B privé de A.');
  assert.equal(toSpeakable('$\\triangle ABC$', 'fr'), 'triangle A B C.');
  assert.equal(toSpeakable('$A_n^p$ et $C_n^k$', 'fr'), 'A, N en bas, P en haut et C, N en bas, K en haut.');
  assert.equal(toSpeakable('$x_1^2$', 'fr'), 'X indice 1 au carré.');
  assert.equal(toSpeakable('$\\text{Card}(A \\cup B)$', 'fr'), 'Card de A union B.');
  assert.equal(toSpeakable('$A \\triangle B$', 'en'), 'A symmetric difference B.');
});

test('simple symbols: each maths sign is also said by what it looks like, to be written down', () => {
  const fr = (tex) => toSpeakable(tex, 'fr', { shapes: true });
  assert.equal(fr('$\\forall x \\in A, \\exists y \\notin B$'),
    "pour tout (signe A à l'envers) X appartenant à (signe E arrondi) A, il existe (signe E à l'envers) Y n'appartenant pas à (signe E arrondi barré) B.");
  assert.equal(fr('$A \\cup B \\subseteq C$'), 'A union (signe U) B est inclus ou égal à (signe C avec un trait dessous) C.');
  assert.equal(fr('$A \\cap B = \\emptyset$'), "A inter (signe U à l'envers) B égale l'ensemble vide (un zéro barré).");
  assert.equal(fr('$P \\Rightarrow Q$'), 'P implique (double flèche vers la droite) Q.');
  assert.equal(fr('$x \\leq 3$'), 'X est inférieur ou égal à (signe inférieur avec un trait dessous) 3.');
  assert.equal(fr('$\\sum_{k=0}^{n} k$'), 'la somme (grand sigma) pour K allant de 0 à N de K.');
  assert.equal(fr('$\\sigma$ et $\\mathbb{R}$'), 'la lettre grecque sigma et R double barre.');
  assert.equal(fr('Le symbole ∈.'), 'Le symbole appartient à (signe E arrondi).');
  // Boolean algebra as the course writes it: + and · and the bar
  assert.equal(fr('Dans la table de vérité, $S = \\overline{A} \\cdot B + A$.'),
    'Dans la table de vérité, S égale non A (A avec une barre au-dessus) et (un point au milieu) B ou (signe plus) A.');
  // the word "et" between two parameters is not the sign ∧, and ∧ is described
  assert.equal(fr('$X \\sim \\mathcal{B}(5, 0{,}3)$'), 'X suit la loi binomiale de paramètres 5 et 0,3.');
  assert.equal(fr('$P \\wedge Q$'), "P et (signe V à l'envers) Q.");
  // ordinary signs everybody knows stay as they are; switched off, nothing changes
  assert.equal(fr('$2 + 3 = 5$'), '2 plus 3 égale 5.');
  assert.equal(toSpeakable('$\\forall x \\in A$', 'fr'), 'pour tout X appartenant à A.');
  assert.equal(toSpeakable('$\\forall x \\in A$', 'en', { shapes: true }), 'for all (an upside-down A) X in (a rounded E sign) A.');
});

test('simple symbols in dictation: a sign and its shape are never cut apart', () => {
  const groups = spokenParts('$\\forall x \\in \\mathbb{R}, \\exists n \\in \\mathbb{N}, n > x$', 'fr', { dictation: true, shapes: true })
    .map((p) => p.text);
  for (const g of groups) {
    assert.ok(!/^\(/.test(g), `a group starts with a shape: ${g}`);
    assert.equal((g.match(/\(/g) || []).length, (g.match(/\)/g) || []).length, `a shape is cut: ${g}`);
  }
  assert.ok(groups.some((g) => g.includes('appartenant à (signe E arrondi)')));
});

test('simple symbols: French and English describe the same signs, and only real signs', async () => {
  const { LOCALES } = await import('../src/js/speech-locales.js');
  const { fr, en } = LOCALES;
  assert.deepEqual(Object.keys(fr.shapes.w).sort(), Object.keys(en.shapes.w).sort());
  assert.deepEqual(Object.keys(fr.shapes.ops).sort(), Object.keys(en.shapes.ops).sort());
  for (const k of Object.keys(fr.shapes.w)) {
    if (!k.startsWith('logic_')) assert.ok(k in fr.w, `${k} is a symbol word`);
    // every description says the meaning, then the shape in brackets
    assert.match(fr.shapes.w[k], /^[^()]+ \([^()]+\)$/, k);
    assert.match(en.shapes.w[k], /^[^()]+ \([^()]+\)$/, k);
  }
});

test('simple symbols reach the iPhone through the bridge, in pieces and while streaming', async () => {
  await import('../src/js/native-bridge.js');
  const S = globalThis.SnapSpeech;
  const [on] = S.speakPieces('$A \\cup B$', 'fr', false, 'mixed', true);
  assert.equal(on.text, 'A union (signe U) B.');
  const [off] = S.speakPieces('$A \\cup B$', 'fr', false, 'mixed');
  assert.equal(off.text, 'A union B.');
  const stream = S.createStream('fr', 'fr', false, 'answer', true);
  const parts = stream.push('On a $A \\cup B$.\n\n').concat(stream.finish());
  assert.equal(parts.map((p) => p.text).join(' '), 'On a A union (signe U) B.');
});

test('a text followed by questions is answered; tables, graphs and statistics have a spoken form', () => {
  const auto = buildPrompt({ mode: 'auto', lang: 'fr', uiLang: 'fr' });
  assert.match(auto.user, /when questions or a writing task follow a text, answer them in order, without reading the text out first/);
  assert.match(auto.system, /one value per cell[^.]*, totals in the last row/);
  assert.match(auto.system, /A drawing to make that is not UML/);
  assert.match(auto.system, /a letter with its sender, "Objet" and closing formula/);
  assert.match(auto.system, /Give an opinion only when the question asks for one/);
  assert.ok(auto.system.includes('$\\text{Card}(A)$, never $|A|$'));
  assert.match(auto.system, /the last cumulative frequency is 1/);
  assert.match(buildPrompt({ mode: 'read' }).user, /A table is read row by row/);
});

test('English terms said by the French voice keep a sentence in one piece', async () => {
  const md = "Un *thread* est un fil d'exécution à l'intérieur d'un *process* : il partage sa mémoire.";
  // the French voice says them: one utterance, no change of voice in the middle of the sentence
  const smooth = spokenParts(md, 'fr', { codeVoice: 'mixed', termVoice: 'answer' });
  assert.equal(smooth.length, 1);
  assert.equal(smooth[0].segments, undefined);
  assert.match(smooth[0].text, /^Un thread est un fil d'exécution .* process/);
  // the English voice says them: the sentence is cut where the voice changes
  const english = spokenParts(md, 'fr', { codeVoice: 'answer', termVoice: 'english' });
  assert.deepEqual(english[0].segments.map((s) => s.lang), ['fr', 'en', 'fr', 'en', 'fr']);
  // unset: as before, it follows the voice for code
  assert.equal(spokenParts(md, 'fr', { codeVoice: 'mixed' })[0].segments.length, 5);
  assert.equal(spokenParts(md, 'fr', { codeVoice: 'answer' })[0].segments, undefined);
  // code keeps its own voices either way
  const code = spokenParts('Le *thread* lance `getElementById`.', 'fr', { codeVoice: 'mixed', termVoice: 'answer' });
  assert.ok(code[0].segments.some((s) => s.lang === 'en' && /getElementById|get element/i.test(s.text)));
  assert.ok(!code[0].segments.some((s) => s.lang === 'en' && /thread/.test(s.text)));
  // through the bridge, in pieces and while streaming
  await import('../src/js/native-bridge.js');
  const S = globalThis.SnapSpeech;
  assert.equal(S.speakPieces(md, 'fr', false, 'mixed', false, 'answer')[0].segments, undefined);
  assert.equal(S.speakPieces(md, 'fr', false, 'mixed', false, 'english')[0].segments.length, 5);
  assert.equal(S.speakPieces(md, 'fr', false, 'mixed', false)[0].segments.length, 5);
  const stream = S.createStream('fr', 'fr', false, 'mixed', false, 'answer');
  const parts = stream.push(`${md}\n\n`).concat(stream.finish());
  assert.equal(parts.length, 1);
  assert.equal(parts[0].segments, undefined);
});

test('a networks answer: addresses, bits, bytes and frame fields are said digit by digit, arrows are directions', () => {
  const say = (md, o = {}) => toSpeakable(md, 'fr', { network: true, ...o });
  assert.equal(say('Le réseau 192.168.64.0/27'), 'Le réseau 192 point 168 point 64 point 0 slash 27.');
  assert.equal(say('`02:1A:2B:3C:4D:5E`'), '0 2 deux-points 1 A deux-points 2 B deux-points 3 C deux-points 4 D deux-points 5 E.');
  assert.equal(say('`04 D2 00 35`'), '0 4, D 2, 0 0, 3 5.');
  assert.equal(say('bloc émis 11010110111110'), 'bloc émis 1 1 0 1, 0 1 1 0, 1 1 1 1, 1 0.');
  assert.equal(say('1 000 000 bits et 1000 octets'), '1000000 bits et 1000 octets.');
  assert.equal(say('$P_0 = A \\oplus C$'), 'P indice 0 égale A ou exclusif C.');
  assert.equal(say('`I, N(S)=0, N(R)=3` ; `RR(3)`'), 'I, N de S égale 0, N de R égale 3; RR 3.');
  assert.equal(say('A → B → D'), 'A vers B vers D.');
  assert.equal(say('30 dB'), '30 décibels.');
  assert.equal(say('```\n10011\n-----\n01001\n```'), '1 0 0 1 1, retour à la ligne. un trait, retour à la ligne. 0 1 0 0 1.');
  // written as it is on paper: the brackets are said
  assert.equal(say('`RR(3)`', { dictation: true }), 'RR parenthèse ouvrante 3 parenthèse fermante.');
  assert.equal(toSpeakable('N(R)=3', 'en', { network: true }), 'N of R equals 3.');
});

test('a set written without $ is said as a set, its signs too', () => {
  assert.equal(toSpeakable('Premier(S) = {a, b, ε}', 'fr'), "Premier de S égale l'ensemble A, B, epsilon.");
  assert.equal(toSpeakable('Suivant(F) = {+, *, $}', 'fr', { }), "Suivant de F égale l'ensemble plus, étoile, dollar.");
  assert.equal(toSpeakable('M = {A, C}', 'en'), 'M equals the set A, C.');
});

test('network notation is recognised by the words of the answer, and the XOR of a CRC is not Boolean algebra', () => {
  assert.ok(isNetworkTopic('Le CRC de la trame') && isNetworkTopic('an IP address') && isNetworkTopic('table ARP'));
  assert.ok(!isNetworkTopic('La limite de f en 0') && !isNetworkTopic('un grape') && !isNetworkTopic('un tri par fusion'));
  assert.ok(!isLogicTopic('CRC de la trame : division XOR') && isLogicTopic('la porte logique XOR'));
  assert.equal(toSpeakable('Quand $x \\to 0$, 1011 cas', 'fr'), 'Quand X tend vers 0, 1011 cas.');
});

const heard = (md, lang, course) => {
  const stream = globalThis.SnapSpeech.createStream(lang, lang, false, 'answer', false, undefined, course);
  return [...stream.push(md), ...stream.finish()].flatMap((p) => [].concat(p)).map((p) => p.text).join(' / ');
};
const says = (md, course, ...wanted) => {
  const said = heard(md, 'fr', course);
  for (const w of wanted) assert.ok(said.includes(w), `${md}\n  said: ${said}\n  wanted: ${w}`);
  return said;
};

test('networks: bits are spelled, numbers of octets are not', () => {
  says('Un paquet de 1,000 bytes en 0,001 s, 100 % et 1100 octets', 'reseau', '1,000 bytes', '0,001 seconde', '100 %', '1100 octets');
  says('Débit : $1100 \\times 8 = 8800$ bits', 'reseau', '1100 fois 8 égale 8 mille 800');
  says('$1101 \\oplus 1011 = 0110$ et `1101 ⊕ 1011`', 'reseau', '1 1 0 1 ou exclusif 1 0 1 1 égale 0 1 1 0 et 1 1 0 1 ou exclusif 1 0 1 1');
  says('Complément : ~1011 = 0100, bit faux 10**1**0010', 'reseau', 'complément de 1 0 1 1 égale 0 1 0 0', '1 0 1 0, 0 1 0');
  says('Bloc `4500 003c 1c46` et N - 1 trames', 'reseau', '4 5 0 0, 0 0 3 C, 1 C 4 6', 'N moins 1');
});

test('networks: addresses, prefixes and ranges, with or without $', () => {
  says('$172.16.37.200$ et $/26$, $192.168.1.0/26$', 'reseau', '172 point 16 point 37 point 200 et slash 26', '192 point 168 point 1 point 0 slash 26');
  says('192.168.1.65-192.168.1.126 puis .0, .64, .128', 'reseau', 'point 65 à 192 point', 'point 0, point 64, point 128');
  says('Gain $10^{20/10}$ et $10^{20}/10$', 'reseau', '20 sur 10', '10 puissance 20, divisé par 10');
  says('| N° | Sens |\n|---|---|\n| 1 | A → B |', 'reseau', 'Tableau de 2 colonnes et une ligne: numéro; Sens', 'numéro 1: A vers B');
  assert.match(heard('| N° | Way |\n|---|---|\n| 1 | A → B |', 'en', 'reseau'), /number; Way\. \/ number 1: A to B/);
});

test('compilation: every bracket of an item is said, and a set is no decimal', () => {
  says('$\\{F \\to (\\bullet E), E \\to \\bullet E + T\\}$', 'compilation', 'F donne parenthèse ouvrante point E parenthèse fermante; E donne point E plus T');
  says('$\\text{transition}(I_4, () = I_4$ et $S \\to [ \\bullet L ]$', 'compilation', 'I indice 4, parenthèse ouvrante', 'crochet ouvrant point L crochet fermant');
  says('$\\Sigma = \\{0,1\\}$ et $\\{0,25, 0,5\\}$', 'compilation', 'ensemble 0, 1', '0,25, 0,5');
  assert.ok(!/divise/.test(says('$\\{B,C\\} \\mid \\{A\\}$', 'compilation', 'B, C')));
  says('$S \\Rightarrow^* w$, $L = \\{w \\mid S \\Rightarrow^* w\\}$', 'compilation', 'S se dérive étoile en W', 'tels que grand S se dérive étoile en W');
});

test('compilation: a and A are told apart in rules, stacks and tables; plain rules are read as rules', () => {
  says('Règle $A \\to a$, pile `0 a 2 A 3`', 'compilation', 'grand A donne A', '0 A 2 grand A 3');
  says('| État | a | $\\$$ | A |\n|---|---|---|---|\n| 0 | s3 | | 2 |', 'compilation', 'a; dollar; grand A', 'État 0: colonne a: s3; colonne grand A: 2');
  says("| | id | ( |\n|---|---|---|\n| E | E → TE' | |", 'compilation', 'id; parenthèse ouvrante', 'E donne T E prime; vide');
  says('S → a S b | ε, puis B → b', 'compilation', 'grand S donne A grand S B ou epsilon', 'grand B donne B');
});

test('the chosen course settles how an answer is read; a table forgets the one before', () => {
  says("La machine 10.0.0.1 a une adresse IP : $S' \\to E$", 'compilation', 'S prime donne E');
  assert.equal(topicsOf('$110$ et le reste', 'reseau').network, true);
  assert.equal(topicsOf('$110$ et le reste', '').network, false);
  assert.equal(topicsOf('Une porte NAND en technologie TTL').logic, true);
  const said = heard('| x | y |\n|---|---|\n| 1 | |\n\n| u | v | w |\n|---|---|---|\n| 2 | | 3 |', 'fr', '');
  assert.ok(/u, 2|2/.test(said) && !/x, 2|y, 3/.test(said), said);
});

test('signs of comparison in prose are said, tags and types are left alone', () => {
  says('Avec 0<p<1 et f(x)>0, si n<b', '', '0 est inférieur à p est inférieur à 1', 'f(x) est supérieur à 0', 'n est inférieur à b');
  says('Un texte <b>gras</b> et List<String>', '', 'texte gras', 'List<String>');
});

test('a long run of rule-like letters stays fast', () => {
  const from = Date.now();
  toSpeakable(`A → ${'Ab'.repeat(3000)}! ${'A → '.repeat(400)}`, 'fr', { grammar: true });
  assert.ok(Date.now() - from < 1500, `${Date.now() - from} ms`);
});

test('items, cells of the table and sets of a grammar answer', () => {
  says('`S → a.Sb` et $S \\to a \\cdot S b$ ; $\\{F \\to (. E), E \\to . T\\}$', 'compilation',
    'grand S donne A point grand S B', 'grand F donne parenthèse ouvrante point grand E parenthèse fermante; grand E donne point grand T');
  says("$M[E', )] = E' \\to \\varepsilon$ et M[T', *] = T' → * F T'", 'compilation',
    'M de E prime et parenthèse fermante, égale E prime donne epsilon', 'M de T prime et étoile, égale T prime donne étoile F T prime');
  says("$[S' \\to \\bullet S, \\$]$", 'compilation', "l'item S prime donne point S, avec dollar");
  says("A → Aα | β devient A → βA', A' → αA' | ε.", 'compilation', 'A donne A alpha ou bêta', 'A donne bêta A prime', 'A prime donne alpha A prime ou epsilon');
  says('On réduit par T → F (4) dans la table SLR(1). Si A → a il y a conflit', 'compilation', 'grand T donne grand F (4) dans la table', 'grand A donne A il y a conflit');
  says('| État | a | $ |\n|---|---|---|\n| 1 | d2 | acc |\n| 2 | $ | r1 |', 'compilation', 'accepter', 'État 2: dollar; r1');
});

test('the terminal id is one word everywhere in a compilers answer: rule, stack, input, action, sentence', () => {
  says("`$ L' E = id` puis `id=id+id;id=id$`", 'compilation', 'dollar L prime E égal id', 'id égal id plus id point-virgule id égal id dollar');
  says('$w = id + id * id$ et $(\\text{id} + \\text{num}) * \\text{id}$', 'compilation', 'W égale id plus id étoile id', 'parenthèse ouvrante id plus num parenthèse fermante étoile id');
  says('$E.\\text{val} = \\text{nb.val}$, $ajouterType(id.entree, L.type)$', 'compilation', 'E point val égale N B point val', 'ajouterType de id point entree, L point type');
  // a bracket of the sentence stays the sentence's
  says('Grammaire ambiguë (le mot id + id * id a deux arbres).', 'compilation', '(le mot id plus id étoile id a deux arbres).');
  says('Deux cas (le mot id + id).', 'compilation', '(le mot id plus id).');
  says('On lit (id + id) * id.', 'compilation', 'parenthèse ouvrante id plus id parenthèse fermante étoile id');
});

test('empty brackets are said: they are written, and no formula is lost over them', () => {
  for (const course of ['compilation', '']) {
    says('$t = \\text{newtemp}()$', course, 'T égale newtemp parenthèses vides');
    says('$f()$ et $g(x)$', course, 'F parenthèses vides et G de X');
  }
  says('$t_1 = newtemp()$', 'compilation', 'T indice 1 égale newtemp parenthèses vides');
  const dictated = SnapSpeech.speakPieces('$t_1 = newtemp()$ et $x = ()$', 'fr', true, 'mixed', false, undefined, 'compilation').map((p) => p.text).join(' ');
  assert.match(dictated, /T indice 1 égale newtemp parenthèses vides/);
  assert.doesNotMatch(dictated, /[=()_]/, 'nothing is left as it was typed');
});

test('an IPv6 address is spelled in a formula too', () => {
  says('Le réseau $2001:660:3301::/48$ et $fe80::1$', 'reseau', '2 0 0 1 deux-points 6 6 0 deux-points 3 3 0 1 double deux-points slash 48', 'F E 8 0 double deux-points 1');
  says('$f : A \\to B$', 'reseau', 'A vers B');
});

test('ranges, minus signs and long divisions of a network answer', () => {
  says('Ports : 0 – 1023, 49152–65535. N - 1 = 7 et N – 1. 2^8 - 2 = 254', 'reseau',
    '0 à mille 23', '49 mille 152 à 65 mille 535', 'N moins 1 égale 7', 'moins 2 égale 254');
  says('La fenêtre est de `N-1` trames, `A/B`, `A:1`, `N(S)-1`, `SYN-ACK`.', 'reseau',
    'N moins 1 trames', 'A slash B', 'A deux-points 1', 'N de S moins 1', 'SYN-ACK');
  says('$\\lim_{\\rho \\to 1} T = +\\infty$ et $f : \\mathbb{R} \\to \\mathbb{R}$', 'reseau', 'tend vers 1', 'de R dans R');
  says('```\n1101011011 0000 | 10011\n⊕ 10011\n```', 'reseau', 'barre verticale', 'ou exclusif 1 0 0 1 1');
});

test('a decimal comma in a set is not a separator', () => {
  says('$S = \\{2,5\\}$, soit $x = 2,5$. $S=\\{0,75\\}$', '', "l'ensemble 2,5", "l'ensemble 0,75");
  says('$A=\\{1,2,3\\}$', '', "l'ensemble 1, 2, 3");
});

test('a block of code between ~~~ is one piece, read as code like the ``` ones', () => {
  const md = 'Voici :\n\n~~~c\nint a = 1;\nif (a < b) a++;\n~~~\n\nfin';
  assert.deepEqual(rawPieces(md).map((s) => s.trim()), ['Voici :', '~~~c\nint a = 1;\nif (a < b) a++;\n~~~', 'fin']);
  assert.deepEqual(spokenParts('~~~c\nint a = 1;\n~~~', 'fr'), spokenParts('```c\nint a = 1;\n```', 'fr'));
});
