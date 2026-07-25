# LocateNow — Official Website (PRD)

## Problem Statement
Build the OFFICIAL marketing website for "LocateNow" — a GPS Tracking & Fleet
Management company (10+ years). Premium, corporate, trustworthy (Garmin/Bosch/
Apple/Stripe vibe). Pure static: HTML5 + CSS3 + Vanilla JS + GSAP + Lenis.
NO React / Bootstrap / Tailwind. GitHub Pages ready. NOT e-commerce, NO login.

## Branding (from official logo)
- Primary blue #17A8DF · Deep navy #0E2647/#193866 · Yellow accent #FFDD00 · White
- Headings: Space Grotesk · Body: Inter
- Logo used in navbar, preloader, footer, favicon (logo.png as-is; logo-t.png = transparent variant for dark surfaces)

## User Choices
- Email: info@locatenow.in · WhatsApp: +91 99940 06681 (secondary +91 99946 86680 shown as alt)
- Contact form = Formspree, front-end only. Placeholder endpoint (FORMSPREE_ENDPOINT in script.js + <form action>). DEMO MODE until real ID added.
- Google Map embed centered on Katpadi, Vellore address.

## Architecture
- Static deliverables in /app/frontend/public/: index.html, style.css, script.js, logo.png, logo-t.png, favicon.png, favicon.ico
- Served via CRA dev server (React entry is a no-op: /app/frontend/src/index.js, App.js return null)
- Libraries via CDN: GSAP + ScrollTrigger, Lenis, Lucide icons

## Implemented (2026-07-25)
- Preloader (logo + animated % + progress), cursor glow
- Fixed navbar (transparent -> navy glass on scroll) + fullscreen mobile menu
- Hero: masked line-by-line title reveal, animated SVG GPS map (routes/pins/radar), parallax, counters
- Editorial marquee
- About (numbered manifesto chapters + stat card)
- Solutions (8 cards, hover), Features (10), Why Choose (7), Industries (8)
- Dashboard preview mockup (map, speed gauge, vehicle status, trip bars, notifications)
- Testimonials glass slider (auto-slide + dots), FAQ animated accordion
- Contact (dual phones, email, address, Google Map iframe, Formspree form w/ success + reset)
- Footer + floating WhatsApp
- SEO: meta, Open Graph, Twitter, JSON-LD LocalBusiness; responsive; reduced-motion support
- Tested: testing_agent iteration_1 = 100% frontend pass, no failures

## Backlog / Next (P1/P2)
- P1: Replace Formspree placeholder `your-form-id` with real endpoint (script.js + form action)
- P2: Add real product photography / device images; blog or resources page; multi-language
- P2: Add Google Analytics; sitemap.xml + robots.txt for GitHub Pages
