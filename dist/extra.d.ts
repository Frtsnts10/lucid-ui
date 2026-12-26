import { type ReactNode } from "react";
import { type IconName, type Size } from "./utils.js";
export declare function Popover({ label, children, size }: {
    label: ReactNode;
    children: ReactNode;
    size?: Size;
}): import("react").JSX.Element;
/** Right click, long press or the keyboard menu key opens the actions at that spot. */
export declare function ContextMenu({ items, children, size }: {
    items: {
        label: string;
        onSelect: () => void;
        danger?: boolean;
    }[];
    children: ReactNode;
    size?: Size;
}): import("react").JSX.Element;
export type Command = {
    label: string;
    onSelect: () => void;
    icon?: IconName;
    hint?: string;
};
/** Searchable list of actions. Ctrl+K (Cmd+K on Mac) calls `onOpen`. */
export declare function CommandPalette({ open, onOpen, onClose, items, label, placeholder, emptyText, size }: {
    open: boolean;
    onOpen: () => void;
    onClose: () => void;
    items: Command[];
    label?: string;
    placeholder?: string;
    emptyText?: string;
    size?: Size;
}): import("react").JSX.Element;
export declare function Divider({ label, variant, size }: {
    label?: string;
    variant?: "solid" | "dashed";
    size?: Size;
}): import("react").JSX.Element;
export declare function Kbd({ children, size }: {
    children: ReactNode;
    size?: Size;
}): import("react").JSX.Element;
export declare function Rating({ label, value, defaultValue, max, readOnly, onChange, size }: {
    label: string;
    value?: number;
    defaultValue?: number;
    max?: number;
    readOnly?: boolean;
    onChange?: (v: number) => void;
    size?: Size;
}): import("react").JSX.Element;
export declare function TagInput({ label, value, defaultValue, onChange, placeholder, removeLabel, size }: {
    label: string;
    value?: string[];
    defaultValue?: string[];
    onChange?: (tags: string[]) => void;
    placeholder?: string;
    removeLabel?: string;
    size?: Size;
}): import("react").JSX.Element;
export declare function ColorPicker({ label, value, defaultValue, swatches, onChange, size }: {
    label: string;
    value?: string;
    defaultValue?: string;
    swatches?: string[];
    onChange?: (hex: string) => void;
    size?: Size;
}): import("react").JSX.Element;
/** `onChange` gets the dial code and number joined, for example "+628123456789". Validate on the server. */
export declare function PhoneInput({ label, codeLabel, codes, onChange, size }: {
    label: string;
    codeLabel?: string;
    codes?: string[];
    onChange?: (phone: string) => void;
    size?: Size;
}): import("react").JSX.Element;
export declare function Timeline({ items, size }: {
    size?: Size;
    items: {
        title: ReactNode;
        description?: ReactNode;
        time?: string;
        icon?: IconName;
        tone?: "neutral" | "success" | "warning" | "danger";
    }[];
}): import("react").JSX.Element;
export type TreeNode = {
    id: string;
    label: string;
    children?: TreeNode[];
};
/** Folders are native <details>, so the keyboard and screen readers work without extra code. */
export declare function Tree({ nodes, onSelect, label, size }: {
    nodes: TreeNode[];
    onSelect?: (node: TreeNode) => void;
    label?: string;
    size?: Size;
}): import("react").JSX.Element;
export type Point = {
    label: string;
    value: number;
};
type ChartProps = {
    data: Point[];
    label: string;
    format?: (v: number) => string;
    size?: Size;
};
export declare function BarChart({ data, label, format, size }: ChartProps): import("react").JSX.Element;
export declare function LineChart({ data, label, format, variant, size }: ChartProps & {
    variant?: "line" | "area";
}): import("react").JSX.Element;
export declare function DonutChart({ data, label, format, size }: ChartProps): import("react").JSX.Element;
export declare function Lightbox({ images, prevLabel, nextLabel, closeLabel, size }: {
    images: {
        src: string;
        alt: string;
    }[];
    prevLabel?: string;
    nextLabel?: string;
    closeLabel?: string;
    size?: Size;
}): import("react").JSX.Element;
export declare function ChatBubble({ side, author, time, children, size }: {
    side?: "in" | "out";
    author?: string;
    time?: string;
    children: ReactNode;
    size?: Size;
}): import("react").JSX.Element;
export declare function UploadList({ files, onRemove, removeLabel, size }: {
    files: {
        name: string;
        progress: number;
        error?: string;
    }[];
    onRemove?: (name: string) => void;
    removeLabel?: string;
    size?: Size;
}): import("react").JSX.Element;
/**
 * Velune's signature: content behind frosted glass, with a small "moon" of clear glass that follows the pointer.
 * It guards against someone looking over your shoulder. The content is still in the page, so it is not a security control.
 * While peeking, `children` is rendered a second time inside the lens, so pass display content, not form fields.
 */
export declare function Veil({ children, showLabel, hideLabel, radius, size }: {
    children: ReactNode;
    showLabel?: string;
    hideLabel?: string;
    radius?: number;
    size?: Size;
}): import("react").JSX.Element;
export {};
