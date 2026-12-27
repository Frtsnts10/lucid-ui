"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { cloneElement, createContext, useCallback, useContext, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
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
// Open dialogs, newest last. Toasts move into the newest, or the dialog would cover them and make them unclickable.
let openDialogs = [];
const watchers = new Set();
const setOpenDialogs = (next) => { openDialogs = next; watchers.forEach((w) => w()); };
const watchDialogs = (w) => { watchers.add(w); return () => { watchers.delete(w); }; };
function Dialog({ kind, open, onClose, title, ariaLabel, children, size = "md", maxWidth, scrollable, hideClose, closeLabel = "Close", header, footer, padded = true, className, locked }) {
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
        if (!open)
            return;
        setOpenDialogs([...openDialogs, d]);
        return () => setOpenDialogs(openDialogs.filter((x) => x !== d));
    }, [open]);
    const cap = typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth;
    const slots = !!(header || footer);
    const heading = title && _jsx("h2", { id: id, children: title });
    return (_jsxs("dialog", { ref: ref, className: cx("vl-glass", kind, `vl-width-${size}`, scrollable && "vl-scrollable", !hideClose && "vl-has-close", !title && !header && "vl-untitled", !padded && "vl-flush", slots && "vl-slotted", className), style: cap ? { width: `min(92vw, ${cap})` } : undefined, "aria-label": ariaLabel, "aria-labelledby": !ariaLabel && title ? id : undefined, onCancel: (e) => locked && e.preventDefault(), 
        // a browser may close it despite onCancel, so put it back
        onClose: (e) => { if (locked && open)
            e.currentTarget.showModal();
        else
            onClose(); }, onClick: (e) => e.target === ref.current && !locked && onClose(), children: [_jsx("div", { className: "vl-dialog-body", children: slots ? (_jsxs(_Fragment, { children: [(title || header) && _jsxs("div", { className: "vl-dialog-head", children: [heading, header] }), _jsx("div", { className: "vl-dialog-content", children: children }), footer && _jsx("div", { className: "vl-dialog-foot", children: footer })] })) : _jsxs(_Fragment, { children: [heading, children] }) }), !hideClose && _jsx(IconButton, { className: "vl-close", variant: "ghost", size: "sm", label: closeLabel, disabled: locked, onClick: onClose, children: _jsx(Icon, { name: "x", size: 16 }) })] }));
}
export function Modal(props) {
    return _jsx(Dialog, { ...props, kind: "vl-modal" });
}
export function Sheet({ side = "bottom", ...props }) {
    return _jsx(Dialog, { ...props, kind: `vl-sheet vl-sheet-${side}` });
}
export function ConfirmDialog({ size, open, onClose, onConfirm, onError, loading, title, description, confirmLabel = "Confirm", cancelLabel = "Cancel", danger }) {
    const [pending, setPending] = useState(false);
    const busy = pending || !!loading;
    const fail = (error) => (onError ? onError(error) : console.error(error));
    const confirm = () => {
        let result;
        try {
            result = onConfirm();
        }
        catch (error) {
            return fail(error);
        }
        if (typeof result?.then !== "function")
            return onClose();
        setPending(true);
        result.then(() => { setPending(false); onClose(); }, (error) => { setPending(false); fail(error); });
    };
    return (_jsxs(Dialog, { kind: "vl-modal", open: open, onClose: onClose, title: title, size: size, hideClose: true, locked: busy, children: [description && _jsx("p", { children: description }), _jsxs("div", { className: "vl-actions", children: [_jsx(Button, { disabled: busy, onClick: onClose, children: cancelLabel }), _jsx(Button, { variant: danger ? "danger" : "primary", loading: busy, onClick: confirm, children: confirmLabel })] })] }));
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
        // A toast without a close button must always leave by itself.
        const after = t.closable === false ? t.duration || 3000 : t.duration ?? 4000;
        if (after)
            setTimeout(() => remove(id), after);
    }, [remove]);
    const host = useSyncExternalStore(watchDialogs, () => openDialogs[openDialogs.length - 1] ?? null, () => null);
    const box = useRef(null);
    // The top layer is the only thing above a modal dialog; showing again puts the toasts on top of it.
    useEffect(() => {
        const el = box.current;
        // showPopover throws on a removed element: the dialog can unmount in the same commit that adds a toast
        if (!el?.isConnected || !el.showPopover)
            return;
        if (el.matches(":popover-open"))
            el.hidePopover();
        el.showPopover();
    }, [host, list.length]);
    const toasts = (_jsx("div", { ref: box, popover: "manual", className: cx("vl-toasts", zoom(size)), "aria-live": "polite", children: list.map((t) => (_jsxs("div", { className: cx("vl-glass vl-toast", `vl-tone-${t.tone ?? "neutral"}`, t.out && "vl-out"), onAnimationEnd: (e) => t.out && e.target === e.currentTarget && drop(t.id), children: [_jsx("span", { children: t.title }), t.closable !== false && _jsx(IconButton, { variant: "ghost", size: "sm", label: closeLabel, onClick: () => remove(t.id), children: _jsx(Icon, { name: "x", size: 14 }) })] }, t.id))) }));
    return (_jsxs(ToastContext.Provider, { value: show, children: [children, host ? createPortal(toasts, host) : toasts] }));
}
export function useToast() {
    const show = useContext(ToastContext);
    if (!show)
        throw new Error("useToast needs <ToastProvider>");
    return show;
}
