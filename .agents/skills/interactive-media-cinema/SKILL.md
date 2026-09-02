---
name: interactive-media-cinema
description: >-
  High-performance interactive media components: filterable masonry gallery, full-screen
  cinema lightbox with keyboard & gesture support, and zero-CLS lazy Dailymotion / YouTube video players.
---

# Interactive Media Cinema Guidelines

## 1. Video Player Architecture
- Do NOT embed multiple heavy iframe players synchronously on page load.
- Implement an interactive cinema showcase:
  - Custom video card with high-resolution thumbnail, duration badge, discipline tag, and custom play button.
  - On click, launch the video in a full-screen or modal cinema player, or load the iframe on demand.
  - IntersectionObserver to prevent video iframe loading until interacted with or visible.

## 2. Masonry Gallery & Cinema Lightbox
- High-res images converted and displayed with aspect ratios preserved.
- Instant category tabs (All, Aerial Pole, Straps, Rope & Silks, Ground & Fire, Trapeze).
- Fullscreen lightbox with zoom, next/prev controls, image caption, and escape key listener.
