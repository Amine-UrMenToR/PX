import test from 'node:test';
import assert from 'node:assert/strict';
import { buildPrompt, buildCheck, readCheck, buildDecision } from '../src/js/prompt.js';

test('the second look gets the answer, solves by itself, and has a reply the app can read', () => {
  const { system, user, compute } = buildCheck({ draft: 'Réponse : $x = 3$', photos: 2, course: 'proba' });
  assert.match(system, /Solve every question yourself, completely, before you look at the result/);
  assert.match(system, /CHECK: OK/);
  assert.match(system, /Probabilités et statistiques/);
  assert.match(user, /==========\nRéponse : \$x = 3\$\n==========/);
  assert.equal(compute, true);
  assert.equal(buildCheck({ draft: 'x', course: 'web' }).compute, false);
  assert.equal(buildCheck({ draft: 'x' }).compute, true);
});

test('what the second look said', () => {
  assert.deepEqual(readCheck('CHECK: OK'), { verdict: 'ok', remarks: '' });
  assert.deepEqual(readCheck('**CHECK: OK**\n'), { verdict: 'ok', remarks: '' });
  assert.deepEqual(readCheck('CHECK: DIFFERENT\n- Question 2: 0,3, not 0,2'), { verdict: 'different', remarks: '- Question 2: 0,3, not 0,2' });
  assert.deepEqual(readCheck('# CHECK : different\nQ1: 5'), { verdict: 'different', remarks: 'Q1: 5' });
  assert.equal(readCheck('I solved every question.\n\nCHECK: OK').verdict, 'ok');
  assert.equal(readCheck('I will reply CHECK: OK or CHECK: DIFFERENT.\nCHECK: DIFFERENT\nQ1: 5').remarks, 'Q1: 5');
  assert.deepEqual(readCheck('CHECK: OK\nWait, question 2.\nCHECK: DIFFERENT\nQ2: 7'), { verdict: 'different', remarks: 'Q2: 7' });
  assert.equal(readCheck('I will reply CHECK: OK or CHECK: DIFFERENT and the list.').verdict, '');
  assert.equal(readCheck('CHECK: OK, except question 2').verdict, '');
  // the list in the same line
  assert.deepEqual(readCheck('CHECK: DIFFERENT - Question 1: 0,3, not 0,2'), { verdict: 'different', remarks: 'Question 1: 0,3, not 0,2' });
  assert.equal(readCheck('CHECK: OK. Every result is right.').verdict, 'ok');
  // nothing usable: neither "right" nor something to correct
  for (const s of ['', 'The answer looks fine.', 'CHECK: DIFFERENT', 'CHECK:']) assert.equal(readCheck(s).verdict, '', s);
});

test('a disagreement is settled with the instructions of the first answer and both views', () => {
  const request = { mode: 'auto', lang: 'fr', uiLang: 'fr', photos: 1, course: 'ro' };
  const first = buildPrompt(request);
  const last = buildDecision({ ...request, draft: 'DRAFT', remarks: 'REMARKS' });
  assert.equal(last.system, first.system);
  assert.ok(last.user.startsWith(first.user));
  assert.match(last.user, /Either of them may be wrong[\s\S]*DRAFT[\s\S]*REMARKS[\s\S]*Never mention/);
  assert.equal(last.compute, true);
});

test('a transcription or a description has nothing to check', () => {
  for (const mode of ['auto', 'solve', 'explain']) assert.equal(buildPrompt({ mode }).check, true);
  for (const mode of ['read', 'describe']) assert.equal(buildPrompt({ mode }).check, false);
});
