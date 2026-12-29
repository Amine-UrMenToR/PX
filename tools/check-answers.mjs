// How often are the answers right, with the real Gemini? Sends exercises written for this test (as
// pictures of a sheet) with the app's own instructions, and compares the results with the known ones.
//
//   GEMINI_API_KEY=… node tools/check-answers.mjs            the first answer, then the double check
//   GEMINI_API_KEY=… node tools/check-answers.mjs --once     only the first answer
//   GEMINI_API_KEY=… node tools/check-answers.mjs --only=11,12   only these exercises
//
// The key is read from the environment and never written anywhere. Each exercise uses 2 or 3 free requests.

import { chromium } from 'playwright-core';
import { mkdir, writeFile } from 'node:fs/promises';
import { findBrowser } from './icons.mjs';
import { buildPrompt, buildCheck, readCheck, buildDecision } from '../src/js/prompt.js';
import { classifyGeminiError, parseSSE, readChunk, GEMINI_BASE } from '../src/js/gemini.js';
import { parseUml, umlSource } from '../src/js/uml.js';

const has = (...res) => (a) => res.filter((r) => !r.test(a)).map(String);
const uml = (type, test) => (a) => {
  const blocks = a.match(/```plantuml[\s\S]*?```/g) || [];
  const models = blocks.map((b) => parseUml(umlSource(b))).filter(Boolean);
  const m = models.find((x) => x.type === type);
  return m ? test(m) : [`no ${type} diagram that can be drawn`];
};
const n = (s) => new RegExp(s.replace(/[.,]/g, '(?:[.,]|\\{,\\})'));       // 0,345 · 0{,}345 · 0.345

const EXERCISES = [
  { course: 'proba', sheet: 'Une urne contient 5 boules rouges, 4 vertes et 3 bleues. On tire 3 boules simultanément.<br>a) Probabilité d\'obtenir 3 boules de la même couleur.<br>b) Probabilité d\'obtenir au moins une boule rouge.', check: has(/3\}\{44|3\/44|0(?:,|\{,\}|\.)068/, /37\}\{44|37\/44|0(?:,|\{,\}|\.)84/) },
  { course: 'proba', sheet: 'Trois machines A, B et C produisent 50 %, 30 % et 20 % des pièces, avec 2 %, 3 % et 5 % de pièces défectueuses.<br>a) Probabilité qu\'une pièce soit défectueuse ?<br>b) Une pièce est défectueuse : probabilité qu\'elle vienne de C ?', check: has(n('0,029'), /0(?:,|\{,\}|\.)34[45]|10\}\{29/) },
  { course: 'proba', sheet: 'P(X=0)=0,1 ; P(X=1)=0,3 ; P(X=2)=0,4 ; P(X=3)=0,2.<br>a) Calculer E(X). b) Calculer V(X).', check: has(n('1,7'), n('0,81')) },
  { course: 'architecture', sheet: 'a) Convertir (2024)<sub>10</sub> en binaire puis en hexadécimal.<br>b) Donner (-45)<sub>10</sub> en complément à 2 sur 8 bits.<br>c) Simplifier F = A\'B + AB + AB\'.', check: has(/11111101000|111(?:\\[ ,;!]|\s)*1110(?:\\[ ,;!]|\s)*1000/, /7E8/, /1101(?:\\[ ,;!]|\s)*0011/, /A\s*\+\s*B|B\s*\+\s*A/) },
  { course: 'architecture', sheet: 'Coder -13,625 au format IEEE 754 simple précision ; donner le résultat en hexadécimal.', check: has(/C15A(?:\s|\\[ ,;!])*0000/i) },
  { course: 'ro', sheet: 'Maximiser Z = 5x + 4y sous les contraintes 6x + 4y ≤ 24 ; x + 2y ≤ 6 ; x, y ≥ 0. Résoudre par la méthode du simplexe.', check: has(/x[^=\n]*=\s*3/, /y[^=\n]*=\s*(?:1(?:,|\{,\}|\.)5|\\frac\{3\}\{2\})/, /21/) },
  { course: 'reseau', sheet: 'On découpe le réseau 192.168.10.0/24 en 6 sous-réseaux de même taille.<br>a) Quel est le nouveau masque ? b) Combien d\'hôtes par sous-réseau ? c) Adresse de diffusion du 3e sous-réseau ?', check: has(/255\.255\.255\.224|\/27/, /\b30\b/, /192\.168\.10\.95/) },
  { course: 'c', sheet: 'Qu\'affiche ce programme ?<pre>int main(void) {\n    int t[5] = {3, 1, 4, 1, 5}, i, s = 0;\n    int *p = t;\n    for (i = 0; i &lt; 5; i += 2) s += *(p + i);\n    printf("%d %d\\n", s, *p + 1);\n    return 0;\n}</pre>', check: has(/12 4/) },
  { course: 'uml', sheet: 'Un cours est animé par un seul coach ; un coach anime zéro ou plusieurs cours. Coachs et adhérents sont des personnes. Une salle contient un ou plusieurs équipements, qui n\'existent pas sans elle. Donner le diagramme de classes.', check: uml('class', (m) => {
    const name = (id) => m.nodes[Number(id)].label.toLowerCase();
    const wrong = [];
    if (m.edges.filter((e) => e.kind === 'inherit' && name(e.to).startsWith('person')).length !== 2) wrong.push('two classes inherit from Personne');
    if (!m.edges.some((e) => e.kind === 'compose' && name(e.from).startsWith('salle'))) wrong.push('Salle is composed of Equipement');
    const a = m.edges.find((e) => /cours/.test(name(e.from) + name(e.to)) && /coach/.test(name(e.from) + name(e.to)));
    const at = (w) => (name(a.from).startsWith(w) ? a.multFrom : a.multTo);
    if (!a || !/^1(\.\.1)?$/.test(at('coach')) || !/^(0\.\.)?\*$/.test(at('cours'))) wrong.push('Coach 1 — 0..* Cours');
    return wrong;
  }) },
  { course: '', sheet: 'Résoudre dans R : a) x² - 7x + 12 = 0 ; b) ln(x) + ln(x - 3) = ln(10).<br>c) Calculer l\'intégrale de 0 à 1 de x·e<sup>x</sup> dx.', check: has(/3/, /4/, /x\s*=\s*5|\\\{\s*5\s*\\\}/, /=\s*1\b/) },
  { course: 'architecture', sheet: '1) Convertir (187)<sub>10</sub> en base 2 par divisions successives, puis en hexadécimal.<br>2) Convertir (1101,011)<sub>2</sub> en décimal.<br>3) Simplifier en précisant la propriété utilisée : F = <span style="text-decoration:overline">A + B</span> + A.<span style="text-decoration:overline">B</span> + A.B<br>4) G(A,B,C) = A.B + <span style="text-decoration:overline">B</span>.C : donner la première forme canonique, puis la deuxième.<p><b>Exercice 2.</b> Une mémoire possède 12 lignes d\'adresses et 16 lignes de données.<br>1) Nombre de mots ? 2) Capacité en bits, en octets, puis en Ko ? 3) Première et dernière adresse en hexadécimal ?<br>4) Combien de lignes d\'adresses faut-il pour une mémoire de 64 Ko organisée en mots de 8 bits ?<p><b>Exercice 3.</b> Compléter un tableau qui compare l\'architecture de Von Neumann et celle de Harvard : mémoire, bus, exécution d\'une instruction, coût, utilisation.', check: has(/1011(?:\\[ ,;!]|\s)*1011/, /BB/, n('13,375'), /A\s*\+\s*\\overline\{B\}|\\overline\{B\}\s*\+\s*A/, /4\s?(?:\\[ ,;!])?\s?096/, /65\s?(?:\\[ ,;!])?\s?536/, /8\s?(?:\\[ ,;!])?\s?192/, /FFF/, /\b16\b/, /Harvard/) },
  { course: 'c', sheet: 'On donne : <code>int T[] = {5, 9, 14, 20, 27, 31}; int *p; p = T + 1;</code><br>Quelles valeurs ou adresses fournissent : a) *p + 3 &nbsp; b) *(p + 3) &nbsp; c) &amp;T[5] - 2 &nbsp; d) &amp;T[5] - p &nbsp; e) *(p + *p - 7)<p><b>Exercice 2.</b> Ecrire un programme C :<br>1. Lire n réels dans un tableau A (taille maximale 50).<br>2. Calculer et afficher la moyenne.<br>3. Afficher le nombre d\'éléments strictement supérieurs à la moyenne.<br>4. Inverser le tableau sans utiliser un autre tableau, puis l\'afficher.<p><b>Exercice 3.</b> Ecrire une fonction qui reçoit une chaîne de caractères et calcule son nombre de voyelles et son nombre de chiffres, puis un programme qui la teste. Utiliser le formalisme pointeur.', check: has(/\b12\b/, /\b27\b/, /&T\[3\]/, /\b4\b/, /\b20\b/, /int main\(void\)/) },
  { course: 'web', sheet: 'Créer une page contenant un formulaire d\'inscription à un club : groupe "Identité" (nom obligatoire de 3 caractères au moins, email), groupe "Choix" (sexe avec boutons radio, sport dans une liste déroulante : Football, Tennis, Natation), boutons Effacer et Envoyer.<p><b>Exercice 2.</b> Ecrire un script qui demande une note sur 20 et affiche la mention : moins de 10 Ajourné, de 10 à moins de 12 Passable, de 12 à moins de 14 Assez bien, 14 et plus Bien.<p><b>Exercice 3.</b> Une page avec un champ de texte et un paragraphe : pendant la saisie, afficher dans le paragraphe le nombre de caractères tapés, en rouge au-delà de 20, en vert sinon.', check: has(/<fieldset>/, /minlength="3"/, /type="radio"/, /<select/, /type="reset"/, /prompt\(/, /addEventListener\("input"/, /style\.color/) },
  { course: 'proba', sheet: 'Une urne contient 5 boules vertes et 3 boules jaunes. On tire 3 boules simultanément. X est le nombre de boules vertes.<br>1) Déterminer X(Ω) et la loi de X. 2) Calculer E(X) et V(X). 3) On pose Y = 2X - 3. Calculer E(Y) et V(Y).<br>4) On tire maintenant 3 boules une par une avec remise. Donner la loi de X et calculer P(X ≥ 1).<p><b>Exercice 2.</b> Le nombre de pannes d\'un serveur suit une loi de Poisson, avec en moyenne 2 pannes par mois.<br>1) Probabilité de 3 pannes en un mois ? 2) Probabilité d\'au moins une panne en 15 jours (un mois = 30 jours) ?<p><b>Exercice 3.</b> La durée de vie T (en années) d\'un composant suit une loi exponentielle de moyenne 8.<br>1) Densité et fonction de répartition ? 2) P(T > 10) ? 3) P(T > 14 | T > 4) ?<p><b>Exercice 4.</b> X a pour densité f(x) = k(3 - x) sur [0 ; 3], 0 ailleurs.<br>1) Trouver k. 2) Déterminer F. 3) Calculer P(1 ≤ X ≤ 2).', check: has(/30\}\{56|15\}\{28|0(?:,|\{,\})5357/, n('1,875'), /0(?:,|\{,\})502/, n('0,75'), /2(?:,|\{,\})0089|225\}\{112/, /485\}\{512|0(?:,|\{,\})9473/, n('0,1804'), n('0,6321'), n('0,2865'), /2\}\{9/, /1\}\{3/) },
  { course: 'proba', sheet: 'Durée (en min) d\'une connexion pour 40 utilisateurs :<table border="1" cellpadding="6"><tr><td>Classe<td>[0 ; 10[<td>[10 ; 20[<td>[20 ; 40[<td>[40 ; 60[<tr><td>Effectif<td>4<td>10<td>16<td>10</table>1) Compléter le tableau avec les fréquences, les effectifs cumulés et les densités. 2) Classe modale ? 3) Moyenne ? 4) Médiane ? 5) Variance et écart type ?', check: has(/10\s*;\s*20/, n('28,75'), n('27,5'), /217(?:,|\{,\})(?:19|1875)/, n('14,74')) },
  { course: 'reseau', sheet: "Exercice 1. On veut transmettre le message 1011001 avec le générateur G(x) = x^3 + x + 1. a) Calculer le CRC et donner le bloc émis. b) Le récepteur reçoit 1011011100. Que conclut-il ?<p>Exercice 2. Une entreprise possède 172.20.48.0/22. Par VLSM : réseau A 400 machines, B 200, C 100, D 2. Donner pour chaque réseau l'adresse, le masque, la première et la dernière machine, la diffusion.<p>Exercice 3. Un datagramme IP de 3220 octets (en-tête de 20 octets) traverse un réseau de MTU 1000. Donner les fragments.<p>Exercice 4. Routeurs : A-B 4, A-C 1, C-B 2, B-D 5, C-D 8, D-E 3, C-E 11. Dijkstra depuis A : tableau des étapes puis table de routage de A.", check: has(/1011001011/, /\b001\b/, /172\.20\.50\.0/, /172\.20\.51\.128/, /172\.20\.49\.254/, /172\.20\.51\.131/, n('976'), n('272'), n('366'), n('292'), n('11')) },
  { course: 'compilation', sheet: 'Exercice 1. Donner un AFN qui reconnaît les mots sur {a, b} qui se terminent par ab, puis l\'AFD équivalent (calculs, table, graphe).<br><br>Exercice 2. Soit la grammaire G : S → a A b ; A → c A | ε.<br>1) Calculer Premier et Suivant. 2) Donner la table d\'analyse LL(1). G est-elle LL(1) ?<br>3) Construire les ensembles d\'items LR(0) et la table d\'analyse. G est-elle LR(0) ? SLR(1) ?<br>4) Analyser le mot acb avec la table SLR.', check: (a) => [...has(/LL\(1\)/, /pas\s+(?:\*\*)?LR\(0\)|non\s+(?:\*\*)?LR\(0\)/i, /I_\{?6\}?/, /`?0 a 2 c 4 A 6`?/, /acc/)(a), ...uml('state', (m) => (m.automaton && m.nodes.filter((x) => x.accepting).length === 1 ? [] : ['the graph of the automaton']))(a)] },
];

const key = process.env.GEMINI_API_KEY;
if (!key) { console.error('Set GEMINI_API_KEY first.'); process.exit(2); }
const once = process.argv.includes('--once');
const only = (process.argv.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean).map(Number);
const SMART = [['gemini-helium', 'high'], ['gemini-4-hydrogen', 'high'], ['gemini-3.8-flash', 'high'], ['gemini-3.5-flash-lite', 'high']];
const out = 'test-output/answers';

async function ask(route, { system, user, compute }, image) {
  let last = '';
  for (const [model, level] of route) {
    let again = 1;
    const ways = [['MEDIA_RESOLUTION_ULTRA_HIGH', compute], ['MEDIA_RESOLUTION_HIGH', compute], ['MEDIA_RESOLUTION_HIGH', false]];
    for (let w = 0; w < ways.length; w++) {
      const [sharp, code] = ways[w];
      let res, body = '';
      try { res = await fetch(`${GEMINI_BASE}/models/${model}:streamGenerateContent?alt=sse`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, signal: AbortSignal.timeout(180_000),
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: 'user', parts: [{ inlineData: { mimeType: 'image/jpeg', data: image }, mediaResolution: { level: sharp } }, { text: user }] }],
          generationConfig: { thinkingConfig: { thinkingLevel: level, includeThoughts: true } }, ...(code ? { tools: [{ code_execution: {} }] } : {}),
        }),
      }); body = await res.text(); } catch (e) { last = `${model}: ${e.name}`; console.log(`    ${last}`); break; }
      const { events } = parseSSE(`${body}\n\n`);
      const error = events.find((x) => x.error);
      if (res.ok && !error) {
        const chunks = events.map(readChunk);
        const text = chunks.map((c) => c.text).join('');
        if (text && chunks.some((c) => c.finishReason)) return { text, model };
        last = `${model}: empty`;
        continue;
      }
      const e = classifyGeminiError(error ? Number(error.error.code) : res.status, error ? JSON.stringify(error) : body);
      last = `${model} (${sharp}${code ? ', code' : ''}): ${e.kind} ${e.message.slice(0, 160)}`;
      console.log(`    ${last}`);
      if (/^(overloaded|server|rate)$/.test(e.kind) && again-- > 0) { await new Promise((ok) => setTimeout(ok, e.retryAfterMs || 1500)); w--; continue; }
      if (e.kind !== 'bad_request') break;
    }
  }
  throw new Error(last);
}

const browser = await chromium.launch({ executablePath: findBrowser(), headless: true });
await mkdir(out, { recursive: true });
let first = 0, final = 0, asked = 0;
for (const [k, x] of EXERCISES.entries()) {
  if (only.length && !only.includes(k + 1)) continue;
  const page = await browser.newPage({ viewport: { width: 900, height: 300 }, deviceScaleFactor: 2 });
  await page.setContent(`<body style="font:20px/1.5 'Times New Roman';margin:40px;background:#fdfcf8"><b>Exercice 1.</b> ${x.sheet}`);
  const image = (await page.screenshot({ fullPage: true, type: 'jpeg', quality: 85 })).toString('base64');
  await page.close();
  const request = { lang: 'fr', uiLang: 'fr', course: x.course };
  try {
    const draft = await ask(SMART, buildPrompt(request), image);
    let answer = draft, how = 'not checked';
    const before = x.check(draft.text);
    if (!once) {
      const other = SMART.slice(0, 3).filter(([m]) => m !== draft.model).sort(([a]) => (a === 'gemini-4-hydrogen' ? -1 : 1));
      const reply = await ask(other, buildCheck({ ...request, draft: draft.text }), image).catch(() => ({ text: '' }));   // as in the app: the first answer stays
      const said = readCheck(reply.text);
      how = said.verdict || 'no verdict';
      if (said.verdict === 'different') {
        answer = await ask([['gemini-helium', 'xhigh'], ...SMART], buildDecision({ ...request, draft: draft.text, remarks: said.remarks }), image);
        await writeFile(`${out}/${k + 1}-remarks.md`, said.remarks);
      }
    }
    const after = x.check(answer.text);
    asked++; first += !before.length; final += !after.length;
    await writeFile(`${out}/${k + 1}-first.md`, draft.text);
    await writeFile(`${out}/${k + 1}.md`, answer.text);
    console.log(`${k + 1}. ${x.course || 'any'}: first ${before.length ? 'WRONG' : 'right'} (${draft.model}), check: ${how}, final ${after.length ? `WRONG, missing ${after.join(' ; ')}` : 'right'}`);
  } catch (e) { console.log(`${k + 1}. ${x.course || 'any'}: no answer (${e.message})`); }
}
await browser.close();
console.log(`\nRight at first: ${first}/${asked}. After the check: ${final}/${asked}. The answers are in ${out}/ (a different way to write a result can count as wrong: read them).`);
