#!/usr/bin/env node
// Checks SVG illustrations against the measurable GOV.UK illustration rules.
// Usage: node check-illustration.mjs [--channel web|app|social] <file.svg|.html|.njk|.jsx|...> [more files]
// Reads inline <svg> blocks in any text file. Exit code 1 if anything FAILS.
import { readFileSync } from 'node:fs';

const FAMILIES = {
  blue: '1D70B8 5694CA 8EB8DC D2E2F1 F4F8FB 1A65A6 16548A 0F385C',
  green: '0F7A52 4B9B7D 87BCA8 CFE4DC F3F8F6 0B5C3E 083D29',
  teal: '158187 50A1A5 8AC0C3 D0E6E7 F3F9F9 106165 0B4144',
  purple: '54319F 7F65B7 AA98CF DDD6EC F6F5FA 3F2577 2A1950',
  magenta: 'CA357C D7689D E59ABE F4D7E5 FCF5F8 98285D 651B3E',
  red: 'CA3535 D76868 E59A9A F4D7D7 FCF5F5 982828 651B1B',
  orange: 'F47738 F7996A FABB9C FDE4D7 FEF8F5 B7592A 7A3C1C',
  yellow: 'FFDD00 FFE640 FFEE80 FFF8CC FFFDF2 BFA600 806F00',
  brown: '99704A B39477 CCB8A5 FAF8F6',
  neutral: '0B0C0C 484949 858686 CECECE F3F3F3 FFFFFF',
  accent: '00FFE0 11E0F1',
};
const APP_SOCIAL_ACCENTS = '66F39E BA4AFF FF52EE FF5E5E FFAF4A FCFF52';
const NAMED = { white: 'FFFFFF' };
// Skin and hair tones are not design colours, so they do not count towards the 4 to 6.
const PEOPLE = new Set('99704A B39477 CCB8A5 F4D7D7 FABB9C 7A3C1C 806F00'.split(' '));

const args = process.argv.slice(2);
let channel = 'web';
const ci = args.indexOf('--channel');
if (ci >= 0) channel = args.splice(ci, 2)[1];
if (!['web', 'app', 'social'].includes(channel) || !args.length) {
  console.error('Usage: node check-illustration.mjs [--channel web|app|social] <files...>');
  process.exit(2);
}
const familyOf = {};
for (const [f, list] of Object.entries(FAMILIES)) for (const h of list.split(' ')) familyOf[h] = f;
if (channel !== 'web') for (const h of APP_SOCIAL_ACCENTS.split(' ')) familyOf[h] = 'accent';
if (channel === 'app') { familyOf['37A3FF'] = 'blue'; familyOf['061625'] = 'blue'; } // dark mode

const attr = (tag, name) => {
  const camel = name.replace(/-(\w)/g, (_, c) => c.toUpperCase());
  const m = tag.match(new RegExp(`(?:^|[\\s;"'{])(?:${name}|${camel})\\s*[=:]\\s*\\{?["']?\\s*([^"';}>]+)`));
  return m ? m[1].trim() : null;
};

function check(raw) {
  const svg = raw.replace(/<!--[\s\S]*?-->/g, '');
  const fails = [], warns = [];
  if (/<(linear|radial)Gradient|gradient\(/i.test(svg)) fails.push('Gradient found. Use flat colour.');
  if (/<pattern[\s>]/i.test(svg)) fails.push('Pattern fill found. Use flat colour.');
  if (/<filter[\s>]|drop-shadow|box-shadow/i.test(svg)) fails.push('Filter or shadow found. Show depth by overlapping flat shapes.');
  if (/<image[\s>]/i.test(svg)) fails.push('Embedded image found. Draw it as vector shapes.');
  if (/<text[\s>]/i.test(svg)) warns.push('Text found. It cannot be translated or restyled: use lines or blocks, and put words in the page.');
  if (/(?:^|[\s"';])(?:fill-|stroke-)?opacity\s*[=:]/i.test(svg)) warns.push('Opacity found. Use a solid tint from the palette, so the colour stays on palette.');
  if (!/viewBox=/.test(svg)) fails.push('No viewBox, so it will not scale.');
  const open = svg.match(/<svg[^>]*>/)[0];
  const hidden = /aria-hidden=["'{]*true/.test(open);
  if (!hidden && !/<title/.test(svg) && !/aria-label/.test(open)) fails.push('No text alternative. Add role="img" with a <title>, or aria-hidden="true" if nearby content already says it.');

  const used = new Set(), off = new Set();
  let outlined = 0, thinDark = 0;
  for (const tag of svg.match(/<[a-zA-Z][^>]*>/g) || []) {
    const cols = {};
    for (const p of ['fill', 'stroke', 'stop-color']) {
      const v = attr(tag, p);
      if (!v || /^(none|transparent|inherit|currentColor|url\()/i.test(v)) continue;
      let h = v.startsWith('#') ? v.slice(1).toUpperCase() : NAMED[v.toLowerCase()];
      if (h && h.length === 3) h = [...h].map((c) => c + c).join('');
      cols[p] = h || v;
      if (h && familyOf[h]) used.add(h); else off.add(v);
    }
    if (cols.fill && cols.stroke && cols.fill !== cols.stroke) outlined++;
    if (cols.stroke && !cols.fill && ['0B0C0C', '484949', '0F385C'].includes(cols.stroke) && parseFloat(attr(tag, 'stroke-width') ?? 1) < 2) thinDark++;
  }
  if (off.size) fails.push(`Off-palette colours for ${channel}: ${[...off].join(', ')}. See references/palette.md.`);
  if (channel === 'web' && used.has('11E0F1')) warns.push('Accent blue #11E0F1 is not in the web palette, though the GDS illustration page suggests it. Prefer accent teal #00FFE0 on web.');
  if (outlined) fails.push(`${outlined} filled shape(s) also have a stroke. Outlines are not allowed: separate shapes with colour.`);
  if (thinDark) warns.push(`${thinDark} thin dark line(s). Check they are not acting as outlines or fine detail.`);

  const dots = (svg.match(/<(circle|ellipse)[\s>]/gi) || []).length + (svg.match(/\sd="[^"]*[Aa][\d\s.-]/g) || []).length;
  if (!dots) warns.push('No circles or arcs. The dot is the building block of the style: see "The dot" in SKILL.md.');
  const fams = new Set([...used].filter((h) => !PEOPLE.has(h)).map((h) => familyOf[h]).filter((f) => f !== 'neutral'));
  if (fams.size > 6) fails.push(`${fams.size} colour families (${[...fams].join(', ')}). Aim for 4 to 6 at most.`);
  if (!fams.has('blue')) fails.push('No GOV.UK blue. Blue should be the foundation.');
  else if (![...used].some((h) => ['1D70B8', '16548A', '1A65A6'].includes(h))) warns.push('Only pale or navy blues used. Primary blue #1D70B8 normally leads.');
  return { fails, warns, info: `${used.size} palette values, families: ${[...fams].join(', ') || 'none'}` };
}

let bad = false;
for (const file of args) {
  const blocks = readFileSync(file, 'utf8').match(/<svg[\s\S]*?<\/svg>/g) || [];
  if (!blocks.length) { console.log(`${file}: no <svg> found`); bad = true; }
  blocks.forEach((b, i) => {
    const r = check(b);
    if (r.fails.length) bad = true;
    console.log(`${r.fails.length ? 'FAIL' : 'PASS'}  ${file}${blocks.length > 1 ? ` [svg ${i + 1}]` : ''}  (${r.info})`);
    r.fails.forEach((m) => console.log(`  FAIL  ${m}`));
    r.warns.forEach((m) => console.log(`  WARN  ${m}`));
  });
}
console.log('This checks measurable rules only. Look at the preview for faces, proportions, clarity and representation.');
process.exit(bad ? 1 : 0);
