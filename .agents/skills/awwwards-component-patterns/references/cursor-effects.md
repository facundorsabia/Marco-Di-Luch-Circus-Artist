# Cursor Effects

## Principles
- Ambient trailing dot or ring.
- Expand scale when hovering clickable items (`data-cursor="view"` or `data-cursor="play"`).
- Hide default cursor only when custom cursor is active.
- Only run on non-touch desktop devices (`matchMedia('(pointer: fine)').matches`).
