# Animation Quality Checklist

- [ ] Animations only use `transform` and `opacity`.
- [ ] `prefers-reduced-motion` is supported with instant fallbacks.
- [ ] All event listeners and GSAP ScrollTriggers are unmounted on component exit.
- [ ] Motion components are tested on touch/mobile devices without jank.
- [ ] Keyboard navigation and accessibility focus indicators remain visible.
