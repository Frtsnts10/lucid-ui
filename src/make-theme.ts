// No "use client": server components call makeTheme and themeScript.
export type ThemeOptions = {
  /** Accent as #rrggbb. Leave out for the neutral default. */
  color?: string;
  /** Second gradient stop; defaults to `color`. */
  color2?: string;
  shape?: "sharp" | "soft" | "round";
  density?: "compact" | "normal" | "cozy";
  /** A CSS font-family list. */
  font?: string;
  /** Glass blur in px (16 by default). */
  blur?: number;
  /** Page background, glass panels and popups in light mode: #hex, rgb(), hsl(), oklch() or var(--name). */
  bg?: string; glass?: string; pop?: string;
  /** The same for dark mode, and an accent of its own there. Without `color`, dark mode uses the light one. */
  dark?: { color?: string; color2?: string; bg?: string; glass?: string; pop?: string };
};

const WHITE = "#ffffff", DARK = "#14162a";
const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => {
  const [x, y] = [channels(a), channels(b)];
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
};
const lum = (hex: string) => channels(hex).map((v) => v / 255)
  .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
export const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
/** Moves `color` towards `target` just far enough to pass. */
const until = (color: string, target: string, ok: (c: string) => boolean) => {
  for (let t = 0; t < 1; t += 0.05) { const c = mix(color, target, t); if (ok(c)) return c; }
  return target;
};

/** Accent colours for one mode. Text on the accent always reaches 4.5:1. */
export function accents(color: string, color2 = color, mode: "light" | "dark" = "light") {
  let pair = [color, color2];
  // On the dark background the accent itself must stand out, so dark colours are lifted.
  if (mode === "dark") pair = pair.map((c) => until(c, WHITE, (x) => contrast(x, "#10111a") >= 4.5));
  const worst = (text: string) => Math.min(...pair.map((c) => contrast(text, c)));
  let on = worst(WHITE) >= worst(DARK) ? WHITE : DARK;
  if (worst(on) < 4.5) {
    pair = pair.map((c) => until(c, "#000000", (x) => contrast(x, WHITE) >= 4.5));
    on = WHITE;
  }
  const focus = mode === "light" ? until(pair[0], "#000000", (x) => contrast(x, "#f7f8fc") >= 3) : pair[0];
  return { accent: pair[0], accent2: pair[1], on, focus };
}

const hex = /^#[0-9a-f]{6}$/i;
const paint = /^(#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})|(rgb|hsl|oklch)a?\([\d\s.,%\/+-]+\)|var\(--[\w-]+\))$/i;
/** A font list, where var(--name) is the only use of brackets: a stray one would swallow the CSS after it. */
const fontList = (font?: string) => {
  const clean = font?.replace(/[^\w ,'"()-]/g, "") ?? "";
  let rest = clean, before;
  do { before = rest; rest = rest.replace(/var\(\s*--[\w-]+\s*(,[^()]*)?\)/g, ""); } while (rest !== before);
  return /[()]/.test(rest) ? "" : clean;
};
const shapes = { sharp: [0.35, "8px"], soft: [1, "99px"], round: [1.35, "99px"] } as const;
const spaces = { compact: 0.82, normal: 1, cozy: 1.18 };

/** CSS for a project theme. Put the result in a stylesheet or a <style> tag after velune-ui/styles.css. */
export function makeTheme({ color, color2, shape, density, font, blur, bg, glass, pop, dark: night = {} }: ThemeOptions) {
  // Values end up inside CSS, so only well-formed ones get through.
  const vars = (mode: "light" | "dark") => {
    const own = mode === "dark" && night.color && hex.test(night.color) ? night.color : undefined;
    const main = own ?? (color && hex.test(color) ? color : undefined);
    if (!main) return [];
    const second = own ? night.color2 : color2;
    const a = accents(main, second && hex.test(second) ? second : undefined, mode);
    return [`--velune-duo-opacity: ${mode === "dark" ? 0.75 : 0.55};`, `--velune-accent: ${a.accent};`, `--velune-accent-2: ${a.accent2};`, `--velune-on-accent: ${a.on};`, `--velune-on-accent-2: ${contrast(WHITE, a.accent2) >= contrast(DARK, a.accent2) ? WHITE : DARK};`, `--velune-focus: ${a.focus};`];
  };
  const surfaces = (from: { bg?: string; pop?: string }) => (["bg", "pop"] as const)
    .flatMap((k) => (from[k] && paint.test(from[k]) ? [`--velune-${k}: ${from[k]};`] : []));
  const rule = (selector: string, lines: string[]) => (lines.length ? `${selector} {\n  ${lines.join("\n  ")}\n}\n` : "");
  const media = (scheme: "light" | "dark", css: string) => (css ? `@media (prefers-color-scheme: ${scheme}) {\n${css}}\n` : "");
  const base = vars("light");
  if (shape && shape !== "soft") base.push(`--velune-round: ${shapes[shape][0]};`, `--velune-pill: ${shapes[shape][1]};`);
  if (density && density !== "normal") base.push(`--velune-space: ${spaces[density]};`);
  const family = fontList(font);
  if (family) base.push(`--velune-font: ${family};`);
  // Surfaces belong to one mode, so a light background never leaks into dark. `[data-theme]` areas get them too.
  const mode = (name: "light" | "dark", colors: string[], from: { bg?: string; glass?: string; pop?: string }) => {
    const other = name === "light" ? "dark" : "light";
    const root = `:root:root:not([data-theme="${other}"])`, fixed = `:root:root[data-theme="${name}"], :root [data-theme="${name}"]`;
    const flat = surfaces(from);
    const see = from.glass && paint.test(from.glass) ? [`--velune-glass: ${from.glass};`] : [];
    // without blur the glass is the solid background, whatever the theme says
    const blurred = (selector: string) => selector.split(", ").map((x) => `${x}:not([data-velune-blur="off"])`).join(", ");
    return media(name, rule(root, [...(name === "dark" ? colors : []), ...flat]) + rule(blurred(root), see))
      + rule(fixed, [...colors, ...flat]) + rule(blurred(fixed), see);
  };
  return rule(':root:root, :root [data-theme="light"]', base)
    + mode("light", [], { bg, glass, pop })
    + mode("dark", vars("dark"), night)
    + (blur !== undefined && blur !== 16 ? rule(':root:root:not([data-velune-blur="off"])', [`--velune-blur: blur(${Number(blur) || 0}px) saturate(1.6);`]) : "");
}

/** Put this in a <script> in <head> to avoid a flash of the wrong mode on load. */
export const themeScript = `try{var m=localStorage.getItem("velune-theme");if(m==="light"||m==="dark")document.documentElement.dataset.theme=m}catch(e){}`;
