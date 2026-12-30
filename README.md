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
- [x] Happy Hour + Gift Cards — two separate bordered boxes, Happy Hour takes 70% of the row on desktop
  - each happy hour time slot is its own box and shows **On now** / **Up next** using the restaurant's local time
  - **Purchase Gift Cards** opens a dialog: choose $25 / $50 / $75 / $100, it goes into the same cart
- [ ] Contact + Footer

## Run locally
No build step — just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 4173
# then open http://localhost:4173
```

## Structure
```
azul-restaurant/
├── index.html          # Page markup
├── styles.css          # Custom styles (design tokens, sections)
├── script.js           # jQuery interactions
├── assets/             # Images
└── vendor/             # bootstrap.min.css, bootstrap.bundle.min.js, jquery.min.js
```

## Photo credit
- Happy hour margarita: [jose luis Umana on Pexels](https://www.pexels.com/photo/refreshing-classic-margarita-with-lime-garnish-32912253/)
