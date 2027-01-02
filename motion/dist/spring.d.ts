export type Spring = {
    stiffness?: number;
    damping?: number;
    mass?: number;
};
/** Runs a spring from 0 to 1 and returns it as a duration and a CSS `linear()` easing. */
export declare function spring({ stiffness, damping, mass }?: Spring): {
    duration: number;
    easing: string;
};
