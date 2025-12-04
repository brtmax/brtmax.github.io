---
title: ros2-coder-template
date: 2025-11-28
draft: true
pinned: false 
tags: [ros2, robotics, coder, cloud]
links: []
summary: "A Coder remote workspace template for robotics development in ROS2"
---

I recently took an interest in remote development & cloud infrastructure. I am working from a lot of different machines which comes with all sorts of challenges and having to constantly reinstall different CLIs/Dev tools to actually start coding. About two years ago at work I got introduced to Coder, which solves a lot of those issues for me. 

[![GitHub Repo](https://img.shields.io/badge/GitHub-Repo-blue?logo=github)](https://github.com/coder/coder)

It's an open-source platform which allows us to provision remote dev machines so that you can, together with other contributors, work in the same workspaces.. It's a self-hosted platform and can run on your own infrastructure, and at least in my experience it makes many things a lot easier when it comes to remote development. I use it daily at work and now have also come to use it in my 
private life for [ROS2](https://ros.org/) robotic

TODO Gif like on 
https://k0rventen.github.io/posts/remote-env-with-coder/?utm_source=chatgpt.com
TODO ROS

Each ROS version is tied to a specific {Ubuntu} version, none of which I have set up locally anymore. The least-headache solution for me has always been to just use docker. The official Image `osrf/ros:humble-desktop` works very well for that. Then just run that with x11 forwarding for any {RViz, Gazebo, Foxglove} etc. needs. 

So it works with standalone Docker for a while, but gets tedious when you are working in teams and on different projects that might require differen ROS versions. 

### The Base Image

Doesnt have to be Docker, it's Terraform so you can choose. 


So this Coder workspace is already a containerized Linux environment. When 


### Lichtblick

### Troubleshooting
Must be installed first ...

**Disclaimer** I don't work for Coder and this is not an advertisement. Just been happy with the product.
