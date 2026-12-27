import { type ElementType, type ReactNode } from "react";
import { type Size } from "./utils.js";
export type FilterOption = {
    value: string;
    label: ReactNode;
    count?: number;
};
type FilterBase = {
    label: string;
    options: FilterOption[];
    size?: Size;
};
export type FilterChipsProps = FilterBase & ({
    multiple?: false;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
} | {
    multiple: true;
    value?: string[];
    defaultValue?: string[];
    onChange?: (value: string[]) => void;
});
/** Choices you click; they wrap onto the next line. One at a time, or several with `multiple`. */
export declare function FilterChips(props: FilterChipsProps): import("react").JSX.Element;
export type SortableItem = {
    id: string | number;
    title: string;
    description?: ReactNode;
    thumbnail?: ReactNode;
    actions?: ReactNode;
};
/** A list you reorder with up and down buttons. */
export declare function SortableList<T extends SortableItem>({ label, items, onChange, upLabel, downLabel, size }: {
    label: string;
    items: T[];
    onChange: (items: T[]) => void;
    upLabel?: string;
    downLabel?: string;
    size?: Size;
}): import("react").JSX.Element;
export type NavLink = {
    href: string;
    label: ReactNode;
    icon?: ReactNode;
    badge?: ReactNode;
};
/** An admin menu. On a narrow screen it becomes one button that opens a drawer. */
export declare function AppSidebar({ label, groups, current, header, footer, linkAs, menuLabel, closeLabel, size, className }: {
    label: string;
    groups: {
        label?: string;
        items: NavLink[];
    }[];
    current?: string;
    header?: ReactNode;
    footer?: ReactNode;
    linkAs?: ElementType;
    menuLabel?: string;
    closeLabel?: string;
    size?: Size;
    className?: string;
}): import("react").JSX.Element;
/** The top bar of a website: logo, links, one call to action, and a drawer for them on a narrow screen. */
export declare function SiteNavbar({ logo, links, current, cta, linkAs, label, menuLabel, closeLabel, className }: {
    logo: ReactNode;
    links: NavLink[];
    current?: string;
    cta?: ReactNode;
    linkAs?: ElementType;
    label?: string;
    menuLabel?: string;
    closeLabel?: string;
    className?: string;
}): import("react").JSX.Element;
export declare function Footer({ logo, description, links, copyright, linkAs, label, className }: {
    logo?: ReactNode;
    description?: ReactNode;
    links?: NavLink[];
    copyright?: ReactNode;
    linkAs?: ElementType;
    label?: string;
    className?: string;
}): import("react").JSX.Element;
export declare function ProductCard({ image, badge, title, description, price, originalPrice, actions, size, className }: {
    image?: ReactNode;
    badge?: ReactNode;
    title: ReactNode;
    description?: ReactNode;
    price?: ReactNode; /** Shown struck through. */
    originalPrice?: ReactNode;
    actions?: ReactNode;
    size?: Size;
    className?: string;
}): import("react").JSX.Element;
export declare function ServiceCard({ icon, title, description, features, action, size, className }: {
    icon?: ReactNode;
    title: ReactNode;
    description?: ReactNode;
    features?: ReactNode[];
    action?: ReactNode;
    size?: Size;
    className?: string;
}): import("react").JSX.Element;
/** A piece of work. With `href` the whole card is clickable, and the title names the link. */
export declare function WorkCard({ image, category, title, summary, href, linkAs, size, className }: {
    image?: ReactNode;
    category?: ReactNode;
    title: ReactNode;
    summary?: ReactNode;
    href?: string;
    linkAs?: ElementType;
    size?: Size;
    className?: string;
}): import("react").JSX.Element;
/** A dark invitation block, in light mode too. */
export declare function CtaBanner({ title, description, actions, className }: {
    title: ReactNode;
    description?: ReactNode; /** Usually two buttons. */
    actions?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export {};
