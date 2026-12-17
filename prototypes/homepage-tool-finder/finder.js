// Everything the tool finder can show: tools, careers and guidance, plus how the statement picks from them.
// Edit the copy here. Each card: type (tool, career or guidance), title, text, and for tools a button label.

export const cards = {
  // Tools
  'ai-assistant': { type: 'tool', title: 'AI work assistant', text: 'Chat about jobs, skills, your CV or an interview, any time.', button: 'Start a chat' },
  'cv-builder': { type: 'tool', title: 'Build a CV', text: 'Make a CV step by step, then download it.', button: 'Start' },
  'action-plan': { type: 'tool', title: 'Action plan', text: 'Set your goals and track the steps to get there.', button: 'Start' },
  'skills-check': { type: 'tool', title: 'Skills assessment', text: 'Find out what you’re good at and the jobs that use it.', button: 'Start' },
  'career-quiz': { type: 'tool', title: 'Explore career quiz', text: 'Answer a few questions and get job ideas to look into.', button: 'Start' },
  'interview-practice': { type: 'tool', title: 'Practise interviewing', text: 'Answer common questions and get AI feedback.', button: 'Start', tag: 'Experimental' },
  'find-job': { type: 'tool', title: 'Find a job', text: 'Search thousands of jobs across the UK.', button: 'Search jobs' },
  'find-course': { type: 'tool', title: 'Find a course', text: 'Courses near you, online or part-time, many of them free.', button: 'Search courses' },
  'apprenticeships': { type: 'tool', title: 'Find an apprenticeship', text: 'Earn while you learn, at any age.', button: 'Search' },

  // Careers
  teaching: { type: 'career', title: 'Get into teaching', text: 'Train to teach, with bursaries for some subjects.' },
  prison: { type: 'career', title: 'Prison and probation jobs', text: 'Help people turn their lives around.' },
  'civil-service': { type: 'career', title: 'Join the Civil Service', text: 'Jobs in every part of the UK, at every level.' },
  'early-years': { type: 'career', title: 'Early years careers', text: 'Work with young children in nurseries and schools.' },
  care: { type: 'career', title: 'Adult social care', text: 'No experience needed to start, with training on the job.' },
  nhs: { type: 'career', title: 'Careers in the NHS', text: 'More than 350 roles, not just doctors and nurses.' },

  // Guidance
  'jobs-sectors': { type: 'guidance', title: 'Learn about jobs and sectors', text: 'What the work is like, what it pays and how to get in.' },
  'write-cv': { type: 'guidance', title: 'How to write a CV', text: 'What to include, and how to make it stand out.' },
  'interview-guide': { type: 'guidance', title: 'Interview guidance', text: 'Common questions and how to answer them.' },
  disability: { type: 'guidance', title: 'Disability and work', text: 'Your rights, and support to find and stay in work.' },
  'cv-gaps': { type: 'guidance', title: 'Explaining gaps in your CV', text: 'How to talk about time out of work with confidence.' },
  'first-job': { type: 'guidance', title: 'Getting your first job', text: 'Where to look, and what employers want to see.' },
  'change-career': { type: 'guidance', title: 'Changing career', text: 'Use the skills you have to move into something new.' },
  'free-training': { type: 'guidance', title: 'Free courses and Skills Bootcamps', text: 'Training you can do for free, including in the evenings.' },
  'uk-work': { type: 'guidance', title: 'Working in the UK', text: 'Getting your qualifications recognised, and your right to work.' },
  pay: { type: 'guidance', title: 'Pay and benefits when you start work', text: 'What happens to your benefits when you get a job.' }
}

const labels = { tool: 'Tool', career: 'Featured career', guidance: 'Guidance' }

// Placeholder text for the Template view (see /homepage-shared/content-switch.js): the card's place in its list (i) numbers tools
const tplTitle = (c, i) => ({ tool: `Tool ${i + 1}`, career: 'Career title', guidance: 'Guidance title goes here' }[c.type])

export const cardHTML = (c, i = 0) => `<li class="hx-tile hx-tile--${c.type}">
  <p class="hx-tile__tags"><strong class="hx-type hx-type--${c.type}">${labels[c.type]}</strong>${c.tag ? `<strong class="govuk-tag govuk-tag--yellow hx-tile__flag">${c.tag}</strong>` : ''}</p>
  <h3 class="hx-tile__title">${c.type === 'tool' ? `<span data-tpl="${tplTitle(c, i)}">${c.title}</span>` : `<a class="govuk-link hx-stretch" href="#" data-tpl="${tplTitle(c, i)}">${c.title}</a>`}</h3>
  <p class="hx-tile__text" data-tpl="Short description goes here.">${c.text}</p>
  ${c.type === 'tool'
    ? `<a href="#" role="button" draggable="false" class="govuk-button govuk-!-margin-bottom-0 hx-tile__button" data-module="govuk-button"><span data-tpl="Go">${c.button}</span><span class="govuk-visually-hidden">: <span data-tpl="${tplTitle(c, i)}">${c.title}</span></span></a>`
    : ''}
</li>`

// A list of cards, with tools numbered among themselves for the Template view (Tool 1, Tool 2…)
export const cardsHTML = list => { let n = 0; return list.map(c => cardHTML(c, c.type === 'tool' ? n++ : 0)).join('') }

// "Help me …" decides the first 3 cards; "I want to …" and "I'm …" add 3 more. Duplicates are dropped.
const byHelp = {
  explore: ['career-quiz', 'skills-check', 'jobs-sectors'],
  cv: ['cv-builder', 'write-cv', 'ai-assistant'],
  interview: ['interview-practice', 'interview-guide', 'ai-assistant'],
  find: ['find-job', 'apprenticeships', 'action-plan'],
  train: ['find-course', 'free-training', 'apprenticeships']
}
const byWant = {
  first: ['first-job', 'early-years'],
  change: ['change-career', 'nhs'],
  better: ['action-plan', 'civil-service'],
  back: ['cv-gaps', 'care'],
  skills: ['free-training', 'teaching']
}
const byWho = {
  looking: ['ai-assistant'],
  school: ['apprenticeships'],
  working: ['action-plan'],
  returning: ['pay'],
  'new-uk': ['uk-work']
}
const spare = ['ai-assistant', 'jobs-sectors', 'action-plan', 'find-job']

export function pick ({ who, want, help }) {
  const ids = [...new Set([...byHelp[help], ...byWant[want], ...byWho[who], ...spare])].slice(0, 6)
  return ids.map(id => cards[id])
}

// A line from our guidance under the results, to tempt people further in
export const templateQuote = { text: '“A click-baity quote or piece of info from one of our guidance. Could also be about motivation.”', link: 'Read more' }

export const quotes = {
  explore: { text: '“Most people have more skills than they think. Things you do outside work count too.”', link: 'Read: Finding your skills' },
  cv: { text: '“Keep your CV to 2 pages, and put what matters most for the job at the top.”', link: 'Read: How to write a CV' },
  interview: { text: '“Nerves are normal. Interviewers expect them, and a pause before you answer is fine.”', link: 'Read: Interview guidance' },
  find: { text: '“Lots of jobs are never advertised. Telling people you’re looking really does help.”', link: 'Read: Ways to find work' },
  train: { text: '“You could get paid while you train, with an apprenticeship at any age.”', link: 'Read: Apprenticeships explained' }
}
