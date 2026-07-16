/*
 * surface3d.js — a small, dependency-free 3-D view of the stream-function
 * landscape ψ, rendered as a shaded wireframe you can drag to orbit. One bead
 * flows along the surface; because the flow follows contours it circles a hill
 * at constant height, and its shadow on the floor traces the 2-D swirl.
 *
 * Same vanilla-canvas approach as background.js / flow-demos.js: capped DPR,
 * ~30fps throttle, theme-aware colours, animates only while scrolled into view.
 */
(function () {
  "use strict";

  // a little landscape: several hills and pits, so a contour has to weave
  // between features instead of just circling one bump
  const BUMPS = [
    [1.2, 0.5, 1.0, 0.85],
    [-1.4, 0.8, -0.85, 0.95],
    [-0.3, -1.5, 0.9, 0.9],
    [1.7, -1.2, -0.7, 0.8],
    [-1.9, -0.7, 0.75, 0.9],
  ];
  function psi(x, y) {
    let s = 0;
    for (const [cx, cy, a, sg] of BUMPS) s += a * Math.exp(-(((x - cx) ** 2) + ((y - cy) ** 2)) / (2 * sg * sg));
    return s;
  }
  // velocity = perpendicular gradient of ψ (numerical), as in the flow demos
  function flow(x, y) {
    const e = 0.01;
    const dx = (psi(x + e, y) - psi(x - e, y)) / (2 * e);
    const dy = (psi(x, y + e) - psi(x, y - e)) / (2 * e);
    return [dy, -dx];
  }

  const DOM = 3.2;   // domain half-width
  const N = 30;      // mesh resolution
  const HZ = 1.2;    // height exaggeration

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isDark = () => document.documentElement.dataset.theme === "dark";
  const cssVar = (n, f) => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || f;

  class Surface3D {
    constructor(fig) {
      this.canvas = fig.querySelector("canvas");
      this.ctx = this.canvas.getContext("2d");
      this.theta = -0.7;      // yaw (spin)
      this.phi = 1.0;         // pitch (elevation), ~57°
      this.running = false;
      this.dragging = false;
      this.lastFrame = 0;
      this.MIN_DT = 1000 / 30;

      this.buildMesh();
      this.resetParticle();
      this.readTheme();
      this.resize();

      new ResizeObserver(() => this.resize()).observe(this.canvas);
      new IntersectionObserver(
        (es) => es.forEach((e) => (e.isIntersecting ? this.start() : this.stop())),
        { threshold: 0.05 }
      ).observe(fig);

      this.attachDrag();
      const toggle = document.getElementById("theme-toggle");
      if (toggle) toggle.addEventListener("click", () => setTimeout(() => { this.readTheme(); this.draw(); }, 0));
    }

    buildMesh() {
      this.pts = [];
      let zmin = Infinity, zmax = -Infinity;
      for (let j = 0; j <= N; j++) {
        const row = [];
        for (let i = 0; i <= N; i++) {
          const x = -DOM + (2 * DOM) * i / N;
          const y = -DOM + (2 * DOM) * j / N;
          const z = psi(x, y) * HZ;
          if (z < zmin) zmin = z; if (z > zmax) zmax = z;
          row.push({ x, y, z });
        }
        this.pts.push(row);
      }
      this.zAbs = Math.max(zmax, -zmin, 1e-6);
    }

    resetParticle() {
      this.pw = { x: 0.35, y: 0.55 };   // mid-terrain, so the contour weaves
      this.trail = [];
    }

    readTheme() {
      const d = isDark();
      this.col = {
        pos: d ? [232, 138, 43] : [178, 90, 26],
        neg: d ? [55, 182, 201] : [31, 127, 147],
        mid: d ? [44, 46, 51] : [231, 231, 227],
        line: d ? "rgba(255,255,255,0.13)" : "rgba(0,0,0,0.15)",
        bead: d ? "#ffd24a" : "#c24a1a",
        shadow: d ? "rgba(0,0,0,0.42)" : "rgba(0,0,0,0.2)",
      };
      this.bg = cssVar("--entry", d ? "#2e2e33" : "#f4f4f4");
    }

    resize() {
      const r = this.canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
      if (w === this.W && h === this.H) return;
      this.W = w; this.H = h;
      this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      this.canvas.width = w * this.dpr; this.canvas.height = h * this.dpr;
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.cx = w / 2; this.cy = h * 0.58;
      this.scale = Math.min(w, h) * 0.26;
      this.draw();
    }

    // yaw about the vertical, then pitch to an elevation; orthographic
    project(x, y, z) {
      const ct = Math.cos(this.theta), st = Math.sin(this.theta);
      const x1 = x * ct - y * st;
      const y1 = x * st + y * ct;
      const cf = Math.cos(this.phi), sf = Math.sin(this.phi);
      const up = y1 * cf + z * sf;         // screen-vertical
      const depth = -y1 * sf + z * cf;     // larger = nearer (painter's)
      return { sx: this.cx + x1 * this.scale, sy: this.cy - up * this.scale, depth };
    }

    colorFor(z) {
      let t = z / this.zAbs; t = t > 1 ? 1 : t < -1 ? -1 : t;
      const m = this.col.mid, tg = t >= 0 ? this.col.pos : this.col.neg, f = Math.abs(t);
      return `rgb(${(m[0] + (tg[0] - m[0]) * f) | 0},${(m[1] + (tg[1] - m[1]) * f) | 0},${(m[2] + (tg[2] - m[2]) * f) | 0})`;
    }

    draw() {
      const c = this.ctx;
      c.globalCompositeOperation = "source-over";
      c.fillStyle = this.bg; c.fillRect(0, 0, this.W, this.H);

      const P = this.pts, pr = [];
      for (let j = 0; j <= N; j++) { const row = []; for (let i = 0; i <= N; i++) { const p = P[j][i]; row.push(this.project(p.x, p.y, p.z)); } pr.push(row); }

      const quads = [];
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const a = pr[j][i], b = pr[j][i + 1], d = pr[j + 1][i + 1], e = pr[j + 1][i];
        quads.push({ a, b, d, e, depth: (a.depth + b.depth + d.depth + e.depth) / 4, z: (P[j][i].z + P[j][i + 1].z + P[j + 1][i + 1].z + P[j + 1][i].z) / 4 });
      }
      quads.sort((p, q) => p.depth - q.depth);   // far → near

      c.lineJoin = "round";
      for (const q of quads) {
        c.beginPath();
        c.moveTo(q.a.sx, q.a.sy); c.lineTo(q.b.sx, q.b.sy); c.lineTo(q.d.sx, q.d.sy); c.lineTo(q.e.sx, q.e.sy); c.closePath();
        c.fillStyle = this.colorFor(q.z); c.fill();
        c.strokeStyle = this.col.line; c.lineWidth = 0.6; c.stroke();
      }

      this.drawParticle(c);
    }

    drawParticle(c) {
      const T = this.trail;
      c.lineCap = "round";
      // shadow trail on the floor (the 2-D swirl seen from above)
      c.lineWidth = 1.4;
      for (let k = 1; k < T.length; k++) {
        const p0 = this.project(T[k - 1].x, T[k - 1].y, 0), p1 = this.project(T[k].x, T[k].y, 0);
        c.globalAlpha = 0.3 * (k / T.length); c.strokeStyle = this.col.shadow;
        c.beginPath(); c.moveTo(p0.sx, p0.sy); c.lineTo(p1.sx, p1.sy); c.stroke();
      }
      // trail on the surface (the contour loop, at constant height)
      c.lineWidth = 2;
      for (let k = 1; k < T.length; k++) {
        const p0 = this.project(T[k - 1].x, T[k - 1].y, psi(T[k - 1].x, T[k - 1].y) * HZ);
        const p1 = this.project(T[k].x, T[k].y, psi(T[k].x, T[k].y) * HZ);
        c.globalAlpha = 0.85 * (k / T.length); c.strokeStyle = this.col.bead;
        c.beginPath(); c.moveTo(p0.sx, p0.sy); c.lineTo(p1.sx, p1.sy); c.stroke();
      }
      c.globalAlpha = 1;
      const top = this.project(this.pw.x, this.pw.y, psi(this.pw.x, this.pw.y) * HZ);
      const gnd = this.project(this.pw.x, this.pw.y, 0);
      c.setLineDash([2, 3]); c.strokeStyle = this.col.shadow; c.lineWidth = 1;
      c.beginPath(); c.moveTo(top.sx, top.sy); c.lineTo(gnd.sx, gnd.sy); c.stroke(); c.setLineDash([]);
      c.fillStyle = this.col.shadow; c.beginPath(); c.arc(gnd.sx, gnd.sy, 2.5, 0, 7); c.fill();
      c.fillStyle = this.col.bead; c.beginPath(); c.arc(top.sx, top.sy, 4.5, 0, 7); c.fill();
      c.strokeStyle = "rgba(255,255,255,0.85)"; c.lineWidth = 1; c.stroke();
    }

    stepParticle() {
      const s = 0.05;   // midpoint (RK2) step keeps it on the contour
      const [u1, v1] = flow(this.pw.x, this.pw.y);
      const [u2, v2] = flow(this.pw.x + u1 * s * 0.5, this.pw.y + v1 * s * 0.5);
      this.pw.x += u2 * s; this.pw.y += v2 * s;
      this.trail.push({ x: this.pw.x, y: this.pw.y });
      if (this.trail.length > 300) this.trail.shift();
      if (Math.abs(this.pw.x) > DOM || Math.abs(this.pw.y) > DOM) this.resetParticle();
    }

    loop = (now) => {
      if (!this.running) return;
      requestAnimationFrame(this.loop);
      if (now - this.lastFrame < this.MIN_DT) return;
      this.lastFrame = now;
      if (!this.dragging) this.theta += 0.004;   // idle spin
      this.stepParticle();
      this.draw();
    };

    start() {
      if (reduceMotion.matches) { for (let k = 0; k < 160; k++) this.stepParticle(); this.draw(); return; }
      if (this.running) return;
      this.running = true;
      requestAnimationFrame(this.loop);
    }

    stop() { this.running = false; }

    attachDrag() {
      const el = this.canvas;
      let px = 0, py = 0;
      el.addEventListener("pointerdown", (e) => { this.dragging = true; px = e.clientX; py = e.clientY; try { el.setPointerCapture(e.pointerId); } catch (_) {} });
      el.addEventListener("pointermove", (e) => {
        if (!this.dragging) return;
        this.theta += (e.clientX - px) * 0.01;
        this.phi = Math.max(0.35, Math.min(1.45, this.phi - (e.clientY - py) * 0.008));
        px = e.clientX; py = e.clientY;
        if (!this.running) this.draw();
      });
      const end = () => { this.dragging = false; };
      el.addEventListener("pointerup", end);
      el.addEventListener("pointercancel", end);
    }
  }

  const CSS = `
.surface-demo{position:relative;margin:1.6rem 0;border:1px solid var(--border,#ccc);border-radius:10px;overflow:hidden;background:var(--entry,#f4f4f4)}
.surface-demo > canvas{display:block;width:100%;aspect-ratio:16/10;cursor:grab;touch-action:none}
.surface-demo > canvas:active{cursor:grabbing}
.surface-demo-hint{position:absolute;right:10px;bottom:8px;font-size:.72rem;color:var(--secondary,#888);opacity:.75;pointer-events:none}`;

  function init() {
    if (!document.getElementById("surface3d-css")) {
      const s = document.createElement("style"); s.id = "surface3d-css"; s.textContent = CSS; document.head.appendChild(s);
    }
    document.querySelectorAll(".surface-demo").forEach((fig) => { fig.__demo = new Surface3D(fig); });
  }
  if (document.readyState !== "loading") init();
  else document.addEventListener("DOMContentLoaded", init);
})();
