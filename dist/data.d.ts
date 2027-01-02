import { type ReactNode } from "react";
import { type IconName, type Size } from "./utils.js";
export type DateRange = {
    from: Date | null;
    to: Date | null;
};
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
    /** Highlights a start and end day; `onChange` still reports the clicked day. */
    range?: DateRange;
    monthLabel?: string;
    yearLabel?: string;
};
export declare function Calendar({ range, size, value, onChange, birthDate, min, max, monthLabel, yearLabel, locale, prevLabel, nextLabel }: CalendarProps): import("react").JSX.Element;
export declare function DatePicker({ label, placeholder, value, onChange, size, ...calendar }: CalendarProps & {
    label: string;
    placeholder?: string;
}): import("react").JSX.Element;
export declare function DateRangePicker({ label, placeholder, value, onChange, size, ...calendar }: Omit<CalendarProps, "value" | "onChange" | "range" | "birthDate"> & {
    label: string;
    placeholder?: string;
    value?: DateRange;
    onChange?: (r: DateRange) => void;
}): import("react").JSX.Element;
export declare function StatCard({ label, value, change, hint, icon, size }: {
    label: string;
    value: ReactNode; /** Percent change; the sign picks arrow and colour. */
    change?: number;
    hint?: string;
    icon?: IconName;
    size?: Size;
}): import("react").JSX.Element;
export type ListItem = {
    key?: string;
    title: ReactNode;
    description?: ReactNode;
    leading?: ReactNode;
    trailing?: ReactNode;
    onClick?: () => void;
    href?: string;
};
export declare function List({ items, label, size }: {
    items: ListItem[];
    label?: string;
    size?: Size;
}): import("react").JSX.Element;
export type Column<T> = {
    key: keyof T & string;
    label: string;
    sortable?: boolean;
    render?: (row: T) => ReactNode;
};
export declare function compare(a: unknown, b: unknown): number;
export declare function Table<T extends object>({ columns, rows, rowKey, caption, emptyText, size, variant, searchable, searchLabel, pageSize, selectable, selected, onSelect, selectLabel, selectAllLabel, actions, actionsLabel, onRowClick, rowClassName, loading, empty }: {
    size?: Size;
    variant?: "lined" | "striped";
    searchable?: boolean;
    searchLabel?: string;
    pageSize?: number;
    selectable?: boolean;
    selected?: (string | number)[];
    onSelect?: (keys: (string | number)[]) => void;
    selectLabel?: string;
    selectAllLabel?: string;
    columns: Column<T>[];
    rows: T[];
    rowKey: (row: T) => string | number;
    caption: string;
    emptyText?: string;
    /** Buttons for one row, shown in a last column. */ actions?: (row: T) => ReactNode;
    actionsLabel?: string;
    onRowClick?: (row: T) => void;
    rowClassName?: string | ((row: T) => string | undefined);
    loading?: boolean; /** Shown when there are no rows; wins over `emptyText`. */
    empty?: ReactNode;
}): import("react").JSX.Element;
export declare function Carousel({ size, slides, label, prevLabel, nextLabel, autoPlay, pauseLabel, playLabel }: {
    size?: Size;
    slides: ReactNode[];
    label: string;
    prevLabel?: string;
    nextLabel?: string; /** milliseconds per slide */
    autoPlay?: number;
    pauseLabel?: string;
    playLabel?: string;
}): import("react").JSX.Element;
export declare function Countdown({ until, labels, onDone, size, variant }: {
    size?: Size;
    variant?: "boxes" | "plain";
    until: Date;
    labels?: [string, string, string, string];
    onDone?: () => void;
}): import("react").JSX.Element;
