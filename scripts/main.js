/* =====================================================
   Teman Satwa — Main orchestrator
   - Renders dynamic content from TS_DATA
   - Wires up all GSAP animations and ScrollTrigger
   ===================================================== */
(function () {
  "use strict";

  const D = window.TS_DATA || {};
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Register GSAP plugins (defensive: only ones that loaded)
  const plugins = [];
  if (window.ScrollTrigger) plugins.push(ScrollTrigger);
  if (window.SplitText) plugins.push(SplitText);
  if (window.Flip) plugins.push(Flip);
  if (window.Draggable) plugins.push(Draggable);
  if (window.CustomEase) plugins.push(CustomEase);
  if (window.DrawSVGPlugin) plugins.push(DrawSVGPlugin);
  if (window.MorphSVGPlugin) plugins.push(MorphSVGPlugin);
  if (window.TextPlugin) plugins.push(TextPlugin);
  if (window.gsap && plugins.length) gsap.registerPlugin(...plugins);

  /* =====================================================
     1. Render dynamic content
     ===================================================== */
  function renderServices(filter = "all") {
    const grid = document.querySelector("[data-services-grid]");
    if (!grid || !D.services) return;
    const items = filter === "all" ? D.services : D.services.filter(s => s.cat === filter);
    grid.innerHTML = items.map(s => {
      const statusClass =
        s.status === "Emergency" ? "is-emergency" :
        s.status === "By Appointment" ? "is-byappt" :
        s.status === "Limited" ? "is-limited" : "";
      return `
      <article class="service-card" data-cursor-target="cta" data-cat="${s.cat}">
        <div class="service-card__img" style="background-image:url('${s.img}')"></div>
        <div class="service-card__head">
          <span class="service-card__cat">${s.cat} · ${s.type}</span>
          <span class="service-card__status ${statusClass}">${s.status}</span>
        </div>
        <div class="service-card__body">
          <h3 class="service-card__title">${s.name}</h3>
          <p class="service-card__desc">${s.desc}</p>
          <div class="service-card__meta">
            <span><strong>${s.price}</strong></span>
            <span>#${String(s.id).padStart(2, "0")}</span>
          </div>
        </div>
      </article>`;
    }).join("");
    if (window.gsap && !reduced) {
      gsap.from(grid.children, {
        y: 40, opacity: 0, rotation: () => gsap.utils.random(-3, 3),
        duration: 0.7, stagger: 0.06, ease: "power3.out",
        scrollTrigger: { trigger: grid, start: "top 85%" }
      });
    }
  }

  function renderSpecies() {
    const track = document.querySelector("[data-species-track]");
    if (!track || !D.species) return;
    track.innerHTML = D.species.map(s => `
      <article class="species__card" style="background-image:url('${s.img}')" data-cursor-target="cta">
        <div class="species__card-body">
          <span class="species__card-eyebrow">${s.eyebrow}</span>
          <h3 class="species__card-title">${s.name}</h3>
          <ul class="species__card-meta">
            <li><i class="ri-time-line"></i> Visit ${s.visit}</li>
            <li><i class="ri-stethoscope-line"></i> Lead vet · ${s.vet}</li>
            <li><i class="ri-alert-line"></i> ${s.risks.slice(0,2).join(", ")}</li>
          </ul>
        </div>
      </article>
    `).join("");
  }

  function renderDoctors() {
    const grid = document.querySelector("[data-doctors-grid]");
    if (!grid || !D.doctors) return;
    grid.innerHTML = D.doctors.map(d => `
      <article class="doctor-card" data-cursor-target="cta">
        <div class="doctor-card__inner">
          <div class="doctor-card__face doctor-card__face--front" style="background-image:url('${d.img}')">
            <div class="doctor-card__caption">
              <span>${d.role}</span>
              <h4>${d.name}</h4>
            </div>
          </div>
          <div class="doctor-card__face doctor-card__face--back">
            <div>
              <span class="doctor-card__role">${d.role}</span>
              <h4>${d.name}</h4>
              <ul>
                ${d.skills.map(s => `<li><i class="ri-check-line"></i> ${s}</li>`).join("")}
                <li><i class="ri-translate-2"></i> ${d.langs}</li>
                <li><i class="ri-time-line"></i> ${d.years} yrs experience</li>
              </ul>
            </div>
            <div>
              <a href="#book" class="btn btn--accent" data-cursor-target="cta">Book ${d.name.split(" ")[1] || d.name}</a>
              <span class="doctor-card__lic" style="display:block;margin-top:.6rem">Lic. ${d.lic}</span>
            </div>
          </div>
        </div>
      </article>
    `).join("");
  }

  function renderFacility() {
    const track = document.querySelector("[data-facility-track]");
    if (!track || !D.facility) return;
    track.innerHTML = D.facility.map(p => `
      <section class="facility__panel">
        <div class="facility__panel-img" style="background-image:url('${p.img}')"></div>
        <div class="facility__panel-body">
          <span class="facility__panel-num">Room ${p.num}</span>
          <h3 class="facility__panel-title">${p.title}</h3>
          <p>${p.desc}</p>
        </div>
      </section>
    `).join("");
  }

  function renderKnowledge(filter = "all") {
    const grid = document.querySelector("[data-knowledge-grid]");
    if (!grid || !D.knowledge) return;
    const items = filter === "all" ? D.knowledge : D.knowledge.filter(k => k.cat === filter);
    grid.innerHTML = items.map(k => `
      <article class="k-card ${k.span}" style="background-image:url('${k.img}')" data-cursor-target="cta">
        <span class="k-card__tag">${k.cat} · ${k.species}</span>
        <h4>${k.title}</h4>
        <p>3 min read · interactive</p>
      </article>
    `).join("");
    if (window.gsap && !reduced) {
      gsap.from(grid.children, {
        y: 30, opacity: 0,
        clipPath: "inset(100% 0 0 0)",
        duration: 0.8, stagger: 0.06, ease: "power3.out",
        scrollTrigger: { trigger: grid, start: "top 85%" }
      });
    }
  }

  function renderGallery() {
    const grid = document.querySelector("[data-gallery-grid]");
    const marq = document.querySelector("[data-gallery-marquee]");
    if (grid && D.gallery) {
      grid.innerHTML = D.gallery.map(g => `
        <figure class="g-item ${g.span}" data-cursor-target="cta" data-lightbox-src="${g.src}">
          <img src="${g.src}" alt="${g.alt}" loading="lazy" />
        </figure>
      `).join("");
    }
    if (marq && D.gallery) {
      const repeated = [...D.gallery, ...D.gallery, ...D.gallery];
      marq.innerHTML = repeated.map(g => `<img src="${g.src}" alt="${g.alt}" loading="lazy" />`).join("");
    }
  }

  function renderTrust() {
    const grid = document.querySelector("[data-trust-grid]");
    if (!grid || !D.trust) return;
    grid.innerHTML = D.trust.map(t => `
      <div class="trust__cell">
        <i class="${t.i}"></i>
        <h4>${t.t}</h4>
        <p>${t.d}</p>
      </div>
    `).join("");
  }

  function renderReviews() {
    const track = document.querySelector("[data-reviews-track]");
    if (!track || !D.reviews) return;
    const stars = (n) => Array.from({ length: 5 }, (_, i) =>
      `<i class="ri-star-${i < n ? "fill" : "line"}"></i>`).join("");
    track.innerHTML = D.reviews.map(r => `
      <article class="review-card">
        <span class="review-card__service">${r.service}</span>
        <div class="review-card__stars">${stars(r.stars)}</div>
        <p class="review-card__quote">"${r.quote}"</p>
        <div class="review-card__meta">
          <div class="review-card__avatar">${r.name.charAt(0)}</div>
          <div class="review-card__who"><strong>${r.name}</strong><span>${r.pet}</span></div>
        </div>
      </article>
    `).join("");
  }

  function renderTestimonials() {
    const grid = document.querySelector("[data-testimonials-grid]");
    if (!grid || !D.testimonials) return;
    grid.innerHTML = D.testimonials.map(t => `
      <article class="testimonial-card">
        <p class="testimonial-card__quote">"${t.quote}"</p>
        <div class="testimonial-card__who">
          <div class="testimonial-card__avatar">${t.name.charAt(0)}</div>
          <div>
            <div class="testimonial-card__name">${t.name}</div>
            <div class="testimonial-card__role">${t.role}</div>
            <div class="testimonial-card__outcome">${t.outcome}</div>
          </div>
        </div>
      </article>
    `).join("");
  }

  function renderTips() {
    const grid = document.querySelector("[data-tips-grid]");
    if (!grid || !D.tips) return;
    grid.innerHTML = D.tips.map(t => `
      <article class="tip-card">
        <div class="tip-card__head">
          <i class="${t.i}"></i>
          <span class="tip-card__cat">${t.c}</span>
        </div>
        <h4>${t.t}</h4>
        <p>${t.d}</p>
      </article>
    `).join("");
  }

  function renderPromos() {
    const rail = document.querySelector("[data-promos-rail]");
    if (!rail || !D.promos) return;
    rail.innerHTML = D.promos.map(p => `
      <article class="promo-card" style="background-image:url('${p.img}')" data-cursor-target="cta">
        <div class="promo-card__body">
          <span class="promo-card__tag">${p.tag}</span>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <a href="#book" class="btn btn--accent" data-cursor-target="cta">Claim offer <i class="ri-arrow-right-line"></i></a>
        </div>
      </article>
    `).join("");
  }

  /* =====================================================
     2. Filters
     ===================================================== */
  function wireFilters() {
    const sf = document.querySelectorAll(".services__filters .chip");
    sf.forEach(b => b.addEventListener("click", () => {
      sf.forEach(x => x.classList.remove("is-active"));
      b.classList.add("is-active");
      if (window.Flip) {
        const grid = document.querySelector("[data-services-grid]");
        const state = Flip.getState(grid.children);
        renderServices(b.dataset.filter);
        Flip.from(state, { duration: 0.6, ease: "power2.inOut", absolute: true, onEnter: el => gsap.from(el, { opacity: 0, scale: 0.9, duration: 0.5 }) });
      } else {
        renderServices(b.dataset.filter);
      }
    }));

    const kf = document.querySelectorAll(".knowledge__filters .chip");
    kf.forEach(b => b.addEventListener("click", () => {
      kf.forEach(x => x.classList.remove("is-active"));
      b.classList.add("is-active");
      renderKnowledge(b.dataset.filter);
    }));
  }

  /* =====================================================
     3. Preloader
     ===================================================== */
  function preloader() {
    const el = document.querySelector("[data-preloader]");
    if (!el) return Promise.resolve();
    const bar = el.querySelector("[data-preloader-bar]");
    return new Promise(resolve => {
      const finish = () => {
        if (window.gsap) {
          gsap.to(bar, { width: "100%", duration: 0.5, ease: "power2.out" });
          gsap.to(el, { opacity: 0, duration: 0.6, delay: 0.5, ease: "power2.out", onComplete: () => { el.classList.add("is-done"); resolve(); } });
        } else {
          el.classList.add("is-done"); resolve();
        }
      };
      if (window.gsap) {
        gsap.to(bar, { width: "75%", duration: 1.2, ease: "power2.out" });
      }
      if (document.readyState === "complete") finish();
      else window.addEventListener("load", finish, { once: true });
      // Safety net
      setTimeout(finish, 2500);
    });
  }

  /* =====================================================
     4. Navigation
     ===================================================== */
  function nav() {
    const el = document.querySelector("[data-nav]");
    const toggle = document.querySelector("[data-nav-toggle]");
    if (!el) return;
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      el.classList.toggle("is-scrolled", y > 30);
      el.classList.toggle("is-hidden", y > lastY && y > 200);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    if (toggle) toggle.addEventListener("click", () => el.classList.toggle("is-open"));
    el.querySelectorAll("a[href^='#']").forEach(a => a.addEventListener("click", () => el.classList.remove("is-open")));
  }

  /* =====================================================
     5. Hero animation
     ===================================================== */
  function hero() {
    const title = document.querySelector(".hero__title");
    const slides = document.querySelectorAll(".hero__slide");
    const rotators = document.querySelectorAll("[data-hero-rotator] p");

    if (window.gsap && !reduced) {
      // Title stagger
      const lines = title?.querySelectorAll("span") || [];
      gsap.set(lines, { opacity: 0, y: 60, filter: "blur(20px)" });
      gsap.to(lines, { opacity: 1, y: 0, filter: "blur(0)", duration: 1.2, stagger: 0.18, ease: "power3.out", delay: 0.4 });

      // Hero meta + ctas
      gsap.from(".hero__eyebrow", { opacity: 0, y: 16, duration: 0.8, delay: 0.2 });
      gsap.from(".hero__rotator", { opacity: 0, y: 16, duration: 0.8, delay: 1.4 });
      gsap.from(".hero__ctas .btn", { opacity: 0, y: 20, duration: 0.7, stagger: 0.1, delay: 1.6 });
      gsap.from(".hero__meta > div", { opacity: 0, y: 20, duration: 0.7, stagger: 0.1, delay: 1.9 });
      gsap.from(".hero__scroll", { opacity: 0, duration: 0.6, delay: 2.4 });

      // Reveal initial slide via clipPath
      if (slides[0]) {
        gsap.fromTo(slides[0], { clipPath: "inset(50% 30% 50% 30%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "power3.out" });
      }
    }

    // Slide rotation
    let si = 0;
    setInterval(() => {
      slides.forEach(s => s.classList.remove("is-active"));
      si = (si + 1) % slides.length;
      slides[si].classList.add("is-active");
    }, 5000);

    // Quote rotation
    let qi = 0;
    setInterval(() => {
      rotators.forEach(p => p.classList.remove("is-active"));
      qi = (qi + 1) % rotators.length;
      rotators[qi].classList.add("is-active");
    }, 4500);
  }

  /* =====================================================
     6. Counters
     ===================================================== */
  function counters() {
    document.querySelectorAll("[data-counter]").forEach(el => {
      const target = +el.dataset.counter;
      const suffix = el.dataset.suffix || "";
      if (window.gsap && !reduced) {
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2.4,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
          onUpdate() { el.textContent = Math.round(obj.v).toLocaleString() + suffix; }
        });
      } else {
        el.textContent = target.toLocaleString() + suffix;
      }
    });
  }

  /* =====================================================
     7. Marquees (stats, partners, gallery)
     ===================================================== */
  function marquees() {
    if (!window.gsap || reduced) return;
    document.querySelectorAll(".stats__track, .partners__track, [data-gallery-marquee]").forEach(track => {
      const w = track.scrollWidth / 2;
      gsap.to(track, { x: -w, duration: w / 25, ease: "none", repeat: -1 });
    });
  }

  /* =====================================================
     8. Section reveals + theme transitions + parallax
     ===================================================== */
  function reveals() {
    if (!window.gsap || !window.ScrollTrigger || reduced) {
      document.body.dataset.theme = "light";
      return;
    }

    // Apply theme based on current section
    document.querySelectorAll("[data-section][data-theme]").forEach(sec => {
      ScrollTrigger.create({
        trigger: sec,
        start: "top 60%",
        end: "bottom 40%",
        onToggle: (self) => {
          if (self.isActive) document.body.dataset.theme = sec.dataset.theme;
        }
      });
    });

    // Default theme
    document.body.dataset.theme = "light";

    // Generic section header reveal
    gsap.utils.toArray(".section-head").forEach(head => {
      gsap.from(head.children, {
        y: 30, opacity: 0,
        duration: 0.9, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: head, start: "top 85%" }
      });
    });

    // Parallax
    document.querySelectorAll("[data-parallax]").forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.5;
      gsap.to(el, {
        y: () => (1 - speed) * 200,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true }
      });
    });

    // Doctors stagger
    gsap.from(".doctor-card", {
      y: 40, opacity: 0, rotation: -2,
      duration: 0.8, stagger: 0.08, ease: "power3.out",
      scrollTrigger: { trigger: ".doctors__grid", start: "top 80%" }
    });

    // Trust stagger
    gsap.from(".trust__cell", {
      y: 24, opacity: 0,
      duration: 0.7, stagger: 0.06, ease: "power2.out",
      scrollTrigger: { trigger: ".trust__grid", start: "top 80%" }
    });

    // Tips
    gsap.from(".tip-card", {
      y: 24, opacity: 0,
      duration: 0.6, stagger: 0.05, ease: "power2.out",
      scrollTrigger: { trigger: ".tips__grid", start: "top 85%" }
    });

    // Tools
    gsap.from(".tool-card", {
      y: 24, opacity: 0,
      duration: 0.6, stagger: 0.06, ease: "power2.out",
      scrollTrigger: { trigger: ".tools__grid", start: "top 85%" }
    });

    // Testimonials
    gsap.from(".testimonial-card", {
      y: 30, opacity: 0,
      duration: 0.7, stagger: 0.1, ease: "power3.out",
      scrollTrigger: { trigger: ".testimonials__grid", start: "top 85%" }
    });

    // Stats fade in
    gsap.from(".stat", {
      y: 20, opacity: 0,
      duration: 0.7, stagger: 0.06, ease: "power2.out",
      scrollTrigger: { trigger: ".stats__grid", start: "top 80%" }
    });
  }

  /* =====================================================
     9. Species horizontal scroll
     ===================================================== */
  function speciesScroll() {
    const pin = document.querySelector("[data-species-pin]");
    const track = document.querySelector("[data-species-track]");
    if (!pin || !track || !window.ScrollTrigger || reduced) return;
    requestAnimationFrame(() => {
      const total = track.scrollWidth - window.innerWidth + 64;
      gsap.to(track, {
        x: -total,
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${total}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true
        }
      });
    });
  }

  /* =====================================================
     10. Facility horizontal scroll
     ===================================================== */
  function facilityScroll() {
    const pin = document.querySelector("[data-facility-pin]");
    const track = document.querySelector("[data-facility-track]");
    if (!pin || !track || !window.ScrollTrigger || reduced) return;
    requestAnimationFrame(() => {
      const panels = track.querySelectorAll(".facility__panel");
      const total = (panels.length - 1) * window.innerWidth;
      gsap.to(track, {
        x: -total,
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${total}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true
        }
      });
    });
  }

  /* =====================================================
     11. Reviews carousel
     ===================================================== */
  function reviewsCarousel() {
    const track = document.querySelector("[data-reviews-track]");
    const prev = document.querySelector("[data-reviews-prev]");
    const next = document.querySelector("[data-reviews-next]");
    if (!track) return;
    let pos = 0;
    const step = () => {
      const card = track.querySelector(".review-card");
      return card ? card.getBoundingClientRect().width + 24 : 320;
    };
    const move = (delta) => {
      const max = track.scrollWidth - track.parentElement.clientWidth;
      pos = Math.min(Math.max(pos + delta * step(), 0), max);
      if (window.gsap) gsap.to(track, { x: -pos, duration: 0.6, ease: "power2.inOut" });
      else track.style.transform = `translateX(${-pos}px)`;
    };
    prev?.addEventListener("click", () => move(-1));
    next?.addEventListener("click", () => move(1));

    // Draggable for direct gesture
    if (window.Draggable) {
      Draggable.create(track, {
        type: "x",
        bounds: { minX: -(track.scrollWidth - track.parentElement.clientWidth), maxX: 0 },
        inertia: false,
        onPress() { track.classList.add("is-dragging"); },
        onRelease() { track.classList.remove("is-dragging"); pos = -this.x; }
      });
    }

    // Auto-advance
    let auto = setInterval(() => {
      const max = track.scrollWidth - track.parentElement.clientWidth;
      if (pos >= max - 4) { pos = -step(); }
      move(1);
    }, 6000);
    track.addEventListener("mouseenter", () => clearInterval(auto));
  }

  /* =====================================================
     12. Lightbox
     ===================================================== */
  function lightbox() {
    const lb = document.querySelector("[data-lightbox]");
    const img = document.querySelector("[data-lightbox-img]");
    if (!lb || !img) return;
    document.addEventListener("click", (e) => {
      const it = e.target.closest("[data-lightbox-src]");
      if (!it) return;
      img.src = it.dataset.lightboxSrc;
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
      if (window.gsap) gsap.from(img, { scale: 0.9, opacity: 0, duration: 0.5, ease: "power3.out" });
    });
    lb.addEventListener("click", (e) => {
      if (e.target.matches("[data-lightbox-close]")) {
        lb.classList.remove("is-open");
        lb.setAttribute("aria-hidden", "true");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); }
    });
  }

  /* =====================================================
     13. Booking flow (FLIP between steps)
     ===================================================== */
  function booking() {
    const panel = document.querySelector("[data-book-panel]");
    const progress = document.querySelectorAll("[data-book-progress] li");
    if (!panel) return;

    const state = {
      step: 0,
      type: null, animal: null, service: null, doctor: null,
      date: null, time: null, ownerName: "", phone: "", petName: "", petAge: "", notes: ""
    };

    const types = [
      { v: "Consultation", i: "ri-stethoscope-line" },
      { v: "Treatment",    i: "ri-syringe-line" },
      { v: "Grooming",     i: "ri-scissors-2-line" },
      { v: "Emergency",    i: "ri-alarm-warning-line" }
    ];
    const animals = [
      { v: "Dog", i: "ri-bear-smile-line" }, { v: "Cat", i: "ri-bear-smile-line" },
      { v: "Bird", i: "ri-bird-line" }, { v: "Reptile", i: "ri-leaf-line" },
      { v: "Rabbit", i: "ri-bear-smile-line" }, { v: "Horse", i: "ri-mind-map" },
      { v: "Farm", i: "ri-plant-line" }, { v: "Exotic", i: "ri-compass-3-line" }
    ];
    const services = (D.services || []).slice(0, 12);
    const doctors  = D.doctors || [];

    const slots = ["09:00", "10:30", "13:00", "14:30", "16:00", "17:30"];
    const today = new Date();
    const days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(today); d.setDate(d.getDate() + i);
      return { iso: d.toISOString().slice(0,10), label: d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }) };
    });

    const stepHTML = () => {
      switch (state.step) {
        case 0: return `
          <div class="book-step is-active"><h3>What kind of visit?</h3>
          <div class="book-options">
            ${types.map(t => `<button class="book-option ${state.type===t.v?'is-selected':''}" data-set-type="${t.v}"><i class="${t.i}"></i> ${t.v}</button>`).join("")}
          </div></div>`;
        case 1: return `
          <div class="book-step is-active"><h3>Which animal?</h3>
          <div class="book-options">
            ${animals.map(a => `<button class="book-option ${state.animal===a.v?'is-selected':''}" data-set-animal="${a.v}"><i class="${a.i}"></i> ${a.v}</button>`).join("")}
          </div></div>`;
        case 2: return `
          <div class="book-step is-active"><h3>Pick a service</h3>
          <div class="book-options">
            ${services.map(s => `<button class="book-option ${state.service===s.name?'is-selected':''}" data-set-service="${s.name}"><i class="ri-pulse-line"></i> ${s.name}</button>`).join("")}
          </div></div>`;
        case 3: return `
          <div class="book-step is-active"><h3>Choose a doctor</h3>
          <div class="book-options">
            ${doctors.map(d => `<button class="book-option ${state.doctor===d.name?'is-selected':''}" data-set-doctor="${d.name}"><i class="ri-user-heart-line"></i> ${d.name} · <span style="opacity:.6">${d.role}</span></button>`).join("")}
          </div></div>`;
        case 4: return `
          <div class="book-step is-active"><h3>Pick a date &amp; time</h3>
          <div class="book-options" style="margin-bottom:1rem">
            ${days.map(d => `<button class="book-option ${state.date===d.iso?'is-selected':''}" data-set-date="${d.iso}"><i class="ri-calendar-line"></i> ${d.label}</button>`).join("")}
          </div>
          <h3 style="font-size:1.2rem">Time slot</h3>
          <div class="book-options">
            ${slots.map(s => `<button class="book-option ${state.time===s?'is-selected':''}" data-set-time="${s}"><i class="ri-time-line"></i> ${s}</button>`).join("")}
          </div></div>`;
        case 5: return `
          <div class="book-step is-active"><h3>Owner &amp; pet details</h3>
          <form class="book-form" onsubmit="return false;">
            <label><span>Owner name</span><input data-set-ownerName value="${state.ownerName}" required /></label>
            <label><span>WhatsApp number</span><input data-set-phone value="${state.phone}" required placeholder="+62..." /></label>
            <label><span>Pet name</span><input data-set-petName value="${state.petName}" required /></label>
            <label><span>Pet age &amp; breed</span><input data-set-petAge value="${state.petAge}" placeholder="e.g. 3y / Golden Retriever" /></label>
            <label class="full"><span>Symptoms or notes</span><textarea data-set-notes rows="3" placeholder="Anything our team should know in advance...">${state.notes}</textarea></label>
          </form></div>`;
        case 6: return `
          <div class="book-step is-active"><h3>Review your booking</h3>
          <dl class="book-summary">
            <dt>Visit</dt><dd>${state.type} · ${state.service}</dd>
            <dt>Animal</dt><dd>${state.animal}${state.petName ? " · " + state.petName : ""}</dd>
            <dt>Doctor</dt><dd>${state.doctor || "Auto-assign"}</dd>
            <dt>When</dt><dd>${state.date || "—"} · ${state.time || "—"}</dd>
            <dt>Owner</dt><dd>${state.ownerName} · ${state.phone}</dd>
          </dl></div>`;
        case 7: return `
          <div class="book-step is-active book-confirm">
            <i class="ri-check-double-line book-confirm__icon"></i>
            <h3>Booking received</h3>
            <p>Teman Satwa is ready to welcome <strong>${state.petName || "your pet"}</strong>. See you on <strong>${state.date || "your selected date"}</strong> at <strong>${state.time || "your selected time"}</strong>.</p>
            <div class="book-confirm__qr" aria-hidden="true"></div>
            <p style="font-family:var(--f-mono);font-size:.78rem;letter-spacing:.12em;text-transform:uppercase;color:var(--c-leaf)">Confirmation TS-${Math.floor(Math.random()*900000+100000)}</p>
          </div>`;
      }
      return "";
    };

    const render = () => {
      const next = stepHTML();

      // Update progress dots
      progress.forEach((li, i) => {
        li.classList.toggle("is-active", i === state.step);
        li.classList.toggle("is-done", i < state.step);
      });

      // Animate transition
      if (window.gsap && !reduced && panel.children.length) {
        gsap.to(panel, {
          opacity: 0, x: -30, duration: 0.3, ease: "power2.in",
          onComplete: () => {
            panel.innerHTML = next + actionsHTML();
            wireStep();
            gsap.fromTo(panel, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" });
          }
        });
      } else {
        panel.innerHTML = next + actionsHTML();
        wireStep();
      }
    };

    const actionsHTML = () => {
      if (state.step === 7) return `
        <div class="book-actions">
          <button class="btn btn--ghost" data-book-restart><i class="ri-restart-line"></i> Book another</button>
          <a href="#top" class="btn btn--primary">Back to top <i class="ri-arrow-up-line"></i></a>
        </div>`;
      return `
        <div class="book-actions">
          <button class="btn btn--ghost" data-book-back ${state.step===0?'disabled style="opacity:.4;pointer-events:none"':''}><i class="ri-arrow-left-line"></i> Back</button>
          <button class="btn btn--primary" data-book-next>${state.step===6?'Confirm':'Continue'} <i class="ri-arrow-right-line"></i></button>
        </div>`;
    };

    const wireStep = () => {
      panel.querySelectorAll("[data-set-type]").forEach(b => b.addEventListener("click", () => { state.type = b.dataset.setType; renderInline(); }));
      panel.querySelectorAll("[data-set-animal]").forEach(b => b.addEventListener("click", () => { state.animal = b.dataset.setAnimal; renderInline(); }));
      panel.querySelectorAll("[data-set-service]").forEach(b => b.addEventListener("click", () => { state.service = b.dataset.setService; renderInline(); }));
      panel.querySelectorAll("[data-set-doctor]").forEach(b => b.addEventListener("click", () => { state.doctor = b.dataset.setDoctor; renderInline(); }));
      panel.querySelectorAll("[data-set-date]").forEach(b => b.addEventListener("click", () => { state.date = b.dataset.setDate; renderInline(); }));
      panel.querySelectorAll("[data-set-time]").forEach(b => b.addEventListener("click", () => { state.time = b.dataset.setTime; renderInline(); }));
      ["ownerName","phone","petName","petAge","notes"].forEach(k => {
        const f = panel.querySelector(`[data-set-${k}]`);
        if (f) f.addEventListener("input", e => state[k] = e.target.value);
      });
      panel.querySelector("[data-book-next]")?.addEventListener("click", () => { state.step = Math.min(state.step + 1, 7); render(); });
      panel.querySelector("[data-book-back]")?.addEventListener("click", () => { state.step = Math.max(state.step - 1, 0); render(); });
      panel.querySelector("[data-book-restart]")?.addEventListener("click", () => { Object.assign(state, { step: 0, type: null, animal: null, service: null, doctor: null, date: null, time: null, ownerName: "", phone: "", petName: "", petAge: "", notes: "" }); render(); });
    };

    const renderInline = () => {
      // Re-render only the option highlights without reset transition
      panel.querySelectorAll(".book-option").forEach(b => {
        b.classList.remove("is-selected");
        if (b.dataset.setType   === state.type)   b.classList.add("is-selected");
        if (b.dataset.setAnimal === state.animal) b.classList.add("is-selected");
        if (b.dataset.setService=== state.service)b.classList.add("is-selected");
        if (b.dataset.setDoctor === state.doctor) b.classList.add("is-selected");
        if (b.dataset.setDate   === state.date)   b.classList.add("is-selected");
        if (b.dataset.setTime   === state.time)   b.classList.add("is-selected");
      });
    };

    render();
  }

  /* =====================================================
     14. Newsletter
     ===================================================== */
  function newsletter() {
    const f = document.querySelector("[data-newsletter]");
    if (!f) return;
    f.addEventListener("submit", () => {
      const input = f.querySelector("input");
      const btn = f.querySelector("button");
      btn.innerHTML = `<i class="ri-check-line"></i> Subscribed`;
      input.value = "";
      setTimeout(() => { btn.innerHTML = `Subscribe <i class="ri-arrow-right-line"></i>`; }, 2400);
    });
  }

  /* =====================================================
     Boot
     ===================================================== */
  async function boot() {
    renderServices();
    renderSpecies();
    renderDoctors();
    renderFacility();
    renderKnowledge();
    renderGallery();
    renderTrust();
    renderReviews();
    renderTestimonials();
    renderTips();
    renderPromos();
    wireFilters();
    nav();
    counters();
    marquees();
    reveals();
    speciesScroll();
    facilityScroll();
    reviewsCarousel();
    lightbox();
    booking();
    newsletter();
    await preloader();
    hero();

    // Refresh ScrollTrigger after everything renders
    if (window.ScrollTrigger) {
      requestAnimationFrame(() => ScrollTrigger.refresh());
      window.addEventListener("resize", () => ScrollTrigger.refresh());
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
