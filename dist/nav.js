"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from "react";
import { cx, Icon } from "./utils.js";
export function Tabs({ items, value, defaultValue, onChange, label }) {
    const name = useId();
    const [inner, setInner] = useState(defaultValue ?? items[0]?.value);
    const current = value ?? inner;
    const index = items.findIndex((i) => i.value === current);
    return (_jsxs("div", { className: "lu-glass lu-tabs", role: "radiogroup", "aria-label": label, style: { gridTemplateColumns: `repeat(${items.length}, 1fr)` }, children: [index >= 0 && _jsx("i", { "aria-hidden": true, style: { width: `calc((100% - 8px) / ${items.length})`, transform: `translateX(${index * 100}%)` } }), items.map((item) => (_jsxs("label", { children: [_jsx("input", { type: "radio", name: name, checked: item.value === current, onChange: () => { setInner(item.value); onChange?.(item.value); } }), _jsx("span", { children: item.label })] }, item.value)))] }));
}
export function Navbar({ brand, children }) {
    return _jsxs("nav", { className: "lu-glass lu-navbar", children: [_jsx("strong", { children: brand }), _jsx("div", { children: children })] });
}
function NavList({ label, items, value, onChange, className }) {
    const index = items.findIndex((i) => i.value === value);
    return (_jsxs("nav", { className: cx("lu-glass", className), "aria-label": label, children: [index >= 0 && _jsx("i", { "aria-hidden": true, style: { "--lu-n": items.length, "--lu-i": index } }), items.map((i) => (_jsxs("button", { type: "button", "aria-current": i.value === value ? "page" : undefined, onClick: () => onChange(i.value), children: [i.icon, _jsx("span", { children: i.label })] }, i.value)))] }));
}
export const BottomBar = (props) => _jsx(NavList, { ...props, className: "lu-bottombar" });
export const Sidebar = (props) => _jsx(NavList, { ...props, className: "lu-sidebar" });
export function Breadcrumb({ items, label = "Breadcrumb" }) {
    return (_jsx("nav", { "aria-label": label, children: _jsx("ol", { className: "lu-crumbs", children: items.map((item, i) => (_jsxs("li", { children: [i > 0 && _jsx(Icon, { name: "right", size: 14 }), item.href && i < items.length - 1 ? _jsx("a", { href: item.href, children: item.label })
                        : _jsx("span", { "aria-current": i === items.length - 1 ? "page" : undefined, children: item.label })] }, i))) }) }));
}
export function pageList(page, count) {
    const keep = [1, page - 1, page, page + 1, count].filter((n) => n >= 1 && n <= count);
    return [...new Set(keep)].sort((a, b) => a - b).flatMap((n, i, all) => (i && n - all[i - 1] > 1 ? [null, n] : [n]));
}
export function Pagination({ page, count, onChange, label = "Pagination", prevLabel = "Previous", nextLabel = "Next" }) {
    return (_jsxs("nav", { className: "lu-pages", "aria-label": label, children: [_jsx("button", { type: "button", "aria-label": prevLabel, disabled: page <= 1, onClick: () => onChange(page - 1), children: _jsx(Icon, { name: "left" }) }), pageList(page, count).map((n, i) => n === null ? _jsx("span", { children: "\u2026" }, `gap${i}`) : (_jsx("button", { type: "button", className: cx(n === page && "lu-glass"), "aria-current": n === page ? "page" : undefined, onClick: () => onChange(n), children: n }, n))), _jsx("button", { type: "button", "aria-label": nextLabel, disabled: page >= count, onClick: () => onChange(page + 1), children: _jsx(Icon, { name: "right" }) })] }));
}
export function Steps({ steps, current }) {
    return (_jsx("ol", { className: "lu-glass lu-steps", children: steps.map((s, i) => (_jsxs("li", { "aria-current": i === current ? "step" : undefined, className: cx(i < current && "lu-done"), children: [_jsx("i", { children: i < current ? _jsx(Icon, { name: "check", size: 14 }) : i + 1 }), s] }, s))) }));
}
export function Accordion({ items }) {
    const id = useId();
    const [open, setOpen] = useState(null);
    return (_jsx("div", { className: "lu-glass lu-accordion", children: items.map((item, i) => {
            const on = open === item.title;
            return (_jsxs("div", { className: cx("lu-item", on && "lu-open"), children: [_jsxs("button", { type: "button", id: `${id}b${i}`, "aria-expanded": on, "aria-controls": `${id}p${i}`, onClick: () => setOpen(on ? null : item.title), children: [item.title, _jsx(Icon, { name: "down", size: 16 })] }), _jsx("div", { role: "region", id: `${id}p${i}`, "aria-labelledby": `${id}b${i}`, children: _jsx("div", { children: _jsx("div", { children: item.content }) }) })] }, item.title));
        }) }));
}
