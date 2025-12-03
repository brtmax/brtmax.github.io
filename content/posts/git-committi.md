---
title: git-committi
date: 2025-11-20
summary: "A Resetti inspired insult engine in the form of a git hook."
background: "/images/git-committi/Animal-Crossing-Constellations.jpg"
draft: false
ShowToc: false
tags: [Git]
links: []
---
[![GitHub Repo](https://img.shields.io/badge/GitHub-Repo-blue?logo=github)](https://github.com/brtmax/git-committi)


<div style="
  background: var(--entry);
  padding: 20px;
  border-radius: 10px;
  margin: 25px 0;
  color: var(--content);
">
  <p>
      I created a Git hook inspired by Resetti from Animal Crossing, but he blames you for committing too many files, i.e. not having committed earlier.
</p>
</div>

<div style="
  background: var(--entry);
  padding: 20px;
  border-radius: 10px;
  margin: 25px 0;
  color: var(--content);
">
  <h3>Single-Line install</h3>

  <pre><code class="language-bash">
curl -fsSL https://raw.githubusercontent.com/brtmax/git-committi/refs/heads/master/install.sh | bash
  </code></pre>
</div>
<img src="/images/git-committi/committi.png" style="width: 80%; max-width: 1200px; display: block; margin: 0 auto;" />

<div style="
  background: var(--entry);
  padding: 20px;
  border-radius: 10px;
  margin: 25px 0;
  color: var(--content);
">
  <p>
      There's really no other point here besides to annoy the people using this. It keeps a "shame file" in which all prior offenses are writte, so he gets progressively angrier the more often your forget to commit your code.
      Also, yes git reset could be used as well, but I'd argue that forgetting to commit is semantically closer to the message Resetti was trying to teach us.
  </p>
</div>
