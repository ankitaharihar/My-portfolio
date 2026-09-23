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

  /* ------------------------------ Projects ------------------------------ */
  function projectMedia(project) {
    if (project.image) {
      return `
        <div class="project-media">
          <picture>
            <source srcset="${project.image}.webp" type="image/webp" />
            <img src="${project.image}.jpg" alt="${project.name} interface screenshot" loading="lazy" width="1200" height="675" />
          </picture>
        </div>`;
    }
    const flow = (project.architecture && project.architecture.length ? project.architecture : project.tech).slice(0, 5);
    return `
      <div class="project-media is-placeholder" aria-hidden="true">
        <span class="media-glyph">${project.name.slice(0, 2).toUpperCase()}</span>
        <div class="media-flow">
          ${flow.map((s) => `<span class="media-chip">${s}</span>`).join('<span class="media-sep">/</span>')}
        </div>
      </div>`;
  }

  function linkButtons(project) {
    const gh = project.github
      ? `<a href="${project.github}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">GitHub</a>`
      : `<button class="btn btn-outline btn-sm" disabled title="Repo link coming soon">GitHub</button>`;
    const demo = project.demo
      ? `<a href="${project.demo}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Live demo</a>`
      : "";
    const cs = `<button class="btn btn-primary btn-sm project-case-btn" data-project="${project.id}">View case study</button>`;
    return `${cs}${gh}${demo}`;
  }

  (function renderProjects() {
    const grid = $("#projectsGrid");
    data.projects.forEach((p) => {
      const card = el("article", "project-card" + (p.featured ? " is-featured" : ""));
      card.innerHTML = `
        ${projectMedia(p)}
        <div class="project-body">
          ${p.award ? `<span class="project-award">${p.award}</span>` : ""}
          <h3 class="project-title">${p.name}</h3>
          <p class="project-tagline">${p.tagline}</p>
          <p class="project-desc">${p.description}</p>
          <div class="pss-row">
            <div class="pss-item"><span class="k">Problem</span><span class="v">${p.problem}</span></div>
            <div class="pss-item"><span class="k">Solution</span><span class="v">${p.solution}</span></div>
            <div class="pss-item"><span class="k">Tech</span><span class="v">${p.tech.slice(0, 3).join(", ")}${p.tech.length > 3 ? "…" : ""}</span></div>
          </div>
          <div class="tag-row">${p.tech.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
          <div class="project-actions">${linkButtons(p)}</div>
        </div>`;
      grid.appendChild(card);
    });

    $$(".project-case-btn").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.project));
    });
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

  // re-bind case study buttons created after modal wiring (delegation is simpler)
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

  /* ------------------------------ Contact form (client-side only) ------------------------------ */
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

      status.textContent = "Thanks — this form doesn't send messages yet, so please email me directly for now.";
      status.classList.add("success");
      form.reset();
    });
  })();

  observeReveal();
})();
