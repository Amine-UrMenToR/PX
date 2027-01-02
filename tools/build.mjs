// Builds two self-contained pages from src/:
//   dist/index.html            the installable web app (asks Gemini with the person's key)
//   artifact/snap-aloud.html   the claude.ai version (asks Claude, no key)
// Everything (JS, CSS, KaTeX fonts) is inlined, so each page is a single file.
// Also the two files the iPhone app takes from here (ios/SnapAloud/Resources/):
//   snapspeech.js   what to ask the AI, and how the answer is read aloud
//   answer.html     the answer as it is shown, formulas drawn (not in git: 700 KB, mostly fonts)

import { build } from 'esbuild';
import { readFileSync } from 'node:fs';
import { readFile, writeFile, mkdir, copyFile, readdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const r = (...p) => path.join(root, ...p);

const TITLE = 'Snap Aloud';
const DESCRIPTION = 'Take a photo; an AI answers and reads the answer aloud, maths included.';

// The claude.ai page loads its libraries from cdnjs (the platform's rule), pinned and
// integrity-checked; the same versions are bundled into the standalone web app.
const CDN_SCRIPTS = [
  ['https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.19.1/katex.min.js', 'sha384-a1WQdjRj162i159OYq041X6I4K8NenkrI09LlPmiHg0YOb7CR+wJOraXwK9abpnE'],
  ['https://cdnjs.cloudflare.com/ajax/libs/marked/18.1.2/lib/marked.umd.min.js', 'sha384-SXMySH3sBMoc7eEEIyijLQ0s37LztQs9DdDZRaVHSjrMdll8aABgq7MFvDMymxx1'],
  ['https://cdnjs.cloudflare.com/ajax/libs/dompurify/3.4.17/purify.min.js', 'sha384-P0JNneQf81HOl9VwNXK76cQ9VMD6Nfsnepxb0cCOg8+UzEdzgPHAPV4wVQrvYQSx'],
];

// Maps `import katex from 'katex'` etc. to the globals the CDN scripts define.
const cdnGlobals = {
  name: 'cdn-globals',
  setup(b) {
    const shims = {
      katex: 'export default window.katex;',
      marked: 'const m = window.marked; export const marked = (m && m.marked) || m; export const Marked = m && m.Marked;',
      dompurify: 'export default window.DOMPurify;',
    };
    b.onResolve({ filter: /^(katex|marked|dompurify)$/ }, (args) => ({ path: args.path, namespace: 'cdn-global' }));
    b.onLoad({ filter: /.*/, namespace: 'cdn-global' }, (args) => ({ contents: shims[args.path], loader: 'js' }));
  },
};

async function bundleJs({ cdn = false } = {}) {
  const res = await build({
    entryPoints: [r('src/js/main.js')],
    bundle: true,
    write: false,
    format: 'iife',
    minify: true,
    target: ['es2020', 'safari15', 'chrome100', 'firefox100'],
    legalComments: 'eof',
    charset: 'utf8',
    logLevel: 'warning',
    plugins: cdn ? [cdnGlobals] : [],
  });
  // An inline <script> ends at the first "</script", even inside a string.
  return res.outputFiles[0].text.replace(/<\/(script)/gi, '<\\/$1');
}

function katexCss() {
  const dir = r('node_modules/katex/dist');
  const css = readFileSync(path.join(dir, 'katex.min.css'), 'utf8');
  // Keep only the woff2 fonts, embedded, so the page needs no font files.
  return css.replace(/src:\s*url\(([^)]+?\.woff2)\)\s*format\(["']?woff2["']?\)[^;}]*/g, (_, rel) => {
    const data = readFileSync(path.join(dir, rel));
    return `src:url(data:font/woff2;base64,${data.toString('base64')}) format("woff2")`;
  });
}

const RESET = ':root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}' +
  'body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}';

const CSP = [
  "default-src 'self'",
  "script-src 'unsafe-inline'",
  "style-src 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src data:",
  "media-src data: blob:",
  'connect-src https://generativelanguage.googleapis.com',
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

function webAppPage({ css, js, markup }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<title>${TITLE}</title>
<meta name="description" content="${DESCRIPTION}">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#f2f3f7" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0b0e14" media="(prefers-color-scheme: dark)">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-title" content="${TITLE}">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<style>${RESET}</style>
<style>${css}</style>
</head>
<body>
${markup}
<script>${js}</script>
</body>
</html>
`;
}

function artifactPage({ css, js, markup }) {
  // The claude.ai publisher wraps this in its own <!doctype><head><body> skeleton.
  const libs = CDN_SCRIPTS.map(([src, sri]) =>
    `<script src="${src}" integrity="${sri}" crossorigin="anonymous" referrerpolicy="no-referrer"></script>`).join('\n');
  return `<title>${TITLE}</title>
<meta name="claude:viewport-fit-sides" content="cover">
<style>${css}</style>
${markup}
${libs}
<script>${js}</script>
`;
}

/** The page that shows an answer in the iPhone app: no network at all, everything inside. */
async function answerPage() {
  const res = await build({
    entryPoints: [r('src/js/answer-view.js')],
    bundle: true,
    write: false,
    format: 'iife',
    minify: true,
    target: ['es2020', 'safari16'],
    legalComments: 'none',
    charset: 'utf8',
    logLevel: 'warning',
  });
  const js = res.outputFiles[0].text.replace(/<\/(script)/gi, '<\\/$1');
  const css = `${katexCss()}\n${await readFile(r('src/answer.css'), 'utf8')}\n${await readFile(r('src/uml.css'), 'utf8')}`;
  const csp = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; base-uri 'none'; form-action 'none'";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<title>${TITLE}</title>
<style>${css}</style>
</head>
<body>
<main id="answer"></main>
<script>${js}</script>
</body>
</html>
`;
}

const MANIFEST = {
  name: TITLE,
  short_name: TITLE,
  description: DESCRIPTION,
  start_url: './',
  scope: './',
  display: 'standalone',
  background_color: '#f2f3f7',
  theme_color: '#1d3a8f',
  icons: [
    { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
};

async function main() {
  const [js, jsCdn, appCss, markup] = await Promise.all([
    bundleJs(),
    bundleJs({ cdn: true }),
    Promise.all(['src/styles.css', 'src/uml.css'].map((f) => readFile(r(f), 'utf8'))).then((all) => all.join('\n')),
    readFile(r('src/page.html'), 'utf8'),
  ]);
  const css = `${katexCss()}\n${appCss}`;

  await mkdir(r('dist/icons'), { recursive: true });
  await mkdir(r('artifact'), { recursive: true });
  await writeFile(r('dist/index.html'), webAppPage({ css, js, markup }));
  await writeFile(r('dist/manifest.webmanifest'), JSON.stringify(MANIFEST, null, 2));
  await writeFile(r('artifact/snap-aloud.html'), artifactPage({ css, js: jsCdn, markup }));

  // The same speech logic for the native iPhone app (loaded into JavaScriptCore).
  const native = await build({
    entryPoints: [r('src/js/native-bridge.js')],
    bundle: true,
    write: false,
    format: 'iife',
    minify: false,
    target: ['es2020', 'safari15'],
    legalComments: 'none',
    charset: 'utf8',
    logLevel: 'warning',
  });
  await mkdir(r('ios/SnapAloud/Resources'), { recursive: true });
  await writeFile(r('ios/SnapAloud/Resources/snapspeech.js'), native.outputFiles[0].text);
  await writeFile(r('ios/SnapAloud/Resources/answer.html'), await answerPage());

  let icons = [];
  try { icons = await readdir(r('assets/icons')); } catch { /* not generated yet */ }
  for (const f of icons) {
    if (f.startsWith('ios-')) continue;
    await copyFile(r('assets/icons', f), r('dist/icons', f));
  }
  if (icons.includes('ios-1024.png')) {
    const set = r('ios/SnapAloud/Assets.xcassets/AppIcon.appiconset');
    await mkdir(set, { recursive: true });
    await copyFile(r('assets/icons/ios-1024.png'), path.join(set, 'icon-1024.png'));
  }
  if (!icons.length) console.warn('No icons in assets/icons — run: node tools/icons.mjs');

  const kb = async (p) => `${Math.round((await stat(r(p))).size / 1024)} KB`;
  console.log(`dist/index.html            ${await kb('dist/index.html')}`);
  console.log(`artifact/snap-aloud.html   ${await kb('artifact/snap-aloud.html')}`);
  console.log(`iPhone answer.html         ${await kb('ios/SnapAloud/Resources/answer.html')}`);
  console.log(`icons copied: ${icons.length}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
