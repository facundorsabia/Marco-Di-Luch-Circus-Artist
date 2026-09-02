---
name: awwwards-motion-system
description: Guidelines for high-performance creative web animations, Lenis smooth scrolling, GSAP ScrollTrigger timelines, Motion React 19 integration, and reduced-motion accessibility.
---

# Awwwards Motion System Guidelines

This skill defines standard motion principles, performance benchmarks, and accessibility rules for creative web animation systems.

## 1. Animation Tool Selection Strategy
- **Motion (`motion` / `framer-motion`)**: Use for component-level UI interactions, enter/exit animations, hover states, layout transitions, and micro-interactions in React 19.
- **GSAP + ScrollTrigger**: Use for complex sequential timelines, pinned sections, horizontal scroll triggers, scrubbed storytelling, and multi-stage SVG/canvas orchestrations.
- **Lenis (`lenis`)**: Use for smooth inertia scrolling across desktop and mobile. Keep Lenis aligned with GSAP ScrollTrigger (`ScrollTrigger.update` / `lenis.on('scroll', ScrollTrigger.update)`).

## 2. Rendering & Performance Rules
- **GPU Acceleration Only**: Animate exclusively hardware-accelerated CSS properties: `transform` (`translate3d`, `scale`, `rotate`) and `opacity`.
- **Avoid Layout Thrashing**: Never animate properties that trigger layout recalculation (`height`, `width`, `top`, `left`, `margin`, `padding`). Use `clip-path` or scale transforms for expand/reveal effects.
- **Will-Change Strategy**: Apply `will-change: transform` sparingly on active elements during animation and remove it upon completion to prevent excessive VRAM consumption.
- **Cleanup Listeners**: Always unbind GSAP triggers, Lenis instances, and event listeners in component unmount cleanups (`useEffect` / React cleanup).

## 3. Motion Aesthetics & Easing
- **Editorial Easing**: Standardize on high-end ease curves:
  - Custom Cubic Bezier: `cubic-bezier(0.16, 1, 0.3, 1)` (out-expo style for sharp responsiveness).
  - Smooth Editorial: `cubic-bezier(0.25, 1, 0.5, 1)`.
- **Stagger & Reveals**: Stagger child elements (30ms to 70ms delays) for typography, cards, and grid items.
- **Clip-Path Masks**: Use image reveal masks (`clip-path: inset(0% 0% 100% 0%)` -> `inset(0% 0% 0% 0%)`) for editorial image entrances.

## 4. Accessibility & Reduced Motion
- **`prefers-reduced-motion` Enforcement**: Always check user motion preferences via media queries or `useReducedMotion()`.
- **Fallback Behavior**: When reduced motion is requested, instantly set end states (`opacity: 1`, `transform: none`) without duration or easing delays.
- **Keyboard Nav & Focus**: Never lock focus or obscure interactive elements during animated transitions.

## 5. Astro & React 19 Client Strategy
- **Islands Directives**: Scope client JS by applying appropriate directives (`client:load`, `client:visible`, `client:idle`).
- **Hydration Safety**: Ensure initial SSR HTML matches client render; trigger motion effects after mount to avoid hydration mismatches.
