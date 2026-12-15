// "What's your ideal adventure setting?" as a dial: a half-circle of 3 coloured segments with a needle,
// and the chosen answer shown big above it. Drag or tap round the dial; a hidden <input type="range">
// handles the keys and screen readers. Indoors on the left, Outdoors on the right, Happy to explore in the middle.
import { meta } from './styles.js'

const C = 150, R = 144, r = 62 // centre, outer and inner radius, in a 300 by 160 box
const pt = (rad, deg) => `${(C + rad * Math.cos(deg * Math.PI / 180)).toFixed(1)} ${(C - rad * Math.sin(deg * Math.PI / 180)).toFixed(1)}`
// Segment i runs from 180 - 60i degrees to 120 - 60i degrees (0 is right, 180 is left)
const segment = i => { const a = 180 - 60 * i, b = a - 60; return `M${pt(R, a)}A${R} ${R} 0 0 1 ${pt(R, b)}L${pt(r, b)}A${r} ${r} 0 0 0 ${pt(r, a)}Z` }
const icon = (v, size) => `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true" focusable="false">${meta[v].icon}</svg>`

// Left to right: the spectrum, with "either" in the middle
const ordered = options => {
  const pref = ['indoors', 'either', 'outdoors']
  return pref.every(v => options.some(o => o.value === v)) ? pref.map(v => options.find(o => o.value === v)) : options
}

export const dialHTML = (options, chosen) => {
  const order = ordered(options)
  const start = Math.max(0, order.findIndex(o => o.value === chosen)) || (chosen ? 0 : 1) // nothing chosen yet: the middle
  return `<div class="pt-dial pt-rise" style="--i:0;--v:${start}">
    <p class="pt-dial__now" aria-hidden="true"><span class="pt-dial__label"></span></p>
    <div class="pt-dial__hero" aria-hidden="true">${order.map(o => `<span class="pt-dial__pic" data-dial="${o.value}" style="--bg:${meta[o.value].bg}">${icon(o.value, 84)}</span>`).join('')}</div>
    <svg class="pt-dial__hint" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M7 6l5 4 5-4M7 13l5 4 5-4" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <svg class="pt-dial__arc" viewBox="0 0 300 160" aria-hidden="true" focusable="false">
      ${order.map((o, i) => { const mid = 150 - 60 * i, [x, y] = pt((R + r) / 2, mid).split(' ').map(Number); return `<g class="pt-dial__seg" data-dial="${o.value}">
        <path d="${segment(i)}" fill="${meta[o.value].bg}"/>
        <g transform="translate(${x - 21} ${y - 21}) scale(.875)">${meta[o.value].icon}</g></g>` }).join('')}
      <g class="pt-dial__needle"><path d="M150 72c5 0 9 62 9 78a9 9 0 0 1-18 0c0-16 4-78 9-78z" fill="#0b0c0c"/><circle cx="150" cy="150" r="5" fill="#fff"/></g>
    </svg>
    <input class="pt-dial__input govuk-visually-hidden" type="range" min="0" max="${order.length - 1}" step="1" value="${start}" aria-labelledby="q-title">
  </div>
  <button type="button" class="pt-pill pt-dial__go pt-rise" style="--i:1">Continue</button>`
}

// Wire it up: onChange(value) as it moves, onDone() when they press Continue
export function setupDial (root, options, { onChange, onDone }) {
  const order = ordered(options)
  const box = root.querySelector('.pt-dial'), input = root.querySelector('.pt-dial__input'), arc = root.querySelector('.pt-dial__arc')
  const set = i => {
    i = Math.max(0, Math.min(order.length - 1, Number(i)))
    input.value = i
    box.style.setProperty('--v', i)
    input.setAttribute('aria-valuetext', order[i].label)
    root.querySelector('.pt-dial__label').textContent = order[i].label
    root.querySelectorAll('[data-dial]').forEach(el => el.classList.toggle('is-on', el.dataset.dial === order[i].value))
    const seg = root.querySelector(`.pt-dial__seg[data-dial="${order[i].value}"]`)
    seg.parentNode.insertBefore(seg, root.querySelector('.pt-dial__needle')) // on top of its neighbours, so its outline shows
    onChange(order[i].value)
  }
  input.addEventListener('input', () => set(input.value))
  // Drag or tap: whichever segment the pointer's angle from the centre falls in
  const fromPointer = e => {
    const b = arc.getBoundingClientRect(), s = b.width / 300
    const deg = Math.atan2(b.top + C * s - e.clientY, e.clientX - (b.left + C * s)) * 180 / Math.PI
    const a = Math.max(0, Math.min(180, deg < -90 ? 180 : deg))
    set(Math.min(order.length - 1, Math.floor((180 - a) / 60)))
  }
  arc.addEventListener('pointerdown', e => {
    arc.setPointerCapture(e.pointerId); fromPointer(e); input.focus({ preventScroll: true })
  })
  arc.addEventListener('pointermove', e => { if (arc.hasPointerCapture(e.pointerId)) fromPointer(e) })
  root.querySelector('.pt-dial__go').addEventListener('click', onDone)
  set(input.value)
}
