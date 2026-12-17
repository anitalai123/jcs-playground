// Young people pages: try 3 replacements for the skills illustration (the mortar board suggested university).
// Adds "Skills graphic: Steps | Plant | Badge | Level up | Reward | Growing" to the phase banner. The choice comes from ?skills=,
// is remembered for the session, and swaps every yp_skills.svg on the page.
const graphics = { steps: 'Steps', plant: 'Plant', badge: 'Badge', levelup: 'Level up', reward: 'Reward', growing: 'Growing' }
let pick = new URLSearchParams(location.search).get('skills')
try {
  if (graphics[pick]) sessionStorage.setItem('jcs-yp-skills', pick)
  else pick = sessionStorage.getItem('jcs-yp-skills')
} catch (e) {}
if (!graphics[pick]) pick = 'steps'

for (const img of document.querySelectorAll('img[src$="/yp_skills.svg"]')) {
  img.src = img.getAttribute('src').replace('yp_skills.svg', `yp_skills_${pick}.svg`)
}

const toggle = document.querySelector('.jcs-layout-toggle')
if (toggle) {
  const links = document.createElement('span')
  links.className = 'jcs-skills-toggle'
  links.innerHTML = ' · Skills graphic: ' + Object.entries(graphics).map(([key, label]) => {
    const url = new URL(location.href)
    url.searchParams.set('skills', key)
    return key === pick ? `<strong>${label}</strong>` : `<a class="govuk-link" href="${url.pathname + url.search}">${label}</a>`
  }).join(' | ')
  toggle.append(links)
}
