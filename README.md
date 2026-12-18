# Ankita Harihar — Portfolio

A dark, developer-focused personal portfolio built with plain HTML, CSS and
JavaScript — no build step, no framework, nothing to compile.

## Structure

```
.
├── index.html              All markup and sections
├── css/
│   └── style.css           Full design system + component styles
├── js/
│   ├── data.js              ← All editable content lives here
│   └── main.js              Rendering + interactions (nav, tabs, modal, form)
└── assets/
    ├── favicon.svg
    ├── images/               Photos, project screenshots, OG image
    └── resume/
        └── Ankita-Harihar-Resume.pdf   ← placeholder, replace with the real one
```

## Editing content

Almost everything on the page — skills, projects, journey, education,
certifications, GitHub links, quick stats, resume path — is read from
`js/data.js`. To update the site, edit that file; you shouldn't need to touch
`index.html` or `main.js` for routine content changes.

Search `js/data.js` for `TODO` to find the handful of placeholders that still
need real values (see the "Still needs your input" list below).

## Running locally

No build tools required. From this folder, run any static file server, e.g.:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

or, with Node installed:

```bash
npx serve .
```

Opening `index.html` directly by double-clicking also works for a quick look,
though a local server is recommended so `fetch`/module-style paths behave the
same way they will in production.

## Deploying

This is a static site, so it deploys as-is to Netlify, Vercel, GitHub Pages,
or Render's static site hosting:

- **Netlify / Vercel**: drag-and-drop the folder, or connect the GitHub repo
  and set the publish directory to the repo root (no build command needed).
- **GitHub Pages**: push to the repo and enable Pages on the `main` branch,
  root folder.

## Still needs your input

- `assets/resume/Ankita-Harihar-Resume.pdf` is a placeholder — replace it with
  your real resume, keeping the same filename (or update
  `js/data.js` → `profile.resumePath` if you rename it).
- `js/data.js` → `profile.email` is a placeholder — set it to the email you
  want listed publicly.
- GitHub repo links for the Multi-PDF RAG Chatbot, TrackMate AI, and Satark
  Vision projects couldn't be verified automatically — add the real URLs in
  `js/data.js` (search for `github: null`).
- Live demo links for the same three projects, if they're deployed anywhere.
- `certifications` array in `js/data.js` is empty on purpose — add entries as
  you earn them; the section stays hidden with an honest empty state until
  then.
- Once deployed, uncomment and set the real `<link rel="canonical">` URL and
  swap the `og:image` meta tag to an absolute URL (both near the top of
  `index.html`) so link previews on LinkedIn/Twitter render correctly.
