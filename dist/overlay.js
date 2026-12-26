"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cloneElement, createContext, useCallback, useContext, useEffect, useId, useRef, useState } from "react";
import { cx, Icon, zoom } from "./utils.js";
import { Button, IconButton } from "./basic.js";
/** Closes a popup on outside click or Escape. */
export function useDismiss(open, close) {
    const ref = useRef(null);
    useEffect(() => {
        if (!open)
            return;
        const outside = (e) => { if (!ref.current?.contains(e.target))
            close(); };
        const escape = (e) => {
            if (e.key !== "Escape")
                return;
            e.preventDefault();
            close();
            ref.current?.querySelector("button")?.focus();
        };
        document.addEventListener("pointerdown", outside);
        document.addEventListener("keydown", escape);
        return () => {
            document.removeEventListener("pointerdown", outside);
            document.removeEventListener("keydown", escape);
        };
    }, [open, close]);
    return ref;
}
/** Keeps a popup mounted while its closing animation runs. */
export function usePresence(open) {
    const [mounted, setMounted] = useState(open);
    if (open && !mounted)
        setMounted(true);
    return {
        shown: open || mounted,
        leaving: !open && mounted ? "vl-out" : undefined,
        done: (e) => { if (!open && e.target === e.currentTarget)
            setMounted(false); },
    };
}
export function Modal({ open, onClose, title, children, size = "md", className = "vl-modal" }) {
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
    return (_jsx("dialog", { ref: ref, className: cx("vl-glass", className, `vl-width-${size}`), "aria-labelledby": id, onClose: onClose, onClick: (e) => e.target === ref.current && onClose(), children: _jsxs("div", { children: [_jsx("h2", { id: id, children: title }), children] }) }));
}
export function Sheet({ side = "bottom", ...props }) {
    return _jsx(Modal, { ...props, className: `vl-sheet vl-sheet-${side}` });
}
export function ConfirmDialog({ size, open, onClose, onConfirm, title, description, confirmLabel = "Confirm", cancelLabel = "Cancel", danger }) {
    return (_jsxs(Modal, { open: open, onClose: onClose, title: title, size: size, children: [description && _jsx("p", { children: description }), _jsxs("div", { className: "vl-actions", children: [_jsx(Button, { onClick: onClose, children: cancelLabel }), _jsx(Button, { variant: danger ? "danger" : "primary", onClick: () => { onConfirm(); onClose(); }, children: confirmLabel })] })] }));
}
export function Menu({ label, items, size }) {
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);
    const ref = useDismiss(open, close);
    const pop = usePresence(open);
    return (_jsxs("div", { ref: ref, className: cx("vl-menu", zoom(size)), children: [_jsx(Button, { "aria-expanded": open, onClick: () => setOpen(!open), children: label }), pop.shown && (_jsx("div", { className: cx("vl-glass vl-pop vl-menu-list", pop.leaving), onAnimationEnd: pop.done, children: items.map((item) => (_jsx("button", { type: "button", className: cx(item.danger && "vl-danger-text"), onClick: () => { close(); item.onSelect(); }, children: item.label }, item.label))) }))] }));
}
export function Tooltip({ text, children, size }) {
    const id = useId();
    const [hidden, setHidden] = useState(false);
    const reset = () => setHidden(false);
    return (_jsxs("span", { className: cx("vl-tip", hidden && "vl-tip-off", zoom(size)), onPointerLeave: reset, onBlur: reset, onKeyDown: (e) => e.key === "Escape" && setHidden(true), children: [cloneElement(children, { "aria-describedby": id }), _jsx("span", { role: "tooltip", id: id, children: text })] }));
}
const ToastContext = createContext(null);
export function ToastProvider({ children, closeLabel = "Close", size }) {
    const [list, setList] = useState([]);
    const next = useRef(0);
    const remove = useCallback((id) => setList((l) => l.map((t) => (t.id === id ? { ...t, out: true } : t))), []);
    const drop = (id) => setList((l) => l.filter((t) => t.id !== id));
    const show = useCallback((t) => {
        const id = ++next.current;
        setList((l) => [...l, { ...t, id }]);
        if (t.duration !== 0)
            setTimeout(() => remove(id), t.duration ?? 4000);
    }, [remove]);
    return (_jsxs(ToastContext.Provider, { value: show, children: [children, _jsx("div", { className: cx("vl-toasts", zoom(size)), "aria-live": "polite", children: list.map((t) => (_jsxs("div", { className: cx("vl-glass vl-toast", `vl-tone-${t.tone ?? "neutral"}`, t.out && "vl-out"), onAnimationEnd: (e) => t.out && e.target === e.currentTarget && drop(t.id), children: [_jsx("span", { children: t.title }), _jsx(IconButton, { variant: "ghost", size: "sm", label: closeLabel, onClick: () => remove(t.id), children: _jsx(Icon, { name: "x", size: 14 }) })] }, t.id))) })] }));
}
export function useToast() {
    const show = useContext(ToastContext);
    if (!show)
        throw new Error("useToast needs <ToastProvider>");
    return show;
}
