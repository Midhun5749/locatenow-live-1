/* ==========================================================================
   LocateNow — script.js
   GSAP + ScrollTrigger animations, Lenis smooth scroll, dynamic content,
   preloader, testimonials slider, FAQ accordion, counters, Formspree form.
   ========================================================================== */
(function () {
  "use strict";

  /* -----------------------------------------------------------------------
     CONFIG — CONTACT FORM (Formspree) — LIVE
     =======================================================================
     Submissions POST to the Formspree endpoint below and are delivered to
     the email configured on that Formspree form (locatenow.in@gmail.com).
     ----------------------------------------------------------------------- */
  const CONTACT_EMAIL = "locatenow.in@gmail.com";
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/mnjelzgw";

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

  // Premium gold gradient star (fill comes from #goldGrad defined in index.html)
  const GOLD_STAR = '<svg class="gstar" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.3l2.83 5.73 6.32.92-4.57 4.46 1.08 6.29L12 17.9l-5.66 2.98 1.08-6.29L2.85 8.95l6.32-.92z"/></svg>';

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
       <div class="tcard__stars">${GOLD_STAR.repeat(5)}</div>
       <p>“${quote}”</p>
       <div class="tcard__who">
         <div class="tcard__ava">${initials}</div>
         <div><b>${name}</b><span>${role}</span>
           <span class="tcard__verified"><i data-lucide="badge-check"></i> Verified Customer</span>
         </div>
       </div>
     </div>`)));

  // premium trust rating badge above testimonials
  const ratingBadge = document.getElementById("ratingBadge");
  if (ratingBadge) ratingBadge.innerHTML =
    `<span class="rating-badge__stars">${GOLD_STAR.repeat(5)}</span>` +
    `<span class="rating-badge__text"><b>5.0</b> Rated by Our Customers</span>`;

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
  // Only run Lenis on desktop pointers. On touch devices we use the browser's
  // native (GPU-accelerated) smooth scrolling — far smoother on Android/iOS.
  const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isDesktop = matchMedia("(hover: hover) and (pointer: fine)").matches && window.innerWidth > 768;
  let lenis = null;
  if (window.Lenis && isDesktop && !prefersReduced) {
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
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("mobileMenu");
  const toggleMenu = (open) => {
    toggle.classList.toggle("open", open);
    menu.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => toggleMenu(!menu.classList.contains("open")));

  // Single, non-stacking smooth scroll to a section (Lenis on desktop, native on mobile)
  const NAV_OFFSET = 64;
  const goTo = (target) => {
    if (lenis) { lenis.scrollTo(target, { offset: -NAV_OFFSET }); return; }
    const y = target.getBoundingClientRect().top + window.pageYOffset - NAV_OFFSET;
    window.scrollTo({ top: y, behavior: prefersReduced ? "auto" : "smooth" });
  };

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const wasOpen = menu.classList.contains("open");
      if (wasOpen) toggleMenu(false);
      // If the mobile menu was open, wait one frame so its close animation and the
      // scroll don't compete (prevents stutter). Native scrollTo auto-cancels any
      // in-flight scroll, so repeated taps simply retarget instead of stacking.
      if (wasOpen) requestAnimationFrame(() => setTimeout(() => goTo(target), 60));
      else goTo(target);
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
    // subtle hero parallax on map (desktop only — avoids repaint jank on mobile)
    if (isDesktop) {
      gsap.to(".hero__map", {
        yPercent: 12, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
      });
    }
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

  /* ---------------------- LIVE FLEET DASHBOARD ----------------------
     Premium GPS fleet visualization: a vehicle drives multiple realistic routes
     across a stylized street map. Position + heading are derived from the SVG
     path via getPointAtLength(); the travelled portion glows brighter while the
     remaining route stays dim. Telemetry (speed, distance, status, GPS) updates
     live and a new route loads each time the vehicle arrives. Loops forever. */
  function initFleetDashboard() {
    const routeEl = document.getElementById("dashRoute");
    const travEl = document.getElementById("dashTravelled");
    const glowEl = document.getElementById("dashGlow");
    const veh = document.getElementById("dashVeh");
    const origin = document.getElementById("dvOrigin");
    const dest = document.getElementById("dvDest");
    if (!routeEl || !veh || typeof routeEl.getTotalLength !== "function") return;

    const elSpeed = document.getElementById("dvSpeed");
    const elDist = document.getElementById("dvDist");
    const elGps = document.getElementById("dvGps");
    const elUpdated = document.getElementById("dvUpdated");
    const elStatus = document.getElementById("dvStatus");
    const elRoute = document.getElementById("dvRoute");

    const routes = [
      { from: "Warehouse",      to: "Customer", d: "M60 300 C130 260 150 200 220 190 S340 170 400 92" },
      { from: "Chennai",        to: "Vellore",  d: "M40 96 C130 120 180 200 262 210 S400 236 466 182" },
      { from: "Office",         to: "Client",   d: "M72 60 C150 118 160 214 250 246 S380 280 448 298" },
      { from: "Service Center", to: "Vehicle",  d: "M452 64 C360 108 340 190 262 210 S120 250 60 300" },
    ];

    let len = 0, ri = -1, odo = 128.4; // km odometer

    const loadRoute = (i) => {
      const r = routes[i];
      routeEl.setAttribute("d", r.d); travEl.setAttribute("d", r.d); glowEl.setAttribute("d", r.d);
      len = routeEl.getTotalLength();
      [travEl, glowEl].forEach(p => { p.style.strokeDasharray = len; p.style.strokeDashoffset = len; });
      const p0 = routeEl.getPointAtLength(0), p1 = routeEl.getPointAtLength(len);
      origin.setAttribute("transform", `translate(${p0.x} ${p0.y})`);
      dest.setAttribute("transform", `translate(${p1.x} ${p1.y})`);
      if (elRoute) elRoute.textContent = `${r.from} → ${r.to}`;
    };

    const placeVeh = (dist) => {
      dist = Math.max(0, Math.min(len, dist));
      const p = routeEl.getPointAtLength(dist);
      const a = routeEl.getPointAtLength(Math.min(len, dist + 2)); // tangent
      const ang = Math.atan2(a.y - p.y, a.x - p.x) * 180 / Math.PI;
      veh.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${ang})`);
    };
    const setSpeed = (v) => { if (elSpeed) elSpeed.textContent = Math.max(0, Math.round(v)); };
    const setDist = () => { if (elDist) elDist.textContent = odo.toFixed(1) + " km"; };
    setDist();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      loadRoute(0);
      travEl.style.strokeDashoffset = len * 0.55; glowEl.style.strokeDashoffset = len * 0.55;
      placeVeh(len * 0.55); setSpeed(62);
      return;
    }

    let phase = "drive", t0 = performance.now(), last = performance.now();
    let speed = 62, speedTarget = 62, lastSpeedChange = 0;
    const DRIVE_MS = 9000, PAUSE_MS = 2600;

    const nextRoute = () => {
      ri = (ri + 1) % routes.length;
      loadRoute(ri);
      phase = "drive"; t0 = performance.now();
      speed = speedTarget = 60 + Math.random() * 6;
      if (elStatus) { elStatus.className = "tele__badge tele__badge--moving"; elStatus.innerHTML = '<span class="live-dot"></span> Moving'; }
      if (elGps) elGps.textContent = "Strong";
    };
    nextRoute();

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      if (phase === "drive") {
        if (now - lastSpeedChange > 1600) { speedTarget = 58 + Math.random() * 8; lastSpeedChange = now; }
        speed += (speedTarget - speed) * Math.min(1, dt * 3);
        odo += speed * dt / 3600; setDist(); setSpeed(speed);
        const p = Math.min(1, (now - t0) / DRIVE_MS);
        const eased = p * p * (3 - 2 * p);         // ease-in / ease-out
        const d = eased * len;
        travEl.style.strokeDashoffset = len - d;
        glowEl.style.strokeDashoffset = len - d;
        placeVeh(d);
        if (elUpdated) elUpdated.textContent = "Just now";
        if (p >= 1) {
          phase = "pause"; t0 = now;
          if (elStatus) { elStatus.className = "tele__badge tele__badge--arrived"; elStatus.innerHTML = '<span class="live-dot live-dot--y"></span> Arrived'; }
        }
      } else {
        speed += (0 - speed) * Math.min(1, dt * 4); setSpeed(speed);
        if (now - t0 > PAUSE_MS) nextRoute();
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }
  initFleetDashboard();

  /* ---------------------- BUSINESS HOURS (live, based on visitor local time) ----------
     Mon–Sat 10:00 AM – 8:00 PM, Sunday closed. Status is computed, never hardcoded. */
  function initBusinessHours() {
    const dot = document.getElementById("bhDot");
    const statusEl = document.getElementById("bhStatus");
    const subEl = document.getElementById("bhSub");
    const clockEl = document.getElementById("bhClock");
    const dayEl = document.getElementById("bhDay");
    const rows = document.querySelectorAll("[data-bh-day]");
    if (!statusEl) return;

    const OPEN = 10, CLOSE = 20; // 10:00 – 20:00
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const pad = (n) => (n < 10 ? "0" + n : "" + n);
    const fmt = (d) => {
      let h = d.getHours(); const ap = h >= 12 ? "PM" : "AM"; let hh = h % 12; if (hh === 0) hh = 12;
      return hh + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds()) + " " + ap;
    };

    const update = () => {
      const now = new Date();
      const day = now.getDay();                       // 0 = Sun … 6 = Sat
      const h = now.getHours() + now.getMinutes() / 60;
      if (clockEl) clockEl.textContent = fmt(now);
      if (dayEl) dayEl.textContent = days[day];

      rows.forEach((r) => {
        const set = r.getAttribute("data-bh-day");
        const active = set === "1-6" ? (day >= 1 && day <= 6) : (String(day) === set);
        r.classList.toggle("is-today", active);
      });

      const isSunday = day === 0;
      const isOpen = !isSunday && h >= OPEN && h < CLOSE;

      if (isOpen) {
        dot.className = "bh__dot bh__dot--open";
        statusEl.textContent = "OPEN NOW";
        statusEl.className = "bh__status bh__status--open";
        subEl.textContent = "Closes at 8:00 PM";
      } else {
        dot.className = "bh__dot bh__dot--closed";
        statusEl.textContent = "CLOSED";
        statusEl.className = "bh__status bh__status--closed";
        if (isSunday) subEl.textContent = "Opens Monday at 10:00 AM";
        else if (h < OPEN) subEl.textContent = "Opens today at 10:00 AM";
        else subEl.textContent = (day === 6) ? "Opens Monday at 10:00 AM" : "Opens tomorrow at 10:00 AM";
      }
    };
    update();
    setInterval(update, 1000);
  }
  initBusinessHours();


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

      // set reply-to so replies go back to the sender
      const fd = new FormData(form);
      const senderEmail = fd.get("email");
      if (senderEmail) fd.set("_replyto", senderEmail);

      try {
        // Real submission to Formspree
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          body: fd,
          headers: { Accept: "application/json" },
        });
        if (!res.ok) {
          let msg = "Request failed";
          try { const data = await res.json(); if (data && data.errors) msg = data.errors.map(x => x.message).join(", "); } catch (_) {}
          throw new Error(msg);
        }
        note.className = "cform__note ok";
        note.textContent = "Thanks! Your message has been sent. We'll be in touch shortly.";
        form.reset();
      } catch (err) {
        note.className = "cform__note err";
        note.textContent = "Something went wrong. Please call +91 99940 06681 or email " + CONTACT_EMAIL + ".";
      } finally {
        btn.disabled = false; btn.innerHTML = original;
        if (window.lucide) lucide.createIcons();
      }
    });
  }

  // Refresh ScrollTrigger after everything is laid out
  window.addEventListener("load", () => { if (hasGSAP && window.ScrollTrigger) ScrollTrigger.refresh(); });
})();
