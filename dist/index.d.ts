import { type ComponentPropsWithoutRef, type ReactNode } from "react";
export declare function Button({ variant, loading, className, children, disabled, type, ...props }: ComponentPropsWithoutRef<"button"> & {
    variant?: "glass" | "primary";
    loading?: boolean;
}): import("react").JSX.Element;
export declare function Card({ className, ...props }: ComponentPropsWithoutRef<"div">): import("react").JSX.Element;
export declare function Input({ label, error, className, ...props }: ComponentPropsWithoutRef<"input"> & {
    label: string;
    error?: string;
}): import("react").JSX.Element;
export declare function Toggle({ label, className, ...props }: Omit<ComponentPropsWithoutRef<"input">, "type"> & {
    label: ReactNode;
}): import("react").JSX.Element;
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
export declare function Modal({ open, onClose, title, children }: {
    open: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Menu({ label, items }: {
    label: ReactNode;
    items: {
        label: string;
        onSelect: () => void;
        danger?: boolean;
    }[];
}): import("react").JSX.Element;
export declare function Chip({ children, onRemove, removeLabel }: {
    children: ReactNode;
    onRemove?: () => void;
    removeLabel?: string;
}): import("react").JSX.Element;
export declare function Progress({ value, label }: {
    value: number;
    label: string;
}): import("react").JSX.Element;
