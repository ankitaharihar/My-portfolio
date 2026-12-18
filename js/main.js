(() => {
  "use strict";
  const data = PORTFOLIO_DATA;

  /* ------------------------------ Utilities ------------------------------ */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const el = (tag, className, html) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  };
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------ Footer year ------------------------------ */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ------------------------------ Sync email links from data.js ------------------------------ */
  [$("#heroEmail"), $("#footerEmail")].forEach((a) => {
    if (a) a.href = `mailto:${data.profile.email}`;
  });

  /* ------------------------------ Navbar ------------------------------ */
  const header = $("#siteHeader");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const navToggle = $("#navToggle");
  const navLinks = $("#navLinks");
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navLinks.classList.toggle("mobile-open", !expanded);
  });
  $$(".nav-link", navLinks).forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("mobile-open");
    });
  });

  // active link on scroll
  const sections = $$("main section[id]");
  const navLinkMap = new Map($$(".nav-link", navLinks).map((a) => [a.getAttribute("href").slice(1), a]));
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = navLinkMap.get(entry.target.id);
        if (!link) return;
        if (entry.isIntersecting) {
          navLinkMap.forEach((a) => a.classList.remove("is-active"));
          link.classList.add("is-active");
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );
  sections.forEach((s) => sectionObserver.observe(s));

  /* ------------------------------ Scroll reveal ------------------------------ */
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  const observeReveal = () => $$(".reveal").forEach((n) => revealObserver.observe(n));

  /* ------------------------------ Hero terminal ------------------------------ */
  (function renderTerminal() {
    const body = $("#terminalBody");
    const lines = [
      { prompt: "$", text: "whoami" },
      { out: "Ankita Harihar — CS Engineer" },
      { prompt: "$", text: "cat focus.txt" },
      { out: "Full-Stack · Backend · Generative AI" },
      { prompt: "$", text: "stack --primary" },
      { val: "Python · React · FastAPI · LangChain" },
      { prompt: "$", text: "status" },
      { ok: "open_to_work: true" },
    ];
    lines.forEach((line, i) => {
      const row = el("div", "terminal-line");
      if (line.prompt) {
        row.innerHTML = `<span class="prompt">${line.prompt}</span><span>${line.text}</span>`;
      } else if (line.ok) {
        row.innerHTML = `<span class="ok">${line.ok}</span>`;
      } else if (line.val) {
        row.innerHTML = `<span class="val">${line.val}</span>`;
      } else {
        row.innerHTML = `<span class="out">${line.out}</span>`;
      }
      row.style.animationDelay = prefersReducedMotion ? "0s" : `${i * 0.14 + 0.1}s`;
      body.appendChild(row);
    });
    const cursorRow = el("div", "terminal-line");
    cursorRow.style.opacity = "1";
    cursorRow.innerHTML = `<span class="prompt">$</span><span class="cursor"></span>`;
    body.appendChild(cursorRow);
  })();

  /* ------------------------------ Quick stats ------------------------------ */
  (function renderStats() {
    const grid = $("#statsGrid");
    data.quickStats.forEach((s) => {
      const card = el(
        "div",
        "stat-card",
        `<div class="stat-value">${s.value}</div><div class="stat-label">${s.label}</div>`
      );
      grid.appendChild(card);
    });
  })();

  /* ------------------------------ Skills ------------------------------ */
  (function renderSkills() {
    const tabsWrap = $("#skillsTabs");
    const panelsWrap = $("#skillsPanels");

    data.skills.forEach((group, i) => {
      const tabId = `skills-tab-${i}`;
      const panelId = `skills-panel-${i}`;

      const tab = el("button", "skills-tab" + (i === 0 ? " is-active" : ""), group.category);
      tab.setAttribute("role", "tab");
      tab.id = tabId;
      tab.setAttribute("aria-controls", panelId);
      tab.setAttribute("aria-selected", i === 0 ? "true" : "false");
      tab.addEventListener("click", () => {
        $$(".skills-tab", tabsWrap).forEach((t) => {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        $$(".skills-panel", panelsWrap).forEach((p) => p.classList.remove("is-active"));
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");
        $(`#${panelId}`).classList.add("is-active");
      });
      tabsWrap.appendChild(tab);

      const panel = el("div", "skills-panel" + (i === 0 ? " is-active" : ""));
      panel.id = panelId;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tabId);

      group.items.forEach((item) => {
        const card = el(
          "div",
          "skill-card",
          `<span class="name">${item.name}</span>${item.note ? `<span class="note">${item.note}</span>` : ""}`
        );
        panel.appendChild(card);
      });
      panelsWrap.appendChild(panel);
    });
  })();

  /* ------------------------------ Skills logo loops ------------------------------ */
  (function renderSkillLoops() {
    const wrap = $("#skillsLoops");
    if (!wrap || typeof LogoLoop !== "function") return;
    const icons = typeof SKILL_ICONS === "object" ? SKILL_ICONS : {};
    const seen = new Set();
    const all = [];
    data.skills.forEach((g) => g.items.forEach((it) => {
      if (!seen.has(it.name)) { seen.add(it.name); all.push(it.name); }
    }));
    const tools = all.filter((n) => icons[n]).map((n) => ({ name: n, icon: icons[n], hoverColor: icons[n].color }));
    const concepts = all.filter((n) => !icons[n]).map((n) => ({ name: n }));

    const renderItem = (item) => {
      const node = el("span", "logoloop__content" + (item.icon ? "" : " is-concept"));
      node.title = item.name;
      node.innerHTML = item.icon
        ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${item.icon.path}"/></svg><span>${item.name}</span>`
        : `<span>${item.name}</span>`;
      return node;
    };
    const row1 = el("div");
    const row2 = el("div");
    wrap.append(row1, row2);
    LogoLoop(row1, tools, { speed: 45, direction: "left", ariaLabel: "Languages, frameworks and tools", renderItem });
    LogoLoop(row2, concepts, { speed: 35, direction: "right", ariaLabel: "AI and engineering concepts", renderItem });
  })();

  /* ------------------------------ Projects ------------------------------ */
  function linkButtons(project) {
    const gh = project.github
      ? `<a href="${project.github}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">GitHub</a>`
      : "";
    const demo = project.demo
      ? `<a href="${project.demo}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">${project.demoLabel || "Live demo"}</a>`
      : "";
    const cs = `<button class="btn btn-primary btn-sm project-case-btn" data-project="${project.id}">View case study</button>`;
    return `${cs}${gh}${demo}`;
  }

  (function renderProjects() {
    const grid = $("#projectsGrid");
    data.projects.forEach((p) => {
      const img = p.cover || p.image;
      const pic = (cls, alt) => `
        <picture>
          <source srcset="${img}.webp" type="image/webp" />
          <img class="${cls}" src="${img}.jpg" alt="${alt}" loading="lazy" width="1200" height="800" />
        </picture>`;
      const card = el("article", "chroma-card");
      card.setAttribute("data-chroma-area", "");
      card.style.setProperty("--chroma-accent", p.accent || "#f0b429");
      card.innerHTML = `
        <span class="chroma-wash" aria-hidden="true"></span>
        <div class="chroma-media" data-chroma-area="">
          ${pic("chroma-mono", `${p.name} preview`)}
          ${pic("chroma-color", "").replace("<img ", '<img aria-hidden="true" ')}
          <span class="chroma-media-rim" aria-hidden="true"></span>
        </div>
        <div class="chroma-info">
          ${p.award ? `<span class="project-award">${p.award}</span>` : ""}
          <h3 class="chroma-title">${p.name}</h3>
          <p class="chroma-subtitle">${p.tagline}</p>
          <div class="tag-row">${p.tech.slice(0, 4).map((t) => `<span class="tag">${t}</span>`).join("")}</div>
          <div class="project-actions">${linkButtons(p)}</div>
        </div>
        <span class="chroma-card-rim" aria-hidden="true"></span>
        <span class="chroma-card-glow" aria-hidden="true"></span>`;
      grid.appendChild(card);
    });
    if (typeof ChromaGrid === "function") ChromaGrid(grid, { radius: 320 });
  })();

  /* ------------------------------ Project modal ------------------------------ */
  const overlay = $("#modalOverlay");
  const modalTitle = $("#modalTitle");
  const modalTagline = $("#modalTagline");
  const modalBody = $("#modalBody");
  const modalClose = $("#modalClose");
  let lastFocused = null;

  function buildArchitecture(steps) {
    if (!steps || !steps.length) return "";
    return `
      <div class="modal-section">
        <h3>Architecture</h3>
        <div class="flow-row">
          ${steps.map((s, i) => `<span class="flow-step">${s}</span>${i < steps.length - 1 ? '<span class="flow-arrow">→</span>' : ""}`).join("")}
        </div>
      </div>`;
  }

  function openProjectModal(id) {
    const p = data.projects.find((x) => x.id === id);
    if (!p) return;
    lastFocused = document.activeElement;

    modalTitle.textContent = p.name;
    modalTagline.textContent = p.tagline;

    const galleryImages = [p.image, p.secondaryImage].filter(Boolean);
    const gallery = galleryImages.length
      ? `<div class="modal-section modal-gallery">
          ${galleryImages.map((src) => `
            <picture>
              <source srcset="${src}.webp" type="image/webp" />
              <img src="${src}.jpg" alt="${p.name} screenshot" loading="lazy" />
            </picture>`).join("")}
        </div>`
      : "";

    modalBody.innerHTML = `
      ${gallery}
      <div class="modal-section">
        <h3>Overview</h3>
        <p>${p.description}</p>
      </div>
      <div class="modal-section">
        <h3>Problem</h3>
        <p>${p.problem}</p>
      </div>
      <div class="modal-section">
        <h3>Solution</h3>
        <p>${p.solution}</p>
      </div>
      ${p.howItWorks && p.howItWorks.length ? `
      <div class="modal-section">
        <h3>How it works</h3>
        <ul>${p.howItWorks.map((s) => `<li>${s}</li>`).join("")}</ul>
      </div>` : ""}
      ${buildArchitecture(p.architecture)}
      <div class="modal-section">
        <h3>Key features</h3>
        <ul>${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
      </div>
      <div class="modal-section">
        <h3>Tech stack</h3>
        <div class="tag-row">${p.tech.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
      </div>
      ${p.challenges ? `<div class="modal-section"><h3>Challenges</h3><p>${p.challenges}</p></div>` : ""}
      ${p.learned ? `<div class="modal-section"><h3>What I learned</h3><p>${p.learned}</p></div>` : ""}
      <div class="modal-section project-actions">${linkButtons(p)}</div>
    `;

    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
    modalClose.focus();
    document.addEventListener("keydown", onModalKeydown);
  }

  function closeProjectModal() {
    overlay.classList.remove("is-open");
    document.body.style.overflow = "";
    document.removeEventListener("keydown", onModalKeydown);
    if (lastFocused) lastFocused.focus();
  }

  function onModalKeydown(e) {
    if (e.key === "Escape") { closeProjectModal(); return; }
    if (e.key === "Tab") {
      const focusable = $$('button, a[href]', overlay).filter((n) => n.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }

  modalClose.addEventListener("click", closeProjectModal);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeProjectModal(); });

  // one delegated listener opens every "View case study" button
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".project-case-btn");
    if (btn) openProjectModal(btn.dataset.project);
  });

  /* ------------------------------ Journey + education ------------------------------ */
  (function renderJourney() {
    const wrap = $("#journeyTimeline");
    data.journey.forEach((item) => {
      const row = el("div", "timeline-item");
      row.innerHTML = `
        <div class="timeline-year">${item.year}</div>
        <div class="timeline-rail"><span class="timeline-dot"></span><span class="timeline-line"></span></div>
        <div class="timeline-content">
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </div>`;
      wrap.appendChild(row);
    });

    const expWrap = $("#experienceWrap");
    (data.experience || []).forEach((x) => {
      const card = el("div", "education-card experience-card reveal");
      card.innerHTML = `
        <div>
          <span class="kicker">Experience</span>
          <h3>${x.role} · ${x.company}</h3>
          <p class="school">${x.period}</p>
          <ul class="experience-points">${x.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>
        </div>`;
      expWrap.appendChild(card);
    });

    const ed = data.education;
    const card = $("#educationCard");
    card.innerHTML = `
      <div>
        <h3>${ed.degree}</h3>
        <p class="school">${ed.institution}</p>
        <div class="education-areas">${ed.areas.map((a) => `<span class="tag">${a}</span>`).join("")}</div>
      </div>
      <div class="education-meta">
        <div><div class="stat-value">${ed.cgpa}</div><div class="stat-label">CGPA</div></div>
        <div><div class="stat-value">${ed.year}</div><div class="stat-label">Graduation</div></div>
      </div>`;
  })();

  /* ------------------------------ Certifications ------------------------------ */
  (function renderCertifications() {
    const wrap = $("#certificationsWrap");
    if (!data.certifications.length) {
      wrap.innerHTML = `<div class="cert-empty">No certifications listed yet. This section will show real ones as soon as they're added — nothing placeholder in the meantime.</div>`;
      return;
    }
    const grid = el("div", "cert-grid");
    data.certifications.forEach((c) => {
      const card = el("div", "cert-card");
      card.innerHTML = `
        <span class="cert-name">${c.name}</span>
        <span class="cert-meta">${c.issuer}${c.year ? ` · ${c.year}` : ""}</span>
        ${c.url ? `<a href="${c.url}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">View credential</a>` : ""}`;
      grid.appendChild(card);
    });
    wrap.appendChild(grid);
  })();

  /* ------------------------------ GitHub activity ------------------------------ */
  (function renderGithub() {
    $("#githubBio").textContent = data.github.bio;
    const list = $("#githubRepoList");
    data.github.pinned.forEach((r) => {
      const item = el("a", "repo-item");
      item.href = r.url;
      item.target = "_blank";
      item.rel = "noopener";
      item.innerHTML = `
        <div>
          <div class="repo-name">${r.name}</div>
          <div class="repo-desc">${r.description}</div>
        </div>
        <div class="tag-row">${r.tech.map((t) => `<span class="tag">${t}</span>`).join("")}</div>`;
      list.appendChild(item);
    });
  })();

  /* ------------------------------ Contact list ------------------------------ */
  (function renderContact() {
    const list = $("#contactList");
    const rows = [
      {
        href: `mailto:${data.profile.email}`,
        label: data.profile.email,
        icon: `<path d="M3 5h18v14H3z"/><path d="m3 6 9 7 9-7"/>`,
      },
      {
        href: data.profile.github,
        label: "github.com/ankitaharihar",
        icon: `<path fill="currentColor" stroke="none" d="M12 0C5.37 0 0 5.5 0 12.3c0 5.44 3.44 10.05 8.2 11.68.6.11.82-.27.82-.6 0-.29-.01-1.06-.02-2.08-3.34.75-4.04-1.66-4.04-1.66-.55-1.42-1.34-1.8-1.34-1.8-1.09-.77.08-.76.08-.76 1.2.09 1.84 1.26 1.84 1.26 1.07 1.87 2.8 1.33 3.49 1.02.11-.79.42-1.33.76-1.64-2.67-.31-5.47-1.37-5.47-6.1 0-1.35.47-2.45 1.24-3.31-.13-.31-.54-1.57.12-3.28 0 0 1.01-.33 3.3 1.26a11.2 11.2 0 0 1 6 0c2.29-1.59 3.3-1.26 3.3-1.26.66 1.71.25 2.97.12 3.28.77.86 1.24 1.96 1.24 3.31 0 4.74-2.81 5.78-5.49 6.09.43.38.81 1.13.81 2.28 0 1.65-.02 2.98-.02 3.38 0 .33.22.72.83.6C20.57 22.34 24 17.74 24 12.3 24 5.5 18.63 0 12 0Z"/>`,
      },
      {
        href: data.profile.linkedin,
        label: "linkedin.com/in/ankita-harihar",
        icon: `<path fill="currentColor" stroke="none" d="M20.45 20.45h-3.56v-5.58c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.68H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.38 4.27 5.47v6.27ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/>`,
      },
    ];
    rows.forEach((r) => {
      const a = el("a", "", "");
      a.href = r.href;
      if (!r.href.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; }
      a.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">${r.icon}</svg><span>${r.label}</span>`;
      list.appendChild(a);
    });
  })();

  /* ------------------------------ Contact form (Web3Forms, mailto fallback) ------------------------------ */
  (function contactForm() {
    const form = $("#contactForm");
    const status = $("#formStatus");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(id, msg) {
      const target = $(`#${id}Error`);
      if (target) target.textContent = msg || "";
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      ["name", "email", "message"].forEach((f) => setError(f, ""));
      status.textContent = "";
      status.className = "form-status";

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name) { setError("name", "Name is required."); valid = false; }
      if (!email) { setError("email", "Email is required."); valid = false; }
      else if (!emailRegex.test(email)) { setError("email", "Enter a valid email address."); valid = false; }
      if (!message) { setError("message", "Message is required."); valid = false; }

      if (!valid) return;

      if (form.botcheck && form.botcheck.checked) return; // spam bot

      const key = data.profile.web3formsKey;
      if (!key) {
        // No form service configured: open the visitor's email app instead.
        const subject = encodeURIComponent(`Portfolio message from ${name}`);
        const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
        window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
        status.textContent = "Opening your email app… If nothing opens, email me at " + data.profile.email;
        status.classList.add("success");
        return;
      }

      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      status.textContent = "Sending…";
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          subject: `Portfolio message from ${name}`,
          from_name: "Portfolio contact form",
          replyto: email, // "Reply" in Gmail goes straight to the visitor
          name, email, message,
        }),
      })
        .then((r) => r.json())
        .then((res) => {
          if (!res.success) throw new Error(res.message || "Failed");
          status.textContent = "Thanks! Your message was sent. I'll reply soon.";
          status.className = "form-status success";
          form.reset();
        })
        .catch(() => {
          status.textContent = "Sorry, that didn't go through. Please email me at " + data.profile.email;
          status.className = "form-status error";
        })
        .finally(() => { btn.disabled = false; });
    });
  })();

  /* ------------------------------ Email links: copy + toast ------------------------------ */
  // mailto: only works when a mail app is set up; most people use Gmail in the
  // browser, where clicking does nothing. So we also copy the address and say so.
  const toast = el("div", "toast");
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);
  let toastTimer = 0;
  const showToast = (html) => {
    toast.innerHTML = html;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 4500);
  };
  const copyText = (text) => {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    const ta = el("textarea");
    ta.value = text;
    ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } finally { ta.remove(); }
    return Promise.resolve();
  };
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="mailto:"]');
    if (!link) return;
    const addr = data.profile.email;
    copyText(addr)
      .then(() => showToast(`<strong>Email copied:</strong> ${addr}<br><span>Paste it in Gmail, or use the <a href="#contact">contact form</a>.</span>`))
      .catch(() => showToast(`My email: <strong>${addr}</strong>`));
  });

  observeReveal();
})();
