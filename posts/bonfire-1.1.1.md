---
title: "Bonfire 1.1.1: what's new and what's next"
description: "Use Bonfire from the Mastodon app you already have, on iPhone or Android, and make your dashboard your own. Please help us with testing!"
date: 2026-12-01
tags: development
image: /img/banner107.png
layout: layouts/post.njk
author: Bonfire Builders

---

We've released Bonfire 1.1.1. As always it comes with a long list of improvements and fixes, but two changes stand out: you can now use Bonfire from many of the fediverse apps you may already have on your device, and you can shape your dashboard the way you want it.

## Use Bonfire from your favourite fediverse app

Bonfire implements the Mastodon API, the same one Mastodon's official apps and many third-party fediverse apps use. Over the last few releases we've worked through it endpoint by endpoint, testing against real apps, and it has now reached the point where you can sign in to your Bonfire account from one of several Mastodon apps on **iOS or Android** and use it day to day.

Your home timeline, lists, favourites, bookmarks, pinned posts, notifications, blocks, and posting with image attachments should all work as you'd expect. Under the hood, the API goes through the same code as the rest of Bonfire, so what you see in an app should be close to what you see on the web.

That said, for most people the best way to use Bonfire on a phone is Bonfire's web app: open your instance in the browser and add it to your home screen. It installs like an app (a PWA), works smoothly on mobile, and ensures you can access every Bonfire feature. Mastodon apps are there for when you need something a web app can't offer, such as browsing when offline: pick the one you like, enter your instance's address, and sign in.

Mastodon apps also have a limit: they were built for Mastodon, so they only show what Mastodon has. Bonfire-specific features, like federated groups, circles and boundaries, custom feeds, dashboard widgets, etc, won't appear in them, and for those you'll need Bonfire's web app. We have added an API for groups though, and invite app developers to try it and bring groups into their apps. If there's a Bonfire feature you'd love to have in your favourite app, let its developers know: we'll be happy to support anyone who wants to add it.

There are many apps out there, and we need help testing Bonfire with them (more on that [below](#what's-next%3A-we're-looking-for-testers)). To share your feedback, discuss the API, or suggest improvements, join the group [**@Third_party_apps@bonfire.cafe**](https://bonfire.cafe/pub/group/01M6H0V51QS18V0EF99TNZJNS0) from your fediverse account, whether you use these apps or build them.


## Customize your dashboard

The Bonfire dashboard is now yours to arrange. Click **Customize**, under the sidebar widgets, and the dashboard switches to edit mode: drag widgets to reorder them or move them between the main area and the sidebar, remove the ones you don't need, add others, and adjust each widget's own options. Some widgets, like Spotlight, Groups and Top discussions, can show as a carousel or a list, and you pick which feed the feed widget shows.

**Customize** also has tabs to quickly change your theme, font and accent colour (**Look**) and your default boundary (**Habits**), so you see the result as you go.

Admins get the same tools for the whole instance, in a new **Widgets** page in the instance settings: they can set the default dashboard for members and arrange the homepage for visitors who are not members, whose sections are now widgets too. New widgets include a welcome message, circle members, and custom text written in markdown. Instance widgets can even be embedded on other websites, so a community can show its spotlight, groups or rules on its own site.

> That is the overall shape of 1.1.1. The [full changelog](https://docs.bonfirenetworks.org/changelog.html) covers every individual change and fix.

If you run a Bonfire instance, we recommend upgrading.

## What's next: we're looking for testers

[TODO]