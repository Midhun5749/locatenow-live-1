/* ==========================================================================
   LocateNow — script.js
   GSAP + ScrollTrigger animations, Lenis smooth scroll, dynamic content,
   preloader, testimonials slider, FAQ accordion, counters, Formspree form.
   ========================================================================== */
(function () {
  "use strict";

  /* -----------------------------------------------------------------------
     CONFIG — CONTACT FORM (Formspree)
     =======================================================================
     👉 TO ENABLE REAL EMAILS:
        1. Create a free form at https://formspree.io
        2. Replace  your-form-id  in the URL below with your real Formspree ID.
        3. Replace the SAME id in index.html  ->  <form action="...">
        The site works immediately after you change ONLY this endpoint.
        (Until changed it stays in safe DEMO MODE: shows success + resets,
         but does NOT send a real email.)
     ----------------------------------------------------------------------- */
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/your-form-id";

  const hasGSAP = typeof window.gsap !== "undefined";
  if (!hasGSAP) document.documentElement.classList.add("no-gsap");

  /* ---------------------- DATA ---------------------- */
  const solutions = [
    ["car-front", "Vehicle Tracking", "Live location, ignition status and trip playback for any car, bike or truck."],
    ["truck", "Fleet Management", "Monitor entire fleets from one dashboard with utilisation and driver insights."],
    ["fuel", "Fuel Tracking", "Detect refills, drops and theft with accurate fuel-level monitoring."],
    ["user-round", "Personal Tracking", "Compact trackers to keep family members and loved ones safe."],
    ["package", "Asset Tracking", "Protect valuable equipment and cargo with tamper alerts."],
    ["bus", "School Bus Tracking", "Give parents and schools real-time visibility of every route."],
    ["container", "Commercial Fleet", "Purpose-built tracking for logistics and heavy commercial vehicles."],
    ["key-round", "Rental Vehicle Tracking", "Safeguard rental cars with geo-limits and instant recovery."],
  ];

  const features = [
    ["radar", "Real-Time Tracking"], ["route", "Live Route History"], ["shield-check", "Geo-Fencing"],
    ["gauge", "Speed Alerts"], ["fuel", "Fuel Monitoring"], ["cpu", "Engine Status"],
    ["file-bar-chart", "Trip Reports"], ["smartphone", "Mobile App Support"],
    ["monitor", "Desktop Dashboard"], ["cloud", "Cloud Monitoring"],
  ];

  const why = [
    ["wrench", "Professional Installation", "Certified technicians install every device for accuracy and reliability."],
    ["cpu", "Reliable GPS Devices", "Industrial-grade hardware tested for Indian road conditions."],
    ["crosshair", "Accurate Tracking", "Precise, low-latency positioning you can act on."],
    ["users", "Experienced Team", "Over a decade of GPS and fleet expertise behind you."],
    ["badge-indian-rupee", "Affordable Pricing", "Transparent, competitive plans with no hidden costs."],
    ["headphones", "24/7 Support", "Real people on call whenever you need help."],
    ["shield-check", "Trusted Service", "Thousands of installations and renewals, year after year."],
  ];

  const industries = [
    ["truck", "Transport Companies"], ["school", "Schools"], ["package", "Logistics"],
    ["hard-hat", "Construction"], ["key-round", "Rental Cars"], ["building-2", "Corporate Fleets"],
    ["landmark", "Government"], ["tractor", "Agriculture"],
  ];

  const testimonials = [
    ["We cut fuel losses within the first month. LocateNow's monitoring paid for itself.", "Rajesh Kumar", "Fleet Owner, Chennai", "RK"],
    ["Parents finally have peace of mind knowing exactly where every school bus is.", "Sister Mary Thomas", "School Administrator, Vellore", "MT"],
    ["Installation was clean and the dashboard is genuinely easy to use. Great support.", "Anand Prakash", "Logistics Manager", "AP"],
    ["Recovered a stolen vehicle in hours thanks to the live tracking. Highly recommend.", "Suresh Nair", "Rental Business", "SN"],
    ["Ten years of reliable service. That says everything about this team.", "Meena Iyer", "Transport Operator", "MI"],
    ["The geo-fencing alerts keep our construction equipment exactly where it should be.", "Vikram Reddy", "Site Supervisor", "VR"],
  ];

  const faqs = [
    ["How accurate is LocateNow GPS tracking?", "Our devices deliver real-time positioning with high accuracy, updating frequently so you always see precise vehicle location, speed and status."],
    ["Do you provide professional installation?", "Yes. Certified technicians handle every installation to ensure the device works reliably and remains tamper-resistant."],
    ["Can I track multiple vehicles from one account?", "Absolutely. The dashboard is built for fleets — monitor one vehicle or hundreds from a single screen on desktop and mobile."],
    ["Is there a mobile app?", "Yes, LocateNow works across a desktop dashboard and mobile app so you can track on the go."],
    ["What happens when my subscription is due for renewal?", "We send timely reminders before expiry so your tracking never lapses. Renewals are quick and hassle-free."],
    ["Which areas do you serve?", "We serve transport, schools, logistics, construction, corporate fleets and individuals across the region, with support available 24/7."],
  ];

  /* ---------------------- RENDER HELPERS ---------------------- */
  const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; };
  const mount = (id, nodes) => { const c = document.getElementById(id); if (c) nodes.forEach(n => c.appendChild(n)); };

  mount("solutionCards", solutions.map(([ico, t, d], i) => el(
    `<article class="card" data-reveal data-testid="solution-card-${i}">
       <div class="card__ico"><i data-lucide="${ico}"></i></div>
       <h3>${t}</h3><p>${d}</p>
       <span class="card__arrow"><i data-lucide="arrow-up-right"></i></span>
     </article>`)));

  mount("featureGrid", features.map(([ico, t], i) => el(
    `<div class="feat" data-reveal data-testid="feature-${i}"><i data-lucide="${ico}"></i><h4>${t}</h4></div>`)));

  mount("whyList", why.map(([ico, t, d], i) => el(
    `<li class="whyitem" data-reveal data-testid="why-${i}"><i data-lucide="${ico}"></i><h4>${t}</h4><p>${d}</p></li>`)));

  mount("industryGrid", industries.map(([ico, t], i) => el(
    `<div class="ind" data-reveal data-testid="industry-${i}"><i data-lucide="${ico}"></i><h4>${t}</h4></div>`)));

  mount("faqList", faqs.map(([q, a], i) => el(
    `<div class="faq-item" data-testid="faq-item-${i}">
       <button class="faq-q" aria-expanded="false" data-testid="faq-q-${i}"><span>${q}</span><i data-lucide="plus"></i></button>
       <div class="faq-a"><p>${a}</p></div>
     </div>`)));

  mount("tstTrack", testimonials.map(([quote, name, role, initials], i) => el(
    `<div class="tcard" data-testid="testimonial-${i}">
       <div class="tcard__stars">${'<i data-lucide="star"></i>'.repeat(5)}</div>
       <p>“${quote}”</p>
       <div class="tcard__who"><div class="tcard__ava">${initials}</div><div><b>${name}</b><span>${role}</span></div></div>
     </div>`)));

  // dashboard trip bars
  const barVals = [40, 68, 52, 84, 60, 96, 72, 48, 88, 64];
  mount("dashBars", barVals.map((v, i) => el(`<div class="bar ${v > 85 ? 'hi' : ''}" data-h="${v}"></div>`)));

  document.getElementById("year").textContent = new Date().getFullYear();

  // Build all lucide icons
  if (window.lucide) lucide.createIcons();

  /* ---------------------- PRELOADER ---------------------- */
  const preloader = document.getElementById("preloader");
  const fill = document.getElementById("preloaderFill");
  const pct = document.getElementById("preloaderPct");
  let p = 0;
  const tick = setInterval(() => {
    p += Math.random() * 16 + 6;
    if (p >= 100) { p = 100; clearInterval(tick); setTimeout(finishLoad, 350); }
    if (fill) fill.style.width = p + "%";
    if (pct) pct.textContent = Math.floor(p);
  }, 130);

  function finishLoad() {
    preloader && preloader.classList.add("is-done");
    document.body.style.overflow = "";
    startHero();
  }
  document.body.style.overflow = "hidden";

  /* ---------------------- LENIS SMOOTH SCROLL ---------------------- */
  let lenis = null;
  if (window.Lenis && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true, lerp: 0.09 });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    if (hasGSAP && window.ScrollTrigger) {
      lenis.on("scroll", ScrollTrigger.update);
    }
  }

  /* ---------------------- NAV ---------------------- */
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
  onScroll(); window.addEventListener("scroll", onScroll);

  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("mobileMenu");
  const toggleMenu = (open) => {
    toggle.classList.toggle("open", open);
    menu.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => toggleMenu(!menu.classList.contains("open")));

  // smooth anchor nav (works with Lenis)
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (menu.classList.contains("open")) toggleMenu(false);
      if (lenis) lenis.scrollTo(target, { offset: -70 });
      else target.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* ---------------------- CURSOR GLOW ---------------------- */
  const glow = document.getElementById("cursorGlow");
  if (glow && window.matchMedia("(pointer:fine)").matches) {
    window.addEventListener("mousemove", (e) => {
      glow.style.opacity = "1";
      if (hasGSAP) gsap.to(glow, { left: e.clientX, top: e.clientY, duration: .6, ease: "power2.out" });
      else { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }
    });
  }

  /* ---------------------- HERO ENTRANCE ---------------------- */
  function startHero() {
    if (!hasGSAP) return;
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.to(".hero__title .line > span", { y: 0, duration: 1.05, stagger: 0.12 })
      .from(".hero__badge", { y: 20, opacity: 0, duration: .7 }, "-=0.8")
      .to(".hero__badge", { opacity: 1, duration: .01 }, "<")
      .fromTo(".hero__sub, .hero__cta, .hero__stats",
        { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .12 }, "-=0.6");
    // subtle hero parallax on map
    gsap.to(".hero__map", {
      yPercent: 12, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
  }

  /* ---------------------- SCROLL REVEALS ---------------------- */
  if (hasGSAP && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray("[data-reveal]").forEach((node) => {
      gsap.to(node, {
        y: 0, opacity: 1, duration: .9, ease: "power3.out",
        scrollTrigger: { trigger: node, start: "top 88%" }
      });
    });
    gsap.utils.toArray(".reveal-fade").forEach((node) => {
      // handled by hero timeline if inside hero; others fade on load
      if (!node.closest(".hero")) {
        gsap.to(node, { y: 0, opacity: 1, duration: .8, scrollTrigger: { trigger: node, start: "top 90%" } });
      }
    });

    // stagger cards / feats / industries
    [".cards .card", ".feat-grid .feat", ".ind-grid .ind", ".why__list .whyitem"].forEach(sel => {
      gsap.to(sel, {
        y: 0, opacity: 1, duration: .7, ease: "power3.out", stagger: .07,
        scrollTrigger: { trigger: sel.split(" ")[0], start: "top 82%" }
      });
    });

    // dashboard bars grow
    ScrollTrigger.create({
      trigger: "#dashBars", start: "top 85%", once: true,
      onEnter: () => document.querySelectorAll("#dashBars .bar").forEach(b => { b.style.height = b.dataset.h + "%"; })
    });
  } else {
    document.querySelectorAll("#dashBars .bar").forEach(b => { b.style.height = b.dataset.h + "%"; });
  }

  /* ---------------------- COUNTERS ---------------------- */
  const runCounter = (node) => {
    const target = parseFloat(node.dataset.count);
    const suffix = node.dataset.suffix || "";
    const dur = 1600, start = performance.now();
    const step = (now) => {
      const prog = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - prog, 3);
      const val = Math.floor(eased * target);
      node.textContent = val.toLocaleString("en-IN") + (prog === 1 ? suffix : "");
      if (prog < 1) requestAnimationFrame(step);
      else node.textContent = target.toLocaleString("en-IN") + suffix;
    };
    requestAnimationFrame(step);
  };
  const counters = document.querySelectorAll(".stat__num[data-count]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { runCounter(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.5 });
    counters.forEach(c => io.observe(c));
  } else counters.forEach(runCounter);

  /* ---------------------- FAQ ACCORDION ---------------------- */
  document.querySelectorAll(".faq-item").forEach((item) => {
    const q = item.querySelector(".faq-q");
    const a = item.querySelector(".faq-a");
    q.addEventListener("click", () => {
      const open = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(o => {
        if (o !== item) { o.classList.remove("open"); o.querySelector(".faq-a").style.height = "0px"; o.querySelector(".faq-q").setAttribute("aria-expanded", "false"); }
      });
      item.classList.toggle("open", !open);
      q.setAttribute("aria-expanded", String(!open));
      a.style.height = open ? "0px" : a.scrollHeight + "px";
    });
  });

  /* ---------------------- TESTIMONIALS SLIDER ---------------------- */
  const track = document.getElementById("tstTrack");
  const dotsWrap = document.getElementById("tstDots");
  if (track) {
    let perView = window.innerWidth <= 768 ? 1 : (window.innerWidth <= 1024 ? 2 : 3);
    const total = testimonials.length;
    let pages = Math.max(1, total - perView + 1);
    let idx = 0;
    const buildDots = () => {
      dotsWrap.innerHTML = "";
      for (let i = 0; i < pages; i++) {
        const b = document.createElement("button");
        b.setAttribute("data-testid", "tst-dot-" + i);
        b.addEventListener("click", () => { idx = i; go(); reset(); });
        dotsWrap.appendChild(b);
      }
    };
    const go = () => {
      const card = track.querySelector(".tcard");
      if (!card) return;
      const step = card.offsetWidth + 24;
      track.style.transform = `translateX(${-idx * step}px)`;
      dotsWrap.querySelectorAll("button").forEach((d, i) => d.classList.toggle("active", i === idx));
    };
    let timer;
    const reset = () => { clearInterval(timer); timer = setInterval(() => { idx = (idx + 1) % pages; go(); }, 4200); };
    buildDots(); go(); reset();
    window.addEventListener("resize", () => {
      const pv = window.innerWidth <= 768 ? 1 : (window.innerWidth <= 1024 ? 2 : 3);
      if (pv !== perView) { perView = pv; pages = Math.max(1, total - perView + 1); idx = Math.min(idx, pages - 1); buildDots(); go(); reset(); }
    });
  }

  /* ---------------------- CONTACT FORM (Formspree) ---------------------- */
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  if (form) {
    // keep <form action> and JS endpoint in sync
    if (form.getAttribute("action")) form.setAttribute("action", FORMSPREE_ENDPOINT);

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      note.className = "cform__note";
      note.textContent = "";

      if (!form.checkValidity()) { form.reportValidity(); return; }

      const btn = form.querySelector('[type="submit"]');
      const original = btn.innerHTML;
      btn.disabled = true; btn.innerHTML = "Sending...";

      const endpoint = FORMSPREE_ENDPOINT;
      const usingPlaceholder = endpoint.includes("your-form-id");

      try {
        if (usingPlaceholder) {
          // No real endpoint configured yet — simulate a successful submission for demo.
          await new Promise(r => setTimeout(r, 900));
          throw { __placeholder: true };
        }
        const res = await fetch(endpoint, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error("Request failed");
        note.className = "cform__note ok";
        note.textContent = "Thanks! Your message has been sent. We'll be in touch shortly.";
        form.reset();
      } catch (err) {
        if (err && err.__placeholder) {
          note.className = "cform__note ok";
          note.textContent = "Thanks! Your message was received. (Demo mode — add your Formspree ID to receive emails.)";
          form.reset();
        } else {
          note.className = "cform__note err";
          note.textContent = "Something went wrong. Please call us at +91 99940 06681.";
        }
      } finally {
        btn.disabled = false; btn.innerHTML = original;
        if (window.lucide) lucide.createIcons();
      }
    });
  }

  // Refresh ScrollTrigger after everything is laid out
  window.addEventListener("load", () => { if (hasGSAP && window.ScrollTrigger) ScrollTrigger.refresh(); });
})();
