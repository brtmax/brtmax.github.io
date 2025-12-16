---
title: 2025 Dev Notes
date: 2025-11-11
draft: true
summary: "A review of the software and dev tools I used this year"
disableToc: true
---

I am trying to track my changes in workspace setup and dev toosl over the years. This is the first time I'm doing this, so I'm going to include some stuff that I've been using before that as well. 

### Neovim
Including LazyVim, but my installation has gotten thinner over the years. 

#### Zed

### Sway

### Ghostty

### Tmux

### Engineering Daybook, Markdown & Obsidian
Years ago I was recommended to keep a "Engineering Daybook" by a former mentor of mine. I think the original concept is from the book [The Pragmatic Programmer](https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/) by David Thomas and Andrew Hunt. The idea is to take meticulous notes of the problems you are working on throughout each day, because the writing process can help clear and structure your thoughts about these problems, but also because the notes can (and will) come in handy later on. This has been very much true for me and while I originally started out doing this in a handwritten form, I have since transferred to a Markdown-based format using Obsidian. 

Conceptually it's not very far away from the whole Zettelkasten/Second Brain thing, although it's not quite the same for me. I like the general structure of my notes and the ability to centralize everything around a single Canvas markdown file. I've written some scripts to integrate my calendar and my reading in this, which helps me a lot to focus. I don't really like using many plugins, but the Git plugin, Vim mode and things like PDF export work great in Obsidian. And although Obsidian isn't Open Source, the fact that all my files included are in Markdown means I can transfer easily if one day I don't like it anymore (or vice versa). 

![Engineering Daybook](/images/dev-notes-2025/Engineering-Daybook.png)

This is what the "main" page layout looks like. All textblocks are embedded markdown files, with a week view in the middle, overall personal notes on the left, and project related notes (work, uni, ...) on the right. I wrote some scripts to rotate things like reminders based on certain tags which keep blocks up to date. These are only the "most important" notes and generally reference some other notes. The rest of it is structured very much like an adapted Zettelkasten based on my preferences, with Ideas, Projects, Resource, and Archive. Also a folder called "Kochrezepte" which is like a cookbook for personal dev things like programming patterns I like to re-use in certain languages, best practices for different tools (test frameworks, gitlab CICDs, for example). Most of the work happens in the Projects folder. I keep all my University notes there, but also everything on personal projects and work related things.

This has worked *very* well for me so far, and is a bliss in combination with the Git plugin and some small scripting to work on multiple devices. I also just love markdown, I can write all my math stuff in Latex and it just renders inline. 

### Arch & CachyOS
Switched to CachyOS out of curiosity

### AI
Not much, see below. One thing that actually saved me a lot of work was [DeepWiki](https://deepwiki.com/). RAG based Code documentation is a very nice thing, especially when you are new to a (larger) project and want to figure out common patterns used and stuff like that. 

### Web
Kagi!

Arxiv, Detexify, PapersWithCode (RIP!)

FreshRSS

## What hasn't worked for me
Cursor and AI-Code editors in general. Worked well in the beginning for me, but not for long-term "out-of-distribution" projects. The point where it created more work than it saved approached quicker than expected during my tests, although it worked great for smaller scripting and things like that. 

While I can't say that I haven't used it, I'm still kind of sceptical overall and see more promise in small-ish local models or even tiny ones for specific tasks. 

ProxMox
But not because of the tool itself, but because of my Aoostar. Separate post

Anki

## What I want to try out in 2026
starship https://starship.rs/

Typst

Something like QWen3 8B. I have enough "old" hardware laying around that it should be possible to run a quantized model with relatively good performance on it. Some Small Language Model which serves as a sort of [DeepWiki](https://deepwiki.com/) like "sparring partner" based on my personal notes is a project I'd very much like to tackle soon, if things go well even during the Christmas break. 

Mochi, SFRS but my own implementation

# Happy Holidays!
