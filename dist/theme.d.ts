import { type Size } from "./utils.js";
export type ThemeMode = "light" | "dark" | "system";
/** The chosen mode, saved for next time and shared by every toggle on the page. */
export declare function useThemeMode(): [ThemeMode, (m: ThemeMode) => void];
export declare function ThemeToggle({ variant, label, labels, size }: {
    variant?: "tabs" | "button" | "switch";
    label?: string;
    labels?: Record<ThemeMode, string>;
    size?: Size;
}): import("react").JSX.Element;
