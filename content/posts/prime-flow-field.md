---
title: "Prime Flow Field Background"
date: 2026-06-14
draft: false
hiddenInHomeList: true
tags: ["math"]
ShowToc: false
summary: "The maths behind the swirly background on this site"
---

The background on this site is a flow field computed in your browser. A
couple thousand particles drift through a vector field and leave little fading
trails. The sine wave frequencies are built from prime numbers.

It starts with a single scalar field $\psi$, a
[stream function](https://en.wikipedia.org/wiki/Stream_function) made of one wave
per prime $p \in \{2, 3, 5, 7, 11, 13\}$:

$$
\psi(x, y, t) = \sum_{p} \frac{1}{p} \,
\sin\!\big(pK\tilde{x} + \omega_p t\big) \,
\cos\!\big(pK\tilde{y} + \phi_p t\big)
$$

Here $K$ sets how big the swirls are and $\omega_p, \phi_p$ are slow drifts that
make the field breathe. The velocity the particles actually follow is the *curl*
of $\psi$, i.e. its perpendicular gradient $\mathbf{v} = \nabla^{\perp}\psi =
(\partial_y\psi, -\partial_x\psi)$. The whole point of going through $\psi$ is
that any field built this way is automatically divergence-free
($\nabla \cdot \mathbf{v} = \partial_{xy}\psi - \partial_{yx}\psi = 0$), so the
flow is [incompressible](https://en.wikipedia.org/wiki/Incompressible_flow):
nothing to flow into or out of, the particles can only go around in circles.
That's why you get clean, closed swirls instead of blobs collapsing to a point.

And the primes a trick for variety. A sum of waves repeats only at the
least common multiple of the wave periods, so these wavenumbers leave no smaller-scale repeats. The base tile is scaled past the screen. 
