(function () {
  "use strict";

  // A stage is defined by EITHER an analytic field(nx, ny, t, p) -> [u, v],
  // OR a scalar stream function psi(nx, ny, t, p). For a psi stage the engine
  // derives the velocity as the perpendicular gradient ∇⊥ψ (see gradPerpPsi)
  // and draws a mini-map of psi, so you can see the swirls sit on its peaks/pits.
  //   nx, ny : normalized coordinates, (0,0) at the canvas centre, ~[-3, 3] across
  //   t      : elapsed time (seconds-ish), for stages that drift
  //   p      : this instance's live knob values
  const STAGES = {
    // 0 - One swirl. A single Gaussian bump in psi. Its one peak makes one swirl;
    // drag the height below zero to turn the peak into a pit and the swirl flips.
    swirl: {
      params: { height: 1, sigma: 0.7, count: 360, speed: 1.4, fade: 0.06 },
      knobs: [
        { key: "height", label: "Peak height (− = pit)", min: -1, max: 1, step: 0.05 },
        { key: "sigma", label: "Bump width", min: 0.3, max: 1.2, step: 0.05 },
        { key: "count", label: "Particles", min: 80, max: 800, step: 20 },
      ],
      // #region psi-swirl
      psi(nx, ny, t, p) {
        // one Gaussian hill, height p.height and width p.sigma
        return p.height * Math.exp(-(nx * nx + ny * ny) / (2 * p.sigma * p.sigma));
      },
      // #endregion
    },

    // 1 - A lattice of swirls (one wave): a repeating egg-carton landscape.
    follow: {
      params: { count: 500, speed: 1.4, fade: 0.06 },
      knobs: [
        { key: "count", label: "Particles", min: 80, max: 1000, step: 20 },
        { key: "speed", label: "Step size (px)", min: 0.4, max: 3, step: 0.1 },
        { key: "fade", label: "Trail fade (higher = shorter)", min: 0.02, max: 0.2, step: 0.005 },
      ],
      // #region psi-follow
      psi(nx, ny, t, p) {
        // a repeating egg-carton of hills and pits; the 1/k keeps the flow speed
        // steady as k changes (differentiating a wave multiplies it by k)
        const k = 2.2;
        return Math.sin(k * nx) * Math.cos(k * ny) / k;
      },
      // #endregion
    },

    // 2 - Stacking waves. A sum of one wave per prime; toggle them on and watch
    // the regular grid scatter as incommensurate waves interfere.
    primes: {
      zoom: 0.42,       // framed like the real background so the big swirls don't recur in view
      animatedMap: true, // the field drifts, so refresh the mini-map as it breathes
      params: { p2: true, p3: false, p5: false, p7: false, p11: false, p13: false, count: 520, speed: 1.6, fade: 0.06 },
      knobs: [
        { type: "label", label: "Waves — switch primes on" },
        { key: "p2", label: "2", type: "toggle" },
        { key: "p3", label: "3", type: "toggle" },
        { key: "p5", label: "5", type: "toggle" },
        { key: "p7", label: "7", type: "toggle" },
        { key: "p11", label: "11", type: "toggle" },
        { key: "p13", label: "13", type: "toggle" },
      ],
      // #region psi-primes
      psi(nx, ny, t, p) {
        const K = 1.15;
        const primes = [2, 3, 5, 7, 11, 13];
        let sum = 0;
        for (let k = 0; k < primes.length; k++) {
          const q = primes[k];
          if (!p["p" + q]) continue;          // this prime switched off
          // each wave drifts slowly in time; the rates aren't multiples of p, so the
          // field breathes and never freezes on a (mirror-)symmetric configuration
          const ax = q * K * nx + q * 0.7 + (0.10 + 0.03 * k) * t;
          const ay = q * K * ny + q * 1.3 + (0.08 + 0.025 * k) * t;
          sum += (1 / (q * q)) * Math.sin(ax) * Math.cos(ay);   // 1/p^2 in psi -> 1/p in the flow
        }
        return sum;
      },
      // #endregion
    },

    // 3 - Why primes. Toggle between coprime (primes) and commensurate (evens)
    // wavenumbers; sharing a factor shrinks the repeat tile onto the screen.
    tiling: {
      animatedMap: true,
      params: { commensurate: false, count: 1000, speed: 2.8, fade: 0.045 },
      knobs: [
        { type: "label", label: "Wavenumbers" },
        { key: "commensurate", label: "even numbers {2,4,6,…} instead of primes", type: "toggle" },
      ],
      // #region psi-tiling
      psi(nx, ny, t, p) {
        const K = 1.0;
        const set = p.commensurate ? [2, 4, 6, 8, 10, 12] : [2, 3, 5, 7, 11, 13];
        let sum = 0;
        for (let k = 0; k < set.length; k++) {
          const q = set[k];
          const ax = q * K * nx + q * 0.7 + (0.10 + 0.03 * k) * t;
          const ay = q * K * ny + q * 1.3 + (0.08 + 0.025 * k) * t;
          sum += (1 / (q * q)) * Math.sin(ax) * Math.cos(ay);
        }
        return sum;
      },
      // #endregion
      // the field repeats at 2π / (gcd of the wavenumber multipliers · K)
      tileNorm(p) {
        const K = 1.0;
        const set = p.commensurate ? [2, 4, 6, 8, 10, 12] : [2, 3, 5, 7, 11, 13];
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        return 2 * Math.PI / (set.reduce(gcd) * K);
      },
    },
  };

  const PALETTES = {
    dark: {
      colors: ["#e84a3b", "#f0892b", "#f3c14a", "#2fae8f", "#37b6c9", "#7bd389"],
      baseAlpha: 0.55, composite: "lighter",
      map: { mid: [38, 39, 43], pos: [232, 138, 43], neg: [55, 182, 201] },
    },
    light: {
      colors: ["#b3382b", "#c2691a", "#b8902a", "#1d7a63", "#1f7f93", "#3f8f4f"],
      baseAlpha: 0.32, composite: "source-over",
      map: { mid: [238, 238, 234], pos: [178, 90, 26], neg: [31, 127, 147] },
    },
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isDark = () => document.documentElement.dataset.theme === "dark";
  const cssVar = (name, fallback) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  const panelBg = () => cssVar("--entry", isDark() ? "#2e2e33" : "#f4f4f4");

  class FlowDemo {
    constructor(fig) {
      const stage = STAGES[fig.getAttribute("data-stage")];
      if (!stage) { console.error("flow-demo: unknown stage", fig.dataset.stage); return; }

      this.fig = fig;
      this.stage = stage;
      this.canvas = fig.querySelector("canvas");
      this.ctx = this.canvas.getContext("2d");
      this.controlsEl = fig.querySelector(".flow-demo-controls");

      this.p = { ...stage.params };        // live params, per instance
      this.particles = [];
      this.time = 40;   // start mid-drift, so time-varying fields never show their t=0 symmetry
      this.running = false;
      this.lastFrame = 0;
      this.MIN_DT = 1000 / 30;             // ~30fps throttle

      if (stage.psi) this.buildMap();      // psi stages get a landscape mini-map
      this.buildControls();
      this.readTheme();
      this.resize();

      new ResizeObserver(() => this.resize()).observe(this.canvas);

      new IntersectionObserver((entries) => {
        entries.forEach((e) => (e.isIntersecting ? this.start() : this.stop()));
      }, { threshold: 0.05 }).observe(fig);

      const toggle = document.getElementById("theme-toggle");
      if (toggle) toggle.addEventListener("click", () =>
        setTimeout(() => { this.readTheme(); this.paintBackdrop(1); this.renderMap(); }, 0));
    }

    buildMap() {
      const wrap = document.createElement("div");
      wrap.className = "flow-map";
      this.mapCanvas = document.createElement("canvas");
      this.mapCanvas.width = 128; this.mapCanvas.height = 72;   // low-res, CSS upscales
      this.mapCtx = this.mapCanvas.getContext("2d");
      const label = document.createElement("span");
      label.className = "flow-map-label";
      label.textContent = "ψ";
      wrap.append(this.mapCanvas, label);
      this.fig.insertBefore(wrap, this.controlsEl);
    }

    buildControls() {
      for (const kn of this.stage.knobs) {
        if (kn.type === "label") this.addCaption(kn.label);
        else if (kn.type === "toggle") this.addToggle(kn);
        else this.addSlider(kn);
      }
    }

    addCaption(text) {
      const el = document.createElement("span");
      el.className = "flow-caption";
      el.textContent = text;
      this.controlsEl.appendChild(el);
    }

    addToggle(kn) {
      const wrap = document.createElement("label");
      wrap.className = "flow-toggle";
      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = !!this.p[kn.key];
      input.addEventListener("change", () => {
        this.p[kn.key] = input.checked;
        this.renderMap();
      });
      const span = document.createElement("span");
      span.textContent = kn.label;
      wrap.append(input, span);
      this.controlsEl.appendChild(wrap);
    }

    addSlider(kn) {
      const row = document.createElement("label");
      row.className = "flow-knob";
      const head = document.createElement("span");
      head.className = "flow-knob-head";
      head.innerHTML = `<span>${kn.label}</span><span class="flow-knob-val"></span>`;
      const val = head.querySelector(".flow-knob-val");
      const input = document.createElement("input");
      input.type = "range";
      input.min = kn.min; input.max = kn.max; input.step = kn.step;
      input.value = this.p[kn.key];
      const show = () => (val.textContent = String(+input.value));
      show();
      input.addEventListener("input", () => {
        this.p[kn.key] = +input.value;
        show();
        if (kn.key === "count") this.makeParticles();
        this.renderMap();
      });
      row.append(head, input);
      this.controlsEl.appendChild(row);
    }

    readTheme() {
      this.palette = isDark() ? PALETTES.dark : PALETTES.light;
      this.bg = panelBg();
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      if (w === this.W && h === this.H) return;
      this.W = w; this.H = h;
      // #region dpr-cap
      this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);   // cap the pixel ratio
      this.canvas.width = w * this.dpr;
      this.canvas.height = h * this.dpr;
      // #endregion
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.cx = w / 2; this.cy = h / 2;
      this.scale = Math.min(w, h) * (this.stage.zoom ?? 0.3);   // how much of the field fits on screen
      this.paintBackdrop(1);
      this.makeParticles();
      this.renderMap();
      if (reduceMotion.matches) this.renderStatic();
    }

    // #region spawn
    spawn(pt) {
      pt.x = Math.random() * this.W;                 // a random spot on the canvas
      pt.y = Math.random() * this.H;
      pt.life = 60 + Math.random() * 180;            // random lifetime (~2–8s at 30fps)
      pt.age = Math.random() * pt.life;              // random starting age → all out of sync
      pt.color = this.palette.colors[(Math.random() * this.palette.colors.length) | 0];
    }
    // #endregion

    makeParticles() {
      const n = Math.round(this.p.count);
      this.particles = Array.from({ length: n }, () => { const pt = {}; this.spawn(pt); return pt; });
    }

    // velocity = perpendicular gradient of psi:  ∇⊥ψ = (∂ψ/∂ỹ, −∂ψ/∂x̃),
    // estimated with central differences so the code mirrors the maths directly.
    // #region grad-perp
    gradPerpPsi(nx, ny) {
      const e = 0.008, t = this.time, p = this.p, psi = this.stage.psi;
      const dPsi_dx = (psi(nx + e, ny, t, p) - psi(nx - e, ny, t, p)) / (2 * e);
      const dPsi_dy = (psi(nx, ny + e, t, p) - psi(nx, ny - e, t, p)) / (2 * e);
      return [dPsi_dy, -dPsi_dx];
    }
    // #endregion

    velocity(nx, ny) {
      return this.stage.psi ? this.gradPerpPsi(nx, ny)
                            : this.stage.field(nx, ny, this.time, this.p);
    }

    paintBackdrop(alpha) {
      const c = this.ctx;
      c.globalCompositeOperation = "source-over";
      c.globalAlpha = alpha;
      c.fillStyle = this.bg;
      c.fillRect(0, 0, this.W, this.H);
      c.globalAlpha = 1;
    }

    // draw psi as a heightmap thumbnail of the same region the flow covers,
    // so a peak in the map sits directly above its swirl in the main canvas
    renderMap() {
      if (!this.mapCtx) return;
      const gw = this.mapCanvas.width, gh = this.mapCanvas.height;
      const psi = this.stage.psi, t = this.time, p = this.p;
      const vals = new Float32Array(gw * gh);
      let maxAbs = 1e-6;
      for (let j = 0; j < gh; j++) {
        for (let i = 0; i < gw; i++) {
          const nx = (((i + 0.5) / gw) * this.W - this.cx) / this.scale;
          const ny = (((j + 0.5) / gh) * this.H - this.cy) / this.scale;
          const val = psi(nx, ny, t, p);
          vals[j * gw + i] = val;
          if (Math.abs(val) > maxAbs) maxAbs = Math.abs(val);
        }
      }
      const mp = this.palette.map;
      const img = this.mapCtx.createImageData(gw, gh);
      const d = img.data;
      for (let k = 0; k < vals.length; k++) {
        const n = Math.max(-1, Math.min(1, vals[k] / maxAbs));
        const tgt = n >= 0 ? mp.pos : mp.neg;
        const f = Math.abs(n), o = k * 4;
        d[o]     = mp.mid[0] + (tgt[0] - mp.mid[0]) * f;
        d[o + 1] = mp.mid[1] + (tgt[1] - mp.mid[1]) * f;
        d[o + 2] = mp.mid[2] + (tgt[2] - mp.mid[2]) * f;
        d[o + 3] = 255;
      }
      this.mapCtx.putImageData(img, 0, 0);
      if (this.stage.tileNorm) this.drawTileLines(gw, gh);
    }

    // draw the repeat-tile boundaries; lines only appear when a tile fits inside
    // the view, i.e. when the wavenumbers share a factor (the grid tiles)
    drawTileLines(gw, gh) {
      const tn = this.stage.tileNorm(this.p);
      const twPx = tn * gw * this.scale / this.W;
      const thPx = tn * gh * this.scale / this.H;
      const c = this.mapCtx;
      const xs = [], ys = [];
      for (let x = twPx; x < gw - 0.5; x += twPx) xs.push(x);
      for (let y = thPx; y < gh - 0.5; y += thPx) ys.push(y);
      const strokeAll = (style, width) => {
        c.strokeStyle = style; c.lineWidth = width;
        for (const x of xs) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, gh); c.stroke(); }
        for (const y of ys) { c.beginPath(); c.moveTo(0, y); c.lineTo(gw, y); c.stroke(); }
      };
      c.save();
      strokeAll("rgba(0,0,0,0.55)", 2.4);        // dark halo so lines read on bright peaks
      strokeAll("rgba(255,255,255,0.95)", 1);
      c.restore();
    }

    drawFrame() {
      const c = this.ctx, pal = this.palette, p = this.p;
      this.paintBackdrop(p.fade ?? 0.06);          // fade old trails toward bg
      c.globalCompositeOperation = pal.composite;
      c.lineWidth = 1.1;
      c.lineCap = "round";
      const step = p.speed ?? 1.4;
      // #region draw-loop
      for (const pt of this.particles) {
        const nx = (pt.x - this.cx) / this.scale;
        const ny = (pt.y - this.cy) / this.scale;
        const [u, v] = this.velocity(nx, ny);                    // sample the arrow here
        const sp = Math.sqrt(u * u + v * v);                     // speed → brightness
        const xx = pt.x + u * step, yy = pt.y + v * step;        // step along it
        const edge = Math.min(pt.age, pt.life - pt.age) / 16;    // fade in at birth, out at death
        c.globalAlpha = pal.baseAlpha * (0.35 + 0.65 * Math.min(sp, 1)) * Math.min(1, edge);
        c.strokeStyle = pt.color;
        c.beginPath(); c.moveTo(pt.x, pt.y); c.lineTo(xx, yy); c.stroke();  // the trail segment
        pt.x = xx; pt.y = yy; pt.age++;
        if (pt.age >= pt.life || xx < -10 || xx > this.W + 10 || yy < -10 || yy > this.H + 10)
          this.spawn(pt);                                        // reborn when spent or off-screen
      }
      // #endregion
      c.globalAlpha = 1;
    }

    // one rich still frame for reduced-motion users
    renderStatic() {
      this.paintBackdrop(1);
      const c = this.ctx, pal = this.palette, p = this.p;
      c.globalCompositeOperation = pal.composite; c.lineWidth = 1.1; c.lineCap = "round";
      const step = p.speed ?? 1.4;
      for (const pt of this.particles) {
        let x = pt.x, y = pt.y;
        for (let s = 0; s < 80; s++) {
          const [u, v] = this.velocity((x - this.cx) / this.scale, (y - this.cy) / this.scale);
          const xx = x + u * step, yy = y + v * step;
          c.globalAlpha = pal.baseAlpha * 0.5;
          c.strokeStyle = pt.color;
          c.beginPath(); c.moveTo(x, y); c.lineTo(xx, yy); c.stroke();
          x = xx; y = yy;
          if (x < 0 || x > this.W || y < 0 || y > this.H) break;
        }
      }
      c.globalAlpha = 1;
    }

    // #region throttle
    loop = (now) => {
      if (!this.running) return;
      requestAnimationFrame(this.loop);      
      if (now - this.lastFrame < this.MIN_DT) return;
      this.lastFrame = now;
      this.drawFrame();
      this.time += 0.016;
      if (this.stage.animatedMap && (this._mapTick = (this._mapTick | 0) + 1) % 15 === 0)
        this.renderMap();
    };
    // #endregion

    start() {
      if (reduceMotion.matches) { this.renderStatic(); return; }
      if (this.running) return;
      this.running = true;
      requestAnimationFrame(this.loop);
    }

    stop() { this.running = false; }
  }

  const CSS = `
.flow-demo{position:relative;margin:1.6rem 0;border:1px solid var(--border,#ccc);border-radius:10px;overflow:hidden;background:var(--entry,#f4f4f4)}
.flow-demo > canvas{display:block;width:100%;aspect-ratio:16/9;background:var(--entry,#f4f4f4)}
.flow-map{position:absolute;top:10px;right:10px;width:32%;max-width:220px;aspect-ratio:16/9;border:1px solid var(--border,#666);border-radius:6px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.28)}
.flow-map canvas{display:block;width:100%;height:100%}
.flow-map-label{position:absolute;left:6px;top:2px;font-size:.72rem;font-style:italic;color:#fff;opacity:.85;text-shadow:0 1px 2px rgba(0,0,0,.6)}
.flow-demo-controls{display:flex;flex-wrap:wrap;gap:.9rem 1.4rem;padding:.85rem 1rem;border-top:1px solid var(--border,#ddd)}
.flow-knob{flex:1 1 160px;display:flex;flex-direction:column;gap:.35rem;font-size:.8rem;color:var(--secondary,#777)}
.flow-knob-head{display:flex;justify-content:space-between;gap:1rem}
.flow-knob-val{font-variant-numeric:tabular-nums;color:var(--primary,#222)}
.flow-knob input[type=range]{width:100%;accent-color:var(--primary,#3a7)}
.flow-caption{flex:1 1 100%;font-size:.7rem;text-transform:uppercase;letter-spacing:.05em;color:var(--secondary,#777);margin-bottom:-.35rem}
.flow-toggle{display:inline-flex;align-items:center;gap:.35rem;font-size:.85rem;color:var(--primary,#222);cursor:pointer;user-select:none}
.flow-toggle input{accent-color:var(--primary,#3a7);margin:0}`;

  function init() {
    if (!document.getElementById("flow-demos-css")) {
      const style = document.createElement("style");
      style.id = "flow-demos-css";
      style.textContent = CSS;
      document.head.appendChild(style);
    }
    document.querySelectorAll(".flow-demo").forEach((fig) => new FlowDemo(fig));
  }

  if (document.readyState !== "loading") init();
  else document.addEventListener("DOMContentLoaded", init);
})();
