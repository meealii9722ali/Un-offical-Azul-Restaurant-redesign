# Azul Restaurant — Website

Landing page for **Azul Restaurant** — fresh Mexican food in Mill Creek, WA.
Rebuilt from a design mockup, coded section by section.

## Tech stack
- HTML5 + CSS3 (custom design system on top of Bootstrap)
- [Bootstrap 5.3](https://getbootstrap.com/) — navbar, grid, buttons, collapse (local copy in `vendor/`)
- [jQuery 3.7](https://jquery.com/) — scroll effects, scrollspy, mobile menu (local copy in `vendor/`)

> Bootstrap and jQuery are bundled locally in `vendor/` — no CDN or internet connection needed.

## Sections built so far
- [x] Header — sticky Bootstrap navbar, serif logo, nav links, teal **Order Online** CTA
- [x] Hero — food background, headline, **View Menu** / **Order Online** buttons
- [x] Info bar — hours · address · phone · directions (teal strip)
- [x] Popular Dishes — 4 cards with photos, prices and **Add to Cart** buttons
  - quantity stepper (− / +) appears on the card once added
  - header cart icon (always visible, also on mobile) opens a **cart dialog**: items, quantities, subtotal, remove / clear
  - cart is saved in `localStorage`, so it survives a page reload
- [x] Happy Hour / Gift Cards — two bordered boxes; Happy Hour takes 70% width on desktop, stacks on mobile
- [x] Contact + Footer — contact form (jQuery toast on submit), Hours & Location, copyright bar

## Run locally
No build step, no dependencies — pick whichever is easiest:

**Option 1 — just double-click `index.html`**
Works offline in any modern browser. Nothing to install.

**Option 2 — Node (no `npm install` needed):**
```bash
npm start        # or: node server.js
```
Then open **http://localhost:4173** — a tiny zero-dependency server (`server.js`) is included.

**Option 3 — VS Code / GitHub Codespaces (auto-reload while you edit):**
Install the **Live Server** extension → right-click `index.html` → **Open with Live Server**.

**Option 4 — Python (if you prefer):**
```bash
python3 -m http.server 4173
```

**Option 5 — no computer at all:**
Publish free with **GitHub Pages**: repo → Settings → Pages → Deploy from `main` / root.

## Structure
```
azul-restaurant/
├── index.html          # Page markup
├── styles.css          # Custom styles (design tokens, sections)
├── script.js           # jQuery interactions
├── server.js           # Zero-dependency static server (npm start)
├── package.json        # npm start script
├── assets/             # Images
└── vendor/             # bootstrap.min.css, bootstrap.bundle.min.js, jquery.min.js
```
