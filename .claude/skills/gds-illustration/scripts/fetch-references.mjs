#!/usr/bin/env node
// Downloads the official GOV.UK illustration examples and builds contact sheets Claude can look at.
// Run once per team, and again when GDS updates the guidance: node fetch-references.mjs
// Images are Crown copyright, reused under the Open Government Licence v3.0 (except where otherwise stated).
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { screenshot } from './chrome.mjs';

const BASE = process.env.GDS_BASE || 'https://brand.design-system.service.gov.uk';
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'references', 'official');
// Each entry is [name, path under the brand site]. The Graphic device page covers the dot itself.
const PAGES = [['overview', 'illustration/'], ...['illustration-principles', 'creating-illustrations', 'layout-of-a-scene', 'characters',
  'hands-and-gestures', 'objects-and-props', 'incorrect-approaches', 'illustration-examples', 'accessibility', 'formats']
  .map((p) => [p, `illustration/${p}/`]), ['dot-use-examples', 'graphic-device/dot-use-examples/']];
const get = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(`${r.status} for ${u}`); return r; };

const found = [];
for (const [page, path] of PAGES) {
  const url = `${BASE}/${path}`;
  const html = await (await get(url)).text();
  const main = html.match(/<main[\s\S]*<\/main>/i)?.[0] ?? html;
  let n = 0;
  for (const tag of main.match(/<img\b[^>]*>/gi) || []) {
    const src = tag.match(/\ssrc=["']?([^"'\s>]+)/i)?.[1];
    if (!src || src.startsWith('data:')) continue;
    const alt = tag.match(/\salt="([^"]*)"/i)?.[1] ?? '';
    const abs = new URL(src, url);
    const ext = abs.pathname.split('.').pop().toLowerCase();
    if (!['svg', 'png', 'jpg', 'jpeg', 'webp'].includes(ext)) continue;
    found.push({ page, name: `${page}-${String(++n).padStart(2, '0')}.${ext}`, alt, data: Buffer.from(await (await get(abs)).arrayBuffer()) });
  }
  console.log(`${page}: ${n} images`);
  if (!n) console.warn(`  No images found. The page layout may have changed: check ${url}`);
}
if (!found.length) { console.error('Nothing downloaded, so existing files were kept.'); process.exit(1); }

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const f of found) writeFileSync(join(OUT, f.name), f.data);
const sheets = [];
for (const [page] of PAGES) {
  const items = found.filter((f) => f.page === page);
  if (!items.length) continue;
  const cols = items.length < 3 ? items.length : 3;
  const html = `<!doctype html><style>body{margin:12px;font:13px Arial}div{display:grid;grid-template-columns:repeat(${cols},1fr);gap:10px}img{width:100%;height:300px;object-fit:contain;background:#eee}</style><div>${items.map((f) => `<figure style="margin:0"><img src="${pathToFileURL(join(OUT, f.name)).href}">${f.name}</figure>`).join('')}</div>`;
  try { screenshot(html, join(OUT, `sheet-${page}.png`), 1240, 24 + Math.ceil(items.length / cols) * 330); sheets.push(`sheet-${page}.png`); }
  catch (e) { console.warn(`No contact sheet for ${page}: ${e.message}`); }
}
writeFileSync(join(OUT, 'index.md'), `# Official GOV.UK illustration references\n\nDownloaded ${new Date().toISOString().slice(0, 10)} from ${BASE}/illustration/ and ${BASE}/graphic-device/dot-use-examples/\n\nContains public sector information licensed under the Open Government Licence v3.0.\n\nSheets to look at: ${sheets.join(', ')}\n\n${found.map((f) => `- ${f.name}: ${f.alt}`).join('\n')}\n`);
console.log(`Saved ${found.length} images and ${sheets.length} contact sheets to ${OUT}`);
