// The curiosity quest: its 3 questions and the adventures it can suggest when the AI isn't available.
// Answers are matched against each adventure's tags, best first.

export const questions = [
  {
    id: 'world',
    title: 'What world would you love to dive into?',
    options: [
      { value: 'music', label: 'Music' },
      { value: 'food', label: 'Food' },
      { value: 'nature', label: 'Nature' },
      { value: 'sports', label: 'Sports' },
      { value: 'art', label: 'Art' },
      { value: 'crafts', label: 'Crafts' },
      { value: 'tech', label: 'Technology' },
      { value: 'history', label: 'History' },
      { value: 'everything', label: 'A little bit of everything' }
    ]
  },
  {
    id: 'setting',
    title: 'What’s your ideal adventure setting?',
    options: [
      { value: 'indoors', label: 'Indoors' },
      { value: 'outdoors', label: 'Outdoors' },
      { value: 'either', label: 'Happy to explore' }
    ]
  },
  {
    id: 'kind',
    title: 'What kind of quest are you up for?',
    options: [
      { value: 'try', label: 'Trying a new activity' },
      { value: 'make', label: 'Making or creating something' },
      { value: 'learn', label: 'Learning from someone' },
      { value: 'visit', label: 'Visiting somewhere new' },
      { value: 'surprise', label: 'Surprise me' }
    ]
  }
]

// world: the worlds it belongs to. setting: indoors or outdoors. kind: the kinds of quest it is.
export const adventures = [
  {
    id: 'drum-circle', title: 'Join a community drumming session', type: 'Class',
    summary: 'Sit in a circle, pick up a drum and follow the beat. No experience needed.',
    about: 'Community drumming groups lend you a drum and teach simple rhythms that build into something big. It’s loud, it’s easy to pick up and nobody notices if you miss a beat.',
    skills: ['Rhythm', 'Listening', 'Letting go'],
    time: '1 to 2 hours', cost: 'Free to £8', where: 'Community centres, arts venues', meet: 'Beginners and regulars',
    world: ['music'], setting: ['indoors'], kind: ['try', 'learn'], level: 'comfortable',
    steps: ['Search “community drumming” or “samba band beginners” with your town.', 'Check they lend drums, most do.', 'Turn up 10 minutes early and tell the leader it’s your first time.'],
    bring: ['Water', 'Earplugs, if you like it quieter']
  },
  {
    id: 'record-fair', title: 'Dig through a record fair', type: 'Visit',
    summary: 'Flick through crates of vinyl and ask the sellers what they’d recommend.',
    about: 'Record fairs are full of people who love talking about music. Set yourself a small budget, pick a genre you don’t know and ask a stallholder for their favourite.',
    skills: ['Curiosity', 'Asking questions', 'Discovering new music'],
    time: '1 to 2 hours', cost: 'Free entry, often', where: 'Town halls, markets', meet: 'Collectors and music fans',
    world: ['music', 'history'], setting: ['indoors'], kind: ['visit'], level: 'comfortable',
    steps: ['Search “record fair” with your nearest city.', 'Set a budget, even £5.', 'Ask one seller: “What should someone new to this listen to?”'],
    bring: ['Cash', 'A tote bag']
  },
  {
    id: 'cookery-class', title: 'Take a cooking class from another country', type: 'Class',
    summary: 'Learn to make a dish you’ve never tried, then eat it.',
    about: 'Lots of community kitchens and cafés run classes where a home cook teaches the food they grew up with. You learn the dish and the story behind it.',
    skills: ['Cooking', 'Following instructions', 'Trying new things'],
    time: '2 to 3 hours', cost: '£10 to £35', where: 'Community kitchens, cafés', meet: 'Home cooks and food lovers',
    world: ['food'], setting: ['indoors'], kind: ['learn', 'make', 'try'], level: 'stretch',
    steps: ['Search “community cooking class” or “supper club class” with your town.', 'Pick a cuisine you’ve never cooked.', 'Ask the cook what their family makes for special occasions.'],
    bring: ['A container for leftovers', 'An apron, if you have one']
  },
  {
    id: 'food-market', title: 'Eat your way round a food market', type: 'Visit',
    summary: 'Try 3 things you’ve never eaten before, from 3 different stalls.',
    about: 'Street food and farmers’ markets are a cheap way to taste the world. Traders love to explain what’s in a dish and how to eat it.',
    skills: ['Trying new things', 'Small talk'],
    time: '1 to 2 hours', cost: '£5 to £15', where: 'Markets', meet: 'Traders and food fans',
    world: ['food'], setting: ['outdoors'], kind: ['visit', 'try'], level: 'comfortable',
    steps: ['Find a street food or farmers’ market near you this weekend.', 'Walk the whole market once before you buy.', 'Choose 3 things you’ve never had and ask each trader what it is.'],
    bring: ['Cash and card', 'An appetite']
  },
  {
    id: 'bioblitz', title: 'Go on a guided nature walk', type: 'Event',
    summary: 'A ranger or local expert shows you birds, bugs and plants you’d walk straight past.',
    about: 'Wildlife trusts and parks run free guided walks for beginners. You’ll learn to spot and name things, and you’ll never see your local park the same way again.',
    skills: ['Observation', 'Patience', 'Naming wildlife'],
    time: '1 to 2 hours', cost: 'Free to £5', where: 'Parks, nature reserves', meet: 'Rangers and nature lovers',
    world: ['nature'], setting: ['outdoors'], kind: ['learn', 'visit'], level: 'comfortable',
    steps: ['Search your local wildlife trust or park for “guided walk”.', 'Book a place if needed.', 'Download a free plant or bird ID app before you go.'],
    bring: ['Comfy shoes', 'A waterproof', 'Water']
  },
  {
    id: 'conservation-day', title: 'Spend a day on a conservation project', type: 'Volunteering',
    summary: 'Plant trees, clear ponds or build paths with a friendly volunteer team.',
    about: 'Conservation volunteers welcome first-timers and give you the tools and training. It’s hands-on, outdoors and you can see what you’ve done by the end of the day.',
    skills: ['Teamwork', 'Practical skills', 'Stamina'],
    time: 'Half a day or a day', cost: 'Free', where: 'Parks, woods, reserves', meet: 'Volunteers of all ages',
    world: ['nature'], setting: ['outdoors'], kind: ['make', 'try'], level: 'stretch',
    steps: ['Search “conservation volunteering” with your area.', 'Pick a one-off task day.', 'Wear clothes you don’t mind getting muddy.'],
    bring: ['Old clothes and boots', 'Lunch', 'A waterproof']
  },
  {
    id: 'parkrun', title: 'Walk, jog or run a parkrun', type: 'Event',
    summary: 'A free, timed 5k every Saturday morning. Walking is welcome.',
    about: 'Parkrun happens in parks across the UK. People of every speed take part, and there’s always someone at the back walking with you.',
    skills: ['Fitness', 'Routine', 'Confidence'],
    time: 'Saturday mornings, about an hour', cost: 'Free', where: 'Parks', meet: 'Runners, walkers, volunteers',
    world: ['sports', 'nature'], setting: ['outdoors'], kind: ['try'], level: 'comfortable',
    steps: ['Register free on the parkrun website and print your barcode.', 'Find your nearest event.', 'Arrive 15 minutes early for the first-timers’ briefing.'],
    bring: ['Your barcode', 'Trainers', 'Water']
  },
  {
    id: 'taster-session', title: 'Try a taster session for a new sport', type: 'Class',
    summary: 'Climbing, fencing, table tennis: try one session before you commit.',
    about: 'Many clubs and leisure centres run cheap taster sessions for complete beginners, with kit included. It’s a low-pressure way to find something you actually enjoy.',
    skills: ['Coordination', 'Trying new things', 'Listening to a coach'],
    time: '1 to 2 hours', cost: '£5 to £15', where: 'Leisure centres, clubs', meet: 'Coaches and beginners',
    world: ['sports'], setting: ['indoors'], kind: ['try', 'learn'], level: 'stretch',
    steps: ['Pick a sport you’ve never done.', 'Search “[sport] taster session” with your town.', 'Ask what kit is included when you book.'],
    bring: ['Sports clothes', 'Water']
  },
  {
    id: 'gallery-tour', title: 'Join a free gallery tour', type: 'Visit',
    summary: 'A guide brings a handful of artworks to life in under an hour.',
    about: 'Most public galleries run free tours or short talks. A good guide tells you the stories behind the work, which makes it far easier to know what you’re looking at.',
    skills: ['Looking closely', 'Talking about ideas'],
    time: 'About an hour', cost: 'Usually free', where: 'Galleries and museums', meet: 'Guides and art fans',
    world: ['art', 'history'], setting: ['indoors'], kind: ['visit', 'learn'], level: 'comfortable',
    steps: ['Check your nearest gallery’s website for “tours” or “talks”.', 'Turn up a few minutes early to the meeting point.', 'Ask the guide which piece is their favourite.'],
    bring: ['A notebook, if you like']
  },
  {
    id: 'urban-sketching', title: 'Go urban sketching', type: 'Meetup',
    summary: 'Draw the streets around you with a group, then share your sketches.',
    about: 'Urban sketching groups meet outdoors, draw for an hour or two, then lay their sketchbooks out together. Everyone’s style is different and beginners are welcome.',
    skills: ['Drawing', 'Observation', 'Sharing your work'],
    time: '2 to 3 hours', cost: 'Free', where: 'Streets, parks, landmarks', meet: 'Sketchers of all levels',
    world: ['art'], setting: ['outdoors'], kind: ['make', 'try'], level: 'stretch',
    steps: ['Search “urban sketchers” with your city.', 'Join a meetup and bring any pen and paper.', 'Draw something small, like a door or a lamp post.'],
    bring: ['A pen', 'A small sketchbook', 'Something to sit on']
  },
  {
    id: 'craft-workshop', title: 'Make something at a craft workshop', type: 'Class',
    summary: 'Pottery, printmaking or weaving: leave with something you made.',
    about: 'Beginner craft workshops give you all the materials and show you step by step. There’s something satisfying about taking home a mug or print you made yourself.',
    skills: ['Working with your hands', 'Patience', 'Creativity'],
    time: '2 to 3 hours', cost: '£15 to £45', where: 'Studios, craft shops, community centres', meet: 'Makers and beginners',
    world: ['crafts', 'art'], setting: ['indoors'], kind: ['make', 'learn'], level: 'comfortable',
    steps: ['Choose a craft: pottery, printmaking, weaving or embroidery.', 'Search “beginner [craft] workshop” with your town.', 'Ask the tutor what to try next if you enjoyed it.'],
    bring: ['Clothes you don’t mind getting messy']
  },
  {
    id: 'repair-cafe', title: 'Fix something at a repair café', type: 'Event',
    summary: 'Bring something broken. Volunteers show you how to mend it.',
    about: 'At repair cafés, volunteer fixers help you repair clothes, lamps, toasters and bikes. You sit with them and learn how it works, rather than just handing it over.',
    skills: ['Fixing things', 'Problem solving', 'Asking for help'],
    time: '1 to 3 hours', cost: 'Free, donations welcome', where: 'Community halls', meet: 'Fixers and makers',
    world: ['crafts', 'tech'], setting: ['indoors'], kind: ['make', 'learn'], level: 'comfortable',
    steps: ['Search “repair café” with your town.', 'Pick something small and broken to bring.', 'Ask the fixer to show you, not just do it.'],
    bring: ['The broken thing', 'Any parts or chargers that go with it']
  },
  {
    id: 'code-club', title: 'Build your first website at a beginners’ coding session', type: 'Class',
    summary: 'In one evening, go from nothing to a web page you made.',
    about: 'Free beginners’ coding meetups and library sessions walk you through the basics. By the end you’ll have something on screen that you built.',
    skills: ['Coding basics', 'Problem solving', 'Persistence'],
    time: '2 to 3 hours', cost: 'Free', where: 'Libraries, tech hubs, online', meet: 'Coders and beginners',
    world: ['tech'], setting: ['indoors'], kind: ['make', 'learn', 'try'], level: 'stretch',
    steps: ['Search “beginners coding workshop” or check your library’s events.', 'Bring a laptop if you have one: many sessions can lend one.', 'Write down one thing you’d like to build next.'],
    bring: ['A laptop, if you have one', 'A charger']
  },
  {
    id: 'heritage-open-day', title: 'Go behind the scenes on a heritage open day', type: 'Visit',
    summary: 'Step inside buildings that are usually closed to the public.',
    about: 'On heritage open days, old buildings, workshops and hidden rooms open for free. Volunteers tell you the stories of the people who lived and worked there.',
    skills: ['Curiosity', 'Local knowledge'],
    time: '1 to 3 hours', cost: 'Free', where: 'Historic buildings', meet: 'Local historians',
    world: ['history'], setting: ['indoors', 'outdoors'], kind: ['visit', 'learn'], level: 'comfortable',
    steps: ['Search “heritage open days” with your town.', 'Pick 2 places close together.', 'Ask a volunteer what surprised them most about the place.'],
    bring: ['Comfy shoes']
  },
  {
    id: 'history-walk', title: 'Take a local history walking tour', type: 'Event',
    summary: 'See your own town through the eyes of someone who knows its secrets.',
    about: 'Local history societies and guides run walking tours, often free or pay-what-you-like. You’ll find out what used to be where, and why streets have their names.',
    skills: ['Local knowledge', 'Listening'],
    time: '1 to 2 hours', cost: 'Free to £10', where: 'Town and city centres', meet: 'Guides and locals',
    world: ['history'], setting: ['outdoors'], kind: ['visit', 'learn'], level: 'comfortable',
    steps: ['Search “history walking tour” with your town.', 'Book a place if needed.', 'Ask the guide for one more place to look up afterwards.'],
    bring: ['Comfy shoes', 'A waterproof']
  },
  {
    id: 'festival-volunteer', title: 'Volunteer at a local festival', type: 'Volunteering',
    summary: 'Help out for a shift and get a taste of music, food and arts all at once.',
    about: 'Local festivals need volunteers for everything from stewarding to running stalls. You get to see behind the scenes and usually get free entry for the rest of the day.',
    skills: ['Teamwork', 'Helping people', 'Thinking on your feet'],
    time: 'A 4 to 6 hour shift', cost: 'Free', where: 'Parks and town centres', meet: 'Organisers and volunteers',
    world: ['music', 'food', 'art', 'everything'], setting: ['outdoors'], kind: ['try', 'visit'], level: 'stretch',
    steps: ['Search “festival volunteer” with your town or county.', 'Choose a shift that suits you.', 'Explore the festival when your shift ends.'],
    bring: ['Water', 'Sun cream or a waterproof']
  }
]

// Rank adventures by how well they fit the answers. Ties are shuffled, so it isn't always the same order.
export function rank (answers) {
  const score = a =>
    (answers.world === 'everything' ? (a.world.includes('everything') ? 2 : 1) : (a.world.includes(answers.world) ? 3 : 0)) +
    (answers.setting === 'either' ? 1 : (a.setting.includes(answers.setting) ? 2 : 0)) +
    (answers.kind === 'surprise' ? 0 : (a.kind.includes(answers.kind) ? 2 : 0)) +
    Math.random() * (answers.kind === 'surprise' ? 2 : 0.9)
  return adventures.map(a => ({ a, s: score(a) })).sort((x, y) => y.s - x.s).map(x => x.a)
}

// Conversation starters for any curiosity quest
export const starters = [
  'What got you into this?',
  'What should a beginner try first?',
  'Is there anywhere else I should go to see more of this?'
]
