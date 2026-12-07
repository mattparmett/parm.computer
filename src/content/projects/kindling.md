---
title: Kindling
tagline: A jailbroken 2014 Kindle, reborn as a household dashboard.
platforms: [Home Server]
order: 4
---

Kindling turns an old e-ink Kindle into a wall dashboard showing the current weather, today's forecast and real-time arrivals for the nearest bus.

The home server does all the work: it gathers National Weather Service data and transit arrivals and renders a 16-shade grayscale image sized for the Kindle's screen. The Kindle just wakes up, fetches the picture, draws it and goes back to sleep. The server also decides how often it wakes: every 15 minutes normally and every couple of minutes during the weekday morning commute.
