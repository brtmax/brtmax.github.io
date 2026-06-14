---
title: bx
summary: A C++ build error extractor
date: 2026-04-08
draft: true
tags: []
links: []
---
*1000 lines of output, where is my error?*

I've finally had some time off and could tackle some of the project ideas that always spring up when you are oh so busy with anything and everything as to be completely unable to even start them. Most of these are tools for smaller problems that have bothered me for a while.  

The first one is this little tool for C++ development called *bx*, short for build error extractor. Ironically, it is written in Rust. I've always hated chasing down (or up) error lines when compiling something just so I can find out where the error actually occured. My progression with this was using `:/ERROR' in Neovim, then using a plugin which helps me to sort of filter the output, but I wanted to have this precise functionality in an editor "agnostic" way (sort of like fzf), so I've built a command line tool to mirror more or less exactly that: wraps around a build command, filters out and categorizes the different lines by tags, and then presents them in a nice, hierarchically structured scheme that you can of course navigate through via vim keybindings. By pressing "Enter", you can view more details (all the lines until another marking was found) about an error than the per default 15 lines . Ultimately, I do want to rewrite this in Zig just so I can learn Zig better, and there are many things about the terminal and IO in general that seem fun to learn about. 

<figure style="text-align: center;">
    <img src="/images/bx/bx.gif"
         alt="Simple example in C++."
         style="height: auto; width: 600;" />
</figure>

The `bx` command is also independent of the actual build location, i.e. it will be executed from root for example no matter where inside of the project you run it from. This works by essentially just walking up the directory tree until it finds the `.git` directory. **Git submodules** in this context are something I am still experimenting with. In most of my workflows, I'd want it to default to the actual parent directory (which it does at the moment, since submodules contain `.git` *files*, not `.git` *directories*). For now I've added a `--local-- flag` which is sticky in the sense that it only affects where the file is saved and loaded from. So in a submodule, if you want to build it independently, you'd have run `bx --local`. That's some friction I'm not as happy with right now, I'd be thankful for any suggestions. 

It is pretty rudimentary for now, but I'm planning to add some add-ons that make it "less dumb". But it can be extended for different compilers and languages pretty easily by adapting the `config.toml`
```toml
context = 15  

[[patterns]]
pattern  = "MY_TOOL: error"
severity = "error"
```

Results from the previous run can be brought up with the command `bx b`, so you don't have to re-compile. 

*Edit*: Also does Rust and Zig now!

[Link to repo](https://github.com/brtmax/bx)

