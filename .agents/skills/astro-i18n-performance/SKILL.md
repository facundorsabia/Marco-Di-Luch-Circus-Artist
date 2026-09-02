---
name: astro-i18n-performance
description: >-
  Best practices for Astro 5 architecture, islands hydration, client-side locale detection
  with persistent switching (EN, ES, FR, PT), hreflang SEO, and high performance on Vercel Edge.
---

# Astro 5 i18n & Performance Guidelines

## 1. Islands Architecture & Zero-JS
- Render static sections (Hero, About, CV, Footer) as pure `.astro` components (zero JavaScript shipped to client).
- Use `client:visible` or `client:idle` for interactive islands (`VideoReel`, `MasonryGallery`, `LanguagePicker`, `ContactForm`).
- Keep initial page bundle minimal to hit 100/100 Lighthouse performance.

## 2. Internationalization (i18n) Strategy
- Supported Locales:
  - `en` (English - default global canonical `/`)
  - `es` (Spanish - `/es`)
  - `fr` (French - `/fr`)
  - `pt` (Portuguese - `/pt`)
- **Locale Detection**:
  - In root `index.astro`, execute an inline ultra-fast script checking `localStorage.getItem('preferred_locale')` or `navigator.language` prefix (`es`, `fr`, `pt`).
  - If user is Spanish/French/Portuguese and hasn't explicitly set English, redirect seamlessly to `/[lang]`, or render the detected locale.
- **Hreflang & SEO**:
  - Every page includes `<link rel="alternate" hreflang="..." href="..." />` and `x-default`.

## 3. Vercel Integration
- Use `@astrojs/vercel` adapter for static export (`output: 'static'`) with edge API endpoints or serverless functions when needed.
