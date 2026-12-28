// The comparison tables on /compare/, /vs-atmosphere/ and /vs-mastodon/ (_includes/home/comparison-table.njk). Fix a cell here and it changes on all of them.
// Category-level, structural claims only, as of 2026. Not a hit piece: mission-aligned projects are treated fairly in the notes under the table.
// Bonfire's own column follows /features/ and the 1.1 announcement (17 November 2026). Update it with each release.
// A cell is [answer, what sits behind it]. A row that says nothing for the group on show is hidden: lib/comparisonRows.js.
const { comparisonPages } = require("../lib/comparisonRows.js");

const rows = {
  openSource: "Open source",
  runBy: "Who runs it",
  adFree: "Ad-free",
  selfHost: "Self-host and own your data",
  federated: "Federated",
  atprotoAccount: "Works with any ATmosphere account",
  encryption: "End-to-end encryption",
  brand: "Your brand and domain",
  groups: "Groups and spaces",
  crossApp: "Groups that work across apps",
  events: "Events and calendar",
  polls: "Polls and decisions",
  longForm: "Long, formatted posts",
  limitedAudience: "Posts for a limited audience",
  courses: "Courses",
  mobile: "Mobile app",
  portability: "Import and export",
  governance: "Governance and moderation"
};

const comparison = {
  rows,
  words: { yes: "Yes", partial: "Partly", no: "No", soon: "Coming", unknown: "Unknown" },
  // Rows where the second word, if there is one, takes the place of "Yes", "Partly" or "No", and a third is the note. Who runs it: full circle for a nonprofit, half for a co-op, a personal or a community project, empty for a company.
  ownWords: ["runBy", "adFree"],
  // Rows that show even when every answer matches Bonfire's.
  alwaysShown: ["runBy"],
  // Rows added in December 2026: a whole group may go without them, and then never shows them.
  newerRows: ["atprotoAccount", "crossApp", "longForm", "limitedAudience"],
  bands: [
    { name: "Ownership and openness", rows: ["openSource", "runBy", "adFree", "selfHost", "federated", "atprotoAccount", "encryption", "brand", "mobile"] },
    { name: "Community features", rows: ["groups", "crossApp", "events", "polls", "longForm", "limitedAudience", "courses", "portability", "governance"] }
  ],
  // Which groups each page shows; the first one is open when the page loads, except on /vs-atmosphere/, which opens with all of them.
  views: {
    compare: ["platforms", "chat", "messaging", "facebook", "open-source", "mastodon", "bluesky", "atproto", "courses", "memberships"],
    atmosphere: ["bluesky", "atproto"],
    mastodon: ["mastodon"]
  },
  bonfire: { model: "Free, plus hosting",
    cells: {
      runBy: ["yes", "Not-for-profit"], adFree: ["yes"],
      openSource: ["yes"], selfHost: ["yes"], federated: ["yes", "public groups too"], atprotoAccount: ["partial", "through a bridge, not to sign in"], encryption: ["soon", "with MLS"],
      brand: ["yes"], groups: ["yes"], crossApp: ["yes", "public ones, on the fediverse"], events: ["yes"], polls: ["yes"],
      longForm: ["yes", "articles too"], limitedAudience: ["yes", "circles and boundaries"],
      courses: ["partial", "with other open source tools"], mobile: ["yes", "web app, and Mastodon apps"], portability: ["yes"], governance: ["yes", "and shared decisions"] } },
  kinds: [
    { id: "platforms", name: "Community platforms", tools: [
      { name: "Circle", dom: "circle.so", model: "$89 to $419/mo + 0.5 to 2% fee",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["no"],
          brand: ["partial", "on some plans"], groups: ["yes"], events: ["yes"], polls: ["partial"],
          courses: ["yes"], mobile: ["yes", "branded, on some plans"], portability: ["partial", "export only"], governance: ["yes"] } },
      { name: "Mighty Networks", dom: "mightynetworks.com", model: "$79 to $419/mo + 1 to 2% fee",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["no"],
          brand: ["partial", "on the Pro plan"], groups: ["yes"], events: ["yes"], polls: ["partial"],
          courses: ["yes"], mobile: ["yes", "branded app"], portability: ["partial"], governance: ["yes"] } },
      { name: "Skool", dom: "skool.com", model: "$9/mo + 10% fee, or $99/mo + 2.9%",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["no"],
          brand: ["no", "same look for everyone"], groups: ["yes"], events: ["partial", "calendar only"], polls: ["no"],
          courses: ["yes", "classroom"], mobile: ["yes", "shared platform app"], portability: ["partial"], governance: ["partial"] } },
      { name: "Bettermode", dom: "bettermode.com", model: "From $149/mo",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["no"],
          brand: ["partial", "on some plans"], groups: ["yes", "spaces"], events: ["partial"], polls: ["partial"],
          courses: ["no"], mobile: ["yes", "shared platform app"], portability: ["partial"], governance: ["partial"] } },
      { name: "Disciple", dom: "disciplemedia.com", model: "From $599/mo",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["no"],
          brand: ["yes", "own app"], groups: ["yes"], events: ["yes"], polls: ["partial"],
          courses: ["partial"], mobile: ["yes", "your own app"], portability: ["partial"], governance: ["yes"] } },
      { name: "Hivebrite", dom: "hivebrite.io", model: "From $8,000/year",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["no"],
          brand: ["yes"], groups: ["yes"], events: ["yes"], polls: ["partial"],
          courses: ["partial"], mobile: ["yes", "branded app"], portability: ["partial"], governance: ["yes", "for enterprises"] } },
      { name: "GroupApp", img: "/img/logos/groupapp.png", model: "$57 to $427/mo, no fee",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["no"],
          brand: ["partial", "on some plans"], groups: ["yes"], events: ["yes"], polls: ["partial"],
          courses: ["yes"], mobile: ["yes", "shared platform app"], portability: ["partial"], governance: ["partial"] } },
      { name: "Higher Logic Vanilla", dom: "higherlogic.com", model: "Price on request",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["partial", "older version"], selfHost: ["partial", "old version only"], federated: ["no"], encryption: ["no"],
          brand: ["yes"], groups: ["yes"], events: ["partial"], polls: ["partial", "idea voting"],
          courses: ["no"], mobile: ["partial"], portability: ["partial"], governance: ["yes"] } },
      { name: "Co:app", dom: "coapp.io", model: "€0 to €399/mo + 2 to 15% fee",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["no"], selfHost: ["no"], federated: ["partial", "between Co:apps only"], encryption: ["no"],
          brand: ["yes", "white label"], groups: ["yes"], events: ["yes"], polls: ["yes", "polls"],
          courses: ["no"], mobile: ["yes", "branded app"], portability: ["partial", "through an API"], governance: ["partial", "rules only"] } }
    ] },
    { id: "chat", name: "Team chat", tools: [
      { name: "Slack", dom: "slack.com", model: "Free, or paid per person",
        cells: {
          runBy: ["no", "Company", "owned by Salesforce"], adFree: ["yes"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["no"],
          brand: ["no"], groups: ["yes", "channels"], events: ["partial", "integrations"], polls: ["partial", "with an add-on"],
          courses: ["no"], mobile: ["yes", "shared platform app"], portability: ["partial", "export only"], governance: ["partial"] } },
      { name: "Discord", dom: "discord.com", model: "Free, or $2.99 to $9.99/mo",
        cells: {
          runBy: ["no", "Company"], adFree: ["partial", "Some ads", "sponsored Quests"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["no"],
          brand: ["no"], groups: ["yes", "servers"], events: ["partial", "basic events"], polls: ["partial", "polls only"],
          courses: ["no"], mobile: ["yes", "shared platform app"], portability: ["no"], governance: ["partial"] } }
    ] },
    { id: "messaging", name: "Messaging", tools: [
      { name: "Signal", img: "/img/logos/signal.svg", model: "Free",
        cells: {
          runBy: ["yes", "Nonprofit"], adFree: ["yes"],
          openSource: ["yes"], selfHost: ["no", "centralised"], federated: ["no"], encryption: ["yes", "by default"],
          brand: ["no"], groups: ["yes", "groups"], events: ["no"], polls: ["partial", "polls only"],
          courses: ["no"], mobile: ["yes", "shared platform app"], portability: ["no"], governance: ["no"] } },
      { name: "WhatsApp", dom: "whatsapp.com", model: "Free",
        cells: {
          runBy: ["no", "Company", "owned by Meta"], adFree: ["partial", "Some ads", "in Status and Channels"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["yes", "by default"],
          brand: ["no"], groups: ["yes", "groups"], events: ["partial", "basic events"], polls: ["partial", "polls only"],
          courses: ["no"], mobile: ["yes", "shared platform app"], portability: ["partial"], governance: ["no"] } }
    ] },
    { id: "facebook", name: "Facebook Groups", tools: [
      { name: "Facebook Groups", dom: "facebook.com", model: "Free, or a paid plan",
        cells: {
          runBy: ["no", "Company", "owned by Meta"], adFree: ["no", "Has ads", "unless you pay"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["no"],
          brand: ["no"], groups: ["yes", "groups"], events: ["yes"], polls: ["partial", "polls only"],
          courses: ["no"], mobile: ["yes", "shared platform app"], portability: ["partial"], governance: ["no", "run by algorithm"] } }
    ] },
    { id: "open-source", name: "Open source", tools: [
      { name: "Discourse", dom: "discourse.org", model: "Free, or hosted for a fee",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["yes"], selfHost: ["yes"], federated: ["partial", "with a plugin"], encryption: ["no"],
          brand: ["yes"], groups: ["partial", "categories"], events: ["partial", "with a plugin"], polls: ["yes"],
          courses: ["no"], mobile: ["yes", "hub app or web app"], portability: ["yes"], governance: ["yes", "forum"] } },
      { name: "BuddyPress / WordPress", dom: "wordpress.org", model: "Free, plus hosting",
        cells: {
          runBy: ["partial", "Community project"], adFree: ["yes"],
          openSource: ["yes"], selfHost: ["yes"], federated: ["partial", "blog only"], encryption: ["no"],
          brand: ["yes"], groups: ["yes"], events: ["partial", "with a plugin"], polls: ["partial", "with a plugin"],
          courses: ["partial", "with a course plugin"], mobile: ["partial"], portability: ["yes"], governance: ["partial"] } }
    ] },
    // Must agree with vs-mastodon.njk. "No" for events and courses means Mastodon's docs describe nothing of the kind.
    { id: "mastodon", name: "Mastodon", tools: [
      { name: "Mastodon", dom: "joinmastodon.org", model: "Free, plus hosting", checked: "2026-12-28",
        cells: {
          runBy: ["yes", "Nonprofit"], adFree: ["yes"],
          openSource: ["yes"], selfHost: ["yes"], federated: ["yes"], atprotoAccount: ["partial", "through a bridge, not to sign in"], encryption: ["soon", "with MLS"],
          brand: ["yes"], groups: ["no"], crossApp: ["partial", "can follow groups hosted elsewhere"], events: ["no"], polls: ["partial", "polls only"],
          longForm: ["no", "500 characters"], limitedAudience: ["yes", "followers, or people you mention"],
          courses: ["no"], mobile: ["yes", "official apps"], portability: ["partial", "exports posts, can’t import them"], governance: ["yes", "led by admins and moderators"] },
        sources: {
          runBy: "https://joinmastodon.org/about", adFree: "https://blog.joinmastodon.org/2025/01/the-people-should-own-the-town-square/",
          openSource: "https://github.com/mastodon/mastodon", selfHost: "https://docs.joinmastodon.org/user/run-your-own/", federated: "https://docs.joinmastodon.org/",
          atprotoAccount: "https://fed.brid.gy/docs", encryption: "https://blog.joinmastodon.org/2026/04/sovereign-tech-agency-funding/", brand: "https://docs.joinmastodon.org/user/run-your-own/",
          groups: "https://github.com/mastodon/mastodon/issues/139", crossApp: "https://github.com/mastodon/mastodon/blob/v5.0.4/app/lib/activitypub/activity/announce.rb",
          events: "https://docs.joinmastodon.org/", polls: "https://docs.joinmastodon.org/user/posting/", longForm: "https://github.com/mastodon/mastodon/blob/v5.0.4/app/validators/status_length_validator.rb",
          limitedAudience: "https://docs.joinmastodon.org/user/posting/", courses: "https://docs.joinmastodon.org/", mobile: "https://joinmastodon.org/apps",
          portability: "https://docs.joinmastodon.org/user/moving/", governance: "https://docs.joinmastodon.org/admin/moderation/" } }
    ] },
    // "No" can mean the project's code or docs show nothing of the kind. Courses are left unknown for all of these: nobody claims them, and the row then hides.
    { id: "bluesky", name: "Bluesky and similar", tools: [
      { name: "Bluesky",
        intro: "Bluesky noisy \"global town square\". Bonfire gives your community <b>somewhere to live</b>, with groups, events and decisions, and a bridge keeps you connected to people on Bluesky.",
        dom: "bsky.app", model: "Free", checked: "2026-12-28",
        cells: {
          runBy: ["no", "Company", "benefit corporation"], adFree: ["partial", "Not ruled out"],
          openSource: ["yes"], selfHost: ["partial", "your account and data"], federated: ["yes", "over ATproto"], atprotoAccount: ["yes"],
          encryption: ["no"], brand: ["partial", "a domain as your handle"], groups: ["partial", "chats, Communities announced"], crossApp: ["no"],
          events: ["no"], polls: ["soon"], longForm: ["partial", "300 characters, shows articles from other apps"], limitedAudience: ["no"],
          courses: ["unknown"], mobile: ["yes", "official apps"], portability: ["partial", "export leaves out media"], governance: ["partial", "company rules, plus labels you choose"] },
        sources: {
          runBy: "https://bsky.social/about/support/tos", adFree: "https://dnip.ch/2026/09/24/interview-with-swiss-born-toni-schneider-ceo-of-bluesky-advertising-will-not-be-our-main-business/",
          openSource: "https://github.com/bluesky-social/social-app", selfHost: "https://github.com/bluesky-social/pds",
          federated: "https://atproto.com", atprotoAccount: "https://atproto.com/guides/account-migration",
          encryption: "https://bsky.app/profile/bsky.app/post/3n2m24be4e223", brand: "https://bsky.social/about/faq",
          groups: "https://bsky.app/profile/toni.bsky.team/post/3mw7xs5yoe22v", crossApp: "https://github.com/bluesky-social/social-app",
          events: "https://github.com/bluesky-social/social-app/issues/11363", polls: "https://bsky.app/profile/alexbenzer.com/post/3n4bffru5ek2l",
          longForm: "https://atproto.com/blog/standard-site-bluesky-timeline", limitedAudience: "https://bsky.app/profile/bsky.app/post/3n4va3utp2t2r",
          mobile: "https://github.com/bluesky-social/social-app", portability: "https://github.com/bluesky-social/social-app/blob/main/src/screens/Settings/components/ExportCarDialog.tsx",
          governance: "https://bsky.social/about/blog/10-30-2026-moderation-inbox" } },
      { name: "Blacksky",
        intro: "Blacksky is a home built by Black people, for Black people, and we love what they’re doing. Bonfire is for any community that wants to <b>run a place of its own</b>, with groups, events and decisions, and a bridge connects people on both.",
        dom: "blackskyweb.xyz", model: "Free", checked: "2026-12-28",
        cells: {
          runBy: ["no", "Company", "funded by its community"], adFree: ["yes"],
          openSource: ["yes"], selfHost: ["partial", "app and server code"], federated: ["yes", "over ATproto"], atprotoAccount: ["partial", "private posts need a Blacksky account"],
          encryption: ["no"], brand: ["yes", "through Acorn"], groups: ["partial", "private feeds, Communities planned"], crossApp: ["no"],
          events: ["yes", "first version"], polls: ["yes", "Discussions"], longForm: ["no", "300 characters"], limitedAudience: ["yes", "Blacksky Only"],
          courses: ["unknown"], mobile: ["yes", "beta"], portability: ["yes", "with a migration tool"], governance: ["yes", "own moderators, People’s Assemblies"] },
        sources: {
          runBy: "https://opencollective.com/blacksky/updates/no-action-required-at-this-time-blacksky-algorithms-incorporated", adFree: "https://blackskyweb.xyz/about/support/tos/",
          openSource: "https://github.com/blacksky-algorithms", selfHost: "https://github.com/blacksky-algorithms/rsky",
          federated: "https://docs.blacksky.community/list-of-our-services", atprotoAccount: "https://acorn.blacksky.community/docs/user-guides",
          encryption: "https://blackskyweb.xyz/about/support/privacy-policy/", brand: "https://acorn.blacksky.community/docs/getting-started/designing-your-client",
          groups: "https://blackskyweb.xyz/part-two-how-to-build-community-on-blacksky-a-practical-guide/", crossApp: "https://blackskyweb.xyz/part-two-how-to-build-community-on-blacksky-a-practical-guide/",
          events: "https://blackskyweb.xyz/feature-roundup-1-more-ways-to-connect/", polls: "https://blackskyweb.xyz/feature-roundup-1-more-ways-to-connect/",
          longForm: "https://github.com/blacksky-algorithms/blacksky.community/blob/main/src/lib/constants.ts", limitedAudience: "https://docs.blacksky.community/using-blacksky/posts-and-feed/blacksky-only-posts",
          mobile: "https://acorn.blacksky.community/docs/user-guides", portability: "https://docs.blacksky.community/list-of-our-services",
          governance: "https://docs.blacksky.community/blacksky-community-guidelines" } },
      // Mu's "ads planned": Modal's vice-chair on ads in a Eurosky app, "we do have plans" (bsky.app/profile/robin.berjon.com/post/3mknpklh4xs2b, April 2026). Mu's terms of 16 December 2026 say it has none today (hello.mu.social/terms). Recheck both.
      { name: "Mu (Eurosky)", short: "Mu (Eurosky)",
        intro: "Mu is Eurosky's app on the same network Bluesky is on, with accounts hosted in Europe. Bonfire gives your community <b>somewhere to live</b>, with groups, events and decisions, and a bridge keeps you connected to people on Mu.",
        dom: "mu.social", model: "Free, optional subscription", checked: "2026-12-28",
        cells: {
          runBy: ["yes", "Nonprofit", "foundation"], adFree: ["partial", "Ads planned"],
          openSource: ["yes", "based on Bluesky’s app"], selfHost: ["partial", "app code"], federated: ["yes", "over ATproto"], atprotoAccount: ["yes"],
          encryption: ["no"], brand: ["soon", "mu Studio"], groups: ["partial", "group chats"], crossApp: ["no"],
          events: ["partial", "event pages"], polls: ["soon"], longForm: ["no", "300 characters"], limitedAudience: ["unknown"],
          courses: ["unknown"], mobile: ["partial", "Android, iOS in beta"], portability: ["yes"], governance: ["partial", "Bluesky’s labels, own layer coming"] },
        sources: {
          runBy: "https://eurosky.tech/transparency/", adFree: "https://hello.mu.social/terms",
          openSource: "https://github.com/eurosky-social/eurosky-social-app", selfHost: "https://github.com/eurosky-social/eurosky-social-app/blob/eurosky/deploy/docs/build.md",
          federated: "https://eurosky.tech/products", atprotoAccount: "https://eurosky.tech/products",
          encryption: "https://eurosky.tech/transparency", brand: "https://eurosky.tech/mu-studio",
          groups: "https://github.com/eurosky-social/eurosky-social-app/pull/67", crossApp: "https://github.com/eurosky-social/eurosky-social-app",
          events: "https://github.com/eurosky-social/eurosky-social-app/pull/268", polls: "https://github.com/eurosky-social/eurosky-social-app/blob/eurosky/deploy/src/view/com/composer/Composer.tsx",
          longForm: "https://github.com/eurosky-social/eurosky-social-app/blob/eurosky/deploy/src/lib/constants.ts", mobile: "https://eurosky.tech/products",
          portability: "https://github.com/eurosky-social/eurosky-social-app/blob/eurosky/deploy/src/screens/Settings/components/ExportCarDialog.tsx", governance: "https://eurosky.tech/transparency" } },
      { name: "W Social",
        intro: "W Social is a European network where you need to verify your passport before you can post. Bonfire gives your community <b>a place it runs itself</b>, with its own rules, on software anyone can inspect.",
        dom: "wsocial.eu", model: "Free", checked: "2026-12-28",
        cells: {
          runBy: ["no", "Company"], adFree: ["partial", "Ads planned"],
          openSource: ["no"], selfHost: ["partial", "can move your account out"], federated: ["yes", "over ATproto"], atprotoAccount: ["unknown"],
          encryption: ["unknown"], brand: ["partial", "a domain as your handle"], groups: ["unknown"], crossApp: ["unknown"],
          events: ["unknown"], polls: ["unknown"], longForm: ["no", "300 characters"], limitedAudience: ["no"],
          courses: ["unknown"], mobile: ["yes"], portability: ["yes", "moving in needs an invite"], governance: ["partial", "company rules, passport needed to post"] },
        sources: {
          runBy: "https://wsocial.news/", adFree: "https://www.heise.de/en/news/After-Eurosky-W-Social-connects-social-network-for-Europe-to-Bluesky-technology-11335783.html",
          openSource: "https://wsocial.news/faq", selfHost: "https://bsky.app/profile/wsocial.eu/post/3mw2hckj3rd2n",
          federated: "https://wsocial.eu/public/tos", brand: "https://bsky.app/profile/wsocial.eu/post/3n4npnljktk22",
          longForm: "https://wsocial.eu/static/js/main.faae7229.js", limitedAudience: "https://wsocial.eu/public/tos",
          mobile: "https://apps.apple.com/nl/app/w-social/id6758043997", portability: "https://bsky.app/profile/wsocial.eu/post/3mw2hckj3rd2n",
          governance: "https://wsocial.eu/public/tos" } },
      { name: "Gander",
        intro: "Gander is a Canadian network with groups of its own. Bonfire gives your community <b>a place it runs itself</b>, with public groups that people can join from other servers and apps.",
        dom: "gandersocial.ca", model: "Free, paid extras planned", checked: "2026-12-28",
        cells: {
          runBy: ["no", "Company", "benefit corporation"], adFree: ["partial", "Ads planned"],
          openSource: ["no", "says it will open over time"], selfHost: ["partial", "can download your content"], federated: ["soon", "can already show some Bluesky posts"], atprotoAccount: ["soon"],
          encryption: ["unknown"], brand: ["unknown"], groups: ["yes"], crossApp: ["no"],
          events: ["soon"], polls: ["unknown"], longForm: ["no", "900 characters"], limitedAudience: ["yes", "private groups"],
          courses: ["unknown"], mobile: ["yes"], portability: ["partial", "download now, moving later"], governance: ["partial", "company rules, human check, Canada only"] },
        sources: {
          runBy: "https://gandersocial.ca/terms-of-use/", adFree: "https://gandersocial.ca/faq/",
          openSource: "https://gandersocial.ca/faq/", selfHost: "https://gandersocial.ca/faq/",
          federated: "https://bsky.app/profile/gandersocial.ca/post/3mze4cbwesk2l", atprotoAccount: "https://bsky.app/profile/gandersocial.ca/post/3mze4cbwesk2l",
          groups: "https://gandersocial.ca/groups-bringing-people-together-on-gander/", crossApp: "https://gandersocial.ca/faq/",
          events: "https://gandersocial.ca/faq/", longForm: "https://gandersocial.ca/gander-release-september-4th-2026/",
          limitedAudience: "https://gandersocial.ca/groups-bringing-people-together-on-gander/", mobile: "https://apps.apple.com/ca/app/gander-social/id6754884022",
          portability: "https://bsky.app/profile/gandersocial.ca/post/3mze4cbwesk2l", governance: "https://gandersocial.ca/a-toonie-to-confirm-youre-human/" } }
    ] },
    { id: "atproto", name: "ATmosphere apps", tools: [
      { name: "Acorn (Blacksky)",
        intro: "Both help a community run its own space. Acorn, made by Blacksky, does it on ATproto. Bonfire does it on the fediverse, and you can <b>host all of it yourself</b>.",
        dom: "acorn.blacksky.community", model: "Free, or $45 to $1,199/mo, or custom", checked: "2026-12-28",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["partial", "built on an open stack"], selfHost: ["partial", "on higher tiers"], federated: ["yes", "over ATproto"], atprotoAccount: ["partial", "for public feeds"],
          encryption: ["no"], brand: ["yes", "from $299/mo"], groups: ["yes"], crossApp: ["partial", "public feeds only"],
          events: ["yes", "first version, in Blacksky’s app"], polls: ["yes", "Discussions"], longForm: ["no", "300 characters"], limitedAudience: ["partial", "member feeds, in beta"],
          courses: ["unknown"], mobile: ["yes", "your own on the custom plan"], portability: ["yes"], governance: ["yes", "own labels, queue and log"] },
        sources: {
          runBy: "https://opencollective.com/blacksky/updates/no-action-required-at-this-time-blacksky-algorithms-incorporated", adFree: "https://acorn.blacksky.community/",
          openSource: "https://github.com/blacksky-algorithms", selfHost: "https://blackskyweb.xyz/feature-roundup-1-more-ways-to-connect/",
          federated: "https://acorn.blacksky.community/docs/getting-started/feeds", atprotoAccount: "https://acorn.blacksky.community/docs/user-guides",
          encryption: "https://docs.blacksky.community/using-blacksky/posts-and-feed/blacksky-only-posts", brand: "https://acorn.blacksky.community/docs/pricing",
          groups: "https://acorn.blacksky.community/docs/getting-started/groups", crossApp: "https://acorn.blacksky.community/docs/user-guides",
          events: "https://blackskyweb.xyz/part-two-how-to-build-community-on-blacksky-a-practical-guide/", polls: "https://blackskyweb.xyz/part-two-how-to-build-community-on-blacksky-a-practical-guide/",
          longForm: "https://github.com/blacksky-algorithms/blacksky.community/blob/main/src/lib/constants.ts", limitedAudience: "https://acorn.blacksky.community/docs/getting-started/feeds",
          mobile: "https://acorn.blacksky.community/docs/pricing", portability: "https://acorn.blacksky.community/docs/concepts/leaving-acorn",
          governance: "https://acorn.blacksky.community/docs/moderation/how-it-works" } },
      { name: "Roundabout (New_ Public)",
        intro: "Both are run by nonprofits and made for communities. Roundabout is for local ones, in limited pilots in the US. Bonfire is <b>open to any community</b>, and it’s open source, so you can run your own.",
        dom: "joinroundabout.com", model: "Free, in limited US pilots", checked: "2026-12-28",
        cells: {
          runBy: ["yes", "Nonprofit"], adFree: ["partial", "Maybe", "considering local ads"],
          openSource: ["no", "one component only"], selfHost: ["no"], federated: ["no", "built on ATproto, not connected yet"], atprotoAccount: ["no"],
          encryption: ["unknown"], brand: ["unknown"], groups: ["partial", "one space per community"], crossApp: ["no"],
          events: ["yes"], polls: ["unknown"], longForm: ["partial", "shared local guides"], limitedAudience: ["unknown"],
          courses: ["unknown"], mobile: ["soon"], portability: ["unknown"], governance: ["yes", "led by local stewards"] },
        sources: {
          runBy: "https://joinroundabout.com/lincoln", adFree: "https://newpublic.substack.com/p/we-need-a-revolution-in-social-media",
          openSource: "https://newpublic.substack.com/api/v1/post/190117527/comments?all_comments=true", selfHost: "https://newpublic.substack.com/api/v1/post/190117527/comments?all_comments=true",
          federated: "https://werd.io/introducing-roundabout/", atprotoAccount: "https://southeastpdx.roundabout.town",
          groups: "https://newpublic.substack.com/p/building-an-ecosystem-for-mission", crossApp: "https://werd.io/introducing-roundabout/",
          events: "https://www.prosocialdesign.org/blog/building-roundabout-a-pro-social-platform-for-local-communities", longForm: "https://www.prosocialdesign.org/blog/building-roundabout-a-pro-social-platform-for-local-communities",
          mobile: "https://newpublic.substack.com/p/building-an-ecosystem-for-mission", governance: "https://roundabout.town/community-agreement/" } },
      { name: "atmo.rsvp",
        intro: "atmo.rsvp is for events. Bonfire has events too, <b>next to the groups, conversations and decisions</b> they come from.",
        dom: "atmo.rsvp", model: "Free", checked: "2026-12-28",
        cells: {
          runBy: ["partial", "Personal project"], adFree: ["yes"],
          openSource: ["yes"], selfHost: ["partial", "can run it yourself"], federated: ["yes", "over ATproto"], atprotoAccount: ["yes"],
          encryption: ["unknown"], brand: ["unknown"], groups: ["yes", "join and post as a group"], crossApp: ["yes", "Atmosphere Groups"],
          events: ["yes", "what it’s for"], polls: ["no"], longForm: ["unknown"], limitedAudience: ["yes", "private events"],
          courses: ["unknown"], mobile: ["partial", "web app"], portability: ["yes", "imports events, calendar feeds"], governance: ["partial", "reporting"] },
        sources: {
          runBy: "https://atmo.rsvp/imprint", adFree: "https://atmo.rsvp/privacy",
          openSource: "https://github.com/flo-bit/atmo-events", selfHost: "https://github.com/flo-bit/atmo-events",
          federated: "https://github.com/flo-bit/atmo-events", atprotoAccount: "https://atmo.rsvp/privacy",
          groups: "https://github.com/flo-bit/atmo-events", crossApp: "https://www.npmjs.com/package/@atmo-dev/groups",
          events: "https://atmo.rsvp", polls: "https://github.com/flo-bit/atmo-events",
          limitedAudience: "https://bsky.app/profile/atmo.rsvp/post/3n3rq2djpz22b", mobile: "https://atmo.rsvp/site.webmanifest",
          portability: "https://github.com/flo-bit/atmo-events", governance: "https://github.com/flo-bit/atmo-events" } },
      { name: "Leaflet",
        intro: "Leaflet is for writing and publishing. Bonfire has articles too, <b>in the same place as the community</b> that reads and discusses them.",
        dom: "leaflet.pub", model: "Free, or $120/year", checked: "2026-12-28",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["yes"], selfHost: ["partial", "only documented for development"], federated: ["yes", "over ATproto"], atprotoAccount: ["yes"],
          encryption: ["unknown"], brand: ["yes", "custom domains"], groups: ["partial", "shared publications"], crossApp: ["no"],
          events: ["partial", "RSVP blocks"], polls: ["partial", "poll blocks"], longForm: ["yes", "what it’s for"], limitedAudience: ["partial", "members-only posts"],
          courses: ["unknown"], mobile: ["partial", "web app"], portability: ["unknown"], governance: ["partial", "authors can hide comments"] },
        sources: {
          runBy: "https://connect.fediforum.org/open-social-web-platforms/leaflet.pub/", adFree: "https://leaflet.pub/",
          openSource: "https://github.com/hyperlink-academy/leaflet", selfHost: "https://github.com/hyperlink-academy/leaflet",
          federated: "https://about.leaflet.pub", atprotoAccount: "https://github.com/hyperlink-academy/leaflet/blob/main/src/atproto-oauth.ts",
          brand: "https://leaflet.pub/about", groups: "https://leaflet.pub/about",
          crossApp: "https://github.com/hyperlink-academy/leaflet", events: "https://github.com/hyperlink-academy/leaflet",
          polls: "https://github.com/hyperlink-academy/leaflet", longForm: "https://leaflet.pub",
          limitedAudience: "https://github.com/hyperlink-academy/leaflet", mobile: "https://github.com/hyperlink-academy/leaflet/blob/main/app/manifest.json",
          governance: "https://github.com/hyperlink-academy/leaflet/blob/main/lexicons/pub/leaflet/interactions/commentAuthorModeration.json" } },
      { name: "Colibri",
        intro: "Colibri is community chat on ATproto. Bonfire is built around <b>longer conversations</b>, with groups, events and decisions.",
        dom: "colibri.social", model: "Free, funded by donations", checked: "2026-12-28",
        cells: {
          runBy: ["partial", "Personal project"], adFree: ["yes"],
          openSource: ["yes"], selfHost: ["yes"], federated: ["yes", "over ATproto"], atprotoAccount: ["yes"],
          encryption: ["no"], brand: ["unknown"], groups: ["yes", "chat spaces"], crossApp: ["no"],
          events: ["no"], polls: ["no"], longForm: ["unknown"], limitedAudience: ["yes", "private spaces and channels"],
          courses: ["unknown"], mobile: ["yes"], portability: ["partial", "imports other chats"], governance: ["yes", "roles, approvals, bans"] },
        sources: {
          runBy: "https://colibri.social/imprint", adFree: "https://colibri.social/imprint",
          openSource: "https://github.com/colibri-social/colibri.social", selfHost: "https://colibri.social/about",
          federated: "https://colibri.social/faq", atprotoAccount: "https://colibri.social/docs/users/getting-started/sign-in/",
          encryption: "https://colibri.social/policy", groups: "https://colibri.social/faq",
          crossApp: "https://github.com/colibri-social/colibri.social", events: "https://colibri.social/docs/",
          polls: "https://colibri.social/docs/users/messaging/send-messages/", limitedAudience: "https://colibri.social/docs/users/spaces/channels/",
          mobile: "https://colibri.social", portability: "https://colibri.social",
          governance: "https://colibri.social/docs/users/spaces/moderation/" } }
    ] },
    { id: "courses", name: "Courses", tools: [
      { name: "Kajabi", dom: "kajabi.com", model: "$143 to $399/mo",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["no"],
          brand: ["partial", "domain only"], groups: ["partial", "up to 3"], events: ["partial"], polls: ["no"],
          courses: ["yes"], mobile: ["yes", "branded, as an add-on"], portability: ["partial"], governance: ["partial"] } },
      { name: "Teachable", dom: "teachable.com", model: "$29 to $139/mo, 7.5% fee on the lowest",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["no"],
          brand: ["partial"], groups: ["partial"], events: ["no"], polls: ["no"],
          courses: ["yes"], mobile: ["partial"], portability: ["partial"], governance: ["partial"] } },
      { name: "Thinkific", dom: "thinkific.com", model: "From £69/mo",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["no"],
          brand: ["partial"], groups: ["partial"], events: ["no"], polls: ["no"],
          courses: ["yes"], mobile: ["partial"], portability: ["partial"], governance: ["partial"] } },
      { name: "Podia", dom: "podia.com", model: "$42 to $150/mo, 5% fee on the lowest",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["no"],
          brand: ["partial"], groups: ["partial", "spaces"], events: ["no"], polls: ["no"],
          courses: ["yes"], mobile: ["partial"], portability: ["partial"], governance: ["partial"] } },
      { name: "Fourthwall", dom: "fourthwall.com", model: "Free, or $15/mo, 5% on memberships",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["no"],
          brand: ["partial", "subdomain"], groups: ["no", "links to Discord"], events: ["partial"], polls: ["partial"],
          courses: ["no"], mobile: ["partial"], portability: ["partial"], governance: ["no"] } },
      { name: "HighLevel", dom: "gohighlevel.com", model: "$97 to $497/mo",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["no"],
          brand: ["yes", "white label"], groups: ["yes"], events: ["yes"], polls: ["no"],
          courses: ["yes"], mobile: ["partial", "as an add-on"], portability: ["partial"], governance: ["partial"] } },
      { name: "AccessAlly", dom: "accessally.com", model: "$2,999 to $5,999/year",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["partial", "runs on WordPress"], selfHost: ["yes", "on your WordPress"], federated: ["no"], encryption: ["no"],
          brand: ["yes"], groups: ["partial", "with BuddyPress"], events: ["partial"], polls: ["no"],
          courses: ["yes"], mobile: ["partial"], portability: ["partial"], governance: ["partial"] } }
    ] },
    { id: "memberships", name: "Memberships and newsletters", tools: [
      { name: "Patreon", dom: "patreon.com", model: "10% + payment fees",
        cells: {
          runBy: ["no", "Company"], adFree: ["yes"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["no"],
          brand: ["no", "on patreon.com"], groups: ["partial", "up to 10 chats"], events: ["no"], polls: ["partial", "polls only"],
          courses: ["no"], mobile: ["yes", "shared platform app"], portability: ["partial", "member list only"], governance: ["partial", "creator-led"] } },
      { name: "Substack", dom: "substack.com", model: "Free, 10% of paid subscriptions",
        cells: {
          runBy: ["no", "Company"], adFree: ["partial", "Some ads", "if the writer chooses"],
          openSource: ["no"], selfHost: ["no"], federated: ["no"], encryption: ["no"],
          brand: ["partial", "custom domain"], groups: ["partial", "one chat, plus Notes"], events: ["no"], polls: ["partial", "polls only"],
          courses: ["no"], mobile: ["yes", "shared platform app"], portability: ["yes", "posts and list"], governance: ["partial"] } }
    ] }
  ]
};

// Read by the pagination in compare.njk and vs-atmosphere.njk.
module.exports = { ...comparison, pages: comparisonPages(comparison) };
