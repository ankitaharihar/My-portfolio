# Ankita Harihar — Portfolio

Personal portfolio of **Ankita Harihar**, AI Engineer and backend developer (B.Tech CSE, 2026).
Plain HTML, CSS and JavaScript: no framework, no build step.

**Live:** https://ankita-harihar.ankitaharihar81.workers.dev/

## Highlights

- **Projects** shown as spotlight cards (a vanilla JS port of React Bits' ChromaGrid), each with a full case study: problem, solution, architecture, challenges and what I learned
- **Skills** as two animated, draggable logo loops (a vanilla JS port of React Bits' LogoLoop), with brand icons from [Simple Icons](https://simpleicons.org)
- **Contact form** that delivers messages by email through [Web3Forms](https://web3forms.com), no backend needed
- Experience, education, certifications and resume download
- Responsive, keyboard accessible, and respects "reduce motion"

## Structure

```
.
├── index.html          Page markup and sections
├── css/style.css       Design system and component styles
├── js/
│   ├── data.js         ← All editable content (projects, skills, experience…)
│   ├── icons.js        Brand icons for the skills loop (generated)
│   ├── components.js   LogoLoop and ChromaGrid
│   └── main.js         Rendering and interactions
└── assets/
    ├── images/         Photo and project covers (.webp + .jpg)
    └── resume/         Ankita-Harihar-Resume.pdf
```

## Updating content

Almost everything on the page is read from `js/data.js`. To add a project, skill or
certification, edit that file. A new skill shows up in the logo loop automatically.

## Running locally

Open `index.html` in a browser, or run a small server from this folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Deploying

Static site, deployed on **Cloudflare Workers** (static assets). To update: upload this folder again as a
new deployment (Workers & Pages → project → Create deployment).
