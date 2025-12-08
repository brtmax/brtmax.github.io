---
title: Apples Dumb Phone
date: 2025-11-06
draft: false
tags: []
links: []
summary: "Using an Apple Watch as a dumb phone, part 1."
---

I've been toying around with the idea of using an Apple Watch as a dumb phone for a while. The main thing that kept me back is that until recently, there existed no WhatsApp version for watchOS. In December it has finally been [released](https://faq.whatsapp.com/864470801642897), so hopefully now I can get it to work and tick this off of my list. 


<details> 
<summary>For those that just want a quick: "Does it work in 2026 yet?" without me rambling on. </summary>

Small sample size and trial period yet, I'd consider >65 to be usable. 
{{< gauge-table id="scoreGauge" max="100" >}}
[
  { "label": "Battery", "value": 50, "weight": 0.3 },
  { "label": "Listening Apps",   "value": 40, "weight": 0.2 },
  { "label": "Texting & Communication",    "value": 85, "weight": 0.2 },
  { "label": "Display",    "value": 90, "weight": 0.1 },
  { "label": "Portability",    "value": 90, "weight": 0.2 }
]
{{< /gauge-table >}}

</details>

### The Why's

#### ... why?
It's a fun project. Besides that, I am not really a *big* phone user, and haven't been on social media for years now. At this point, the phone just seems impractical. On the occasion that I do open stuff like Reddit or more recently, *Vinted*, it takes up way too much time. If I can get by with one less thing in my pocket to care about, I'd be very happy about it. 

<img src="/images/dumb-phone/cat.jpg" alt="Motorola C139." width="150" style="float: right; margin: 0 0 1em 1em; border-radius: 8px;">

I also don't *write* anything on my phone. To answer messages, most of the time, I either just use the pre-generated answers {"OK", "On my way!", "Thanks"} or dictate it. I just really can't stand typing on my phone, if it's anything larger than one sentence I usually just switch to my laptop. 

<br>
<br>

#### Why an Apple Watch?
In general but also coming from a Linux background, there are many points to be made against Apple overall. But as a non-power user with minimal requirements when it comes to phones I have to say I don't care about configuring my phone and enjoy the "just works" part of the Apple Ecosystem. The products are very robust up to a point where I also just don't care if I drop them with or without a case. Of course it's not that simple but I also think they are the best of the bunch when it comes to data protection and product support. They also have come down significantly in price over the years. While I wouldn't use MacOS, I've been overall very happy with Apple Hardware. I do love my Thinkpad but a Silicon MacBook with [Asahi Linux](https://asahilinux.org/) is definitly tempting. And on that note, besides my Thinkpad I believe Apple's Airpods are probably the best bang-for-buck product I've ever used, and I want to continue using them. 

But that's not to say that this could not be done with other products. I am sure at this point there are many other manufacturers that have something that could work just as well. I've looked into them, but at the end of the day I really just want to make what I have laying around work. Also, de-googlyfying is too much of a headache as well. 

Also at least objectively to me it seems that [Apple's Software Quality Crisis](https://news.ycombinator.com/item?id=43243075) has not yet affected watchOS much. I guess there's just overall less points to screw up. 

<br>
    
#### Why not use the better [insert Apple Watch Model X]?
The overall goal of this is to consume *less*, not *more*. I have an old-ish Apple Watch series 7 laying around that I mostly use for sports. I bought it 2nd hand and "broken" for 80 Euros I think, fixed it up and it has worked fine ever since. Even has pretty good battery health still (83%). Luckily, it has 4G LTE as well so it's the perfect thing to test it on. It does have a relatively old chip (S5 vs. S10 on the newest ones) though, and I'm not sure how the five year old battery will actually hold up under bluetooth and network usage. If there comes a point during this evaluation where I find that it's insufficient, I'd probably get a refurbished AW 9/10.

Same argument goes for other "dumb phones". There's dumb phones, and there are *dumb phones* which kind of seem like another excuse to spend more money. Filtering by top on [r/dumbphones](https://www.reddit.com/r/dumbphones/top/?t=all) just proves this point really. There's nothing gained if I replace my smartphone with a slightly dumber phone, a Kindle, a PSP, and a DSLR camera.

<br>
    
#### Why not just wear it on the wrist?
Good question. 

I'll have to see about that. I don't want it on the wrist because I wear other wristwatches and I don't like my wrist vibrating every time I get an e-mail. It's nice to be able to put the device into the bag and forget about it for a while. I also always loved the form factor of older, smaller phones. Maybe that's just me getting older though. 

<br>
<br>
    
### Requirements & Constraints
The basics need to be covered. Hardware needs to be robust enough, reception and phone quality needs to be well (especially in the case/enclosure), and the battery should hold through at least one day even with frequent network & bluetooth usage. I thought memory would be a bigger issue (it only has 32/64GB), until I noticed that my iPhone currently has just as much. A nice to have would be quick "mounting" in and out of the case. 

It should also work seamlessly with airpods.

I don't have many apps that I rely on, but those that I do should work very well. I've tracked and analyzed the apps that I open most on my phone, and this is the list of apps I need. For any missing functionality, I'd also like to try out to just create an app for *that* specific purpose via Testflight. Doesn't have to be fancy.  

#### Audible
I've tried this out in the past (~2 years ago) and the Audible watchOS app was terrible. It kept going out of sync or got stuck on audiobook downloads. If it hasn't improved, I'd consider switching to some other app and converting the .aax files. I spend enough time listening to audiobooks that some sort of own archiving/playback mechanism is warranted. 

#### Spotify
Same as above, but has worked for me in the past. 

#### WhatsApp & Matrix
This one is new. Needs to be able to preview images, reply to messages in same way as done on iMessage (answer suggestions). There are some matrix clients out there, so I'll just try to test them all out. 

#### Mail & Calendar
Mainly just need to read them and for emergencies it should also have the option to reply. Then also the functionality to add appointments to the calendar. 

#### Nextcloud, HomeAssistant
Most of the home assistant stuff works well with the installed AppleHome module. Nextcloud is another thing, I'm not sure how much this will tip the scale. Recently I've mostly been accessing it from non-phone devices, so theoretically it shouldn't be an issue. 

#### Maps, DHL, Bahn
General utility apps and navigation. Should be able to look up train connections (or [disconnections](https://verspaetung.net/) @DB?), find nearest _store, and generate QR codes to send/receive packages for DHL. 

<br>
<br>
    
### Evaluation I
It will probably take some time, to test it out as a main device over the coming weeks, so this will be part one in the "series". I'll make the overall post a two-parter, this one covers a short term look, and the next one will cover a long term review. It also won't cover anything minimalism  

#### Software
This is only the initial review after almost one week. Most of the apps I've listed work suprisingly well. I was hesitant, since the chip of the S7 Apple watch has started to age significantly. On that point though, once you no longer have the opportunity to access certain apps, the actual usage drops a lot, which helps with battery. Calls, mails and calendar were no problem (nor have they been a problem before). Audible and Spotify still take some getting used to. Spotify usually requires a lot of space since I download all the playlists, so I had to slim down in that regard. Besides that, playback has made no issues so far, although it does sometimes take a little longer to switch between songs than it does on the phone. Audible still feels like a hit and miss to me. I don't think this has much to do with the older chip, the app is just bad. Once(if) an audiobook has been downloaded however, it works better than I remembered from the time before. 

WhatsApp also worked well for the most part. Actually extremely well, I am suprised by the performance. I guess my replies are more structured if they are short, in other cases dictation has worked well enough to not cause major headaches. The OG microphone on the watch isn't sufficient though, so without AirPods this might be different. Same goes for calls. 

One thing I do notice is the battery on days where I try to use the Apple watch as phone and then use it during my workouts in the evening. Battery usually just does not hold up well enough. After a full day (08:00 - 20:00) a two hour workout empties the battery, although I am suprised it even lasts that long. 

This first week had me combining the phone sometimes too, and adapting things like battery profile, usage profile and other stuff on the watch. The long term review will probably bring some more issue and a more honest review as a daily driver. 

#### Hardware
<img src="/images/dumb-phone/Motorola_C139.jpg" alt="Motorola C139." width="200" style="float: right; margin: 0 0 1em 1em; border-radius: 8px;">
    
First hurdle was to figure out which form factor was best. To start, I used the dimensions of the first phone I had, a [Motorola C139](https://en.wikipedia.org/wiki/Motorola_C139). The idea was to leave some room underneath where the keyboard would be, so that there would be a secret compartment where the wristband could go.

I sketched an initial prototype and printed it on my Prusa MK4s. 
<script type="module" src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"></script>

<model-viewer src="/images/dumb-phone/dumb-phone-v1.glb"
              alt="3D model"
              auto-rotate
              camera-controls
              style="width: 600px; height: 400px;">
</model-viewer>

Printing in draft mode gave some good results, and I've used this prototype for a couple of days now. Even though the watch itself is light, the main issue right now is the weight distribution. It just feels like it wants to tip over. It was also a little to chonky. I tried to model the next iteration on an iPod Nano, although now there's no space for the secret compartment anymore. I like the "rugged" look so I added some screws to hold it together. 
 
<div style="display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap;">
  <figure style="text-align: center;">
    <img src="/images/dumb-phone/ipod_nano.jpg"Ego vehicle view" width="350">
    <figcaption>iPod Nano 4th gen</figcaption>
  </figure>
 </div>
 
<model-viewer src="/images/dumb-phone/dumb-phone-v2.glb"
              alt="3D model"
              auto-rotate
              camera-controls
              style="width: 600px; height: 400px;">
</model-viewer>

I liked this form factor a lot better, the weight distribution was less noticable, although the screws were probably a bit overkill. While I think they do look cool, they add some additional complications in terms of usability (having to unscrew to put the watch on the wrist, getting the caps caught on seams etc.), and if the watch vibrates and some screw has come undone, it rattles noticeably. 

<figure style="display: flex; gap: 1em; margin-bottom: 1em;">
  <img src="/images/dumb-phone/print1.jpeg" 
       style="width: 300px; border-radius: 8px;">
  <img src="/images/dumb-phone/print2.jpeg" 
       style="width: 300px; border-radius: 8px;">
</figure>

Ultimately, I would like to have some sort of metal case since PLA is probably too light to fix it alltogether. I've talked about this with some people, and got suggested that you can now get **fully CNC'd aluminium** cases that resemble an iPod Nano, and it even has a working flywheel on the front. I like shiny things and it sounded promising so I've ordered one to test out. There's enough demand about this right now that I might review it separately once I've had a couple of weeks to test it. 

I'm hesitant to link to the shop's on Aliexpress until I've done a review but you can find it easily enough on Google. Of course, I'll keep testing out different ideas as CAD designs myself. Its easy enough to print them and adapt them on the go depending on the needs, although there are astonishingly few models on Thingyverse. The current designs are a work in progress, but I'll upload them after some rounds of improvement. 

<br>
<br>
    
### Other improvements
Some accessibility features make it easier, as well as setting up gestures and different profiles
depending on if you are wearing it on the wrist or in the enclosure. I'll summarize them in the future once I've narrowed them down a bit more. 

Keyboard shortcuts pre-saved, like with special whatsapp answers, are also a great help. Of course this also applies to phones in general as well. For example, my name, and therefore my E-Mail address, is quite long. So I've set "@@" to auto-replace with my mail address when typing. 

<img src="/images/dumb-phone/dog.jpeg"
     alt="Doggo."
     width="200"
     style="display: block; margin: 1em auto; border-radius: 8px;">
