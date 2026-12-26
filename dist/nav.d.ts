import { type ReactNode } from "react";
export type NavItem = {
    value: string;
    label: ReactNode;
    icon?: ReactNode;
};
export declare function Tabs({ items, value, defaultValue, onChange, label }: {
    items: {
        value: string;
        label: ReactNode;
    }[];
    value?: string;
    defaultValue?: string;
    onChange?: (v: string) => void;
    label: string;
}): import("react").JSX.Element;
export declare function Navbar({ brand, children }: {
    brand: ReactNode;
    children?: ReactNode;
}): import("react").JSX.Element;
type NavProps = {
    label: string;
    items: NavItem[];
    value: string;
    onChange: (v: string) => void;
};
export declare const BottomBar: (props: NavProps) => import("react").JSX.Element;
export declare const Sidebar: (props: NavProps) => import("react").JSX.Element;
export declare function Breadcrumb({ items, label }: {
    items: {
        label: string;
        href?: string;
    }[];
    label?: string;
}): import("react").JSX.Element;
export declare function pageList(page: number, count: number): (number | null)[];
export declare function Pagination({ page, count, onChange, label, prevLabel, nextLabel }: {
    page: number;
    count: number;
    onChange: (p: number) => void;
    label?: string;
    prevLabel?: string;
    nextLabel?: string;
}): import("react").JSX.Element;
export declare function Steps({ steps, current }: {
    steps: string[];
    current: number;
}): import("react").JSX.Element;
export declare function Accordion({ items }: {
    items: {
        title: string;
        content: ReactNode;
    }[];
}): import("react").JSX.Element;
export {};
