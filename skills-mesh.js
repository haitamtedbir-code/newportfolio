(() => {
  "use strict";

  const root = document.getElementById("skillsMesh");
  if (!root) return;

  const stage = root.querySelector(".mesh-stage");
  const canvas = stage.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const tip = stage.querySelector(".mesh-tip");
  const tipName = tip.querySelector("strong");
  const tipDesc = tip.querySelector("p");
  const tipBar = tip.querySelector(".mesh-tip-bar span");
  const gauges = [...root.querySelectorAll(".mesh-gauge")];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CIRC = 113.1;

  const nodes = [...stage.querySelectorAll(".mesh-node")].map((el) => ({
    el,
    id: el.dataset.id,
    x: +el.dataset.x,
    y: +el.dataset.y,
    level: +el.dataset.level,
    links: (el.dataset.links || "").split(" ").filter(Boolean),
    ph: Math.random() * Math.PI * 2,
    bx: 0, by: 0, px: 0, py: 0,
    col: "84, 226, 194"
  }));
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  const edges = [];
  nodes.forEach((n) => n.links.forEach((id) => {
    const m = byId[id];
    if (m && !edges.some((e) => (e.a === n && e.b === m) || (e.a === m && e.b === n))) {
      edges.push({ a: n, b: m, t: Math.random(), v: 0.0022 + Math.random() * 0.003 });
    }
  }));

  let W = 0, H = 0, active = null, running = false, raf = 0, light = false;

  function readColors() {
    light = document.body.classList.contains("light-mode");
    nodes.forEach((n) => {
      const c = getComputedStyle(n.el).getPropertyValue("--c").trim();
      if (c) n.col = c;
    });
  }

  function layout() {
    const r = stage.getBoundingClientRect();
    W = r.width; H = r.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const padX = W < 640 ? 34 : 64, padY = W < 640 ? 44 : 56;
    nodes.forEach((n) => {
      n.bx = padX + (n.x / 100) * (W - padX * 2);
      n.by = padY + (n.y / 100) * (H - padY * 2 - 14);
    });
    place(0);
    draw();
    if (active) showTip(active);
  }

  function place(t) {
    nodes.forEach((n) => {
      n.px = n.bx + (reduced ? 0 : Math.sin(t * 0.0006 + n.ph) * 5);
      n.py = n.by + (reduced ? 0 : Math.cos(t * 0.0007 + n.ph) * 5);
      n.el.style.transform = `translate(${n.px}px, ${n.py}px) translate(-50%, -50%)`;
    });
  }

  const isOn = (n) => !!active && (n === active || active.links.includes(n.id) || n.links.includes(active.id));

  function draw() {
    ctx.clearRect(0, 0, W, H);
    edges.forEach((e) => {
      const hot = !!active && (e.a === active || e.b === active);
      const dim = !!active && !hot;
      const base = light ? 0.4 : 0.3;
      const g = ctx.createLinearGradient(e.a.px, e.a.py, e.b.px, e.b.py);
      const al = hot ? 0.95 : dim ? 0.08 : base;
      g.addColorStop(0, `rgba(${e.a.col}, ${al})`);
      g.addColorStop(1, `rgba(${e.b.col}, ${al})`);
      ctx.strokeStyle = g;
      ctx.lineWidth = hot ? 1.8 : 1;
      ctx.beginPath();
      ctx.moveTo(e.a.px, e.a.py);
      ctx.lineTo(e.b.px, e.b.py);
      ctx.stroke();
      if (!reduced) {
        const x = e.a.px + (e.b.px - e.a.px) * e.t;
        const y = e.a.py + (e.b.py - e.a.py) * e.t;
        const src = e.t < 0.5 ? e.a : e.b;
        ctx.fillStyle = `rgba(${src.col}, ${dim ? 0.15 : 1})`;
        ctx.shadowColor = `rgba(${src.col}, 0.9)`;
        ctx.shadowBlur = dim ? 0 : 10;
        ctx.beginPath();
        ctx.arc(x, y, hot ? 2.8 : 2.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    });
  }

  function frame(t) {
    if (!running) return;
    edges.forEach((e) => { e.t += e.v * (hotSpeed(e)); if (e.t > 1) e.t -= 1; });
    place(t);
    draw();
    if (active) positionTip(active);
    raf = requestAnimationFrame(frame);
  }
  const hotSpeed = (e) => (active && (e.a === active || e.b === active) ? 2.4 : 1);

  function start() { if (reduced || running) return; running = true; raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  function positionTip(n) {
    const w = tip.offsetWidth, h = tip.offsetHeight;
    const below = n.py - 44 - h < 8;
    const left = Math.min(Math.max(n.px, w / 2 + 8), W - w / 2 - 8);
    tip.classList.toggle("below", below);
    tip.style.left = left + "px";
    tip.style.top = (below ? n.py + 56 : n.py - 40) + "px";
  }

  function showTip(n) {
    tipName.innerHTML = n.el.querySelector(".mesh-label").innerHTML;
    tipDesc.innerHTML = n.el.querySelector(".mesh-desc").innerHTML;
    tip.style.setProperty("--c", n.col);
    tipBar.style.width = n.level + "%";
    positionTip(n);
    tip.classList.add("show");
  }

  function setActive(n) {
    active = n;
    root.classList.toggle("has-active", !!n);
    nodes.forEach((m) => {
      m.el.classList.toggle("is-active", m === n);
      m.el.classList.toggle("is-on", isOn(m));
    });
    gauges.forEach((g) => g.classList.toggle("is-on", !!n && g.dataset.id === n.id));
    if (n) showTip(n); else tip.classList.remove("show");
    if (reduced) { place(0); draw(); }
  }

  nodes.forEach((n) => {
    n.el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") setActive(n); });
    n.el.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") setActive(null); });
    n.el.addEventListener("focus", () => setActive(n));
    n.el.addEventListener("blur", () => setActive(null));
    n.el.addEventListener("click", (e) => { e.stopPropagation(); setActive(active === n ? null : n); });
  });
  gauges.forEach((g) => {
    g.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") setActive(byId[g.dataset.id]); });
    g.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") setActive(null); });
  });
  document.addEventListener("click", (e) => { if (active && !stage.contains(e.target)) setActive(null); });

  let gaugesFilled = false;
  function fillGauges() {
    if (gaugesFilled) return;
    gaugesFilled = true;
    gauges.forEach((g, i) => {
      const go = () => { g.querySelector(".g-fill").style.strokeDashoffset = CIRC * (1 - +g.dataset.level / 100); };
      reduced ? go() : setTimeout(go, i * 80);
    });
  }

  new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { fillGauges(); start(); } else { stop(); }
    });
  }, { threshold: 0.15 }).observe(root);

  new MutationObserver(() => { readColors(); draw(); }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  new ResizeObserver(layout).observe(stage);

  readColors();
  layout();
})();
