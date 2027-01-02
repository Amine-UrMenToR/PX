import test from 'node:test';
import assert from 'node:assert/strict';
import { parseUml, umlSource, umlSteps, umlIntro } from '../src/js/uml.js';
import { drawUml } from '../src/js/uml-draw.js';
import { umlCard } from '../src/js/uml-view.js';
import { spokenParts, looksUnspeakable } from '../src/js/speechmath.js';
import { DIAGRAMS } from './fixtures/diagrams.js';

const fence = (s) => `\`\`\`plantuml\n${s}\n\`\`\``;
const stepsText = (source, lang = 'fr') => umlSteps(parseUml(source), lang).map((s) => s.text);

test('every kind of diagram is drawn, and its steps draw each element and nothing else', () => {
  const types = { class: 'class', usecase: 'usecase', sequence: 'sequence', state: 'state', activity: 'activity', loop: 'activity', object: 'object',
    class2: 'class', usecase2: 'usecase', sequence2: 'sequence', state2: 'state', activity2: 'activity', packages: 'class', afd: 'state', afdEmpty: 'state', thompson: 'state' };
  for (const [name, source] of Object.entries(DIAGRAMS)) {
    const model = parseUml(source);
    assert.equal(model.type, types[name], name);
    assert.deepEqual(model.skipped, [], name);
    const { svg, width, height } = drawUml(model);
    assert.ok(width > 80 && height > 80 && width < 1200, `${name}: ${width} x ${height}`);
    assert.doesNotMatch(svg, /NaN|Infinity|undefined/, name);
    const drawn = new Set([...svg.matchAll(/data-k="([^"]+)"/g)].map((m) => m[1]));
    for (const lang of ['fr', 'en']) {
      const steps = umlSteps(model, lang);
      const told = new Set(steps.flatMap((s) => s.show));
      assert.deepEqual([...drawn].filter((k) => !told.has(k)), [], `${name}: drawn without a step`);
      assert.deepEqual([...told].filter((k) => !drawn.has(k)), [], `${name}: a step that draws nothing`);
      for (const s of steps) assert.doesNotMatch(s.text, /undefined|null|\[object|\s,|de le |« »/, `${name}: ${s.text}`);
    }
  }
});

test('an automaton: circles, the entry arrow, a second circle for a final state, one arrow for several symbols', () => {
  const m = parseUml(DIAGRAMS.afd);
  assert.ok(m.automaton);
  assert.deepEqual(m.nodes.map((n) => [n.label, !!n.initial, !!n.accepting]), [['A', true, false], ['B', false, false], ['C', false, true]]);
  const zero = parseUml(DIAGRAMS.afdEmpty).nodes.find((n) => n.label === '0');
  assert.ok(zero.initial && zero.accepting, 'initial and final at once');
  const merged = parseUml('@startuml\n[*] --> A\nA --> B : a\nA --> B : b\nstate B <<final>>\n@enduml');
  assert.deepEqual(merged.edges.map((e) => e.label), ['a, b']);
  // the state diagram of a UML course keeps its rounded boxes
  assert.ok(!parseUml(DIAGRAMS.state).automaton && !parseUml(DIAGRAMS.state2).automaton);
});

test('the direction of each arrow is right, in words and in the model', () => {
  const cls = stepsText(DIAGRAMS.class);
  assert.ok(cls.some((t) => t.includes('`Adherent` hérite de `Personne`')));
  assert.ok(cls.some((t) => t.includes('losange noir du côté de `Livre`') && t.includes('`1` à côté de `Livre` et `1..*` à côté de `Exemplaire`')));
  assert.ok(cls.some((t) => t.includes("réalise l'interface `Notifiable`")));
  assert.ok(cls.some((t) => t.includes("classe d'association") && t.includes('`Emprunt`')));
  // the same links written the other way round
  const same = (a, b) => assert.deepEqual(stepsText(`class A\nclass B\n${a}`), stepsText(`class A\nclass B\n${b}`), `${a} / ${b}`);
  same('A <|-- B', 'B --|> A');
  same('A "1" *-- "2..5" B', 'B "2..5" --* "1" A');
  same('A <|.. B', 'B ..|> A');
  same('A o-- B', 'B --o A');
  same('A --> B', 'B <-- A');
  same('A <|-down- B', 'A <|-[#red]- B');
  const use = stepsText(DIAGRAMS.usecase);
  assert.ok(use.some((t) => t.startsWith('Flèche en pointillés de « Passer une commande » vers « S\'authentifier », avec «include»')));
  assert.ok(use.some((t) => t.includes('de « Appliquer un code promo » vers « Passer une commande », avec «extend»') && t.includes('[code valide]')));
  assert.ok(use.some((t) => t.startsWith('À droite, hors du rectangle') && t.includes('Banque')));
  const seq = stepsText(DIAGRAMS.sequence, 'en');
  assert.ok(seq.includes('Message 2: solid arrow from `:Distributeur` to `:Banque`, to the right, with a black head (synchronous), with `verifier(numero, code)` written on it.'));
  assert.ok(seq.includes('Message 3: a reply, dashed arrow from `:Banque` to `:Distributeur`, to the left, with “ok” written on it.'));
});

test('what each branch of an activity leads to', () => {
  const { shapes, arrows } = parseUml(DIAGRAMS.activity2);
  const id = (t) => shapes.find((s) => s.text === t).k;
  const leads = (from, label) => arrows.filter((a) => a.from === id(from) && a.label === label).map((a) => shapes[a.to].text || shapes[a.to].kind);
  assert.deepEqual(leads('Accepté ?', '[oui]'), ["Inscrire l'étudiant"]);
  assert.deepEqual(leads('Accepté ?', '[non]'), ['Envoyer le refus']);
  assert.deepEqual(leads('Dossier complet ?', '[oui]'), ['merge'], 'an empty branch goes straight on');
  assert.equal(shapes[id('Envoyer le refus')].lane, 'Administration');
  // a loop goes back to its test, and out of it when it is over
  const loop = parseUml(DIAGRAMS.loop);
  const at = (t) => loop.shapes.find((s) => s.text === t).k;
  assert.ok(loop.arrows.some((a) => a.from === at("Scanner l'article") && a.to === at('Encore un article ?')));
  assert.ok(loop.arrows.some((a) => a.from === at('Encore un article ?') && a.to === at('Total > 100 ?') && a.label === '[non]'));
});

test('the voice reads what the diagram is, then exactly one piece per step', () => {
  for (const source of Object.values(DIAGRAMS)) {
    for (const lang of ['fr', 'en']) {
      for (const dictation of [false, true]) {
        const parts = spokenParts(fence(source), lang, { dictation });
        const model = parseUml(source);
        assert.equal(parts.length, umlSteps(model, lang).length + 1);
        for (const p of parts) { assert.ok(p.text.trim()); assert.ok(!looksUnspeakable(p.text), p.text); assert.equal(p.pause > 0, dictation); }
      }
    }
  }
  assert.equal(umlIntro(parseUml(DIAGRAMS.class), 'fr'), "Diagramme de classes. Gestion d'une bibliothèque. 26 étapes.");
  assert.ok(spokenParts(fence(DIAGRAMS.class), 'fr').some((p) => /1 point point étoile à côté de Exemplaire/.test(p.text)), 'the signs to write, not their meaning');
});

test('other ways to write the same thing are read, and a line that is not is never dropped in silence', () => {
  const read = (s) => { const m = parseUml(s); assert.deepEqual(m.skipped, [], s); return m; };
  const seq = read('participant A\nparticipant B\nA -> B ++ : x()\nB --> A -- : ok\nA -> "Base de données" : lire()\nreturn fini\n== Fin ==\nA->B: i++\nnote right of B\n  deux\n  lignes\nend note');
  assert.deepEqual(seq.events.filter((e) => e.t === 'message').map((e) => e.text), ['x()', 'ok', 'lire()', 'fini', 'i++']);
  assert.equal(seq.events.find((e) => e.t === 'note').text, 'deux lignes');
  assert.deepEqual(seq.events.filter((e) => /activate/.test(e.t)).map((e) => e.t), ['activate', 'deactivate']);
  const act = read('start\npartition "Client" {\n:Payer;\n}\npartition Banque {\nif (Montant ?) then (< 10)\n:A;\nelseif (Montant ?) then (< 100)\n:B;\nelse (sinon)\n:C;\nendif\n}\nstop');
  assert.deepEqual(act.lanes, ['Client', 'Banque']);
  assert.equal(act.shapes.filter((s) => s.kind === 'decision').length, 2);
  const cls = read("class Porte-monnaie\nclass Compte\nPorte-monnaie \"1\" -- \"*\" Compte : contient >\nPorte-monnaie-->Compte\nclass Classe<T> implements Liste, Suite {\n}\nskinparam class {\n  BackgroundColor White\n}\nhide circle\nCompte : - solde : double\nCompte -[hidden]- Classe");
  assert.equal(cls.edges[0].label, 'contient');
  assert.equal(cls.nodes.find((n) => n.label === 'Compte').fields.length, 1);
  read('actor Client\nClient --> (Payer)\n(Payer) ..> (S\'identifier) : include\n(Payer) <.. (Bon d\'achat) : <<extend>>\nusecase Aide\nClient -- Aide');
  read('state "En cours" as EC\n[*] --> EC\nEC --> EC : relancer\nEC -down-> [*] : fin');

  const lost = parseUml('class A\nclass B\nA -- B\nA <=weird=> many things here');
  assert.deepEqual(lost.skipped, ['A <=weird=> many things here']);
  assert.match(umlIntro(lost, 'fr'), /Attention, il manque quelque chose à ce dessin : 1 ligne/);
  assert.match(umlCard(fence('class A\nclass B\nA -- B\nA <=weird=> <b>x'), 'en'), /something is missing[\s\S]*<code>A &lt;=weird=&gt; &lt;b&gt;x<\/code>/);
});

test('a class and its parameters are one box', () => {
  for (const s of ['class Pile<T> {\n + empiler(x : T)\n}\nclass Main\nMain --> Pile', 'Main --> Pile\nclass Pile<T> {\n + empiler(x : T)\n}']) {
    const m = parseUml(fence(s).replace(/^```plantuml\n|\n```$/g, ''));
    assert.deepEqual(m.nodes.map((n) => /^Pile/.test(n.label)).sort(), [false, true], s);
  }
});

test('text of a photo never becomes HTML, and a broken block never breaks the page', () => {
  const card = umlCard(fence('class "<img src=x onerror=alert(1)>" as A {\n  - x : List<b>\n}\nA --> "<script>1</script>" B : "><b>'), 'fr');
  assert.match(card, /class="uml-card"/);
  assert.doesNotMatch(card, /<img|<script|<b>/);
  assert.equal(umlSource('```c\nint x;\n```'), null);
  assert.equal(umlCard(fence('hello'), 'fr'), '', 'not a diagram: shown as code');
  assert.match(umlCard('```plantuml\nclass A', 'fr', true), /arrive/);
  for (const source of Object.values(DIAGRAMS)) {
    for (let n = 1; n < source.length; n += 5) {
      const cut = source.slice(0, n);
      assert.doesNotThrow(() => { const m = parseUml(cut); if (m) { umlSteps(m, 'fr'); drawUml(m); } }, JSON.stringify(cut.slice(-50)));
    }
  }
});

test('the same interface for two classes: two boxes', () => {
  const m = parseUml('class\nclass Personne\nclass Voiture\nComparable<Personne> <|.. Personne\nComparable<Voiture> <|.. Voiture');
  assert.deepEqual(m.nodes.map((n) => n.label), ['Personne', 'Voiture', 'Comparable<Personne>', 'Comparable<Voiture>']);
  assert.deepEqual(m.edges.map((e) => `${e.from}-${e.to}`), ['0-2', '1-3']);
});
