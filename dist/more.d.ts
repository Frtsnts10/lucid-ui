import { type CSSProperties, type ReactNode } from "react";
import { type IconName, type Size } from "./utils.js";
import { type ButtonProps } from "./basic.js";
import { type CalendarProps } from "./data.js";
export type ImagePosition = {
    x: number;
    y: number;
    zoom: number;
};
/** Gives another image the crop chosen in ImagePositioner. Its box needs `overflow: hidden` and the same aspect ratio. */
export declare const positionStyle: ({ x, y, zoom: scale }: ImagePosition) => CSSProperties;
export declare function ImagePositioner({ src, alt, value, defaultValue, onChange, aspect, maxZoom, label, zoomLabel, resetLabel, size }: {
    src: string;
    alt: string;
    value?: ImagePosition;
    defaultValue?: ImagePosition;
    onChange?: (v: ImagePosition) => void;
    aspect?: number;
    maxZoom?: number;
    label?: string;
    zoomLabel?: string;
    resetLabel?: string;
    size?: Size;
}): import("react").JSX.Element;
/** "1–10 of 47", rows per page and page numbers. */
export declare function Pager({ page, pageSize, total, onPageChange, onPageSizeChange, pageSizes, rowsLabel, formatRange, label, prevLabel, nextLabel, size }: {
    page: number;
    pageSize: number;
    total: number;
    onPageChange: (p: number) => void;
    onPageSizeChange?: (n: number) => void;
    pageSizes?: number[];
    rowsLabel?: string;
    formatRange?: (from: number, to: number, total: number) => ReactNode;
    label?: string;
    prevLabel?: string;
    nextLabel?: string;
    size?: Size;
}): import("react").JSX.Element;
export declare function CopyButton({ text, label, copiedLabel, failedLabel, iconOnly, ...props }: Omit<ButtonProps, "children" | "onClick"> & {
    text: string;
    label?: string;
    copiedLabel?: string;
    failedLabel?: string;
    iconOnly?: boolean;
}): import("react").JSX.Element;
/** One field for a day and a time. Like the other date fields it cannot go back before `min`, which is now unless you say otherwise. */
export declare function DateTimePicker({ label, value, onChange, step, placeholder, hourLabel, minuteLabel, size, min, max, locale, ...calendar }: Omit<CalendarProps, "range" | "birthDate" | "value" | "onChange" | "size"> & {
    label: string;
    value?: Date | null;
    onChange?: (d: Date) => void;
    step?: number;
    placeholder?: string;
    hourLabel?: string;
    minuteLabel?: string;
    size?: Size;
}): import("react").JSX.Element;
export type Notice = {
    id: string;
    title: ReactNode;
    description?: ReactNode;
    time?: string;
    unread?: boolean;
    onSelect?: () => void;
};
export declare function NotificationBell({ items, label, emptyText, markAllLabel, onMarkAll, size }: {
    items: Notice[];
    label?: string;
    emptyText?: string;
    markAllLabel?: string;
    onMarkAll?: () => void;
    size?: Size;
}): import("react").JSX.Element;
/** A strip above the page. With `storageKey` it stays closed on the next visit. */
export declare function AnnouncementBar({ children, icon, variant, action, closeLabel, onClose, storageKey, size }: {
    children: ReactNode;
    icon?: IconName;
    variant?: "accent" | "glass";
    action?: ReactNode;
    closeLabel?: string;
    onClose?: () => void;
    storageKey?: string;
    size?: Size;
}): import("react").JSX.Element | null;
export type HeroSlide = {
    title: ReactNode;
    text?: ReactNode;
    image?: string;
    action?: ReactNode;
};
export declare function HeroBanner({ slides, label, interval, prevLabel, nextLabel, pauseLabel, playLabel, size }: {
    slides: HeroSlide[];
    label: string;
    interval?: number;
    prevLabel?: string;
    nextLabel?: string;
    pauseLabel?: string;
    playLabel?: string;
    size?: Size;
}): import("react").JSX.Element;
export declare function LogoLoader({ src, darkSrc, label, variant, size }: {
    src: string;
    darkSrc?: string;
    label?: string;
    variant?: "pulse" | "ring" | "bounce";
    size?: Size;
}): import("react").JSX.Element;
