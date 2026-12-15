// The answers to "How adventurous are you feeling?" as a vertical slider: labels on the left, faces on the right.
// A real <input type="range"> does the work (drag, keys, screen readers); it sits invisibly over the drawn track.
// Most adventurous at the top, so the options run bottom to top.

const levels = {
  comfortable: { hint: 'Familiar places, no pressure', bg: '#85C79B', mouth: '<path d="M38 60q12 8 24 0" stroke="#0b0c0c" stroke-width="4" fill="none" stroke-linecap="round"/>',
    eyes: '<path d="M32 44q5-5 10 0M58 44q5-5 10 0" stroke="#0b0c0c" stroke-width="4" fill="none" stroke-linecap="round"/>' }, // calm, eyes closed
  stretch: { hint: 'Something new, with a safety net', bg: '#FFDD00', mouth: '<path d="M31 55q19 24 38 0z" fill="#0b0c0c"/>',
    eyes: '<circle cx="37" cy="43" r="4.5" fill="#0b0c0c"/><circle cx="63" cy="43" r="4.5" fill="#0b0c0c"/>' }, // big grin
  surprise: { hint: 'Anything goes', bg: '#F7996A', mouth: '<ellipse cx="50" cy="64" rx="8" ry="10" fill="#0b0c0c"/>',
    eyes: '<path d="M37 34l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6-4.5-4 6-1zM63 34l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6-4.5-4 6-1z" fill="#0b0c0c"/>' } // starry eyed, mouth open
}

const face = v => `<svg viewBox="0 0 100 100" width="64" height="64" aria-hidden="true" focusable="false">
  <circle cx="50" cy="50" r="46" fill="${levels[v].bg}"/>${levels[v].eyes}${levels[v].mouth}</svg>`

export const sliderHTML = (options, chosen) => {
  const order = [...options].reverse() // top of the slider is the most adventurous
  const start = Math.max(0, options.findIndex(o => o.value === chosen))
  return `<div class="pt-level pt-rise" style="--i:0;--n:${options.length};--v:${start}">
    <ol class="pt-level__rows">
      ${order.map(o => `<li class="pt-level__row" data-level="${o.value}">
        <span class="pt-level__text"><span class="pt-level__label">${o.label}</span><span class="pt-level__hint">${levels[o.value].hint}</span></span>
        <span class="pt-level__face">${face(o.value)}</span>
      </li>`).join('')}
    </ol>
    <div class="pt-level__track" aria-hidden="true"><span class="pt-level__fill"></span><span class="pt-level__thumb"></span></div>
    <input class="pt-level__input" type="range" min="0" max="${options.length - 1}" step="1" value="${start}" aria-labelledby="q-title">
  </div>
  <button type="button" class="pt-pill pt-level__go pt-rise" style="--i:1">Continue</button>`
}

// Wire it up: onChange(value) as it moves, onDone() when they press Continue
export function setupSlider (root, options, { onChange, onDone }) {
  const box = root.querySelector('.pt-level'), input = root.querySelector('.pt-level__input')
  const set = i => {
    i = Number(i)
    input.value = i
    box.style.setProperty('--v', i)
    input.setAttribute('aria-valuetext', options[i].label)
    root.querySelectorAll('.pt-level__row').forEach(r => r.classList.toggle('is-on', r.dataset.level === options[i].value))
    onChange(options[i].value)
  }
  input.addEventListener('input', () => set(input.value))
  // Tapping a row moves the slider there too
  root.querySelectorAll('.pt-level__row').forEach(r => r.addEventListener('click', () => {
    set(options.findIndex(o => o.value === r.dataset.level)); input.focus({ preventScroll: true })
  }))
  root.querySelector('.pt-level__go').addEventListener('click', onDone)
  set(input.value)
}
