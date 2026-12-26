import { type ReactNode } from "react";
import { type Size } from "./utils.js";
export type CalendarProps = {
    size?: Size;
    value?: Date | null;
    onChange?: (d: Date) => void;
    /** Earliest selectable day. Defaults to today (1900 with `birthDate`). */
    min?: Date;
    /** Latest selectable day. No limit by default (today with `birthDate`). */
    max?: Date;
    /** Date of birth: past days only, with month and year lists. */
    birthDate?: boolean;
    locale?: string;
    prevLabel?: string;
    nextLabel?: string;
    monthLabel?: string;
    yearLabel?: string;
};
export declare function Calendar({ size, value, onChange, birthDate, min, max, monthLabel, yearLabel, locale, prevLabel, nextLabel }: CalendarProps): import("react").JSX.Element;
export declare function DatePicker({ label, placeholder, value, onChange, size, ...calendar }: CalendarProps & {
    label: string;
    placeholder?: string;
}): import("react").JSX.Element;
export type Column<T> = {
    key: keyof T & string;
    label: string;
    sortable?: boolean;
    render?: (row: T) => ReactNode;
};
export declare function compare(a: unknown, b: unknown): number;
export declare function Table<T extends Record<string, unknown>>({ columns, rows, rowKey, caption, emptyText, size, variant }: {
    size?: Size;
    variant?: "lined" | "striped";
    columns: Column<T>[];
    rows: T[];
    rowKey: (row: T) => string | number;
    caption: string;
    emptyText?: string;
}): import("react").JSX.Element;
export declare function Carousel({ size, slides, label, prevLabel, nextLabel }: {
    size?: Size;
    slides: ReactNode[];
    label: string;
    prevLabel?: string;
    nextLabel?: string;
}): import("react").JSX.Element;
export declare function Countdown({ until, labels, onDone, size, variant }: {
    size?: Size;
    variant?: "boxes" | "plain";
    until: Date;
    labels?: [string, string, string, string];
    onDone?: () => void;
}): import("react").JSX.Element;
