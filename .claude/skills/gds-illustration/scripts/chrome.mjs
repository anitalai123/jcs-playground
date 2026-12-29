// Finds an installed Chrome, Edge or Chromium and takes a screenshot of some HTML.
import { existsSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

const CANDIDATES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
].filter(Boolean);

export function screenshot(html, out, width, height) {
  const bin = CANDIDATES.find((p) => existsSync(p));
  if (!bin) throw new Error('No Chrome, Edge or Chromium found. Set CHROME_PATH to the browser program.');
  const dir = mkdtempSync(join(tmpdir(), 'gds-ill-'));
  try {
    const page = join(dir, 'page.html');
    writeFileSync(page, html);
    const isRoot = process.getuid?.() === 0;
    const r = spawnSync(bin, ['--headless', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--no-first-run',
      ...(isRoot ? ['--no-sandbox'] : []), `--user-data-dir=${join(dir, 'profile')}`, `--window-size=${width},${height}`,
      `--screenshot=${resolve(out)}`, pathToFileURL(page).href], { encoding: 'utf8', timeout: 60000 });
    if (!existsSync(out)) throw new Error(`Screenshot failed: ${r.stderr || r.error}`);
  } finally { rmSync(dir, { recursive: true, force: true, maxRetries: 3 }); }
}
