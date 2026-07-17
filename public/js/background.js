document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("bgCanvas");
  if (!canvas) return console.error("bgCanvas not found");

  // ============================ render engine ==============================
  function createEngine(canvas) {
    const ctx = canvas.getContext("2d");
    let cfg = null, pal = null, bg = "#000";
    let W = 0, H = 0, dpr = 1, cx = 0, cy = 0, scale = 1, minDt = 33.3;
    let P, pK, invP, driftX, driftY, phaseX, phaseY, pool = [], particles = [], time = 0, timer = 0;
    const vel = { x: 0, y: 0 };

    function buildField() {
      P = cfg.primes;
      pK = P.map((p) => p * cfg.K);            // wavenumber per prime (constant)
      invP = P.map((p) => 1 / p);              // 1/p amplitude weight (constant)
      driftX = P.map((p, k) => 0.18 + 0.05 * k);
      driftY = P.map((p, k) => 0.13 + 0.045 * k);
      phaseX = P.map((p) => p * 0.7);
      phaseY = P.map((p) => p * 1.3);
    }
    function field(x, y, t) {
      const nx = (x - cx) / scale, ny = (y - cy) / scale;
      let u = 0, v = 0;
      for (let k = 0; k < P.length; k++) {
        const ax = pK[k] * nx + driftX[k] * t + phaseX[k];
        const ay = pK[k] * ny + driftY[k] * t + phaseY[k];
        const w = invP[k];
        u -= w * Math.sin(ax) * Math.sin(ay);
        v -= w * Math.cos(ax) * Math.cos(ay);
      }
      vel.x = u; vel.y = v;
    }
    function buildPool() {
      pool = [];
      pal.colors.forEach((c, i) => { const n = pal.weights[i] || 1; for (let k = 0; k < n; k++) pool.push(c); });
    }
    function spawn(pt) {
      pt.x = Math.random() * W; pt.y = Math.random() * H;
      pt.life = cfg.minLife + Math.random() * (cfg.maxLife - cfg.minLife);
      pt.age = Math.random() * pt.life;                 // desync respawns
      pt.color = pool[(Math.random() * pool.length) | 0];
    }
    function makeParticles() {
      const n = Math.min(cfg.maxParticles, Math.max(cfg.floor, Math.round((W * H) / cfg.density)));
      particles = new Array(n);
      for (let i = 0; i < n; i++) { particles[i] = {}; spawn(particles[i]); }
    }
    function paintBackdrop(alpha) {
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = alpha; ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
    }
    function applySize(w, h, d) {
      W = w; H = h; dpr = d;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = W / 2; cy = H / 2;
      // tile = 2π/K, kept larger than the viewport on any aspect ratio
      scale = Math.max(Math.min(W, H) * 0.42, Math.max(W, H) * cfg.K / (2 * Math.PI) * 1.05);
    }
    function step() {
      paintBackdrop(pal.fade);                          // fade old trails toward bg
      ctx.globalCompositeOperation = pal.composite;
      ctx.lineWidth = pal.lineWidth; ctx.lineCap = "round";
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        field(pt.x, pt.y, time);
        const sp = Math.sqrt(vel.x * vel.x + vel.y * vel.y);
        const nx = pt.x + vel.x * cfg.speed, ny = pt.y + vel.y * cfg.speed;
        const f = Math.min(pt.age, pt.life - pt.age) / 18;
        ctx.globalAlpha = pal.baseAlpha * (0.35 + 0.65 * Math.min(sp / cfg.maxSpeed, 1)) * Math.min(1, f);
        ctx.strokeStyle = pt.color;
        ctx.beginPath(); ctx.moveTo(pt.x, pt.y); ctx.lineTo(nx, ny); ctx.stroke();
        pt.x = nx; pt.y = ny; pt.age++;
        if (pt.age >= pt.life || nx < -20 || nx > W + 20 || ny < -20 || ny > H + 20) spawn(pt);
      }
      ctx.globalAlpha = 1;
      time += cfg.timeStep;
    }
    function renderStatic() {
      paintBackdrop(1);
      ctx.globalCompositeOperation = pal.composite; ctx.lineWidth = pal.lineWidth; ctx.lineCap = "round";
      for (let i = 0; i < particles.length; i++) {
        let x = particles[i].x, y = particles[i].y; const color = particles[i].color;
        for (let s = 0; s < 90; s++) {
          field(x, y, 0);
          const sp = Math.sqrt(vel.x * vel.x + vel.y * vel.y);
          const nx = x + vel.x * cfg.speed, ny = y + vel.y * cfg.speed;
          ctx.globalAlpha = pal.baseAlpha * (0.25 + 0.6 * Math.min(sp / cfg.maxSpeed, 1)) * 0.5;
          ctx.strokeStyle = color;
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.stroke();
          x = nx; y = ny;
          if (x < 0 || x > W || y < 0 || y > H) break;
        }
      }
      ctx.globalAlpha = 1;
    }
    function tick() { step(); timer = setTimeout(tick, minDt); }

    return {
      configure(m) {
        if (m.cfg) { cfg = m.cfg; minDt = 1000 / cfg.fps; buildField(); }
        if (m.palette) { pal = m.palette; bg = m.bg; buildPool(); }
        if (m.size && cfg) applySize(m.size.W, m.size.H, m.size.dpr);
        if (!cfg || !pal) return;
        if (m.cfg || m.size || m.rebuild) makeParticles();
        paintBackdrop(1);                               // new theme/size takes effect now
      },
      start() { clearTimeout(timer); tick(); },
      stop() { clearTimeout(timer); timer = 0; },
      renderStatic,
    };
  }

  // ============================ main-thread setup ==========================
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const forcedStill = () => reduceMotion.matches || !!(navigator.connection && navigator.connection.saveData);
  let userOff = localStorage.getItem("bgAnimate") === "off";   // persisted user preference
  const still = () => forcedStill() || userOff;

  // scale the workload to the device: phones / low-power get fewer particles
  function deviceProfile() {
    const weak = matchMedia("(pointer: coarse)").matches ||
                 (navigator.deviceMemory || 8) <= 4 ||
                 (navigator.hardwareConcurrency || 8) <= 4;
    return weak
      ? { density: 14000, maxParticles: 700, floor: 160, fps: 24, dprCap: 1.25 }
      : { density: 7000, maxParticles: 2800, floor: 400, fps: 30, dprCap: 1.5 };
  }
  const prof = deviceProfile();

  const baseCfg = {
    primes: [2, 3, 5, 7, 11, 13], K: 1.15, speed: 1.4, timeStep: 0.004,
    minLife: 60, maxLife: 240, maxSpeed: 1.8,
    density: prof.density, maxParticles: prof.maxParticles, floor: prof.floor, fps: prof.fps,
  };
  const PAL = {
    dark: { colors: ["#e84a3b", "#f0892b", "#f3c14a", "#2fae8f", "#37b6c9", "#7bd389", "#e8e6df"], weights: [5, 4, 3, 5, 4, 3, 1], baseAlpha: 0.55, lineWidth: 1.2, fade: 0.055, composite: "lighter" },
    light: { colors: ["#b3382b", "#c2691a", "#b8902a", "#1d7a63", "#1f7f93", "#3f8f4f", "#6a6a60"], weights: [5, 4, 3, 5, 4, 3, 1], baseAlpha: 0.30, lineWidth: 1.0, fade: 0.050, composite: "source-over" },
  };

  function themeMsg() {
    const dark = document.documentElement.dataset.theme === "dark";
    const bg = getComputedStyle(document.documentElement).getPropertyValue("--theme").trim() ||
      (dark ? "rgb(29,30,32)" : "rgb(255,255,255)");
    return { palette: PAL[dark ? "dark" : "light"], bg };
  }
  function sizeMsg() {
    const W = window.innerWidth, H = window.innerHeight;
    canvas.style.width = W + "px"; canvas.style.height = H + "px";   // CSS size stays on the element
    return { W, H, dpr: Math.min(window.devicePixelRatio || 1, prof.dprCap) };
  }

  // ---- transport: Worker(OffscreenCanvas) if possible, else main thread ----
  let post;
  const canOffscreen = typeof OffscreenCanvas !== "undefined" && typeof Worker !== "undefined" &&
    typeof canvas.transferControlToOffscreen === "function";

  if (canOffscreen) {
    try {
      const bootstrap = `
        let eng;
        onmessage = (e) => {
          const d = e.data;
          if (d.type === "init") { eng = createEngine(d.canvas); eng.configure(d.msg); }
          else if (d.type === "configure") eng.configure(d.msg);
          else if (d.type === "start") eng.start();
          else if (d.type === "stop") eng.stop();
          else if (d.type === "static") eng.renderStatic();
        };`;
      const url = URL.createObjectURL(new Blob([createEngine.toString() + "\n" + bootstrap], { type: "application/javascript" }));
      const worker = new Worker(url);                   // throws synchronously under a strict CSP
      const offscreen = canvas.transferControlToOffscreen();
      worker.postMessage({ type: "init", canvas: offscreen, msg: { cfg: baseCfg, ...themeMsg(), size: sizeMsg() } }, [offscreen]);
      post = (m) => worker.postMessage(m);
      post({ type: still() ? "static" : "start" });
    } catch (err) {
      console.warn("background: OffscreenCanvas worker unavailable, using main thread", err);
      post = runMainThread();
    }
  } else {
    post = runMainThread();
  }
  wire(post);
  buildToggle(post);

  // a small, persistent control so visitors can stop the motion (falls to a
  // static frame); hidden when the OS / data-saver already forces static
  function buildToggle(post) {
    if (forcedStill()) return;
    if (!document.getElementById("bg-toggle-style")) {
      const st = document.createElement("style");
      st.id = "bg-toggle-style";
      st.textContent = "#bg-toggle{position:fixed;left:14px;bottom:14px;z-index:60;width:34px;height:34px;" +
        "border-radius:50%;border:1px solid var(--border,rgba(128,128,128,.4));background:var(--entry,rgba(128,128,128,.14));" +
        "color:var(--primary,#8a8a8a);font-size:12px;line-height:1;cursor:pointer;opacity:.4;padding:0;" +
        "display:flex;align-items:center;justify-content:center;transition:opacity .2s}" +
        "#bg-toggle:hover,#bg-toggle:focus-visible{opacity:1}";
      document.head.appendChild(st);
    }
    const btn = document.createElement("button");
    btn.id = "bg-toggle"; btn.type = "button";
    const sync = () => {
      btn.title = userOff ? "Resume background motion" : "Pause background motion";
      btn.setAttribute("aria-label", btn.title);
      btn.textContent = userOff ? "▶" : "‖";
    };
    sync();
    btn.addEventListener("click", () => {
      userOff = !userOff;
      localStorage.setItem("bgAnimate", userOff ? "off" : "on");
      if (userOff) { post({ type: "stop" }); post({ type: "static" }); }
      else post({ type: "start" });
      sync();
    });
    document.body.appendChild(btn);
  }

  function runMainThread() {
    const eng = createEngine(canvas);
    eng.configure({ cfg: baseCfg, ...themeMsg(), size: sizeMsg() });
    if (still()) eng.renderStatic(); else eng.start();
    return (m) => {
      if (m.type === "configure") eng.configure(m.msg);
      else if (m.type === "start") eng.start();
      else if (m.type === "stop") eng.stop();
      else if (m.type === "static") eng.renderStatic();
    };
  }

  function wire(post) {
    window.addEventListener("resize", () => {
      post({ type: "configure", msg: { size: sizeMsg() } });
      if (still()) post({ type: "static" });
    });
    const toggle = document.getElementById("theme-toggle");
    if (toggle) toggle.addEventListener("click", () => setTimeout(() => {
      post({ type: "configure", msg: themeMsg() });
      if (still()) post({ type: "static" });
    }, 0));
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) post({ type: "stop" });
      else if (!still()) post({ type: "start" });
    });
    if (reduceMotion.addEventListener) reduceMotion.addEventListener("change", () => {
      if (still()) { post({ type: "stop" }); post({ type: "static" }); }
      else post({ type: "start" });
    });
  }
});
