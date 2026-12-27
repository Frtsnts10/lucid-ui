import { type ComponentPropsWithRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { type Size } from "./utils.js";
export type Option = {
    value: string;
    label: string;
    disabled?: boolean;
    group?: string;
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
export declare function Textarea({ label, error, size, className, showCount, onChange, ...props }: ComponentPropsWithoutRef<"textarea"> & FieldProps & {
    showCount?: boolean;
}): import("react").JSX.Element;
/**
 * Velune's own dropdown. A hidden native <select> still holds the value, so `value`, `onChange(event)`,
 * `name`, `required` and form reset behave as with the platform control.
 */
export declare function Select({ label, error, size, className, wrapperClassName, options: given_options, children, placeholder, id: given, ref: outer, onBlur, autoFocus, ...props }: Omit<ComponentPropsWithRef<"select">, "size" | "multiple"> & FieldProps & {
    options?: Option[];
    placeholder?: string;
    wrapperClassName?: string;
}): import("react").JSX.Element;
export declare function Search({ size, label, className, ...props }: {
    size?: Size;
} & Omit<ComponentPropsWithoutRef<"input">, "size" | "type"> & {
    label: string;
}): import("react").JSX.Element;
type CheckProps = Omit<ComponentPropsWithoutRef<"input">, "type" | "size"> & {
    label: ReactNode;
};
export declare function Checkbox({ size, label, className, ...props }: {
    size?: Size;
} & CheckProps): import("react").JSX.Element;
export declare function RadioGroup({ size, label, options, value, defaultValue, onChange }: {
    size?: Size;
    label: string;
    options: Option[];
    value?: string;
    defaultValue?: string;
    onChange?: (v: string) => void;
}): import("react").JSX.Element;
export declare function Toggle({ size, label, className, ...props }: {
    size?: Size;
} & CheckProps): import("react").JSX.Element;
export declare function Slider({ size, label, value, defaultValue, min, max, step, onChange, format, disabled }: {
    size?: Size;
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
export declare function Stepper({ size, label, value, defaultValue, min, max, onChange }: {
    size?: Size;
    label: string;
    value?: number;
    defaultValue?: number;
    min?: number;
    max?: number;
    onChange?: (v: number) => void;
}): import("react").JSX.Element;
/** One real input behind the boxes, so paste and SMS autofill work. */
export declare function OtpInput({ size, label, length, value, onChange }: {
    size?: Size;
    label: string;
    length?: number;
    value?: string;
    onChange?: (v: string) => void;
}): import("react").JSX.Element;
export declare function Combobox({ size, label, options, value, onChange, emptyText }: {
    size?: Size;
    label: string;
    options: Option[];
    value?: string;
    onChange?: (v: string) => void;
    emptyText?: string;
}): import("react").JSX.Element;
/** Checks type and size for convenience only. Validate again on the server. */
export declare function Upload({ size, label, hint, accept, multiple, maxSize, onFiles, onReject, disabled, loading, actions }: {
    size?: Size;
    label: string;
    hint?: string;
    accept?: string;
    multiple?: boolean;
    maxSize?: number;
    onFiles: (f: File[]) => void;
    onReject?: (f: File[]) => void;
    disabled?: boolean;
    loading?: boolean; /** Extra buttons under the drop area. */
    actions?: ReactNode;
}): import("react").JSX.Element;
export declare function CurrencyInput({ label, value, defaultValue, onChange, prefix, locale, name, error, size, className, ...props }: Omit<ComponentPropsWithoutRef<"input">, "size" | "type" | "value" | "defaultValue" | "onChange" | "prefix"> & FieldProps & {
    value?: number | null;
    defaultValue?: number | null;
    onChange?: (v: number | null) => void;
    prefix?: string;
    locale?: string;
}): import("react").JSX.Element;
/** 24-hour time as "HH:mm". */
export declare function TimePicker({ label, value, defaultValue, onChange, step, placeholder, hourLabel, minuteLabel, size }: {
    label: string;
    value?: string;
    defaultValue?: string;
    onChange?: (v: string) => void;
    step?: number;
    placeholder?: string;
    hourLabel?: string;
    minuteLabel?: string;
    size?: Size;
}): import("react").JSX.Element;
export declare function MultiSelect({ label, options, value, defaultValue, onChange, placeholder, searchLabel, emptyText, size }: {
    label: string;
    options: Option[];
    value?: string[];
    defaultValue?: string[];
    onChange?: (v: string[]) => void;
    placeholder?: string;
    searchLabel?: string;
    emptyText?: string;
    size?: Size;
}): import("react").JSX.Element;
export {};
