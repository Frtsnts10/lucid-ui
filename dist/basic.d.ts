import { type ComponentPropsWithoutRef, type ElementType, type ReactNode } from "react";
import { type Size } from "./utils.js";
export type Tone = "neutral" | "success" | "warning" | "danger";
export declare function Spinner({ label, variant, size }: {
    label?: string;
    variant?: "ring" | "dots" | "bars" | "pulse";
    size?: Size;
}): import("react").JSX.Element;
export type ButtonProps = ComponentPropsWithoutRef<"button"> & {
    variant?: "glass" | "primary" | "danger" | "ghost" | "outline" | "accent";
    size?: Size;
    loading?: boolean;
    fullWidth?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
};
export declare function Button({ variant, size, loading, fullWidth, leftIcon, rightIcon, className, children, disabled, type, ...props }: ButtonProps): import("react").JSX.Element;
export declare function IconButton({ label, className, children, ...props }: ButtonProps & {
    label: string;
}): import("react").JSX.Element;
type LinkLook = Pick<ButtonProps, "variant" | "size" | "fullWidth" | "leftIcon" | "rightIcon">;
/** `as` takes a router link such as Next.js `Link`; the other props are that component's own. */
export type LinkButtonProps<C extends ElementType = "a"> = LinkLook & {
    as?: C;
} & Omit<ComponentPropsWithoutRef<C>, keyof LinkLook | "as">;
/** Looks like a Button, is a link. */
export declare function LinkButton<C extends ElementType = "a">({ as, variant, size, fullWidth, leftIcon, rightIcon, className, children, ...props }: LinkButtonProps<C>): import("react").JSX.Element;
export declare function IconLinkButton<C extends ElementType = "a">({ label, className, ...props }: LinkButtonProps<C> & {
    label: string;
}): import("react").JSX.Element;
/** A link inside a sentence. */
export declare function TextLink<C extends ElementType = "a">({ as, leftIcon, rightIcon, className, children, ...props }: {
    as?: C;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
} & Omit<ComponentPropsWithoutRef<C>, "as" | "leftIcon" | "rightIcon">): import("react").JSX.Element;
/** Plain container, or a laid out card when given media, heading, description or footer.
 *  With href the whole card is one link, so keep buttons and other links out of it. */
export declare function Card({ variant, size, layout, media, heading, description, footer, href, className, children, ...props }: ComponentPropsWithoutRef<"div"> & {
    variant?: "glass" | "solid" | "outline" | "tint";
    size?: Size;
    layout?: "vertical" | "horizontal";
    media?: ReactNode;
    heading?: ReactNode;
    description?: ReactNode;
    footer?: ReactNode;
    href?: string;
}): import("react").JSX.Element;
export type BadgeTone = Tone | "info" | "accent";
export declare function Badge({ tone, variant, size, uppercase, mono, className, children }: {
    tone?: BadgeTone;
    variant?: "soft" | "solid" | "outline";
    size?: Size;
    uppercase?: boolean;
    mono?: boolean;
    className?: string;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Avatar({ name, src, size, shape }: {
    name: string;
    src?: string;
    size?: Size;
    shape?: "circle" | "square";
}): import("react").JSX.Element;
export declare function AvatarGroup({ people, max, size, shape }: {
    people: {
        name: string;
        src?: string;
    }[];
    max?: number;
    size?: Size;
    shape?: "circle" | "square";
}): import("react").JSX.Element;
export declare function Chip({ children, onRemove, removeLabel, variant, size }: {
    children: ReactNode;
    onRemove?: () => void;
    removeLabel?: string;
    variant?: "glass" | "solid" | "outline";
    size?: Size;
}): import("react").JSX.Element;
export declare function Alert({ tone, variant, size, title, children }: {
    tone?: Tone;
    variant?: "accent" | "solid" | "outline";
    size?: Size;
    title: string;
    children?: ReactNode;
}): import("react").JSX.Element;
export declare function EmptyState({ title, description, action, size }: {
    title: string;
    description?: string;
    action?: ReactNode;
    size?: Size;
}): import("react").JSX.Element;
export declare function Skeleton({ width, height, circle }: {
    width?: number | string;
    height?: number | string;
    circle?: boolean;
}): import("react").JSX.Element;
/** Leave out `value` when the amount of work is unknown. */
export declare function Progress({ value, label, variant, size }: {
    value?: number;
    label: string;
    variant?: "bar" | "striped" | "segmented";
    size?: Size;
}): import("react").JSX.Element;
export declare function CircularProgress({ value, label, size, variant }: {
    value?: number;
    label: string;
    size?: Size | number;
    variant?: "ring" | "gauge";
}): import("react").JSX.Element;
export {};
