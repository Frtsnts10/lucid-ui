# velune-motion

Small animation library for React. No dependencies. Use it in client components.

```bash
npm install velune-motion
```

```tsx
"use client";
import { motion, Presence, Stagger } from "velune-motion";

<motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} />

<Presence>
  {open && <motion.div key="panel" exit={{ opacity: 0, scale: 0.9 }} />}
</Presence>

<motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} />
<motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} />
<motion.div drag="x" dragSnapToOrigin onDragEnd={({ x }) => x < -80 && remove()} />
<motion.li key={id} layout />

<Stagger each={0.08}>{items.map((i) => <motion.li key={i} initial={{ y: 8 }} animate={{ y: 0 }} />)}</Stagger>
```

## Props

| Prop | What it does |
|---|---|
| `initial`, `animate`, `exit` | Start, resting and leaving state. `x`, `y`, `scale`, `rotate` and any CSS property. `exit` needs `<Presence>`. |
| `transition` | A spring by default (`stiffness`, `damping`, `mass`), or a tween with `duration` and `ease`. `delay` in seconds. |
| `whileHover`, `whileTap`, `whileInView` | State while hovered, pressed or on screen. `viewportOnce={false}` replays. |
| `layout` | Moves and resizes smoothly when the layout changes. |
| `drag` | `true`, `"x"` or `"y"`, with `dragConstraints` (pixels or a ref), `dragElastic`, `dragMomentum`, `dragSnapToOrigin`, `onDragStart`, `onDragEnd`. |

## Built in for people

- With "reduce motion" on in the device, changes happen at once.
- Draggable elements take focus and move with the arrow keys (Shift for bigger steps).
- Hover states are for a mouse only, so they do not stick after a touch. Press states also work with Enter and Space.
- An interrupted animation continues from where it is. A leaving element cannot be clicked.

Give a dragged element a button or menu that does the same thing when the drag means an action, such as delete.

## Limits

- `layout` re-measures when the element renders, and on every removal inside a `<Presence>`. A change elsewhere that does not re-render it is not seen.
- `layout` scales the box while it resizes, so text inside stretches for that moment.
- In Next.js, `motion.div` cannot be used from a server component.
- Spring easing needs Chrome 113, Safari 17.2 or Firefox 112; older browsers get a similar curve.
