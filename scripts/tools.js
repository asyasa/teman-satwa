/* =====================================================
   Interactive Tools
   - Health Quiz, Symptom Checker, Vaccine Tracker,
     Grooming Selector, Species Profile.
   - All open inside the shared modal.
   ===================================================== */
(function () {
  const modal = document.querySelector("[data-modal]");
  const body = document.querySelector("[data-modal-body]");
  if (!modal || !body) return;

  const open = (html) => {
    body.innerHTML = html;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (window.gsap) {
      gsap.from(modal.querySelector(".modal__shell"), { y: 40, opacity: 0, duration: 0.6, ease: "power3.out" });
    }
  };

  const close = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    body.innerHTML = "";
  };

  modal.addEventListener("click", (e) => {
    if (e.target.matches("[data-modal-close]")) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) close();
  });

  /* -------------------- Quiz -------------------- */
  const quiz = {
    questions: [
      { q: "What type of animal do you have?", opts: [
        { t: "Dog", v: 4 }, { t: "Cat", v: 4 }, { t: "Bird", v: 3 }, { t: "Reptile", v: 3 },
        { t: "Small mammal", v: 3 }, { t: "Fish", v: 3 }, { t: "Horse", v: 4 }, { t: "Farm animal", v: 4 }
      ]},
      { q: "How often does your pet eat normally per day?", opts: [
        { t: "Always normal", v: 4 }, { t: "Sometimes skips", v: 3 }, { t: "Rarely eats", v: 1 }, { t: "Stopped eating", v: 0 }
      ]},
      { q: "Have you noticed any behavioral changes recently?", opts: [
        { t: "No change", v: 4 }, { t: "Slightly less active", v: 3 }, { t: "Very lethargic", v: 1 }, { t: "Aggressive / unusual", v: 0 }
      ]},
      { q: "When was the last vaccination?", opts: [
        { t: "Within 1 year", v: 4 }, { t: "1–2 years ago", v: 2 }, { t: "More than 2 years", v: 1 }, { t: "Never vaccinated", v: 0 }
      ]},
      { q: "Are there any visible physical symptoms?", opts: [
        { t: "None", v: 4 }, { t: "Mild (fur loss, minor discharge)", v: 3 }, { t: "Moderate (limping, vomiting)", v: 1 }, { t: "Severe (bleeding, seizures)", v: 0 }
      ]},
      { q: "Does your pet spend time outdoors or near other animals?", opts: [
        { t: "Indoor only", v: 4 }, { t: "Supervised outdoor", v: 3 }, { t: "Free roaming", v: 2 }, { t: "Farm / zoo environment", v: 2 }
      ]}
    ],
    state: { idx: 0, score: 0, picks: [] },
    render() {
      const total = this.questions.length;
      const i = this.state.idx;
      const last = i >= total;
      const pct = last ? 100 : Math.round((i / total) * 100);
      let inner = "";
      if (!last) {
        const q = this.questions[i];
        inner = `
          <div class="quiz-step is-active">
            <p class="symptom-back">Question ${i + 1} of ${total}</p>
            <h3 class="quiz-step__q">${q.q}</h3>
            <div class="quiz-options">
              ${q.opts.map((o, k) => `<button class="quiz-option" data-quiz-pick="${k}">${o.t}</button>`).join("")}
            </div>
          </div>`;
      } else {
        const score = this.state.score;
        const max = total * 4;
        const ratio = score / max;
        let kind = "is-green", title = "Healthy", badge = "Routine wellness";
        let msg = "Your pet looks happy and healthy. Schedule a routine wellness check within the next 6 months.";
        if (ratio < 0.45) { kind = "is-red"; title = "High Risk"; badge = "Emergency"; msg = "Several signals are concerning. We recommend an emergency consultation today — call our 24/7 hotline."; }
        else if (ratio < 0.72) { kind = "is-yellow"; title = "Needs Attention"; badge = "Within the week"; msg = "A few signs warrant a closer look. Book a consultation within the week."; }
        inner = `
          <div class="quiz-result ${kind}">
            <span class="quiz-result__badge">${badge}</span>
            <h3>${title}</h3>
            <p><strong>${score}</strong> / ${max} points · ${msg}</p>
            <a href="#book" class="btn btn--primary" data-modal-close>Book now <i class="ri-arrow-right-line"></i></a>
          </div>`;
      }
      body.innerHTML = `
        <header class="tool-modal__head">
          <h2 class="tool-modal__title">How healthy is your pet right now?</h2>
          <p class="tool-modal__sub">Six quick questions, instant traffic-light score.</p>
          <div class="tool-modal__progress"><span style="width:${pct}%"></span></div>
        </header>
        ${inner}
        ${last ? "" : `
        <div class="quiz-actions">
          <button class="btn btn--ghost" data-quiz-back ${i === 0 ? "disabled style='opacity:.4;pointer-events:none'" : ""}>Back</button>
          <span class="symptom-back">Tap an option to continue →</span>
        </div>`}
      `;
      // Animate progress bar with GSAP
      if (window.gsap) {
        gsap.from(body.querySelector(".tool-modal__progress span"), { width: 0, duration: 0.7, ease: "power2.out" });
        if (last) gsap.from(body.querySelector(".quiz-result"), { scale: 0.92, opacity: 0, duration: 0.7, ease: "back.out(1.5)" });
        else gsap.from(body.querySelectorAll(".quiz-option"), { y: 20, opacity: 0, duration: 0.45, stagger: 0.06, ease: "power2.out" });
      }
      // Listeners
      body.querySelectorAll("[data-quiz-pick]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const k = +btn.dataset.quizPick;
          this.state.score += this.questions[i].opts[k].v;
          this.state.picks[i] = k;
          this.state.idx++;
          this.render();
        });
      });
      const back = body.querySelector("[data-quiz-back]");
      if (back) back.addEventListener("click", () => {
        if (this.state.idx > 0) {
          this.state.idx--;
          this.state.score -= this.questions[this.state.idx].opts[this.state.picks[this.state.idx] || 0].v;
          this.render();
        }
      });
    },
    start() {
      this.state = { idx: 0, score: 0, picks: [] };
      open("");
      this.render();
    }
  };

  /* -------------------- Symptom Checker -------------------- */
  const symptoms = {
    tree: {
      root: {
        title: "What kind of symptom?",
        opts: [
          { t: "Digestive (vomiting, diarrhea, no appetite)", to: "digest" },
          { t: "Respiratory (labored breathing, coughing)",   to: "resp" },
          { t: "Neurological (seizures, head tilt, balance)", to: "neuro" },
          { t: "Skin (fur loss, rash, wounds)",                to: "skin" },
          { t: "Behavioral (aggression, hiding, vocalizing)", to: "behav" },
          { t: "EMERGENCY: unconscious, poison, snake bite",   to: "er", er: true }
        ]
      },
      digest: { title: "How severe?", opts: [
        { t: "One episode, otherwise normal", to: "self" },
        { t: "More than 24h or repeating",     to: "soon" },
        { t: "Blood, can't keep water down",  to: "er", er: true }
      ]},
      resp: { title: "How severe?", opts: [
        { t: "Mild cough, normal energy",   to: "soon" },
        { t: "Fast / labored breathing",    to: "er", er: true },
        { t: "Blue gums or collapse",       to: "er", er: true }
      ]},
      neuro: { title: "When did it start?", opts: [
        { t: "Mild head tilt — minutes ago", to: "soon" },
        { t: "Active seizure right now",      to: "er", er: true },
        { t: "Lost balance after trauma",     to: "er", er: true }
      ]},
      skin: { title: "How does it look?", opts: [
        { t: "Small patch, mild itch",      to: "self" },
        { t: "Open wound or hot spot",       to: "soon" },
        { t: "Heavy bleeding, deep wound",   to: "er", er: true }
      ]},
      behav: { title: "What changed?", opts: [
        { t: "Hiding more than usual",       to: "self" },
        { t: "Sudden aggression",            to: "soon" },
        { t: "Disoriented / unresponsive",   to: "er", er: true }
      ]},
      self:  { result: { kind: "green", title: "Self-care recommended", text: "Monitor for 24–48h, hydration and rest. Book a wellness visit if symptoms persist." } },
      soon:  { result: { kind: "yellow", title: "Schedule within 48 hours", text: "Symptoms suggest a non-urgent visit is warranted. Book a consultation soon." } },
      er:    { result: { kind: "red", title: "Call emergency NOW", text: "These signs are time-critical. Call +62 800-SATWA-24 immediately or head to our ER." } }
    },
    state: { history: ["root"] },
    render() {
      const cur = this.state.history[this.state.history.length - 1];
      const node = this.tree[cur];
      let inner;
      if (node.result) {
        const r = node.result;
        const kindClass = r.kind === "red" ? "is-red" : r.kind === "yellow" ? "is-yellow" : "is-green";
        inner = `
          <div class="quiz-result ${kindClass}">
            <span class="quiz-result__badge">${r.kind.toUpperCase()}</span>
            <h3>${r.title}</h3>
            <p>${r.text}</p>
            ${r.kind === "red"
              ? `<a href="tel:+62800728922" class="btn btn--accent" style="background:#E54B33;color:#fff"><i class="ri-phone-fill"></i> Call emergency now</a>`
              : `<a href="#book" class="btn btn--primary" data-modal-close>Book a visit <i class="ri-arrow-right-line"></i></a>`}
          </div>`;
      } else {
        inner = `
          <h3 class="quiz-step__q">${node.title}</h3>
          <div class="symptom-tree">
            ${node.opts.map((o, k) => `<button class="symptom-btn ${o.er ? "is-emergency" : ""}" data-sym-go="${o.to}">${o.t}<i class="ri-arrow-right-line"></i></button>`).join("")}
          </div>`;
      }
      body.innerHTML = `
        <header class="tool-modal__head">
          <h2 class="tool-modal__title">Something feels wrong — what should I do?</h2>
          <p class="tool-modal__sub">A short triage tree to help you decide if it's an emergency.</p>
        </header>
        ${this.state.history.length > 1
          ? `<button class="symptom-back" data-sym-back><i class="ri-arrow-left-line"></i> Back</button>`
          : ""}
        ${inner}
      `;
      if (window.gsap) {
        gsap.from(body.querySelectorAll(".symptom-btn, .quiz-result"), { y: 16, opacity: 0, duration: 0.5, stagger: 0.05, ease: "power2.out" });
      }
      body.querySelectorAll("[data-sym-go]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.state.history.push(btn.dataset.symGo);
          this.render();
        });
      });
      const back = body.querySelector("[data-sym-back]");
      if (back) back.addEventListener("click", () => {
        this.state.history.pop();
        this.render();
      });
    },
    start() {
      this.state = { history: ["root"] };
      open("");
      this.render();
    }
  };

  /* -------------------- Vaccine Tracker -------------------- */
  const vaccine = {
    plans: {
      Dog: [
        { t: "DA2PP — Puppy Series", d: "6, 9 and 12 weeks of age (3 doses)" },
        { t: "Rabies",               d: "First dose at 12 weeks, then annually" },
        { t: "Leptospirosis",         d: "Annual booster — high risk in flood season" },
        { t: "Bordetella",            d: "Annual — required for boarding/training" },
        { t: "Heartworm test",        d: "Annual blood test" },
        { t: "Deworming",             d: "Every 3 months" }
      ],
      Cat: [
        { t: "FVRCP",          d: "8, 12 and 16 weeks; booster every 3 years" },
        { t: "FeLV",           d: "Annual for outdoor cats" },
        { t: "Rabies",         d: "Annual" },
        { t: "FIV test",       d: "Yearly for outdoor cats" },
        { t: "Deworming",      d: "Every 6 months" }
      ],
      Bird: [
        { t: "Polyomavirus",         d: "Initial series + annual booster" },
        { t: "Pacheco's Disease",     d: "Annual" },
        { t: "Newcastle Disease",     d: "Annual" },
        { t: "Beak & feather panel",  d: "Annual" }
      ],
      Reptile: [
        { t: "Salmonella screening",  d: "Annual" },
        { t: "Herpes (tortoise)",     d: "Annual" },
        { t: "NIDV (snake)",           d: "Annual" },
        { t: "Parasite panel",         d: "Bi-annually" }
      ]
    },
    state: { species: "Dog" },
    render() {
      const list = this.plans[this.state.species];
      body.innerHTML = `
        <header class="tool-modal__head">
          <h2 class="tool-modal__title">Is your pet up to date?</h2>
          <p class="tool-modal__sub">Tick the shots you've completed — we'll show what's missing.</p>
        </header>
        <div class="vac-pick">
          ${Object.keys(this.plans).map(s =>
            `<button class="chip ${s === this.state.species ? "is-active" : ""}" data-vac-species="${s}">${s}</button>`
          ).join("")}
        </div>
        <div class="vac-timeline">
          ${list.map((v, k) => `
            <div class="vac-item" data-vac-item>
              <h5>${v.t}</h5>
              <p>${v.d}</p>
              <label><input type="checkbox" data-vac-check> Mark as completed</label>
            </div>
          `).join("")}
        </div>
        <div style="margin-top:1.5rem;text-align:right">
          <a href="#book" class="btn btn--primary" data-modal-close>Schedule missing shots <i class="ri-arrow-right-line"></i></a>
        </div>
      `;
      body.querySelectorAll("[data-vac-species]").forEach(b =>
        b.addEventListener("click", () => { this.state.species = b.dataset.vacSpecies; this.render(); })
      );
      body.querySelectorAll("[data-vac-check]").forEach(c => {
        c.addEventListener("change", (e) => {
          const item = e.target.closest("[data-vac-item]");
          item.classList.toggle("is-checked", e.target.checked);
          if (e.target.checked && window.gsap) {
            // confetti burst
            for (let i = 0; i < 12; i++) {
              const dot = document.createElement("span");
              dot.style.cssText = "position:fixed;width:8px;height:8px;border-radius:50%;pointer-events:none;z-index:1100;background:" + ["#F4A847","#4E9A6C","#1A3C2E","#D4EAD0"][i % 4];
              const r = item.getBoundingClientRect();
              dot.style.left = r.left + 8 + "px";
              dot.style.top = r.top + 8 + "px";
              document.body.appendChild(dot);
              gsap.to(dot, { x: (Math.random() - 0.5) * 200, y: (Math.random() - 0.5) * 200 - 50, opacity: 0, duration: 0.9, ease: "power2.out", onComplete: () => dot.remove() });
            }
          }
        });
      });
      if (window.gsap) {
        gsap.from(body.querySelectorAll(".vac-item"), { x: -20, opacity: 0, duration: 0.45, stagger: 0.06, ease: "power2.out" });
      }
    },
    start() {
      this.state = { species: "Dog" };
      open("");
      this.render();
    }
  };

  /* -------------------- Grooming -------------------- */
  const groom = {
    breeds: [
      { name: "Golden Retriever",  desc: "Long double coat, sheds seasonally.", before: "https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=900&q=80", after: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=80" },
      { name: "Standard Poodle",    desc: "Curly low-shed coat, needs precise trim.", before: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80", after: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=900&q=80" },
      { name: "Persian Cat",         desc: "Long silky coat, daily brushing required.", before: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=900&q=80", after: "https://images.unsplash.com/photo-1606214174585-fe31582dc6ee?auto=format&fit=crop&w=900&q=80" },
      { name: "Shih Tzu",            desc: "Continuous-growth coat, ideal for puppy cut.", before: "https://images.unsplash.com/photo-1583511655802-41dbd3a16f5f?auto=format&fit=crop&w=900&q=80", after: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=900&q=80" }
    ],
    state: { idx: 0 },
    render() {
      const b = this.breeds[this.state.idx];
      body.innerHTML = `
        <header class="tool-modal__head">
          <h2 class="tool-modal__title">Pick a breed, preview a style</h2>
          <p class="tool-modal__sub">Hover the comparison card to reveal the after.</p>
        </header>
        <div class="groom-grid">
          ${this.breeds.map((br, k) => `
            <div class="groom-card ${k === this.state.idx ? "is-selected" : ""}" data-groom-pick="${k}">
              <div class="groom-card__img" style="background-image:url('${br.before}')"></div>
              <div class="groom-card__body">
                <h5>${br.name}</h5>
                <p>${br.desc}</p>
              </div>
            </div>
          `).join("")}
        </div>
        <div class="groom-compare">
          <div class="groom-compare__before" style="background-image:url('${b.before}')"><span class="groom-compare__label">Before</span></div>
          <div class="groom-compare__after"  style="background-image:url('${b.after}')"><span class="groom-compare__label">After</span></div>
        </div>
        <div style="margin-top:1.5rem;text-align:right">
          <a href="#book" class="btn btn--primary" data-modal-close>Book grooming <i class="ri-arrow-right-line"></i></a>
        </div>
      `;
      body.querySelectorAll("[data-groom-pick]").forEach(c =>
        c.addEventListener("click", () => { this.state.idx = +c.dataset.groomPick; this.render(); })
      );
      if (window.gsap) {
        gsap.from(body.querySelectorAll(".groom-card"), { y: 16, opacity: 0, duration: 0.45, stagger: 0.05, ease: "power2.out" });
        gsap.fromTo(body.querySelector(".groom-compare__after"), { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 50%)", duration: 1, ease: "power3.out" });
      }
    },
    start() {
      this.state = { idx: 0 };
      open("");
      this.render();
    }
  };

  /* -------------------- Species deep dive -------------------- */
  const speciesProfile = {
    start() {
      const data = (window.TS_DATA || {}).species || [];
      open(`
        <header class="tool-modal__head">
          <h2 class="tool-modal__title">Species we serve</h2>
          <p class="tool-modal__sub">Eleven animal families — one specialist for each.</p>
        </header>
        <div class="services__grid">
          ${data.map(s => `
            <div class="service-card" style="min-height:320px">
              <div class="service-card__img" style="background-image:url('${s.img}')"></div>
              <div class="service-card__head">
                <span class="service-card__cat">${s.eyebrow}</span>
                <span class="service-card__status">${s.visit}</span>
              </div>
              <div class="service-card__body">
                <h3 class="service-card__title">${s.name}</h3>
                <p class="service-card__desc">Common risks: ${s.risks.join(", ")}.</p>
                <div class="service-card__meta">
                  <span><strong>${s.vet}</strong></span>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      `);
      if (window.gsap) gsap.from(body.querySelectorAll(".service-card"), { y: 24, opacity: 0, duration: 0.5, stagger: 0.05, ease: "power2.out" });
    }
  };

  // Wire up tool cards
  document.querySelectorAll("[data-tool]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.tool;
      if (k === "quiz") quiz.start();
      else if (k === "symptom") symptoms.start();
      else if (k === "vaccine") vaccine.start();
      else if (k === "grooming") groom.start();
      else if (k === "species-card") speciesProfile.start();
    });
  });
})();
