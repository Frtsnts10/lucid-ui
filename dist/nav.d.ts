import { type ReactNode } from "react";
import { type Size } from "./utils.js";
export type NavItem = {
    value: string;
    label: ReactNode;
    icon?: ReactNode;
};
export declare function Tabs({ items, value, defaultValue, onChange, label, size, variant }: {
    items: {
        value: string;
        label: ReactNode;
    }[];
    value?: string;
    defaultValue?: string;
    onChange?: (v: string) => void;
    label: string;
    size?: Size;
    variant?: "pill" | "underline";
}): import("react").JSX.Element;
export declare function Navbar({ size, brand, children }: {
    size?: Size;
    brand: ReactNode;
    children?: ReactNode;
}): import("react").JSX.Element;
type NavProps = {
    size?: Size;
    label: string;
    items: NavItem[];
    value: string;
    onChange: (v: string) => void;
};
export declare const BottomBar: (props: NavProps) => import("react").JSX.Element;
export declare const Sidebar: (props: NavProps) => import("react").JSX.Element;
export declare function Breadcrumb({ size, items, label }: {
    size?: Size;
    items: {
        label: string;
        href?: string;
    }[];
    label?: string;
}): import("react").JSX.Element;
export declare function pageList(page: number, count: number): (number | null)[];
export declare function Pagination({ size, page, count, onChange, label, prevLabel, nextLabel }: {
    size?: Size;
    page: number;
    count: number;
    onChange: (p: number) => void;
    label?: string;
    prevLabel?: string;
    nextLabel?: string;
}): import("react").JSX.Element;
export declare function Steps({ steps, current, size, variant }: {
    steps: string[];
    current: number;
    size?: Size;
    variant?: "numbers" | "dots";
}): import("react").JSX.Element;
export declare function Accordion({ items, size, variant }: {
    items: {
        title: string;
        content: ReactNode;
    }[];
    size?: Size;
    variant?: "grouped" | "separated";
}): import("react").JSX.Element;
export {};
