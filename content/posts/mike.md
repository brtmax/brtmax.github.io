---
title: Mike
summary: The Moon is a Harsh Mistress
date: 2026-04-11
draft: true
tags: []
links: []
---

I've been working on a PoC for the better part of 6 months now, and there's been a recent uptick in discussions about similar ideas, mostly originating from "Andrej Kaparthy's Idea" [^1], mainly that there should be a better way to connect personal knowledge bases with LLMs. I wanted to add to the discussion, and elaborate what I think is still missing. No one reads this anyways so what the heck.

*Edit*: This is *not* a coding tool, but has a research focus. 

 <img src="/images/mike/the-moon-is-a-harsh-mistress.png"
             style="float:center; width:520px; margin:0 0 1em 1em; border-radius:8px;">

Having a language model integrated into your "second brain" seems very natural, and can be achieved in a rudimentary way by simply creating some embeddings of your local vault (talking Obsidian here, but any text-based system with a non-proprietary format should work), plugging it together with any LLM of your choice and have it retrieve or create new .md files based on a conversation. That connection is the obvious first part. 

The harder part, or the less (or more, depending on how you look at it) intuitive one is rethinking the "Chat window" part in this context. The chat window by itself has several disadvantages, which ultimately leads to lost progress on the user trying to learn. 

I. *Asking vs. Writing*
<br>
The first and most important one. Some criticism that I often read is that having an llm create these notes makes us write less, and since writing something in your own words means learning, you thereby also learn less. And there is a lot of truth to that in my opinion. However, *Writing* isn't precise enough. What is it about the process of writing something that actually makes us learn something? After all just copying something from a book, even if you paraphrase it, won't make it stick. And that would essentially be what these naive PKMS-LLMs would be doing, a direct consequence of using chat-based LLMs. What actually makes it stick is *thinking about what to write*: having a critical discourse, evaluating options, reasoning about them, and ultimately understanding and *asking questions* (which is a form of writing just by itself), either to yourself, or to your sparring partner[^2]. Write the right questions. This is what these models should be teaching *you*. They should encourage you, the user, to ask the right questions. Only then will you be doing enough critical thinking about a topic to begin to understand it. This is (mostly) what I've been working on. More or less an editor view, and a small LLM chat besides it. Very much like your typical coding LLM. The editor contains files that are either open from the PKMS, or that are being created to it. Now you do not write these files yourself, at least not directly. Just like before, the LLM has embeddings and a view of your PKMS, but it can work with these files indirectly through a diff- and commit based. Ask about a topic, discuss it, visually mark sections of questions. These questions will then be used by the model to make suggestions about adaptions to your notes. 

Evaluating options. Discourse, asking, understanding. 

II. *Drowning in Information*
<br>
Chat's have the disadvantage that they can become very large. At least from my personal experience, the answers from my sparring partner LLM when doing research usually are: 
- 70% boilerplate, "low-calorie" information that is mostly useless.
- 20% useful, context-dependent, maybe not explained perfectly well. 
- 10% really good, high-calorie, dense with information. Explained in a way that I personally can understand it well. 

I often have follow up questions about specific parts of an answer that I am very interested in (the 10%). I'll ask one such follow-up, get an answer, and the chat gets pushed up, hich immediately also pushes up the other *specific parts* I was interested in, making me loose context after a while and leaving things on the table. This is where the editor mode shines again. Essentially, through the editor, the document gets refined by the questions as you go deeper and research a topic. The editor has a visual mode similar to vim, which let's you select certain lines or passages in order to ask follow-up questions, mark sections as well explained for future reference, and emphasize your personal interest. All of this (and the inverse, i.e. what you *didn't* select) is used as input to essentially distill an entry into your knowledge base (and indirectly through updated preferences) also future entires. 

Through selecting lines and again, asking *good questions*, a high-quality document specifically tailored to your interests and your style of explaining will eb created. The *contents* of the chat do not matter anymore, ultimately won't even be an incentive to save it. It becomes secondary and becomes a background task. 

*Edit*: One thing I want to emphasize: You do *not* want to automate the chat distillation process. That is precisely the part that is valuable in the greater process of learning: thinking about which information is worth keeping, and what can be discarded. 

III. *Personalization*
<br>
Preferences are updated through line selection, but alto through asking questions, emphasizing certain points or marking passages as well-phrased. This is implemented similar to an `Agents.md`. Metadata per document also contains things such as timestamps per line, and how many times the document has been brought up for review in the past. A similar config file to save other preferences, like style options for certain note types, references, or even templates (Obsidian again), is in place. 

---

The whole thing is really more of a UI concern, a lot of the required components exist by themselves, but are used in the wrong context. For better or for worse, AI is here to stay. And if I may make a very careful prognosis: what will have the largest impact in the coming years might not be the models themselves, but how we interact with them, and I think the human learning part is the most important (and the most fun) in all of this. For that purpose I've built a system called "Mike" (in reference to Robert Heinlein [^3]) which does what I've described and then some. I've been creating a new dataset to support this kind of discourse, along with a new way to create embeddings for such pkms systems. There's also support for different protocols, Obsidian plugin support, and flash card creation with FSRS. The dataset and embedding model are still a long way off (and will have their own post), but I've been fleshing out the UI more and more and am collecting some feedback right now.  

 <img src="/images/mike/mike.png"
             style="float:center; width:920px; margin:0 0 1em 1em; border-radius:8px;">

Here's a small excerpt of the UI, I'm hoping to post some demo this week. 


*Edit*: Probably also the flashcard idea is worth expanding in it's own blog post, but the main line is: where FSRS fails for me is the card rating system, human information retrieval (at least for me) does not map to a 1-4 rating system. But the same Q&A discourse idea can be extended here, just have the user answer the cards by actually typing, and then have a small discourse with a "learning" model that can ask you follow-up questions and give a more accurate rating for FSRS than 1-4 (like in Anki). Obviously, this is not for the typical Medical Student Anki card where you have to actually *memorize* words, but for questions that fall more on the engineering side of things, something where I always felt there's a gap anyways. 

[^1]: Andrej Kaparthy's Tweet
[^2]: Term taken from Binaergewitter podcast, essentially your tutor LLM that you bounce ideas back and forth with.
[^3]: The Moon is a Harsh Mistress, Robert Heinlein. 

