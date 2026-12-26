import { type AnimationEvent, type ReactElement, type ReactNode } from "react";
/** Closes a popup on outside click or Escape. */
export declare function useDismiss(open: boolean, close: () => void): import("react").RefObject<HTMLDivElement | null>;
/** Keeps a popup mounted while its closing animation runs. */
export declare function usePresence(open: boolean): {
    shown: boolean;
    leaving: string | undefined;
    done: (e: AnimationEvent) => void;
};
type DialogProps = {
    open: boolean;
    onClose: () => void;
    title: string;
    children?: ReactNode;
};
export declare function Modal({ open, onClose, title, children, className }: DialogProps & {
    className?: string;
}): import("react").JSX.Element;
export declare function Sheet({ side, ...props }: DialogProps & {
    side?: "bottom" | "left" | "right";
}): import("react").JSX.Element;
export declare function ConfirmDialog({ open, onClose, onConfirm, title, description, confirmLabel, cancelLabel, danger }: Omit<DialogProps, "children"> & {
    onConfirm: () => void;
    description?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    danger?: boolean;
}): import("react").JSX.Element;
export declare function Menu({ label, items }: {
    label: ReactNode;
    items: {
        label: string;
        onSelect: () => void;
        danger?: boolean;
    }[];
}): import("react").JSX.Element;
export declare function Tooltip({ text, children }: {
    text: string;
    children: ReactElement<{
        "aria-describedby"?: string;
    }>;
}): import("react").JSX.Element;
export type Toast = {
    title: string;
    tone?: "neutral" | "success" | "warning" | "danger";
    duration?: number;
};
export declare function ToastProvider({ children, closeLabel }: {
    children: ReactNode;
    closeLabel?: string;
}): import("react").JSX.Element;
export declare function useToast(): (t: Toast) => void;
export {};
