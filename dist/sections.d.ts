import { type ComponentPropsWithoutRef, type ReactNode } from "react";
import { type IconName, type Size } from "./utils.js";
import { type BadgeTone } from "./basic.js";
export declare function SectionHeader({ eyebrow, title, description, align, badge, size, className }: {
    eyebrow?: ReactNode;
    title: ReactNode;
    description?: ReactNode;
    align?: "left" | "center";
    badge?: ReactNode;
    size?: Size;
    className?: string;
}): import("react").JSX.Element;
/** Fades and slides its content in when it is scrolled into view. Without JavaScript, or with reduced motion, it is simply there. */
export declare function Reveal({ children, delay, direction, once, className }: {
    children: ReactNode; /** Milliseconds. */
    delay?: number;
    direction?: "up" | "down" | "left" | "right" | "none";
    once?: boolean;
    className?: string;
}): import("react").JSX.Element;
/** Brand mark and name. It follows the device's light or dark mode unless `variant` fixes it. */
export declare function Logo({ src, darkSrc, text, alt, variant, size, className }: {
    src: string;
    darkSrc?: string;
    text?: ReactNode;
    alt?: string; /** "light" is for light backgrounds, "dark" for dark ones. */
    variant?: "light" | "dark";
    size?: Size;
    className?: string;
}): import("react").JSX.Element;
export declare function MetaBadge({ icon, children, tone, size }: {
    icon: IconName;
    children: ReactNode;
    tone?: BadgeTone;
    size?: Size;
}): import("react").JSX.Element;
export declare const swapped: <T>(list: T[], i: number, by: 1 | -1) => T[];
/** After a move the focus follows the item, so it can be moved again from the keyboard. Rows are <li>, up then down. */
export declare function useFollowMove<E extends HTMLElement>(): {
    root: import("react").RefObject<E | null>;
    follow: (row: number, by: 1 | -1) => void;
};
export declare function FeatureListInput({ label, value, defaultValue, onChange, placeholder, name, addLabel, removeLabel, upLabel, downLabel, size }: {
    label: string;
    value?: string[];
    defaultValue?: string[];
    onChange?: (items: string[]) => void;
    placeholder?: string; /** Also submits each item with a form. */
    name?: string;
    addLabel?: string;
    removeLabel?: string;
    upLabel?: string;
    downLabel?: string;
    size?: Size;
}): import("react").JSX.Element;
/** One picture: pick or drop a file, or paste a link. The checks here are for convenience; check again on the server. */
export declare function ImageField({ label, value, defaultValue, onChange, maxSize, urlInput, hint, changeLabel, removeLabel, urlLabel, useUrlLabel, tooBigText, badUrlText, size, disabled, loading, actions }: {
    label: string;
    value?: File | string | null;
    defaultValue?: File | string | null;
    onChange?: (image: File | string | null) => void;
    maxSize?: number;
    urlInput?: boolean;
    hint?: string;
    changeLabel?: string;
    removeLabel?: string;
    urlLabel?: string;
    useUrlLabel?: string;
    tooBigText?: string;
    badUrlText?: string;
    size?: Size;
    disabled?: boolean;
    loading?: boolean; /** Extra buttons beside Remove. */
    actions?: ReactNode;
}): import("react").JSX.Element;
/** A setting: title and explanation on the left, switch on the right. Clicking anywhere in the row flips it. */
export declare function StatusToggleRow({ title, description, size, className, ...props }: Omit<ComponentPropsWithoutRef<"input">, "type" | "size" | "title"> & {
    title: ReactNode;
    description?: ReactNode;
    size?: Size;
}): import("react").JSX.Element;
export declare function FormSection({ number, title, description, action, columns, size, className, children }: {
    number?: number;
    title: ReactNode;
    description?: ReactNode; /** Shown right of the title. */
    action?: ReactNode;
    columns?: 1 | 2 | 3;
    size?: Size;
    className?: string;
    children: ReactNode;
}): import("react").JSX.Element;
