export type Size = "sm" | "md" | "lg";
/** Class that scales a whole component; "md" is the default look. */
export declare const zoom: (size?: Size) => string | false | undefined;
export declare const cx: (...c: (string | false | null | undefined)[]) => string;
declare const paths: {
    x: string;
    check: string;
    plus: string;
    minus: string;
    left: string;
    right: string;
    down: string;
    up: string;
    search: string;
    upload: string;
    eye: string;
    eyeOff: string;
    calendar: string;
    sort: string;
};
export type IconName = keyof typeof paths;
export declare function Icon({ name, size }: {
    name: IconName;
    size?: number;
}): import("react").JSX.Element;
export {};
