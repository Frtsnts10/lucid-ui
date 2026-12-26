export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

const paths = {
  x: "M6 6l12 12M18 6L6 18", check: "M5 12l5 5 9-10", plus: "M12 5v14M5 12h14", minus: "M5 12h14",
  left: "M15 6l-6 6 6 6", right: "M9 6l6 6-6 6", down: "M6 9l6 6 6-6", up: "M6 15l6-6 6 6",
  search: "M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4", upload: "M12 16V4M7 9l5-5 5 5M5 20h14",
  calendar: "M5 5h14v15H5zM5 10h14M8 3v4M16 3v4", sort: "M8 10l4-4 4 4M8 14l4 4 4-4",
};
export type IconName = keyof typeof paths;

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  );
}
