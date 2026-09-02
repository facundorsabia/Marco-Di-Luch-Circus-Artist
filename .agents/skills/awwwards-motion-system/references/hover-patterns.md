# Hover Patterns

## Image Zoom & Scale
- Scale inner image `scale(1)` -> `scale(1.05)` on container hover.
- Keep overflow hidden on container with smooth transition (`duration: 0.6s`, `ease: [0.16, 1, 0.3, 1]`).

## Magnetic Element Displacement
- Calculate cursor delta relative to element center: `dx = (e.clientX - rect.left - rect.width/2) * 0.3`.
- Smoothly translate button label and background with spring physics.
