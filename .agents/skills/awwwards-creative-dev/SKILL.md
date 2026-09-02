---
name: awwwards-creative-dev
description: >-
  Guidelines and patterns for Awwwards / Site-of-the-Day creative web development:
  cinematic dark-luxe palettes, fluid typography, Lenis smooth scrolling, subtle noise overlays,
  magnetic interactions, and editorial layouts.
---

# Awwwards Creative Web Development Guidelines

## 1. Aesthetic Foundations
- **Color Palette (Dark-Luxe)**:
  - Deep obsidian backgrounds (`#08080a`, `#0e0e12`, `#14141a`)
  - Accent glow: Champagne Gold (`#e5c378`, `#d4af37`) and Electric Crimson (`#ff3355`)
  - Subtle borders: `rgba(255, 255, 255, 0.08)` to `rgba(255, 255, 255, 0.15)`
  - Glassmorphic backdrops: `backdrop-filter: blur(16px); background: rgba(18, 18, 24, 0.75)`
- **Typography Pairing**:
  - Display/Headings: `Syne` (weights 700, 800) - bold, sculptural, artistic.
  - Body/Editorial: `Plus Jakarta Sans` or `Inter` - ultra-crisp readability at all sizes.
  - Fluid Sizing: Use `clamp()` for dynamic headline scaling across mobile, tablet, and 4K displays.

## 2. Motion & Physics
- **Smooth Inertial Scrolling**:
  - Implement `lenis` for buttery smooth scrolling with custom easing curves.
- **Scroll-Triggered Reveals**:
  - Elements fade in and translate with subtle cubic-bezier easing (`cubic-bezier(0.16, 1, 0.3, 1)`).
- **Magnetic Buttons & Hover States**:
  - Subtle glow transitions, border gradients on hover, and smooth scaling.

## 3. Micro-Visual Details
- **Cinematic Noise Overlay**:
  - Ultra-light SVG noise texture fixed at `opacity: 0.025` with `pointer-events: none` to give an organic filmic grain.
- **Vignette & Ambient Spotlights**:
  - Radial gradient ambient spotlights behind key sections (hero, gallery, contact) to create depth without distracting.
