export type Size = "sm" | "md" | "lg";
/** Class that scales a whole component; "md" is the default look. */
export const zoom = (size?: Size) => size && size !== "md" && `vl-z-${size}`;

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

const paths = {
  x: "M6 6l12 12M18 6L6 18", check: "M5 12l5 5 9-10", plus: "M12 5v14M5 12h14", minus: "M5 12h14",
  left: "M15 6l-6 6 6 6", right: "M9 6l6 6-6 6", down: "M6 9l6 6 6-6", up: "M6 15l6-6 6 6",
  search: "M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4", upload: "M12 16V4M7 9l5-5 5 5M5 20h14",
  eye: "M2.5 12C4.5 7.8 8 5.5 12 5.500s7.5 2.3 9.5 6.5c-2 4.2-5.5 6.5-9.5 6.500S4.500 16.200 2.500 12zM12 9a3 3 0 100 6 3 3 0 000-6z",
  eyeOff: "M9.9 5.7a9.700 9.700 0 012.100-.2c4 0 7.500 2.300 9.500 6.500a14 14 0 01-2.400 3.500M6.3 7.200A13 13 0 002.500 12c2 4.200 5.500 6.500 9.500 6.500a9.800 9.800 0 004.200-.9M10 10a3 3 0 004 4M4 4l16 16",
  calendar: "M5 5h14v15H5zM5 10h14M8 3v4M16 3v4", sort: "M8 10l4-4 4 4M8 14l4 4 4-4",
  arrowLeft: "M19 12H5M11 6l-6 6 6 6",
  arrowRight: "M5 12h14M13 6l6 6-6 6",
  arrowUp: "M12 19V5M6 11l6-6 6 6",
  arrowDown: "M12 5v14M6 13l6 6 6-6",
  external: "M14 4h6v6M20 4l-9 9M18 13v5a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2h5",
  refresh: "M20 11a8 8 0 00-14-4L4 9M4 4v5h5M4 13a8 8 0 0014 4l2-2M20 20v-5h-5",
  menu: "M4 7h16M4 12h16M4 17h10",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  edit: "M4 20l1-4L16 5a2.1 2.1 0 013 3L8 19zM14 7l3 3",
  trash: "M4 7h16M10 3h4M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M10 11v6M14 11v6",
  copy: "M11 9h7a2 2 0 012 2v7a2 2 0 01-2 2h-7a2 2 0 01-2-2v-7a2 2 0 012-2zM5 15a1 1 0 01-1-1V6a2 2 0 012-2h8a1 1 0 011 1",
  download: "M12 4v12M7 11l5 5 5-5M5 20h14",
  share: "M18 8a3 3 0 100-6 3 3 0 000 6zM6 15a3 3 0 100-6 3 3 0 000 6zM18 22a3 3 0 100-6 3 3 0 000 6zM8.6 10.5l6.8-4M8.6 13.5l6.8 4",
  link: "M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1",
  filter: "M4 6h16M7 12h10M10 18h4",
  settings: "M4 8h9M19 8h1M4 16h1M11 16h9M16 5a3 3 0 100 6 3 3 0 000-6zM8 13a3 3 0 100 6 3 3 0 000-6z",
  logout: "M10 4H6a2 2 0 00-2 2v12a2 2 0 002 2h4M15 8l4 4-4 4M19 12H9",
  login: "M14 4h4a2 2 0 012 2v12a2 2 0 01-2 2h-4M10 8l4 4-4 4M14 12H4",
  send: "M21 3L10 14M21 3l-7 18-4-7-7-4z",
  attach: "M20 11l-8 8a5 5 0 01-7-7l9-9a3.500 3.500 0 015 5l-9 9a2 2 0 01-3-3l8-8",
  info: "M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v6M12 7.500h.01",
  alert: "M12 4L2.500 20h19zM12 10v4M12 17h.01",
  success: "M12 3a9 9 0 100 18 9 9 0 000-18zM8 12l3 3 5-6",
  error: "M12 3a9 9 0 100 18 9 9 0 000-18zM9 9l6 6M15 9l-6 6",
  help: "M12 3a9 9 0 100 18 9 9 0 000-18zM9.500 9.500a2.500 2.500 0 114 2c-1 .7-1.500 1.200-1.500 2.500M12 17h.01",
  lock: "M7 11h10a2 2 0 012 2v5a2 2 0 01-2 2H7a2 2 0 01-2-2v-5a2 2 0 012-2zM8 11V8a4 4 0 018 0v3",
  unlock: "M7 11h10a2 2 0 012 2v5a2 2 0 01-2 2H7a2 2 0 01-2-2v-5a2 2 0 012-2zM8 11V8a4 4 0 017.500-2",
  shield: "M12 3l7 3v6c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6zM9 12l2 2 4-4",
  key: "M8 11a4.500 4.500 0 100 9 4.500 4.500 0 000-9zM11 12.500L20 4M16 8l3 3",
  user: "M12 4a4 4 0 100 8 4 4 0 000-8zM4.500 20c1-3.500 4-5 7.500-5s6.500 1.500 7.500 5",
  users: "M9 5a3.500 3.500 0 100 7 3.500 3.500 0 000-7zM2.500 20c.8-3.200 3.300-4.800 6.500-4.800s5.700 1.600 6.500 4.800M16 5.500a3.500 3.500 0 010 6.500M18 15.500c1.800.7 3 2.200 3.500 4.500",
  mail: "M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2zM4 7l8 6 8-6",
  phone: "M6 3h3l2 5-2.500 1.500a12 12 0 006 6L16 13l5 2v3a3 3 0 01-3 3C10 21 3 14 3 6a3 3 0 013-3z",
  chat: "M7 4h10a4 4 0 014 4v5a4 4 0 01-4 4h-5l-5 4v-4a4 4 0 01-4-4V8a4 4 0 014-4z",
  bell: "M6 10a6 6 0 0112 0c0 5 2 6 2 7H4c0-1 2-2 2-7zM10 20a2 2 0 004 0",
  home: "M4 11l8-7 8 7v7a2 2 0 01-2 2h-3v-6H9v6H6a2 2 0 01-2-2z",
  folder: "M3 8a2 2 0 012-2h4l2 2.500h8a2 2 0 012 2V17a2 2 0 01-2 2H5a2 2 0 01-2-2z",
  file: "M7 3h7l5 5v11a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2zM14 3v5h5",
  image: "M6 4h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2zM9 8.500a1.500 1.500 0 100 3 1.500 1.500 0 000-3zM5 18l5-5 3 3 2.500-2.500L20 18",
  camera: "M5 7h2.500L9 5h6l1.500 2H19a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2zM12 10a3.500 3.500 0 100 7 3.500 3.500 0 000-7z",
  heart: "M12 20s-8-4.800-8-10.500A4.500 4.500 0 0112 7a4.500 4.500 0 018 2.500C20 15.200 12 20 12 20z",
  star: "M12 3.500l2.600 5.300 5.900.9-4.300 4.100 1 5.800-5.200-2.700-5.200 2.700 1-5.800-4.300-4.100 5.900-.9z",
  bookmark: "M7 4h10a1 1 0 011 1v15l-6-4-6 4V5a1 1 0 011-1z",
  tag: "M4 4h7l9 9-7 7-9-9zM8 8h.01",
  cart: "M3 4h2l2.500 11h10l2.500-8H6M9 19h.01M17 19h.01",
  card: "M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2zM3 10h18M7 15h3",
  chart: "M5 20V11M12 20V4M19 20v-6",
  clock: "M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2",
  pin: "M12 21s7-6 7-11.500a7 7 0 10-14 0C5 15 12 21 12 21zM12 7a2.500 2.500 0 100 5 2.500 2.500 0 000-5z",
  globe: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c2.500 2.500 3.500 5.500 3.500 9s-1 6.500-3.500 9c-2.500-2.500-3.500-5.500-3.500-9s1-6.500 3.500-9z",
  play: "M8 5l11 7-11 7z",
  pause: "M8 5v14M16 5v14",
  sun: "M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19",
  moon: "M20 14.500A8.500 8.500 0 019.500 4a8.500 8.500 0 1010.500 10.500z",
  grid: "M5 4h5v6H4V5a1 1 0 011-1zM14 4h5a1 1 0 011 1v5h-6zM4 14h6v6H5a1 1 0 01-1-1zM14 14h6v5a1 1 0 01-1 1h-5z",
  monitor: "M5 5h14a2 2 0 012 2v7a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2zM9 20h6M12 16v4",
  list: "M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01",
};
// The tinted "glass" layer behind a duotone icon; line-only icons get a soft disc.
const disc = "M12 4a8 8 0 110 16 8 8 0 010-16z";
const backs: Partial<Record<keyof typeof paths, string>> = {
  search: "M11 4a7 7 0 110 14 7 7 0 010-14z",
  upload: "M8 11h8a3 3 0 013 3v3a3 3 0 01-3 3h-8a3 3 0 01-3-3v-3a3 3 0 013-3z",
  eye: "M2.5 12C4.5 7.8 8 5.5 12 5.5s7.5 2.3 9.5 6.5c-2 4.2-5.5 6.5-9.5 6.5S4.5 16.2 2.5 12z",
  eyeOff: "M2.5 12C4.5 7.8 8 5.5 12 5.5s7.5 2.3 9.5 6.5c-2 4.2-5.5 6.5-9.5 6.5S4.5 16.2 2.5 12z",
  calendar: "M7 7h10a2 2 0 012 2v9a2 2 0 01-2 2h-10a2 2 0 01-2-2v-9a2 2 0 012-2z",
  external: "M7 6h8a3 3 0 013 3v8a3 3 0 01-3 3h-8a3 3 0 01-3-3v-8a3 3 0 013-3z",
  edit: "M4 20l1-4L16 5a2.1 2.1 0 013 3L8 19z",
  trash: "M6 7h12l-1 12a2 2 0 01-2 2H9a2 2 0 01-2-2z",
  copy: "M11 9h7a2 2 0 012 2v7a2 2 0 01-2 2h-7a2 2 0 01-2-2v-7a2 2 0 012-2z",
  download: "M8 11h8a3 3 0 013 3v3a3 3 0 01-3 3h-8a3 3 0 01-3-3v-3a3 3 0 013-3z",
  share: "M18 2a3 3 0 110 6 3 3 0 010-6zM6 9a3 3 0 110 6 3 3 0 010-6zM18 16a3 3 0 110 6 3 3 0 010-6z",
  settings: "M16 5a3 3 0 110 6 3 3 0 010-6zM8 13a3 3 0 110 6 3 3 0 010-6z",
  logout: "M6 4h5a2 2 0 012 2v12a2 2 0 01-2 2h-5a2 2 0 01-2-2v-12a2 2 0 012-2z",
  login: "M13 4h5a2 2 0 012 2v12a2 2 0 01-2 2h-5a2 2 0 01-2-2v-12a2 2 0 012-2z",
  send: "M21 3l-7 18-4-7-7-4z",
  info: "M12 3a9 9 0 110 18 9 9 0 010-18z",
  alert: "M12 4L2.5 20h19z",
  success: "M12 3a9 9 0 110 18 9 9 0 010-18z",
  error: "M12 3a9 9 0 110 18 9 9 0 010-18z",
  help: "M12 3a9 9 0 110 18 9 9 0 010-18z",
  lock: "M7 11h10a2 2 0 012 2v5a2 2 0 01-2 2h-10a2 2 0 01-2-2v-5a2 2 0 012-2z",
  unlock: "M7 11h10a2 2 0 012 2v5a2 2 0 01-2 2h-10a2 2 0 01-2-2v-5a2 2 0 012-2z",
  shield: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z",
  key: "M8 11.0a4.5 4.5 0 110 9.0 4.5 4.5 0 010-9.0z",
  user: "M12 4a4 4 0 110 8 4 4 0 010-8zM4.5 20c1-3.5 4-5 7.5-5s6.5 1.5 7.5 5z",
  users: "M15 5.5a3.5 3.5 0 110 7.0 3.5 3.5 0 010-7.0zM8 20c.8-3.2 3.3-4.8 6.5-4.8s5.7 1.6 6.5 4.8z",
  mail: "M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2h-14a2 2 0 01-2-2v-10a2 2 0 012-2z",
  phone: "M6 3h3l2 5-2.5 1.5a12 12 0 006 6L16 13l5 2v3a3 3 0 01-3 3C10 21 3 14 3 6a3 3 0 013-3z",
  chat: "M7 4h10a4 4 0 014 4v5a4 4 0 01-4 4h-5l-5 4v-4a4 4 0 01-4-4V8a4 4 0 014-4z",
  bell: "M6 10a6 6 0 0112 0c0 5 2 6 2 7H4c0-1 2-2 2-7z",
  home: "M4 11l8-7 8 7v7a2 2 0 01-2 2H6a2 2 0 01-2-2z",
  folder: "M3 8a2 2 0 012-2h4l2 2.5h8a2 2 0 012 2V17a2 2 0 01-2 2H5a2 2 0 01-2-2z",
  file: "M7 3h7l5 5v11a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z",
  image: "M6 4h12a2 2 0 012 2v12a2 2 0 01-2 2h-12a2 2 0 01-2-2v-12a2 2 0 012-2z",
  camera: "M5 7h2.5L9 5h6l1.5 2H19a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2z",
  heart: "M12 20s-8-4.8-8-10.5A4.5 4.5 0 0112 7a4.5 4.5 0 018 2.5C20 15.2 12 20 12 20z",
  star: "M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z",
  bookmark: "M7 4h10a1 1 0 011 1v15l-6-4-6 4V5a1 1 0 011-1z",
  tag: "M4 4h7l9 9-7 7-9-9z",
  cart: "M5.5 7H20l-2.5 8h-10z",
  card: "M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2h-14a2 2 0 01-2-2v-10a2 2 0 012-2z",
  chart: "M4 11h2a1 1 0 011 1v7a1 1 0 01-1 1h-2a1 1 0 01-1-1v-7a1 1 0 011-1zM11 4h2a1 1 0 011 1v14a1 1 0 01-1 1h-2a1 1 0 01-1-1v-14a1 1 0 011-1zM18 14h2a1 1 0 011 1v4a1 1 0 01-1 1h-2a1 1 0 01-1-1v-4a1 1 0 011-1z",
  clock: "M12 3a9 9 0 110 18 9 9 0 010-18z",
  globe: "M12 3a9 9 0 110 18 9 9 0 010-18z",
  pin: "M12 21s7-6 7-11.5a7 7 0 10-14 0C5 15 12 21 12 21z",
  play: "M8 5l11 7-11 7z",
  pause: "M9 5h6a2 2 0 012 2v10a2 2 0 01-2 2h-6a2 2 0 01-2-2v-10a2 2 0 012-2z",
  sun: "M12 8a4 4 0 110 8 4 4 0 010-8z",
  moon: "M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z",
  grid: "M5 4h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4a1 1 0 011-1zM15 14h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4a1 1 0 011-1z",
  monitor: "M5 5h14a2 2 0 012 2v7a2 2 0 01-2 2h-14a2 2 0 01-2-2v-7a2 2 0 012-2z",
};
export type IconName = keyof typeof paths;
/** Every icon in the pack, for pickers and docs. */
export const iconNames = Object.keys(paths) as IconName[];

/** Decorative by default. Give a `label` when the icon carries meaning on its own. */
export const iconWeights = { regular: 2, medium: 2.25, bold: 2.5, heavy: 2.75 };
export type IconWeight = keyof typeof iconWeights;

export function Icon({ name, size = 18, weight = "regular", strokeWidth = iconWeights[weight], label, variant = "outline" }:
  { name: IconName; size?: number; weight?: IconWeight; /** Exact line width; wins over `weight`. */ strokeWidth?: number; label?: string; variant?: "outline" | "duotone" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" overflow="visible" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
      {variant === "duotone" && <path className="vl-duo" d={backs[name] ?? disc} transform="translate(1.5 1.5)" />}
      <path d={paths[name]} />
    </svg>
  );
}
