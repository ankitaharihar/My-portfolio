/**
 * components.js
 * ------------------------------------------------------------------
 * Vanilla JS versions of two React Bits components (reactbits.dev),
 * rewritten so this site keeps working without React or a build step.
 *
 *   LogoLoop(root, items, options)   — infinite, draggable logo strip
 *   ChromaGrid(root, options)        — cursor spotlight that brings
 *                                      grayscale cards back to colour
 * ------------------------------------------------------------------
 */

const clampNum = (v, min, max) => Math.min(max, Math.max(min, v));
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ============================== LogoLoop ============================== */
function LogoLoop(root, items, options = {}) {
  const opt = Object.assign(
    {
      speed: 60,          // px per second
      direction: "left",  // "left" | "right"
      gap: 28,
      logoHeight: 22,
      hoverSpeed: 12,     // speed while hovered (0 = pause)
      fadeOutWidth: 0.1,
      draggable: true,
      ariaLabel: "Logos",
      renderItem: null,   // (item) => HTMLElement
    },
    options
  );
  const dirSign = opt.direction === "right" ? -1 : 1;

  root.classList.add("logoloop");
  root.setAttribute("role", "region");
  root.setAttribute("aria-label", opt.ariaLabel);
  root.style.setProperty("--logoloop-gap", `${opt.gap}px`);
  root.style.setProperty("--logoloop-logoHeight", `${opt.logoHeight}px`);
  if (opt.draggable) root.setAttribute("data-draggable", "");
  root.setAttribute("data-intro", "");

  const span = clampNum(opt.fadeOutWidth, 0, 0.5) * 100;
  if (span > 0) {
    const mask = `linear-gradient(to right, transparent 0%, #000 ${span}%, #000 ${100 - span}%, transparent 100%)`;
    root.style.webkitMaskImage = mask;
    root.style.maskImage = mask;
  }

  const track = document.createElement("div");
  track.className = "logoloop__track";
  root.appendChild(track);

  const buildList = (isPrimary) => {
    const ul = document.createElement("ul");
    ul.className = "logoloop__list";
    ul.setAttribute("role", "list");
    if (!isPrimary) ul.setAttribute("aria-hidden", "true");
    items.forEach((item, i) => {
      const li = document.createElement("li");
      li.className = "logoloop__item";
      li.setAttribute("role", "listitem");
      li.style.setProperty("--i", i);
      if (item.hoverColor) {
        li.setAttribute("data-color", "");
        li.style.setProperty("--logoloop-item-color", item.hoverColor);
      }
      li.appendChild(opt.renderItem(item));
      ul.appendChild(li);
    });
    return ul;
  };

  const st = { offset: 0, velocity: 0, period: 0, hovered: false, visible: true, drag: null, raf: 0, last: 0, suppress: 0 };

  const layout = () => {
    track.innerHTML = "";
    track.appendChild(buildList(true));
    track.appendChild(buildList(false));
    const lists = track.children;
    st.period = lists[1].offsetLeft - lists[0].offsetLeft || lists[0].offsetWidth;
    const copies = Math.max(2, Math.ceil(root.clientWidth / Math.max(1, st.period)) + 2);
    for (let i = 2; i < copies; i++) track.appendChild(buildList(false));
    render();
  };

  const render = () => {
    track.style.transform = `translate3d(${(-st.offset).toFixed(2)}px,0,0)`;
  };

  const frame = (now) => {
    st.raf = 0;
    const dt = st.last ? clampNum((now - st.last) / 1000, 0, 0.1) : 0;
    st.last = now;
    if (!st.drag || !st.drag.active) {
      const base = reducedMotionQuery.matches ? 0 : st.hovered ? opt.hoverSpeed : opt.speed;
      const target = base * dirSign;
      const tau = Math.abs(st.velocity - target) > 200 ? 0.8 : 0.25; // glide after a fling
      st.velocity += (target - st.velocity) * (1 - Math.exp(-dt / tau));
      st.offset += st.velocity * dt;
    }
    const P = st.period || 1;
    st.offset = ((st.offset % P) + P) % P;
    render();
    if (st.visible) st.raf = requestAnimationFrame(frame);
  };
  const wake = () => {
    if (!st.raf && st.visible) { st.last = 0; st.raf = requestAnimationFrame(frame); }
  };

  root.addEventListener("pointerenter", () => { st.hovered = true; });
  root.addEventListener("pointerleave", () => { st.hovered = false; });
  root.addEventListener("focusin", () => { st.hovered = true; });
  root.addEventListener("focusout", () => { st.hovered = false; });

  if (opt.draggable) {
    root.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      st.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, active: false, start: 0, samples: [] };
    });
    root.addEventListener("pointermove", (e) => {
      const d = st.drag;
      if (!d || d.id !== e.pointerId) return;
      const dx = e.clientX - d.x;
      if (!d.active) {
        if (Math.abs(dx) < 6) return;
        if (Math.abs(e.clientY - d.y) > Math.abs(dx)) { st.drag = null; return; }
        d.active = true;
        d.start = st.offset + dx;
        try { root.setPointerCapture(e.pointerId); } catch (_) {}
        root.setAttribute("data-dragging", "");
      }
      st.offset = d.start - dx;
      const now = performance.now();
      d.samples.push([now, dx]);
      while (d.samples.length > 2 && now - d.samples[0][0] > 100) d.samples.shift();
      render();
    });
    const end = (e) => {
      const d = st.drag;
      if (!d || d.id !== e.pointerId) return;
      st.drag = null;
      if (!d.active) return;
      root.removeAttribute("data-dragging");
      st.suppress = performance.now() + 300;
      const s = d.samples;
      if (s.length > 1) {
        const [t0, a0] = s[0];
        const [t1, a1] = s[s.length - 1];
        if (t1 > t0) st.velocity = clampNum((-(a1 - a0) / (t1 - t0)) * 1000, -3000, 3000);
      }
      wake();
    };
    root.addEventListener("pointerup", end);
    root.addEventListener("pointercancel", end);
    root.addEventListener("click", (e) => {
      if (performance.now() < st.suppress) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    root.addEventListener("dragstart", (e) => e.preventDefault());
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      st.visible = entries[entries.length - 1].isIntersecting;
      if (st.visible) {
        root.removeAttribute("data-intro"); // run the fade-in the first time
        wake();
      }
    }, { threshold: 0 }).observe(root);
  } else {
    root.removeAttribute("data-intro");
  }

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(layout, 150);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);

  layout();
  wake();
}

/* ============================== ChromaGrid ============================== */
function ChromaGrid(root, options = {}) {
  const opt = Object.assign(
    { radius: 300, softness: 0.6, damping: 0.45, fadeOut: 0.6, grayscale: 1, dim: 0.15, glow: 0.5, borderGlow: 1 },
    options
  );

  const stops = (() => {
    const core = clampNum(1 - opt.softness, 0, 0.95);
    const out = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const u = clampNum((t - core) / Math.max(0.0001, 1 - core), 0, 1);
      const a = 1 - u * u * u * (u * (u * 6 - 15) + 10);
      out.push(`rgba(0,0,0,${a.toFixed(3)}) ${(t * 100).toFixed(1)}%`);
    }
    return out.join(", ");
  })();

  root.classList.add("chroma-grid");
  root.style.setProperty("--chroma-r", `${opt.radius}px`);
  root.style.setProperty("--chroma-stops", stops);
  root.style.setProperty("--chroma-gray", opt.grayscale);
  root.style.setProperty("--chroma-dim", opt.dim);
  root.style.setProperty("--chroma-glow", opt.glow);
  root.style.setProperty("--chroma-border", opt.borderGlow);

  // Touch screens have no hover, so show full colour there.
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!canHover) { root.setAttribute("data-static", ""); return; }

  const reduce = reducedMotionQuery.matches;
  const s = { x: 0, y: 0, tx: 0, ty: 0, power: 0, target: 0, primed: false };
  let raf = 0;
  let last = 0;

  const place = () => {
    const box = root.getBoundingClientRect();
    root.querySelectorAll("[data-chroma-area]").forEach((node) => {
      const r = node.getBoundingClientRect();
      node.style.setProperty("--chroma-ox", `${r.left - box.left}px`);
      node.style.setProperty("--chroma-oy", `${r.top - box.top}px`);
    });
  };

  const frame = (now) => {
    raf = 0;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    const follow = reduce ? 1 : 1 - Math.exp(-dt / Math.max(0.01, opt.damping * 0.32));
    s.x += (s.tx - s.x) * follow;
    s.y += (s.ty - s.y) * follow;
    const span = s.target > s.power ? 0.1 : Math.max(0.02, opt.fadeOut * 0.35);
    s.power += (s.target - s.power) * (reduce ? 1 : 1 - Math.exp(-dt / span));
    const settled = Math.abs(s.tx - s.x) < 0.1 && Math.abs(s.ty - s.y) < 0.1 && Math.abs(s.target - s.power) < 0.002;
    if (settled) { s.power = s.target; last = 0; }
    root.style.setProperty("--chroma-x", `${s.x.toFixed(2)}px`);
    root.style.setProperty("--chroma-y", `${s.y.toFixed(2)}px`);
    root.style.setProperty("--chroma-power", s.power.toFixed(4));
    if (!settled) raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };

  root.addEventListener("pointermove", (e) => {
    const box = root.getBoundingClientRect();
    s.tx = e.clientX - box.left;
    s.ty = e.clientY - box.top;
    if (!s.primed || s.power < 0.02) { s.x = s.tx; s.y = s.ty; s.primed = true; place(); }
    s.target = 1;
    wake();
  });
  root.addEventListener("pointerleave", () => { s.target = 0; wake(); });

  if ("ResizeObserver" in window) new ResizeObserver(place).observe(root);
  place();
}
