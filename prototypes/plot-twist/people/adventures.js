// The people quest: its 3 questions and the adventures it can suggest.
// Stand-in for AI for now: answers are matched against each adventure's tags, best first.

export const questions = [
  {
    id: 'who',
    title: 'What kind of people do you want to meet?',
    options: [
      { value: 'creatives', label: 'Creatives' },
      { value: 'artsy', label: 'The artsy type' },
      { value: 'tech', label: 'Tech bros' },
      { value: 'outdoorsy', label: 'Outdoorsy types' },
      { value: 'makers', label: 'Makers and fixers' },
      { value: 'changemakers', label: 'Changemakers' },
      { value: 'founders', label: 'Entrepreneurs' },
      { value: 'bookworms', label: 'Bookworms' },
      { value: 'foodies', label: 'Foodies' },
      { value: 'anyone', label: 'Anyone' }
    ]
  },
  {
    id: 'how',
    title: 'How do you want to meet them?',
    options: [
      { value: 'coffee', label: 'Over coffee' },
      { value: 'event', label: 'At an event' },
      { value: 'activity', label: 'Through a shared activity' },
      { value: 'online', label: 'Online' },
      { value: 'any', label: 'Open to anything' }
    ]
  },
  {
    id: 'level',
    title: 'How adventurous are you feeling?',
    options: [
      { value: 'comfortable', label: 'Keep it comfortable' },
      { value: 'stretch', label: 'A little outside my comfort zone' },
      { value: 'surprise', label: 'Surprise me!' }
    ]
  }
]

// who: kinds of people you'd meet. how: ways you'd meet them. level: comfortable or stretch.
export const adventures = [
  {
    id: 'life-drawing', title: 'Go to a life drawing class', type: 'Class',
    summary: 'Sit in a room of artists, pencil in hand, and draw what you see.',
    about: 'Drop-in life drawing classes welcome complete beginners. Nobody looks at your sketch unless you want them to, and the break halfway is when the chatting happens.',
    skills: ['Observation', 'Patience', 'Starting conversations'],
    time: '2 hours', cost: '£8 to £15', where: 'Art studios, community centres, pubs',
    who: ['creatives', 'artsy'], how: ['activity', 'event'], level: 'stretch',
    steps: ['Search “drop-in life drawing near me” and pick one marked “all levels”.', 'Book a spot or just turn up 10 minutes early.', 'Take a pencil and a sketchbook. Most classes lend boards and paper.', 'In the break, ask the person next to you how long they’ve been coming.'],
    bring: ['A pencil or charcoal', 'A cheap sketchbook', 'Cash, in case they don’t take cards']
  },
  {
    id: 'open-studios', title: 'Wander round an open studios day', type: 'Visit',
    summary: 'Artists open their workspaces to the public. Look around and ask about their work.',
    about: 'On open studios weekends, painters, potters and printmakers open their doors. It’s relaxed: you walk in, look around and say hello. Artists love being asked how they made something.',
    skills: ['Curiosity', 'Small talk', 'Seeing how creative work gets made'],
    time: '1 to 3 hours', cost: 'Free', where: 'Studio buildings and artists’ homes',
    who: ['creatives', 'artsy', 'makers', 'anyone'], how: ['event', 'coffee'], level: 'comfortable',
    steps: ['Search “open studios” with your town or the nearest city.', 'Pick 2 or 3 studios close together.', 'Ask each artist one question: “What are you working on at the moment?”', 'Grab a coffee nearby and note down who you’d like to follow.'],
    bring: ['A phone to note names', 'Comfy shoes']
  },
  {
    id: 'gallery-late', title: 'Go to a gallery late', type: 'Event',
    summary: 'Evening openings with music, talks and a crowd that’s up for a chat.',
    about: 'Many galleries and museums stay open late once a month, with DJs, talks and drop-in workshops. People come in groups and on their own, so it’s easy to fall into conversation by an artwork.',
    skills: ['Confidence going solo', 'Talking about ideas'],
    time: '2 to 3 hours', cost: 'Often free', where: 'Galleries and museums',
    who: ['artsy', 'creatives', 'anyone'], how: ['event'], level: 'comfortable',
    steps: ['Look up “late opening” or “lates” on your nearest gallery’s website.', 'Choose one with a talk or workshop: it gives you something to do.', 'Pick one piece you like and ask someone nearby what they make of it.'],
    bring: ['A friend, if you like, but solo is fine']
  },
  {
    id: 'open-mic', title: 'Sign up for an open mic night', type: 'Event',
    summary: 'Read a poem, play a song or tell a story. 5 minutes, a friendly room.',
    about: 'Open mic nights are full of people trying things out for the first time. Performing, even once, gets everyone talking to you afterwards. If that’s too much, go and watch first.',
    skills: ['Courage', 'Public speaking', 'Creative confidence'],
    time: 'An evening', cost: 'Free to £5', where: 'Pubs, cafés, arts venues',
    who: ['creatives', 'artsy'], how: ['event'], level: 'stretch',
    steps: ['Search “open mic” with your town and check which nights welcome first-timers.', 'Prepare something short: one poem, one song, or a 3-minute story.', 'Put your name on the list when you arrive.', 'Afterwards, tell one other performer what you liked about their set.'],
    bring: ['Your piece, printed or on your phone', 'A friend for moral support (optional)']
  },
  {
    id: 'tech-meetup', title: 'Go to a tech meetup', type: 'Meetup',
    summary: 'Short talks, free pizza, and people who love explaining what they’re building.',
    about: 'Tech meetups are usually an evening of 2 or 3 short talks followed by chat. You don’t need to code: product, design and curious people are all welcome. Most people go on their own.',
    skills: ['Networking', 'Learning about tech jobs', 'Asking good questions'],
    time: '2 to 3 hours', cost: 'Usually free', where: 'Offices, co-working spaces, pubs',
    who: ['tech', 'founders'], how: ['event'], level: 'stretch',
    steps: ['Search for tech meetups in your area and pick one with a talk that sounds interesting.', 'RSVP so they know numbers (and pizza).', 'After the talks, ask a speaker one question about their job.', 'Swap details with one person you’d like to talk to again.'],
    bring: ['A question about the talk topic', 'Your phone, to swap details']
  },
  {
    id: 'hack-day', title: 'Join a hack day for good', type: 'Activity',
    summary: 'Team up with strangers for a day to build something for a local cause.',
    about: 'Hack days for charities need designers, writers, organisers and problem-solvers as well as coders. You’ll be put in a team, given a real problem, and by the end of the day you’ll know your teammates well.',
    skills: ['Teamwork', 'Problem solving', 'Digital skills'],
    time: '1 day', cost: 'Free', where: 'Universities, offices, community hubs',
    who: ['tech', 'creatives', 'changemakers', 'founders'], how: ['activity', 'event'], level: 'stretch',
    steps: ['Search “civic hack day” or “charity hackathon” near you.', 'Sign up and say what you’re good at: it doesn’t have to be coding.', 'On the day, join a team whose problem you care about.', 'Stay for the show-and-tell at the end.'],
    bring: ['A laptop if you have one', 'A water bottle', 'Snacks (there’s usually food too)']
  },
  {
    id: 'game-jam', title: 'Take part in an online game jam', type: 'Online',
    summary: 'Make a tiny game with a team over a weekend, from your own room.',
    about: 'Game jams give everyone the same theme and a deadline. Teams form in online chat channels, and artists, musicians and writers are just as wanted as programmers.',
    skills: ['Collaboration', 'Creativity under pressure', 'Online teamwork'],
    time: 'A weekend', cost: 'Free', where: 'Online',
    who: ['tech', 'creatives'], how: ['online', 'activity'], level: 'comfortable',
    steps: ['Find a beginner-friendly game jam online and join its chat server.', 'Post in the team-finding channel: say what you can do and that you’re new.', 'Agree a tiny idea with your team. Small is good.', 'Submit, then play other people’s games and leave kind comments.'],
    bring: ['A computer', 'Free tools the jam recommends']
  },
  {
    id: 'virtual-coffee', title: 'Book 3 virtual coffees', type: 'Online',
    summary: '20-minute video chats with people working in jobs you’re curious about.',
    about: 'Lots of people in tech and creative jobs are happy to give 20 minutes to someone curious. Online communities often have a channel for exactly this, and it’s lower pressure than meeting in person.',
    skills: ['Asking for help', 'Career research', 'Online confidence'],
    time: '20 minutes each', cost: 'Free', where: 'Online',
    who: ['tech', 'creatives', 'founders', 'anyone'], how: ['online', 'coffee'], level: 'comfortable',
    steps: ['Join an online community for a job you’re curious about.', 'Post a short message: who you are and that you’d love a 20-minute chat.', 'Prepare 3 questions, like “What does a normal day look like?”', 'Say thank you afterwards and ask who else they’d suggest you talk to.'],
    bring: ['3 questions', 'Headphones']
  },
  {
    id: 'repair-cafe', title: 'Volunteer at a repair café', type: 'Volunteering',
    summary: 'Help fix toasters, bikes and torn jackets alongside local fixers.',
    about: 'Repair cafés are free events where volunteers fix things people bring in. You don’t need to be an expert: helping on the welcome desk or making tea puts you in the middle of every conversation.',
    skills: ['Practical skills', 'Helping others', 'Teamwork'],
    time: '3 hours', cost: 'Free', where: 'Community centres, libraries',
    who: ['tech', 'makers', 'changemakers', 'anyone'], how: ['activity', 'event'], level: 'comfortable',
    steps: ['Search “repair café” with your town.', 'Email the organiser and offer to help, even on the welcome desk.', 'On the day, ask a fixer if you can watch and hand them tools.'],
    bring: ['Something broken of your own, if you like']
  },
  {
    id: 'board-games', title: 'Go to a board game café night', type: 'Event',
    summary: 'Sit at a table of strangers and learn a new game together.',
    about: 'Board game cafés often run social nights where they put solo players together. The game does the talking for you, so it’s an easy way to meet people without the pressure of small talk.',
    skills: ['Teamwork', 'Strategy', 'Easy-going conversation'],
    time: '2 to 3 hours', cost: '£5 to £10', where: 'Board game cafés',
    who: ['anyone', 'tech', 'creatives'], how: ['event', 'coffee', 'activity'], level: 'comfortable',
    steps: ['Find a board game café near you and check for a “social” or “meet-up” night.', 'Tell the staff you’re on your own: they’ll find you a table.', 'Ask the table to teach you their favourite game.'],
    bring: ['Money for a drink and the table fee']
  },
  {
    id: 'language-exchange', title: 'Try a language exchange', type: 'Meetup',
    summary: 'Swap 30 minutes of English for 30 minutes of someone else’s language.',
    about: 'Language exchange meetups pair you with people learning English. You help them, they help you, and you get a window into somewhere else entirely. Many happen in cafés.',
    skills: ['Listening', 'A new language', 'Seeing other perspectives'],
    time: '1 to 2 hours', cost: 'The price of a coffee', where: 'Cafés, libraries',
    who: ['foodies', 'bookworms', 'anyone'], how: ['coffee', 'event'], level: 'stretch',
    steps: ['Search “language exchange” with your town.', 'Pick a language you’ve always fancied, even if you know nothing.', 'Learn to say “hello, I’m a beginner” before you go.'],
    bring: ['A notebook', 'Patience with yourself']
  },
  {
    id: 'parkrun-volunteer', title: 'Volunteer at a weekend run', type: 'Volunteering',
    summary: 'Cheer, hand out tokens or scan barcodes at a free community run.',
    about: 'Free weekly community runs rely on volunteers, and you don’t have to run. Marshals cheer from the side of the course, and everyone has a coffee together afterwards.',
    skills: ['Reliability', 'Encouraging others', 'Being part of a team'],
    time: 'Saturday morning, 2 hours', cost: 'Free', where: 'Parks',
    who: ['outdoorsy', 'changemakers', 'anyone'], how: ['activity', 'event'], level: 'comfortable',
    steps: ['Find your nearest free weekly community run.', 'Sign up for a volunteer role. Marshal is great for first-timers.', 'Join the group for coffee afterwards.'],
    bring: ['Warm layers', 'Your volunteer barcode, if they use one']
  },
  {
    id: 'improv', title: 'Book an improv taster session', type: 'Class',
    summary: 'Silly games, quick thinking and a room full of laughing strangers.',
    about: 'Improv taster sessions are made for nervous beginners. You’ll play games in pairs and small groups, so you meet everyone in the room. Nobody is funny on purpose, and that’s the fun.',
    skills: ['Thinking on your feet', 'Confidence', 'Listening'],
    time: '2 hours', cost: '£10 to £20', where: 'Theatres, arts centres',
    who: ['creatives', 'anyone', 'artsy'], how: ['activity'], level: 'stretch',
    steps: ['Search “improv taster” or “improv for beginners” near you.', 'Book a one-off session, not a course.', 'Wear something you can move in.', 'Say yes to whatever happens.'],
    bring: ['Comfy clothes', 'A water bottle']
  },
  {
    id: 'online-book-club', title: 'Join an online book club', type: 'Online',
    summary: 'One short book a month, and a friendly video call to talk about it.',
    about: 'Online book clubs bring together people from all over. Pick one that reads short books and you’ll always have something to say. Camera off is usually fine.',
    skills: ['Sharing opinions', 'Reading', 'Listening to other views'],
    time: '1 hour a month', cost: 'Free (library books)', where: 'Online',
    who: ['bookworms', 'anyone', 'artsy'], how: ['online'], level: 'comfortable',
    steps: ['Find an online book club that reads short or popular books.', 'Borrow this month’s book from the library app.', 'Note one thing you liked and one you didn’t, to share on the call.'],
    bring: ['The book', 'One opinion']
  },
  {
    id: 'community-garden', title: 'Dig in at a community garden', type: 'Volunteering',
    summary: 'Spend a morning weeding, planting and chatting with local growers.',
    about: 'Community gardens welcome drop-in volunteers, and no one expects you to know a weed from a seedling. Working side by side makes conversation easy, and there’s usually a tea break where everyone gathers.',
    skills: ['Growing food', 'Teamwork', 'Patience'],
    time: '2 to 3 hours', cost: 'Free', where: 'Community gardens, allotments',
    who: ['outdoorsy', 'changemakers', 'makers', 'anyone'], how: ['activity'], level: 'comfortable',
    steps: ['Search “community garden volunteering” with your town.', 'Check when their drop-in sessions are and turn up for one.', 'Ask someone what they’re growing and offer to help.'],
    bring: ['Old clothes and shoes', 'Gardening gloves, if you have them']
  },
  {
    id: 'guided-walk', title: 'Join a guided group walk', type: 'Activity',
    summary: 'A friendly walk with a group, a guide and a café at the end.',
    about: 'Walking groups run free or cheap guided walks for all fitness levels. Walking next to someone is one of the easiest ways to talk, and the group changes as people fall into step.',
    skills: ['Getting outdoors', 'Easy conversation', 'Local knowledge'],
    time: '2 to 4 hours', cost: 'Free to £5', where: 'Parks, countryside, city routes',
    who: ['outdoorsy', 'anyone'], how: ['activity', 'event'], level: 'comfortable',
    steps: ['Search “group walks” or “walking group” near you.', 'Pick a short, beginner-friendly walk.', 'Introduce yourself to the walk leader when you arrive.'],
    bring: ['Comfy shoes', 'Water and a snack', 'A waterproof']
  },
  {
    id: 'clean-up', title: 'Join a community clean-up', type: 'Volunteering',
    summary: 'Litter-pick a park, canal or beach with a crew of local do-gooders.',
    about: 'Clean-ups are a quick way to meet people who care about where they live. Kit is usually provided, it lasts a couple of hours, and you’ll see the difference you’ve made straight away.',
    skills: ['Taking action', 'Teamwork', 'Knowing your area'],
    time: '2 hours', cost: 'Free', where: 'Parks, canals, beaches',
    who: ['changemakers', 'outdoorsy', 'anyone'], how: ['activity', 'event'], level: 'comfortable',
    steps: ['Search “community clean-up” or “litter pick” with your town.', 'Sign up for the next one.', 'Ask the organiser what else the group gets up to.'],
    bring: ['Old clothes', 'Gloves, if they don’t provide them']
  },
  {
    id: 'supper-club', title: 'Book a seat at a supper club', type: 'Event',
    summary: 'Share a long table and a set menu with a room full of strangers.',
    about: 'Supper clubs are pop-up dinners, often in someone’s home or a small venue, where guests sit together. The food gives you something to talk about from the first course.',
    skills: ['Talking to new people', 'Trying new things', 'Being a good guest'],
    time: 'An evening', cost: '£25 to £50', where: 'Homes, pop-up venues',
    who: ['foodies', 'creatives'], how: ['event'], level: 'stretch',
    steps: ['Search “supper club” with your town.', 'Book a single seat: lots of guests come on their own.', 'Ask the people next to you what brought them there.'],
    bring: ['Your appetite', 'A drink, if it’s bring your own']
  },
  {
    id: 'cooking-class', title: 'Take a community cooking class', type: 'Class',
    summary: 'Learn a new dish in a small group, then eat it together.',
    about: 'Community kitchens and cookery schools run one-off classes where you cook in pairs or small groups. Chopping onions next to someone breaks the ice fast.',
    skills: ['Cooking', 'Working together', 'Following a method'],
    time: '2 to 3 hours', cost: '£10 to £40', where: 'Community kitchens, cookery schools',
    who: ['foodies', 'makers', 'anyone'], how: ['activity'], level: 'comfortable',
    steps: ['Search “cooking class” or “community kitchen” near you.', 'Choose a cuisine you’ve never cooked.', 'Offer to pair up with someone on their own.'],
    bring: ['An apron, if you have one', 'A container for leftovers']
  },
  {
    id: 'founder-breakfast', title: 'Go to a start-up breakfast', type: 'Meetup',
    summary: 'Coffee, pastries and quick chats with people building their own thing.',
    about: 'Early-morning business meetups bring together founders, freelancers and the curious. Everyone is there to talk about what they’re working on, so it’s easy to ask questions.',
    skills: ['Networking', 'Describing what you do', 'Business ideas'],
    time: '1 to 2 hours', cost: 'Free to £10', where: 'Co-working spaces, cafés',
    who: ['founders', 'tech'], how: ['coffee', 'event'], level: 'stretch',
    steps: ['Search “start-up breakfast” or “founders meetup” near you.', 'Prepare one sentence about what you do, or want to do.', 'Ask 3 people what problem they’re solving.'],
    bring: ['A way to swap contact details']
  },
  {
    id: 'author-event', title: 'Go to a bookshop author talk', type: 'Event',
    summary: 'Hear a writer talk about their book, then chat in the signing queue.',
    about: 'Independent bookshops and libraries host author talks, often for free. The queue for signing is full of people who love the same book, so there’s an easy opener.',
    skills: ['Listening', 'Asking questions', 'Discovering new ideas'],
    time: '1 to 2 hours', cost: 'Free to £10', where: 'Bookshops, libraries',
    who: ['bookworms', 'artsy', 'anyone'], how: ['event'], level: 'comfortable',
    steps: ['Check your local bookshop or library’s events page.', 'Pick a talk by someone you haven’t read.', 'Ask the person next to you why they came.'],
    bring: ['A question for the author']
  },
  {
    id: 'makerspace', title: 'Visit a makerspace open evening', type: 'Visit',
    summary: 'Try 3D printers, laser cutters and woodwork with people who love making.',
    about: 'Makerspaces are shared workshops, and most run open evenings for newcomers. Members love showing off their projects, so just ask what they’re making.',
    skills: ['Making things', 'Problem solving', 'Using new tools'],
    time: '2 hours', cost: 'Usually free', where: 'Makerspaces, hackspaces',
    who: ['makers', 'tech', 'creatives'], how: ['activity', 'event'], level: 'stretch',
    steps: ['Search “makerspace” or “hackspace” with your town.', 'Find their open evening and turn up.', 'Ask a member to show you one machine.'],
    bring: ['An idea for something you’d like to make']
  }
]

// Rank adventures by how well they fit the answers. Ties are shuffled, so it isn't always the same order.
export function rank (answers) {
  const score = a =>
    (answers.who === 'anyone' ? (a.who.includes('anyone') ? 2 : 1) : (a.who.includes(answers.who) ? 3 : 0)) +
    (answers.how === 'any' ? 1 : (a.how.includes(answers.how) ? 2 : 0)) +
    (answers.level === 'surprise' ? 0 : (a.level === answers.level ? 1 : 0)) +
    Math.random() * 0.9
  return adventures.map(a => ({ a, s: score(a) })).sort((x, y) => y.s - x.s).map(x => x.a)
}

// Conversation starters for any people quest
export const starters = [
  'What brought you here today?',
  'How long have you been into this?',
  'What would you tell someone who’s new to it?'
]
