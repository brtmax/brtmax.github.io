---
title: 
date: 2026-06-06
tags: []
summary: About IDEs, LLMs and how we interact with code
draft: true
links: []
---

I do not really get all the AI doom recently, actually both sides of the discussion have gotten on my nerves a lot. There seem to be only two valid opinions:
- either AI-assisted tooling is the antichrist OR 
- retardmaxxing TODO (TM, Mitchell Hashimoto) and just shipping non-verified vibecoded increments to production

IMO some of the ill feeling that causes the first view comes from a false sense of proudness and an elitist attitude in (for most people) exotic technology learned proudly through many years of hard work. This technology, and thus some of the valor that came from being able to work with it, is now possibly being replaced, which is scary and explains this reaction somewhat. At the very least it is something that I have to admit to being definitly guilty off to some extent. Two years ago in my dev notes I've written that I am not using AI tools much, which was true, but I was almost *forcing* myself to not use them. The much healthier thing would have been to drop the fear and tinker and experiment with them. 

I have since realized that it mirrors most of the tech I enjoy, and that it can be a lot of fun to start thinking about how the current generation and upcoming generation of technologies can be incorporated in the tools we do use, and perhaps how they can even replace some of them. 

I've written about an idea for a Wiki language model thing in the past (since archived). In that particular PoC think I failed to formulate what was missing in current tooling and what it was trying to achieve instead. I now had sufficient time to experiment with the idea some more and think I can at least somewhat formulate this in a more precise way. You could say the idea was distilled some more.

Fundamentally to me, *repeatedly asking questions* remains the most valuable part of the AI adoption journey. Not only that, but having a sparring partner that adapts and learns how to discuss ideas in ways that fit me is very nice. Nevertheless, in that regard, there is still a lot of low hanging fruits
TODO picture of a low hanging fruit that can improve this drastically. In the long run (or short ^2 TODO GEMINI) I believe this will mainly be applied through various new forms of IDEs. For the question asking aspect of it, I believe the user should be forced (encouraged :^)) to ask *good* questions. Even if it's just the computer reading them, I think formatting and phrasing them neatly serves yourself more than anyone else and by thinking about how to phrase a question we explore the problem deeper TODO cite Literature. TODO Cite Peter Beck. Some go as far as advocating for a ditch the chatbot" approach (TODO ^1, nethertheless great post with a lot of value imo), which is something I strongly disagree with. (Re-)Formulating our ideas, thoughts and questions in the end is the load-bearing part. 

So a my ideal IDE of the future should keep the question asking part center stage, at least on the same level as the code itself (I like what Nymbalist is doing there, keeping it in a tab on the same level). 

Now up until now, this change is mostly UI, which does not make it less important, but which is arguably easier to implement since it can be switched out quicker. The really difficult, systematic part of this hybrid approach is handling the context, both for the model and for the engineer. To reiterate: by losing context I mean two things: 

I. The model gets restricted by an ever growing amount of tokens and starts forgetting things (i.e. dropping out of context) and hallucinating. 
II. Things get drowned out in too much noise. One long message follows the next in a very homogeneous looking chatbot that makes it nearly impossible to address every "spark" that comes up in a discussion, thereby making the person using it essentially involuntarily discarding some good points/ideas.

##### Changes over the first iteration of Mike
The first iteration did not make the distinction between these modes of working clear enough. When do we work in text? *What* text? I pretty much assumed that using it, I would just start chatting and *something* would be created that then gets iterated over. Now the iteration idea was good, but the *something* part of it wasn't. 

###### A Document-First Approach
Through a recent post on Hackernews TODO CITE I found some very interesting literature TODO CITE about the effectiveness of using multiple agents to cross-reference Pull Requests. The post included a very similar iterative approach, although more agent-centered. 

Essentially it contained the idea that a central document could be used to perform cross-referencing of code changes across different agents, and then distil it to more concrete steps. That last part was very similar to what I was working on in "Mike". 

So I played around with that idea some more and think that this puzzle piece improves the functionality greatly. Make it document first, but generalize this across templates and across different scopes of context that have their own agent (TODO right word?).

Document first -> creates chapters, then one agent
per chapter with one larger orchestrating one. Although agent is the wrong
word, maybe one "context window". Call this part the "Canvas" and have it live inside of your repository, with a global configuration containing personalized templates. This Canvas thus lives right next to the code, probably in some subdirectory of the project root. That way, we'd have access to everything: files, git history, architecture. The way it could be used would be very similar to git, with an init command that sets it up (then you could choose between pre-made configured patterns and a default version from the global configuration). 

**Working Process**
1. Write the initial document. Base this on templates (see below).
2. `Canvas init` detects the document, configures the provider and IDE integration, then initializes the workflow based on and opens it with that in it's project root. 
3. Base discussion off of that, or continue based on prior history.
4. Continuing work happens with the *Canvas* and the code side by side in the same directory. Keep in Git history if you want TODO NOTE ON BOTTOM=(I know there is some discussion on the value of the chat history being kept as well (although I personally have no opinion on that).)
5. Naturally iterate over the document: mark passages and refer to that, write things inline in the document. Answers come locally in the text directly, instead of in a waterfall of lines of chat output that you have to scroll through and remember and whatnot.

Since the answers *are* mostly locally within the document, very little gets repeated, but the contest are sitll improved. Should save a massive amount of tokens as well. 

Call this "Canvas". From a design standpoint this is a lot of fun. I like the saying that every project is just an excuse to get more tools. This seems fitting, although then again the project is in itself a tool. It feels a lot like configuring Neovim, just on a higher level of abstraction. For example: Neovim has snippets, meaning you essentially write bits of code you commonly use into a file somewhere in your Neovim configuration along with a name for it. Then, when writing code, you can write that name and have it automatically be replaced by the respective snippet. It even has placeholders. For me it was always a lot of fun to really optimize certain (mostly small) functions, essentially building blocks/modules, and then adding them to my Neovim snippets collection. That was/is kind of my toolbox that I take with me B). 

In Factorio you have the same idea, namely Blueprints: have a small, modular component, build it to your satisfaction with your custom configurations applied, then blueprint it and reuse wherever. 

TODO Blueprint gif.

 Some example of the many ways this can be used already exist, TODO CLAUDE.md files that contain good C++ practices are an easy one. But this is not limited to "just" the coding aspect. This can be templated in many ways, for example over different programming languages, different stages of a project, or completely different tasks (i.e. research vs. development).

Also, this can probably be very easily integrated into all the existing IDEs, via a plugin system or just prompt injection (same thing TODO). An actual ideal IDE would have appropriate UI elements as well, e.g. linking the relevant parts of the Canvas document to code that is open. And for the not losing context part: I think it is **vital** to be able to make comments and ask questions inline in the document. 

TODO Tony Stark Gif.

Something interesting to think about UI wise is how to deal with these "subdiscussions" TODO unify vocabulary. Document first, meaning we have a folder with some .md structure, each locally and small enough to contain a single issue (design decision, bug, ...) that is discussed with one agent (they do share context?). New issues raised should open/create a new one. So you'd just work through all the open ones, which sounds reasonable enough. But there would need to be one way to bring these to the forefront. Maybe just some queue with blinking tabs for new ones, they all require responses until all passages are marked as RESOLVED in that document. By that I mean, these documents themselves of course have a structure, and passages in those documents should be tagged with NEW, UNRESOLVED, RESOLVED (TBD)... . Then how to integrate that again in a unified way? Have an "integrate" button that collects all new changes and goes about an iteration of their application.

^2: Gemini. Google changed it overnight *drastically*, which made a lot of people angry. Reminds us again to own our tools. TODO
