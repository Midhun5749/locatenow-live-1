# LocateNow — GPS Tracking & Fleet Management Website

The official marketing website for **LocateNow**, a GPS Tracking & Fleet Management
company. Built as a fast, accessible, SEO-optimized **static site** — no build step
required — and ready to deploy on **GitHub Pages** (or any static host).

## Tech Stack
- **HTML5**, **CSS3**, **Vanilla JavaScript** (no framework)
- **GSAP + ScrollTrigger** — premium scroll & entrance animations (via CDN)
- **Lenis** — smooth momentum scrolling (via CDN)
- **Lucide** — icons (via CDN)
- Fonts: **Space Grotesk** (headings) + **Inter** (body)

## File Structure
```
/
├── index.html            # Main single-page site
├── style.css             # All styles (brand tokens, responsive, motion)
├── script.js             # Interactions: preloader, Lenis, GSAP, slider, FAQ, form
├── 404.html              # Branded 404 page
├── robots.txt            # Crawl rules + sitemap reference
├── sitemap.xml           # Sitemap
├── site.webmanifest      # PWA manifest
├── README.md             # This file
├── LICENSE               # MIT license
├── favicon.ico           # Favicon (from logo)
├── favicon.png           # PNG favicon
├── apple-touch-icon.png  # 180x180 iOS icon
├── icon-192.png          # PWA icon
├── icon-512.png          # PWA icon
├── logo.png              # Official logo (original)
└── logo-t.png            # Logo with transparent background (for dark surfaces)
```

## Setup / Local Preview
No dependencies. Just open `index.html`, or serve the folder:
```bash
python3 -m http.server 8080
# visit http://localhost:8080
```

## Configuration (do these before going live)
1. **Contact form (Formspree)** — the form is front-end only.
   - Create a free form at https://formspree.io
   - Replace `your-form-id` in **`index.html`** (`<form action="...">`) **and**
     in **`script.js`** (`FORMSPREE_ENDPOINT`) with your real Formspree ID.
   - Until then it runs in safe **DEMO MODE** (shows success + resets, no email sent).
2. **Domain / URLs** — replace `https://locatenow.in/` in:
   - `index.html` (canonical + Open Graph + schema), `sitemap.xml`, `robots.txt`.
3. **Google Analytics (GA4)** — a commented placeholder sits in `<head>` of
   `index.html`. Uncomment it and replace `G-XXXXXXXXXX` with your Measurement ID.

## Deploy to GitHub Pages
1. Push these files to the repository root (or a `/docs` folder).
2. Repo → **Settings → Pages** → Source: `main` branch (root or `/docs`).
3. GitHub serves the site; `404.html` is used automatically for unknown routes.

## Features
Premium hero with animated GPS map • About & mission • 8 tracking solutions •
10 platform features • Why-choose grid • 8 industries • live dashboard mockup •
auto-sliding testimonials • animated FAQ • contact with Google Map & WhatsApp •
fully responsive • accessible (ARIA, reduced-motion) • SEO (OG, Twitter, JSON-LD).

## Contact
- Phone: +91 99940 06681 · +91 99946 86680
- Email: locatenow.in@gmail.com
- Address: #43/27, 1st Cross Street, Gandhinagar West, Katpadi, Vellore – 632006

## License
Released under the MIT License — see [LICENSE](LICENSE).
