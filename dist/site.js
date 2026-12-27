"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { cx, Icon, zoom } from "./utils.js";
import { Card, IconButton } from "./basic.js";
import { Sheet } from "./overlay.js";
import { swapped, useFollowMove } from "./sections.js";
/** Choices you click; they wrap onto the next line. One at a time, or several with `multiple`. */
export function FilterChips(props) {
    const [inner, setInner] = useState(props.defaultValue);
    const value = props.value ?? inner;
    const picked = Array.isArray(value) ? value : value === undefined ? [] : [value];
    const pick = (v) => {
        const next = !props.multiple ? v : picked.includes(v) ? picked.filter((x) => x !== v) : [...picked, v];
        setInner(next);
        props.onChange?.(next);
    };
    return (_jsx("div", { className: cx("vl-filters", zoom(props.size)), role: "group", "aria-label": props.label, children: props.options.map((o) => (_jsxs("button", { type: "button", className: "vl-glass", "aria-pressed": picked.includes(o.value), onClick: () => pick(o.value), children: [o.label, o.count !== undefined && _jsx("small", { children: o.count })] }, o.value))) }));
}
/** A list you reorder with up and down buttons. */
export function SortableList({ label, items, onChange, upLabel = "Move up", downLabel = "Move down", size }) {
    const { root, follow } = useFollowMove();
    const move = (i, by) => { follow(i + by, by); onChange(swapped(items, i, by)); };
    return (_jsx("ol", { ref: root, className: cx("vl-sortable", zoom(size)), "aria-label": label, children: items.map((item, i) => (_jsxs("li", { className: "vl-glass", children: [item.thumbnail && _jsx("span", { className: "vl-thumb", children: item.thumbnail }), _jsxs("span", { className: "vl-sort-text", children: [_jsx("strong", { children: item.title }), item.description && _jsx("small", { children: item.description })] }), item.actions && _jsx("span", { className: "vl-sort-actions", children: item.actions }), _jsxs("span", { className: "vl-sort-move", children: [_jsx(IconButton, { "data-move": true, size: "sm", variant: "ghost", label: `${upLabel}: ${item.title}`, disabled: i === 0, onClick: () => move(i, -1), children: _jsx(Icon, { name: "up", size: 16 }) }), _jsx(IconButton, { "data-move": true, size: "sm", variant: "ghost", label: `${downLabel}: ${item.title}`, disabled: i === items.length - 1, onClick: () => move(i, 1), children: _jsx(Icon, { name: "down", size: 16 }) })] })] }, item.id))) }));
}
/** `linkAs` takes a router link such as Next.js `Link`. */
function Links({ links, current, linkAs, onPick }) {
    const Tag = linkAs ?? "a";
    return (_jsx("ul", { children: links.map((l) => (_jsx("li", { children: _jsxs(Tag, { href: l.href, "aria-current": l.href === current ? "page" : undefined, onClick: onPick, children: [l.icon, _jsx("span", { children: l.label }), l.badge] }) }, l.href))) }));
}
/** An admin menu. On a narrow screen it becomes one button that opens a drawer. */
export function AppSidebar({ label, groups, current, header, footer, linkAs, menuLabel = "Menu", closeLabel, size, className }) {
    const [open, setOpen] = useState(false);
    const body = (_jsxs(_Fragment, { children: [header && _jsx("div", { className: "vl-side-head", children: header }), _jsx("nav", { "aria-label": label, children: groups.map((g, i) => (_jsxs("div", { children: [g.label && _jsx("span", { className: "vl-side-group", children: g.label }), _jsx(Links, { links: g.items, current: current, linkAs: linkAs, onPick: () => setOpen(false) })] }, g.label ?? i))) }), footer && _jsx("div", { className: "vl-side-foot", children: footer })] }));
    return (_jsxs("div", { className: cx("vl-appsidebar", zoom(size), className), children: [_jsx(IconButton, { className: "vl-side-open", label: menuLabel, "aria-expanded": open, onClick: () => setOpen(true), children: _jsx(Icon, { name: "menu" }) }), _jsx("aside", { className: "vl-glass", children: body }), _jsx(Sheet, { side: "left", open: open, onClose: () => setOpen(false), ariaLabel: label, closeLabel: closeLabel, children: _jsx("div", { className: "vl-side-drawer", children: body }) })] }));
}
/** The top bar of a website: logo, links, one call to action, and a drawer for them on a narrow screen. */
export function SiteNavbar({ logo, links, current, cta, linkAs, label = "Main", menuLabel = "Menu", closeLabel, className }) {
    const [open, setOpen] = useState(false);
    return (_jsxs("header", { className: cx("vl-glass vl-sitenav", className), children: [_jsx("div", { children: logo }), _jsx("nav", { "aria-label": label, children: _jsx(Links, { links: links, current: current, linkAs: linkAs }) }), cta && _jsx("div", { className: "vl-sitenav-cta", children: cta }), _jsx(IconButton, { className: "vl-sitenav-open", variant: "ghost", label: menuLabel, "aria-expanded": open, onClick: () => setOpen(true), children: _jsx(Icon, { name: "menu" }) }), _jsx(Sheet, { side: "right", open: open, onClose: () => setOpen(false), ariaLabel: menuLabel, closeLabel: closeLabel, children: _jsxs("nav", { "aria-label": label, className: "vl-side-drawer", children: [_jsx(Links, { links: links, current: current, linkAs: linkAs, onPick: () => setOpen(false) }), cta] }) })] }));
}
export function Footer({ logo, description, links = [], copyright, linkAs, label = "Footer", className }) {
    return (_jsxs("footer", { className: cx("vl-footer", className), children: [(logo || description) && _jsxs("div", { children: [logo, description && _jsx("p", { children: description })] }), links.length > 0 && _jsx("nav", { "aria-label": label, children: _jsx(Links, { links: links, linkAs: linkAs }) }), copyright && _jsx("small", { children: copyright })] }));
}
export function ProductCard({ image, badge, title, description, price, originalPrice, actions, size, className }) {
    return (_jsxs(Card, { size: size, className: cx("vl-shop", className), media: image, heading: title, description: description, footer: actions, children: [badge && _jsx("span", { className: "vl-shop-badge", children: badge }), price !== undefined && (_jsxs("span", { className: "vl-price", children: [_jsx("b", { children: price }), originalPrice !== undefined && _jsx("del", { children: originalPrice })] }))] }));
}
export function ServiceCard({ icon, title, description, features = [], action, size, className }) {
    return (_jsxs(Card, { size: size, className: cx("vl-service", className), children: [icon && _jsx("span", { className: "vl-service-icon", children: icon }), _jsx("h3", { children: title }), description && _jsx("p", { children: description }), features.length > 0 && _jsx("ul", { children: features.map((f, i) => _jsxs("li", { children: [_jsx(Icon, { name: "check", size: 16 }), f] }, i)) }), action && _jsx("div", { className: "vl-card-footer", children: action })] }));
}
/** A piece of work. With `href` the whole card is clickable, and the title names the link. */
export function WorkCard({ image, category, title, summary, href, linkAs, size, className }) {
    const Tag = linkAs ?? "a";
    return (_jsx(Card, { size: size, className: cx("vl-work", href && "vl-work-link", className), media: image, heading: href ? _jsx(Tag, { href: href, children: title }) : title, description: summary, children: category && _jsx("span", { className: "vl-eyebrow", children: category }) }));
}
/** A dark invitation block, in light mode too. */
export function CtaBanner({ title, description, actions, className }) {
    return (_jsxs("section", { "data-theme": "dark", className: cx("vl-cta", className), children: [_jsx("h2", { children: title }), description && _jsx("p", { children: description }), actions && _jsx("div", { children: actions })] }));
}
