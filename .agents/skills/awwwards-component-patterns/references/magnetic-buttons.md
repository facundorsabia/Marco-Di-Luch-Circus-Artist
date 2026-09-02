# Magnetic Buttons

## Mechanics
- Track `mousemove` relative to button bounding rect.
- Apply subtle `transform: translate3d(x, y, 0)` with spring damping on mouse move.
- Reset transform with smooth transition on `mouseleave`.
