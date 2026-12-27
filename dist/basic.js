"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { cx, Icon, zoom } from "./utils.js";
export function Spinner({ label, variant = "ring", size }) {
    return (_jsx("span", { className: cx("vl-spinner", `vl-${variant}`, zoom(size)), role: label ? "status" : undefined, "aria-label": label, "aria-hidden": label ? undefined : true, children: (variant === "dots" || variant === "bars") && _jsxs(_Fragment, { children: [_jsx("i", {}), _jsx("i", {}), _jsx("i", {})] }) }));
}
export function Button({ variant = "glass", size = "md", loading, fullWidth, leftIcon, rightIcon, className, children, disabled, type = "button", ...props }) {
    return (_jsxs("button", { ...props, type: type, disabled: disabled || loading, "aria-busy": loading || undefined, className: cx("vl-button", variant !== "ghost" && "vl-glass", `vl-${variant}`, `vl-${size}`, fullWidth && "vl-full", className), children: [loading ? _jsx(Spinner, {}) : leftIcon, children, rightIcon] }));
}
export function IconButton({ label, className, children, ...props }) {
    return _jsx(Button, { ...props, "aria-label": label, title: label, className: cx("vl-icon", className), children: children });
}
/** Looks like a Button, is a link. */
export function LinkButton({ as, variant = "glass", size = "md", fullWidth, leftIcon, rightIcon, className, children, ...props }) {
    const Tag = as ?? "a";
    return (_jsxs(Tag, { ...props, className: cx("vl-button", variant !== "ghost" && "vl-glass", `vl-${variant}`, `vl-${size}`, fullWidth && "vl-full", className), children: [leftIcon, children, rightIcon] }));
}
export function IconLinkButton({ label, className, ...props }) {
    return _jsx(LinkButton, { ...props, "aria-label": label, title: label, className: cx("vl-icon", className) });
}
/** A link inside a sentence. */
export function TextLink({ as, leftIcon, rightIcon, className, children, ...props }) {
    const Tag = as ?? "a";
    return _jsxs(Tag, { ...props, className: cx("vl-link", className), children: [leftIcon, children, rightIcon] });
}
/** Plain container, or a laid out card when given media, heading, description or footer.
 *  With href the whole card is one link, so keep buttons and other links out of it. */
export function Card({ variant = "glass", size = "md", layout = "vertical", media, heading, description, footer, href, className, children, ...props }) {
    const Tag = (href ? "a" : "div");
    const laidOut = media || heading || description || footer;
    return (_jsxs(Tag, { ...props, ...(href ? { href } : {}), className: cx("vl-card", `vl-card-${variant}`, variant !== "outline" && "vl-glass", `vl-card-${size}`, href && "vl-card-link", !!media && layout === "horizontal" && "vl-card-row", className), children: [media && _jsx("div", { className: "vl-card-media", children: media }), laidOut ? (_jsxs("div", { className: "vl-card-body", children: [heading && _jsx("strong", { className: "vl-card-heading", children: heading }), description && _jsx("span", { className: "vl-card-description", children: description }), children, footer && _jsx("div", { className: "vl-card-footer", children: footer })] })) : children] }));
}
export function Badge({ tone = "neutral", variant = "soft", size, uppercase, mono, className, children }) {
    return _jsx("span", { className: cx("vl-badge", `vl-tone-${tone}`, `vl-${variant}`, zoom(size), uppercase && "vl-upper", mono && "vl-mono", className), children: children });
}
export function Avatar({ name, src, size = "md", shape = "circle" }) {
    const [broken, setBroken] = useState();
    const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
    return (_jsx("span", { className: cx("vl-avatar", `vl-${size}`, shape === "square" && "vl-square"), role: "img", "aria-label": name, children: src && broken !== src ? _jsx("img", { src: src, alt: "", onError: () => setBroken(src) }) : initials }));
}
export function AvatarGroup({ people, max = 4, size, shape }) {
    const rest = people.length - max;
    return (_jsxs("span", { className: cx("vl-avatars", zoom(size)), children: [people.slice(0, max).map((p, i) => _jsx(Avatar, { ...p, shape: shape }, i)), rest > 0 && _jsxs("span", { className: cx("vl-avatar vl-md", shape === "square" && "vl-square"), children: ["+", rest] })] }));
}
export function Chip({ children, onRemove, removeLabel = "Remove", variant = "glass", size }) {
    return (_jsxs("span", { className: cx("vl-chip", variant !== "outline" && "vl-glass", `vl-${variant}`, zoom(size)), children: [children, onRemove && _jsx("button", { type: "button", "aria-label": removeLabel, onClick: onRemove, children: _jsx(Icon, { name: "x", size: 14 }) })] }));
}
export function Alert({ tone = "neutral", variant = "accent", size, title, children }) {
    return (_jsxs("div", { className: cx("vl-alert", variant !== "outline" && "vl-glass", `vl-tone-${tone}`, `vl-${variant}`, zoom(size)), role: tone === "danger" ? "alert" : "status", children: [_jsx("strong", { children: title }), children && _jsx("div", { children: children })] }));
}
export function EmptyState({ title, description, action, size }) {
    return (_jsxs("div", { className: cx("vl-empty", zoom(size)), children: [_jsx("strong", { children: title }), description && _jsx("p", { children: description }), action] }));
}
export function Skeleton({ width = "100%", height = 16, circle }) {
    return _jsx("span", { className: "vl-skeleton", "aria-hidden": true, style: { width: circle ? height : width, height, borderRadius: circle ? "50%" : undefined } });
}
const clamp = (n) => Math.min(100, Math.max(0, n));
/** Leave out `value` when the amount of work is unknown. */
export function Progress({ value, label, variant = "bar", size }) {
    const v = value === undefined ? undefined : clamp(value);
    return (_jsx("div", { className: cx("vl-progress", `vl-${variant}`, v === undefined && "vl-indeterminate", zoom(size)), role: "progressbar", "aria-label": label, "aria-valuenow": v, "aria-valuemin": 0, "aria-valuemax": 100, children: _jsx("i", { style: v === undefined ? undefined : { transform: `scaleX(${v / 100})` } }) }));
}
const rings = { sm: 48, md: 72, lg: 104 };
export function CircularProgress({ value, label, size = "md", variant = "ring" }) {
    const v = value === undefined ? undefined : clamp(value);
    const px = typeof size === "number" ? size : rings[size];
    const sweep = variant === "gauge" ? 75 : 100; // the circle's length is 100
    return (_jsxs("span", { className: cx("vl-ring", `vl-${variant}`, v === undefined && "vl-indeterminate"), role: "progressbar", "aria-label": label, "aria-valuenow": v, "aria-valuemin": 0, "aria-valuemax": 100, style: { width: px, height: px, fontSize: px * 0.18 }, children: [_jsxs("svg", { viewBox: "0 0 36 36", "aria-hidden": true, children: [_jsx("circle", { cx: "18", cy: "18", r: "15.9155", strokeDasharray: `${sweep} 100` }), _jsx("circle", { cx: "18", cy: "18", r: "15.9155", strokeDasharray: `${((v ?? 25) * sweep) / 100} 100` })] }), v !== undefined && _jsxs("b", { children: [Math.round(v), "%"] })] }));
}
