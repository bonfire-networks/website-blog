---
title: "Bonfire 1.1.1: what's new and what's next"
description: "Use Bonfire from the Mastodon app you already have, on iPhone or Android, and make your dashboard your own. Plus a call for testers."
date: 2026-12-01
tags: development
image: /img/banner107.png
layout: layouts/post.njk
author: Bonfire Builders

---

We've released Bonfire 1.1.1. As always it comes with a long list of improvements and fixes, but two changes stand out: you can now use Bonfire from many of the Mastodon apps you may already have on your phone, and you can shape your dashboard the way you want it.

## Use Bonfire from your favourite Mastodon app

Bonfire implements the Mastodon API, the same one Mastodon's own apps and most third-party fediverse apps use. Over the last releases we've worked through it endpoint by endpoint, testing against real apps, and it has now reached the point where you can sign in to your Bonfire account from an app on **iOS or Android** and use it day to day.

Your home timeline, lists, favourites, bookmarks, pinned posts, notifications, mutes and blocks, and posting with images and video should all work as you'd expect. Under the hood, the API goes through the same code as the rest of Bonfire, so what you see in an app matches what you see on the web.

That said, for most people the best way to use Bonfire on a phone is Bonfire itself: open your instance in the browser and add it to your home screen. It installs like an app (a PWA), works smoothly on mobile, and gives you every Bonfire feature. Mastodon apps are there for when you need something a web app can't offer, such as working offline: pick the one you like, enter your instance's address, and sign in.

Mastodon apps also have a limit: they were built for Mastodon, so they only show what Mastodon has. Bonfire-specific features, like federated groups, circles and dashboard widgets, won't appear in them, and for those you'll need Bonfire's own app. The API for groups is already available, and we invite app developers to try it and bring groups into their apps. If there's a Bonfire feature you'd love to have in your favourite app, let its developers know: we'll be happy to support anyone who wants to add it.

There are many apps out there, and we need help testing Bonfire with them (more on that [below](#what's-next%3A-we're-looking-for-testers)). To talk about the API, share feedback or suggest improvements, follow the group **@Third_party_apps@bonfire.cafe** from your fediverse account, whether you use these apps or build them.


## Customize your dashboard

The dashboard is now yours to arrange. Click **Customize**, under the sidebar widgets, and the dashboard switches to edit mode: drag widgets to reorder them or move them between the main area and the sidebar, remove the ones you don't need, add hidden ones back, and adjust each widget's own options. Some widgets, like Spotlight, Groups and Top discussions, can show as a carousel or a list, and you pick which feed the feed widget shows.

**Customize** also has tabs to change your theme, font and accent colour (**Look**) and your default boundary (**Habits**), so you see the result as you go.

Admins get the same tools for the whole instance, in a new **Widgets** page in the instance settings: they set the default dashboard for members and arrange the guest homepage, whose sections are now widgets too. New widgets include a welcome message, circle members, and custom text written in markdown. Instance widgets can even be embedded on other websites, so a community can show its spotlight, groups or rules on its own site.

> That is the overall shape of 1.1.1. The [full changelog](https://docs.bonfirenetworks.org/changelog.html) covers every individual change and fix.

If you run a Bonfire instance, we recommend upgrading.

## What's next: we're looking for testers

[TODO]