---
title: bx
summary: A C++ build error extractor
date: 2026-04-08
tags: []
links: []
---
*1000 lines of output, where is my error?*

I've finally had some time off and could tackle some of the project ideas that always spring up when you are oh so busy with anything and everything as to be completely unable to even start them. Most of these are tools for smaller problems that have bothered me for a while.  

The first one is this little tool for C++ development called *bx*, short for build error extractor. Ironically, it is written in Rust. I've always hated chasing down (or up) error lines when compiling something just so I can find out where the error actually occured. My progression with this was using `:/ERROR' in Neovim, then using a plugin which helps me to sort of filter the output, but I wanted to have this precise functionality in an editor "agnostic" way (like fzf), so I've built a command line tool to mirror more or less exactly that: wraps around a build command, filters out and categorizes the different lines by tags, and then presents them in a nice, hierarchically structured scheme that you can of course navigate through via vim keybindings. By pressing "Enter", you can view more details (all the lines until another marking was found) about an error than the per default 15 lines . Ultimately, I do want to rewrite this in Zig just so I can learn Zig better, and there are many things about the terminal and IO in general that seem fun to learn about. 

<figure style="text-align: center;">
    <img src="/images/bx/bx.gif"
         alt="Simple example in C++."
         style="height: auto; width: 600;" />
</figure>

Another thing you can do is save per project information of the build commands by presetting your build command with `bx --save`. Afterwards, you can just run `bx` in this build directory. 

The `bx` command is then also independent of the actual build location, i.e. it will be executed from root for example no matter where inside of the project you run it from. 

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

