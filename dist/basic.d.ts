import { type ComponentPropsWithoutRef, type ReactNode } from "react";
export type Size = "sm" | "md" | "lg";
export declare function Spinner({ label }: {
    label?: string;
}): import("react").JSX.Element;
export type ButtonProps = ComponentPropsWithoutRef<"button"> & {
    variant?: "glass" | "primary" | "danger" | "ghost";
    size?: Size;
    loading?: boolean;
};
export declare function Button({ variant, size, loading, className, children, disabled, type, ...props }: ButtonProps): import("react").JSX.Element;
export declare function IconButton({ label, className, children, ...props }: ButtonProps & {
    label: string;
}): import("react").JSX.Element;
export declare function Card({ className, ...props }: ComponentPropsWithoutRef<"div">): import("react").JSX.Element;
export declare function Badge({ tone, children }: {
    tone?: "neutral" | "success" | "warning" | "danger";
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Avatar({ name, src, size }: {
    name: string;
    src?: string;
    size?: Size;
}): import("react").JSX.Element;
export declare function AvatarGroup({ people, max }: {
    people: {
        name: string;
        src?: string;
    }[];
    max?: number;
}): import("react").JSX.Element;
export declare function Chip({ children, onRemove, removeLabel }: {
    children: ReactNode;
    onRemove?: () => void;
    removeLabel?: string;
}): import("react").JSX.Element;
export declare function Alert({ tone, title, children }: {
    tone?: "neutral" | "success" | "warning" | "danger";
    title: string;
    children?: ReactNode;
}): import("react").JSX.Element;
export declare function EmptyState({ title, description, action }: {
    title: string;
    description?: string;
    action?: ReactNode;
}): import("react").JSX.Element;
export declare function Skeleton({ width, height, circle }: {
    width?: number | string;
    height?: number | string;
    circle?: boolean;
}): import("react").JSX.Element;
export declare function Progress({ value, label }: {
    value: number;
    label: string;
}): import("react").JSX.Element;
export declare function CircularProgress({ value, label, size }: {
    value: number;
    label: string;
    size?: number;
}): import("react").JSX.Element;
