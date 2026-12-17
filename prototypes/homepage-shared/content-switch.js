// Homepage exploration: two versions of each page, picked in the phase banner.
//   Example content: realistic Work hub copy and illustrations (the default)
//   Template: wireframe-style placeholders, like the "JCS Homepage Nov 2026" wireframes
// ?content=template or ?content=example picks one, and it's remembered for the visit.
// In the page, an element with data-tpl="…" shows that text instead in Template; images go grey (see home-options.css).

const KEY = 'hx-content'
let mode = new URLSearchParams(location.search).get('content')
try {
  if (mode === 'template' || mode === 'example') sessionStorage.setItem(KEY, mode)
  else mode = sessionStorage.getItem(KEY)
} catch (e) {}
if (mode !== 'template') mode = 'example'

export const template = mode === 'template'

// Swap in the placeholder text: call again after adding cards to the page
export function applyTemplate (root = document) {
  if (!template) return
  for (const el of root.querySelectorAll('[data-tpl]')) el.textContent = el.dataset.tpl
}

document.body.classList.toggle('hx-template', template)
applyTemplate()

// The switch, in the phase banner
const banner = document.querySelector('.govuk-phase-banner__text')
if (banner) {
  const link = (value, label) => {
    if (value === mode) return `<strong aria-current="page">${label}</strong>`
    const url = new URL(location.href)
    url.searchParams.set('content', value)
    return `<a class="govuk-link" href="${url.pathname + url.search + url.hash}">${label}</a>`
  }
  const span = document.createElement('span')
  span.className = 'hx-content-switch'
  span.innerHTML = ` · ${link('template', 'Template')} | ${link('example', 'Example content')}`
  banner.append(span)
}
