import { type ComponentPropsWithRef, type CSSProperties, type ForwardRefExoticComponent, type JSX, type ReactNode, type RefObject } from "react";
import { spring, type Spring } from "./spring.js";
export { spring, type Spring };
export type Target = {
    x?: number | string;
    y?: number | string;
    scale?: number;
    rotate?: number | string;
} & Omit<CSSProperties, "x" | "y" | "scale" | "rotate">;
export type Transition = Spring & {
    type?: "spring" | "tween";
    duration?: number;
    delay?: number;
    ease?: string;
};
export type DragInfo = {
    x: number;
    y: number;
    velocityX: number;
    velocityY: number;
};
export type Bounds = {
    left?: number;
    right?: number;
    top?: number;
    bottom?: number;
};
export type MotionProps = {
    /** Where it starts. `false` skips the enter animation. */
    initial?: Target | false;
    animate?: Target;
    /** Played before removal; needs a `<Presence>` around it. */
    exit?: Target;
    transition?: Transition;
    whileHover?: Target;
    whileTap?: Target;
    whileInView?: Target;
    /** Play `whileInView` only the first time. */
    viewportOnce?: boolean;
    /** Animate to the new place and size when the layout changes. */
    layout?: boolean;
    drag?: boolean | "x" | "y";
    /** Limits in pixels from the resting place, or a ref to the element it must stay inside. */
    dragConstraints?: Bounds | RefObject<Element | null>;
    /** How far it gives past a limit, 0 to 1. */
    dragElastic?: number;
    dragMomentum?: boolean;
    dragSnapToOrigin?: boolean;
    onDragStart?: () => void;
    onDragEnd?: (info: DragInfo) => void;
};
type Tags = keyof JSX.IntrinsicElements;
export type MotionComponents = {
    [K in Tags]: ForwardRefExoticComponent<Omit<ComponentPropsWithRef<K>, keyof MotionProps | "onDrag"> & MotionProps>;
};
/** `motion.div`, `motion.li`, `motion.button` and any other tag. */
export declare const motion: MotionComponents;
/** Keeps a removed child on screen until its `exit` animation ends. Every child needs a `key`. */
export declare function Presence({ children }: {
    children: ReactNode;
}): JSX.Element;
/** Each child starts its animation `each` seconds after the one before it. */
export declare function Stagger({ each, delay, children }: {
    each?: number;
    delay?: number;
    children: ReactNode;
}): JSX.Element;
