---
title: Using an Apple Watch as a Dumb Phone
date: 2025-12-31
draft: true
tags: []
summary: "Part Two"
links: []
---

Part two of trying to use an Apple Watch as a dumb phone. This part will include many things. I'll go over some more general insights gained in my long(-ish) term review, review the aluminum case, review some apps and talk about setup struggles and useful tweaks I found out. Once I'm completely done with this, I'll probably reorganize the whole guide. 

I've carried the Apple Watch as a phone replacement with me for the past couple of weeks. The "obvious" features still work well enough for my standards. Phone calls are good, even though the carrier setup gave me some headaches, and WhatsApp also works well for the most part. More on both later. I tested out some different apps for music and audiobooks which I'll get to in the next section. 

### Audiobooks and music
This is probably what I've spent the most time on (duh). I've mentioned in [part one](../dumb-phone/) that Audible has two years ago performed embarassingly bad on the Apple Watch, to the point where it was unusable. 

Suprisingly, the app has actually improved somewhat. It's usable now, although it still feels wonky in many parts. Whether this is due to me not using an iPhone alongside it anymore (I've previously suspected that the syncing between the devices was causing a lot of the wonkiness), I cannot say. But for day-to-day use it is now OK. 

This is not to say that Audible is the only option. I've tested out some more

Apple music, transitioning to it because of bad performance, really? 
I had some argument?? with Spotify for a while (link post)

One big tip for improving the user-experience with Audible (and any app that does downloads) is to turn off bluetooth while you download. The Apple Watch prioritizes a low-power (BLE?) bluetooth connection to the iPhone to save battery. This is generally great for notifications and smaller things like that, but bad for large files like audiobooks (another simple fix...). Just temporarily disconnectd the Apple Watch from the phone by disabling the phones Bluetooth. 


Apple music
You need a computer with Apple Music on it to transfer mp3 files. There is no Apple Music Linux client, so this is a bit frustrating. 

Pays artists 2.5x more per stream than Spotify.
exlusive dj mixes
delete social profile?
Uploading your own music to the cloud and stream it on all your devices.

https://www.reddit.com/r/AppleMusic/comments/1hj2171/just_made_the_switch_from_spotify_to_apple_music/

Other solutions 
I tried to set it up with apps like Sponge or Prologue and use either Plex or selfhosted audiobookshelf. I don't mind some maintenance but from my experience the bottom line with these tools is that you often stumble into some very Apple-specific issue with not much documentation that limits the use, or you end up having to rely on an App developed by a single dev with some freemium model. Of course I'd pay for any good service but 

BookPlayer 
Dont want a subscription based model, dont really feel like paying for something that Apple is too lazy to develop (or features purposely removed).

All the discussions about this issue are outdated. Even one year is old. Either Apple changed some feature (often silently) or the devs of these apps switched to a Freemium-ish model with subscriptions. I dont mind paying for a service but not a subscription model. 

Maybe a sidenote on music in general: When listening to music, I often find myself switching between tracks or playlists that I assume fit my mood even more than the currently playing one. In the end, what this project really boils down to is *having less choices*, and I am starting to think that this could apply to the music aspect as well. I have some sets or study playlists that I listen to over and over again, so maybe just downloading them and putting them into Apple Music is fine as is and I don't actually need to have n-playlists readily available to be skipped over. 

TODO copium pepe
### Setup

#### Cost
You need an iPhone on the same mobile contract as the Apple Watch, even if you are going to leave the iPhone in the drawer. Since this phone also requires an eSim, you usually have to pay extra for the additional one. This sucks, but I couldn't find a network provider that doesn't charge for this. In Germany, it's 5 Euro per month extra.

### RePod
I talked about using the Apple Watch not on the wrist but as an actual smaller form-factor phone. In the [first part](../dumb-phone/) I 3D-printed some cases and used those for a while, and now found a CNC'd aluminium case from AliExpress, often referred to as RePod. I don't want to do any advertisement here, this is just a personal review. I believe you can find plenty of different manufacturers online that produce a variation of this case, but I won't link to them here. 

Honestly there is not that much to say, to summarize it: it's great! The weight is perfect, it's a little heavier but balances well with the watch so that it does not feel like tipping out of your hand. The scrollwheel feels so good it makes you want to fidget with it. The buttons also feel good, better than the actual buttons even. One thing I do not like is the bright orange accent colour of the buttons and the backplate edges. Sadly, these are glued in, but off course I still took them out and 3D-printed some replacement buttons. You can find them here TODO. 

I wanted to open it up to see how it works, especially the scroll-wheel. Inside there is one screw that I couldn't open, even with my iFixit kit. harp edges inside

### Frustrations and Disclaimer
While doing this I couldn't help but notice that many of these features I am trying to get to work are things that worked flawlessly on my Sansa MP3 player when I was a kid (or at least I remember them working that well). There seems to be so much bloat and neglect in (mostly) Apple's software on that part that it's really disappointing and sad. These are often not complicated things and no "hidden" bugs. Most of the time they are well documented by users on the Apple forums and "Me-too'd" thousands of times. 

A prime example of this is liquid glass. I do not want to go into a lengthy dialoge over why it is awful (I recommend [this](https://eclecticlight.co/2025/12/28/last-year-on-my-mac-look-back-in-disbelief/) post for that), but in terms other than design some things are just pure laziness by Apple and make you only begin to wonder what kind of monolithic monster of software is hidden behind Apple systems that makes these things that difficult to fix. A specific example is the pull down menu. Colour of icons shines through, but you should generally be able to turn liquid glass off for the most part by reducing transparency in the Apple Watch settings. In the case of the pull down menu however, it just does not apply this setting to it. I actually have bad eyes and some issues with flashing light, and small things like these just irritate me. 

<figure style="text-align: center;">
  <div style="display: flex; justify-content: center; align-items: center; gap: 16px;">
    <img src="/images/dumb-phone-2/liquid-glass.jpg"
         alt="Liquid Glass (static)"
         style="height: 320px; width: auto;" />
    <img src="/images/dumb-phone-2/liquid-glass.gif"
         alt="Liquid Glass (animated)"
         style="height: 320px; width: auto;" />
  </div>
  <figcaption>Pulldown menu</figcaption>
</figure>

In the .gif you can see that the change *does* apply to the settings own window, but *not* to the pulldown-menu. This is even worse than not applying anything at all, since it probably means that Apple's software is applying these changes not globally.  

The single-most frustrating thing are the error messages. My god are they bad. Either they do not say anything at all (i.e. some generic message), or they say the wrong thing.

For example, setting up the mobile-only connection on the Apple Watch requires an iPhone to start. In the iPhone's Apple Watch app, you have to "transfer" the e-Sim to the watch. No problem so far. Following the [official guide by Apple](https://support.apple.com/en-us/119601) for this, both devices must be in the same carriers network before you start (how can the watch be in that carriers network if I am just setting it up?), which makes reasonable sense. What it does not tell you is that your phone can't be connected to Wifi! At least for some people, including me. If it is, we get the message on the left: 

<figure style="text-align: center;">
  <div style="display: flex; justify-content: center; align-items: center; gap: 16px;">
    <img src="/images/dumb-phone-2/connection-failed.jpg"
         alt="Connection failed"
         style="height: 320px; width: auto;" />
    <img src="/images/dumb-phone-2/verification.png"
         alt="Unknown error"
         style="height: 220px; width: auto;" />
  </div>
  <figcaption></figcaption>
</figure>

What server? Failed in what way? No error code, no information about troubleshooting, nothing. This could be solved very simply by adding "Connection over network: _ failed". But I guess that does not fit into the Apple design language. The worst (and most common) case is pictured on the right "unknown error". I don't even want to get into that. 
    
This nicely transitions to feedback in general. I do not understand why it is so hard for Apple, but also for the devs for Apps like Spotify and Audible to provide some more feedback in their UI/UX design. By that I mean things like a more detailed progress bar (or even pause/continue) for downloads. Downloading things onto an Apple Watch is slow, and since the screen is already tiny, I have no idea what the 4 pixels making up the pie chart really mean when downloading a >5GB audiobook on Audible. 

I feel like a lot of these design decisions have been made in a very unrealistic lab setting, where everything is perfectly set up. Don't have perfect lighting conditions in your office? Too bad. No 5G in your (rural) German town? Oh well. Apple needs to get back down to earth and realize that not everybody has the same conditions that they do in their Cupertino headquarters. This displacement really reflects in their products in the past. 

Teapot

<figure style="text-align: center;">
<img src="/images/dumb-phone-2/forum.png" alt="Apple Forum" width="700">
<figcaption>A familiar occurence</figcaption>
</figure>

I dont want to get into the "Apple is bad use __ instead" discussion, even though hating on Apple is a very trendy thing to do right now. While I wouldnt use a Mac for development (or for anything poweruser-ish), I think their products are overall still good (especially the hardware). They (used to?) work well in a constrained environment and you have to work within these limits to have a good experience. Maybe this is me pushing these limits, so in some way some headache is to be expected. 

Not sure what the conclusion of this is, I do realize that this dream device that I have in mind and want to achieve with this probably would not fit to a large customer group. A dumb phone *that is just smart enough* for my use case might be too much to ask, so some setup-trouble is acceptable. 

<figure style="display: table; margin: 0 auto; text-align: center;">
  <img src="/images/dumb-phone-2/teapot.png"
       alt="A teapot"
       width="200">
  <figcaption style="font-size: 0.85rem; color: var(--secondary);">
      The Design of Everyday Things
    </figcaption>
</figure>

Keyboard passthrough from iPhone not always working. Sometimes transfers only a single char. 



Different audio quality, maybe because of different streaming rates? 


Issues unanswered for 5+ years on Apple forum, sometimes they are answered in a different thread but its not linked. 

Misleading information. Downloading two titles, both cirlces still spinning/downlaods still running, but folder shows 1/2 downloaded.

Animations sometimes sluggish, especially with liquid glass...

Updating sluggish, verifying loop etc. 

Smooth UI, touch feels sometimes more  responsive than on iPhone? Maybe due to screen?

### Tipps
General collection of tips and tweaks

AW Download turn bluetooth off

Turn on taptic time, one more thing to reduce screen time

Prominent haptics, more scrolling-per-turn
