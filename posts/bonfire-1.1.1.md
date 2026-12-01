---
title: "Bonfire 1.1.1: what's new and what's next"
description: "Use Bonfire from the Mastodon app you already have, on iPhone or Android, and make your dashboard your own. Please help us with testing!"
date: 2026-12-01
tags: development
image: /img/111.png
header_html: >-
  <iframe title="Customize your dashboard - Bonfire 1.1.1" src="https://tube.tchncs.de/videos/embed/8ufXhmhZG3cnJ1yLxeRTmV" allow="fullscreen" sandbox="allow-same-origin allow-scripts allow-popups allow-forms" class="w-full rounded-xl border border-ink/15" style="display: block; aspect-ratio: 16 / 9;"></iframe>
layout: layouts/post.njk
author: Bonfire Builders

---

We've released Bonfire 1.1.1. As always it comes with a long list of improvements and fixes, but two changes stand out: you can now use Bonfire from many of the fediverse apps you may already have on your device, and you can shape your dashboard the way you want it.

## Use Bonfire from your favourite fediverse app

Bonfire implements the Mastodon API, the same one Mastodon's official apps and many third-party fediverse apps use. Over the last few releases we've worked through it endpoint by endpoint, testing against real apps, and you can now sign in to your Bonfire account from several Mastodon apps on iOS or Android and use it day to day.

Your home timeline, lists, favourites, bookmarks, pinned posts, notifications, blocks, and posting with image attachments should all work as you'd expect, and the app's About screen for your server shows your instance's rules and code of conduct. Under the hood, the API goes through the same code as the rest of Bonfire, so what you see in an app should be close to what you see on the web.

Mastodon apps are a good fit if you already have one you like, or want several fediverse accounts in one place: pick one, enter your instance's address, and sign in. They were built for Mastodon, though, so they only show what Mastodon has. Bonfire-specific features, like federated groups, circles and boundaries, custom feeds and dashboard widgets, won't appear in them. For those, and for most people on a phone, the best way to use Bonfire is its web app: open your instance in the browser and add it to your home screen. It installs like an app (a PWA), sends push notifications, and gives you access to every Bonfire feature.

We've also added an API for groups, and invite app developers to try it and bring groups into their apps. If there's a Bonfire feature you'd love to have in your favourite app, let its developers know. We'll gladly support anyone who wants to add it.


## Customise your dashboard

The Bonfire dashboard is now yours to arrange. Click **Customize**, under the sidebar widgets, and the dashboard switches to edit mode: drag widgets to reorder them or move them between the main area and the sidebar, remove the ones you don't need, add others, and adjust each widget's own options. Some widgets, like Spotlight, Groups and Top discussions, can show as a carousel or a list, and you pick which feed the feed widget shows.

**Customize** also has tabs for your theme, font and accent colour (**Look**) and more (in **Habits**), and you see each change on the dashboard as you make it.

Admins get the same tools for the whole instance, in a new **Widgets** page in the instance settings. They can set the default dashboard for members and arrange the homepage that visitors see, now made of widgets too. New widgets include a welcome message, circle members, and custom text written in markdown. Admins can even embed instance widgets on other websites, so a community can show its spotlight, groups or rules on its own site (see the [guide to embedded widgets](https://docs.bonfirenetworks.org/embedded-widgets.html)).

> The [full changelog](https://docs.bonfirenetworks.org/changelog.html) covers every individual change and fix.

If you run a Bonfire instance, we recommend upgrading.

## What's next: we're looking for testers

We've tested with a handful of apps, but there are dozens out there, each with its own quirks, on phones and versions we don't have. That's where we need you.

If you have a Bonfire account, sign in from the Mastodon app you use (or try a new one) and use it for a few days: read your timeline, post, reply, follow people, check your notifications. When something is missing, broken or different from the web, let us know the app's name and version and what you expected to happen. Reports that an app works fine help too, so we can list them.

To share your feedback, discuss the API, or suggest improvements, join the group [**@Third_party_apps@bonfire.cafe**](https://bonfire.cafe/pub/group/01M6H0V51QS18V0EF99TNZJNS0) from your fediverse account, whether you use these apps or build them.

For the new dashboard, try arranging it on the web and as a PWA on your phone, and tell us what's confusing or gets in the way in the [Testing & Feedback](https://bonfire.cafe/group/Bonfire_Networks/topic/Testing_Feedback) topic.