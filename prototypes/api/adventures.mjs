// Plot twist, people quest: asks Claude for adventures that fit the 3 answers.
// Runs on Vercel as a serverless function, so the API key (ANTHROPIC_API_KEY,
// set in the Vercel project's environment variables) never reaches the browser.
// POST /api/adventures  { who, how, level, exclude: [titles already shown] }
// -> { adventures: [ ...3 adventure cards ] }
import Anthropic from '@anthropic-ai/sdk'

// Only the pill answers are accepted, so the endpoint can't be used for anything else
const WHO = {
  creatives: 'creatives', artsy: 'the artsy type', tech: 'tech people', outdoorsy: 'outdoorsy types',
  makers: 'makers and fixers', changemakers: 'changemakers (people who do good in their community)',
  founders: 'entrepreneurs', bookworms: 'bookworms', foodies: 'foodies', anyone: 'anyone: all sorts of people'
}
const HOW = {
  coffee: 'over coffee', event: 'at an event', activity: 'through a shared activity', online: 'online', any: 'open to anything'
}
const LEVEL = {
  comfortable: 'keep it comfortable',
  stretch: 'a little outside their comfort zone',
  surprise: 'surprise me: pick something unexpected, comfortable or a stretch'
}

const SYSTEM = `You suggest "adventures" for Plot twist, a UK government prototype that helps people find new opportunities by trying something new. This is the people quest: each adventure is a real-world way to meet new people.

Write for a UK audience, in GOV.UK style: plain English, short sentences, warm and encouraging, never patronising. Use British spelling. No jargon, no exclamation marks, no emoji.

Every adventure must be:
- safe, legal and suitable for adults of any background
- free or low cost (under £50, ideally under £20)
- doable by a beginner on their own, within the next month
- a kind of activity found in most UK towns or online

Keep suggestions generic. Never name a real business, venue, organiser, brand, website, date or price you can't be sure of: say "a board game café" not a specific café. Steps should tell the person what to search for or who to ask, so they can find a local one.

Fields:
- title: starts with a verb, under 45 characters, e.g. "Go to a life drawing class"
- type: one of Class, Event, Meetup, Activity, Volunteering, Visit, Online
- summary: one sentence, under 90 characters
- about: 2 or 3 sentences on what it's like and why it's a good way to meet people
- skills: exactly 3 short skills it builds, 1 to 3 words each
- time: how long, e.g. "2 hours" or "An evening"
- cost: e.g. "Free", "£5 to £10", "The price of a coffee"
- where: the kinds of places, e.g. "Cafés, libraries"
- meet: who they'll meet, under 30 characters
- level: "comfortable" or "stretch"
- steps: 3 or 4 short practical steps to make it happen
- bring: 1 to 3 things to bring
- starters: 3 conversation starters that suit this adventure, as things to say, without quote marks`

const SCHEMA = {
  type: 'object',
  properties: {
    adventures: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          type: { type: 'string', enum: ['Class', 'Event', 'Meetup', 'Activity', 'Volunteering', 'Visit', 'Online'] },
          summary: { type: 'string' },
          about: { type: 'string' },
          skills: { type: 'array', items: { type: 'string' } },
          time: { type: 'string' },
          cost: { type: 'string' },
          where: { type: 'string' },
          meet: { type: 'string' },
          level: { type: 'string', enum: ['comfortable', 'stretch'] },
          steps: { type: 'array', items: { type: 'string' } },
          bring: { type: 'array', items: { type: 'string' } },
          starters: { type: 'array', items: { type: 'string' } }
        },
        required: ['title', 'type', 'summary', 'about', 'skills', 'time', 'cost', 'where', 'meet', 'level', 'steps', 'bring', 'starters'],
        additionalProperties: false
      }
    }
  },
  required: ['adventures'],
  additionalProperties: false
}

const client = new Anthropic()
const json = (body, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } })

export async function POST (request) {
  let body
  try { body = await request.json() } catch { return json({ error: 'Send JSON' }, 400) }
  const { who, how, level } = body || {}
  if (!WHO[who] || !HOW[how] || !LEVEL[level]) return json({ error: 'Unknown answers' }, 400)
  const exclude = (Array.isArray(body.exclude) ? body.exclude : [])
    .filter(t => typeof t === 'string').slice(0, 30).map(t => t.slice(0, 80))

  const ask = `Suggest 3 different adventures for someone who wants to meet ${WHO[who]}, ${HOW[how]}, and wants to ${LEVEL[level]}.` +
    (level === 'surprise' ? '' : ` Every adventure's level should be "${level === 'comfortable' ? 'comfortable' : 'stretch'}".`) +
    ' Make the 3 feel different from each other.' +
    (exclude.length ? `\n\nThey've already seen these, so suggest something else:\n${exclude.map(t => `- ${t}`).join('\n')}` : '')

  try {
    const response = await client.beta.messages.create({
      model: 'claude-opus-5-5',
      max_tokens: 16000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default', // if the model declines, the API retries on a fallback model
      output_config: { effort: 'low', format: { type: 'json_schema', schema: SCHEMA } },
      system: SYSTEM,
      messages: [{ role: 'user', content: ask }]
    })
    if (response.stop_reason !== 'end_turn') return json({ error: `Stopped: ${response.stop_reason}` }, 502)
    const text = response.content.find(b => b.type === 'text')?.text
    const adventures = JSON.parse(text).adventures.slice(0, 3)
    if (!adventures.length) return json({ error: 'No adventures' }, 502)
    return json({ adventures })
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) console.error('Check ANTHROPIC_API_KEY:', error.message)
    else if (error instanceof Anthropic.RateLimitError) console.error('Rate limited:', error.message)
    else if (error instanceof Anthropic.APIError) console.error(`API error ${error.status}:`, error.message)
    else console.error(error)
    return json({ error: 'Could not get adventures' }, 502)
  }
}
