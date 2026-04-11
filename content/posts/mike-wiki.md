---
title: Mike Wiki
summary: Deep Wiki functionality locally
draft: true
date: 2026-04-08
tags: []
links: []
---

Moving on from TODO LINK bx, my next thing was to have some form of DeepWiki locally. DeepWiki is perhaps the best AI software engineering tool I've found yet. Basically the index very large codebases, produce embeddings and then use LLMs so you can ask specific questions about those projects. Very, very useful. Especially if you switch between large Open Source projects a lot and have to find your way around new repos quickly. Makes searching for reference implementations in the project easier, but can also provide more general architectural overviews. 

However, this only works on public projects (that they have indexed I believe), and only through their servers. I've since bought a new laptop which sufficient unified memory to run smaller models like qwen3:8b. I've been experimenting with this for a while and it is a lot of fun! There are many small embedding models and ollama makes using them a abliss. At that point, it's really not much more work than plugging these together and building a small interface and UI on top of it to have some similar functionality. 

In my version, you run the indexing ones for any project cloned on your device,and it generates and saves the embeddings locally (nomic currently TODO). This then gets used with your ollama provided SLM. You can start it with 'mike-wiki' at the root of a repo and it'll detect whether indexing has already taken place. Then you can just ask questions, and it can pull up documents from the repo, provide examples, and give references. 

Of course, DeepWiki is a lot faster and a lot more extensive. But I travel the German Schwarzwaldbahn too much (might as well start riding my bike instead) and most of the time there's not even mobile phone reception, so as an offline backup solution it suits me well. 
