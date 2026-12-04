// The Claude voice holds at most 100 waiting lines. Code said by two voices is several lines per
// spoken part, so the reader must count lines, not parts.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ClaudeReader } from '../src/js/voice.js';
import { spokenParts } from '../src/js/speechmath.js';

function mockTts() {
  const states = new Set(), starts = new Set();
  const m = { queue: [], heard: [], most: 0 };
  const take = (lines) => {
    if (m.queue.length + lines.length > 100) return Promise.reject({ code: 'too_many_lines' });
    m.queue.push(...lines);
    m.most = Math.max(m.most, m.queue.length);
    return new Promise(() => {});
  };
  m.tts = {
    speak: (lines) => { m.queue = []; states.forEach((f) => f({ state: 'speaking' })); return take(lines); },
    add: take,
    stop: async () => {}, pause: async () => {}, resume: async () => {}, setRate: async () => {},
    onState: (f) => states.add(f), onLine: (f) => starts.add(f),
  };
  // the voice says the next line: it leaves the waiting list
  m.sayNext = () => {
    const line = m.queue.shift();
    if (!line) return false;
    m.heard.push(line);
    starts.forEach((f) => f({ id: line.id }));
    return true;
  };
  return m;
}

test('the Claude voice never gets more than 100 waiting lines, and every line is said once, in order', () => {
  const m = mockTts();
  const reader = new ClaudeReader(m.tts);
  const code = Array.from({ length: 60 }, (_, i) =>
    `    document.getElementById("champ${i}").style.backgroundColor = "lightblue"; // couleur du champ`).join('\n');
  const items = spokenParts('```javascript\n' + code + '\n```', 'fr', { dictation: true, codeVoice: 'mixed' })
    .map((p, i) => ({ id: `c${i + 1}`, lang: 'fr', ...p }));
  assert.ok(items.reduce((n, it) => n + ClaudeReader.lineCount(it), 0) > 300, 'many more lines than the platform holds');
  reader.begin();
  for (const it of items) reader.push(it);
  while (m.sayNext()) { /* the reading goes on */ }
  assert.ok(m.most <= 100, `at most ${m.most} lines waiting`);
  // (the « Code en minuscules… » intro has no other voice: one line)
  const said = items.flatMap((it) => it.segments || [{ text: it.text, lang: it.lang }]);
  assert.deepEqual(m.heard.map((l) => l.text), said.map((s) => s.text));
  assert.deepEqual(m.heard.map((l) => l.language), said.map((s) => s.lang));
});
