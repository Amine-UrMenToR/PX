// Claude through claude.ai (the artifact `sample` capability): no API key. The page uses the
// viewer's own Claude account, and only works when it is opened from its claude.ai link.

/** True when this page is running inside claude.ai's artifact viewer. */
export function onArtifactHost() {
  return typeof window !== 'undefined' && !!window.claude && typeof window.claude.use === 'function';
}

/**
 * Resolves {sample, tts, images} — any of them may be missing — or null when the page is not
 * on claude.ai. `use()` resolves null after about ten seconds when nothing answers.
 */
export async function connectClaude() {
  if (!onArtifactHost()) return null;
  const safeUse = (name) => Promise.resolve().then(() => window.claude.use(name)).catch(() => null);
  const [sample, tts] = await Promise.all([safeUse('sample'), safeUse('tts')]);
  // images: true / false when the view said so, null when it can't tell (older runtime).
  let images = null;
  if (typeof sample === 'function' && typeof sample.limits === 'function') {
    try {
      const limits = await sample.limits();
      images = !!(limits && limits.images);
    } catch {
      images = false;
    }
  }
  return {
    sample: typeof sample === 'function' ? sample : null,
    tts: tts || null,
    images,
  };
}

export class ClaudeError extends Error {
  constructor(code, message = '', partial = '') {
    super(message || code);
    this.name = 'ClaudeError';
    this.kind = code;
    this.partial = partial || '';
  }
}

/** Asks Claude about one photo. onText(fullText, delta) fires as the answer is written. */
export async function askClaude(sample, { prompt, image, tier = 'fast', signal, onText }) {
  try {
    const res = await sample(prompt, {
      images: [image],
      modelTier: tier === 'smart' ? 'default' : 'quick',
      cache: false,
      signal,
      onText: ({ text, delta }) => { if (onText) onText(text, delta); },
    });
    return {
      text: res.text,
      finishReason: res.truncated ? 'MAX_TOKENS' : 'STOP',
      model: 'Claude',
      fellBack: false,
    };
  } catch (e) {
    if (e && e.code === 'cancelled') throw new DOMException('Aborted', 'AbortError');
    throw new ClaudeError((e && e.code) || 'upstream_error', (e && e.message) || '', e && e.text);
  }
}
