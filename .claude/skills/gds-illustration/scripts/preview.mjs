#!/usr/bin/env node
// Makes one PNG review sheet: large, small, greyscale and colour-blind views.
// Usage: node preview.mjs <file.svg> [out.png]
import { readFileSync } from 'node:fs';
import { screenshot } from './chrome.mjs';
const [file, out = file?.replace(/\.svg$/i, '') + '.preview.png'] = process.argv.slice(2);
if (!file) { console.error('Usage: node preview.mjs <file.svg> [out.png]'); process.exit(2); }
const src = `data:image/svg+xml;base64,${readFileSync(file).toString('base64')}`;
const fig = (label, w, style = '') => `<figure><img src="${src}" style="width:${w}px;${style}"><figcaption>${label}</figcaption></figure>`;
screenshot(`<!doctype html><style>body{margin:16px;font:14px Arial;background:#fff}figure{display:inline-block;margin:0 16px 12px 0;vertical-align:top}img{display:block;outline:1px solid #ccc}</style>
<svg width="0" height="0" style="position:absolute"><filter id="d" color-interpolation-filters="linearRGB"><feColorMatrix values=".367 .861 -.228 0 0 .280 .673 .047 0 0 -.012 .043 .969 0 0 0 0 0 1 0"/></filter>
<filter id="p" color-interpolation-filters="linearRGB"><feColorMatrix values=".152 1.053 -.205 0 0 .115 .786 .099 0 0 -.004 -.048 1.052 0 0 0 0 0 1 0"/></filter></svg>
<div>${fig('Large', 820)}${fig('Small: 120px', 120)}${fig('Smallest: 64px', 64)}</div>
<div>${fig('Greyscale (contrast)', 340, 'filter:grayscale(1)')}${fig('Deuteranopia', 340, 'filter:url(#d)')}${fig('Protanopia', 340, 'filter:url(#p)')}</div>`, out, 1120, 920);
console.log(`Saved ${out}. Open it and look at it.`);
