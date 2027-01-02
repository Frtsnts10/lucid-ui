export declare const pad: (n: number) => string;
export declare function timeColumns({ hour, minute, step, hourLabel, minuteLabel, onHour, onMinute, off }: {
    hour: string | undefined;
    minute: string | undefined;
    step: number;
    hourLabel: string;
    minuteLabel: string;
    onHour: (h: string) => void;
    onMinute: (m: string) => void;
    off?: (hour: number, minute?: number) => boolean;
}): import("react").JSX.Element;
