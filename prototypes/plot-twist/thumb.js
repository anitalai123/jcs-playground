// The thumbprint: press and hold on touch screens, click with a mouse, Enter or Space with a keyboard.
// Used on the splash (to start) and on the Adventure card (to accept).

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
// Touch screens press and hold; a mouse just clicks
const holdToStart = !matchMedia('(hover: hover) and (pointer: fine)').matches
const HOLD_MS = 1400 // how long a press has to last

// Fingerprint icon: "Fingerprint" by Pravin Unagar from the Noun Project (CC BY 3.0)
export const PRINT = `<svg class="pt-thumb__print" viewBox="10 5 80 90" aria-hidden="true" focusable="false"><path d="M24.3,29.6c6.1-8.8,15.8-13.6,27.3-13.4c15.1,0.3,24.8,14.1,25.9,15.7c0.5,0.7,0.3,1.6-0.4,2.1c-0.3,0.2-0.5,0.3-0.8,0.3 c-0.5,0-1-0.2-1.2-0.7c-0.4-0.6-9.6-14.1-23.4-14.3C41.1,19,32.3,23.3,26.8,31.3c-0.5,0.7-1.4,0.9-2.1,0.4 C24,31.2,23.8,30.3,24.3,29.6z M32.3,17.2c0.8-0.6,7.8-5.9,18.5-5.7c9.5,0.2,15.6,4.8,17.8,6.7c0.3,0.3,0.6,0.4,1,0.4 c0.4,0,0.8-0.2,1.1-0.5c0.6-0.6,0.5-1.6-0.1-2.1c-2.4-2.2-9.2-7.2-19.7-7.5c-11.7-0.3-19.6,5.6-20.5,6.3c-0.7,0.5-0.8,1.5-0.2,2.1 C30.7,17.6,31.7,17.7,32.3,17.2z M40.7,38.6c0.6-0.6,0.6-1.5,0.1-2.1c-0.6-0.6-1.5-0.6-2.1-0.1c-2.4,2.2-3.8,4.6-4.5,5.8 c-5.1,9.1-1.2,18.2-0.3,19.9c1.9,3.9,5.9,9.2,14.4,11.9c2.5,0.8,5.1,1.2,7.7,1.2c6.1,0,11.7-2.1,15-4.9c0.6-0.5,0.7-1.5,0.2-2.1 c-0.5-0.6-1.5-0.7-2.1-0.2c-3.3,2.8-11.2,5.9-19.8,3.2c-7.5-2.4-11-6.9-12.6-10.3c-0.4-0.9-4.2-9.2,0.2-17.2 C37.4,42.6,38.7,40.5,40.7,38.6z M32.5,71.3l-0.4,0.3l-0.8,0.6L32.5,71.3z M71.1,33.9c-3.9-6.6-11.8-10.5-21.7-10.5 c-6,0-11.4,2-15.9,5.9c-4.9,4.3-8.2,10.5-9.1,17.2c-1.2,9.5,1.2,18.6,6.9,25.8l0.8-0.6l1.5-1.3c-5.2-6.5-7.4-14.9-6.3-23.5 c0.8-5.9,3.7-11.5,8.1-15.3c3.9-3.4,8.7-5.2,13.9-5.1c8.8,0.1,15.8,3.4,19.1,9.1c3.8,6.3,5.2,11.1,2.6,19.3 c-1.6,5.2-10.2,9.7-16.9,9c-6.6-0.7-10.5-4.4-11.6-10.9c-0.4-2.1,0.4-4.7,2-6.8c1.4-1.9,3.3-3.1,5.1-3.3c0.9-0.1,1.7,0,2.6,0.2 c1.6,0.5,5.4,1.9,5.7,4.7l0,0.2c0.3,2.5,0,3.6-0.9,3.8c-0.4-0.1-1.5-1.3-2-1.9c-1.4-1.6-2.9-3.3-4.9-2.7c-0.9,0.3-1.7,1.1-2.2,2.3 c-0.7,1.7-0.9,4.4,0.3,6.6c2,3.9,7.5,4.9,11.7,3.6c1.4-0.5,3.5-1.5,5.3-3.8c3.3-4.3,2.4-9.6,2-11.1c-0.9-3.9-3.6-7.5-7.5-10 c-3.2-2-6.9-3-10.4-2.8c-2.1,0.1-4.1,0.7-6,1.6c-0.7,0.4-1.1,1.3-0.7,2c0.4,0.7,1.3,1.1,2,0.7c1.6-0.8,3.2-1.2,4.9-1.3 c2.9-0.2,6,0.7,8.7,2.3c3.2,2,5.4,5,6.2,8.1c0.3,1.2,1,5.3-1.5,8.6c-1,1.4-2.3,2.3-3.8,2.8c-2.9,0.9-6.8,0.3-8.1-2.1 c-0.9-1.8-0.4-4.1,0.1-4.6c0.4,0.2,1.3,1.2,1.8,1.7c1.4,1.6,2.9,3.3,4.9,2.9c4-0.9,3.5-5.4,3.3-7.1l0-0.2c-0.4-3.3-3.2-5.9-7.9-7.3 c-1.2-0.4-2.5-0.5-3.8-0.3c-2.6,0.3-5.2,2-7.1,4.5c-2.1,2.8-3,6.2-2.5,9.1c1.3,7.9,6.3,12.5,14.2,13.4c7.4,0.8,17.8-3.8,20.1-11 C76.9,46.3,75.2,40.8,71.1,33.9z M72.8,75.3c-1.7,1-10.4,6.1-20.5,5c-7-0.8-12.2-3.8-15.3-6.2c-0.7-0.5-1.6-0.4-2.1,0.3 c-0.5,0.7-0.4,1.6,0.3,2.1c3.4,2.7,9.1,6,16.8,6.9c1.1,0.1,2.1,0.2,3.2,0.2c9.7,0,17.6-4.6,19.3-5.6c0.7-0.4,0.9-1.4,0.5-2.1 C74.4,75.1,73.5,74.9,72.8,75.3z M66.5,85.2c-3.4,1.7-8.9,3.7-15.5,3.3c-3.2-0.2-6.4-1-9.4-2.2c-0.8-0.3-1.6,0-2,0.8 c-0.3,0.8,0,1.6,0.8,2c3.3,1.4,6.8,2.3,10.4,2.5c0.7,0,1.3,0.1,2,0.1c5.1,0,10.3-1.2,15-3.6c0.7-0.4,1-1.3,0.7-2 C68.2,85.1,67.3,84.8,66.5,85.2z M35.2,82.5c-3.8-2.8-6-5.7-6.9-6.8c-3-4.2-5-9.2-5.6-14.5c-0.1-0.8-0.9-1.4-1.7-1.3 c-0.8,0.1-1.4,0.9-1.3,1.7c0.7,5.8,2.9,11.3,6.2,15.9c0.9,1.2,3.4,4.4,7.5,7.4c0.3,0.2,0.6,0.3,0.9,0.3c0.5,0,0.9-0.2,1.2-0.6 C36.1,83.9,35.9,83,35.2,82.5z M20.2,55.7c0.8-0.2,1.3-1,1.1-1.8c-0.7-2.6-0.9-5.3-0.6-8c0.3-3,1.4-6,2.9-8.6 c0.4-0.7,0.2-1.6-0.5-2.1c-0.7-0.4-1.6-0.2-2.1,0.5c-1.8,3-3,6.4-3.4,9.8c-0.4,3.1-0.1,6.1,0.7,9.1c0.2,0.7,0.8,1.1,1.4,1.1 C19.9,55.8,20.1,55.8,20.2,55.7z M81.7,40.9c-0.2-0.8-1-1.3-1.8-1.1c-0.8,0.2-1.3,1-1.1,1.8c0.7,3.3,0.9,6.6,0.5,9.9 c-0.5,3.9-1.7,7.6-3.7,11.1c-0.4,0.7-0.2,1.6,0.6,2c0.2,0.1,0.5,0.2,0.7,0.2c0.5,0,1-0.3,1.3-0.8c2.2-3.8,3.5-7.9,4.1-12.2 C82.7,48.2,82.5,44.5,81.7,40.9z"/></svg>`

// The thumbprint, the pledge above the hint, and the hint. href is where it goes without JavaScript.
export function thumbHTML ({ href = '#', label, pledge, id = 'pt' }) {
  return `
    <div class="pt-thumb-wrap">
      <a class="pt-thumb" href="${href}" draggable="false" aria-describedby="${id}-pledge ${id}-hint">
        <svg class="pt-thumb__ring" viewBox="0 0 128 128" aria-hidden="true" focusable="false">
          <circle class="pt-thumb__track" cx="64" cy="64" r="60"/>
          <circle class="pt-thumb__progress" cx="64" cy="64" r="60"/>
        </svg>
        ${PRINT}
        <span class="govuk-visually-hidden">${label}</span>
      </a>
      <p class="pt-pledge" id="${id}-pledge">${pledge}</p>
      <p class="govuk-body-s pt-thumb__hint" id="${id}-hint"></p>
    </div>`
}

// Wires up a .pt-thumb-wrap. verb is the end of the hint ('start', 'accept'). Returns reset().
export function setupThumb (wrap, { verb, onDone }) {
  const thumb = wrap.querySelector('.pt-thumb')
  const hint = wrap.querySelector('.pt-thumb__hint')
  const ring = wrap.querySelector('.pt-thumb__progress')
  const C = 2 * Math.PI * 60
  const idleHint = () => { hint.textContent = holdToStart ? `Press and hold to ${verb}` : `Click to ${verb}` }
  ring.style.strokeDasharray = C
  ring.style.strokeDashoffset = C
  idleHint()

  let progress = 0, holding = false, speed = HOLD_MS, last = 0, frame = 0, done = false

  function tick (now) {
    const dt = now - (last || now); last = now
    progress = Math.min(1, Math.max(0, progress + (holding ? dt / speed : -dt / 350)))
    ring.style.strokeDashoffset = C * (1 - progress)
    if (progress >= 1) return finish()
    frame = (holding || progress > 0) ? requestAnimationFrame(tick) : 0
    if (!frame) last = 0
  }
  function fill (ms) {
    if (done || holding) return // a fill already under way keeps its speed
    holding = true; speed = ms; thumb.classList.add('is-pressing')
    if (!frame) { last = 0; frame = requestAnimationFrame(tick) }
  }
  function release () {
    if (done) return
    holding = false; thumb.classList.remove('is-pressing')
    if (progress > 0 && progress < 1) hint.textContent = 'Keep holding…'
  }
  function finish () {
    done = true; frame = 0
    navigator.vibrate?.(40)
    onDone(thumb, reduceMotion)
  }

  if (holdToStart) {
    thumb.addEventListener('pointerdown', e => {
      if (e.button > 0) return
      e.preventDefault(); thumb.setPointerCapture?.(e.pointerId); hint.textContent = 'Keep holding…'; fill(HOLD_MS)
    })
    thumb.addEventListener('pointerup', release)
    thumb.addEventListener('pointercancel', release)
    thumb.addEventListener('contextmenu', e => e.preventDefault())
  }
  // Keyboard: Enter or Space goes straight away, with a quick fill
  thumb.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    fill(300)
  })
  thumb.addEventListener('click', e => {
    e.preventDefault()
    // On touch screens only the hold counts. Phones also send a click during or after a long press;
    // it would switch the hold to the quick fill, so the ring jumped from halfway to full. Ignore it.
    if (holdToStart) return
    fill(300) // mouse click
  })

  return function reset () {
    thumb.classList.remove('is-pressing')
    done = false; holding = false; progress = 0
    ring.style.strokeDashoffset = C
    idleHint()
  }
}
