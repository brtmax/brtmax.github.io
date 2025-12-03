---
date: '2025-08-30T11:54:29+02:00'
draft: false 
pinned: true
tags: [Linux, Open Source]
title: 'Open Source Summit Europe & Embedded Linux Conference'
summary: "Summary of my time at the Embedded Linux Conference 2025"
---

I was lucky enough to be able to attend the [Open Source Summit Europe 2025](https://events.linuxfoundation.org/open-source-summit-europe/about/about-oss/) in Amsterdam last week. The event was hosted by the Linux Foundation and covered all sorts of topics ranging from cloud and containerization to embedded systems and AI (I think it is mandatory to mention *AI* at least five times in every article now?). The next couple of posts will be my attempt at summarizing the experience and some of the stuff I learned. 


My interests range more towards the Linux Kernel Development, embedded systems and source control topics, which is reflected in the talks and workshops I visited. I am sure the talks from the other domains were just as educative, and if you are intersted in that, you should consider going! Next year will be in [Prague](https://events.linuxfoundation.org/open-source-summit-europe-2026/)

### Day One
I missed the opening keynote sessions thanks to the efficiency of the German public transport system. Luckily, I arrived just in time to listen to Daniel Stenbergs talk "giants, standing on the shoulders of". Daniel is really a great public speaker (and a great [writer](https://daniel.haxx.se/blog/2025/08/18/ai-slop-attacks-on-the-curl-project/) too! As the title suggests, the talk was about how giants, i.e. big companies, are standing on the shoulders of small, often unpaid development teams or single develoeprs like Daniel himself, while often providing relatively sparse support to the projects they so heavily rely on. To add to this, costs to provide services like curl keep rising. In several ways this is caused by AI: either through people that use AI to generate (often wrong and misleading) bug reports and issues, or more directly through the high impact of webscraping on pages like curl.se. While I had heard of the general issue before through the latest episode of [Binaergewitter](https://blog.binaergewitter.de/2025/08/17/binaergewitter-talk-number-365-oeldaten), I was unaware of the scale of this and it was interesting to see this impact in a numerical way. Daniel reported that of the roughly 65 TB of bandwith curl.se serves each month, only 0.01% (!) are actual tarball downloads. Current proposed solutions like robots.txt are insufficient and a proper one is yet to be found. 


<img src="/images/amsterdam/curl.jpeg" alt="Curl is just the hobby of some guy that has no business providing a service to a billion people." width="800" style="float: right; margin: 0 0 1em 1em; border-radius: 8px;">
    
#### Space Grade Linux
The second talk was about the [Space Grade Linux SIG](https://elisa.tech/space-grade-linux-sig/) project and it was held by Ramon Roche. It initially focused on the current state of Linux in space, apparently Starlink is the biggest deployment right now. Some of the big advantages of Linux like lower energy consumption and increased safety due to a more reliable OS are even bigger when it comes to space and launching rockets. What makes it difficult right now is that most missions are one off and there is a big lack in standards currently. Even more interesting to me was that one of the main challenges is that space-grade Linux requires radiation tolerant operating systems, as well as radiation resistant hardware. Things like cosmic radiation and solar flares carry high-energy particles and can cause bit flips and change transistor behavior. Some of the things they do to solve that that were mentioned were radiation hardening (designing hardware accordingly, like thicker gate oxides and architectural redundancy), and memory scrubbing or RCC on the OS side. Memory Scrubbing periodically scans system memory and checks for errors using ECC. RCC just uses more redundancy and then cross checks outputs. 

<img src="/images/amsterdam/sgl.jpeg" alt="SGL Overview" width="800" style="float: right; margin: 0 0 1em 1em; border-radius: 8px;">
    
All in all very interesting. They also mentioned @cellskeggs MIT Master Thesis about [Vivid: An Operating System Kernel for Radiation-Tolerant Flight Control](https://celskeggs.com/?utm_source=chatgpt.com) which explores the use of redundant multithreading in that context. 

#### What have we found in Git Repos? 
This talk by Marta Rybczynska was a report covering what [Ygreky](https://ygreky.com/) broader risks there are in the metadata contained in Git repositories. Marta started by discussing whether it's actually possible to remove a commit from history. More or less obviously the answer was no, maybe on a self-hosted git but otherwise no. She mentioned [this blog post](https://trufflesecurity.com/blog/anyone-can-access-deleted-and-private-repo-data-github) by Joe Leon covering how to access data from deleted forks, deleted repositories and even private repositories. Rotate your keys often.

#### My First Kernel Driver
This was one of my favourite parts about the Summit. It was a workshop hosted by Hans de Goede. We were given an USB (ch341t) to qwiic converter and a qwiic sht40 temperature/humidity sensor. In the end we wrote our own (very simple) kernel driver for the sensor which offered sysfs attributes to provide temperature and humidity readings. This was a lot of fun and I learned many things. I'll try to do a detailed summary of this workshop too.

### Day Two 
The first talk on the second day was by Dirk Hondel, titled "Why open matters". We should think about how much of the essence of our projects (PRs, comments, issues, ...) is owned and locked away by one of the largest copmanies in the world. He mentioned a good example, more specifically GitHub turning off certain repositories which contained malicious code related to crypto. Obviously he was not talking about whether turning those repositories off itself was the right decision, but simply that Microsoft has the power to do so. We should consider how much of what we are doing every day in our projects is no longer under our control. 

We need to invest in a healthy open source infrastructure, for that whenever we can we should consider self-hosted alternatives. 

#### Three Decades in Kernel Land
Jonathan Corbet talked about the many lessons learned during the over 30 years that the Linux kernel project has been going on. The talk was a tour of how the kernel got to where it is, and I'm just going to list a couple of lessons he mentioned that I found were especially noteworthy: 
- Licensing really does matter
- Important projects need lawyers
- Invest in tools! 10 years without source code management system. Anytime we do invest in tools, it pays off many times over. 
- Proprietary software is an unreliable solution.
- Integrate changes early. Get finished code to users quickly
- Stabilization takes a long time
- Stabilize in parallel with feature development
- Upstream first
- AMD opens up (2007). Patient engagement with companies eventually pays off.
- From the 2011 kernel.org break-in: Development infrastructure needs professional management
- We do long term projects well [PREEMPT_RT support](https://lwn.net/Articles/990985/)
- Also: Safer langauges, C is dangeours! Rust in the kernel and belief that it will be the face of Linux development going forward. 
[Discussion on lwn.net](https://lwn.net/Articles/1037477/)

#### Status of Embedded Linux
Tim Bird and Marta Rybczynksa! The full talk is available [here](https://osseu2025.sched.com/event/25VqO/status-of-embedded-linux-tim-bird-sony-electronics-marta-rybczynska-ygreky) and far too detailed to name everything. Again, [PREEMPT_RT support](https://lwn.net/Articles/990985/). Talks about the boot time special interest group, AT_EXECVE_CHECK, patches with AI slop, Sasha Levin's patch generated by AI, performance gains in EXT4, Automotive Grade Linux, Realtime & Lazy Preemption, a lot of Rust  talk, and many more topics.  

#### Identifying safety weaknesses and fault propagation in the Linux kernel
This talk was by Igor Stoppa from NVIDIA. The "holy grail" right now is linux based safe systems. The kernel is not safe by default, and can interfere with itself and with processes. The talk focused on injecting failures to identify data structures which are particularly relevvant from a safety perspective, specifically about failures which don't immediately cause a clean crash but lead to slow system degredation. 

#### Interrupts - The Hidden World of Linux Performance - Shaghayegh Tavakoli
This was  about interrupts and how Linux handles them in two stages: HardIRQ for urgent work, and SoftIRQ for deferred cleanup in a safer context. They have a big impact on real-time performance and explain why low CPU usage doesn’t always mean an idle system. You can check how much CPU time interrupts are using with tools like top or by looking at /proc/interrupts, which shows each interrupt per CPU. As a developer, you can influence this by batching your work—writing large chunks of data at once instead of byte by byte—to reduce the number of interrupts. Hidden workloads like this are everywhere, and batching is a simple way to make your programs more efficient. Interrupts have a high impact on real-time performance. Interrupts are what causes the unpredictabillity 

**What to do?**
- Listen to the kernel (tools like top, can see how much percentage of kernel is actually used on interrupts)
- Look at proc/interrupts (cat /proc/interrupts)
each row shows each unique interrupts and columns each unique CPu processor and description shows which has caused the interrupt! also very interesting, did not know that

You can also influence how many interrupts your program generates. Simple concept, use LESS I/O.
Batch your work! Instead of writing byte by byte into a file, bundle the data into batches and do one large request!

The Interrupt Iceberg. Low CPU does not mean an Idle system! It might just be distracted. Hidden workloads are often hardware and software interrupts! Most practical takeaway: directly influence this as developers by batching data. 

### Day Three

#### Automotive Grade Linux - Walt Miner
Walter Miner (Project Manager at the Linux Foundation and such a nice guy!) talked about the [Automotive Grade Linux](https://www.automotivelinux.org/) project. He gave a quick overview, where AGL is like Mercedes-Benz (yay!) Vans, and the complete Toyota and Lexus line mainly. For example Toyota put flutter embedded into their vehicles, and also the general move from Tizen to Yocto as pimary upstream. Walt joined AGL more than ten years ago and gave a lessons-learned style conclusion which I'm again going to list: 

- Lesson one: Get on the same page. Way too many mail lists. Cut down to a single dev mail list that covers everything. 
- Lesson two: Embrace change. UCB is dramatically different n 2025 from first release in 2015. Change should be organic. Also on the financial side from companies: easier to contribute cash than to contribute FTE/developers

<figure style="float: middle; margin: 0 0 1em 1em; width: 500px; border-radius: 8px;">
  <img src="/images/amsterdam/agl-aquarium.png" alt="AGL releases have alphabetical naming with a new fish  name every two years." style="width: 100%; border-radius: 8px;">
  <figcaption>AGL releases aquarium.</figcaption>
</figure>

- Lesson three: Educate the industry. Very few automotive OEMS had OS contribution process. It is very hard for automotive copmanies to contribute code (I've experienced this myself). The legal process can bog everything down. OSPO EG solution can help with that. ALso things like slide decks to educate senior management about the benefits.  

### Embedded Linux Conference Closing Game: Cheers to 20 Years!

<figure style="float: middle; margin: 0 0 1em 1em; width: 500px; border-radius: 8px;">
  <img src="/images/amsterdam/ecl-closing-games.jpeg" alt="Tim Bird as Grandmoff Tarkin" style="width: 100%; border-radius: 8px;">
  <figcaption>Tim Bird as Grandmoff Tarkin</figcaption>
</figure>

Although this was my first  time at ECL, I could see why everyone was sad when Tim Bird announced that he would be stepping down from the Program Committee Chair for the Embedded Linux Conference. The closing games were a lot of fun, involving Star Wars costumes and *technical and nerd trivia* question games. Topics covered were doom, the airspeed velocity of unladen swallows, and rock, paper, scissor. Unfortunately I lost during the Rock, Paper, Scissors round, but I did of course get the answer to the airspeed velocity of unladen swallows right (it depends if it's an African or European one). 
<figure style="display: flex; gap: 1em; margin-bottom: 1em;">
  <img src="/images/amsterdam/swallow1.jpeg" 
       alt="Source: https://www.reddit.com/r/ExplainTheJoke/comments/1do0h2b/help/" 
       style="width: 200px; border-radius: 8px;">
  <img src="/images/amsterdam/swallow2.jpg" 
       alt="Source: https://allo-spb.com/shop/i24148.Shokolad_Ritter_Sport_Molochnyy_s_kokosovoy_nachinkoy_100_gramm.htm" 
       style="width: 200px; border-radius: 8px;">
</figure>

### Git Mini Summit
The conference ended with a number of different *mini* summits you could attend, I chose to go to the [Git Mini Summit](https://blog.gitbutler.com/git-mini-summit-2025). 

#### GitButler CLI - Scott Chacon
After some technical difficulties with the local hardware {GitHub, GitButler} Co-Founder Scott Chacon started the event off smoothly with a sneak peek into new features of the GitButler CLI. While I haven't used it yet (at least not extensively), I keep hearing a lot of good things about [JJ](https://github.com/jj-vcs/jj), and GitButler takes some of these concepts and tries to improve upon them. There's a hybrid CLI/UI approach for more complex git operations, but also one thing I found suprising (since it seems to intuitive) is the ability to work with parallel branches that have stacks where each stack has *its own* staging area. The short for GitButler operations is `but`. This ability to assign changes to different branch "lanes" is called [Rubbing](https://docs.gitbutler.com/cli-guides/cli-tutorial/rubbing), so naturally the cli command for this would be 
```bash
but rub
```
You can also do things like splitting commits and marking them so that anything done afterwards is appended to it and so on. All of this is still fully compatible with standard Git commands. I haven't gotten around to yet but it's very high up on my bucket list of tools that I want to try. 

#### Reftable Backend - Patrick Steinhart "Steiny"
Git has a new way to store references called "reftables", which will become default with Git 3.0. The talk detailed how they made it very fast, which was really interesting. Traditionally, every ref is stored as a separate file, which becomes inefficient when there are many refs. This can be at least partially adressed by packed references, but reftables takes this further. You can initialize a repo with 
```bash
git init repo --ref-format=reftable
```
to create it with a reftable backend. 
The existing packed-refs format was not designed with the amount of references some repositories can contain (android has almost one million references). Just a single lookup of a reference requires linearly scanning this file. Even worse, if we need to perform something like atomic pushes that m odify multiple references, the entire file needs to be copied which can be a significant amount of data.

<figure style="float: right; margin: 0 0 1em 1em; width: 500px; border-radius: 8px;">
  <img src="/images/amsterdam/reftables.png" alt="Scan (read 866k refs), by reference name lookup (single ref from 866k refs), and by SHA-1 lookup (refs with that SHA-1, from 866k refs)" style="width: 100%; border-radius: 8px;">
  <figcaption>Scan of 866k refs: reading all refs, looking up a single ref by name, and looking up refs by SHA-1. Image source: https://git-scm.com/docs/reftable</figcaption>
</figure>
There's a lot of metadata that can be used to optimize this. These reftables are stored in a binary format customized for reference storage. It's then possible to do many optimizations on this, atomic updates, and conflict checks can be batched. References are sorted which enables linear scans, binary searche lookup, and range scans. A whole lot of things can be done with it and there's a very nice technical explanation about it on the [jgit documentation page](https://github.com/eclipse-jgit/jgit/blob/master/Documentation/technical/reftable.md). 

Also a more general overview on the [git-scm page](https://git-scm.com/docs/reftable). 

#### Branching in a Monorepo - Mark Juggurnauth-Thomas
Next up was a talk by Mark Juggurnauth-Thomas, he works in the source control team @Meta in London. Meta uses a large Monorepo, and he talked about some of the unique challenges they faced with that approach. Especially on the scale that Meta is working at, things like merges are very expensive. There are tools to help with this like [Sapling](https://engineering.fb.com/2025/10/16/developer-tools/branching-in-a-sapling-monorepo/), but they generally favor rebases so that everyone moves the repo forward linearly (single straight line of commits instead of branching tree with merges) together. To retain the benefits of branches while working in a monorepo, directories are treated like branches. Sapling supports subtree copy operations, which essentially copy files around while maintaining history, and operations that function like cherry-picks (this is called *grafts*).

#### Extending git without breaking it - Adrian Ratiu
Collabora’s session focused on submodules. One issue highlighted was errors when submodules are nested back-to-back, caused by corner cases in naming or encoding. Solutions under consideration include hashing names or combining hashes with encodings while maintaining backwards compatibility. The second topic that Adrian covered was *Parallel config-based hooks*. This is an ongoing project in which the idea is to modernize git hooks by providing a unified interal hook API. For example hooks should optionally run in paralell, and it should be possible to specify them via configs, have "hook" trace categories and so on. He also gave some insights into their decision process whether parallelism should be on or off by default, which was interesting. Currently it's sequential for everything, but they are carefully reviewing if/how this can also cause stuff to break and who's fault it would be then. One option would be to enable it for known-safe hooks. A short talk but again a very interesting overview. It can be found [here](https://www.youtube.com/watch?embeds_referring_euri=https%3A%2F%2Fblog.gitbutler.com%2F&source_ve_path=Mjg2NjQsMTY0NTAz&v=q05vqg7vTMc&feature=youtu.be). Maybe something to keep in mind for [Git Committi](https://github.com/brtmax/git-committi).

#### Panel Discussion - How to ensure the Git community remains healthy
The talk (and the summit for me) closed with a panel discussion featuring Emily Shaffer from Google, Daniele Sassoli from GerritForge, and Patrick Steinhardt ("Steiny") and Karthik Nayak from GitLab. The panel focused on ways to encourage more contributions to Git and on strategies for restoring the importance of commit messages in the development process. Especially the last topic was something I didn't really consider until then but now notice it more and more. There's some interesting [write-ups](https://medium.com/@elischleifer) on this online. I found some comments about `squash-merges` being the culprit reasonable, although the whole debate on Hackernews about this was rather [livid](https://news.ycombinator.com/item?id=39135304).

### Impressions from Amsterdam!
Especially since I don't like "bigger" cities, I was really suprised about how much I enjoyed spending time in Amsterdam. It really does not feel like there's two million people living there. Infrastructure and public transport is great, and overall the city was very clean even in parts not frequented by tourists. 

The food was another part that I really liked. This was also due to the convention, since we visited [Foodhallen](https://www.foodhallen.nl/en) in the evening on the second day, where we could taste all kinds of different local dishes. Stroopwaffeln, Pastries, Ballen (Dutch Meatballs), Frites with Mayonaise of course just to name a few. The coffee was also particularly good, and I developed a taste for Vlag. 

<img src="/images/amsterdam/impressions.png" alt="Frites, local pale lager, funny sounding language, View over the Amstel." width="800" style="float: right; margin: 0 0 1em 1em; border-radius: 8px;">

Amsterdam was also really thoughtful about things like accessibility. Train stations and such always included elevators, and many of the sidewalks included ramps to make them more wheelchair-friendly.

<img src="/images/amsterdam/impressions-2.png" alt="Amsterdam Infrastructure, Stroopwaffel, Vlag.." width="800" style="float: right; margin: 0 0 1em 1em; border-radius: 8px;">
As a German, I do have to mention though that I can't be convinced that Dutch is not just a made up language.
