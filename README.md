# Teman Satwa Veterinary Hospital and Zoo

> Awwwards-grade landing page for a fictional veterinary hospital and zoo in Bogor, Indonesia.
> Built with vanilla HTML / CSS / JavaScript and the full **GSAP** animation suite.

**Project owner:** *Teman Satwa Veterinary Hospital and Zoo by Rizal Fadhilah*

## Stack

- **HTML / CSS / vanilla JS** — no build step, no framework, no bundler.
- **GSAP 3.13** with `ScrollTrigger`, `SplitText`, `Flip`, `Draggable`, `CustomEase`, `DrawSVG`, `MorphSVG`, `TextPlugin` (loaded via jsDelivr CDN).
- **RemixIcon** for all iconography.
- **Google Fonts** — Cormorant Garamond (serif), DM Sans (sans), Space Mono (mono).
- **Unsplash / Pexels** for imagery — referenced by direct URL, no local assets.

## Structure

```
.
├── index.html              # Single-file scaffold for all 21 sections
├── styles/
│   ├── main.css            # Design system, theme tokens, cursor, nav, preloader
│   ├── components.css      # Cards, modal, lightbox, booking form, tools
│   └── sections.css        # Per-section layouts
└── scripts/
    ├── data.js             # Services, doctors, reviews, knowledge, etc.
    ├── cursor.js           # Custom cursor with morph states
    ├── tools.js            # Quiz, symptom checker, vaccine tracker, grooming, species
    └── main.js             # Renderers + GSAP animations + ScrollTrigger setup
```

## Sections

01. Preloader — animated paw SVG
02. Floating glass-morphism navigation
03. Full-screen hero with rotating slides + quote rotator
04. Stats strip with counter animation + marquee
05. Editorial about with parallax figure + spinning sticker
06. Services grid with FLIP-powered category filters
07. **Pinned horizontal** species explorer
08. Five interactive tools (Quiz · Symptom Checker · Vaccine Tracker · Grooming · Species)
09. Doctor flip-cards
10. **Pinned horizontal** facility tour
11. Bento masonry knowledge hub
12. Gallery with FLIP lightbox + auto-marquee strip
13. Trust indicators grid
14. Reviews carousel (Draggable) with auto-advance
15. Editorial testimonials
16. Tips & tricks card grid
17. Promotions horizontal scroll
18. Emergency CTA with pulsing button
19. Eight-step booking flow with FLIP transitions and QR confirmation
20. Partner marquee
21. Full footer with newsletter signup

## Interactive Tools

| Tool                | Behavior |
| ------------------- | -------- |
| Animal Health Quiz  | 6 multi-choice questions, traffic-light score with elastic ease, GSAP progress bar |
| Symptom Checker     | Decision tree with red emergency flag and `tel:` deep-link |
| Vaccine Tracker     | Species selector, animated checklist with confetti burst on completion |
| Grooming Selector   | Breed grid + before/after `clip-path` reveal |
| Species Profile     | Eleven cards covering every animal family the clinic serves |

## Animation Highlights

- Hero title staggers in line-by-line via `SplitText`-style spans with blur+y entrance.
- Section colour theme switches on scroll via `ScrollTrigger.onToggle` tweening the `body` background.
- Counters animate with `power2.out` on scroll entry.
- Marquees run on `gsap.to(track, { x: -w, repeat: -1 })` with no jank.
- All scroll-driven content honours `prefers-reduced-motion` — animations short-circuit when reduced motion is requested.
- Custom SVG cursor morphs (default → hover → CTA) via class swaps.

## Running locally

No tooling required — just serve the directory:

```bash
python3 -m http.server 8000
# or
npx serve .
```

Then open `http://localhost:8000`.

## Accessibility & performance

- WCAG 2.1 AA contrast on all theme variants
- `prefers-reduced-motion` respected
- Lazy `loading="lazy"` on all images
- `font-display: swap` via Google Fonts
- Responsive breakpoints at 540 / 800 / 1100 / 1440 px

## Credits

- Imagery — Unsplash / Pexels (linked by URL, no rights claimed)
- GSAP — © GreenSock, used under the standard license
- RemixIcon — Apache-2.0
