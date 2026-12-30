// The feature blocks, each written once. /features/ (features.njk) shows them by section, and the flavour pages (/app/…, /publishers/, /local/, /archives/) pick theirs from `flavours` below.
// `status` is only for blocks that aren't finished, mirroring extensions.json. No status = available today.
// `for` holds a flavour's own version of a block. A flavour without one gets the generic text.
// `only` keeps a block on those flavours and off /features/. Remove it to make the block generic.
// `drawing` is a macro in _includes/home/drawings.njk, and `examples` is what it draws, unless a page brings its own.
// Other pages link to the section ids, #groups and #decisions, so keep those.
const everything = [
  {
    id: "post", eyebrow: "Post & converse",
    head: "Room to say it properly",
    intro: "A composer that fits each kind of post, and threads that let a conversation branch out and stay legible as it grows.",
    cards: [
      { id: "composer", name: "A powerful composer", text: "Write a short update, or a long article with a title and images inside the text. Mention people and format your words as you go." },
      { id: "markdown", name: "Markdown friendly", text: "Rich formatting, so you can emphasise a point and give your writing a structure." },
      { id: "media", name: "Any media", text: "Enrich posts with photos, video, audio, and other files." },
      { id: "threads", name: "Branching threads", text: "Replies can branch into sub-threads, so you follow a discussion without losing the context it grew from. Busy branches fold into a summary." },
      { id: "editing", name: "Edit your posts", text: "Made a typo, or want to add context? Edit after publishing instead of deleting and reposting.", status: "Beta" },
      { id: "collaboration", name: "Collaborate on posts", text: "Some posts are better written together. Write with your peers, or simply invite a trusted friend to check your spelling.", status: "Beta" },
      { id: "scheduled-posts", name: "Scheduled posts", text: "Write now, publish later. Pick the date and time, and your post goes out by itself." },
      { id: "polls", name: "Quick polls", text: "Ask a question with one or several answers. Polls federate, so people on Mastodon and elsewhere can vote too." },
      { id: "translation", name: "Translation", text: "Set the languages you read and write in, and translate a post with one click. It works by itself in Chrome; for other browsers, connect LibreTranslate or DeepL." }
    ]
  },
  {
    id: "feeds", eyebrow: "Feeds & discovery",
    head: "The feed is yours to build",
    intro: "No mysterious algorithm ranking what you see. You assemble the feeds you want, out of the filters that matter to you, and keep the ones that work.",
    cards: [
      { id: "custom-feeds", name: "Custom feeds", text: "Build your own feeds with a simple interface: filter and sort by content type, circle, date, engagement, source instance, and more. Save the ones you like." },
      { id: "saved-presets", name: "Saved presets", text: "Keep the feeds you built, name them, and arrange them however you like." },
      { id: "search", name: "Full-text search", text: "Find people, posts, and everything else that has been indexed on your instance." },
      { id: "hashtags", name: "Hashtags & mentions", text: "Tag what you post and reach the people you mean, across the whole network. Follow a hashtag to see its posts in your feed." },
      { id: "follow", name: "Follow anyone", text: "Follow people on any federated platform, at your own pace. Your network isn’t limited to who else signed up here." },
      { id: "keyword-filters", name: "Keyword filters", text: "Hide posts with certain words, phrases or hashtags, or keep them behind a warning. Set your own list; admins can set one for the whole instance." },
      { id: "dashboard", name: "Your dashboard", text: "Start from widgets you choose, such as top discussions, recent articles or your circles. Drag them where you want them." },
      { id: "notifications", name: "Notifications on your terms", text: "Choose who can reach you, about what, and how: in the app, as a push notification, by email right away, or in a daily, weekly or monthly digest.", picture: { src: "/img/bonfire-1.1-notifications-red.webp", width: 1920, height: 1080 } },
      { id: "follow-subjects", only: ["archives"], name: "People follow what they care about", text: "New items reach them as you publish them.", drawing: "follows" }
    ]
  },
  {
    id: "beyond", tiles: ["groups", "topics", "events", "decisions"], link: "/apps", linktext: "See what communities assembled",
    eyebrow: "Organise together",
    head: "Talking is only the start",
    intro: "Building blocks to create a collaborative place where things get organised, decided, made, and preserved. Several are still being built.",
    cards: [
      { id: "groups", name: "Groups", text: "Every group has its own members, moderators and rules. Choose who can find it, read it, join it and post in it. People can join public groups from other Bonfire servers, and from fediverse apps like Mastodon, Lemmy or PieFed. For now, private groups are only for people on your own server.",
        drawing: "rooms",
        examples: [["Climate Hub", ["kwame", "amara", "tomas"]], ["Riverside Bakers", ["rosa", "elif", "mei"]], ["Community Band", ["lena", "daniel", "clara"]]],
        for: {
          barrio: { name: "A room for each group", text: "Every club, street, charity, or school gets a group with its own members and rules." },
          archives: { name: "A group for each collection", text: "An exhibition, a donated box or a series of interviews gets a place of its own." }
        }
      },
      { id: "topics", name: "Topics", text: "A room for every project, question or team inside a group. Follow the whole group, or only the topics you care about.",
        drawing: "stack",
        examples: [["Street trees", "In Climate Hub", ["rosa", "elif", "tomas"]], ["Heatwave plan", "In Climate Hub", ["kwame", "lena", "clara"]], ["Repairs", "In Climate Hub", ["amara", "daniel", "mei"]]],
        for: {
          publishers: { name: "Places to return to", text: "Groups and topics keep people talking about a subject, long after a single article." }
        }
      },
      { id: "events", name: "Events", text: "Organise a gathering, and let people say they’re coming. See what’s on in a calendar or a list, including events shared from other community calendars.",
        drawing: "dates",
        examples: [["Thu", "18:30", "Reading night", "Riverside Bakers"], ["Sat", "17:00", "Open rehearsal", "Community Band"], ["Sun", "10:00", "Planting day", "Climate Hub"]],
        for: {
          publishers: { name: "From one event to the next", text: "People who meet at your gatherings have somewhere to stay in touch." },
          barrio: { name: "A calendar for the whole town", text: "The paper, the band and the bookshop all add their events to the same place." }
        }
      },
      { id: "decisions", name: "Decisions & consensus", text: "Take a quick poll, score the options in a group decision, or run a consensus check that shows where you agree and where you don’t, with blocks for serious objections. The outcome stays with the discussion.",
        drawing: "ballot",
        examples: { ask: "Where do we plant next?", options: [["School yard", [["great", "Great", 8], ["fine", "Seems fine", 3]]], ["Market Street", [["great", "Great", 2], ["fine", "Seems fine", 5], ["worry", "Concerned", 4]]]] },
        for: {
          barrio: { name: "Decide things together", text: "Put the options to the group, see how people feel about each one, and keep the outcome with the discussion." }
        }
      },
      { id: "community-rules", name: "Community rules", text: "Shared expectations for an instance or a group, so newcomers know the space they’re entering and moderators have something concrete to point to." },
      { id: "announcements", name: "Announcements", text: "Broadcast to every member: a call to action, an urgent update, or a downtime warning lands in notifications and as a push, rather than hoping it surfaces in the feed." },
      { id: "tasks", name: "Tasks & Kanban", text: "To-do lists and boards that work across instances, so coordinating doesn’t mean leaving.", status: "In development" },
      { id: "mutual-aid", name: "Mutual aid", text: "Needs and offers, on a calendar and a map, for communities who look after each other.", status: "In development" },
      { id: "economic-flows", name: "Economic flows", text: "Inventories, offers and needs, and marketplaces, all built on the ValueFlows open economic vocabulary.", status: "In development" },
      { id: "places", name: "Places", text: "Put activities on a map, for neighbourhoods, town, and anything else that happens somewhere.", status: "Alpha" },
      { id: "newsroom", only: ["publishers"], name: "A newsroom within reach", text: "Readers bring story ideas and see behind the scenes. Journalists and editors take part directly.", drawing: "reply" },
      { id: "noticeboard", only: ["barrio"], name: "A noticeboard for important call outs", text: "Lost cats, road closures and calls for volunteers.", drawing: "notices" },
      { id: "item-replies", only: ["archives"], name: "Every item can hold a conversation", text: "Replies stay with the item, whether they were written on your website or in someone’s own app.", drawing: "story" }
    ]
  },
  {
    id: "boundaries", link: "/docs/boundaries/", linktext: "How boundaries work, in the docs",
    eyebrow: "Circles & boundaries",
    head: "Who sees what is your call",
    intro: "Most networks give you one blunt switch: public, or not. Bonfire helps you foster your relationships, and lets every post carry its own rules.",
    cards: [
      { id: "circles", name: "Circles", text: "Lists of people, such as “local friends”, “the squad” or “mutual aid crew”. Each circle has its own feed, and you can share a post with just that circle." },
      { id: "post-boundaries", name: "Boundaries", text: "Choose who can see, reply, quote, or even edit a post. Make it public but accept replies only from one circle, for instance." },
      { id: "custom-roles", name: "Custom roles", text: "Create roles and grant them to people or circles: what they can view, how they can interact, and anything else they may do." },
      { id: "interoperable-controls", name: "Interoperable controls", text: "Boundaries speak the same language as GoToSocial interaction controls and Mastodon quote authorisations, so they hold up off your instance too." },
      { id: "direct-messages", name: "Direct messages", text: "Private conversations, one to one or with a group." },
      { id: "multiple-profiles", name: "Multiple profiles", text: "Several separate profiles on one account: different personas, or your org and your project alongside you.", picture: { src: "/img/press/screenshots/multiple_profiles.png", width: 3246, height: 2318 } },
      { id: "shared-profiles", name: "Shared profiles", text: "Give an organisation, a magazine or a working group its own profile, run by several people without sharing a password.", drawing: "team",
        examples: { name: "Market Street Fair", handle: "@marketstreet", label: "Cooperative", initials: "MS", image: "/img/home/market-flags.webp", width: 1100, height: 550, members: [["amara", "Amara"], ["kwame", "Kwame"], ["rosa", "Rosa"]] } },
      { id: "collection-access", only: ["archives"], name: "You decide what opens, and to whom", text: "Some things belong to everyone. Others were given to you in trust. Set who can see each collection, and change it when you need to.", drawing: "access" }
    ]
  },
  {
    id: "safety", link: "/moderation-toolkit", linktext: "Read about the federated moderation toolkit project",
    eyebrow: "Safety & moderation",
    head: "Hold the line, together",
    intro: "Moderation burns people out when it lands on one pair of shoulders. These are tools for sharing the load, and for refusing the designs that make a place hostile in the first place.",
    cards: [
      { id: "flagging", name: "Flag & review", text: "Anyone can flag; moderators see a queue and can remove what doesn’t belong." },
      { id: "blocking", name: "Silence, ghost, or block", text: "Turn someone down, make yourself invisible to them, or cut them off entirely, at the user level or the whole instance." },
      { id: "shared-blocklists", name: "Shared blocklists", text: "Lean on the work other communities have already done, rather than each of you meeting the same bad actor alone." },
      { id: "no-dark-patterns", name: "No dark patterns", text: "Switch off follower counts, reaction counts, and infinite scroll. The things engineered to keep you hooked are optional here." },
      { id: "governance", name: "Govern, your way", text: "Custom roles, shared profiles, and consent-based tools, so power is distributed the way your community actually decides things." },
      { id: "defaults", name: "Defaults, not impositions", text: "Admins set the defaults; every member can see exactly how the instance is configured, and override it for themselves." }
    ]
  },
  {
    id: "connect", tiles: ["federation"],
    eyebrow: "Federation & reach",
    head: "Open to the world, as far as you like",
    intro: "Your space is yours to open wide or keep closed. You decide who’s invited through the door.",
    cards: [
      { id: "invite-only", name: "Local & invite-only", text: "Quiet and warm, a space just for your people. Nobody joins your bonfire unless you say so." },
      { id: "archipelago", name: "Archipelago mode", text: "Federate only with allies and communities you trust, and form a private interconnected network together.", status: "Beta", link: "/posts/bonfire-social-1-0-5-archipelago/", linktext: "About archipelago mode" },
      { id: "federation", name: "Fully federated", text: "Join a network of millions. People on Mastodon, PeerTube, Mobilizon, other fediverse apps and every other Bonfire can follow and reply without a new account, and you can follow them. A bridge reaches Bluesky and the ATmosphere too. It’s all extra reach, on top of the community you host.",
        drawing: "network",
        examples: [["rosa", "Rosa", "Follows you from Mastodon"], ["tomas", "Tomas", "Replies from another Bonfire community"], ["mei", "Mei", "Reads you on Bluesky, through a bridge"]]
      },
      { id: "bridges", name: "Bridges beyond", text: "Protocol bridges reach Bluesky and the wider ATmosphere, so nobody is left out.", link: "/vs-atmosphere/#bridge", linktext: "How the bridge works" }
    ]
  },
  {
    id: "data",
    eyebrow: "Your data, your apps",
    head: "Nothing holds you hostage",
    intro: "A space can’t be turned against its people when everyone is free to leave with everything. Moving instances shouldn’t mean starting from scratch, so it doesn’t. And you can use the app you like, or build one.",
    cards: [
      { id: "export", name: "Export everything", text: "Posts, relationships, settings, all of it. Your data belongs to you and you are not locked into any app or instance." },
      { id: "import", name: "Import everything", text: "Bring your profile, follows, circles, blocks, bookmarks and even your past posts from Bonfire, Mastodon, or another fediverse app. Upload the archive, choose what to import, and watch its progress.", link: "https://www.internetarchive.eu/2026/11/25/bringing-our-posts-with-us-internet-archive-europe-moves-to-bonfire/", linktext: "How Internet Archive Europe brought its posts" },
      { id: "migration", name: "Identity migration", text: "Move your profile to a new home and stay yourself: your followers are redirected, your old address points to the new one, and your identity carries across intact." },
      { id: "mastodon-apps", name: "Mastodon apps", text: "Sign in to your Bonfire account from several Mastodon apps on iPhone and Android, for your timeline, posts and notifications. They only show what Mastodon has, so groups and circles stay in Bonfire’s own app.", status: "Beta", link: "/posts/bonfire-1-1-1-what-s-new-and-what-s-next/", linktext: "Help us test them" },
      { id: "apis", name: "GraphQL and ActivityPub client-to-server APIs", text: "Build your own apps and integrations on top of your instance, with GraphQL or with ActivityPub, the protocol the fediverse runs on." },
      { id: "license", name: "AGPL, super-forkable", text: "No VC, no ads, nothing to sell. If we were ever to enshitify, the code is already yours to take." }
    ]
  },
  {
    id: "tools", tiles: ["ghost-wordpress", "memberships", "open-science"], link: "/integrations/", linktext: "See all integrations",
    eyebrow: "Works with your tools",
    head: "Plug in the tools you already use",
    intro: "Your website, your members and their data can be connected with your community instead of starting over.",
    cards: [
      { id: "ghost-wordpress", name: "Ghost and WordPress", text: "Bring in your archive, and new articles follow as you publish them, ready to discuss. With the Telling or Ghost integration, the discussion can also appear under the article on your website.", link: "/integrations/", linktext: "See the integrations",
        drawing: "sync",
        examples: { title: "What grows back after the quarry closes?", image: "/img/home/seedling.webp", talk: [["lena", "Lena", "I worked there. Can I send you photos?"], ["daniel", "Daniel, editor", "Please do! We’re planning a follow-up."]], group: "Climate and land", members: ["kwame", "lena", "clara", "daniel", "rosa"] },
        for: {
          publishers: { name: "Articles and conversations together", text: "Bring in your archive, and connect the comments on your website with the discussions in your community." },
          barrio: { name: "Local news, and discussions around it", text: "Bring in the local paper’s articles or write your own, and talk about them in the same place. Residents can write full articles too.", drawing: "story" }
        }
      },
      { id: "memberships", name: "Memberships that open doors", text: "Connect your Ghost memberships: readers sign in with the account they already have, and their membership decides which spaces and articles they can open.", link: "/ghost/", linktext: "How the Ghost integration works",
        drawing: "doors",
        examples: [["Free readers", "Open discussions", "elif"], ["Subscribers", "Reading groups", "clara"], ["Supporters", "Behind the scenes", "mei"]]
      },
      { id: "federated-comments", name: "Federated comments", text: "Embed the Telling on any static site: readers reply from Bonfire, Mastodon, or any ActivityPub account.", link: "/telling", linktext: "How the Telling works" },
      { id: "widgets", name: "Website widgets", text: "Show your upcoming events, team, groups or pinned posts on your own website, with one script tag.", link: "/widgets/", linktext: "See the widgets" },
      { id: "single-sign-on", name: "Single sign-on", text: "Speaks OpenID Connect and OAuth2 as both a client and a provider: members sign in with an account they already have, and your Bonfire can sign them in to your other apps." },
      { id: "open-science", name: "Open science", text: "Sign in with ORCID, Zenodo or your institution, give a discussion a DOI so it can be cited, and share a paper with its metadata and related works filled in.", status: "Beta", link: "/science/", linktext: "Bonfire for scholars",
        drawing: "profile",
        examples: { face: "clara", name: "Clara", says: "Signed in with ORCID", works: [["Articles", 14], ["Preprints", 6], ["Datasets", 3]] }
      }
    ]
  },
  {
    id: "shape",
    eyebrow: "Make it yours",
    head: "Assemble the building blocks you need",
    intro: "Bonfire is made of pluggable extensions all the way down. Even the core functionality. Add what you need, fork what almost fits, drop what you don’t want. No two communities end up with the same space.",
    cards: [
      { id: "extensions", name: "Extensions", text: "Every piece of Bonfire is a composable building block. Users enable and disable them; admins install new ones, fork them, or write their own." },
      { id: "flavours", name: "Flavours", text: "Start from a preset that’s already close to what you need (social, community, coordination, open science), then adjust block by block.", link: "/apps", linktext: "See the flavours" },
      { id: "themes", name: "Themes", text: "Change the look and feel: pick a theme, or make your own. No coding required." },
      { id: "settings", name: "Granular settings", text: "Tune how the app behaves in detail, overriding the choices made by designers, developers, and even your instance admins." },
      { id: "install", name: "Install it like an app", text: "Add Bonfire to your phone or computer from the browser, no app store needed. You get every feature, and push notifications." },
      { id: "build-your-own", name: "Build your own", text: "Documented libraries for accounts, boundaries, social, ActivityPub and economic flows. If it doesn’t exist yet, you can write it." }
    ]
  }
];

// What each flavour page shows, by block id, in the sections of /features/ above.
// `tiles` are illustrated and `cards` are not. `wide` tiles take a whole row. `also` are cards borrowed from another section.
// `then` closes a section, with its illustration from /features/ ("art") or with a screenshot or a drawing beside its text (the id of a block with a `picture` or a `drawing`).
// Pick what the flavour's extensions (apps.json) provide. Rows hold three cards or two tiles, so don't leave one alone.
const flavours = {
  community: [
    { section: "beyond", tiles: ["groups", "topics", "events", "decisions"], cards: ["community-rules", "announcements"], also: ["direct-messages"], then: ["shared-profiles"] },
    { section: "tools", tiles: ["ghost-wordpress"], cards: ["memberships", "federated-comments", "widgets"], then: ["notifications"] },
    { section: "safety", cards: ["flagging", "shared-blocklists", "governance"], then: ["art"] },
    { section: "connect", tiles: ["federation"], cards: ["invite-only", "archipelago", "bridges"], then: ["art"] }
  ],
  social: [
    { section: "post", cards: ["composer", "media", "threads", "scheduled-posts", "polls", "translation"], then: ["art"] },
    { section: "feeds", cards: ["custom-feeds", "saved-presets", "search", "follow", "keyword-filters", "dashboard"], then: ["art", "notifications"] },
    { section: "boundaries", cards: ["circles", "post-boundaries", "interoperable-controls", "direct-messages"], then: ["art", "multiple-profiles"] },
    { section: "connect", tiles: ["federation"], cards: ["invite-only", "archipelago", "bridges"], then: ["art"] },
    { section: "data", cards: ["export", "import", "migration", "mastodon-apps", "license"], also: ["install"], then: ["art"] }
  ],
  // What sets these two apart comes first. The second part carries on under the same heading.
  coordination: [
    { section: "beyond", cards: ["tasks", "economic-flows", "mutual-aid"], then: ["notifications"] },
    { section: "beyond", continued: true, tiles: ["groups", "topics", "events", "decisions"] }
  ],
  cooperation: [
    { section: "beyond", cards: ["economic-flows", "mutual-aid", "places", "community-rules"], also: ["apis"], then: ["shared-profiles"] },
    { section: "beyond", continued: true, tiles: ["groups"], wide: ["groups"] }
  ],
  // These have a page of their own, with its own headings, and its own examples for the drawings.
  publishers: [{ tiles: ["ghost-wordpress", "topics", "memberships", "events", "newsroom", "federation"] }],
  barrio: [{ tiles: ["ghost-wordpress", "noticeboard", "groups", "events", "decisions"] }],
  archives: [{ tiles: ["item-replies", "follow-subjects", "groups", "collection-access"] }]
};

const byId = Object.fromEntries(everything.flatMap((s) => s.cards).map((c) => [c.id, c]));
// /features/ shows all blocks but those for one flavour.
const sections = everything.map((s) => ({ ...s, cards: s.cards.filter((c) => !c.only) }));
// A block as one flavour shows it.
const pick = (id, flavour) => ({ ...byId[id], ...(byId[id].for || {})[flavour] });

// What feature-section.njk shows: ids turned into blocks.
const sectionParts = (s) => {
  const tiles = s.tiles || [];
  return { tiles: tiles.map((id) => byId[id]), cards: s.cards.filter((c) => !tiles.includes(c.id)), wide: [], then: s.id === "tools" ? [] : ["art"] };
};
const flavourParts = (flavour) => {
  const blocks = (ids) => (ids || []).map((id) => pick(id, flavour));
  return flavours[flavour].map((p) => ({
    section: sections.find((s) => s.id === p.section),
    continued: p.continued,
    tiles: blocks(p.tiles),
    cards: [...blocks(p.cards), ...blocks(p.also)],
    wide: p.wide || [],
    then: (p.then || []).map((t) => (t === "art" ? t : pick(t, flavour)))
  }));
};

module.exports = { sections, flavours, byId, pick, sectionParts, flavourParts };
