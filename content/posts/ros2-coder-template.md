---
title: ros2-coder-template
date: 2025-11-28
draft: false
pinned: false 
tags: [ros2, robotics, coder, cloud]
links: []
summary: "A Coder remote workspace template for robotics development in ROS2"
comments: true
---
I’ve been getting deeper into remote development and cloud-based workflows lately, especially since I move between several machines alot. Keeping different toolchains etc. in sync across all of them gets tedious fast. Around 1.5 years ago at work I was introduced to [Coder](https://coder.com/), and it ended up solving most of those headaches for me. Since then, I’ve been also using it from an administrative side to provision my personal, but also collaborative development environments. It helps to balance things for heavier workloads on lighter hardware. Especially in that regard, outside of work, I've been using it for my [ROS](https://docs.ros.org/en/humble/index.html#) workflows more and more. *Workspaces* can be defined by Terraform templates, and using my personal workspace template as a base I tried to create a more general ROS2 robotics development environment template. The template can be found [here](https://github.com/coder/coder/blob/main/examples/templates/community-templates.md) and on my GitHub [![GitHub Repo](https://img.shields.io/badge/GitHub-Repo-blue?logo=github)](https://github.com/coder/coder)


<figure style="text-align: center;">
<img src="/images/ros2-coder-template/coder.gif" alt="Coder Turtlesim Demo" width="700">
<figcaption>Turtlesim Demo using Coder</figcaption>
</figure>

Coder is open-source and self-hosted, and for me it’s mainly a way to provision consistent remote development environments. I work across different ROS2 projects, and since each ROS release is tied to a specific Ubuntu version, maintaining everything locally stopped making sense. For a long time I relied on Docker alone (usually osrf/ros:humble-desktop with X11 forwarding for RViz, Gazebo, Foxglove, etc.), which works fine for isolated setups but becomes unwieldy when juggling multiple projects or ROS versions. Using Coder on top of that fits much better with how I work, especially when coordinating with other developers. I've also met some of the devs from Coder at the [Open Source Summit Europe]({{< relref "posts/oss.md" >}}), and they've been very kind and seem to be a cool team. 

## The Base Image
(Doesn't have to be Docker, it's Terraform so you can choose.)

We build on top of the default [ros:humble-ros-base](https://hub.docker.com/_/ros) image, which sits on [Ubuntu 22.04.5 (Jammy)](https://github.com/osrf/docker_images/blob/20e3ba685bb353a3c00be9ba01c1b7a6823c9472/ros/humble/ubuntu/jammy/ros-base/Dockerfile). Some basic utils are then installed, as well as some packages required for {Gazebo, RViz, RQT, Lichtblick/Foxglove}.

ROS is also often used with `C++`, so we use `ccache` to speed up our builds. To do this we symlink the compilers $\rightarrow$ `ccache`, that way all our builds automatically already use `ccache` without having to modify CMake stuff or touch the Colcon settings. 


```Dockerfile
FROM ros:humble
LABEL name=docker-ros2-build version=humble

# Install system dependencies and utils
COPY build/required_packages .
RUN export DEBIAN_FRONTEND=noninteractive && \
    apt-get update && \
    apt-get upgrade -y && \
    xargs --arg-file=required_packages apt-get install -y --no-install-recommends && \
    # Setup locales
    locale-gen en_US.UTF-8 && \
    update-locale LC_ALL=en_US.UTF-8 LANG=en_US.UTF-8 && \
    # Cleanup
    apt-get clean autoclean && \
    apt-get autoremove -y && \
    rm -rf /var/lib/apt/lists/*

# Setup ccache symlinks
RUN ln -sf /usr/bin/ccache /usr/local/bin/gcc && \
    ln -sf /usr/bin/ccache /usr/local/bin/g++ && \
    ln -sf /usr/bin/ccache /usr/local/bin/cc && \
    ln -sf /usr/bin/ccache /usr/local/bin/c++ && \
    ln -sf /usr/bin/ccache /usr/local/bin/clang && \
    ln -sf /usr/bin/ccache /usr/local/bin/clang++
```

The template comes with starter ROS2 `C++` & `Python` packages. In the next step, we create our ROS2 workspace, copy and then build these packages. They contain some very basic Talker/Listener examples. 

```Dockerfile
# Copy sample ROS2 packages into image
COPY sample_packages /sample_packages

# Create ROS2 workspace
RUN mkdir -p /ws/src

# Copy sample packages into workspace
RUN cp -r /sample_packages/* /ws/src/

RUN cd /ws && rosdep update && rosdep install --from-paths src --ignore-src -y -r

# Source ROS2 environment
RUN echo "source /opt/ros/humble/setup.bash" >> /etc/bash.bashrc

# Build workspace
WORKDIR /ws
RUN /bin/bash -c "source /opt/ros/humble/setup.bash && colcon build --symlink-install"

# Cleanup
RUN rm -rf /sample_packages
```

`code-server` and `lichtblick` are both pre-bundled currently. Lichtblick is right now installed from a patched branch. 
```Dockerfile
# pre-bundle code-server
RUN CODE_SERVER_VERSION=4.106.2 && \
    mkdir -p /tmp/code-server && \
    curl -fsSL -o /tmp/code-server.tar.gz \
    https://github.com/coder/code-server/releases/download/v${CODE_SERVER_VERSION}/code-server-${CODE_SERVER_VERSION}-linux-amd64.tar.gz && \
    tar -xzf /tmp/code-server.tar.gz --strip-components=1 -C /tmp/code-server && \
    rm /tmp/code-server.tar.gz

# Clone Lichtblick repo and checkout the patch-1 branch
RUN git clone --branch feature/support-foxglove-sdk-v1 https://github.com/paulsohn/lichtblick.git /opt/lichtblick && \
    corepack enable && \
    cd /opt/lichtblick && \
    yarn install
```

## Tools
I tried to install some often used tools for robotics development with ROS. Please leave a suggestion if you have an idea for another addition to this list and I'll try and integrate it. 

### Lichtblick/Foxglove
Lichtblick is a cool tool to visualize and diagnose your robotics data. There's a variety of tools to plot all kinds of data, and it's browser based which also makes using it quicker. It's lightweight, and can be used very well to do some monitoring and create dashboards for our data.

![Lichtblick Screenshot](https://raw.githubusercontent.com/lichtblick-suite/lichtblick/develop/resources/screenshot.png)

I've had some thoughts about whether to set this (whole container) up in a monoligthic/multi-container design. Initially I wanted to bridge them, especially Lichtblick and a main ROS2 container. There's the `ros-humble-foxglove-bridge` ROS2 package which is necessary to set this up (ROS2 is DDS-based, so we need another way to publish the topics to a websocket, which this solution provides). The setup currently requires some tinkering around to make it work since the `foxglove-sdk` recently had an update which [broke compatibility](https://github.com/lichtblick-suite/lichtblick/issues/750). I've tried to work around this by trying out some patches but have not had any success so far. I'm not sure if there's a better way right now. Especially considering that the other tools that are provided also only at most have some experimental web-version and all required different adaptions to function, for now I think the best solution is to use VNC and pre-bundle them. That way it's easier to maintain in the long run.

Once I get the patch to run I'll try to make *at least* Lichtblick browser accessible too. 
Also, Lichtblick is only supported on [Chromium Browsers](https://lichtblick-suite.github.io/docs/docs/browser-support) :-(

<details>
<summary>Non-relevant Lore</summary>

There's been some changes in the original upstream, [Collabora's Foxglove](https://foxglove.dev/blog/foxglove-2-0-unifying-robotics-observability). Foxglove Studio open source has been discontinued at the end of 2024, but hasn't been maintained for quite a while before that if I'm not mistaken. BMW research then went on and created a very promising fork "Foxbox", which is now somehow called Lichtblick. I am not sure if it is still affiliated with BMW resaerch, but you can still find some comments about it online and links like [this](https://github.com/bmw-software-engineering/Foxbox) redicrect to it.  


It's sad that Collabora has pulled the plug on this, the original Foxglove was lovely to use. Apparently the business model they had didn't work out, which is understable of course. There's some more discussion on it [here](https://www.reddit.com/r/robotics/comments/1bca4en/foxglove_studio_is_no_longer_open_source/) with some replies by Foxglove employees. Lichtblick I think is great alternative and [well maintained](https://github.com/lichtblick-suite/lichtblick)!
</details>

### RViz
[RViz](https://docs.ros.org/en/rolling/Tutorials/Intermediate/RViz/RViz-User-Guide/RViz-User-Guide.html) is the "default" robotics visualization application. It's desktop native, and more fully-featured, so it can also do things like 3D visualizations for pointclouds and different robots states and such. Depending on the project, one could argue that one of {Lichtblick, RViz, RQT} is enough, although I do think they server a slightly different purpose.

<figure style="float: middle; margin: 0 0 1em 1em; width: 700px; border-radius: 8px;">
  <img src="/images/ros2-coder-template/kitcar-rviz.png" alt="RViz used to debug a robotic car." style="width: 100%; border-radius: 8px;">
  <figcaption>
      Debugging our robot car at 
      <a href="https://www.youtube.com/watch?v=P5jGj32kZxE">KITcar</a> using RViz.
    </figcaption>
</figure>

### RQT
On top of providing basic visualization, [rqt](https://wiki.ros.org/rqt) also makes it possibel to interact with the robot. 

<figure style="float: middle; margin: 0 0 1em 1em; width: 700px; border-radius: 8px;">
  <img src="/images/ros2-coder-template/rqt.png" alt="rqt example." style="width: 100%; border-radius: 8px;">
  <figcaption>
      Source: 
      <a href="https://wiki.ros.org/rqt">wiki.ros.org</a>.
    </figcaption>
</figure>

### Gazebo
While it's mainly a simulation software, [Gazebo](https://gazebosim.org/home) is really a collection of multiple open source development libraries tailored around robotics. There's really a lot of possibilities with it, and some cool projects are showcased [here](https://gazebosim.org/showcase). 

At our [universities robotics club](https://kitcar-team.de/software.html), we use it to simulate different tracks and roads for the car to drive on, and simulate it driving on those roads. This is much easier than actually having to test it on the robot itself. An example: 

<div style="display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap;">
  <figure style="text-align: center;">
    <img src="/images/ros2-coder-template/simulation_video1.gif" alt="Global view" width="350">
    <figcaption>Global view</figcaption>
  </figure>
  
  <figure style="text-align: center;">
    <img src="/images/ros2-coder-template/simulation_camera.gif" alt="Ego vehicle view" width="350">
    <figcaption>Ego vehicle view</figcaption>
  </figure>
</div>

## Coder platform
As mentioned, Coder lets us run full dev environments remotely, and enables this process to be done in a reproducable way across machines. Now I am using this almost daily at work as an end user, and at least in that regard it has removed a lot of the hassles that I've previously experienced with remote development. ROS provides enough little "tripping hazards" and a steep enough learning curve that I think using Coder could provide a real benefit here, so I also started to try it out on the administrative side outside of work on small robotics projects. 

The provisioning is done by terraform. There's the main `coder_agent` which runs the dev environment inside a container, and a `startup_script` to do the "heavy lifting" at launch. 

```hcl
resource "coder_agent" "main" {
  arch           = data.coder_provisioner.me.arch
  os             = "linux"
  startup_script = <<-EOT
    set -e
    export PATH=$PATH:/usr/bin

    # Start Foxglove WebSocket Bridge for ROS 2
    ros2 launch foxglove_bridge foxglove_bridge_launch.xml >/tmp/foxglove_bridge.log 2>&1 &

    # Start dbus and XFCE desktop
    service dbus start
    xfce4-session >/tmp/xfce.log 2>&1 &

    # Start code-server
    /tmp/code-server/bin/code-server --auth none --port 13337 >/tmp/code-server.log 2>&1 &

    # Populate home directory on first start
    if [ ! -f ~/.init_done ]; then
      cp -rT /etc/skel ~
      touch ~/.init_done
    fi
  EOT
}
```

The script launches a bridge for foxglove/lichtblick, starts `dbus` and XFCE for the KasmVNC and launches the code-server. We define some extra things like mounts, ports and then also telemetry reporting to monitor usage: 
```hcl
metadata {
  display_name = "CPU Usage"
  key          = "0_cpu_usage"
  script       = "coder stat cpu"
  interval     = 10
  timeout      = 1
}
```

Also KasmVNC is used as suggested in the [Docs](https://coder.com/docs/user-guides/workspace-access/remote-desktops#vnc), and it has worked very well for me so far. I explained it in a little more detail above, but I think for the combination of GUI apps something VNC-based that just gives a full desktop environment like XFCE is the best of all options. 

```hcl
module "kasmvnc" {
  source              = "registry.coder.com/coder/kasmvnc/coder"
  version             = "1.2.6"
  agent_id            = coder_agent.main.id
  desktop_environment = "xfce"
  subdomain           = true
}
```

<details>

<summary>main.tf</summary>

```hcl
terraform {
  required_providers {
    coder = {
      source = "coder/coder"
    }
    docker = {
      source = "kreuzwerker/docker"
    }
  }
}

locals {
  username = data.coder_workspace_owner.me.name
}

variable "docker_socket" {
  default     = ""
  description = "(Optional) Docker socket URI"
  type        = string
}

provider "docker" {
  # Defaulting to null if the variable is an empty string lets us have an optional variable without having to set our own default
  host = var.docker_socket != "" ? var.docker_socket : null
}

data "coder_provisioner" "me" {}
data "coder_workspace" "me" {}
data "coder_workspace_owner" "me" {}

resource "coder_agent" "main" {
  arch           = data.coder_provisioner.me.arch
  os             = "linux"
  startup_script = <<-EOT
    set -e

    export PATH=$PATH:/usr/bin

    # Start Foxglove WebSocket Bridge for ROS 2
    echo "Starting foxglove_bridge..."
    source /opt/ros/humble/setup.bash
    ros2 launch foxglove_bridge foxglove_bridge_launch.xml >/tmp/foxglove_bridge.log 2>&1 &

    # Start xfce desktop for Coder Desktop
    xfce4-session >/tmp/xfce.log 2>&1 &

    # Start code-server
    /tmp/code-server/bin/code-server --auth none --port 13337 >/tmp/code-server.log 2>&1 &

    # Prepare user home with default files on first start.
    if [ ! -f ~/.init_done ]; then
      cp -rT /etc/skel ~
      touch ~/.init_done
    fi

  EOT

  # These environment variables allow you to make Git commits right away after creating a
  # workspace. Note that they take precedence over configuration defined in ~/.gitconfig!
  # You can remove this block if you'd prefer to configure Git manually or using
  # dotfiles. (see docs/dotfiles.md)
  env = {
    GIT_AUTHOR_NAME     = coalesce(data.coder_workspace_owner.me.full_name, data.coder_workspace_owner.me.name)
    GIT_AUTHOR_EMAIL    = "${data.coder_workspace_owner.me.email}"
    GIT_COMMITTER_NAME  = coalesce(data.coder_workspace_owner.me.full_name, data.coder_workspace_owner.me.name)
    GIT_COMMITTER_EMAIL = "${data.coder_workspace_owner.me.email}"
  }

  # The following metadata blocks are optional. They are used to display
  # information about your workspace in the dashboard. You can remove them
  # if you don't want to display any information.
  # For basic resources, you can use the `coder stat` command.
  # If you need more control, you can write your own script.
  metadata {
    display_name = "CPU Usage"
    key          = "0_cpu_usage"
    script       = "coder stat cpu"
    interval     = 10
    timeout      = 1
  }

  metadata {
    display_name = "RAM Usage"
    key          = "1_ram_usage"
    script       = "coder stat mem"
    interval     = 10
    timeout      = 1
  }

  metadata {
    display_name = "Home Disk"
    key          = "3_home_disk"
    script       = "coder stat disk --path $${HOME}"
    interval     = 60
    timeout      = 1
  }

  metadata {
    display_name = "CPU Usage (Host)"
    key          = "4_cpu_usage_host"
    script       = "coder stat cpu --host"
    interval     = 10
    timeout      = 1
  }

  metadata {
    display_name = "Memory Usage (Host)"
    key          = "5_mem_usage_host"
    script       = "coder stat mem --host"
    interval     = 10
    timeout      = 1
  }

  metadata {
    display_name = "Load Average (Host)"
    key          = "6_load_host"
    # get load avg scaled by number of cores
    script   = <<EOT
      echo "`cat /proc/loadavg | awk '{ print $1 }'` `nproc`" | awk '{ printf "%0.2f", $1/$2 }'
    EOT
    interval = 60
    timeout  = 1
  }

  metadata {
    display_name = "Swap Usage (Host)"
    key          = "7_swap_host"
    script       = <<EOT
      free -b | awk '/^Swap/ { printf("%.1f/%.1f", $3/1024.0/1024.0/1024.0, $2/1024.0/1024.0/1024.0) }'
    EOT
    interval     = 10
    timeout      = 1
  }
}

# See https://registry.coder.com/modules/coder/code-server
module "code-server" {
  count  = data.coder_workspace.me.start_count
  source = "registry.coder.com/coder/code-server/coder"

  # This ensures that the latest non-breaking version of the module gets downloaded, you can also pin the module version to prevent breaking changes in production.
  version = "~> 1.0"

  agent_id = coder_agent.main.id
  order    = 1
}

resource "coder_app" "desktop" {
  agent_id     = coder_agent.main.id
  slug         = "desktop"
  display_name = "Desktop"
  icon         = "laptop"
}

resource "docker_volume" "home_volume" {
  name = "coder-${data.coder_workspace.me.id}-home"
  # Protect the volume from being deleted due to changes in attributes.
  lifecycle {
    ignore_changes = all
  }
  # Add labels in Docker to keep track of orphan resources.
  labels {
    label = "coder.owner"
    value = data.coder_workspace_owner.me.name
  }
  labels {
    label = "coder.owner_id"
    value = data.coder_workspace_owner.me.id
  }
  labels {
    label = "coder.workspace_id"
    value = data.coder_workspace.me.id
  }
  # This field becomes outdated if the workspace is renamed but can
  # be useful for debugging or cleaning out dangling volumes.
  labels {
    label = "coder.workspace_name_at_creation"
    value = data.coder_workspace.me.name
  }
}

# Placeholder to add links to wiki
#resource "coder_app" "coder-server-doc" {
#  agent_id     = coder_agent.main.id
#  icon         = "/emojis/1f4dd.png"
#  slug         = "getting-started"
#  url          = "https://coder.com/docs/code-server"
#  external     = true
# }

resource "docker_image" "ros2" {
  name = "coder-ros2:humble"

  build {
    context    = abspath(path.module)
    dockerfile = "${abspath(path.module)}/build/Dockerfile"
  }
}

module "kasmvnc" {
  count               = data.coder_workspace.me.start_count
  source              = "registry.coder.com/coder/kasmvnc/coder"
  version             = "1.2.6"
  agent_id            = coder_agent.main.id
  desktop_environment = "xfce"
  subdomain           = true
}

resource "docker_container" "lichtblick" {
  count = data.coder_workspace.me.start_count

  name  = "coder-${data.coder_workspace_owner.me.name}-${lower(data.coder_workspace.me.name)}-Lichtblick"
  image = "ghcr.io/lichtblick-suite/lichtblick:latest"

  volumes {
    container_path = "/home/coder"
    volume_name    = docker_volume.home_volume.name
    read_only      = false
  }

  # Lichtblick Web UI port
  ports {
    internal = 8080
    external = 8080
  }
}

resource "coder_app" "lichtblick" {
  agent_id = coder_agent.main.id
  slug     = "lichtblick"
  url      = "http://localhost:8080"
  icon     = "/icon/foxglove.png"
  external = true
}

resource "coder_app" "ros_bridge" {
  agent_id = coder_agent.main.id
  slug     = "ros-bridge"
  url      = "http://localhost:9090"
  icon     = "/icon/ros.png"
  external = true
}

resource "docker_container" "workspace" {
  count = data.coder_workspace.me.start_count

  image = docker_image.ros2.name

  name       = "coder-${data.coder_workspace_owner.me.name}-${lower(data.coder_workspace.me.name)}"
  hostname   = data.coder_workspace.me.name
  entrypoint = ["sh", "-c", coder_agent.main.init_script]
  env        = ["CODER_AGENT_TOKEN=${coder_agent.main.token}"]

  host {
    host = "host.docker.internal"
    ip   = "host-gateway"
  }

  ports {
    internal = 8765
    external = 8765
  }
  volumes {
    container_path = "/home/coder"
    volume_name    = docker_volume.home_volume.name
    read_only      = false
  }

  labels {
    label = "coder.owner"
    value = data.coder_workspace_owner.me.name
  }
  labels {
    label = "coder.owner_id"
    value = data.coder_workspace_owner.me.id
  }
  labels {
    label = "coder.workspace_id"
    value = data.coder_workspace.me.id
  }
  labels {
    label = "coder.workspace_name"
    value = data.coder_workspace.me.name
  }
}
```

</details>

### Dotfiles & useful modules
TBD

### Useful sources
- The [Coder Docs](https://coder.com/docs) and the [Community templates](https://github.com/coder/coder/blob/main/examples/templates/community-templates.md)
- The people over at the [Coder Discord Server](https://discord.gg/coder)

### To Do
Image should be made slimmer, many improvements to be done there. 
TBD
