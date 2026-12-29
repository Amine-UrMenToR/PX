// What a listener needs to write a diagram down: joined names, signs, what is inside what, who sends each message.
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseUml, umlSteps, umlIntro, umlKind } from '../src/js/uml.js';
import { drawUml } from '../src/js/uml-draw.js';
import * as fixtures from './fixtures/diagrams.js';

const uml = (body) => parseUml(`@startuml\n${body}\n@enduml`);
const plain = (s) => s.replace(/[\uE00E\uE00F]/g, '').replace(/\s+/g, ' ');
const heard = (model, lang = 'fr', dictation = true) => umlSteps(model, lang, { spoken: true, dictation, voices: 'answer' }).map((s) => plain(s.text));
const shown = (model, lang = 'fr') => umlSteps(model, lang).map((s) => s.text);
const all = (list) => list.join('\n');

/** The same steps in every mode, each part drawn is told, no broken words. */
function sound(model) {
  const drawn = new Set([...drawUml(model).svg.matchAll(/data-k="([^"]*)"/g)].map((m) => m[1]));
  for (const lang of ['fr', 'en']) {
    const steps = umlSteps(model, lang);
    const told = new Set(steps.flatMap((s) => s.show));
    assert.deepEqual([...drawn].sort(), [...told].sort());
    for (const list of [steps.map((s) => s.text), heard(model, lang), heard(model, lang, false)]) {
      assert.equal(list.length, steps.length);
      for (const t of list) assert.doesNotMatch(t, /undefined|\bnull\b|\[object|NaN|« »|\s,|,\s*,/, t);
    }
  }
  assert.doesNotMatch(drawUml(model).svg, /NaN|undefined/);
}

const CLASSES = uml(`class Etudiant {
- nbEtudiants : int
- note : double [0..1]
+ sInscrire(m : Module) : void
}
enum Etat {
EN_PANNE
LIBRE
}
class Module
Etudiant "0..*" -- "1..8" Module : suit`);

test('a joined name is said as one word with its capitals, then only as one word', () => {
  const said = all(heard(CLASSES));
  assert.match(said, /nb? ?Etudiants|N B Etudiants, en un seul mot, avec seulement E en majuscule/i);
  assert.match(said, /en un seul mot, avec I en majuscule/);
  assert.match(all(heard(CLASSES, 'en')), /in one word|one word/);
  assert.match(all(heard(uml('state "EnPanne" as p\nstate Loue\nLoue --> p : signalerPanne'))), /En Panne, en un seul mot, avec E et P en majuscules/);
  // normal reading stays light
  assert.doesNotMatch(all(heard(CLASSES, 'fr', false)), /en un seul mot|en majuscule\b/);
});

test('[0..1] is two dots between brackets, never "0 à 1"', () => {
  for (const dictation of [true, false]) assert.match(all(heard(CLASSES, 'fr', dictation)), /crochet ouvrant 0 point point 1 crochet fermant/);
  assert.match(all(heard(CLASSES)), /Écrivez 0 point point étoile à côté de Etudiant et 1 point point 8/);
});

test('an object can belong to a link: dashed line from the middle of the link', () => {
  const m = uml('object "lea : Etudiant" as lea\nobject "bd2 : Module" as bd2\nobject "i1 : Inscription" as i1\nlea -- bd2 : suit\n(lea, bd2) .. i1');
  assert.equal(m.type, 'object');
  assert.match(all(shown(m)), /Du milieu du trait entre « lea : Etudiant » et « bd2 : Module », tracez un trait en pointillés jusqu'à « i1 : Inscription »/);
  assert.doesNotMatch(all(shown(m)), /classe d'association/);
  sound(m);
});

test('a composite state: what is inside, what is outside, whose start', () => {
  const m = uml(`[*] --> Créée
Créée --> Active
state Active {
[*] --> EnPréparation
EnPréparation --> Expédiée
Expédiée --> [*]
}
Expédiée --> Livrée
Livrée --> [*]`);
  const t = shown(m);
  const at = (re) => { const k = t.findIndex((s) => re.test(s)); assert.ok(k >= 0, `${re} in\n${all(t)}`); return k; };
  const order = [at(/L'état composite « Active »/), at(/Dans « Active », un petit rond noir plein : son départ/), at(/Dans « Active », 2 états.*Expédiée/), at(/Hors de « Active », le départ/), at(/Hors de « Active », 2 états.*« Créée » et « Livrée »/)];
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
  at(/Flèche du point de départ vers « Créée »/);
  at(/Flèche du départ de « Active » vers/);
  at(/vers la fin de « Active »/);
  at(/« Livrée » vers le point final/);
  sound(m);
});

const LINKS = 'object ":Client" as c\nobject ":Commande" as co\nobject ":Panier" as p\n';

test('a communication diagram: each message has its arrow, said and drawn', () => {
  for (const link of ['--', '-->', '->']) {
    const m = uml(`${LINKS}c ${link} co : 1: payer(numCarte)\nco ${link} p : 1.1: getTotal()`);
    assert.equal(umlKind(m, 'fr'), 'Diagramme de communication');
    assert.match(umlIntro(m, 'fr'), /^Diagramme de communication/);
    assert.match(all(shown(m)), /petite flèche de `?:Client`? vers `?:Commande`?, avec .*1: payer\(numCarte\)/);
    assert.match(all(heard(m)), /1 point 1 deux-points get Total, en un seul mot, avec T en majuscule, parenthèses/);
    assert.match(drawUml(m).svg, /1: payer\(numCarte\)/);
    sound(m);
  }
});

test('messages both ways on one link, and an object that calls itself', () => {
  const m = uml(`${LINKS}c -> co : 1: payer()\nco -> c : 2: accord\nco -> co : 1.1: valider()\nco <- p : 3: total`);
  assert.equal(m.edges.length, 3);
  const t = all(shown(m));
  assert.match(t, /Sur le même trait, une petite flèche de `?:Commande`? vers `?:Client`?/);
  assert.match(t, /revient à `?:Commande`?/);
  assert.match(t, /flèche de `?:Panier`? vers `?:Commande`?/);
  // the arrow of each message points the way it goes: down for the first, up for the second
  const first = drawUml(m).svg.match(/<g data-k="e:0">.*?<\/g>/)[0];
  const shafts = [...first.matchAll(/d="M([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)"/g)].map((x) => x.slice(1).map(Number)).filter((v) => Math.abs(Math.hypot(v[2] - v[0], v[3] - v[1]) - 22) < 1);
  assert.equal(shafts.length, 2);
  assert.ok((shafts[0][3] - shafts[0][1]) * (shafts[1][3] - shafts[1][1]) < 0);
  sound(m);
});

test('what is not a communication diagram stays what it is', () => {
  assert.equal(uml('participant A\nparticipant B\nA -> B : 1: m()\nB --> A : 2: ok').type, 'sequence');
  assert.ok(!uml('object "a : A" as a\nobject "b : B" as b\na -- b : suit').communication);
});

test('stereotypes are drawn and said', () => {
  const cases = uml('actor "Service" as s <<secondaire>>\nrectangle "Sys" {\nusecase "Payer" as u\n}\ns -- u');
  const seq = uml('actor "Service" as s <<secondaire>>\nparticipant ":Banque" as b <<externe>>\ns -> b : payer()');
  for (const m of [cases, seq]) {
    assert.match(all(shown(m)), /« Service » \(.*secondaire.*au-dessus du nom\)/);
    assert.match(drawUml(m).svg, /«secondaire»/);
    sound(m);
  }
  assert.match(all(shown(seq)), /externe/);
  assert.match(drawUml(seq).svg, /«externe»/);
});

test('an activity: guards between brackets, and the diamond a loop goes back to', () => {
  const m = uml(`start
if (Stock ?) then ([oui])
repeat
:Livrer;
repeat while (Absent ?) is ([oui]) not ([non])
else ([non])
:Annuler;
endif
stop`);
  for (const dictation of [true, false]) assert.match(all(heard(m, 'fr', dictation)), /« oui » entre crochets/);
  assert.match(all(shown(m)), /remonte du losange « Absent \? ».*vers le losange de fusion au-dessus de « Livrer »/);
  sound(m);
});

test('every example keeps the same steps in every mode', () => {
  const sources = Object.values(fixtures).flatMap((f) => (typeof f === 'string' ? [f] : f && typeof f === 'object' ? Object.values(f) : [])).filter((s) => typeof s === 'string');
  let count = 0;
  for (const s of sources) { const m = parseUml(s.replace(/^\s*```\w*\n|```\s*$/g, '')); if (m) { sound(m); count++; } }
  assert.ok(count > 3, String(count));
});

test('a long label or a long line does not stop the reader', () => {
  const t0 = Date.now();
  for (const x of ['a'.repeat(4000), 'aB'.repeat(2000), '('.repeat(3000), '1.'.repeat(2000), '['.repeat(3000), ' '.repeat(3000)]) {
    const m = uml(`object ":A" as a\nobject ":B" as b\na -> b : 1: ${x}`);
    if (m) heard(m);
  }
  assert.ok(Date.now() - t0 < 3000, `${Date.now() - t0} ms`);
});

test('dictation: quotation marks inside labels, n°, and a letter or a short name in small letters', () => {
  const m = uml('participant ":Agenda" as A\nparticipant ":Client" as C\nA -> C : afficher("Rendez-vous n° 3")\nC -> A : poser(x, idRdv)\nA -> C : lire(id)');
  sound(m);
  const said = all(heard(m));
  assert.match(said, /afficher parenthèse ouvrante ouvrez les guillemets Rendez-vous n degré 3 fermez les guillemets parenthèse fermante/);
  assert.match(said, /poser parenthèse ouvrante petit X virgule I D R D V, en un seul mot, avec seulement R en majuscule, parenthèse fermante/);
  assert.match(all(heard(m, 'en')), /open quote Rendez-vous n degree sign 3 close quote/);
  assert.doesNotMatch(all(heard(m, 'fr', false)), /guillemets|petit X|degré/);
  const c = uml('class Vol {\n- id : int\n- type = "charter"\n+ ajouter(v : Vol) : T\n}\nobject "xy12 : Vol" as x');
  const words = all(heard(c));
  assert.match(words, /moins I D, en minuscules, deux-points int, moins type égal ouvrez les guillemets charter fermez les guillemets/);
  assert.match(words, /ajouter parenthèse ouvrante petit V deux-points Vol parenthèse fermante deux-points grand T/);
  assert.match(all(heard(uml('object "xy12 : Vol" as x\nobject "z1 : Vol" as z'))), /12, en minuscules, deux-points Vol[\s\S]*petit Z 1 deux-points Vol/);
  // a word of one letter in a sentence, a degree, are not names
  assert.doesNotMatch(all(heard(uml('[*] --> Tiede\nTiede --> Chaud : il y a 90 °C (ou plus) à l\'heure'))), /petit [A-Z]\b|grand/);
});

test('dictation: «interface» is said between guillemets', () => {
  const m = uml('interface Payable\nenum Etat {\nLIBRE\n}\nclass Achat\nPayable <|.. Achat');
  sound(m);
  assert.match(all(heard(m)), /Payable, avec « interface » entre guillemets écrit au-dessus/);
  assert.match(all(shown(m)), /avec «interface» écrit au-dessus/);
});

test('a qualified association: a small box with the qualifier, said and drawn', () => {
  for (const line of ['Banque [numero] "1" -- "0..1" Compte : gere', 'Compte "0..1" -- "1" [numero] Banque : gere', 'Banque [numero] -- Compte']) {
    const m = uml(`class Banque\nclass Compte\n${line}`);
    assert.deepEqual(m.skipped, [], line);
    assert.equal(m.nodes.length, 2);
    sound(m);
    assert.match(drawUml(m).svg, />numero</);
    assert.match(all(heard(m)), /Du côté de Banque, le trait part d'un petit rectangle collé à la classe, avec « numero, sans accent » écrit dedans : association qualifiée/);
  }
  assert.equal(uml('Banque [numero] "1" -- "0..1" Compte').type, 'class');
  // brackets elsewhere are not qualifiers
  const s = uml('[*] --> Libre\nLibre --> [*] : fin [ok]');
  assert.equal(s.type, 'state');
  assert.match(all(heard(s)), /fin crochet ouvrant ok crochet fermant/);
});

test('a role with its multiplicity, and a link from a class to itself: which end has what', () => {
  const m = uml('class Agent\nclass Ville\nAgent "0..1 chef" -- "0..*" Agent : dirige\nAgent "*" --> "1 residence" Ville');
  sound(m);
  assert.match(drawUml(m).svg, />0\.\.1 chef</);
  const said = all(heard(m));
  assert.match(said, /Trait qui part de Agent et revient à Agent, avec « dirige » écrit dessus\. Écrivez 0 point point 1 et le rôle « chef » à un bout, et 0 point point étoile à l'autre bout\./);
  assert.match(said, /Écrivez étoile à côté de Agent, et 1 et le rôle « residence » à côté de Ville/);
  const tree = uml('class Dossier\nDossier "0..1" o-- "0..*" Dossier : contient');
  sound(tree);
  assert.match(all(heard(tree)), /losange vide à un bout : agrégation\. Écrivez 0 point point 1 du côté du losange, et 0 point point étoile à l'autre bout/);
});

test('an association class names its link when two classes have several', () => {
  const m = uml('class Train\nclass Gare\nclass Arret\nTrain "*" -- "1" Gare : part de\nTrain "*" -- "1" Gare : arrive à\nTrain "*" -- "*" Gare : dessert\n(Train, Gare) .. Arret');
  sound(m);
  assert.match(all(heard(m)), /Du milieu du trait « dessert » entre Train et Gare, tracez/);
  assert.match(all(shown(uml('class Train\nclass Gare\nclass Arret\nTrain -- Gare\nTrain -- Gare\n(Train, Gare) .. Arret'))), /Du milieu du deuxième trait entre/);
  // declared before its link: told after it
  const early = shown(uml('class Train\nclass Gare\nclass Arret\n(Train, Gare) .. Arret\nTrain -- Gare : dessert'));
  assert.ok(early.findIndex((t) => /Trait simple/.test(t)) < early.findIndex((t) => /Du milieu/.test(t)));
});

test('an activity with the same action twice, a loop with a condition, several arrows to one place', () => {
  const m = uml('|Client|\nstart\n:Payer;\n|Banque|\n:Controler;\nwhile (Refus ?) is (oui)\n|Client|\n:Corriger;\n|Banque|\n:Controler;\nendwhile (non)\nif (Cadeau ?) then (oui)\n:Emballer;\nelse (non)\nendif\nstop');
  sound(m);
  const said = all(heard(m));
  assert.match(said, /vers un deuxième rectangle aux coins arrondis, « Controler/);
  assert.match(said, /Flèche qui remonte du deuxième « Controler[^»]*» vers le losange « Refus \? »/);
  assert.match(said, /Flèche depuis « Emballer », et flèche depuis « Cadeau \? » \(avec « non » entre crochets écrit dessus\), vers un losange vide/);
});

test('a par frame has no other case; a title that names the kind is said once', () => {
  const m = uml('title Diagramme de séquence\nparticipant A\nparticipant B\npar\nA -> B : un()\nelse\nA -> B : deux()\nend');
  assert.match(all(heard(m)), /en pointillés, puis ce qui se fait en même temps/);
  assert.match(umlIntro(m, 'fr'), /^Diagramme de séquence\. \d+ étapes\.$/);
});
