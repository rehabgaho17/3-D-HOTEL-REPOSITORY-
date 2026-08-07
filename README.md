# Aurelia — Cinematic Luxury Hotel Website

A fictional 7-star hotel website built to Awwwards-level polish, inspired by Aman, Bulgari Hotels, and Four Seasons.

## Stack
- React 19 + Vite 8
- Tailwind CSS v4 (custom obsidian / ivory / gold design tokens, see `src/index.css`)
- GSAP + ScrollTrigger — pinned scenes, clip-path reveals, parallax, horizontal scroll gallery
- Lenis — smooth-scroll, synced to GSAP's ticker
- Framer Motion — nav, card hover states, buttons, mobile menu

## Getting started
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Structure
```
src/
  components/
    Preloader.jsx          cinematic film-leader intro
    Nav.jsx                 glass nav, transparent -> solid on scroll, running timecode
    Hero.jsx                pinned hero, slow cinematic zoom, staggered type reveal
    Chapter.jsx              reusable pinned "scene" — clip-path image reveal + parallax
    HorizontalGallery.jsx   pinned horizontal-scroll gallery (the "Reel")
    FullBleedScene.jsx      full-bleed video scene (the infinity pool)
    AwardsAndTestimonial.jsx
    Reserve.jsx             location + booking form
    Footer.jsx
  data/content.js           all copy + verified stock image/video URLs (Pexels / Mixkit, free license)
  lib/scroll.js              Lenis + GSAP ScrollTrigger wiring
```

## Notes
- All media is placeholder stock (free-license Pexels photos, Mixkit videos) referenced by URL — swap
  `src/data/content.js` for your own hotel's photography before shipping.
- Respects `prefers-reduced-motion`.
- "Aurelia" is a fictional property, built to demonstrate the design system.
