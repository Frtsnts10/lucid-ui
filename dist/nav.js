"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from "react";
import { cx, Icon, zoom } from "./utils.js";
export function Tabs({ items, value, defaultValue, onChange, label, size, variant = "pill" }) {
    const name = useId();
    const [inner, setInner] = useState(defaultValue ?? items[0]?.value);
    const current = value ?? inner;
    const index = items.findIndex((i) => i.value === current);
    return (_jsxs("div", { className: cx("vl-tabs", variant === "pill" ? "vl-glass" : "vl-underline", zoom(size)), role: "radiogroup", "aria-label": label, style: { gridTemplateColumns: `repeat(${items.length}, 1fr)` }, children: [index >= 0 && _jsx("i", { "aria-hidden": true, style: { width: `calc((100% - 8px) / ${items.length})`, transform: `translateX(${index * 100}%)` } }), items.map((item) => (_jsxs("label", { children: [_jsx("input", { type: "radio", name: name, checked: item.value === current, onChange: () => { setInner(item.value); onChange?.(item.value); } }), _jsx("span", { children: item.label })] }, item.value)))] }));
}
export function Navbar({ size, brand, children }) {
    return _jsxs("nav", { className: cx("vl-glass vl-navbar", zoom(size)), children: [_jsx("strong", { children: brand }), _jsx("div", { children: children })] });
}
function NavList({ label, items, value, onChange, className, size }) {
    const index = items.findIndex((i) => i.value === value);
    return (_jsxs("nav", { className: cx("vl-glass", className, zoom(size)), "aria-label": label, children: [index >= 0 && _jsx("i", { "aria-hidden": true, style: { "--vl-n": items.length, "--vl-i": index } }), items.map((i) => (_jsxs("button", { type: "button", "aria-current": i.value === value ? "page" : undefined, onClick: () => onChange(i.value), children: [i.icon, _jsx("span", { children: i.label })] }, i.value)))] }));
}
export const BottomBar = (props) => _jsx(NavList, { ...props, className: "vl-bottombar" });
export const Sidebar = (props) => _jsx(NavList, { ...props, className: "vl-sidebar" });
export function Breadcrumb({ size, items, label = "Breadcrumb" }) {
    return (_jsx("nav", { className: zoom(size) || undefined, "aria-label": label, children: _jsx("ol", { className: "vl-crumbs", children: items.map((item, i) => (_jsxs("li", { children: [i > 0 && _jsx(Icon, { name: "right", size: 14 }), item.href && i < items.length - 1 ? _jsx("a", { href: item.href, children: item.label })
                        : _jsx("span", { "aria-current": i === items.length - 1 ? "page" : undefined, children: item.label })] }, i))) }) }));
}
export function pageList(page, count) {
    const keep = [1, page - 1, page, page + 1, count].filter((n) => n >= 1 && n <= count);
    return [...new Set(keep)].sort((a, b) => a - b).flatMap((n, i, all) => (i && n - all[i - 1] > 1 ? [null, n] : [n]));
}
export function Pagination({ size, page, count, onChange, label = "Pagination", prevLabel = "Previous", nextLabel = "Next" }) {
    return (_jsxs("nav", { className: cx("vl-pages", zoom(size)), "aria-label": label, children: [_jsx("button", { type: "button", "aria-label": prevLabel, disabled: page <= 1, onClick: () => onChange(page - 1), children: _jsx(Icon, { name: "left" }) }), pageList(page, count).map((n, i) => n === null ? _jsx("span", { children: _jsx(Icon, { name: "more", size: 14 }) }, `gap${i}`) : (_jsx("button", { type: "button", className: cx(n === page && "vl-glass"), "aria-current": n === page ? "page" : undefined, onClick: () => onChange(n), children: n }, n))), _jsx("button", { type: "button", "aria-label": nextLabel, disabled: page >= count, onClick: () => onChange(page + 1), children: _jsx(Icon, { name: "right" }) })] }));
}
export function Steps({ steps, current, size, variant = "numbers" }) {
    return (_jsx("ol", { className: cx("vl-glass vl-steps", `vl-${variant}`, zoom(size)), children: steps.map((s, i) => (_jsxs("li", { "aria-current": i === current ? "step" : undefined, className: cx(i < current && "vl-done"), children: [_jsx("i", { children: i < current ? _jsx(Icon, { name: "check", size: 14 }) : i + 1 }), s] }, s))) }));
}
export function Accordion({ items, size, variant = "grouped" }) {
    const id = useId();
    const [open, setOpen] = useState(null);
    return (_jsx("div", { className: cx("vl-accordion", variant === "grouped" ? "vl-glass" : "vl-separated", zoom(size)), children: items.map((item, i) => {
            const on = open === item.title;
            return (_jsxs("div", { className: cx("vl-item", on && "vl-open", variant === "separated" && "vl-glass"), children: [_jsxs("button", { type: "button", id: `${id}b${i}`, "aria-expanded": on, "aria-controls": `${id}p${i}`, onClick: () => setOpen(on ? null : item.title), children: [item.title, _jsx(Icon, { name: "down", size: 16 })] }), _jsx("div", { role: "region", id: `${id}p${i}`, "aria-labelledby": `${id}b${i}`, children: _jsx("div", { children: _jsx("div", { children: item.content }) }) })] }, item.title));
        }) }));
}
