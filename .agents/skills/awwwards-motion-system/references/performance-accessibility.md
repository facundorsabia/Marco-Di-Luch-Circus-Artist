# Performance & Accessibility Guidelines

## Performance Safeguards
1. Keep FPS > 60 on mobile devices.
2. Limit active concurrent animations.
3. Clean up GSAP observers and animation frames on unmount.

## Accessibility Requirements
1. `prefers-reduced-motion: reduce` must disable non-essential animations.
2. Maintain clear keyboard focus rings on interactive elements.
3. Do not auto-play audio or unmuted video backgrounds.
