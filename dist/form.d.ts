import { type ComponentPropsWithoutRef, type ReactNode } from "react";
import type { Size } from "./basic.js";
export type Option = {
    value: string;
    label: string;
};
type FieldProps = {
    label: string;
    error?: string;
    size?: Size;
};
export type InputProps = Omit<ComponentPropsWithoutRef<"input">, "size"> & FieldProps & {
    /** Shown after leaving an email field with a malformed address. */
    invalidEmailText?: string;
    showPasswordText?: string;
    hidePasswordText?: string;
};
export declare function Input({ label, error, size, className, type, onBlur, onChange, invalidEmailText, showPasswordText, hidePasswordText, ...props }: InputProps): import("react").JSX.Element;
export declare function Textarea({ label, error, size, className, ...props }: ComponentPropsWithoutRef<"textarea"> & FieldProps): import("react").JSX.Element;
export declare function Select({ label, error, size, className, options, placeholder, ...props }: Omit<ComponentPropsWithoutRef<"select">, "size"> & FieldProps & {
    options: Option[];
    placeholder?: string;
}): import("react").JSX.Element;
export declare function Search({ label, className, ...props }: Omit<ComponentPropsWithoutRef<"input">, "size" | "type"> & {
    label: string;
}): import("react").JSX.Element;
type CheckProps = Omit<ComponentPropsWithoutRef<"input">, "type"> & {
    label: ReactNode;
};
export declare function Checkbox({ label, className, ...props }: CheckProps): import("react").JSX.Element;
export declare function RadioGroup({ label, options, value, defaultValue, onChange }: {
    label: string;
    options: Option[];
    value?: string;
    defaultValue?: string;
    onChange?: (v: string) => void;
}): import("react").JSX.Element;
export declare function Toggle({ label, className, ...props }: CheckProps): import("react").JSX.Element;
export declare function Slider({ label, value, defaultValue, min, max, step, onChange, format, disabled }: {
    label: string;
    value?: number;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
    onChange?: (v: number) => void;
    format?: (v: number) => string;
    disabled?: boolean;
}): import("react").JSX.Element;
export declare function Stepper({ label, value, defaultValue, min, max, onChange }: {
    label: string;
    value?: number;
    defaultValue?: number;
    min?: number;
    max?: number;
    onChange?: (v: number) => void;
}): import("react").JSX.Element;
/** One real input behind the boxes, so paste and SMS autofill work. */
export declare function OtpInput({ label, length, value, onChange }: {
    label: string;
    length?: number;
    value?: string;
    onChange?: (v: string) => void;
}): import("react").JSX.Element;
export declare function Combobox({ label, options, value, onChange, emptyText }: {
    label: string;
    options: Option[];
    value?: string;
    onChange?: (v: string) => void;
    emptyText?: string;
}): import("react").JSX.Element;
/** Checks type and size for convenience only. Validate again on the server. */
export declare function Upload({ label, hint, accept, multiple, maxSize, onFiles, onReject }: {
    label: string;
    hint?: string;
    accept?: string;
    multiple?: boolean;
    maxSize?: number;
    onFiles: (f: File[]) => void;
    onReject?: (f: File[]) => void;
}): import("react").JSX.Element;
export {};
