export type Spring = { stiffness?: number; damping?: number; mass?: number };

/** Runs a spring from 0 to 1 and returns it as a duration and a CSS `linear()` easing. */
export function spring({ stiffness = 300, damping = 26, mass = 1 }: Spring = {}) {
  const points = [0];
  let x = 0, v = 0;
  const dt = 1 / 600;
  // capped at 4 seconds so a spring with no damping still ends
  for (let i = 1; i <= 2400; i++) {
    v += ((-stiffness * (x - 1) - damping * v) / mass) * dt;
    x += v * dt;
    if (i % 10 === 0) points.push(Math.round(x * 1000) / 1000);
    if (Math.abs(x - 1) < 0.001 && Math.abs(v) < 0.02) break;
  }
  points.push(1);
  return { duration: Math.round(((points.length - 1) * 1000) / 60), easing: `linear(${points.join(", ")})` };
}
