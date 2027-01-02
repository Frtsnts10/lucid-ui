"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useCallback, useEffect, useRef, useState } from "react";
import { cx, Icon, zoom } from "./utils.js";
import { Button, IconButton } from "./basic.js";
import { Slider } from "./form.js";
import { useDismiss, usePresence } from "./overlay.js";
import { Calendar, Carousel } from "./data.js";
import { Pagination } from "./nav.js";
import { Logo } from "./sections.js";
import { pad, timeColumns } from "./time.js";
/** Gives another image the crop chosen in ImagePositioner. Its box needs `overflow: hidden` and the same aspect ratio. */
export const positionStyle = ({ x, y, zoom: scale }) => ({ width: "100%", height: "100%", objectFit: "cover", objectPosition: `${x}% ${y}%`, transformOrigin: `${x}% ${y}%`, transform: `scale(${scale})` });
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
export function ImagePositioner({ src, alt, value, defaultValue = { x: 50, y: 50, zoom: 1 }, onChange, aspect = 16 / 9, maxZoom = 3, label = "Photo position", zoomLabel = "Zoom", resetLabel = "Reset", size }) {
    const [inner, setInner] = useState(defaultValue);
    const current = value ?? inner;
    const image = useRef(null);
    const drag = useRef(null);
    const set = (next) => { setInner(next); onChange?.(next); };
    const move = (from, dx, dy) => {
        const img = image.current;
        if (!img?.naturalWidth)
            return;
        const w = img.clientWidth, h = img.clientHeight, cover = Math.max(w / img.naturalWidth, h / img.naturalHeight) * from.zoom;
        // how many pixels of the picture hang outside the frame on each side of the axis
        const spareX = img.naturalWidth * cover - w, spareY = img.naturalHeight * cover - h;
        set({ zoom: from.zoom, x: spareX > 0.5 ? clamp(from.x - (dx / spareX) * 100, 0, 100) : from.x, y: spareY > 0.5 ? clamp(from.y - (dy / spareY) * 100, 0, 100) : from.y });
    };
    const end = () => { drag.current = null; };
    return (_jsxs("div", { className: cx("vl-position", zoom(size)), children: [_jsx("div", { className: "vl-position-frame", role: "group", "aria-label": label, tabIndex: 0, style: { aspectRatio: aspect }, onPointerDown: (e) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { px: e.clientX, py: e.clientY, from: current }; }, onPointerMove: (e) => { const d = drag.current; if (d)
                    move(d.from, e.clientX - d.px, e.clientY - d.py); }, onPointerUp: end, onPointerCancel: end, onKeyDown: (e) => {
                    const by = { ArrowLeft: [12, 0], ArrowRight: [-12, 0], ArrowUp: [0, 12], ArrowDown: [0, -12] }[e.key];
                    if (!by)
                        return;
                    e.preventDefault();
                    move(current, by[0], by[1]);
                }, children: _jsx("img", { ref: image, src: src, alt: alt, draggable: false, style: positionStyle(current) }) }), _jsx(Slider, { label: zoomLabel, min: 1, max: maxZoom, step: 0.01, value: current.zoom, onChange: (z) => set({ ...current, zoom: z }), format: (z) => `${Math.round(z * 100)}%` }), _jsx(Button, { size: "sm", leftIcon: _jsx(Icon, { name: "refresh" }), onClick: () => set(defaultValue), children: resetLabel })] }));
}
/** "1–10 of 47", rows per page and page numbers. */
export function Pager({ page, pageSize, total, onPageChange, onPageSizeChange, pageSizes = [10, 25, 50], rowsLabel = "Rows per page", formatRange = (from, to, all) => `${from}–${to} of ${all}`, label, prevLabel, nextLabel, size }) {
    const count = Math.max(1, Math.ceil(total / pageSize));
    const at = clamp(page, 1, count);
    return (_jsxs("div", { className: cx("vl-pager", zoom(size)), children: [_jsx("span", { "aria-live": "polite", children: formatRange(total ? (at - 1) * pageSize + 1 : 0, Math.min(at * pageSize, total), total) }), onPageSizeChange && (_jsxs("label", { children: [rowsLabel, _jsx("select", { className: "vl-glass", value: pageSize, onChange: (e) => { onPageSizeChange(Number(e.target.value)); onPageChange(1); }, children: pageSizes.map((n) => _jsx("option", { value: n, children: n }, n)) })] })), _jsx(Pagination, { page: at, count: count, onChange: onPageChange, label: label, prevLabel: prevLabel, nextLabel: nextLabel })] }));
}
export function CopyButton({ text, label = "Copy", copiedLabel = "Copied", failedLabel = "Copy failed", iconOnly, ...props }) {
    const [state, setState] = useState("idle");
    useEffect(() => {
        if (state === "idle")
            return;
        const t = setTimeout(() => setState("idle"), 1600);
        return () => clearTimeout(t);
    }, [state]);
    // navigator.clipboard is missing on plain http
    const copy = () => { try {
        navigator.clipboard.writeText(text).then(() => setState("done"), () => setState("failed"));
    }
    catch {
        setState("failed");
    } };
    const shown = state === "done" ? copiedLabel : state === "failed" ? failedLabel : label;
    const icon = _jsx(Icon, { name: state === "done" ? "check" : state === "failed" ? "x" : "copy" }, state);
    return (_jsxs(_Fragment, { children: [iconOnly
                ? _jsx(IconButton, { ...props, label: shown, onClick: copy, children: icon })
                : _jsx(Button, { ...props, leftIcon: icon, onClick: copy, children: shown }), _jsx("span", { className: "vl-sr", role: "status", children: state === "idle" ? "" : shown })] }));
}
/** One field for a day and a time. Like the other date fields it cannot go back before `min`, which is now unless you say otherwise. */
export function DateTimePicker({ label, value, onChange, step = 5, placeholder = "-", hourLabel = "Hour", minuteLabel = "Minute", size, min, max, locale = "id-ID", ...calendar }) {
    const [inner, setInner] = useState(null);
    const selected = value === undefined ? inner : value;
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);
    const ref = useDismiss(open, close);
    const pop = usePresence(open);
    const by = Math.max(1, step) * 60e3;
    const floor = min ?? new Date();
    const set = (next) => {
        // rounding in local time: the zone offset is not always a multiple of the step
        const zone = next.getTimezoneOffset() * 60e3;
        const up = (d) => new Date(Math.ceil((d.getTime() - zone) / by) * by + zone);
        const fixed = next < floor ? up(floor) : max && next > max ? max : next;
        setInner(fixed);
        onChange?.(fixed);
    };
    const at = (h, m) => { const d = new Date(selected ?? floor); d.setHours(h, m, 0, 0); return d; };
    const off = (h, m) => at(h, m ?? 59).getTime() < Math.floor(floor.getTime() / 60e3) * 60e3 || (!!max && at(h, m ?? 0) > max);
    return (_jsxs("div", { className: cx("vl-datepicker", zoom(size)), ref: ref, children: [_jsxs("button", { type: "button", className: "vl-glass vl-field vl-md", "aria-expanded": open, onClick: () => setOpen(!open), children: [_jsx("span", { children: label }), _jsxs("b", { children: [_jsx("em", { children: selected ? selected.toLocaleString(locale, { dateStyle: "medium", timeStyle: "short" }) : placeholder }), _jsx(Icon, { name: "calendar" })] })] }), pop.shown && (_jsxs("div", { className: cx("vl-glass vl-pop vl-datetime", pop.leaving), onAnimationEnd: pop.done, children: [_jsx(Calendar, { ...calendar, locale: locale, min: floor, max: max, value: selected, onChange: (d) => { const time = selected ?? floor; d.setHours(time.getHours(), time.getMinutes(), 0, 0); set(d); } }), _jsx("div", { className: "vl-time", children: timeColumns({ step, hourLabel, minuteLabel, off, hour: selected ? pad(selected.getHours()) : undefined, minute: selected ? pad(selected.getMinutes()) : undefined,
                            onHour: (h) => set(at(Number(h), selected?.getMinutes() ?? 0)), onMinute: (m) => set(at((selected ?? floor).getHours(), Number(m))) }) })] }))] }));
}
export function NotificationBell({ items, label = "Notifications", emptyText = "Nothing new", markAllLabel = "Mark all read", onMarkAll, size }) {
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);
    const ref = useDismiss(open, close);
    const pop = usePresence(open);
    const unread = items.filter((n) => n.unread).length;
    return (_jsxs("div", { ref: ref, className: cx("vl-bell", zoom(size)), children: [_jsx(IconButton, { label: unread ? `${label} (${unread})` : label, "aria-expanded": open, onClick: () => setOpen(!open), children: _jsx(Icon, { name: "bell" }) }), unread > 0 && _jsx("b", { "aria-hidden": true, children: unread > 99 ? "99+" : unread }, unread), pop.shown && (_jsxs("div", { className: cx("vl-glass vl-pop vl-bell-list", pop.leaving), onAnimationEnd: pop.done, children: [_jsxs("header", { children: [_jsx("strong", { children: label }), onMarkAll && unread > 0 && _jsx("button", { type: "button", onClick: onMarkAll, children: markAllLabel })] }), items.length === 0 && _jsx("p", { children: emptyText }), _jsx("ul", { children: items.map((n) => (_jsx("li", { className: cx(n.unread && "vl-unread"), children: _jsxs("button", { type: "button", onClick: () => { n.onSelect?.(); close(); }, children: [_jsx("strong", { children: n.title }), n.description && _jsx("span", { children: n.description }), n.time && _jsx("small", { children: n.time })] }) }, n.id))) })] }))] }));
}
/** A strip above the page. With `storageKey` it stays closed on the next visit. */
export function AnnouncementBar({ children, icon = "megaphone", variant = "accent", action, closeLabel = "Close", onClose, storageKey, size }) {
    const [open, setOpen] = useState(true);
    const bar = usePresence(open);
    useEffect(() => {
        try {
            if (storageKey && localStorage.getItem(storageKey))
                setOpen(false);
        }
        catch { }
    }, [storageKey]);
    if (!bar.shown)
        return null;
    const dismiss = () => {
        setOpen(false);
        try {
            if (storageKey)
                localStorage.setItem(storageKey, "closed");
        }
        catch { }
        onClose?.();
    };
    return (_jsxs("aside", { className: cx("vl-announcement", variant === "glass" ? "vl-glass" : "vl-accent", bar.leaving, zoom(size)), onAnimationEnd: bar.done, children: [_jsx(Icon, { name: icon }), _jsx("div", { children: children }), action, _jsx("button", { type: "button", "aria-label": closeLabel, onClick: dismiss, children: _jsx(Icon, { name: "x", size: 18 }) })] }));
}
export function HeroBanner({ slides, label, interval = 5000, prevLabel, nextLabel, pauseLabel, playLabel, size }) {
    return (_jsx("div", { className: cx("vl-hero", zoom(size)), children: _jsx(Carousel, { label, prevLabel, nextLabel, pauseLabel, playLabel, autoPlay: interval, slides: slides.map((s, i) => (_jsxs("div", { className: "vl-hero-slide", style: s.image ? { backgroundImage: `url("${s.image}")` } : undefined, children: [_jsx("h3", { children: s.title }), s.text && _jsx("p", { children: s.text }), s.action] }, i))) }) }));
}
export function LogoLoader({ src, darkSrc, label = "Loading", variant = "pulse", size = "md" }) {
    return (_jsx("span", { className: cx("vl-logo-loader", `vl-${variant}`, `vl-load-${size}`), role: "status", "aria-label": label, children: _jsx(Logo, { src: src, darkSrc: darkSrc, alt: "", size: size }) }));
}
