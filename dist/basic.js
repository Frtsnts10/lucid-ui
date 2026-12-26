"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { cx, Icon } from "./utils.js";
export function Spinner({ label }) {
    return _jsx("span", { className: "lu-spinner", role: label ? "status" : undefined, "aria-label": label, "aria-hidden": label ? undefined : true });
}
export function Button({ variant = "glass", size = "md", loading, className, children, disabled, type = "button", ...props }) {
    return (_jsxs("button", { ...props, type: type, disabled: disabled || loading, "aria-busy": loading || undefined, className: cx("lu-button", variant !== "ghost" && "lu-glass", `lu-${variant}`, `lu-${size}`, className), children: [loading && _jsx(Spinner, {}), children] }));
}
export function IconButton({ label, className, children, ...props }) {
    return _jsx(Button, { ...props, "aria-label": label, title: label, className: cx("lu-icon", className), children: children });
}
export function Card({ className, ...props }) {
    return _jsx("div", { ...props, className: cx("lu-glass lu-card", className) });
}
export function Badge({ tone = "neutral", children }) {
    return _jsx("span", { className: cx("lu-badge", `lu-tone-${tone}`), children: children });
}
export function Avatar({ name, src, size = "md" }) {
    const [broken, setBroken] = useState();
    const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
    return (_jsx("span", { className: cx("lu-avatar", `lu-${size}`), role: "img", "aria-label": name, children: src && broken !== src ? _jsx("img", { src: src, alt: "", onError: () => setBroken(src) }) : initials }));
}
export function AvatarGroup({ people, max = 4 }) {
    const rest = people.length - max;
    return (_jsxs("span", { className: "lu-avatars", children: [people.slice(0, max).map((p, i) => _jsx(Avatar, { ...p }, i)), rest > 0 && _jsxs("span", { className: "lu-avatar lu-md", children: ["+", rest] })] }));
}
export function Chip({ children, onRemove, removeLabel = "Remove" }) {
    return (_jsxs("span", { className: "lu-glass lu-chip", children: [children, onRemove && _jsx("button", { type: "button", "aria-label": removeLabel, onClick: onRemove, children: _jsx(Icon, { name: "x", size: 14 }) })] }));
}
export function Alert({ tone = "neutral", title, children }) {
    return (_jsxs("div", { className: cx("lu-glass lu-alert", `lu-tone-${tone}`), role: tone === "danger" ? "alert" : "status", children: [_jsx("strong", { children: title }), children && _jsx("div", { children: children })] }));
}
export function EmptyState({ title, description, action }) {
    return (_jsxs("div", { className: "lu-empty", children: [_jsx("strong", { children: title }), description && _jsx("p", { children: description }), action] }));
}
export function Skeleton({ width = "100%", height = 16, circle }) {
    return _jsx("span", { className: "lu-skeleton", "aria-hidden": true, style: { width: circle ? height : width, height, borderRadius: circle ? "50%" : undefined } });
}
const clamp = (n) => Math.min(100, Math.max(0, n));
export function Progress({ value, label }) {
    const v = clamp(value);
    return (_jsx("div", { className: "lu-progress", role: "progressbar", "aria-label": label, "aria-valuenow": v, "aria-valuemin": 0, "aria-valuemax": 100, children: _jsx("i", { style: { transform: `scaleX(${v / 100})` } }) }));
}
export function CircularProgress({ value, label, size = 72 }) {
    const v = clamp(value);
    return (_jsxs("span", { className: "lu-ring", role: "progressbar", "aria-label": label, "aria-valuenow": v, "aria-valuemin": 0, "aria-valuemax": 100, style: { width: size, height: size }, children: [_jsxs("svg", { viewBox: "0 0 36 36", "aria-hidden": true, children: [_jsx("circle", { cx: "18", cy: "18", r: "15.9155" }), _jsx("circle", { cx: "18", cy: "18", r: "15.9155", strokeDasharray: `${v} 100` })] }), _jsxs("b", { children: [Math.round(v), "%"] })] }));
}
