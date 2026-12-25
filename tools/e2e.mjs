// End-to-end checks in a real Chrome at iPhone size, for both builds:
//   dist/index.html (Gemini) with Google's API simulated, and
//   artifact/snap-aloud.html (Claude) with claude.ai's window.claude simulated.
// A fake speech engine records every sentence the app asks to be spoken.
// Usage: npm run build && npm run e2e      Screenshots go to test-output/.

import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { startServer } from './serve.mjs';
import { findBrowser } from './icons.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'test-output');
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };

const FAKE_SPEECH = `(() => {
  const spoken = [];
  window.__spoken = spoken;
  class FakeUtterance {
    constructor(text) { this.text = text; this.lang = ''; this.voice = null; this.rate = 1; this.pitch = 1; this.volume = 1; }
  }
  const synth = {
    speaking: false, pending: false, paused: false, queue: [], current: null,
    getVoices() {
      return [
        { name: 'Thomas', lang: 'fr-FR', voiceURI: 'thomas', localService: true, default: false },
        { name: 'Amélie', lang: 'fr-CA', voiceURI: 'amelie', localService: true, default: false },
        { name: 'Samantha', lang: 'en-US', voiceURI: 'samantha', localService: true, default: true },
        { name: 'Zarvox', lang: 'en-US', voiceURI: 'zarvox', localService: true, default: false },
      ];
    },
    speak(u) { this.queue.push(u); if (!this.current) this._next(); },
    _next() {
      const u = this.queue.shift();
      if (!u) { this.current = null; this.speaking = false; return; }
      this.current = u; this.speaking = true;
      setTimeout(() => {
        if (this.current !== u) return;
        spoken.push({ text: u.text, lang: u.lang, voice: u.voice && u.voice.name, rate: u.rate, volume: u.volume });
        if (u.onstart) u.onstart({});
        setTimeout(() => { if (this.current !== u) return; if (u.onend) u.onend({}); this._next(); }, 25);
      }, 10);
    },
    cancel() {
      const u = this.current; this.queue = []; this.current = null; this.speaking = false;
      if (u && u.onerror) u.onerror({ error: 'interrupted' });
    },
    pause() { this.paused = true; }, resume() { this.paused = false; },
    addEventListener() {}, removeEventListener() {},
  };
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  window.SpeechSynthesisUtterance = FakeUtterance;
})();`;

// Like Safari on iPhone: speak() is silently ignored until one call happens during a tap.
const STRICT_GESTURE = `(() => {
  window.__inGesture = false;
  window.addEventListener('click', () => { window.__inGesture = true; setTimeout(() => { window.__inGesture = false; }, 0); }, true);
  const synth = window.speechSynthesis;
  const speak = synth.speak.bind(synth);
  let unlocked = false;
  window.__dropped = 0;
  synth.speak = (u) => {
    if (!unlocked) {
      if (!window.__inGesture) { window.__dropped++; return; }
      unlocked = true;
    }
    speak(u);
  };
})();`;

const sse = (...texts) => texts.map((t, i) => `data: ${JSON.stringify({
  candidates: [{ content: { role: 'model', parts: [{ text: t }] }, ...(i === texts.length - 1 ? { finishReason: 'STOP' } : {}) }],
})}\r\n\r\n`).join('');

const ANSWER_FR = ['On factorise : $(x-1)(x-3) = 0$. ', 'Donc les solutions sont $x = 1$ et $x = 3$.\n\n', '$$\\Delta = b^2 - 4ac = 4$$\n', 'Fin de la réponse.'];
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type,x-goog-api-key', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS' };

/** Simulates the Gemini API. `script` is a list of responses, used in order. */
async function routeGemini(page, script) {
  const calls = [];
  await page.unroute('https://generativelanguage.googleapis.com/**').catch(() => {});
  await page.route('https://generativelanguage.googleapis.com/**', async (route) => {
    const req = route.request();
    if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: CORS });
    let body = null;
    try { body = JSON.parse(req.postData() || 'null'); } catch { /* GET */ }
    calls.push({ url: req.url(), headers: req.headers(), body });
    const r = script[Math.min(calls.length - 1, script.length - 1)];
    await route.fulfill({
      status: r.status || 200,
      headers: { ...CORS, 'Content-Type': r.status && r.status !== 200 ? 'application/json' : 'text/event-stream' },
      body: r.body,
    });
  });
  return calls;
}

async function takePhoto(page, png, button = '#shutterBtn') {
  const [chooser] = await Promise.all([page.waitForEvent('filechooser'), page.click(button)]);
  await chooser.setFiles({ name: 'photo.png', mimeType: 'image/png', buffer: png });
}

const noHorizontalScroll = (page) => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);

async function checkGeminiBuild(browser, photo) {
  const errors = [];
  const ctx = await browser.newContext({ ...PHONE, locale: 'fr-FR', colorScheme: 'light' });
  await ctx.addInitScript(FAKE_SPEECH);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error' && !/^Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('response', (r) => { const u = r.url(); if (r.status() >= 400 && !u.startsWith('https://generativelanguage.googleapis.com/') && !u.endsWith('/favicon.ico')) errors.push(`HTTP ${r.status()} ${u}`); });
  const server = await startServer({ dir: path.join(root, 'dist'), port: 0, host: '127.0.0.1' });
  const base = `http://127.0.0.1:${server.address().port}/`;
  await page.goto(base);

  // First view: French interface, example answer with rendered maths, key notice
  await page.waitForSelector('#answer .katex');
  assert.equal(await page.textContent('#shutterBtn span:last-child'), 'Prendre une photo');
  assert.ok(await page.isVisible('#notice'), 'key notice visible');
  assert.match(await page.textContent('#noticeText'), /clé Gemini/);
  assert.ok((await page.locator('#answer .katex').count()) >= 3, 'example maths rendered');
  assert.ok((await page.locator('#spoken li').count()) >= 3, 'example has spoken pieces');
  assert.ok(await noHorizontalScroll(page), 'no sideways scroll on the first view');
  await page.screenshot({ path: path.join(out, 'phone-fr-example-light.png') });

  // ▶ reads the example aloud, in French, maths spoken
  await page.click('#playBtn');
  await page.waitForFunction(() => window.__spoken.filter((s) => s.volume > 0).length >= 4);
  const exampleSaid = await page.evaluate(() => window.__spoken.filter((s) => s.volume > 0));
  assert.ok(exampleSaid.some((s) => /X au carré moins 4 X plus 3 égale 0/.test(s.text)), JSON.stringify(exampleSaid));
  assert.ok(exampleSaid.some((s) => /le tout sur 2/.test(s.text)), 'quadratic formula read "le tout sur 2"');
  assert.equal(exampleSaid[0].voice, 'Thomas', 'French voice chosen (fr-FR preferred)');
  await page.evaluate(() => document.getElementById('stopBtn').click());   // the fake voice may already be done

  // Add a key through Settings
  await page.click('#noticeBtn');
  await page.waitForSelector('#settingsDialog[open]');
  // Pasting the key and pressing Enter (Go on the iPhone keyboard) saves it and keeps the sheet open.
  await page.fill('#keyInput', ' “TEST-KEY-123”​');
  await page.press('#keyInput', 'Enter');
  assert.match(await page.textContent('#keyStatus'), /Enregistrée/);
  assert.ok(await page.evaluate(() => document.getElementById('settingsDialog').open), 'sheet stays open after Enter');
  assert.equal(await page.inputValue('#keyInput'), 'TEST-KEY-123', 'quotes and invisible characters removed');
  await page.screenshot({ path: path.join(out, 'phone-fr-settings.png') });
  await page.keyboard.press('Escape');
  assert.ok(await page.isHidden('#notice'), 'notice gone once a key is saved');

  // A photo → streamed answer → read aloud piece by piece
  let calls = await routeGemini(page, [{ body: sse(...ANSWER_FR) }]);
  await page.evaluate(() => { window.__spoken.length = 0; });
  await takePhoto(page, photo);
  await page.waitForFunction(() => /Réponse en/.test(document.getElementById('status').textContent));
  await page.waitForFunction(() => window.__spoken.filter((s) => s.volume > 0).length >= 3);
  const said = await page.evaluate(() => window.__spoken.filter((s) => s.volume > 0).map((s) => s.text));
  assert.ok(said.some((s) => /entre parenthèses X moins 1, fois entre parenthèses X moins 3, égale 0/.test(s)), said.join(' | '));
  assert.ok(said.some((s) => /delta égale B au carré moins 4 A C égale 4/.test(s)), said.join(' | '));
  assert.ok(!said.some((s) => /[\\$]/.test(s)), 'no LaTeX reaches the voice');
  // Read to the end → "Je relis." and the whole answer once more (Settings › Relire à la fin: Une fois)
  const heardFr = () => page.evaluate(() => window.__spoken.filter((s) => s.volume > 0).map((s) => s.text));
  await page.waitForFunction(() => {
    const t = window.__spoken.filter((s) => s.volume > 0).map((s) => s.text);
    const at = t.indexOf('Je relis.');
    return at > 0 && t.slice(at + 1).some((s) => /delta égale/.test(s));
  }, null, { timeout: 20000 });
  await page.waitForTimeout(3500);
  assert.equal((await heardFr()).filter((s) => s === 'Je relis.').length, 1, 'read again exactly once');
  assert.equal(calls.length, 1);
  assert.match(calls[0].url, /gemini-helium:streamGenerateContent\?alt=sse/);
  assert.equal(calls[0].headers['x-goog-api-key'], 'TEST-KEY-123');
  const part = calls[0].body.contents[0].parts[0];
  assert.equal(part.inlineData.mimeType, 'image/jpeg');
  assert.ok(part.inlineData.data.length > 1000, 'photo sent as JPEG base64');
  assert.match(calls[0].body.systemInstruction.parts[0].text, /LaTeX/);
  assert.ok((await page.locator('#answer .katex').count()) >= 3, 'answer maths rendered');
  assert.equal(await page.getAttribute('#thumbImg', 'src').then((s) => s.startsWith('blob:')), true, 'photo thumbnail shown');
  assert.ok(await noHorizontalScroll(page));
  await page.screenshot({ path: path.join(out, 'phone-fr-answer-light.png') });
  await page.click('#tabSpoken');
  await page.screenshot({ path: path.join(out, 'phone-fr-spoken-light.png') });
  await page.click('#tabAnswer');

  // A course chosen before the photo: 14 in the list, its rules go with the photo, and it is remembered
  assert.equal(await page.locator('#courseSelect optgroup').count(), 2);
  assert.equal(await page.locator('#courseSelect optgroup option').count(), 14);
  assert.doesNotMatch(calls[0].body.systemInstruction.parts[0].text, /The photo comes from the course/);
  await page.selectOption('#courseSelect', 'proba');
  calls = await routeGemini(page, [{ body: sse(...ANSWER_FR) }]);
  await takePhoto(page, photo);
  await page.waitForFunction(() => document.querySelectorAll('#answer .katex').length >= 3, null, { timeout: 20000 });
  assert.match(calls[0].body.systemInstruction.parts[0].text, /The photo comes from the course "Probabilités et statistiques"/);
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('snapaloud.settings.v2')).course), 'proba');
  await page.screenshot({ path: path.join(out, 'phone-fr-course.png') });
  await page.selectOption('#courseSelect', '');

  // Wrong key → clear message, no retry button
  calls = await routeGemini(page, [{ status: 400, body: JSON.stringify({ error: { code: 400, status: 'INVALID_ARGUMENT', message: 'API key not valid. Please pass a valid API key.', details: [{ reason: 'API_KEY_INVALID' }] } }) }]);
  await takePhoto(page, photo);
  await page.waitForSelector('#error:not([hidden])');
  assert.match(await page.textContent('#errorText'), /Google a refusé cette clé/);
  assert.ok(await page.isHidden('#retryBtn'));
  await page.screenshot({ path: path.join(out, 'phone-fr-error.png') });

  // The strong models out of quota → Fast answers, and the app says so
  await page.click('#settingsBtn');
  await page.check('input[name="tier"][value="smart"]', { force: true });
  await page.keyboard.press('Escape');
  const usedUp = { status: 429, body: JSON.stringify({ error: { code: 429, status: 'RESOURCE_EXHAUSTED', message: 'Quota exceeded for metric: generate_content_free_tier_requests, limit: 20', details: [{ violations: [{ quotaId: 'GenerateRequestsPerDayPerProjectPerModel-FreeTier' }] }] } }) };
  calls = await routeGemini(page, [usedUp, usedUp, usedUp,
    { body: sse('Réponse courte.') },
  ]);
  await takePhoto(page, photo, '#libraryBtn');
  await page.waitForFunction(() => /Réponse en/.test(document.getElementById('status').textContent));
  assert.match(calls[0].url, /gemini-helium:/);
  assert.match(calls[3].url, /gemini-3\.5-flash-lite:/);
  assert.match(await page.textContent('#note'), /Gemini 3\.5 Flash-Lite a répondu/);

  // Raw HTML in an answer (e.g. text in the photo) must not create elements with the app's ids.
  calls = await routeGemini(page, [{ body: sse('Voici <button id="shutterBtn">piège</button> <p id="playBtn" class="x" onclick="alert(1)">texte</p> la fin.') }]);
  await takePhoto(page, photo);
  await page.waitForFunction(() => /Réponse en/.test(document.getElementById('status').textContent));
  assert.equal(await page.evaluate(() => document.querySelectorAll('#answer [id], #answer button, #answer [onclick]').length), 0, 'answer HTML is sanitized');
  assert.equal(await page.evaluate(() => document.querySelectorAll('#shutterBtn').length), 1);

  // Dark theme and a desktop window
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.screenshot({ path: path.join(out, 'phone-fr-answer-dark.png') });
  await page.setViewportSize({ width: 1280, height: 860 });
  assert.ok(await noHorizontalScroll(page));
  await page.screenshot({ path: path.join(out, 'desktop-dark.png') });

  // English interface on an English device
  const en = await browser.newContext({ ...PHONE, locale: 'en-US', colorScheme: 'light' });
  await en.addInitScript(FAKE_SPEECH);
  const p2 = await en.newPage();
  p2.on('pageerror', (e) => errors.push(String(e)));
  await p2.goto(base);
  await p2.waitForSelector('#answer .katex');
  assert.equal(await p2.textContent('#shutterBtn span:last-child'), 'Take a photo');
  await p2.click('#playBtn');
  await p2.waitForFunction(() => window.__spoken.filter((s) => s.volume > 0).length >= 2);
  const enSaid = await p2.evaluate(() => window.__spoken.filter((s) => s.volume > 0).map((s) => `${s.voice}: ${s.text}`));
  assert.ok(enSaid.some((s) => /^Samantha: Divide both sides by 2: X squared minus 4 X plus 3 equals 0/.test(s)), enSaid.join(' | '));
  await p2.screenshot({ path: path.join(out, 'phone-en-example-light.png') });
  await en.close();

  await ctx.close();
  server.close();
  return errors;
}

async function checkIphoneGestureRule(browser, photo) {
  const errors = [];
  const server = await startServer({ dir: path.join(root, 'dist'), port: 0, host: '127.0.0.1' });
  const base = `http://127.0.0.1:${server.address().port}/`;
  const open = async () => {
    const ctx = await browser.newContext({ ...PHONE, locale: 'en-US' });
    await ctx.addInitScript(FAKE_SPEECH);
    await ctx.addInitScript(STRICT_GESTURE);
    await ctx.addInitScript(`try { localStorage.setItem('snapaloud.geminiKey.v1', 'K'); } catch (e) {}`);
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(String(e)));
    await routeGemini(page, [{ body: sse('The answer is $x = 2$. ', 'That is all for this photo.') }]);
    await page.goto(base);
    await page.waitForSelector('#answer .katex');
    return { ctx, page };
  };
  const heard = (page) => page.evaluate(() => window.__spoken.filter((s) => s.volume > 0).map((s) => s.text));

  // 1. Photo taken with the shutter button: that tap unlocks speech, the answer is read with no extra tap.
  let { ctx, page } = await open();
  await takePhoto(page, photo);
  await page.waitForFunction(() => window.__spoken.some((s) => s.volume > 0 && /X equals 2/.test(s.text)), null, { timeout: 15000 });
  assert.ok((await heard(page)).some((t) => /X equals 2/.test(t)));
  assert.ok(await page.isHidden('#listenGate'), 'no "Tap to listen" needed after the shutter tap');
  await ctx.close();

  // 2. Photo arriving without any tap (e.g. iOS reloaded the page): Safari drops the speech,
  //    the watchdog notices, "Tap to listen" appears, and one tap starts the reading.
  ({ ctx, page } = await open());
  await page.setInputFiles('#cameraInput', { name: 'photo.png', mimeType: 'image/png', buffer: photo });
  await page.waitForSelector('#listenGate:not([hidden])', { timeout: 15000 });
  assert.ok(await page.evaluate(() => window.__dropped) >= 1, 'speech was dropped like on iPhone');
  assert.equal((await heard(page)).length, 0);
  await page.screenshot({ path: path.join(out, 'phone-tap-to-listen.png') });
  await page.click('#listenBtn');
  await page.waitForFunction(() => window.__spoken.some((s) => s.volume > 0 && /X equals 2/.test(s.text)), null, { timeout: 15000 });
  assert.ok((await heard(page))[0].includes('X equals 2'), 'reading restarts from the first sentence');
  assert.ok(await page.isHidden('#listenGate'));
  await ctx.close();

  // 3. On a phone, nothing is read automatically (it could come out of the loudspeaker);
  //    the answer waits on screen until the person taps ▶.
  const phoneUA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Mobile/15E148 Safari/604.1';
  const phoneCtx = await browser.newContext({ ...PHONE, locale: 'en-US', userAgent: phoneUA });
  await phoneCtx.addInitScript(FAKE_SPEECH);
  await phoneCtx.addInitScript(STRICT_GESTURE);
  await phoneCtx.addInitScript(`try { localStorage.setItem('snapaloud.geminiKey.v1', 'K'); } catch (e) {}`);
  const phone = await phoneCtx.newPage();
  phone.on('pageerror', (e) => errors.push(String(e)));
  await routeGemini(phone, [{ body: sse('The answer is $x = 2$. ', 'That is all for this photo.') }]);
  await phone.goto(base);
  await phone.waitForSelector('#answer .katex');
  await takePhoto(phone, photo);
  await phone.waitForFunction(() => /Answered in/.test(document.getElementById('status').textContent));
  await phone.waitForTimeout(1500);
  assert.equal((await heard(phone)).length, 0, 'nothing read automatically on a phone');
  assert.ok(await phone.isHidden('#listenGate'));
  await phone.click('#playBtn');
  await phone.waitForFunction(() => window.__spoken.some((s) => s.volume > 0 && /X equals 2/.test(s.text)), null, { timeout: 15000 });
  await phoneCtx.close();
  server.close();
  return errors;
}

async function checkClaudeBuild(browser, photo, { withTts }) {
  const errors = [];
  const skeleton = '<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover">' +
    '<style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui}img{max-width:100%}[hidden]{display:none!important}</style></head><body>';
  const content = await readFile(path.join(root, 'artifact/snap-aloud.html'), 'utf8');
  await writeFile(path.join(out, 'artifact-host.html'), `${skeleton}${content}</body></html>`);
  const ctx = await browser.newContext({ ...PHONE, locale: 'en-US', colorScheme: 'light' });
  await ctx.addInitScript(FAKE_SPEECH);
  await ctx.addInitScript(`(() => {
    window.__claudeCalls = [];
    window.__ttsLines = [];
    const sample = async (input, opts) => {
      window.__claudeCalls.push({ input, modelTier: opts.modelTier, images: opts.images && opts.images.length, imageType: opts.images && opts.images[0] && opts.images[0].type, cache: opts.cache });
      const parts = ['The photo shows the equation $x^2 = 4$. ', 'So $x = \\\\pm 2$, which means two solutions.'];
      let text = '';
      for (const p of parts) { await new Promise((r) => setTimeout(r, 40)); text += p; opts.onText && opts.onText({ text, delta: p }); }
      return { text, truncated: false, modelTierApplied: opts.modelTier };
    };
    sample.limits = async () => ({ maxPromptBytes: 262144, images: { maxCount: 5, maxInputBytes: 20000000, mediaTypes: ['image/jpeg', 'image/png'] } });
    sample.json = async () => ({});
    let tts = null;
    if (${withTts}) {
      const states = new Set(), lines = new Set();
      const fire = (state, reason) => states.forEach((f) => f({ state, reason }));
      const play = async (arr) => {
        fire('speaking');
        for (const l of arr) { window.__ttsLines.push(l.text); lines.forEach((f) => f({ line: 0, id: l.id })); await new Promise((r) => setTimeout(r, 15)); }
        fire('idle', 'completed');
        return { playedMs: 100 };
      };
      const norm = (w) => (typeof w === 'string' ? [{ text: w }] : w);
      tts = {
        speak: (w) => play(norm(w)), add: (w) => play(norm(w)),
        stop: async () => fire('idle', 'stopped'), pause: async () => fire('paused'), resume: async () => fire('speaking'),
        setRate: async () => {}, onState: (f) => { states.add(f); return () => states.delete(f); },
        onLine: (f) => { lines.add(f); return () => lines.delete(f); }, active: () => false, voices: async () => ['buttery'],
      };
    }
    window.claude = { use: async (name) => (name === 'sample' ? sample : name === 'tts' ? tts : null) };
  })();`);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error' && !/^Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('response', (r) => { const u = r.url(); if (r.status() >= 400 && !u.startsWith('https://generativelanguage.googleapis.com/') && !u.endsWith('/favicon.ico')) errors.push(`HTTP ${r.status()} ${u}`); });
  const server = await startServer({ dir: out, port: 0, host: '127.0.0.1' });
  await page.goto(`http://127.0.0.1:${server.address().port}/artifact-host.html`);
  await page.waitForFunction(() => document.getElementById('engineChip').dataset.state === 'claude');
  assert.match(await page.textContent('#engineLabel'), /Claude · Smart/);
  assert.ok(await page.isHidden('#notice'), 'no key needed on claude.ai');
  await page.click('#settingsBtn');
  assert.ok(await page.isHidden('#keyField'), 'no key field on claude.ai');
  assert.ok(await page.isVisible('#claudeField'));
  await page.keyboard.press('Escape');

  await takePhoto(page, photo);
  await page.waitForFunction(() => /Answered in/.test(document.getElementById('status').textContent));
  const call = await page.evaluate(() => window.__claudeCalls[0]);
  assert.equal(call.modelTier, 'default');
  assert.equal(call.images, 1);
  assert.equal(call.imageType, 'image/jpeg');
  assert.equal(call.cache, false);
  assert.match(call.input, /LaTeX/);
  assert.ok((await page.locator('#answer .katex').count()) >= 2);
  if (withTts) {
    await page.waitForFunction(() => window.__ttsLines.length >= 2);
    const lines = await page.evaluate(() => window.__ttsLines);
    assert.ok(lines.some((l) => /X squared equals 4/.test(l)), lines.join(' | '));
    assert.ok(lines.some((l) => /X equals plus or minus 2/.test(l)), lines.join(' | '));
  } else {
    await page.waitForFunction(() => window.__spoken.filter((s) => s.volume > 0).length >= 2);
    const said = await page.evaluate(() => window.__spoken.filter((s) => s.volume > 0).map((s) => s.text));
    assert.ok(said.some((s) => /X squared equals 4/.test(s)), said.join(' | '));
  }
  await page.screenshot({ path: path.join(out, `claude-${withTts ? 'tts' : 'device'}-answer.png`) });
  await ctx.close();
  server.close();
  return errors;
}

async function main() {
  await mkdir(out, { recursive: true });
  const browser = await chromium.launch({ executablePath: findBrowser(), headless: true });
  // A real photo-like image: a screenshot of some maths
  const shotPage = await browser.newPage({ viewport: { width: 900, height: 600 } });
  await shotPage.setContent('<body style="margin:0;background:#fffdf5;font:italic 64px Georgia;padding:80px">2x² − 8x + 6 = 0<br><small style="font-size:32px">Exercice 4</small></body>');
  const photo = await shotPage.screenshot({ type: 'png' });
  await shotPage.close();

  const results = [];
  for (const [name, fn] of [
    ['Gemini web app (French phone, then English)', () => checkGeminiBuild(browser, photo)],
    ['iPhone rule: speech only after a tap', () => checkIphoneGestureRule(browser, photo)],
    ['claude.ai page, device voice', () => checkClaudeBuild(browser, photo, { withTts: false })],
    ['claude.ai page, Claude voice', () => checkClaudeBuild(browser, photo, { withTts: true })],
  ]) {
    try {
      const errors = await fn();
      assert.deepEqual(errors, [], `page errors: ${errors.join('\n')}`);
      results.push(`PASS  ${name}`);
    } catch (e) {
      results.push(`FAIL  ${name}\n      ${String(e && e.stack || e).split('\n').slice(0, 6).join('\n      ')}`);
    }
  }
  await browser.close();
  console.log(results.join('\n'));
  if (results.some((r) => r.startsWith('FAIL'))) process.exit(1);
}

main().catch((e) => { console.error(e); process.exit(1); });
