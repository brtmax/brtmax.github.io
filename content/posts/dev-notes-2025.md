---
title: 2025 dev notes
date: 2025-12-20
draft: false
pinned: true
summary: "A review of the software and dev tools I used this year"
ShowToc: false
---

I am trying to track my changes in workspace setup and dev toosl over the years. This is the first time I'm doing this, so I'm going to include some stuff that I've been using prior to this year as well. 

### Neovim
The OG. Mainly setup with [lazy.nvim](https://github.com/folke/lazy.nvim). The amount of plugins I use have been getting thinner over the years. Some plugins I really like are [telescope](https://github.com/nvim-telescope/telescope.nvim), [lazydev](https://github.com/folke/lazydev.nvim), [treesitter](https://github.com/nvim-treesitter/nvim-treesitter), [conform](https://github.com/stevearc/conform.nvim), [mason](https://github.com/mason-org/mason.nvim), [telescope](https://github.com/nvim-telescope/telescope.nvim) and [nvim-dap](https://github.com/mfussenegger/nvim-dap).

![nvim.telescope](https://camo.githubusercontent.com/1024a6c6f6b3e2b3cdb211c3e8b02b1e1bd97692b9fe851b99f2ed75a1b8d610/68747470733a2f2f692e696d6775722e636f6d2f5454546a6136742e676966)

### Zed
[Zed](https://zed.dev/) made me curious when I heard about it, I like the vim keybindings since they actually work pretty well and I like that you can create custom snippets to automate things. On some larger and new projects I still sometimes think a setup which includes the comforts of a mouse if I really need them would be nice, especially since I've been switching between different projects a lot. It feels like I won't be able to move away from a vim-based workflow anytime soon, so any solution would have to work on this as foundation in some way. I was hoping that Zed would strike this balance and I am not sure if I am satisfied, for now I have to test it a little bit more. 

### Sway
I made the transition from X11 to Wayland this year and am now using [Sway](https://swaywm.org/) instead of i3. The migration was really easy, since the configs are largely compatible. It looks really pretty too. Although when actually using it I don't feel much difference since i3 was already great, but not noticing the window manager is probably the point of tiling window managers. It's great, I could never do without a tiling window manager again. 

### Ghostty
I've really been enjoying [Zig](https://ziglang.org/) as a programming language, and Ghostty is one of my favourite examples of it. [Ghostty](https://ghostty.org) is written in Zig, was announced last year and I have been using it pretty much since it became public. It is very fast, fells solid and the configuration is (refreshingly) simple. 

What I like just as much as the tech is the stance of the creators. It started as a hobby project by Mitchell Hashimoto and is now even [non-profit](https://mitchellh.com/writing/ghostty-non-profit). This shift is a really nice statement about how tools like this should be built and maintained. 

*“I believe infrastructure of this kind should be stewarded by a mission-driven, non-commercial entity that prioritizes public benefit over private profit. That structure builds trust, encourages adoption, and creates the space for Ghostty to grow into something genuinely useful and long-lasting.”* - Mitchell Hashimoto

### Tmux
Not much to say here, [tmux](https://github.com/tmux/tmux/wiki) is simple but wonderful. I mostly use it for keeping sessions alive which is especially nice for switching between different projects without loosing context. Also scripting and automating workflows, most used one being probably copy and pasting lines between panes for example.

### Engineering Daybook, Markdown & Obsidian
Years ago I was recommended to keep a "Engineering Daybook" by a former mentor of mine. I think the original concept is from the book [The Pragmatic Programmer](https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/) by David Thomas and Andrew Hunt. The idea is to take meticulous notes of the problems you are working on throughout each day, because the writing process can help clear and structure your thoughts about these problems, but also because the notes can (and will) come in handy later on. This has been very much true for me and while I originally started out doing this in a handwritten form, I have since transferred to a Markdown-based format using Obsidian. 

Conceptually it's not very far away from the whole Zettelkasten/Second Brain thing, although it's not quite the same for me. I like the general structure of my notes and the ability to centralize everything around a single Canvas markdown file. I've written some scripts to integrate my calendar and my reading in this, which helps me a lot to focus. I don't really like using many plugins, but the Git plugin, Vim mode and things like PDF export work great in Obsidian. And although Obsidian isn't Open Source, the fact that all my files included are in Markdown means I can transfer easily if one day I don't like it anymore (or vice versa). 

![Engineering Daybook](/images/dev-notes-2025/Engineering-Daybook.png)

This is what the "main" page layout looks like. All textblocks are embedded markdown files, with a week view in the middle, overall personal notes on the left, and project related notes (work, uni, ...) on the right. I wrote some scripts to rotate things like reminders based on certain tags which keep blocks up to date. These are only the "most important" notes and generally reference some other notes. The rest of it is structured very much like an adapted Zettelkasten based on my preferences, with Ideas, Projects, Resource, and Archive. Also a folder called "Kochrezepte" which is like a cookbook for personal dev things like programming patterns I like to re-use in certain languages, best practices for different tools (test frameworks, gitlab CICDs, for example). Most of the work happens in the Projects folder. I keep all my University notes there, but also everything on personal projects and work related things.

This has worked *very* well for me so far, and is a bliss in combination with the Git plugin and some small scripting to work on multiple devices. I also just love markdown, I can write all my math stuff in Latex and it just renders inline. 

### Arch & CachyOS
I use Arch by the way. I switched mainly for the learning aspect of it about 2-3 years ago, but contrary to what I heard up to that point it's suprisingly easy to maintain and things rarely break anymore. If they do, it's not as much a headache as it used to be, because there are a lot of helpful sources for pretty much everything that can go wrong. The distro itself is the perfect balance for me since basically any combination of tools works and everything can be customized to my needs. Plus, AUR is great. 

This year I made the decision to try out the Arch-based [Cachy OS](https://cachyos.org/) on my main desktop computer. Compared to default Arch it's very easy to use and especially to install, the out-of-box experience is nicer due to the online installer which let's you choose things like boot manager, desktop env, file system etc. . The main selling point is probably the performance (packages are compiled with architecture-specific flags, + LTO), but I've yet to test this out more aggressively since most of the things I've worked with since already run so fast that I didn't notice the difference. 

### AI
Not much, see below. One thing that actually saved me a lot of work was [DeepWiki](https://deepwiki.com/). RAG based Code documentation is a very nice thing, especially when you are new to a (larger) project and want to figure out common patterns used and stuff like that. 

### Web
#### Kagi
Google's search quality has degraded so much <sup>[1](#ref1)</sup> and SEO and genAI spam have gotten to bad for me that I gave up trying to work around it but have instead started using [Kagi](https://help.kagi.com/kagi/faq/faq.html#what-is-kagi). Among other things it's a search engine with an emphasis on human-generated content and customizing queries to users while also respecting their privacy. For example you can do things like customize queries with "lenses" essentially assigning weights to different websites you like *personally* like showing up in your searches (like StackExchange or Wikipedia). There's prebuilt ones, for example for Fediverse content or Academic websites. Besides the search personalization, their assistant is also pretty great. 

You have to pay for it, which raises the question "Why pay for a search engine?". I don't want to get too much into the dead internet discussion here and I think you can find many good answers to this question [here](https://help.kagi.com/kagi/why-kagi/why-pay-for-search.html). In the end it boils down to almost an ad-block in a more abstract way. How fast can I find what I am looking for? I don't need any AI stuff, I don't necessarily need a better algorithm or even the privacy aspect (at least not primarily). All I really care about is how fast I can find what I am looking for and can I do it significantly faster with Kagi than with the rest, and the answer is absolutely yes. Just better signal-to-noise ratio. 

#### Arxiv, PapersWithCode
[Arxiv](https://arxiv.org/) and (at least until August 2025) PapersWithCode are tools I use a lot to do research or keep up with SOTA things. [RIP PapersWithCode](https://blog.tib.eu/2025/10/02/papers-with-code-went-offline-the-knowledge-doesnt-have-to/).

## What hasn't worked for me
#### Cursor
Cursor and AI-Code editors in general. I *try* to keep up with new technology like this and while it has worked somewhat well for some smaller tests in the beginning for me, it hasn't for long-term "out-of-distribution" projects. The point where it created more work than it saved approached quicker than expected during my tests, although it worked great for smaller scripting and things like that. While I can't say that I haven't used it, I'm still kind of sceptical overall and see more promise in small-ish local models or even tiny ones for specific tasks. 

#### Proxmox
But not because of Proxmox itself, but because of my [Aoostar WTR Pro](https://nascompares.com/review/aoostar-wtr-pro-nas-review/). I upgraded my homeserver to the Aoostar because I like the form-factor but figured out after a while that while it's marketed as a NAS, it doesnt really work for virtualization-heavy workloads. The SATA controller is directly integrated into the 5825U's SoC rather than on a separate chipset, so when attempting to do PCIe passthrough to a VM for example SoC partitioning occurs and the portion of the CPU containing the SATA controller is effectively taken offline from the host. Interestingly enough, the CPU's thermal sensors and boost control cirtuitly are tied to the same SoC region! So by taking the SATA controlelrs offline the host's access to things like thermal control is disabled. A safeguard for boost frequencies is forced by the CPU which obviously makes it slower, to prevent overheating. It still caused me some heat-related shutdowns. Some more discussion on this can be found [here](https://forum.proxmox.com/threads/wtr-pro-cpu-throttling.160039/) and [here](https://gist.github.com/pkirkovsky/26b409f1f085904bd8d212b11cd9bf44). The substantial throttling made it kind of useless to me as a homeserver/NAS at the moment. 

#### Anki
Anki feels just not up to date anymore. I consider this a dev tool since I use it to study and keep up to date with related things. Anki's UI is outdated enough that editing and creating cards gets tedious, working with Markdown like formatting is not really a thing (although there are plugins, I was just never able to get them to work). And if editing/creating suffers then I stop creating cards with a high-value learning aspect and I just create cards that are generic on which it is easy to "overfit" on. I haven't really tried out a solution to it yet but want to see if [Mochi](https://mochi.cards/) works for me and also want to see if I can create some solution myself.

## What I want to try out in 2026
- [starship](https://starship.rs/)
- [Typst](https://typst.app/)
- [Just](https://github.com/casey/just)
- [Mochi](https://mochi.cards/)

Something like QWen3 8B. I have enough "old" hardware laying around that it should be possible to run a quantized model with relatively good performance on it. Some Small Language Model which serves as a sort of [DeepWiki](https://deepwiki.com/) like "sparring partner" based on my personal notes is a project I'd very much like to tackle soon, if things go well even during the Christmas break. 

# Happy Holidays!

**References**
<a id="ref1"></a>
1. Is Google Getting Worse? A Longitudinal Investigation of SEO Spam in Seach – [bevendorf_2024](https://downloads.webis.de/publications/papers/bevendorff_2024a.pdf)
