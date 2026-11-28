// Draws the app icon and saves the PNG sizes a Home Screen install needs, using the
// installed Chrome (or Edge) through playwright-core. Run once: node tools/icons.mjs

import { chromium } from 'playwright-core';
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ].filter(Boolean);
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error('No Chrome or Edge found. Set CHROME_PATH.');
  return found;
}

// pad: how much of the square the artwork fills (maskable icons need a safe zone)
function iconSvg(size, art = 0.62) {
  const s = size;
  const k = (s * art) / 32;                 // artwork drawn on a 32-unit grid
  const ox = (s - 32 * k) / 2 - 1.2 * k;
  const oy = (s - 32 * k) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2447a8"/><stop offset="1" stop-color="#162d72"/></linearGradient></defs>
  <rect width="${s}" height="${s}" fill="url(#g)"/>
  <g transform="translate(${ox} ${oy}) scale(${k})">
    <circle cx="12.5" cy="16" r="8.5" fill="none" stroke="#ffffff" stroke-width="2.6"/>
    <circle cx="12.5" cy="16" r="3.3" fill="#ffffff"/>
    <path d="M24.2 11a7.5 7.5 0 0 1 0 10M27.8 8a12 12 0 0 1 0 16" fill="none" stroke="#ffd43b" stroke-width="2.6" stroke-linecap="round"/>
  </g>
</svg>`;
}

async function main() {
  const out = path.join(root, 'assets/icons');
  await mkdir(out, { recursive: true });
  const browser = await chromium.launch({ executablePath: findBrowser(), headless: true });
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  const jobs = [
    ['apple-touch-icon.png', 180, 0.62],
    ['icon-192.png', 192, 0.62],
    ['icon-512.png', 512, 0.62],
    ['icon-maskable-512.png', 512, 0.5],
    ['ios-1024.png', 1024, 0.62],
  ];
  for (const [name, size, art] of jobs) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<html><body style="margin:0">${iconSvg(size, art)}</body></html>`);
    const png = await page.screenshot({ clip: { x: 0, y: 0, width: size, height: size } });
    await writeFile(path.join(out, name), png);
    console.log('wrote', name);
  }
  await browser.close();
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => { console.error(e); process.exit(1); });
}
