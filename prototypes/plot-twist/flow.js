// One side quest's flow: 3 questions, finding, the adventure card, and the confirmation.
// Each quest page calls startFlow with its own settings:
//   quest      id, sent to /api/adventures and used for the image (images/<quest>.svg)
//   name, tag  "The people quest", "People quest"
//   key        sessionStorage key for this quest's answers
//   questions  the 3 questions, each { id, title, options: [{ value, label }] }
//   fromList   (answers) => the hand-written adventures, best first, shaped like the AI's
//   starters   conversation starters for the confirmation page
//   styles     optional: { questionId: (options, chosen) => html } to show answers other than as pills
//   setup      optional: { questionId: (view, options, { onChange, onDone }) => void } for styles that need wiring
//   variants   optional: { key: { label, html: (options, chosen) => html } } design options to try on every question without a style,
//              with a switcher above the answers (?style=key works too)
import { thumbHTML, setupThumb } from '/plot-twist/thumb.js'

export function startFlow (cfg) {
  // ---------- State: kept for the visit, so refresh and back keep your answers ----------
  const state = Object.assign({ answers: {}, list: [], i: 0, accepted: null, ai: false }, JSON.parse(sessionStorage.getItem(cfg.key) || '{}'))
  delete state.answers.place; delete state.answers.extra // from the removed 'Anything else' step
  const save = () => sessionStorage.setItem(cfg.key, JSON.stringify(state))
  const view = document.getElementById('view')
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
  const levelLabel = { comfortable: 'Comfortable', stretch: 'A little stretch' }
  const current = () => state.list[state.i]
  // AI text goes into the page, so escape it
  const kind = a => a.source === 'Opportunity Exchange' ? 'opportunity' : 'event'
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
  const { questions, starters } = cfg

  // ---------- Adventures: from Claude via /api/adventures, or the written list if that fails ----------
  async function askAI (exclude) {
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 90000) // searching for real events can take a while
    try {
      const res = await fetch('/api/adventures/', {
        method: 'POST', headers: { 'content-type': 'application/json' }, signal: ctrl.signal,
        body: JSON.stringify({ quest: cfg.quest, ...state.answers, exclude })
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return (await res.json()).adventures
    } finally { clearTimeout(timer) }
  }
  // The hand-written list, shaped like the AI's answers
  const fromList = (skip = []) => cfg.fromList(state.answers).filter(a => !skip.includes(a.title))

  // ---------- Routing: #q1 #q2 #q3 #finding #card #done, and #surprise (skips the questions) ----------
  function go (hash, replace) {
    history[replace ? 'replaceState' : 'pushState'](null, '', hash)
    render()
  }
  addEventListener('popstate', render)

  function render () {
    let route = location.hash.slice(1) || 'q1'
    if ((route === 'card' || route === 'done') && !state.list.length) route = 'q1'
    if (route === 'done' && !state.accepted) route = 'card'
    const q = route.match(/^q([123])$/)
    if (q) showQuestion(Number(q[1]) - 1)
    else if (route === 'finding') showFinding()
    else if (route === 'surprise') showSurprise()
    else if (route === 'card') showCard()
    else if (route === 'done') showDone()
    else showQuestion(0)
    scrollTo(0, 0)
    view.querySelector('h1')?.focus({ preventScroll: true })
  }

  // ---------- Questions: pills, one answer each ----------
  // Design options to compare: remembered for the visit
  const VARIANT_KEY = `pt-variant-${cfg.quest}`
  const fromUrl = new URLSearchParams(location.search).get('style')
  if (cfg.variants?.[fromUrl]) sessionStorage.setItem(VARIANT_KEY, fromUrl)
  const variant = () => cfg.variants && (cfg.variants[sessionStorage.getItem(VARIANT_KEY)] ? sessionStorage.getItem(VARIANT_KEY) : Object.keys(cfg.variants)[0])
  const switcherHTML = v => `<div class="pt-switch" role="group" aria-label="Design option">
    <span class="pt-switch__label">Design option</span>
    ${Object.entries(cfg.variants).map(([key, d], i) => `<button type="button" data-variant="${key}" aria-pressed="${key === v}">${String.fromCharCode(65 + i)}: ${d.label}</button>`).join('')}
  </div>`

  // A question can show its answers its own way (cfg.variants or cfg.styles), otherwise as pills
  function showQuestion (n) {
    const q = questions[n]
    // A style picked for this question (cfg.styles) wins; otherwise the design option being compared
    const fixed = cfg.styles?.[q.id]
    const v = fixed ? null : variant()
    const custom = fixed || (v && cfg.variants[v].html)
    document.title = `Question ${n + 1} of 3 – ${cfg.name} – SideQuest – Prototype`
    view.innerHTML = `
      <a href="${n ? '#q' + n : '../quests/'}" class="govuk-back-link govuk-back-link--inverse">Back</a>
      <div class="pt-question">
        <h1 class="govuk-heading-l" id="q-title" tabindex="-1">${q.title}</h1>
        ${v ? switcherHTML(v) : ''}
        ${custom ? custom(q.options, state.answers[q.id]) : `<div class="pt-pills" role="group" aria-labelledby="q-title">
          ${q.options.map((o, i) => `<button type="button" class="pt-pill pt-rise" style="--i:${i}" data-value="${o.value}" aria-pressed="${state.answers[q.id] === o.value}">${o.label}</button>`).join('')}
        </div>`}
      </div>`
    // A style with its own setup (the slider) sets the answer as it moves, and Continue moves on
    if (cfg.setup?.[q.id]) return cfg.setup[q.id](view, q.options, {
      onChange: value => { state.answers[q.id] = value; save() },
      onDone: () => go(n < 2 ? '#q' + (n + 2) : '#finding')
    })
    view.querySelectorAll('[data-variant]').forEach(btn => btn.addEventListener('click', () => {
      sessionStorage.setItem(VARIANT_KEY, btn.dataset.variant)
      showQuestion(n)
      view.querySelector(`[data-variant="${btn.dataset.variant}"]`).focus()
    }))
    const answers = view.querySelectorAll('[data-value]')
    answers.forEach(pill => pill.addEventListener('click', () => {
      state.answers[q.id] = pill.dataset.value; save()
      answers.forEach(p => p.setAttribute('aria-pressed', p === pill))
      // A beat to see your choice, then on to the next question
      setTimeout(() => go(n < 2 ? '#q' + (n + 2) : '#finding'), reduceMotion ? 0 : (custom ? 550 : 350))
    }))
  }

  // ---------- Finding: stands in for the AI ----------
  function showFinding () {
    document.title = `Finding your adventure – ${cfg.name} – SideQuest – Prototype`
    view.innerHTML = `
      <div class="pt-finding">
        <img class="pt-finding__img" src="../images/${cfg.quest}.svg" alt="" width="200" height="150">
        <h1 class="govuk-heading-l" tabindex="-1">Finding your adventure<span class="pt-dots" aria-hidden="true"><span>.</span><span>.</span><span>.</span></span></h1>
        <p class="govuk-body" id="finding-msg">Matching your answers to things you could try.</p>
      </div>`
    state.list = []; state.i = 0; state.accepted = null; save()
    const asked = { ...state.answers }
    const msgs = ['Searching Eventbrite, Meetup and Opportunity Exchange.', 'Checking dates and prices.', 'Picking the ones that suit you.', 'Making sure the links are real.', 'Nearly there.']
    const tick = () => { const el = document.getElementById('finding-msg'); if (el) el.textContent = msgs.shift() || 'Nearly there.' }
    setTimeout(tick, 1200)
    const ticker = setInterval(tick, 6000)
    const wait = new Promise(resolve => setTimeout(resolve, reduceMotion ? 300 : 1800)) // a beat, even if it's quick
    askAI([])
      .then(list => { state.ai = true; return list })
      .catch(err => { console.warn('Using the written adventures:', err.message); state.ai = false; return fromList() })
      .then(async list => {
        await wait; clearInterval(ticker)
        if (location.hash !== '#finding' || JSON.stringify(asked) !== JSON.stringify(state.answers)) return
        state.list = realFirst(list); state.i = 0; save()
        go('#card', true)
      })
  }

  // ---------- Surprise me: random answers, then a deck of adventures shuffles and lands on one ----------
  function showSurprise () {
    document.title = `Shuffling adventures – ${cfg.name} – SideQuest – Prototype`
    for (const q of questions) state.answers[q.id] = q.options[Math.floor(Math.random() * q.options.length)].value
    const list = fromList()
    Object.assign(state, { list, i: 0, accepted: null, ai: false }); save()
    if (reduceMotion) return go('#card', true)
    view.innerHTML = `
      <div class="pt-shuffling">
        <h1 class="govuk-heading-l" tabindex="-1">Shuffling adventures<span class="pt-dots" aria-hidden="true"><span>.</span><span>.</span><span>.</span></span></h1>
        <div class="pt-deck" aria-hidden="true"></div>
        <p class="govuk-visually-hidden" id="deck-msg" aria-live="polite"></p>
      </div>`
    const deck = view.querySelector('.pt-deck'), winner = list[0]
    // Everything else, in a random order, then the winner last
    const pool = list.slice(1).sort(() => Math.random() - 0.5)
    const colours = ['#F2C4DE', '#C9E2F8', '#BFE6CF', '#F3DFA8', '#D9C6F5', '#FBE3D4', '#F3F59A']
    let delay = 60, k = 0
    const deal = (a, last) => {
      const speed = Math.min(delay, 320)
      // Only one card on its way out at a time, or they pile up at speed
      deck.querySelectorAll('.pt-mini.is-out').forEach(el => el.remove())
      const out = deck.querySelector('.pt-mini')
      if (out) { out.classList.add('is-out'); setTimeout(() => out.remove(), speed) }
      deck.insertAdjacentHTML('beforeend', `
        <div class="pt-mini${last ? ' is-winner' : ''}" style="--bg:${colours[k % colours.length]};--speed:${speed}ms">
          <span class="pt-mini__type">${esc(a.type)}</span>
          <img src="../images/${cfg.quest}.svg" alt="" width="120" height="90">
          <p class="pt-mini__title">${esc(a.title)}</p>
        </div>`)
      k++
    }
    const tick = () => {
      if (location.hash !== '#surprise') return // they've left
      if (delay < 420 && pool.length) {
        deal(pool[k % pool.length])
        delay *= 1.13 // fast, then slowing down
        return setTimeout(tick, delay)
      }
      deal(winner, true)
      view.querySelector('h1').firstChild.textContent = 'Your surprise adventure'
      view.querySelector('.pt-dots')?.remove()
      document.getElementById('deck-msg').textContent = `Your surprise adventure: ${winner.title}`
      setTimeout(() => { if (location.hash === '#surprise') go('#card', true) }, 1400)
    }
    tick()
  }

  // ---------- The Adventure card ----------
  function cardHTML (a) {
    return `
      <article class="pt-adventure" aria-labelledby="adv-title">
        <ul class="pt-tags" aria-label="About this adventure">
          <li class="pt-tag pt-tag--quest">${cfg.tag}</li><li class="pt-tag">${esc(a.type)}</li><li class="pt-tag">${levelLabel[a.level] || ''}</li>${a.url ? `<li class="pt-tag pt-tag--real">Real ${kind(a)} on ${esc(a.source)}</li>` : state.ai ? '<li class="pt-tag">Suggested by AI</li>' : ''}
        </ul>
        <img class="pt-adventure__img" src="../images/${cfg.quest}.svg" alt="" width="200" height="150">
        <h1 class="govuk-heading-xl" id="adv-title" tabindex="-1">${a.url
          ? `<a class="pt-adventure__link" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${esc(a.title)}<span class="govuk-visually-hidden"> (opens in new tab)</span></a>`
          : esc(a.title)}</h1>
        <p class="govuk-body-l">${esc(a.summary)}</p>
        <h2 class="govuk-heading-m">About this adventure</h2>
        <p class="govuk-body">${esc(a.about)}</p>
        <h2 class="govuk-heading-s">Skills you’ll build</h2>
        <ul class="pt-chips">${a.skills.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
        <dl class="pt-facts">
          <div><dt>${a.url ? 'When' : 'Time'}</dt><dd>${esc(a.time)}</dd></div>
          <div><dt>Cost</dt><dd>${esc(a.cost)}</dd></div>
          <div><dt>Where</dt><dd>${esc(a.where)}</dd></div>
          <div><dt>Who you’ll meet</dt><dd>${esc(a.meet)}</dd></div>
        </dl>
        ${a.url ? `<p class="pt-source"><a class="govuk-link govuk-link--inverse" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">See this ${kind(a)} on ${esc(a.source)} (opens in new tab)</a></p>` : ''}
      </article>`
  }

  function showCard () {
    const a = current()
    document.title = `${esc(a.title)} – ${cfg.name} – SideQuest – Prototype`
    view.innerHTML = `
      <div class="pt-card-top">
        <a href="../quests/" class="govuk-back-link govuk-back-link--inverse" id="start-again">Start again</a>
        <button type="button" class="pt-shuffle" id="shuffle">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M3 7h3.5c2 0 3.2 1 4.4 2.7l2.2 4.6C14.3 16 15.5 17 17.5 17H21M17.5 4 21 7l-3.5 3M3 17h3.5c1.3 0 2.2-.4 3-1.2M13.5 8.2C14.3 7.4 15.2 7 16.5 7M17.5 14 21 17l-3.5 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          Shuffle<span class="govuk-visually-hidden">: show me another adventure</span>
        </button>
      </div>
      <span class="govuk-caption-l pt-card-caption">Your adventure</span>
      <div id="card-slot" class="pt-rise" style="--i:0">${cardHTML(a)}</div>
      <div class="pt-accept">${thumbHTML({ href: '#done', label: 'Accept this adventure', pledge: 'I accept this adventure', id: 'accept' })}</div>`
    document.getElementById('shuffle').addEventListener('click', shuffle)
    // Start again: forget this visit's answers and go back to choosing a side quest
    document.getElementById('start-again').addEventListener('click', () => sessionStorage.removeItem(cfg.key))
    setupThumb(view.querySelector('.pt-accept .pt-thumb-wrap'), {
      verb: 'accept',
      onDone: (thumb, reduced) => setTimeout(() => { state.accepted = current(); save(); go('#done') }, reduced ? 0 : 450)
    })
  }

  // Fetch the next few while they look at the last one, so Shuffle stays quick
  let more = null
  // Real events (with a link to book) come before general ideas, including ones fetched later for Shuffle.
  // Cards already shown stay where they are.
  const realFirst = list => [...list.filter(a => a.url), ...list.filter(a => !a.url)]
  function addToList (list) {
    state.list = [...state.list.slice(0, state.i + 1), ...realFirst([...state.list.slice(state.i + 1), ...list])]
  }

  function topUp () {
    if (more || state.i < state.list.length - 2) return more // start on the second-to-last card
    const seen = state.list.map(a => a.title)
    more = (state.ai ? askAI(seen) : Promise.reject(new Error('list')))
      .catch(() => fromList(seen))
      .then(list => { addToList(list.length ? list : fromList()); save() })
      .finally(() => { more = null })
    return more
  }

  async function shuffle () {
    const slot = document.getElementById('card-slot'), btn = document.getElementById('shuffle')
    if (btn.getAttribute('aria-busy') === 'true') return
    if (state.i >= state.list.length - 1) {
      btn.setAttribute('aria-busy', 'true'); btn.classList.add('is-busy')
      await topUp()
      btn.removeAttribute('aria-busy'); btn.classList.remove('is-busy')
    }
    state.i = (state.i + 1) % state.list.length; save()
    topUp()
    const swap = () => {
      const a = current()
      slot.innerHTML = cardHTML(a)
      document.title = `${esc(a.title)} – ${cfg.name} – SideQuest – Prototype`
      slot.classList.remove('is-out'); slot.classList.add('is-in')
      setTimeout(() => slot.classList.remove('is-in'), 400)
      document.getElementById('adv-title').focus({ preventScroll: true })
      slot.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    }
    if (reduceMotion) return swap()
    slot.classList.add('is-out')
    setTimeout(swap, 250)
  }

  // ---------- Confirmation ----------
  function showDone () {
    const a = state.accepted
    document.title = `Quest accepted: ${esc(a.title)} – SideQuest – Prototype`
    view.innerHTML = `
      <div class="pt-done">
        <div class="pt-done__badge pt-pop" aria-hidden="true">
          <svg viewBox="0 0 48 48" width="56" height="56" focusable="false"><path d="M13 25l8 8 15-17" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span class="pt-burst"></span><span class="pt-burst"></span><span class="pt-burst"></span><span class="pt-burst"></span>
        </div>
        <span class="govuk-caption-l">Quest accepted</span>
        <h1 class="govuk-heading-xl" tabindex="-1">${esc(a.title)}</h1>
        <p class="govuk-body-l">Nice one. Here’s how to make it happen.</p>
        <ul class="pt-facts pt-facts--inline">
          <li><strong>${a.url ? 'When' : 'Time'}</strong> ${esc(a.time)}</li><li><strong>Cost</strong> ${esc(a.cost)}</li><li><strong>Where</strong> ${esc(a.where)}</li>
        </ul>
        ${a.url ? `<a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer" role="button" draggable="false" class="govuk-button govuk-button--inverse pt-book" data-module="govuk-button">${kind(a) === 'event' ? 'Book' : 'Sign up'} on ${esc(a.source)}<span class="govuk-visually-hidden"> (opens in new tab)</span></a>` : ''}
        <section class="pt-paper pt-rise" style="--i:1">
          <h2 class="govuk-heading-m">How to do it</h2>
          <ol class="pt-steps">${a.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
        </section>
        <section class="pt-paper pt-rise" style="--i:2">
          <h2 class="govuk-heading-m">What to bring</h2>
          <ul class="pt-bring">${a.bring.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
        </section>
        <section class="pt-paper pt-rise" style="--i:3">
          <h2 class="govuk-heading-m">Conversation starters</h2>
          <p class="govuk-body">Not sure what to say? Try one of these.</p>
          <ul class="pt-starters">${(a.starters || starters).map(s => `<li>“${esc(s.replace(/^["“]|["”]$/g, ''))}”</li>`).join('')}</ul>
        </section>
        <p class="pt-done__back"><a href="../quests/" class="pt-pill pt-pill--link">Back to side quests</a></p>
      </div>`
  }

  render()
}
