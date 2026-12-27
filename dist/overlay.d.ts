import { type AnimationEvent, type ReactElement, type ReactNode } from "react";
import { type Size } from "./utils.js";
/** Closes a popup on outside click or Escape. */
export declare function useDismiss(open: boolean, close: () => void): import("react").RefObject<HTMLDivElement | null>;
/** Keeps a popup mounted while its closing animation runs. */
export declare function usePresence(open: boolean): {
    shown: boolean;
    leaving: string | undefined;
    done: (e: AnimationEvent) => void;
};
type DialogBase = {
    size?: Size;
    open: boolean;
    onClose: () => void;
    children?: ReactNode;
    /** Exact width cap (a number is px), for example 448 or "32rem". Wins over `size`. */
    maxWidth?: number | string;
    /** Keep the dialog within the screen and scroll its content. */
    scrollable?: boolean;
    hideClose?: boolean;
    closeLabel?: string;
    /** Stays at the top while the content scrolls (under `title`, when both are given). */
    header?: ReactNode;
    /** Stays at the bottom while the content scrolls, for buttons. */
    footer?: ReactNode;
    /** false: content touches the edges, for pictures and lists. */
    padded?: boolean;
    className?: string;
};
/** A dialog needs a name: a visible `title`, or `ariaLabel` when it brings its own header. */
type DialogProps = DialogBase & ({
    title: string;
    ariaLabel?: string;
} | {
    title?: undefined;
    ariaLabel: string;
});
export declare function Modal(props: DialogProps): import("react").JSX.Element;
export declare function Sheet({ side, ...props }: DialogProps & {
    side?: "bottom" | "left" | "right";
}): import("react").JSX.Element;
export declare function ConfirmDialog({ size, open, onClose, onConfirm, onError, loading, title, description, confirmLabel, cancelLabel, danger }: {
    size?: Size;
    open: boolean;
    onClose: () => void;
    title: string;
    description?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    danger?: boolean;
    /** Return a promise to show a spinner until it settles; the dialog stays open if it rejects. */
    onConfirm: () => unknown;
    onError?: (error: unknown) => void;
    loading?: boolean;
}): import("react").JSX.Element;
export declare function Menu({ label, items, size }: {
    size?: Size;
    label: ReactNode;
    items: {
        label: string;
        onSelect: () => void;
        danger?: boolean;
    }[];
}): import("react").JSX.Element;
export declare function Tooltip({ text, children, size }: {
    size?: Size;
    text: string;
    children: ReactElement<{
        "aria-describedby"?: string;
    }>;
}): import("react").JSX.Element;
export type Toast = {
    title: string;
    tone?: "neutral" | "success" | "warning" | "danger";
    duration?: number; /** false: no close button, gone after 3 seconds. */
    closable?: boolean;
};
export declare function ToastProvider({ children, closeLabel, size }: {
    children: ReactNode;
    closeLabel?: string;
    size?: Size;
}): import("react").JSX.Element;
export declare function useToast(): (t: Toast) => void;
export {};
