// Google Gemini API, called straight from the browser with the person's own key.
// Docs checked 2026-11-12: generateContent / streamGenerateContent?alt=sse on v1beta,
// x-goog-api-key header, inlineData image parts, thinkingConfig.thinkingLevel,
// per-part mediaResolution. temperature/top_p/top_k are deprecated on Gemini 3 and not sent.

export const GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta';

// Free tier (Nov 2026): 3.5 Flash-Lite ≈ 500 requests/day, 3.8 Flash ≈ 20/day.
// 3.8 Flash rejects thinkingLevel "minimal"; Flash-Lite defaults to it. Both accept low, medium and
// high (docs checked 2026-12-18): more thinking takes longer but gets a sheet of exercises right.
export const GEMINI_TIERS = {
  fast: { model: 'gemini-3.5-flash-lite', thinkingLevel: 'medium' },
  smart: { model: 'gemini-3.8-flash', thinkingLevel: 'high' },
};
// Used only if a model above stops existing. Aliases point at whatever Google ships next.
const LAST_RESORT = [
  { model: 'gemini-flash-lite-latest', thinkingLevel: null },
  { model: 'gemini-flash-latest', thinkingLevel: null },
];

export class GeminiError extends Error {
  constructor(kind, message = '', extra = {}) {
    super(message || kind);
    this.name = 'GeminiError';
    this.kind = kind;
    Object.assign(this, extra);
  }
}

function parseRetryDelay(details) {
  for (const d of details || []) {
    const v = d && d.retryDelay;
    if (typeof v === 'string') {
      const m = /^([\d.]+)s$/.exec(v);
      if (m) return Math.round(parseFloat(m[1]) * 1000);
    }
  }
  return null;
}

/** Sorts an HTTP error from Google into something the app can act on. */
export function classifyGeminiError(status, bodyText = '') {
  let err = {};
  try { err = JSON.parse(bodyText).error || {}; } catch { /* not JSON */ }
  const message = String(err.message || bodyText || `HTTP ${status}`).slice(0, 400);
  const code = String(err.status || err.code || '');
  const details = Array.isArray(err.details) ? err.details : [];
  const reasons = details.map((d) => `${d.reason || ''} ${JSON.stringify(d.violations || d.metadata || '')}`).join(' ');
  const hay = `${message} ${code} ${reasons}`;
  const retryAfterMs = parseRetryDelay(details);
  const make = (kind) => new GeminiError(kind, message, { status, code, retryAfterMs });

  if (/API[_ ]key[_ ]not[_ ]valid|API_KEY_INVALID|api key expired|API_KEY_EXPIRED/i.test(hay)) return make('key_invalid');
  if (/location is not supported|unsupported.*(region|location)|not available in your (country|region)/i.test(hay)) return make('location');
  if (status === 401 || /authentication/i.test(code)) return make('key_invalid');
  if (status === 402 || /payment_required|credit balance|prepay/i.test(hay)) return make('payment');
  if (status === 403 || /PERMISSION_DENIED|permission_denied/.test(code)) {
    // A new key in the same project won't fix these: the project itself must be verified.
    if (/FREE_TIER_VERIFICATION_REQUIRED|must be verified|verify (your|the) project/i.test(hay)) return make('verify');
    return make('key_permission');
  }
  if (status === 404 || /model_not_found|NOT_FOUND/.test(code)) return make('model_missing');
  if (status === 429 || /RESOURCE_EXHAUSTED|quota_exceeded|rate_limit_exceeded|too_many_requests/i.test(code)) {
    if (/per ?day|PerDay|daily|quota_exceeded|limit: 0\b/i.test(hay)) return make('quota_daily');
    return make('rate');
  }
  if (status === 503 || /UNAVAILABLE|service_unavailable|overloaded/i.test(hay)) return make('overloaded');
  if (status >= 500) return make('server');
  if (status === 400 && /FAILED_PRECONDITION/.test(code) && /billing/i.test(message)) return make('payment');
  if (status === 400) return make('bad_request');
  return make('unknown');
}

/** Splits an SSE buffer into complete `data:` JSON events; returns {events, rest}. */
export function parseSSE(buffer) {
  const events = [];
  const blocks = buffer.split(/\r?\n\r?\n/);
  const rest = blocks.pop();
  for (const block of blocks) {
    const data = block.split(/\r?\n/).filter((l) => l.startsWith('data:')).map((l) => l.slice(5).replace(/^ /, '')).join('\n');
    if (!data || data === '[DONE]') continue;
    try { events.push(JSON.parse(data)); } catch { /* ignore a malformed event */ }
  }
  return { events, rest };
}

/** The visible text, finish reason and block reason in one streamed GenerateContentResponse. */
export function readChunk(json) {
  const cand = json && json.candidates && json.candidates[0];
  const parts = (cand && cand.content && cand.content.parts) || [];
  const text = parts.filter((p) => p && !p.thought && typeof p.text === 'string').map((p) => p.text).join('');
  return {
    text,
    finishReason: (cand && cand.finishReason) || null,
    blockReason: (json && json.promptFeedback && json.promptFeedback.blockReason) || null,
    usage: (json && json.usageMetadata) || null,
  };
}

// No maxOutputTokens: thinking tokens count inside that limit, so a cap could leave a hard
// problem with no answer at all. The default is the model's own limit (65,536 for both).
export function buildGeminiBody({ system, prompt, imageBase64, mimeType = 'image/jpeg', thinkingLevel, lean = false }) {
  const imagePart = { inlineData: { mimeType, data: imageBase64 } };
  if (!lean) imagePart.mediaResolution = { level: 'MEDIA_RESOLUTION_HIGH' };
  const body = {
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: 'user', parts: [imagePart, { text: prompt }] }],
  };
  if (!lean && thinkingLevel) body.generationConfig = { thinkingConfig: { thinkingLevel } };
  return body;
}

/**
 * A pasted key without invisible characters or quotes. Throws key_invalid if it still holds
 * anything a key can't contain (a non-ASCII character would otherwise make fetch() fail and
 * look like "no connection").
 */
export function cleanKey(raw) {
  const key = String(raw || '')
    .replace(/[​-‍⁠﻿ ]/g, '')
    .trim()
    .replace(/^["'“”‘’«»\s]+|["'“”‘’«»\s]+$/g, '');
  if (key && /[^\x21-\x7E]/.test(key)) throw new GeminiError('key_invalid', 'The key contains characters a key cannot have.');
  return key;
}

/** One streamed request to one model. onText(fullText, delta) fires as text arrives. */
export async function streamOnce({ apiKey, model, thinkingLevel, system, prompt, imageBase64, mimeType, lean, signal, onText, fetchImpl }) {
  const doFetch = fetchImpl || globalThis.fetch.bind(globalThis);
  if (/[^\x21-\x7E]/.test(apiKey || '')) throw new GeminiError('key_invalid', 'invalid characters in key');
  let res;
  try {
    res = await doFetch(`${GEMINI_BASE}/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify(buildGeminiBody({ system, prompt, imageBase64, mimeType, thinkingLevel, lean })),
      signal,
    });
  } catch (e) {
    if (e && e.name === 'AbortError') throw e;
    throw new GeminiError('network', (e && e.message) || 'network');
  }
  if (!res.ok) {
    const txt = await res.text().catch(() => '');
    throw classifyGeminiError(res.status, txt);
  }

  let text = '', finishReason = null, blockReason = null, usage = null;
  const handle = (events) => {
    for (const ev of events) {
      if (ev && ev.error) throw classifyGeminiError(Number(ev.error.code) || 500, JSON.stringify(ev));
      const c = readChunk(ev);
      if (c.text) {
        text += c.text;
        if (onText) onText(text, c.text);
      }
      if (c.finishReason) finishReason = c.finishReason;
      if (c.blockReason) blockReason = c.blockReason;
      if (c.usage) usage = c.usage;
    }
  };

  if (res.body && typeof res.body.getReader === 'function') {
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buf = '';
    try {
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const parsed = parseSSE(buf);
        buf = parsed.rest;
        handle(parsed.events);
      }
    } catch (e) {
      if (e && e.name === 'AbortError') throw e;
      if (e instanceof GeminiError) throw Object.assign(e, { partial: text });
      throw new GeminiError('network', (e && e.message) || 'stream', { partial: text });
    }
    buf += decoder.decode();
    if (buf.trim()) handle(parseSSE(buf + '\n\n').events);
  } else {
    handle(parseSSE((await res.text()) + '\n\n').events);
  }

  if (!text) {
    if (blockReason) throw new GeminiError('blocked', blockReason);
    if (finishReason === 'MAX_TOKENS') throw new GeminiError('empty', finishReason);
    if (finishReason && finishReason !== 'STOP') throw new GeminiError('blocked', finishReason);
    throw new GeminiError('empty', 'empty');
  }
  return { text, finishReason, usage, model };
}

const sleep = (ms, signal) => new Promise((resolve, reject) => {
  const t = setTimeout(resolve, ms);
  if (signal) signal.addEventListener('abort', () => { clearTimeout(t); reject(new DOMException('Aborted', 'AbortError')); }, { once: true });
});

/**
 * Asks Gemini, falling back sensibly: Smart → Fast when Smart's quota is used up or it is
 * overloaded; one quick retry on overload; a stripped-down request if Google rejects an
 * optional field; "-latest" aliases if a model no longer exists. Never retries once text has
 * started arriving (that would repeat words already read aloud).
 * Resolves {text, finishReason, model, fellBack}.
 */
export async function askGemini({ apiKey, tier = 'fast', system, prompt, imageBase64, mimeType = 'image/jpeg', signal, onText, fetchImpl, onAttempt }) {
  const first = GEMINI_TIERS[tier] || GEMINI_TIERS.fast;
  const other = tier === 'smart' ? GEMINI_TIERS.fast : GEMINI_TIERS.smart;
  const plan = [{ ...first, lean: false }];
  let started = false;
  const tried = new Set();
  let lastError = null;
  let fellBack = false;

  for (let i = 0; i < plan.length && i < 7; i++) {
    const step = plan[i];
    const key = `${step.model}|${step.lean}`;
    if (tried.has(key)) continue;
    tried.add(key);
    if (onAttempt) onAttempt(step.model);
    try {
      const out = await streamOnce({
        apiKey, model: step.model, thinkingLevel: step.thinkingLevel, system, prompt, imageBase64, mimeType,
        lean: step.lean, signal, fetchImpl,
        onText: (full, delta) => { started = true; if (onText) onText(full, delta); },
      });
      return { ...out, fellBack: fellBack || step.model !== first.model };
    } catch (e) {
      if (e && e.name === 'AbortError') throw e;
      lastError = e;
      if (started) throw e;                                  // words are already on screen / being read
      const kind = e && e.kind;
      if (kind === 'bad_request' && !step.lean) {
        plan.splice(i + 1, 0, { ...step, lean: true });     // drop the optional fields and try again
      } else if (kind === 'overloaded' || kind === 'server' || (kind === 'rate' && step.model === first.model)) {
        // A short wait often clears these; only then try the other model (whose free quota
        // is separate, and for Smart much smaller).
        if (!tried.has(`${step.model}|retry`)) {
          tried.add(`${step.model}|retry`);
          await sleep(Math.min(Math.max(e.retryAfterMs || 1500, 500), 8000), signal);
          tried.delete(key);
          plan.splice(i + 1, 0, step);
        } else if (step.model === first.model) {
          plan.push({ ...other, lean: step.lean });
          fellBack = true;
        }
      } else if (kind === 'quota_daily' || kind === 'rate') {
        if (step.model !== first.model) throw e;             // both models are out of quota
        plan.push({ ...other, lean: step.lean });            // the two models have separate quotas
        fellBack = true;
      } else if (kind === 'model_missing') {
        if (step.model === first.model) plan.push({ ...other, lean: step.lean });
        for (const alias of LAST_RESORT) plan.push({ ...alias, lean: true });
        fellBack = true;
      } else {
        throw e;                                           // key, quota, location, blocked… nothing to retry
      }
    }
  }
  throw lastError || new GeminiError('unknown', 'no model answered');
}

/**
 * Checks a key with a tiny real request (models.get only proves the key exists, not that its
 * project may generate). Resolves 'ok', or 'quota' when the key works but today's free
 * requests are used up. Costs one Fast request.
 */
export async function checkGeminiKey(apiKey, { signal, fetchImpl } = {}) {
  const doFetch = fetchImpl || globalThis.fetch.bind(globalThis);
  if (!apiKey || /[^\x21-\x7E]/.test(apiKey)) throw new GeminiError('key_invalid', 'invalid key');
  let res;
  try {
    res = await doFetch(`${GEMINI_BASE}/models/${GEMINI_TIERS.fast.model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: 'Reply with the single word OK.' }] }], generationConfig: { maxOutputTokens: 64 } }),
      signal,
    });
  } catch (e) {
    if (e && e.name === 'AbortError') throw e;
    throw new GeminiError('network', (e && e.message) || 'network');
  }
  if (res.ok) return 'ok';
  const err = classifyGeminiError(res.status, await res.text().catch(() => ''));
  if (err.kind === 'quota_daily' || err.kind === 'rate') return 'quota';
  throw err;
}
