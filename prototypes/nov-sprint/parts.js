// Parts shared by the November sprint pages (the signed out homepage and the signed in account home):
// its own mega menu and the current Work hub footer. Pages hold placeholders like
// <div data-nov-sprint="mega-menu"></div>, which this swaps for the markup below, so both pages stay in step.
// It also loads the shared GOV.UK header and menu behaviour (/menu-shared/menu.js), then points Sign in
// at the November sprint account home, and Sign out back to the November sprint homepage.
// Import it before govuk-frontend's initAll().
import '/menu-shared/menu.js'

const parts = {
  'mega-menu': `
    <!-- November sprint's own mega menu (started as a copy of the shared one in /menu-shared/menu.js) -->
    <div class="jcs-mega-menu" id="mega-menu" hidden>
      <div class="govuk-width-container">
          <div class="govuk-grid-row">
            <div class="govuk-grid-column-one-third">
              <h2 class="govuk-heading-s govuk-!-margin-bottom-4">Explore what I can do</h2>
              <ul class="govuk-list">
                <li><a class="govuk-link jcs-mega-menu__link" href="#">Chat with AI about jobs you can do</a></li>
                <li><a class="govuk-link jcs-mega-menu__link" href="#">Learn about different jobs and sectors</a></li>
                <li><a class="govuk-link jcs-mega-menu__link" href="#">Skills assessment</a></li>
              </ul>
            </div>
            <div class="govuk-grid-column-one-third">
              <h2 class="govuk-heading-s govuk-!-margin-bottom-4">Prepare your CV</h2>
              <ul class="govuk-list">
                <li><a class="govuk-link jcs-mega-menu__link" href="#">Chat with AI about your CV</a></li>
                <li><a class="govuk-link jcs-mega-menu__link" href="#">Build a CV</a></li>
                <li><a class="govuk-link jcs-mega-menu__link" href="#">How to write a CV</a></li>
              </ul>
            </div>
            <div class="govuk-grid-column-one-third">
              <h2 class="govuk-heading-s govuk-!-margin-bottom-4">Prepare for an interview</h2>
              <ul class="govuk-list">
                <li><a class="govuk-link jcs-mega-menu__link" href="#">Chat with AI about an interview</a></li>
                <li><a class="govuk-link jcs-mega-menu__link" href="#">Interview guidance</a></li>
              </ul>
            </div>
          </div>
          <div class="govuk-grid-row">
            <div class="govuk-grid-column-one-third">
              <h2 class="govuk-heading-s govuk-!-margin-bottom-4">Build skills &amp; experience</h2>
              <ul class="govuk-list">
                <li><a class="govuk-link jcs-mega-menu__link" href="#">Chat with AI about your skills</a></li>
                <li><a class="govuk-link jcs-mega-menu__link" href="#">Find a course</a></li>
                <li><a class="govuk-link jcs-mega-menu__link" href="#">Find T-levels</a></li>
                <li><a class="govuk-link jcs-mega-menu__link" href="#">Find university courses on UCAS</a></li>
              </ul>
            </div>
            <div class="govuk-grid-column-one-third">
              <h2 class="govuk-heading-s govuk-!-margin-bottom-4">Find jobs &amp; opportunities</h2>
              <ul class="govuk-list">
                <li><a class="govuk-link jcs-mega-menu__link" href="#">Find a job</a></li>
                <li><a class="govuk-link jcs-mega-menu__link" href="#">Find an apprenticeship</a></li>
              </ul>
            </div>
            <div class="govuk-grid-column-one-third">
              <h2 class="govuk-heading-s govuk-!-margin-bottom-4">Get support</h2>
              <ul class="govuk-list">
                <li><a class="govuk-link jcs-mega-menu__link" href="#">Disabilities and work</a></li>
                <li><a class="govuk-link jcs-mega-menu__link" href="#">Mental health support</a></li>
              </ul>
            </div>
          </div>
          <div class="govuk-grid-row">
            <!-- Version 4: heading and chat link on one line (see home.css, html[data-jcs-menu="4"]) -->
            <div class="govuk-grid-column-one-third jcs-mega-menu__start">
              <h2 class="govuk-heading-s govuk-!-margin-bottom-4">Not sure where to start?</h2>
              <ul class="govuk-list">
                <li class="jcs-mega-menu__item--with-icon"><img src="/menu-shared/images/chat-icon.svg" width="49" height="40" alt="" aria-hidden="true"><a class="govuk-link jcs-mega-menu__link" href="#">Chat with AI work assistant</a></li>
              </ul>
            </div>
            <!-- Employer links, version 2: their own group, next to Not sure where to start -->
            <div class="govuk-grid-column-one-third jcs-mega-menu__employers-group" data-menu-version="2">
              <h2 class="govuk-heading-s govuk-!-margin-bottom-4">For employers</h2>
              <ul class="govuk-list">
                <li><a class="govuk-link jcs-mega-menu__link" href="#">Advertise a job</a></li>
                <li><a class="govuk-link jcs-mega-menu__link" href="#">Employer portal</a></li>
              </ul>
            </div>
          </div>
      </div>
    <!-- Other UK career services: a thin strip along the bottom of the menu, hairline above (content width).
         Title and links on one line. -->
    <div class="jcs-mega-menu__strip">
      <!-- Employer links, version 4: a strip of their own above Other UK career services, same structure, own hairline -->
      <div class="govuk-width-container jcs-mega-menu__strap" data-menu-version="4">
        <h2 class="jcs-mega-menu__strap-title">For employers</h2>
        <ul class="jcs-mega-menu__strap-list">
          <li><a class="govuk-link jcs-mega-menu__link" href="#">Advertise a job</a></li>
          <li><a class="govuk-link jcs-mega-menu__link" href="#">Employer portal</a></li>
        </ul>
      </div>
      <div class="govuk-width-container jcs-mega-menu__strap">
        <h2 class="jcs-mega-menu__strap-title">Other UK career services</h2>
        <ul class="jcs-mega-menu__strap-list">
          <li><a class="govuk-link jcs-mega-menu__link" href="#">Scotland</a></li>
          <li><a class="govuk-link jcs-mega-menu__link" href="#">Wales</a></li>
          <li><a class="govuk-link jcs-mega-menu__link" href="#">Northern Ireland</a></li>
        </ul>
        <!-- Employer link, version 1: in the strip, after Other UK career services -->
        <div class="jcs-mega-menu__strap-group" data-menu-version="1">
          <h2 class="jcs-mega-menu__strap-title">For employers</h2>
          <ul class="jcs-mega-menu__strap-list">
            <li><a class="govuk-link jcs-mega-menu__link" href="#">Employer portal</a></li>
          </ul>
        </div>
        <!-- Employer link, version 3: in the strip like version 1, with two links -->
        <div class="jcs-mega-menu__strap-group" data-menu-version="3">
          <h2 class="jcs-mega-menu__strap-title">For employers</h2>
          <ul class="jcs-mega-menu__strap-list">
            <li><a class="govuk-link jcs-mega-menu__link" href="#">Advertise a job</a></li>
            <li><a class="govuk-link jcs-mega-menu__link" href="#">Employer portal</a></li>
          </ul>
        </div>
      </div>
    </div>
    </div>
    <!-- Employer links, version 5: a second dropdown, For employers, next to For jobseekers (which replaces More) -->
    <div class="jcs-mega-menu jcs-mega-menu--employers" id="employers-menu" data-menu-version="5" hidden>
      <div class="govuk-width-container">
        <div class="govuk-grid-row">
          <div class="govuk-grid-column-one-third">
            <h2 class="govuk-heading-s govuk-!-margin-bottom-4">Add and manage jobs</h2>
            <ul class="govuk-list">
              <li><a class="govuk-link jcs-mega-menu__link" href="#">Advertise a job</a></li>
              <li><a class="govuk-link jcs-mega-menu__link" href="#">Manage jobs</a></li>
            </ul>
          </div>
          <div class="govuk-grid-column-one-third">
            <h2 class="govuk-heading-s govuk-!-margin-bottom-4">Support for recruitment</h2>
            <ul class="govuk-list">
              <li><a class="govuk-link jcs-mega-menu__link" href="#">Join the Disability Confident scheme</a></li>
              <li><a class="govuk-link jcs-mega-menu__link" href="#">Labour market insights</a></li>
              <li><a class="govuk-link jcs-mega-menu__link" href="#">Get recruitment support</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
`,

  footer: `
  <!-- The current Work hub footer (www.jobs.service.gov.uk): crown, support links, licence and copyright -->
  <footer class="govuk-footer">
    <div class="govuk-width-container">
      <div class="govuk-footer__meta">
        <div class="govuk-footer__meta-item govuk-footer__meta-item--grow">
          <img src="/menu-shared/images/govuk-crown-logo.svg" class="govuk-!-margin-bottom-4" width="32" height="30" alt="" aria-hidden="true">
          <h2 class="govuk-visually-hidden">Support links</h2>
          <ul class="govuk-footer__inline-list">
            <li class="govuk-footer__inline-list-item"><a class="govuk-footer__link" href="#">Accessibility</a></li>
            <li class="govuk-footer__inline-list-item"><a class="govuk-footer__link" href="#">Contact</a></li>
            <li class="govuk-footer__inline-list-item"><a class="govuk-footer__link" href="#">Cookies</a></li>
            <li class="govuk-footer__inline-list-item"><a class="govuk-footer__link" href="#">Privacy</a></li>
            <li class="govuk-footer__inline-list-item"><a class="govuk-footer__link" href="#">Terms of use</a></li>
          </ul>
          <svg aria-hidden="true" focusable="false" class="govuk-footer__licence-logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 483.2 195.7" height="17" width="41">
            <path fill="currentColor" d="M421.5 142.8V.1l-50.7 32.3v161.1h112.4v-50.7zm-122.3-9.6A47.12 47.12 0 0 1 221 97.8c0-26 21.1-47.1 47.1-47.1 16.7 0 31.4 8.7 39.7 21.8l42.7-27.2A97.63 97.63 0 0 0 268.1 0c-36.5 0-68.3 20.1-85.1 49.7A98 98 0 0 0 97.8 0C43.9 0 0 43.9 0 97.8s43.9 97.8 97.8 97.8c36.5 0 68.3-20.1 85.1-49.7a97.76 97.76 0 0 0 149.6 25.4l19.4 22.2h3v-87.8h-80l24.3 27.5zM97.8 145c-26 0-47.1-21.1-47.1-47.1s21.1-47.1 47.1-47.1 47.2 21 47.2 47S123.8 145 97.8 145"/>
          </svg>
          <span class="govuk-footer__licence-description">
            All content is available under the
            <a class="govuk-footer__link" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" rel="license">Open Government Licence v3.0</a>, except where otherwise stated
          </span>
        </div>
        <div class="govuk-footer__meta-item">
          <a class="govuk-footer__link govuk-footer__copyright-logo" href="https://www.nationalarchives.gov.uk/information-management/re-using-public-sector-information/uk-government-licensing-framework/crown-copyright/">© Crown copyright</a>
        </div>
      </div>
    </div>
  </footer>
`
}

for (const el of document.querySelectorAll('[data-nov-sprint]')) {
  el.outerHTML = parts[el.dataset.novSprint]
}

// Five versions of the employer link in the mega menu, picked with ?menu=1 to 5 (remembered for the visit).
// Version 1 puts it in the Other UK career services strip; version 2 makes it a group under Get support.
// A switcher in the phase banner flips between them.
// The November sprint pages themselves are Mega menu v1, with no employer link (?menu=0, the default there).
// The "Employer link" entry point on the prototypes home page opens them with ?menu=1: that is Mega menu v2,
// and only then does the switcher appear. Pages outside /nov-sprint/ ignore 0 and keep version 1 as before.
const menuVersions = { 1: 'At corner', 2: 'As a group', 3: 'At corner, 2 links', 4: 'Own line', 5: 'Two dropdowns' }
const inNovSprint = location.pathname.startsWith('/nov-sprint/')
const allowed = v => menuVersions[v] || (inNovSprint && v === '0')
let menuVersion = new URLSearchParams(location.search).get('menu')
try {
  if (allowed(menuVersion)) sessionStorage.setItem('jcs-nov-menu', menuVersion)
  else menuVersion = sessionStorage.getItem('jcs-nov-menu')
} catch (e) {}
if (!allowed(menuVersion)) menuVersion = inNovSprint ? '0' : '1'
document.documentElement.dataset.jcsMenu = menuVersion
for (const el of document.querySelectorAll('[data-menu-version]')) {
  if (el.dataset.menuVersion !== menuVersion) el.remove()
}
// Pages that don't compare menus (the homepage exploration options) opt out with <body data-no-menu-switcher>
const bannerText = document.querySelector('.govuk-phase-banner__text')
if (bannerText && menuVersion !== '0' && !document.body.hasAttribute('data-no-menu-switcher')) {
  const switcher = document.createElement('span')
  switcher.className = 'jcs-menu-switcher'
  switcher.innerHTML = ' · Employer link: ' + Object.entries(menuVersions).map(([v, label]) => {
    const url = new URL(location.href)
    url.searchParams.set('menu', v)
    return v === menuVersion
      ? `<strong>${v}. ${label} (current)</strong>`
      : `<a class="govuk-link" href="${url.pathname + url.search}">${v}. ${label}</a>`
  }).join(' | ')
  bannerText.append(switcher)
}

const signIn = document.querySelector('.jcs-header__sign-in')
if (signIn) signIn.href = document.body.hasAttribute('data-signed-in') ? '/nov-sprint/' : '/nov-sprint/account/'

// Version 5: More becomes For jobseekers, a second dropdown, For employers, opens the employer links,
// and the hero tool links come out of the nav.
// menu.js has already wired up the More button, so the new button gets its own open and close here,
// and each closes the other.
const moreToggle = document.getElementById('mega-menu-toggle')
const employersMenu = document.getElementById('employers-menu')
if (moreToggle && employersMenu) {
  const label = [...moreToggle.childNodes].find(n => n.nodeType === 3 && n.textContent.trim())
  if (label) label.textContent = ' For jobseekers '
  const item = moreToggle.closest('li')
  const employersItem = item.cloneNode(true)
  const employersToggle = employersItem.querySelector('button')
  employersToggle.id = 'employers-menu-toggle'
  employersToggle.setAttribute('aria-controls', 'employers-menu')
  employersToggle.setAttribute('aria-expanded', 'false')
  ;[...employersToggle.childNodes].find(n => n.nodeType === 3 && n.textContent.trim()).textContent = ' For employers '
  item.after(employersItem)
  // Header: "Sign in" as a plain label, then a link each for jobseekers (the existing Sign in) and employers
  const headerSignIn = document.querySelector('.jcs-header__sign-in')
  if (headerSignIn && headerSignIn.textContent.trim() === 'Sign in') {
    const group = document.createElement('span')
    group.className = 'jcs-header__sign-in-group'
    group.innerHTML = '<span class="jcs-header__sign-in-label">Sign in</span>'
    headerSignIn.before(group)
    const employersSignIn = headerSignIn.cloneNode(false)
    employersSignIn.href = '#'
    employersSignIn.textContent = 'Employers'
    headerSignIn.textContent = 'Jobseekers'
    group.append(headerSignIn, employersSignIn)
  }
  // The two dropdowns replace the hero tool links (AI work assistant, Find a job, Build a CV, Action plan)
  for (const link of item.parentElement.querySelectorAll(':scope > li > .govuk-service-navigation__link')) link.closest('li').remove()
  const setEmployers = (open) => { employersToggle.setAttribute('aria-expanded', String(open)); employersMenu.hidden = !open }
  employersToggle.addEventListener('click', () => {
    const open = employersMenu.hidden
    if (open && moreToggle.getAttribute('aria-expanded') === 'true') moreToggle.click()
    setEmployers(open)
  })
  moreToggle.addEventListener('click', () => setEmployers(false))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !employersMenu.hidden) { setEmployers(false); employersToggle.focus() }
  })
}

// Phones: each dropdown opens in place under its button, like the sections of the GOV.UK Design System
// website's mobile menu, so it moves inside that item. On wider screens it goes back under the service navigation.
for (const [menuId, toggleId] of [['mega-menu', 'mega-menu-toggle'], ['employers-menu', 'employers-menu-toggle']]) {
  const menu = document.getElementById(menuId)
  const menuItem = document.getElementById(toggleId)?.closest('li')
  if (!menu || !menuItem) continue
  menuItem.classList.add('jcs-menu-item--more')
  const home = document.createComment(`${menuId} sits here on wider screens`)
  menu.before(home)
  const phone = window.matchMedia('(max-width: 40.0525em)')
  const place = () => (phone.matches ? menuItem.append(menu) : home.after(menu))
  phone.addEventListener('change', place)
  place()
}
