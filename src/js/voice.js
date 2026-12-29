// Reads the answer aloud one piece at a time, so reading starts before the answer is complete.
//
// DeviceReader uses the phone's or computer's own voices (Web Speech API). On iPhone, Safari
// ignores speak() until the page has been tapped once (WebKit SpeechSynthesis::speak drops the
// call silently), so unlock() must run inside a tap, and a watchdog notices when speech never
// starts so the app can show a "Tap to listen" button. The ring/silent switch mutes web audio
// unless the page asks for media playback, hence navigator.audioSession and a silent clip.
//
// ClaudeReader uses the Claude voice (`tts` capability) when the page runs inside claude.ai
// in a desktop browser that offers it.

const NOVELTY = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Deranged|Hysterical|Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley)\b/i;

let silentUrl = null;
/** 50 ms of silence as a WAV data URI; playing it inside a tap switches iOS to media playback. */
export function silentWav() {
  if (silentUrl) return silentUrl;
  const samples = 400, rate = 8000;
  const buf = new ArrayBuffer(44 + samples * 2);
  const v = new DataView(buf);
  const str = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  str(0, 'RIFF'); v.setUint32(4, 36 + samples * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true);
  v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  str(36, 'data'); v.setUint32(40, samples * 2, true);
  let bin = '';
  const bytes = new Uint8Array(buf);
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  silentUrl = 'data:audio/wav;base64,' + btoa(bin);
  return silentUrl;
}

// Dictation: read at this share of the chosen speed, then a pause to write the group down — the
// item's own `pause` (seconds, from spokenParts), never under DICTATION_PAUSE ms nor over 30 s.
export const DICTATION_RATE = 0.6;
export const DICTATION_PAUSE = 900;
export const writingDelayMs = (item) => (item && item.slow ? Math.min(30000, Math.max(DICTATION_PAUSE, (item.pause || 0) * 1000)) : 0);
// The second reading checks what was written: the normal pace, no writing pauses.
const atNormalPace = (items) => items.map((x) => ({ ...x, slow: false, pause: 0 }));

const norm = (lang) => String(lang || '').toLowerCase().replace('_', '-');

/** Voices usable for 'fr' or 'en', novelty voices removed, best first. */
export function voicesFor(voices, lang, navLang = (typeof navigator !== 'undefined' ? navigator.language : 'en-US')) {
  const want = lang === 'fr' ? 'fr' : 'en';
  const nav = norm(navLang);
  const region = nav.startsWith(want + '-') ? nav : (want === 'fr' ? 'fr-fr' : 'en-us');
  const score = (v) => {
    const name = v.name || '';
    const vl = norm(v.lang);
    let s = 0;
    if (/premium/i.test(name)) s += 40;
    else if (/enhanced|amélior|natural|neural/i.test(name)) s += 30;
    if (/google/i.test(name)) s += 18;          // Chrome's online voices sound good
    if (/siri/i.test(name)) s += 10;
    if (vl === region) s += 8;
    else if (want === 'fr' && vl === 'fr-ca') s += 2;
    if (v.default) s += 2;
    if (v.localService) s += 1;
    return s;
  };
  return (voices || [])
    .filter((v) => norm(v.lang).startsWith(want) && !NOVELTY.test(v.name || ''))
    .sort((a, b) => score(b) - score(a));
}

export function pickVoice(voices, lang, preferredURI) {
  if (preferredURI) {
    const p = (voices || []).find((v) => v.voiceURI === preferredURI);
    if (p) return p;
  }
  return voicesFor(voices, lang)[0] || null;
}

class Emitter {
  constructor() { this.listeners = new Set(); }
  on(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }
  emit(extra = {}) {
    const snapshot = { state: this.state, id: this.speakingId || null, kind: this.kind, ...extra };
    for (const fn of this.listeners) { try { fn(snapshot); } catch (e) { console.error(e); } }
  }
}

export class DeviceReader extends Emitter {
  constructor(synth = (typeof window !== 'undefined' ? window.speechSynthesis : null)) {
    super();
    this.kind = 'device';
    this.synth = synth || null;
    this.items = [];
    this.index = 0;              // the item being read, or the next one
    this.seg = 0;                // in an item said by two voices (code), the segment being read
    this.state = 'idle';         // idle | playing | paused | blocked
    this.ended = true;           // no more items will arrive
    this.autoplay = true;
    this.halted = false;         // the person pressed stop: don't restart on new items
    this.rate = 1;
    this.prefs = { fr: '', en: '' };
    this.current = null;         // keep a reference: Safari drops events of collected utterances
    this.speakingId = null;
    this.timers = { start: 0, stall: 0 };
    this.voices = [];
    this.unlocked = false;
    if (this.synth) {
      this.loadVoices();
      const reload = () => this.loadVoices();
      if (typeof this.synth.addEventListener === 'function') this.synth.addEventListener('voiceschanged', reload);
      else this.synth.onvoiceschanged = reload;
      let tries = 0;                              // iOS sometimes never fires voiceschanged
      const poll = setInterval(() => { reload(); if (this.voices.length || ++tries > 12) clearInterval(poll); }, 400);
      if (typeof window !== 'undefined') {
        window.addEventListener('pagehide', () => { try { this.synth.cancel(); } catch { /* ignore */ } });
        document.addEventListener('visibilitychange', () => { if (document.hidden && this.state === 'playing') this.pause(); });
      }
    }
  }

  get available() { return !!this.synth && typeof SpeechSynthesisUtterance === 'function'; }

  loadVoices() {
    try {
      const v = this.synth.getVoices();
      if (v && v.length && v.length !== this.voices.length) { this.voices = v; this.emit({ voices: true }); }
    } catch { /* ignore */ }
  }

  /** Call from inside a tap or click. Makes later, non-tap speech possible on iPhone. */
  unlock() {
    if (!this.available) return;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* not supported */ }
    if (!this.synth.speaking) {
      try { const a = new Audio(silentWav()); a.setAttribute('playsinline', ''); a.play().catch(() => {}); } catch { /* ignore */ }
    }
    if (this.unlocked) return;
    try {
      const u = new SpeechSynthesisUtterance(' ');
      u.volume = 0;
      this.synth.speak(u);
      this.unlocked = true;
    } catch { /* ignore */ }
  }

  setPrefs(prefs) { this.prefs = { ...this.prefs, ...prefs }; }
  setAutoplay(on) { this.autoplay = !!on; }

  setRate(r) {
    this.rate = r;
    if (this.state === 'playing' && this.current) {   // apply now: restart the current sentence
      this.drop();
      setTimeout(() => this.next(), 120);
    }
  }

  /** A new answer is starting. */
  begin() {
    this.own = null;
    this.drop();
    this.items = [];
    this.index = 0;
    this.ended = false;
    this.halted = false;
    this.state = 'idle';
    this.emit();
  }

  push(item) {
    this.items.push(item);
    if (this.state === 'playing' && !this.current && !this.writing) this.next();
    else if (this.state === 'idle' && this.autoplay && !this.halted && this.index < this.items.length) this.play();
  }

  /** No more items will arrive for this answer. */
  end() {
    this.ended = true;
    if (this.state === 'playing' && !this.current && !this.writing && this.index >= this.items.length) this.finish();
  }

  /** Load a complete answer without reading it (used for the example). */
  load(items) {
    this.begin();
    this.items = items.slice();
    this.ended = true;
    this.halted = true;
    this.emit();
  }

  play() {
    if (!this.available || !this.items.length) return;
    if (this.state === 'playing') return;
    if (this.state === 'idle' && this.index >= this.items.length) this.index = 0;
    this.halted = false;
    this.state = 'playing';
    this.next();
  }

  toggle() { if (this.state === 'playing') this.pause(); else this.play(); }

  pause() {
    if (this.state !== 'playing') return;
    this.state = 'paused';
    this.drop();
    this.emit();
  }

  stop() {
    this.halted = true;
    this.state = 'idle';
    this.drop();
    this.restore();
    this.index = 0;
    this.emit();
  }

  /** Reads the whole answer again, after a short spoken cue ("Je relis."). */
  repeat(cue) {
    this.restore();
    const base = atNormalPace(this.items);
    if (!base.length) return;
    const own = this.items;
    this.items = cue ? [{ ...cue, cue: true }, ...base] : base;
    this.ended = true;
    this.startAgain();
    this.own = own;
  }

  /** After a repeat: the pieces as they were (slow, with their pauses to write, without the cue). */
  restore() {
    if (this.own) this.items = this.own;
    this.own = null;
  }

  replay() {
    this.restore();
    this.startAgain();
  }

  startAgain() {
    if (!this.items.length) return;
    this.drop();
    this.index = 0;
    this.halted = false;
    this.state = 'playing';
    this.emit();
    setTimeout(() => this.next(), 120);   // iOS can drop a speak() made right after cancel()
  }

  /** From the "Tap to listen" button: speak right now, inside the tap. */
  gestureResume() {
    this.unlock();
    this.drop();
    this.halted = false;
    if (this.index >= this.items.length && this.ended) this.index = 0;
    this.state = 'playing';
    this.next();
  }

  /** Say one line now (the voice tests in Settings); `segments` [{text, lang}]: in turn, each in its voice. */
  sayNow(text, lang, segments = null) {
    if (!this.available) return;
    this.unlock();
    if (this.state === 'playing') this.pause();
    try { this.synth.cancel(); } catch { /* ignore */ }
    const parts = Array.isArray(segments) && segments.length ? segments : [{ text, lang }];
    const us = parts.map((p) => this.utterance(p.text, p.lang || lang));
    this.current = null;
    this.testUtterance = us;                  // keep references: Safari drops collected utterances
    setTimeout(() => { for (const u of us) { try { this.synth.speak(u); } catch { /* ignore */ } } }, 60);
  }

  utterance(text, lang, slow = false) {
    const u = new SpeechSynthesisUtterance(text);
    if (!this.voices.length) this.loadVoices();          // iPhone: the list can still be empty at the first answer
    const voice = pickVoice(this.voices, lang, this.prefs[lang]);
    if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = lang === 'fr' ? 'fr-FR' : 'en-US';
    u.rate = this.rate * (slow ? DICTATION_RATE : 1);
    u.pitch = 1;
    u.volume = 1;
    u._voice = voice;
    return u;
  }

  drop() {
    clearTimeout(this.timers.start);
    clearTimeout(this.timers.stall);
    clearTimeout(this.timers.write);
    this.writing = false;
    this.seg = 0;                               // a resumed item starts again from its beginning
    const wasSpeaking = !!this.current;
    this.current = null;
    this.speakingId = null;
    if (this.synth && (wasSpeaking || this.synth.speaking || this.synth.pending)) {
      try { this.synth.cancel(); } catch { /* ignore */ }
    }
  }

  finish() {
    this.state = 'idle';
    this.speakingId = null;
    this.restore();
    this.index = this.items.length;
    this.emit({ finished: true });
  }

  next() {
    if (this.state !== 'playing' || this.current || !this.synth) return;
    if (this.index >= this.items.length) {
      if (this.ended) this.finish(); else this.emit({ waiting: true });
      return;
    }
    const item = this.items[this.index];
    // Code said by two voices: the item's segments one after the other, with no pause between them.
    const segs = Array.isArray(item.segments) && item.segments.length ? item.segments : null;
    if (segs && this.seg >= segs.length) this.seg = 0;
    const part = segs ? segs[this.seg] : item;
    const last = !segs || this.seg === segs.length - 1;
    const u = this.utterance(part.text, part.lang || item.lang, item.slow);
    let started = false;
    u.onstart = () => {
      if (this.current !== u) return;
      started = true;
      clearTimeout(this.timers.start);
      this.speakingId = item.id;
      // A Chrome online voice can stop without "end"; move on if a sentence runs far too long.
      const budget = Math.max(9000, (part.text.length * 140) / Math.max(this.rate * (item.slow ? DICTATION_RATE : 1), 0.4));
      this.timers.stall = setTimeout(() => {
        if (this.current !== u) return;
        this.current = null;
        try { this.synth.cancel(); } catch { /* ignore */ }
        this.seg = 0;
        this.index++;
        setTimeout(() => this.next(), 80);
      }, budget);
      this.emit();
    };
    u.onend = () => {
      if (this.current !== u) return;
      clearTimeout(this.timers.start);
      clearTimeout(this.timers.stall);
      this.current = null;
      if (!last) { this.seg++; this.next(); return; }   // the same line goes on in the other voice
      this.seg = 0;
      this.speakingId = null;
      this.index++;
      // time to write it down: nothing else starts meanwhile, not even a sentence that just arrived
      this.writing = true;
      this.timers.write = setTimeout(() => { this.writing = false; this.next(); }, writingDelayMs(item));
    };
    u.onerror = (e) => {
      if (this.current !== u) return;
      clearTimeout(this.timers.start);
      clearTimeout(this.timers.stall);
      this.current = null;
      const err = e && e.error;
      if (err === 'interrupted' || err === 'canceled') return;     // we did that
      if (err === 'not-allowed') { this.state = 'blocked'; this.emit(); return; }
      this.seg = 0;
      this.index++;
      setTimeout(() => this.next(), 60);
    };
    this.current = u;
    try {
      if (this.synth.paused) this.synth.resume();
      this.synth.speak(u);
    } catch {
      this.current = null;
      this.state = 'blocked';
      this.emit();
      return;
    }
    // Safari on iPhone ignores speak() without an earlier tap, and says nothing about it.
    const wait = u._voice && u._voice.localService === false ? 7000 : 4000;
    this.timers.start = setTimeout(() => {
      if (this.current !== u || started) return;
      this.current = null;
      try { this.synth.cancel(); } catch { /* ignore */ }
      this.state = 'blocked';
      this.emit();
    }, wait);
    this.emit();
  }
}

/** The Claude voice. Lines are appended to one reading as the answer arrives. */
export class ClaudeReader extends Emitter {
  constructor(tts) {
    super();
    this.kind = 'claude';
    this.t = tts;
    this.items = [];
    this.sent = 0;
    this.base = 0;               // where the reading being handed over started
    this.state = 'idle';
    this.ended = true;
    this.autoplay = true;
    this.halted = false;
    this.rate = 1;
    this.speakingId = null;
    tts.onState(({ state, reason }) => this.onState(state, reason));
    tts.onLine(({ id }) => {
      if (id) this.speakingId = String(id).split('#')[0];
      this.emit();
      this.flush();
    });
  }

  get available() { return !!this.t; }

  onState(state, reason) {
    if (state === 'paused') { this.state = 'paused'; this.emit(); return; }
    if (state !== 'idle') { this.state = 'playing'; this.emit(); return; }
    // The page's own stop() (from Stop, or begin() for a new answer) already set everything;
    // its late "idle" must not halt the answer that started since.
    if (reason === 'replaced' || reason === 'stopped') return;
    if (reason === 'completed' && this.sent < this.items.length && !this.halted) {
      this.flush(true);              // the answer was still arriving: carry on with a new reading
      return;
    }
    const at = this.speakingId;
    this.state = 'idle';
    this.speakingId = null;
    if (reason === 'not_granted') {
      // The viewer turned reading aloud off: never say it another way.
      this.halted = true;
      this.emit({ disabled: true });
      return;
    }
    if (reason === 'unavailable') { this.emit({ fallback: true, resumeId: at }); return; }
    if (reason && reason !== 'completed') this.halted = true;
    this.emit({ finished: reason === 'completed' && this.ended, error: reason === 'rate_limited' || reason === 'upstream_error' ? reason : undefined });
  }

  /** How many lines of the reading one item becomes (code said by two voices: one per segment). */
  static lineCount(it) {
    const segs = Array.isArray(it.segments) && it.segments.length ? it.segments : [{ text: it.text }];
    return segs.reduce((n, s) => n + Math.max(1, Math.ceil(String(s.text || '').length / 1900)), 0);
  }

  lines(items) {
    const out = [];
    for (const it of items) {
      // code said by two voices: one line per segment, each in its own language
      const segs = Array.isArray(it.segments) && it.segments.length ? it.segments : [{ text: it.text, lang: it.lang }];
      segs.forEach((seg, k) => {
        const text = String(seg.text || '');
        for (let i = 0, part = 0; i < text.length; i += 1900, part++) {
          const tag = [k ? `s${k}` : '', part ? String(part) : ''].filter(Boolean).join('-');
          const line = { text: text.slice(i, i + 1900), id: tag ? `${it.id}#${tag}` : it.id, language: seg.lang || it.lang };
          if (it.slow) line.rate = Math.max(0.7, this.rate * DICTATION_RATE);
          out.push(line);
        }
      });
    }
    return out;
  }

  flush(fresh = false) {
    if (this.halted || this.state === 'paused') return;
    // The platform holds at most 100 waiting lines: count lines, not items (an item of code said
    // by two voices is several lines), and keep a margin. Waiting: from the item being said, or
    // before the first line starts, from the start of this reading. A fresh reading replaces them.
    if (fresh) this.base = this.sent;
    const said = this.speakingId ? this.items.findIndex((x) => x.id === this.speakingId) : -1;
    const playing = said >= 0 ? said : (this.base || 0);
    let waiting = 0;
    if (!fresh) for (let k = Math.max(playing, 0); k < this.sent; k++) waiting += ClaudeReader.lineCount(this.items[k]);
    const start = this.sent;
    const batch = [];
    while (this.sent < this.items.length) {
      const n = ClaudeReader.lineCount(this.items[this.sent]);
      if (waiting && waiting + n > 80) break;            // (a single long item still goes when nothing waits)
      waiting += n;
      batch.push(this.items[this.sent++]);
    }
    if (!batch.length) return;
    const call = fresh ? this.t.speak(this.lines(batch), { rate: this.rate }) : this.t.add(this.lines(batch), { rate: this.rate });
    call.catch((e) => this.onError(e, start));
  }

  onError(e, start) {
    const code = e && e.code;
    if (code === 'stopped') return;
    // The refused lines were never spoken: hand them back for the next attempt.
    if (typeof start === 'number') this.sent = Math.min(this.sent, start);
    if (code === 'no_gesture' || code === 'busy') { this.state = 'blocked'; this.emit(); return; }
    if (code === 'not_granted') {
      this.halted = true;
      this.state = 'idle';
      this.emit({ disabled: true });
      return;
    }
    if (code === 'unavailable') {
      this.state = 'idle';
      this.emit({ fallback: true, resumeId: (this.items[start] || {}).id });
      return;
    }
    this.halted = true;                 // e.g. rate_limited: don't retry by ourselves
    if (!this.t.active || !this.t.active()) this.state = 'idle';
    this.emit({ error: code || 'upstream_error' });
  }

  setPrefs() {}
  setAutoplay(on) { this.autoplay = !!on; }
  setRate(r) { this.rate = r; if (this.t.setRate) this.t.setRate(r).catch(() => {}); }
  unlock() {}

  begin() {
    this.own = null;
    this.t.stop().catch(() => {});
    this.items = [];
    this.sent = 0;
    this.ended = false;
    this.halted = false;
    this.speakingId = null;
    this.state = 'idle';
    this.emit();
  }

  push(item) {
    this.items.push(item);
    if (this.autoplay && !this.halted) this.flush(this.state === 'idle' && this.sent === 0);
  }

  end() { this.ended = true; }

  load(items) {
    this.begin();
    this.items = items.slice();
    this.ended = true;
    this.halted = true;
    this.emit();
  }

  play() {
    if (this.state === 'paused') { this.t.resume().catch((e) => this.onError(e)); return; }
    if (this.state === 'playing' || !this.items.length) return;
    this.restore();
    this.halted = false;
    this.sent = 0;
    this.speakingId = null;
    this.flush(true);
  }

  toggle() { if (this.state === 'playing') this.pause(); else this.play(); }
  pause() { this.t.pause().catch((e) => this.onError(e)); }

  stop() {
    this.halted = true;
    this.t.stop().catch(() => {});
    this.state = 'idle';
    this.speakingId = null;
    this.restore();
    this.emit();
  }

  /** Reads the whole answer again, after a short spoken cue ("Je relis."). */
  repeat(cue) {
    this.restore();
    const base = atNormalPace(this.items);
    if (!base.length) return;
    const own = this.items;
    this.items = cue ? [{ ...cue, cue: true }, ...base] : base;
    this.ended = true;
    this.startAgain();
    this.own = own;
  }

  restore() {
    if (this.own) this.items = this.own;
    this.own = null;
  }

  replay() {
    this.restore();
    this.startAgain();
  }

  startAgain() {
    this.halted = false;
    this.sent = 0;
    this.speakingId = null;
    this.flush(true);
  }

  gestureResume() {
    this.halted = false;
    const at = this.speakingId ? this.items.findIndex((x) => x.id === this.speakingId) : 0;
    this.sent = Math.max(0, at);
    this.flush(true);
  }

  sayNow(text, lang, segments = null) {
    const lines = Array.isArray(segments) && segments.length
      ? segments.map((s) => ({ text: s.text, language: s.lang || lang }))
      : text;
    this.t.speak(lines, { language: lang, rate: this.rate }).catch(() => {});
  }
}
