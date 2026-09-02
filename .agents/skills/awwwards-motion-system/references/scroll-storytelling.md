# Scroll Storytelling

## Pinned Horizontal Panels
- Pin container via GSAP ScrollTrigger (`pin: true`, `scrub: 1`).
- Translate inner track along X-axis (`xPercent: -100 * (sections.length - 1)`).

## Parallax Layers
- Apply differential scroll speeds (`data-speed="0.2"` vs `data-speed="0.5"`) on background vs foreground content.
