/*
 * Prime flow field — animated background.
 *
 * Particles are advected through an incompressible 2-D vector field obtained as
 * the curl of a stream function psi, which is a superposition of sine waves
 * whose wavenumbers are the primes {2,3,5,7,11,13}:
 *
 *   psi(x,y,t) = sum_p (1/p) * sin(pK*x~ + wx_p*t) * cos(pK*y~ + wy_p*t)
 *   v = curl(psi) = ( dpsi/dy , -dpsi/dx )   (divergence-free => clean vortices)
 *
 * Working it out, the field a particle rides on is:
 *   u = -sum_p (1/p) sin(pK x~) sin(pK y~)
 *   v = -sum_p (1/p) cos(pK x~) cos(pK y~)
 *
 * Why primes: a sum of waves only repeats at the LCM of the wave periods.
 * Coprime (prime) wavenumbers share no common factor, so the LCM is huge and
 * the field is effectively quasiperiodic — it never visibly tiles.
 */
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("bgCanvas");
  if (!canvas) return console.error("bgCanvas not found");
  const ctx = canvas.getContext("2d");
  if (!ctx) return console.error("2d context unavailable");

  // ---- tweakables -------------------------------------------------------
  const CONFIG = {
    primes: [2, 3, 5, 7, 11, 13],
    K: 1.15,            // base wavenumber (more => more, smaller swirls)
    speed: 1.4,         // particle step size (px-ish per frame)
    timeStep: 0.004,    // how fast the field itself morphs
    density: 7000,      // 1 particle per N css-px^2 (smaller => more particles)
    maxParticles: 2800,
    minLife: 60,
    maxLife: 240,
    palettes: {
      // bright jewel tones, drawn additively over near-black
      dark: {
        colors: ["#e84a3b", "#f0892b", "#f3c14a", "#2fae8f",
                 "#37b6c9", "#7bd389", "#e8e6df"],
        weights: [5, 4, 3, 5, 4, 3, 1],
        baseAlpha: 0.55, lineWidth: 1.2, fade: 0.055, composite: "lighter",
      },
      // deeper saturated tones, drawn normally over light paper (subtle)
      light: {
        colors: ["#b3382b", "#c2691a", "#b8902a", "#1d7a63",
                 "#1f7f93", "#3f8f4f", "#6a6a60"],
        weights: [5, 4, 3, 5, 4, 3, 1],
        baseAlpha: 0.30, lineWidth: 1.0, fade: 0.050, composite: "source-over",
      },
    },
    maxSpeed: 1.8,      // for brightness normalisation
  };

  // ---- theme awareness --------------------------------------------------
  let theme, palette, bg, dpr, W, H, cx, cy, scale;

  function rootBg() {
    const v = getComputedStyle(document.documentElement)
      .getPropertyValue("--theme").trim();
    return v || (isDark() ? "rgb(29,30,32)" : "rgb(255,255,255)");
  }
  function isDark() {
    return document.documentElement.dataset.theme === "dark";
  }
  function readTheme() {
    theme = isDark() ? "dark" : "light";
    palette = CONFIG.palettes[theme];
    bg = rootBg();
    paintBackdrop(1); // full repaint so the new theme colour takes over
  }

  // weighted colour pool, expanded once per theme read
  function pickColor() {
    return weightedPool[(Math.random() * weightedPool.length) | 0];
  }
  let weightedPool = [];
  function buildPool() {
    weightedPool = [];
    palette.colors.forEach((c, i) => {
      const n = palette.weights[i] || 1;
      for (let k = 0; k < n; k++) weightedPool.push(c);
    });
  }

  // ---- field ------------------------------------------------------------
  const P = CONFIG.primes;
  const driftX = P.map((p, k) => 0.18 + 0.05 * k);
  const driftY = P.map((p, k) => 0.13 + 0.045 * k);
  const phaseX = P.map((p) => p * 0.7);
  const phaseY = P.map((p) => p * 1.3);

  function field(x, y, t, out) {
    const nx = (x - cx) / scale;
    const ny = (y - cy) / scale;
    let u = 0, v = 0;
    for (let k = 0; k < P.length; k++) {
      const p = P[k];
      const ax = p * CONFIG.K * nx + driftX[k] * t + phaseX[k];
      const ay = p * CONFIG.K * ny + driftY[k] * t + phaseY[k];
      const w = 1 / p;
      u -= w * Math.sin(ax) * Math.sin(ay);
      v -= w * Math.cos(ax) * Math.cos(ay);
    }
    out.x = u;
    out.y = v;
  }

  // ---- particles --------------------------------------------------------
  let particles = [];
  function spawn(pt) {
    pt.x = Math.random() * W;
    pt.y = Math.random() * H;
    pt.life = CONFIG.minLife + Math.random() * (CONFIG.maxLife - CONFIG.minLife);
    pt.age = Math.random() * pt.life; // desync respawns
    pt.color = pickColor();
  }
  function makeParticles() {
    const n = Math.min(CONFIG.maxParticles,
      Math.max(400, Math.round((W * H) / CONFIG.density)));
    particles = new Array(n);
    for (let i = 0; i < n; i++) {
      particles[i] = {};
      spawn(particles[i]);
    }
  }

  // ---- canvas / sizing --------------------------------------------------
  function paintBackdrop(alpha) {
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = alpha;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 1;
  }

  function resize() {
    // Cap DPR: a soft, blurry trail field doesn't need retina pixels, and the
    // full-screen fade fill + rasterisation cost scales with dpr^2.
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx = W / 2;
    cy = H / 2;
    scale = Math.min(W, H) * 0.42;
    paintBackdrop(1);
    makeParticles();
  }

  // ---- animation --------------------------------------------------------
  const v = { x: 0, y: 0 };
  let time = 0;
  let running = false;

  function step() {
    paintBackdrop(palette.fade);            // fade old trails toward bg
    ctx.globalCompositeOperation = palette.composite;
    ctx.lineWidth = palette.lineWidth;
    ctx.lineCap = "round";

    for (let i = 0; i < particles.length; i++) {
      const pt = particles[i];
      field(pt.x, pt.y, time, v);
      const sp = Math.hypot(v.x, v.y);
      const nx = pt.x + v.x * CONFIG.speed;
      const ny = pt.y + v.y * CONFIG.speed;

      const fade = Math.min(pt.age, pt.life - pt.age) / 18; // soft in/out
      const spN = Math.min(sp / CONFIG.maxSpeed, 1);
      ctx.globalAlpha = palette.baseAlpha * (0.35 + 0.65 * spN) *
        Math.min(1, fade);
      ctx.strokeStyle = pt.color;
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.lineTo(nx, ny);
      ctx.stroke();

      pt.x = nx;
      pt.y = ny;
      pt.age++;
      if (pt.age >= pt.life || nx < -20 || nx > W + 20 ||
          ny < -20 || ny > H + 20) {
        spawn(pt);
      }
    }
    ctx.globalAlpha = 1;
    time += CONFIG.timeStep;
  }

  // Throttle to ~30fps: the field morphs slowly, so native refresh (often
  // 120Hz) just burns cycles. rAF stays armed every frame but does real work
  // at most once per MIN_DT.
  let lastFrame = 0;
  const MIN_DT = 1000 / 30;
  function loop(now) {
    if (!running) return;
    requestAnimationFrame(loop);
    if (now - lastFrame < MIN_DT) return;
    lastFrame = now;
    step();
  }

  // render a single rich frame (used for reduced-motion / no animation)
  function renderStatic() {
    paintBackdrop(1);
    ctx.globalCompositeOperation = palette.composite;
    ctx.lineWidth = palette.lineWidth;
    ctx.lineCap = "round";
    const trail = { x: 0, y: 0 };
    for (let i = 0; i < particles.length; i++) {
      let { x, y } = particles[i];
      const color = particles[i].color;
      for (let s = 0; s < 90; s++) {
        field(x, y, 0, trail);
        const sp = Math.hypot(trail.x, trail.y);
        const nx = x + trail.x * CONFIG.speed;
        const ny = y + trail.y * CONFIG.speed;
        ctx.globalAlpha = palette.baseAlpha *
          (0.25 + 0.6 * Math.min(sp / CONFIG.maxSpeed, 1)) * 0.5;
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(nx, ny);
        ctx.stroke();
        x = nx; y = ny;
        if (x < 0 || x > W || y < 0 || y > H) break;
      }
    }
    ctx.globalAlpha = 1;
  }

  // ---- wiring -----------------------------------------------------------
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function start() {
    if (reduceMotion.matches) { running = false; renderStatic(); return; }
    if (!running) { running = true; requestAnimationFrame(loop); }
  }
  function stop() { running = false; }

  function init() {
    readTheme();
    buildPool();
    resize();
    start();
  }

  function rethemeAndRestart() {
    readTheme();
    buildPool();
    paintBackdrop(1);
    if (reduceMotion.matches) renderStatic();
  }

  window.addEventListener("resize", () => {
    resize();
    if (reduceMotion.matches) renderStatic();
  });

  // pause when tab is hidden to save battery
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  // react to the PaperMod light/dark toggle
  const toggle = document.getElementById("theme-toggle");
  if (toggle) toggle.addEventListener("click", () => setTimeout(rethemeAndRestart, 0));
  if (reduceMotion.addEventListener)
    reduceMotion.addEventListener("change", () => { stop(); init(); });

  init();
});
