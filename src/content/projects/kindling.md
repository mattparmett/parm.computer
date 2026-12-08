---
title: Kindling
tagline: A weather and bus-arrival dashboard for an old Kindle.
platforms: [Home Server]
order: 4
---

A dashboard for a jailbroken 2014 Kindle. It shows the current weather, today's forecast and the next arrivals at my bus stop.

The home server pulls weather from the National Weather Service and arrival times from a transit feed, then renders a grayscale image sized for the Kindle's screen. The Kindle wakes up, downloads the image, displays it and goes back to sleep. It refreshes every 15 minutes, and every 2 minutes during the weekday morning commute.
