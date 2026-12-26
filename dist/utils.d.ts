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
