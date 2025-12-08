---
title: Actual Spotify Release Radar 
date: 2025-07-28
draft: false
pinned: false 
tags: [python, spotify]
links: []
summary: "Using Spotifys API to recreate real release radar functionality."
---

Spotify used to have a pretty good feature called *Release Radar*. Like the name suggest, it once a week puts together a playlist of all new releases from the artists that you follow. 

This feature was degraded up to a point where it even made me miss new releases. They now have an aLgORitHm which suggests new music based on your "taste profile" and adds those to the playlist instead. Definitly not, 100%, they promise, sponsored content. This is made worse by a limit of 30 songs in this playlist. 

But Spotify also has a very accessible [web API](https://developer.spotify.com/documentation/web-api), which allows us to retrieve all sorts of metadata.
