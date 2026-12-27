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
    bg?: string;
    glass?: string;
    pop?: string;
    /** The same for dark mode, and an accent of its own there. Without `color`, dark mode uses the light one. */
    dark?: {
        color?: string;
        color2?: string;
        bg?: string;
        glass?: string;
        pop?: string;
    };
};
export declare const contrast: (a: string, b: string) => number;
/** Accent colours for one mode. Text on the accent always reaches 4.5:1. */
export declare function accents(color: string, color2?: string, mode?: "light" | "dark"): {
    accent: string;
    accent2: string;
    on: string;
    focus: string;
};
/** CSS for a project theme. Put the result in a stylesheet or a <style> tag after velune-ui/styles.css. */
export declare function makeTheme({ color, color2, shape, density, font, blur, bg, glass, pop, dark: night }: ThemeOptions): string;
/** Put this in a <script> in <head> to avoid a flash of the wrong mode on load. */
export declare const themeScript = "try{var m=localStorage.getItem(\"velune-theme\");if(m===\"light\"||m===\"dark\")document.documentElement.dataset.theme=m}catch(e){}";
