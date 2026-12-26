"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState } from "react";
const cx = (...c) => c.filter(Boolean).join(" ");
export function Button({ variant = "glass", loading, className, children, disabled, type = "button", ...props }) {
    return (_jsxs("button", { ...props, type: type, disabled: disabled || loading, "aria-busy": loading || undefined, className: cx("lu-glass lu-button", variant === "primary" && "lu-primary", className), children: [loading && _jsx("span", { className: "lu-spinner", "aria-hidden": true }), children] }));
}
export function Card({ className, ...props }) {
    return _jsx("div", { ...props, className: cx("lu-glass lu-card", className) });
}
export function Input({ label, error, className, ...props }) {
    const id = useId();
    return (_jsxs("div", { className: className, children: [_jsxs("label", { className: cx("lu-glass lu-field", !!error && "lu-invalid"), children: [_jsx("span", { children: label }), _jsx("input", { ...props, "aria-invalid": !!error || undefined, "aria-describedby": error ? id : undefined })] }), error && _jsx("p", { className: "lu-error", id: id, children: error })] }));
}
export function Toggle({ label, className, ...props }) {
    return (_jsxs("label", { className: cx("lu-toggle", className), children: [_jsx("span", { children: label }), _jsx("input", { ...props, type: "checkbox", role: "switch" }), _jsx("i", { "aria-hidden": true })] }));
}
export function Tabs({ items, value, defaultValue, onChange, label }) {
    const name = useId();
    const [inner, setInner] = useState(defaultValue ?? items[0]?.value);
    const current = value ?? inner;
    const index = items.findIndex((i) => i.value === current);
    return (_jsxs("div", { className: "lu-glass lu-tabs", role: "radiogroup", "aria-label": label, style: { gridTemplateColumns: `repeat(${items.length}, 1fr)` }, children: [index >= 0 && _jsx("i", { "aria-hidden": true, style: { width: `calc((100% - 8px) / ${items.length})`, transform: `translateX(${index * 100}%)` } }), items.map((item) => (_jsxs("label", { children: [_jsx("input", { type: "radio", name: name, checked: item.value === current, onChange: () => { setInner(item.value); onChange?.(item.value); } }), _jsx("span", { children: item.label })] }, item.value)))] }));
}
export function Modal({ open, onClose, title, children }) {
    const ref = useRef(null);
    const id = useId();
    useEffect(() => {
        const d = ref.current;
        if (!d)
            return;
        if (open && !d.open)
            d.showModal();
        if (!open && d.open)
            d.close();
    }, [open]);
    return (_jsx("dialog", { ref: ref, className: "lu-glass lu-modal", "aria-labelledby": id, onClose: onClose, onClick: (e) => e.target === ref.current && onClose(), children: _jsxs("div", { children: [_jsx("h2", { id: id, children: title }), children] }) }));
}
export function Menu({ label, items }) {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    useEffect(() => {
        if (!open)
            return;
        const outside = (e) => !ref.current?.contains(e.target) && setOpen(false);
        const escape = (e) => {
            if (e.key !== "Escape")
                return;
            setOpen(false);
            ref.current?.querySelector("button")?.focus();
        };
        document.addEventListener("pointerdown", outside);
        document.addEventListener("keydown", escape);
        return () => {
            document.removeEventListener("pointerdown", outside);
            document.removeEventListener("keydown", escape);
        };
    }, [open]);
    return (_jsxs("div", { ref: ref, className: "lu-menu", children: [_jsx(Button, { "aria-expanded": open, onClick: () => setOpen(!open), children: label }), open && (_jsx("div", { className: "lu-glass lu-menu-list", children: items.map((item) => (_jsx("button", { type: "button", className: cx(item.danger && "lu-danger"), onClick: () => { setOpen(false); item.onSelect(); }, children: item.label }, item.label))) }))] }));
}
export function Chip({ children, onRemove, removeLabel = "Remove" }) {
    return (_jsxs("span", { className: "lu-glass lu-chip", children: [children, onRemove && _jsx("button", { type: "button", "aria-label": removeLabel, onClick: onRemove, children: "\u00D7" })] }));
}
export function Progress({ value, label }) {
    const v = Math.min(100, Math.max(0, value));
    return (_jsx("div", { className: "lu-progress", role: "progressbar", "aria-label": label, "aria-valuenow": v, "aria-valuemin": 0, "aria-valuemax": 100, children: _jsx("i", { style: { transform: `scaleX(${v / 100})` } }) }));
}
