// 5 design options for the curiosity quest's answers, to compare. Each works for all 3 questions.
// A: Tiles (bento cards with a toggle), B: Shapes (a scatter of soft shapes), C: Blobs (pebble tiles with an icon),
// D: Faces (round characters), E: Chat (a stack of speech bubbles).
// Every answer is a <button data-value aria-pressed>, so the flow handles clicks the same way for all of them.

const INK = '#0b0c0c', NAVY = '#0F385C', BLUE = '#1D70B8', RED = '#D4351C', GREEN = '#11875A', YELLOW = '#FFDD00', WHITE = '#FAF7F0'

// Colour, flat icon (48 by 48) and something a friend might say, per answer
export const meta = {
  // What world would you love to dive into?
  music: { bg: '#F2C4DE', line: 'Found a free gig in the park on Sunday. Coming?',
    icon: `<path d="M18 35V13l20-5v22" stroke="${NAVY}" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M18 13l20-5v6l-20 5z" fill="${NAVY}"/><circle cx="13" cy="35" r="6" fill="${NAVY}"/><circle cx="33" cy="30" r="6" fill="${NAVY}"/>` },
  food: { bg: '#FBE3D4', line: 'Dumpling-making class on Thursday. Want in?',
    icon: `<path d="M6 24h36c0 10-8 16-18 16S6 34 6 24z" fill="${BLUE}"/><rect x="4" y="22" width="40" height="4" rx="2" fill="${NAVY}"/><path d="M17 8c-2 3 2 5 0 9M24 6c-2 3 2 6 0 10M31 8c-2 3 2 5 0 9" stroke="#505a5f" stroke-width="2.5" fill="none" stroke-linecap="round"/>` },
  nature: { bg: '#BFE6CF', line: 'Spotted a woodpecker on my walk today. An actual woodpecker.',
    icon: `<rect x="22" y="28" width="5" height="15" rx="2" fill="#6f3d1b"/><circle cx="24" cy="17" r="11" fill="${GREEN}"/><circle cx="15" cy="25" r="8" fill="${GREEN}"/><circle cx="33" cy="25" r="8" fill="${GREEN}"/><circle cx="20" cy="14" r="3" fill="#85C79B"/>` },
  sports: { bg: '#C9E2F8', line: 'Climbing taster session, £5, kit included. Scared, but going.',
    icon: `<circle cx="24" cy="24" r="17" fill="#fff" stroke="${NAVY}" stroke-width="3"/><path d="M24 16l7 5-3 8h-8l-3-8z" fill="${NAVY}"/><path d="M24 16V8M31 21l7-3M28 29l4 7M20 29l-4 7M17 21l-7-3" stroke="${NAVY}" stroke-width="2.5"/>` },
  art: { bg: '#D9C6F5', line: 'Gallery late on Friday. Free entry, weird art.',
    icon: `<path d="M24 6C13 6 5 14 5 24s8 18 17 18c3 0 4-2 3-4-1-3 0-5 3-5h5c6 0 10-4 10-10C43 13 35 6 24 6z" fill="${WHITE}" stroke="${NAVY}" stroke-width="2"/><circle cx="15" cy="22" r="3.5" fill="${NAVY}"/><circle cx="22" cy="14" r="3.5" fill="${BLUE}"/><circle cx="32" cy="15" r="3.5" fill="${GREEN}"/><circle cx="36" cy="24" r="3.5" fill="#FFAF4A"/>` },
  crafts: { bg: '#F3DFA8', line: 'Made a mug at pottery. It’s wonky, but I love it.',
    icon: `<circle cx="22" cy="26" r="15" fill="${BLUE}"/><path d="M10 20c8 2 16 8 20 18M12 32c6-6 14-10 24-10M18 12c2 8 2 18-2 28" stroke="#C9E2F8" stroke-width="2" fill="none"/><path d="M34 6l8 30" stroke="${NAVY}" stroke-width="3" stroke-linecap="round"/>` },
  tech: { bg: '#C9E2F8', line: 'Built my first website last night. It’s one page, but it’s mine.',
    icon: `<rect x="9" y="11" width="30" height="20" rx="3" fill="${NAVY}"/><rect x="12" y="14" width="24" height="14" rx="1" fill="${BLUE}"/><path d="M5 34h38l-3 5H8z" fill="${NAVY}"/><path d="M17 19l-3 2 3 2M31 19l3 2-3 2M26 17l-4 8" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>` },
  history: { bg: '#F3DFA8', line: 'Did you know there’s a tunnel under the old town hall?',
    icon: `<path d="M24 5l19 10H5z" fill="${NAVY}"/><rect x="6" y="17" width="36" height="3" fill="${NAVY}"/><path d="M10 22h5v14h-5zM21.5 22h5v14h-5zM33 22h5v14h-5z" fill="${NAVY}"/><rect x="4" y="38" width="40" height="5" rx="1" fill="${NAVY}"/>` },
  everything: { bg: '#F3F59A', line: 'Can’t pick one thing. Want to try a different thing every week?',
    icon: `<path d="M18 6q2 12 12 12-10 0-12 12-2-12-12-12 10 0 12-12z" fill="${NAVY}"/><path d="M35 22q1.5 8 8 8-6.5 0-8 8-1.5-8-8-8 6.5 0 8-8z" fill="${BLUE}"/><path d="M16 32q1 5 5 5-4 0-5 5-1-5-5-5 4 0 5-5z" fill="${GREEN}"/>` },
  // What's your ideal adventure setting?
  indoors: { bg: '#F2C4DE', line: 'Rainy day plan: workshop, then hot chocolate.',
    icon: `<path d="M6 22L24 8l18 14v20H6z" fill="${BLUE}"/><path d="M3 23L24 6l21 17" stroke="${NAVY}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="20" y="28" width="9" height="14" rx="1" fill="${YELLOW}"/><rect x="11" y="24" width="6" height="6" fill="${WHITE}"/><rect x="32" y="24" width="6" height="6" fill="${WHITE}"/>` },
  outdoors: { bg: '#BFE6CF', line: 'Forecast says sunny. I’m not wasting it inside.',
    icon: `<circle cx="34" cy="13" r="7" fill="${YELLOW}"/><path d="M2 42c6-12 14-18 22-18s16 6 22 18z" fill="${GREEN}"/><path d="M14 42c4-8 10-12 18-12s12 4 14 12z" fill="#85C79B"/>` },
  either: { bg: '#F3F59A', line: 'Honestly, wherever. I just want to go somewhere.',
    icon: `<circle cx="24" cy="24" r="18" fill="#fff" stroke="${NAVY}" stroke-width="3"/><path d="M24 10l5 14h-10z" fill="${GREEN}"/><path d="M24 38l-5-14h10z" fill="${BLUE}"/><circle cx="24" cy="24" r="2.5" fill="${NAVY}"/>` },
  // What kind of quest are you up for?
  try: { bg: '#C9E2F8', line: 'Never done it before, so obviously I’m doing it.',
    icon: `<path d="M24 4c8 6 10 16 8 26H16c-2-10 0-20 8-26z" fill="${WHITE}" stroke="${NAVY}" stroke-width="2"/><circle cx="24" cy="18" r="4" fill="${BLUE}"/><path d="M16 24l-6 8v4l7-4zM32 24l6 8v4l-7-4z" fill="${RED}"/><path d="M19 32h10l-5 10z" fill="#FFAF4A"/>` },
  make: { bg: '#F7C9A9', line: 'I want to leave with something I made myself.',
    icon: `<path d="M33 7l8 8-20 20-10 2 2-10z" fill="${NAVY}"/><path d="M11 27l10 10-10 2z" fill="${YELLOW}"/><path d="M33 7l8 8-4 4-8-8z" fill="${RED}"/>` },
  learn: { bg: '#D9C6F5', line: 'Found someone who’ll show me how they do it.',
    icon: `<path d="M4 12c7-3 14-2 20 2v26c-6-4-13-5-20-2z" fill="${BLUE}"/><path d="M44 12c-7-3-14-2-20 2v26c6-4 13-5 20-2z" fill="${NAVY}"/><path d="M9 18c3-1 7-1 10 1M9 24c3-1 7-1 10 1M29 19c3-2 7-2 10-1M29 25c3-2 7-2 10-1" stroke="#fff" stroke-width="2" stroke-linecap="round"/>` },
  visit: { bg: '#BFE6CF', line: 'Somewhere I’ve never been, please.',
    icon: `<path d="M24 44S9 29 9 19a15 15 0 0 1 30 0c0 10-15 25-15 25z" fill="${RED}"/><circle cx="24" cy="19" r="6" fill="#fff"/>` },
  surprise: { bg: '#F2C4DE', line: 'Pick for me. I’ll say yes.',
    icon: `<rect x="8" y="8" width="32" height="32" rx="7" fill="#fff" stroke="${NAVY}" stroke-width="2" transform="rotate(-10 24 24)"/><circle cx="17" cy="18" r="3" fill="${RED}"/><circle cx="24" cy="24" r="3" fill="${RED}"/><circle cx="31" cy="30" r="3" fill="${RED}"/><circle cx="31" cy="17" r="3" fill="${RED}"/><circle cx="17" cy="31" r="3" fill="${RED}"/>` }
}

const icon = (v, size = 48) => `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true" focusable="false">${meta[v].icon}</svg>`
const check = '<span class="pt-who-check" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'
const btn = (o, chosen, cls, style, inner) =>
  `<button type="button" class="${cls}" style="${style}" data-value="${o.value}" aria-pressed="${chosen === o.value}">${inner}</button>`
const group = (cls, inner) => `<div class="pt-who ${cls}" role="group" aria-labelledby="q-title">${inner}</div>`

// ---------- B: soft shapes, 100 by 100 ----------
const ring = (n, outer, inner) => 'M' + Array.from({ length: n * 2 }, (_, i) => {
  const r = i % 2 ? inner : outer, t = Math.PI * i / n - Math.PI / 2
  return `${(50 + r * Math.cos(t)).toFixed(1)} ${(50 + r * Math.sin(t)).toFixed(1)}`
}).join('L') + 'Z'
const wavy = (n, r, a) => 'M' + Array.from({ length: 120 }, (_, i) => {
  const t = Math.PI * 2 * i / 120, rr = r + a * Math.sin(n * t)
  return `${(50 + rr * Math.cos(t)).toFixed(1)} ${(50 + rr * Math.sin(t)).toFixed(1)}`
}).join('L') + 'Z'
const shapes = [
  'M50 3C50 3 88 44 88 63a38 38 0 0 1-76 0C12 44 50 3 50 3z', // drop
  'M35 5h30v30h30v30H65v30H35V65H5V35h30z', // cross
  'M50 6c15 0 19 14 17 21 7-2 27 2 27 23S74 74 67 72c2 7-2 22-17 22S31 80 33 73c-7 2-27-2-27-23s20-25 27-23c-2-7 2-21 17-21z', // flower
  'M50 92C20 72 3 54 3 33 3 17 15 6 30 6c9 0 16 5 20 12 4-7 11-12 20-12 15 0 27 11 27 27 0 21-17 39-47 59z', // heart
  ring(9, 49, 31), // star
  'M50 5c25 0 45 12 45 40S80 95 48 95 5 78 5 52 25 5 50 5z', // pebble
  wavy(8, 42, 5), // scalloped circle
  'M28 84a22 22 0 0 1-3-44 27 27 0 0 1 52-7 22 22 0 0 1 2 51z', // cloud
  'M20 8h60a12 12 0 0 1 12 12v60a12 12 0 0 1-12 12H20A12 12 0 0 1 8 80V20A12 12 0 0 1 20 8z' // rounded square
]
const shapeColours = ['#C9E2F8', '#F3F59A', '#A9C08A', '#F2C4DE', '#C9E2F8', '#F3DFA8', '#D9C6F5', '#FBE3D4', '#BFE6CF']

// ---------- D: round characters, 100 by 100, with the answer's icon as a badge ----------
const face = (v, i) => `<svg class="pt-face" viewBox="0 0 100 100" width="100" height="100" aria-hidden="true" focusable="false">
  <circle cx="50" cy="50" r="44" fill="${meta[v].bg}"/>
  <circle cx="38" cy="44" r="3.5" fill="${INK}"/><circle cx="62" cy="44" r="3.5" fill="${INK}"/>
  <ellipse cx="30" cy="55" rx="5" ry="3" fill="#F7996A" opacity=".8"/><ellipse cx="70" cy="55" rx="5" ry="3" fill="#F7996A" opacity=".8"/>
  ${i % 3 === 1 ? `<ellipse cx="50" cy="60" rx="5" ry="6" fill="${INK}"/>` : `<path d="M42 56q8 ${i % 3 ? 9 : 7} 16 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`}
  <circle cx="78" cy="78" r="19" fill="#fff"/><g transform="translate(64 64) scale(.58)">${meta[v].icon}</g>
</svg>`

export const variants = {
  tiles: {
    label: 'Tiles',
    html: (options, chosen) => group('pt-who--tiles', options.map((o, i) => btn(o, chosen, 'pt-tile pt-rise', `--i:${i};--bg:${meta[o.value].bg}`, `
      <span class="pt-tile__icon">${icon(o.value, 64)}</span>
      <span class="pt-tile__label">${o.label}</span>
      <span class="pt-tile__toggle" aria-hidden="true"><span class="pt-tile__state"><span class="pt-tile__off">Off</span><span class="pt-tile__on">On</span></span><span class="pt-switchy"></span></span>`)).join(''))
  },
  shapes: {
    label: 'Shapes',
    html: (options, chosen) => group('pt-who--shapes', options.map((o, i) => btn(o, chosen, 'pt-shape pt-pop', `animation-delay:${i * 60 + 100}ms;--tilt:${[-6, 4, -2, 7, -5, 3, -7, 5, 0][i % 9]}deg`, `
      <svg class="pt-shape__bg" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path d="${shapes[i % shapes.length]}" fill="${shapeColours[i % shapeColours.length]}"/></svg>
      <span class="pt-shape__label">${o.label}</span>${check}`)).join(''))
  },
  blobs: {
    label: 'Blobs',
    html: (options, chosen) => group('pt-who--blobs', options.map((o, i) => btn(o, chosen, 'pt-blob pt-rise',
      `--i:${i};--bg:${meta[o.value].bg};--fg:${INK};border-radius:${['72px 44px 64px 36px / 56px 40px 64px 48px', '44px 76px 40px 68px / 48px 64px 40px 56px', '60px 36px 80px 44px / 64px 44px 56px 40px', '38px 70px 52px 80px / 44px 60px 52px 60px'][i % 4]}`, `
      <span class="pt-blob__icon">${icon(o.value, 40)}</span><span class="pt-blob__label">${o.label}</span>${check}`)).join(''))
  },
  faces: {
    label: 'Faces',
    html: (options, chosen) => group('pt-who--faces', options.map((o, i) => btn(o, chosen, 'pt-facebtn pt-pop', `animation-delay:${i * 60 + 100}ms`, `
      ${face(o.value, i)}<span class="pt-facebtn__label">${o.label}</span>${check}`)).join(''))
  },
  chat: {
    label: 'Chat',
    html: (options, chosen) => group('pt-who--chat', options.map((o, i) => btn(o, chosen, `pt-bubble pt-rise${i % 2 ? ' pt-bubble--right' : ''}`, `--i:${i};--bg:${meta[o.value].bg};z-index:${options.length - i}`, `
      <span class="pt-bubble__avatar">${icon(o.value, 36)}</span>
      <span class="pt-bubble__text"><span class="pt-bubble__name">${o.label}</span><span class="pt-bubble__quote">${meta[o.value].line}</span></span>${check}`)).join(''))
  }
}
