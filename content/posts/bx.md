---
title: bx
summary: A C++ build error extractor
date: 2026-04-08
tags: []
links: []
---
*1000 lines of output, where is my error?*

AST

I've finally had some time off and could tackle some of the project ideas that always spring up when you are oh so busy with anything else as to be unable to even start them. Most of these are tools for smaller problems I've had for a while. 

The first one is this little tool for C++ development called *bx*, short for build error extractor. Ironically written in Rust. I've always hated chasing down (or up) error lines when compiling something just so I can find out where the error actually occured. In Neovim, I've got a plugin which helps me filter through this output, but I wanted to have similar functionality in an editor "agnostic" way, so I've built a command line tool to mirror more or less exactly that: wraps around a build command, filters out and categorizes the different lines by tags, and then presents them in a nice, hierarchically structured scheme that you can of course navigate through via vim keybindings. 

It is pretty rudimentary for now, but I'm planning to add some add-ons that make it "less dumb". But it can be extended for different compilers and languages pretty easily. Here is an example using Cmake: 

TODO Gif

