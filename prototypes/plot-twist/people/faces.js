// The answers to "What kind of people do you want to meet?" as a pile of round characters.
// Each answer is a <button data-value aria-pressed>, so the page handles clicks the same way as the pills.

const INK = '#0b0c0c'

// Face colour, and the colour of features drawn on it, per kind of person
export const people = {
  creatives:    { bg: '#F7996A', fg: INK },
  artsy:        { bg: '#CBB8F0', fg: INK },
  tech:         { bg: '#0F385C', fg: '#fff' },
  outdoorsy:    { bg: '#11875A', fg: '#fff' },
  makers:       { bg: '#FFAF4A', fg: INK },
  changemakers: { bg: '#F4B6C2', fg: INK },
  founders:     { bg: '#FFDD00', fg: INK },
  bookworms:    { bg: '#FAF7F0', fg: INK },
  foodies:      { bg: '#FBE3D4', fg: INK },
  anyone:       { bg: '#D2E2F1', fg: INK }
}

// Round characters, 100 by 100: a face plus one thing that says who they are
const accessories = {
  creatives: '<path d="M22 30c4-14 52-14 56 0-12-4-44-4-56 0z" fill="#D4351C"/><circle cx="50" cy="16" r="4" fill="#D4351C"/>', // beret
  artsy: '<circle cx="24" cy="62" r="4" fill="#1D70B8"/><circle cx="76" cy="62" r="4" fill="#1D70B8"/><path d="M60 24c6-4 14 0 12 6" stroke="#D4351C" stroke-width="4" fill="none" stroke-linecap="round"/>', // earrings, paint streak
  tech: '<circle cx="38" cy="47" r="9" fill="none" stroke="#fff" stroke-width="3"/><circle cx="62" cy="47" r="9" fill="none" stroke="#fff" stroke-width="3"/><path d="M47 47h6" stroke="#fff" stroke-width="3"/>', // glasses
  outdoorsy: '<path d="M18 34c0-18 64-18 64 0z" fill="#FFDD00"/><rect x="16" y="31" width="68" height="7" rx="3.5" fill="#FAF7F0"/><circle cx="50" cy="12" r="5" fill="#FAF7F0"/>', // bobble hat
  makers: '<path d="M18 34c0-20 64-20 64 0z" fill="#FFDD00"/><rect x="12" y="31" width="76" height="6" rx="3" fill="#FFDD00"/><rect x="46" y="12" width="8" height="19" rx="3" fill="#f0c800"/>', // hard hat
  changemakers: '<rect x="16" y="24" width="68" height="8" rx="4" fill="#11875A"/><path d="M82 26l8-6v12z" fill="#11875A"/>', // headband
  founders: '<path d="M43 84l7-6 7 6-7 10z" fill="#0F385C"/><path d="M30 20q20-12 40 0" stroke="#0b0c0c" stroke-width="5" fill="none" stroke-linecap="round"/>', // tie, quiff
  bookworms: '<circle cx="50" cy="14" r="9" fill="#6f3d1b"/><circle cx="38" cy="47" r="8" fill="none" stroke="#0b0c0c" stroke-width="2.5"/><circle cx="62" cy="47" r="8" fill="none" stroke="#0b0c0c" stroke-width="2.5"/><path d="M46 47h8" stroke="#0b0c0c" stroke-width="2.5"/>', // bun, round glasses
  foodies: '<path d="M30 30h40v-6c6 0 10-6 6-12-3-4-9-4-11 0-2-6-14-6-16 0-3-4-9-4-11 0-4 6 0 12 6 12z" fill="#fff"/><rect x="30" y="28" width="40" height="6" fill="#f0eadc"/>', // chef's hat
  anyone: '<path d="M84 40l8-10M86 50h10M84 60l8 8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' // a little sparkle
}

function face (value, size = 100) {
  const p = people[value], light = p.fg === '#fff'
  const eye = light ? '#fff' : INK
  return `<svg class="pt-face" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true" focusable="false">
    <circle cx="50" cy="50" r="46" fill="${p.bg}"/>
    <circle cx="38" cy="47" r="3.5" fill="${eye}"/><circle cx="62" cy="47" r="3.5" fill="${eye}"/>
    <ellipse cx="30" cy="58" rx="5" ry="3" fill="#F7996A" opacity=".8"/><ellipse cx="70" cy="58" rx="5" ry="3" fill="#F7996A" opacity=".8"/>
    <path d="M42 60q8 7 16 0" stroke="${eye}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${accessories[value]}
  </svg>`
}

const check = '<span class="pt-who-check" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'

export const facesHTML = (options, chosen) => `<div class="pt-who pt-who--faces" role="group" aria-labelledby="q-title">
  ${options.map((o, i) => `<button type="button" class="pt-facebtn pt-pop" style="animation-delay:${i * 60 + 100}ms" data-value="${o.value}" aria-pressed="${chosen === o.value}">
      ${face(o.value)}<span class="pt-facebtn__label">${o.label}</span>${check}
    </button>`).join('')}
</div>`
