import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseSSE, readChunk, classifyGeminiError, buildGeminiBody, askGemini, checkGeminiKey, cleanKey, GEMINI_TIERS } from '../src/js/gemini.js';

const sse = (...objs) => objs.map((o) => `data: ${JSON.stringify(o)}\r\n\r\n`).join('');
const chunk = (text, extra = {}) => ({ candidates: [{ content: { role: 'model', parts: [{ text }] }, ...extra }] });

/** A fake fetch that answers each call from a list, recording what was asked. */
function fakeFetch(responses) {
  const calls = [];
  const fn = async (url, init = {}) => {
    calls.push({ url, init, body: init.body ? JSON.parse(init.body) : null });
    const r = responses[Math.min(calls.length - 1, responses.length - 1)];
    if (r instanceof Error) throw r;
    const encoder = new TextEncoder();
    const parts = Array.isArray(r.stream) ? r.stream : [r.body || ''];
    const body = new ReadableStream({
      start(ctrl) { for (const p of parts) ctrl.enqueue(encoder.encode(p)); ctrl.close(); },
    });
    return new Response(body, { status: r.status || 200, headers: { 'Content-Type': 'text/event-stream' } });
  };
  fn.calls = calls;
  return fn;
}

test('SSE events are parsed across arbitrary network chunks', () => {
  const text = sse(chunk('Hello '), chunk('world'));
  let buf = '', out = [];
  for (let i = 0; i < text.length; i += 5) {
    const r = parseSSE(buf + text.slice(i, i + 5));
    buf = r.rest;
    out = out.concat(r.events);
  }
  assert.deepEqual(out.map((e) => readChunk(e).text), ['Hello ', 'world']);
});

test('thought parts are not shown or read', () => {
  const c = readChunk({ candidates: [{ content: { parts: [{ text: 'secret plan', thought: true }, { text: 'Answer' }] }, finishReason: 'STOP' }] });
  assert.equal(c.text, 'Answer');
  assert.equal(c.finishReason, 'STOP');
});

test('Google errors are sorted into actionable kinds', () => {
  const body = (status, message, details = []) => JSON.stringify({ error: { code: 0, status, message, details } });
  assert.equal(classifyGeminiError(400, body('INVALID_ARGUMENT', 'API key not valid. Please pass a valid API key.', [{ reason: 'API_KEY_INVALID' }])).kind, 'key_invalid');
  assert.equal(classifyGeminiError(400, body('FAILED_PRECONDITION', 'User location is not supported for the API use.')).kind, 'location');
  assert.equal(classifyGeminiError(403, body('PERMISSION_DENIED', 'Permission denied on the service.')).kind, 'key_permission');
  assert.equal(classifyGeminiError(404, body('NOT_FOUND', 'models/x is not found')).kind, 'model_missing');
  const daily = classifyGeminiError(429, body('RESOURCE_EXHAUSTED', 'Quota exceeded for metric: generate_content_free_tier_requests, limit: 20', [
    { '@type': 'type.googleapis.com/google.rpc.QuotaFailure', violations: [{ quotaId: 'GenerateRequestsPerDayPerProjectPerModel-FreeTier' }] },
    { '@type': 'type.googleapis.com/google.rpc.RetryInfo', retryDelay: '33s' },
  ]));
  assert.equal(daily.kind, 'quota_daily');
  assert.equal(daily.retryAfterMs, 33000);
  assert.equal(classifyGeminiError(429, body('RESOURCE_EXHAUSTED', 'Quota exceeded for metric: requests per minute', [
    { violations: [{ quotaId: 'GenerateRequestsPerMinutePerProjectPerModel-FreeTier' }] }])).kind, 'rate');
  assert.equal(classifyGeminiError(503, body('UNAVAILABLE', 'The model is overloaded.')).kind, 'overloaded');
  assert.equal(classifyGeminiError(400, body('INVALID_ARGUMENT', 'Unknown name "mediaResolution"')).kind, 'bad_request');
  assert.equal(classifyGeminiError(429, JSON.stringify({ error: { code: 'quota_exceeded', message: 'daily quota' } })).kind, 'quota_daily');
  assert.equal(classifyGeminiError(502, 'Bad gateway').kind, 'server');
  assert.equal(classifyGeminiError(400, body('FAILED_PRECONDITION', 'Gemini API free tier is not available in your country. Please enable billing on your project in Google AI Studio.')).kind, 'location');
  assert.equal(classifyGeminiError(403, body('PERMISSION_DENIED', 'Your project must be verified before using the free tier: https://aistudio.google.com/projects', [{ reason: 'FREE_TIER_VERIFICATION_REQUIRED' }])).kind, 'verify');
});

test('pasted keys are cleaned, and impossible characters are rejected as an invalid key', () => {
  assert.equal(cleanKey('  “AIzaSyABC123”​ '), 'AIzaSyABC123');
  assert.equal(cleanKey('AQ.Ab8RN6Lp-x_y'), 'AQ.Ab8RN6Lp-x_y');
  assert.throws(() => cleanKey('AIzaébc'), (e) => e.kind === 'key_invalid');
});

test('request body follows the documented shape', () => {
  const b = buildGeminiBody({ system: 'SYS', prompt: 'P', imageBase64: 'AAA', thinkingLevel: 'low' });
  assert.deepEqual(b.systemInstruction, { parts: [{ text: 'SYS' }] });
  assert.equal(b.contents[0].role, 'user');
  assert.deepEqual(b.contents[0].parts[0].inlineData, { mimeType: 'image/jpeg', data: 'AAA' });
  assert.deepEqual(b.contents[0].parts[0].mediaResolution, { level: 'MEDIA_RESOLUTION_HIGH' });
  assert.deepEqual(b.contents[0].parts[1], { text: 'P' });
  assert.deepEqual(b.generationConfig.thinkingConfig, { thinkingLevel: 'low', includeThoughts: true });
  assert.equal(b.generationConfig.temperature, undefined, 'temperature is deprecated on Gemini 3');
  assert.equal(b.generationConfig.maxOutputTokens, undefined, 'no cap: thinking counts inside it');
  const lean = buildGeminiBody({ system: 'S', prompt: 'P', imageBase64: 'A', thinkingLevel: 'low', lean: true });
  assert.equal(lean.contents[0].parts[0].mediaResolution, undefined);
  assert.equal(lean.generationConfig?.thinkingConfig, undefined);
});

test('streams text to onText and uses the fast model and key header', async () => {
  const fetchImpl = fakeFetch([{ stream: [sse(chunk('The answer ')), sse(chunk('is $x=2$.', { finishReason: 'STOP' }))] }]);
  const seen = [];
  const out = await askGemini({ apiKey: 'KEY', tier: 'fast', system: 's', prompt: 'p', imageBase64: 'AAA', fetchImpl, onText: (full) => seen.push(full) });
  assert.equal(out.text, 'The answer is $x=2$.');
  assert.deepEqual(seen, ['The answer ', 'The answer is $x=2$.']);
  assert.equal(out.fellBack, false);
  const call = fetchImpl.calls[0];
  assert.match(call.url, /\/v1beta\/models\/gemini-3\.5-flash-lite:streamGenerateContent\?alt=sse$/);
  assert.equal(call.init.headers['x-goog-api-key'], 'KEY');
  assert.equal(call.body.generationConfig.thinkingConfig.thinkingLevel, GEMINI_TIERS.fast.thinkingLevel);
});

test('Smart goes to the next strong model when one has no free requests left, and to the small one last', async () => {
  const quota = JSON.stringify({ error: { code: 429, status: 'RESOURCE_EXHAUSTED', message: 'Quota exceeded, limit: 20 per day' } });
  const fetchImpl = fakeFetch([{ status: 429, body: quota }, { status: 404, body: '{"error":{"code":404,"status":"NOT_FOUND"}}' }, { status: 429, body: quota }, { stream: [sse(chunk('ok', { finishReason: 'STOP' }))] }]);
  const out = await askGemini({ apiKey: 'K', tier: 'smart', system: 's', prompt: 'p', imageBase64: 'A', fetchImpl });
  assert.equal(out.text, 'ok');
  assert.equal(out.fellBack, true);
  assert.deepEqual(fetchImpl.calls.map((c) => /models\/([^:]+):/.exec(c.url)[1]), ['gemini-helium', 'gemini-4-hydrogen', 'gemini-3.8-flash', 'gemini-3.5-flash-lite']);
});

test('a rejected optional field is retried without it', async () => {
  const bad = JSON.stringify({ error: { code: 400, status: 'INVALID_ARGUMENT', message: 'Invalid JSON payload received. Unknown name "mediaResolution"' } });
  const fetchImpl = fakeFetch([{ status: 400, body: bad }, { stream: [sse(chunk('fine', { finishReason: 'STOP' }))] }]);
  const out = await askGemini({ apiKey: 'K', tier: 'fast', system: 's', prompt: 'p', imageBase64: 'A', fetchImpl });
  assert.equal(out.text, 'fine');
  assert.equal(fetchImpl.calls[1].body.contents[0].parts[0].mediaResolution, undefined);
});

test('a model that refuses this key or this request leaves the question to the next one', async () => {
  const ok = { stream: [sse(chunk('ok', { finishReason: 'STOP' }))] };
  for (const refusals of [
    [{ status: 403, body: '{"error":{"code":403,"status":"PERMISSION_DENIED","message":"Permission denied on the model."}}' }],
    [{ status: 402, body: '{"error":{"code":402,"message":"payment_required"}}' }],
    Array(2).fill({ status: 400, body: '{"error":{"code":400,"status":"INVALID_ARGUMENT","message":"Unsupported"}}' }),
  ]) {
    const fetchImpl = fakeFetch([...refusals, ok]);
    const out = await askGemini({ apiKey: 'K', tier: 'smart', system: 's', prompt: 'p', imageBase64: 'A', fetchImpl });
    assert.equal(out.model, 'gemini-4-hydrogen');
    assert.equal(out.fellBack, true);
  }
});

test('an invalid key is reported, not retried', async () => {
  const bad = JSON.stringify({ error: { code: 400, status: 'INVALID_ARGUMENT', message: 'API key not valid. Please pass a valid API key.' } });
  const fetchImpl = fakeFetch([{ status: 400, body: bad }]);
  await assert.rejects(askGemini({ apiKey: 'K', system: 's', prompt: 'p', imageBase64: 'A', fetchImpl }), (e) => e.kind === 'key_invalid');
  assert.equal(fetchImpl.calls.length, 1);
});

test('a blocked photo and an empty answer are reported', async () => {
  const blocked = fakeFetch([{ stream: [sse({ promptFeedback: { blockReason: 'SAFETY' } })] }]);
  await assert.rejects(askGemini({ apiKey: 'K', system: 's', prompt: 'p', imageBase64: 'A', fetchImpl: blocked }), (e) => e.kind === 'blocked');
  const nothing = { stream: [sse({ candidates: [{ content: { parts: [] }, finishReason: 'STOP' }] })] };
  const empty = fakeFetch([nothing, nothing, nothing]);
  await assert.rejects(askGemini({ apiKey: 'K', system: 's', prompt: 'p', imageBase64: 'A', fetchImpl: empty }), (e) => e.kind === 'empty');
});

test('a stop of one model is not a refusal: the next one is asked', async () => {
  const stop = (finishReason) => ({ stream: [sse({ candidates: [{ finishReason }] })] });
  const ask = (fetchImpl) => askGemini({ apiKey: 'K', tier: 'smart', system: 's', prompt: 'p', imageBase64: 'A', fetchImpl });
  for (const reason of ['RECITATION', 'LANGUAGE', 'OTHER']) {
    const out = await ask(fakeFetch([stop(reason), { stream: [sse(chunk('ok')), sse({ candidates: [{ content: { parts: [] }, finishReason: 'STOP' }] })] }]));
    assert.equal(out.text, 'ok', reason);
    assert.equal(out.fellBack, true, reason);
  }
  const refused = fakeFetch([stop('SAFETY'), stop('SAFETY')]);
  await assert.rejects(ask(refused), (e) => e.kind === 'blocked');
  assert.equal(refused.calls.length, 1);
});

test('no retry once words have started arriving', async () => {
  const fetchImpl = fakeFetch([{ stream: [sse(chunk('Half an answer')), 'data: {"error":{"code":503,"status":"UNAVAILABLE","message":"overloaded"}}\n\n'] }]);
  await assert.rejects(askGemini({ apiKey: 'K', system: 's', prompt: 'p', imageBase64: 'A', fetchImpl }), (e) => e.kind === 'overloaded');
  assert.equal(fetchImpl.calls.length, 1);
});

test('an answer cut in the middle is never taken for a whole one', async () => {
  const gaveUp = JSON.stringify({ error: { code: 503, status: 'UNAVAILABLE', message: 'high demand' } }, null, 2) + '\n';
  const ask = (...replies) => {
    const fetchImpl = fakeFetch(replies);
    return askGemini({ apiKey: 'K', system: 's', prompt: 'p', imageBase64: 'A', fetchImpl });
  };
  for (const end of [gaveUp, '']) {
    await assert.rejects(ask({ stream: [sse(chunk('Half an answer')), end] }), (e) => e.kind === 'overloaded' && e.partial === 'Half an answer');
  }
  // before the first word, it is simply asked again
  assert.equal((await ask({ stream: [gaveUp] }, { stream: [sse(chunk('ok', { finishReason: 'STOP' }))] })).text, 'ok');
});

test('a network failure is reported as such', async () => {
  const fetchImpl = fakeFetch([new TypeError('Failed to fetch')]);
  await assert.rejects(askGemini({ apiKey: 'K', system: 's', prompt: 'p', imageBase64: 'A', fetchImpl }), (e) => e.kind === 'network');
});

test('checking a key makes a tiny real request, and a used-up quota still means the key works', async () => {
  const ok = fakeFetch([{ body: '{"candidates":[{"content":{"parts":[{"text":"OK"}]}}]}' }]);
  assert.equal(await checkGeminiKey('KEY', { fetchImpl: ok }), 'ok');
  assert.match(ok.calls[0].url, /\/v1beta\/models\/gemini-3\.5-flash-lite:generateContent$/);
  assert.equal(ok.calls[0].init.headers['x-goog-api-key'], 'KEY');
  const quota = fakeFetch([{ status: 429, body: JSON.stringify({ error: { code: 429, status: 'RESOURCE_EXHAUSTED', message: 'Quota exceeded, limit: 500 per day' } }) }]);
  assert.equal(await checkGeminiKey('KEY', { fetchImpl: quota }), 'quota');
  await assert.rejects(checkGeminiKey('KEYé', { fetchImpl: ok }), (e) => e.kind === 'key_invalid');
});

test('a model that stays silent is given up and the next one answers', async () => {
  const answers = fakeFetch([{ stream: [sse(chunk('fine', { finishReason: 'STOP' }))] }]);
  let calls = 0;
  const fetchImpl = (url, init) => (calls++ ? answers(url, init) : new Promise((resolve, reject) => {
    init.signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')), { once: true });
  }));
  const out = await askGemini({ apiKey: 'K', tier: 'smart', system: 's', prompt: 'p', imageBase64: 'A', fetchImpl, silenceMs: 30 });
  assert.equal(out.text, 'fine');
  assert.equal(out.fellBack, true);
  assert.equal(calls, 2);
  // stopping is still a stop, not an error
  const stop = new AbortController();
  calls = 0;
  const stopped = askGemini({ apiKey: 'K', system: 's', prompt: 'p', imageBase64: 'A', fetchImpl, signal: stop.signal });
  setTimeout(() => stop.abort(), 10);
  await assert.rejects(stopped, (e) => e.name === 'AbortError');
});
