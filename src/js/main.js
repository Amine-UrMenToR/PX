// Snap Aloud — take a photo, an AI answers, the answer is read aloud (maths included).
// Runs two ways: on claude.ai (asks Claude, no key) or on any web host (asks Gemini with the
// person's own free key).

import { translate, uiLanguage } from './i18n.js';
import { detectLang, detectLangSure } from './lang-detect.js';
import { SpeechChunker } from './chunker.js';
import { toSpeakable, spokenParts, tableReader, topicsOf } from './speechmath.js';
import { renderMarkdown } from './markdown.js';
import { wireCards, showStep, fullCard, stepForPiece } from './uml-view.js';
import { prepareImage, blobToBase64 } from './image.js';
import { COURSES, SEMESTERS, courseById } from './courses.js';
import { buildPrompt, singleMessage } from './prompt.js';
import { askGemini, checkGeminiKey, cleanKey, GEMINI_TIERS } from './gemini.js';
import { onArtifactHost, connectClaude, askClaude } from './claude.js';
import { DeviceReader, ClaudeReader, voicesFor } from './voice.js';
import { loadSettings, saveSettings, loadKey, saveKey } from './settings.js';
import { EXAMPLE, examplePhoto } from './example.js';

const $ = (id) => document.getElementById(id);
const RATES = [0.8, 1, 1.2, 1.5];
const MODES = ['auto', 'read', 'solve', 'explain', 'describe', 'ask'];

const S = {
  settings: loadSettings(),
  key: loadKey(),
  engine: 'starting',        // gemini | claude | blocked | starting
  claude: null,
  ready: Promise.resolve(),
  ui: 'en',
  isExample: true,
  text: '',
  answerLang: 'en',
  chunks: [],
  photo: null,               // {blob, base64, url}
  controller: null,
  busy: false,
  timer: 0,
  statusKey: '',
  statusVars: {},
  claudeVoiceBroken: false,
  gen: 0,                    // bumped by each new request or Cancel: older requests then keep quiet
  blockKey: '',              // why Claude can't be used in this view, after a permanent error
  speechOff: false,          // the viewer turned reading aloud off for this page
  wakeLock: null,
  wakePending: false,
};
// Claude errors that will happen again on every photo in this view.
const PERMANENT_CLAUDE = ['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed', 'images_unavailable'];
const t = (key, vars) => translate(S.ui, key, vars);

const device = new DeviceReader();
let claudeReader = null;
let reader = device;

/* ─────────────────────────── language & labels ─────────────────────────── */

function applyLanguage() {
  S.ui = uiLanguage(S.settings.lang);
  document.documentElement.lang = S.ui;
  for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
  for (const el of document.querySelectorAll('[data-i18n-aria]')) el.setAttribute('aria-label', t(el.dataset.i18nAria));
  for (const el of document.querySelectorAll('[data-i18n-placeholder]')) el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
  for (const b of $('modes').querySelectorAll('[data-mode]')) b.textContent = t('modes.' + b.dataset.mode);
  $('modes').setAttribute('aria-label', t('modesLabel'));
  fillCourses();
  updateEngineChip();
  updateNotice();
  refreshStatus();
  updateTransport();
  if (!$('error').hidden && S.lastError) showError(S.lastError);
  if (S.isExample && !S.busy) showExample();
}

/** "All subjects", then the courses of each semester, named in the language of the interface. */
function fillCourses() {
  const sel = $('courseSelect');
  sel.textContent = '';
  sel.append(new Option(t('anyCourse'), ''));
  for (const semester of SEMESTERS) {
    const group = document.createElement('optgroup');
    group.label = semester;
    for (const c of COURSES.filter((x) => x.semester === semester)) group.append(new Option(S.ui === 'fr' ? c.fr : c.en, c.id));
    sel.append(group);
  }
  sel.value = courseById(S.settings.course) ? S.settings.course : '';
}

function updateEngineChip() {
  const name = S.engine === 'claude' ? t('engineClaude') : S.engine === 'gemini' ? t('engineGemini') : '…';
  $('engineLabel').textContent = S.engine === 'starting' || S.engine === 'blocked' ? name : `${name} · ${t(S.settings.tier)}`;
  $('engineChip').dataset.state = S.engine;
}

function updateNotice() {
  let text = '', button = '';
  if (S.engine === 'gemini' && !S.key) { text = t('needKey'); button = t('addKey'); }
  else if (S.engine === 'starting' && onArtifactHost()) text = t('waitingClaude');
  else if (S.engine === 'blocked') text = S.blockKey ? t(S.blockKey) : (S.claude === null ? t('hostBlocked') : t('claudeUnavailable'));
  else if (S.engine === 'claude' && S.claude && S.claude.images === false) text = t('claudeNoImages');
  $('notice').hidden = !text;
  $('noticeText').textContent = text;
  $('noticeBtn').hidden = !button;
  $('noticeBtn').textContent = button;
}

function setStatus(key, vars = {}) {
  S.statusKey = key;
  S.statusVars = vars;
  refreshStatus();
}

function refreshStatus() {
  if (!S.statusKey) { $('status').textContent = ''; return; }
  const vars = { ...S.statusVars };
  if (typeof vars.seconds === 'number') {
    vars.s = vars.seconds.toLocaleString(S.ui === 'fr' ? 'fr-FR' : 'en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }
  let text = t(S.statusKey, vars);
  if (vars.model) text += ` · ${prettyModel(vars.model)}`;
  $('status').textContent = text;
}

/** "gemini-3.5-flash-lite" → "Gemini 3.5 Flash-Lite" */
function prettyModel(id) {
  const m = /^gemini-([\d.]+)-(.+)$/.exec(id || '');
  if (!m) return /^gemini-[a-z]+$/.test(id) ? `Gemini ${id[7].toUpperCase()}${id.slice(8)}` : id;
  return `Gemini ${m[1]} ${m[2].split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('-')}`;
}

/* ─────────────────────────────── the answer ─────────────────────────────── */

let renderTimer = 0;
function scheduleRender() {
  if (renderTimer) return;
  renderTimer = setTimeout(() => { renderTimer = 0; renderNow(); }, 90);
}
function renderNow() {
  clearTimeout(renderTimer);
  renderTimer = 0;
  const el = $('answer');
  el.lang = S.answerLang;
  const steps = [...el.querySelectorAll('.uml-card[data-step]')].map((card) => [card.dataset.source, Number(card.dataset.step)]);
  el.innerHTML = renderMarkdown(S.text, { lang: S.answerLang, arriving: S.busy });
  const cards = [...el.querySelectorAll('.uml-card[data-step]')];
  steps.forEach(([source, step], k) => { if (step >= 0 && cards[k] && cards[k].dataset.source === source) showStep(cards[k], step); });
}

/** A UML drawing follows the voice, step by step, and is shown whole again after. */
let followedCard = null;
function followDrawing(id) {
  const now = S.chunks.find((c) => c.id === id);
  if (!now) return;
  for (const card of $('answer').querySelectorAll('.uml-card[data-step]')) {
    const source = card.dataset.source.trim();
    if (now.md === source) { followedCard = source; showStep(card, stepForPiece(S.chunks.filter((c) => c.md === source).map((c) => c.id), id, card)); }
    else if (followedCard === source) { followedCard = null; showStep(card, -1); }
  }
}

/** The drawing on the whole screen. */
function enlarge(card) {
  const big = fullCard(card.dataset.source, card.dataset.lang, Number(card.dataset.step));
  if (!big) return;
  const d = document.createElement('dialog');
  d.className = 'uml-dialog';
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = '✕';
  close.setAttribute('aria-label', card.dataset.lang === 'fr' ? 'Fermer' : 'Close');
  close.addEventListener('click', () => d.close());
  big.querySelector('.uml-nav').append(close);
  d.append(big);
  wireCards(d);
  d.addEventListener('close', () => d.remove());
  document.body.append(d);
  if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
}

function clearSpoken() {
  $('spoken').textContent = '';
  S.chunks = [];
}

function addSpoken(item) {
  S.chunks.push(item);
  const li = document.createElement('li');
  li.dataset.id = item.id;
  li.lang = item.lang;
  li.textContent = item.text;
  $('spoken').append(li);
}

/** How an answer is read: dictation, logic words, the voice of code words. */
function spokenOptions(md) {
  const codeVoice = ['mixed', 'answer', 'english'].includes(S.settings.codeVoice) ? S.settings.codeVoice : 'mixed';
  return { dictation: S.settings.dictation, ...topicsOf(md, S.settings.course), codeVoice };
}

/** Splits a complete Markdown answer into spoken pieces. */
function toItems(md, lang, prefix) {
  const options = spokenOptions(md);
  const chunker = new SpeechChunker({ tables: true, prose: options.prose });
  const pieces = chunker.push(md).concat(chunker.flush());
  const items = [];
  const row = tableReader();
  for (const p of pieces) {
    for (const { text, slow, pause, segments } of spokenParts(row(p, lang, options), lang, options)) {
      items.push({ id: `${prefix}${items.length + 1}`, md: p, text, lang, slow, pause, ...(segments ? { segments } : {}) });
    }
  }
  return items;
}

function setPhoto(url) {
  if (S.photo && S.photo.url && S.photo.url !== url && S.photo.url.startsWith('blob:')) URL.revokeObjectURL(S.photo.url);
  $('thumbImg').src = url;
  $('thumbImg').alt = t('photoAlt');
}

function showExample() {
  S.isExample = true;
  S.answerLang = S.ui;
  S.text = EXAMPLE[S.ui];
  $('cardEyebrow').textContent = t('exampleEyebrow');
  $('thumbImg').src = examplePhoto();
  $('thumbImg').alt = '';
  renderNow();
  clearSpoken();
  for (const item of toItems(S.text, S.ui, 'x')) addSpoken(item);
  reader.load(S.chunks);
  hideError();
  $('note').hidden = true;
  setStatus('exampleStatus');
  updateTransport();
}

/* ───────────────────────────── reading aloud ───────────────────────────── */

function chooseReader() {
  const want = claudeReader && S.settings.claudeVoice && !S.claudeVoiceBroken ? claudeReader : device;
  if (want !== reader) {
    reader.stop();
    reader = want;
    if (S.chunks.length) reader.load(S.chunks);
  }
  reader.setRate(S.settings.rate);
  reader.setAutoplay(S.settings.autoRead);
  reader.setPrefs({ fr: S.settings.voiceFr, en: S.settings.voiceEn });
}

/** How many more times a finished answer is read again: "once" → 1, "loop" → until ■. */
function repeatCount() {
  return S.settings.repeat === 'loop' ? Infinity : S.settings.repeat === 'off' ? 0 : 1;
}

/** The answer has been read to the end: read it all again, after a pause and a short cue. */
function maybeRepeat() {
  clearTimeout(S.repeatTimer);
  if (S.busy) { S.repeatWhenDone = true; return; }
  if (!(S.repeatsLeft > 0) || S.speechOff || !S.chunks.length) return;
  S.repeatsLeft--;
  const gen = S.gen;
  const lang = S.answerLang || S.ui;
  S.repeatTimer = setTimeout(() => {
    if (gen !== S.gen || reader.state !== 'idle' || reader.halted) return;
    reader.repeat({ id: 'cue', md: '', text: translate(lang, 'repeatCue'), lang });
  }, 1500);
}

function onReaderEvent(ev) {
  if (ev.voices) fillVoiceLists();
  if (ev.kind !== reader.kind) return;
  if (ev.finished) maybeRepeat();
  if (reader === claudeReader) {
    if (ev.disabled) {
      // The viewer turned reading aloud off: keep the text on screen, never say it another way.
      S.speechOff = true;
      S.claudeVoiceBroken = true;
      showNote(t('claudeVoiceOff'));
      updateTransport();
      syncWakeLock();
      return;
    }
    if (ev.fallback) {
      // The Claude voice isn't available here: continue with the device voice from where it was.
      S.claudeVoiceBroken = true;
      const from = Math.max(0, S.chunks.findIndex((x) => x.id === ev.resumeId));
      chooseReader();
      device.load(S.chunks);
      device.index = from;
      device.play();
      return;
    }
    if (ev.error) showNote(t('claudeVoiceError'));
  }
  $('listenGate').hidden = ev.state !== 'blocked';
  for (const li of $('spoken').querySelectorAll('li.now')) li.classList.remove('now');
  if (ev.id) {
    followDrawing(ev.id);
    const li = $('spoken').querySelector(`li[data-id="${CSS.escape(ev.id)}"]`);
    if (li) {
      li.classList.add('now');
      if (!$('spoken').hidden) li.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }
  updateTransport();
  syncWakeLock();
}

/* A screen that auto-locks would stop a long answer mid-way (the page is suspended). */
async function holdScreen() {
  if (S.wakeLock || S.wakePending || !('wakeLock' in navigator) || document.hidden) return;
  S.wakePending = true;
  try {
    const lock = await navigator.wakeLock.request('screen');
    S.wakeLock = lock;
    lock.addEventListener('release', () => { if (S.wakeLock === lock) S.wakeLock = null; });
    if (!(reader.state === 'playing' || S.busy)) releaseScreen();
  } catch {
    /* not allowed right now (no recent tap, low power…): fine */
  } finally {
    S.wakePending = false;
  }
}

function releaseScreen() {
  const lock = S.wakeLock;
  S.wakeLock = null;
  if (lock) lock.release().catch(() => {});
}

function syncWakeLock() {
  if (reader.state === 'playing' || S.busy) holdScreen(); else releaseScreen();
}

function updateTransport() {
  const playing = reader.state === 'playing';
  const has = S.chunks.length > 0;
  const play = $('playBtn');
  play.disabled = !has || !reader.available || S.speechOff;
  play.setAttribute('aria-label', playing ? t('pause') : t('play'));
  play.dataset.state = playing ? 'playing' : 'idle';
  $('stopBtn').disabled = reader.state === 'idle';
  $('replayBtn').disabled = !has || !reader.available || S.speechOff;
  $('rateBtn').textContent = `${S.settings.rate}×`;
  $('bars').classList.toggle('on', playing);
  $('card').classList.toggle('speaking', playing);
}

/* ─────────────────────────────── the photo ─────────────────────────────── */

async function runPhoto(file) {
  const gen = ++S.gen;
  cancelRequest();
  reader.begin();
  S.isExample = false;
  S.text = '';
  clearSpoken();
  renderNow();
  hideError();
  $('note').hidden = true;
  $('cardEyebrow').textContent = t('answerEyebrow');
  setBusy(true);
  setStatus('preparing');
  let prepared;
  try {
    prepared = await prepareImage(file, { maxEdge: S.engine === 'claude' ? 1600 : 2048 });
  } catch {
    if (gen !== S.gen) return;
    setBusy(false);
    setStatus('');
    showError({ kind: 'photo' });
    return;
  }
  if (gen !== S.gen) return;                 // cancelled, or a newer photo arrived meanwhile
  const url = URL.createObjectURL(prepared.blob);
  setPhoto(url);
  S.photo = { blob: prepared.blob, base64: null, url };
  await ask();
}

async function ask() {
  const photo = S.photo;
  if (!photo) return;
  const gen = ++S.gen;
  cancelRequest();
  const ctl = new AbortController();
  S.controller = ctl;
  clearTimeout(S.repeatTimer);
  S.repeatWhenDone = false;
  S.repeatsLeft = repeatCount();
  reader.begin();
  S.text = '';
  clearSpoken();
  renderNow();
  hideError();
  $('note').hidden = true;
  setBusy(true);
  updateNotice();
  setStatus('connecting');
  await S.ready;
  if (ctl.signal.aborted || gen !== S.gen) return;

  const asking = S.settings.mode === 'ask';
  const { system, user, lang: decided } = buildPrompt({
    mode: asking ? 'auto' : S.settings.mode,
    question: asking ? $('question').value : '',
    lang: S.settings.lang,
    uiLang: S.ui,
    course: S.settings.course,
  });
  // the language of the answer when it is known already: chosen in Settings, or by the course
  const fixed = decided === 'auto' ? null : decided;
  const chunker = new SpeechChunker({ tables: true, prose: spokenOptions('').prose });
  let lang = fixed;
  let sure = !!fixed;          // decided from clear evidence (or fixed in Settings)
  let switched = false;
  let held = [];
  let count = 0;
  const row = tableReader();
  const started = performance.now();
  S.answerLang = fixed || S.ui;

  const emit = (pieces, final) => {
    if (!lang) {
      // Wait until the answer's own words say which language it is: guessing from too little
      // text fell back to the phone's language and read French with an English voice.
      held.push(...pieces);
      const clear = detectLangSure(S.text);
      if (!clear && S.text.length < 600 && !final) return;
      lang = clear || detectLang(S.text, S.ui);
      sure = !!clear;
      S.answerLang = lang;
      pieces = held;
      held = [];
    } else if (!sure && !switched) {
      // Decided on thin evidence (an answer that starts with code): follow the prose once it is clear.
      const clear = detectLangSure(S.text);
      if (clear) {
        sure = true;
        if (clear !== lang) { lang = clear; switched = true; S.answerLang = lang; }
      }
    }
    const options = spokenOptions(S.text);
    for (const md of pieces) {
      for (const { text, slow, pause, segments } of spokenParts(row(md, lang, options), lang, options)) {
        const item = { id: `c${++count}`, md, text, lang, slow, pause, ...(segments ? { segments } : {}) };
        addSpoken(item);
        reader.push(item);
      }
    }
    updateTransport();
  };

  // Cancel: what has arrived can still be listened to, up to its last word
  S.finish = () => { emit(chunker.flush(), true); reader.end(); };

  const tick = () => setStatus('thinking', { s: Math.round((performance.now() - started) / 1000) });
  tick();
  clearInterval(S.timer);
  S.timer = setInterval(tick, 1000);
  let first = true;
  const onText = (full, delta) => {
    if (ctl.signal.aborted || gen !== S.gen) return;
    if (first) { first = false; clearInterval(S.timer); setStatus('writing'); }
    S.text = full;
    scheduleRender();
    emit(chunker.push(delta), false);
  };

  try {
    let result;
    if (S.engine === 'claude') {
      result = await askClaude(S.claude.sample, {
        prompt: singleMessage({ system, user }), image: photo.blob, tier: S.settings.tier, signal: ctl.signal, onText,
      });
    } else if (S.engine === 'gemini') {
      if (!S.key) throw Object.assign(new Error('no key'), { kind: 'key_missing' });
      if (!photo.base64) photo.base64 = await blobToBase64(photo.blob);
      result = await askGemini({
        apiKey: S.key, tier: S.settings.tier, system, prompt: user, imageBase64: photo.base64, signal: ctl.signal, onText,
      });
    } else {
      throw Object.assign(new Error('unavailable'), { kind: 'unavailable' });
    }
    if (gen !== S.gen) return;
    if (result.text && result.text.length > S.text.length && result.text.startsWith(S.text)) {
      onText(result.text, result.text.slice(S.text.length));
    }
    emit(chunker.flush(), true);
    reader.end();
    const notes = [];
    // Say which model answered whenever it isn't the one chosen in Settings.
    const usual = GEMINI_TIERS[S.settings.tier] && GEMINI_TIERS[S.settings.tier].model;
    if (S.engine === 'gemini' && result.model && result.model !== usual) notes.push(t('fellBackTo', { model: prettyModel(result.model) }));
    if (result.finishReason === 'MAX_TOKENS') notes.push(t('truncated'));
    else if (result.finishReason && result.finishReason !== 'STOP') notes.push(t('interrupted'));
    showNote(notes.join(' '));
    setStatus('done', { seconds: (performance.now() - started) / 1000, model: result.model });
  } catch (e) {
    if (gen !== S.gen) return;               // a newer request (or Cancel) owns the screen now
    if (e && e.kind === 'refused') {
      // Claude withdrew what it had written: take it off the screen and stop reading it.
      reader.begin();
      reader.end();
      S.text = '';
      clearSpoken();
    } else {
      emit(chunker.flush(), true);
      reader.end();
    }
    if (e && e.name === 'AbortError') {
      setStatus('stopped');
    } else {
      setStatus('');
      if (e && e.partial && !S.text && e.kind !== 'refused') S.text = e.partial;
      if (S.engine === 'claude' && PERMANENT_CLAUDE.includes(e && e.kind)) {
        S.engine = 'blocked';
        S.blockKey = ERRORS[e.kind] || 'claudeUnavailable';
        updateEngineChip();
        updateNotice();
      }
      showError(e);
    }
  } finally {
    if (gen === S.gen) {
      S.finish = null;
      clearInterval(S.timer);
      if (S.controller === ctl) S.controller = null;
      setBusy(false);
      renderNow();
    }
  }
}

function cancelRequest() {
  if (S.controller) {
    S.controller.abort();
    S.controller = null;
  }
  clearInterval(S.timer);
}

function setBusy(on) {
  S.busy = on;
  $('cancelBtn').hidden = !on;
  $('card').classList.toggle('busy', on);
  $('shutterBtn').classList.toggle('busy', on);
  syncWakeLock();
  // the reading caught up with the answer and ended while it was still being written: repeat now
  if (!on && S.repeatWhenDone) { S.repeatWhenDone = false; maybeRepeat(); }
}

const ERRORS = {
  photo: 'errPhoto', network: 'errNetwork', key_invalid: 'errKeyInvalid', key_permission: 'errKeyPermission',
  key_missing: 'needKey', location: 'errLocation', quota_daily: 'errQuota', rate: 'errRate', overloaded: 'errBusy',
  server: 'errBusy', payment: 'errPayment', model_missing: 'errModel', blocked: 'errBlocked', empty: 'errEmpty',
  verify: 'errVerify', empty_completion: 'errEmpty', refused: 'errClaudeRefused', not_granted: 'errClaudeDenied',
  rate_limited: 'errClaudeLimit', session_expired: 'errClaudeSession', image_rejected: 'errClaudeImage',
  images_unavailable: 'claudeNoImages', sampling_disabled: 'errClaudeDisabled', not_declared: 'claudeUnavailable',
  capability_disabled: 'claudeUnavailable', capability_removed: 'claudeUnavailable', upstream_error: 'errClaudeBusy',
  unavailable: 'hostBlocked',
};
// Claude's request errors that are a page bug, not the person's doing: say what happened.
const CLAUDE_DETAIL = ['invalid_request', 'transform_error', 'prompt_too_large', 'queue_overflow'];

function showError(e) {
  S.lastError = e;
  const kind = e && e.kind;
  let key = ERRORS[kind];
  if (!key && kind && S.claude && !CLAUDE_DETAIL.includes(kind) && e.name === 'ClaudeError') key = 'errClaudeBusy';
  $('errorText').textContent = key ? t(key) : t('errGeneric', { msg: (e && e.message) || String(e) });
  $('error').hidden = false;
  $('retryBtn').hidden = !S.photo || S.engine === 'blocked' ||
    ['photo', 'key_missing', 'key_invalid', 'key_permission', 'verify', 'location', 'refused', ...PERMANENT_CLAUDE].includes(kind);
  if (kind === 'key_invalid' || kind === 'key_permission' || kind === 'key_missing') {
    $('noticeText').textContent = S.key ? t('keyCheck') : t('needKey');
    $('noticeBtn').textContent = S.key ? t('openSettings') : t('addKey');
    $('noticeBtn').hidden = false;
    $('notice').hidden = false;
  }
}

function hideError() { $('error').hidden = true; }

function showNote(text) {
  $('note').textContent = text;
  $('note').hidden = !text;
}

/* ─────────────────────────────── settings ─────────────────────────────── */

function save() { saveSettings(S.settings); }

function fillVoiceLists() {
  for (const [lang, id, pref] of [['fr', 'voiceFr', 'voiceFr'], ['en', 'voiceEn', 'voiceEn']]) {
    const sel = $(id);
    const list = voicesFor(device.voices, lang);
    sel.textContent = '';
    sel.append(new Option(t('voiceAuto'), ''));
    for (const v of list) sel.append(new Option(`${v.name} · ${v.lang}`, v.voiceURI));
    sel.value = list.some((v) => v.voiceURI === S.settings[pref]) ? S.settings[pref] : '';
    $(id + 'Row').hidden = !device.available;
  }
}

function openSettings(focusKey = false) {
  const d = $('settingsDialog');
  for (const r of d.querySelectorAll('input[name="lang"]')) r.checked = r.value === S.settings.lang;
  for (const r of d.querySelectorAll('input[name="repeat"]')) r.checked = r.value === S.settings.repeat;
  for (const r of d.querySelectorAll('input[name="codeVoice"]')) r.checked = r.value === (S.settings.codeVoice || 'mixed');
  for (const r of d.querySelectorAll('input[name="tier"]')) r.checked = r.value === S.settings.tier;
  $('tierHint').textContent = S.engine === 'claude'
    ? t(S.settings.tier === 'smart' ? 'smartHintClaude' : 'fastHintClaude')
    : t(S.settings.tier === 'smart' ? 'smartHintGemini' : 'fastHintGemini');
  $('keyField').hidden = S.engine === 'claude' || onArtifactHost();
  $('claudeField').hidden = !onArtifactHost();
  $('keyInput').value = S.key;
  $('keyInput').type = 'password';
  $('keyShowBtn').textContent = t('keyShow');
  $('keyStatus').textContent = '';
  $('claudeVoiceRow').hidden = !claudeReader || S.claudeVoiceBroken;
  $('claudeVoiceInput').checked = !!S.settings.claudeVoice;
  $('rateInput').value = String(S.settings.rate);
  $('rateOut').textContent = `${S.settings.rate}×`;
  $('autoReadInput').checked = !!S.settings.autoRead;
  $('dictationInput').checked = !!S.settings.dictation;
  $('voiceTip').hidden = !/iPhone|iPad|iPod/.test(navigator.userAgent) && !(navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
  $('privacy').textContent = t('privacy', { engine: S.engine === 'claude' ? 'Claude (Anthropic)' : 'Google Gemini' });
  $('noVoice').hidden = device.available || !!claudeReader;
  fillVoiceLists();
  if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
  if (focusKey && !$('keyField').hidden) setTimeout(() => $('keyInput').focus(), 50);
}

function wireSettings() {
  const d = $('settingsDialog');
  d.addEventListener('change', (e) => {
    const el = e.target;
    if (el.name === 'lang') { S.settings.lang = el.value; save(); applyLanguage(); openSettingsRefresh(); }
    else if (el.name === 'tier') { S.settings.tier = el.value; save(); updateEngineChip(); openSettingsRefresh(); }
    else if (el.id === 'voiceFr' || el.id === 'voiceEn') { S.settings[el.id] = el.value; save(); chooseReader(); }
    else if (el.id === 'autoReadInput') { S.settings.autoRead = el.checked; save(); chooseReader(); }
    else if (el.id === 'dictationInput') { S.settings.dictation = el.checked; save(); }
    else if (el.name === 'repeat') { S.settings.repeat = el.value; save(); S.repeatsLeft = repeatCount(); }
    else if (el.name === 'codeVoice') { S.settings.codeVoice = el.value; save(); }
    else if (el.id === 'claudeVoiceInput') { S.settings.claudeVoice = el.checked; save(); chooseReader(); updateTransport(); }
  });
  $('rateInput').addEventListener('input', (e) => {
    S.settings.rate = Math.round(Number(e.target.value) * 10) / 10;
    $('rateOut').textContent = `${S.settings.rate}×`;
    save();
    reader.setRate(S.settings.rate);
    updateTransport();
  });
  $('keyShowBtn').addEventListener('click', () => {
    const inp = $('keyInput');
    inp.type = inp.type === 'password' ? 'text' : 'password';
    $('keyShowBtn').textContent = t(inp.type === 'password' ? 'keyShow' : 'keyHide');
  });
  $('keySaveBtn').addEventListener('click', () => saveKeyFromField());
  // Enter / Go on the keyboard would otherwise submit the dialog form and close the sheet
  // without saving: treat it as Save.
  d.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!$('keyField').hidden && $('keyInput').value.trim()) saveKeyFromField();
  });
  $('settingsClose').addEventListener('click', () => d.close());
  // Closing the sheet (X, Escape) keeps a pasted key rather than dropping it.
  d.addEventListener('close', () => {
    if ($('keyField').hidden) return;
    const typed = $('keyInput').value.trim();
    if (typed && typed !== S.key) saveKeyFromField();
  });
  $('keyTestBtn').addEventListener('click', async () => {
    let k;
    try { k = cleanKey($('keyInput').value); } catch { $('keyStatus').textContent = t('errKeyInvalid'); return; }
    if (!k) { $('keyStatus').textContent = t('keyMissing'); return; }
    $('keyStatus').textContent = t('keyChecking');
    try {
      const outcome = await checkGeminiKey(k);
      saveKeyFromField();                       // a key that works is worth keeping
      $('keyStatus').textContent = t(outcome === 'quota' ? 'keyOkQuota' : 'keyOk');
    } catch (e) {
      const key = ERRORS[e && e.kind];
      $('keyStatus').textContent = key ? t(key) : t('errGeneric', { msg: e.message });
    }
  });
  $('keyRemoveBtn').addEventListener('click', () => {
    S.key = '';
    saveKey('');
    $('keyInput').value = '';
    $('keyStatus').textContent = t('keyRemoved');
    updateNotice();
  });
  for (const [btn, lang] of [['testFr', 'fr'], ['testEn', 'en']]) {
    $(btn).addEventListener('click', () => {
      device.unlock();
      const said = toSpeakable(translate(lang, 'voiceTestText'), lang);
      (reader === claudeReader ? claudeReader : device).sayNow(said, lang);
    });
  }
  // a line of code as the chosen "Voice for code" reads it, in the interface language
  $('codeSampleBtn').addEventListener('click', () => {
    device.unlock();
    const lang = S.ui === 'fr' ? 'fr' : 'en';
    // (not as a dictation: that would start with « Code en minuscules… » instead of the line)
    const [part] = spokenParts(translate(lang, 'codeSampleText'), lang, { ...spokenOptions(''), dictation: false });
    if (part) (reader === claudeReader ? claudeReader : device).sayNow(part.text, lang, part.segments);
  });
}

/** Saves the key typed in Settings (cleaned of invisible characters). Returns true if saved. */
function saveKeyFromField() {
  let k;
  try { k = cleanKey($('keyInput').value); } catch { $('keyStatus').textContent = t('errKeyInvalid'); return false; }
  if (!k) { $('keyStatus').textContent = t('keyMissing'); return false; }
  S.key = k;
  saveKey(k);
  $('keyInput').value = k;
  $('keyStatus').textContent = t('keySaved');
  updateNotice();
  // the refused key was replaced: its error goes, and the photo can be sent again
  if (!$('error').hidden && S.lastError && ['key_invalid', 'key_permission', 'key_missing'].includes(S.lastError.kind)) {
    if (S.photo) $('retryBtn').hidden = false; else hideError();
  }
  return true;
}

function openSettingsRefresh() {
  if ($('settingsDialog').open) openSettingsKeepOpen();
}
function openSettingsKeepOpen() {
  $('tierHint').textContent = S.engine === 'claude'
    ? t(S.settings.tier === 'smart' ? 'smartHintClaude' : 'fastHintClaude')
    : t(S.settings.tier === 'smart' ? 'smartHintGemini' : 'fastHintGemini');
  $('privacy').textContent = t('privacy', { engine: S.engine === 'claude' ? 'Claude (Anthropic)' : 'Google Gemini' });
  fillVoiceLists();
}

/* ─────────────────────────────── wiring ─────────────────────────────── */

function setMode(mode, { focus = false } = {}) {
  S.settings.mode = MODES.includes(mode) ? mode : 'auto';
  save();
  for (const b of $('modes').querySelectorAll('[data-mode]')) {
    const on = b.dataset.mode === S.settings.mode;
    b.setAttribute('aria-checked', String(on));
    b.tabIndex = on ? 0 : -1;
  }
  const asking = S.settings.mode === 'ask';
  $('askRow').hidden = !asking;
  if (asking && focus) $('question').focus();
}

function setView(view) {
  S.settings.view = view === 'spoken' ? 'spoken' : 'answer';
  save();
  const spoken = S.settings.view === 'spoken';
  $('answer').hidden = spoken;
  $('spoken').hidden = !spoken;
  $('tabAnswer').setAttribute('aria-selected', String(!spoken));
  $('tabSpoken').setAttribute('aria-selected', String(spoken));
  $('tabAnswer').tabIndex = spoken ? -1 : 0;
  $('tabSpoken').tabIndex = spoken ? 0 : -1;
}

function ensureReady() {
  if (S.engine === 'gemini' && !S.key) { openSettings(true); return false; }
  if (S.engine === 'blocked') { updateNotice(); return false; }
  if (S.engine === 'claude' && S.claude && S.claude.images === false) { updateNotice(); return false; }
  return true;
}

function wire() {
  $('shutterBtn').addEventListener('click', () => {
    device.unlock();
    holdScreen();                              // granted only right after a tap on iPhone
    if (ensureReady()) $('cameraInput').click();
  });
  $('libraryBtn').addEventListener('click', () => {
    device.unlock();
    holdScreen();
    if (ensureReady()) $('libraryInput').click();
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) syncWakeLock(); });
  for (const id of ['cameraInput', 'libraryInput']) {
    $(id).addEventListener('change', (e) => {
      const input = e.target;
      const file = input.files && input.files[0];
      input.value = '';
      if (file) runPhoto(file);
    });
  }
  $('cancelBtn').addEventListener('click', () => {
    S.gen++;                                   // the cancelled request must not touch the screen afterwards
    cancelRequest();
    reader.stop();
    if (S.finish) S.finish();
    S.finish = null;
    setBusy(false);
    setStatus('stopped');
    renderNow();
  });
  $('retryBtn').addEventListener('click', () => { device.unlock(); ask(); });
  $('noticeBtn').addEventListener('click', () => openSettings(true));
  $('settingsBtn').addEventListener('click', () => openSettings());
  $('engineChip').addEventListener('click', () => openSettings());

  $('modes').addEventListener('click', (e) => {
    const b = e.target.closest('[data-mode]');
    if (b) setMode(b.dataset.mode, { focus: true });
  });
  $('modes').addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const i = MODES.indexOf(S.settings.mode);
    const step = e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1;
    setMode(MODES[(i + step + MODES.length) % MODES.length]);
    $('modes').querySelector(`[data-mode="${S.settings.mode}"]`).focus();
  });
  $('courseSelect').addEventListener('change', (e) => { S.settings.course = e.target.value; save(); });
  $('question').addEventListener('keydown', (e) => { if (e.key === 'Enter') e.target.blur(); });

  $('playBtn').addEventListener('click', () => { device.unlock(); holdScreen(); reader.toggle(); });
  // ■ also cancels the repeat; ↺ starts the count again
  $('stopBtn').addEventListener('click', () => { clearTimeout(S.repeatTimer); S.repeatsLeft = 0; S.repeatWhenDone = false; reader.stop(); });
  $('replayBtn').addEventListener('click', () => { device.unlock(); holdScreen(); S.repeatsLeft = repeatCount(); reader.replay(); });
  $('listenBtn').addEventListener('click', () => { holdScreen(); reader.gestureResume(); });
  $('rateBtn').addEventListener('click', () => {
    const i = RATES.indexOf(S.settings.rate);
    S.settings.rate = RATES[(i + 1) % RATES.length] ?? 1;
    save();
    reader.setRate(S.settings.rate);
    updateTransport();
  });
  $('tabAnswer').addEventListener('click', () => setView('answer'));
  $('tabSpoken').addEventListener('click', () => setView('spoken'));
  $('copyBtn').addEventListener('click', async () => {
    const btn = $('copyBtn');
    try {
      await navigator.clipboard.writeText(S.text);
      btn.dataset.done = '1';
      btn.setAttribute('aria-label', t('copied'));
      setTimeout(() => { delete btn.dataset.done; btn.setAttribute('aria-label', t('copy')); }, 1500);
    } catch {
      const sel = window.getSelection();
      if (sel) sel.selectAllChildren($('answer'));
      showNote(t('copyFailed'));
    }
  });
  wireCards($('answer'), { zoom: enlarge });
  $('thumb').addEventListener('click', () => {
    $('photoFull').src = $('thumbImg').src;
    $('photoFull').alt = S.isExample ? '' : t('photoAlt');
    const d = $('photoDialog');
    if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
  });
  $('photoDialog').addEventListener('click', (e) => { if (e.target === e.currentTarget || e.target.id === 'photoFull') e.currentTarget.close(); });
  wireSettings();
}

/** Keeps the page's bottom space equal to the dock's real height (it grows with the question box). */
function trackDock() {
  const dock = document.querySelector('.dock');
  const set = () => document.documentElement.style.setProperty('--dock-h', `${dock.offsetHeight}px`);
  set();
  if (typeof ResizeObserver === 'function') new ResizeObserver(set).observe(dock);
  else window.addEventListener('resize', set);
}

function start() {
  wire();
  trackDock();
  setMode(S.settings.mode);
  setView(S.settings.view);
  device.on(onReaderEvent);
  if (onArtifactHost()) {
    S.engine = 'starting';
    S.ready = connectClaude().then((c) => {
      S.claude = c;
      S.engine = c && c.sample ? 'claude' : 'blocked';
      if (c && c.tts) {
        claudeReader = new ClaudeReader(c.tts);
        claudeReader.on(onReaderEvent);
      }
      chooseReader();
      updateEngineChip();
      updateNotice();
      updateTransport();
    });
  } else {
    S.engine = 'gemini';
  }
  chooseReader();
  applyLanguage();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
else start();
