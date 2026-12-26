"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { cx, Icon, zoom } from "./utils.js";
import { Button, Chip, IconButton, Progress } from "./basic.js";
import { Input, Select } from "./form.js";
import { Modal, useDismiss, usePresence } from "./overlay.js";
export function Popover({ label, children, size }) {
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);
    const ref = useDismiss(open, close);
    const pop = usePresence(open);
    return (_jsxs("div", { ref: ref, className: cx("vl-popover", zoom(size)), children: [_jsx(Button, { "aria-expanded": open, onClick: () => setOpen(!open), children: label }), pop.shown && _jsx("div", { className: cx("vl-glass vl-pop vl-popover-body", pop.leaving), onAnimationEnd: pop.done, children: children })] }));
}
/** Right click, long press or the keyboard menu key opens the actions at that spot. */
export function ContextMenu({ items, children, size }) {
    const [at, setAt] = useState({ x: 0, y: 0 });
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);
    const ref = useDismiss(open, close);
    const pop = usePresence(open);
    const show = (e) => {
        e.preventDefault();
        const box = ref.current.getBoundingClientRect();
        setAt({ x: Math.max(0, Math.min(e.clientX - box.left, box.width - 200)), y: Math.max(0, e.clientY - box.top) });
        setOpen(true);
    };
    useEffect(() => { if (open)
        ref.current?.querySelector(".vl-menu-list button")?.focus(); }, [open, ref]);
    return (_jsxs("div", { ref: ref, className: cx("vl-context", zoom(size)), onContextMenu: show, children: [children, pop.shown && (_jsx("div", { className: cx("vl-glass vl-pop vl-menu-list", pop.leaving), style: { left: at.x, top: at.y }, onAnimationEnd: pop.done, children: items.map((item) => (_jsx("button", { type: "button", className: cx(item.danger && "vl-danger-text"), onClick: () => { close(); item.onSelect(); }, children: item.label }, item.label))) }))] }));
}
/** Searchable list of actions. Ctrl+K (Cmd+K on Mac) calls `onOpen`. */
export function CommandPalette({ open, onOpen, onClose, items, label = "Commands", placeholder = "Type a command", emptyText = "No results", size }) {
    const [query, setQuery] = useState("");
    const [active, setActive] = useState(0);
    const id = useId();
    const found = items.filter((c) => c.label.toLowerCase().includes(query.trim().toLowerCase()));
    useEffect(() => {
        const key = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            onOpen();
        } };
        document.addEventListener("keydown", key);
        return () => document.removeEventListener("keydown", key);
    }, [onOpen]);
    useEffect(() => { if (open) {
        setQuery("");
        setActive(0);
    } }, [open]);
    const run = (c) => { if (!c)
        return; onClose(); c.onSelect(); };
    const keys = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            run(found[active]);
            return;
        }
        const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
        if (!step || !found.length)
            return;
        e.preventDefault();
        setActive((active + step + found.length) % found.length);
    };
    return (_jsxs(Modal, { open: open, onClose: onClose, title: label, size: size, hideClose: true, children: [_jsx("input", { className: "vl-command-input", autoFocus: true, role: "combobox", "aria-expanded": true, "aria-controls": id, "aria-label": placeholder, placeholder: placeholder, "aria-activedescendant": found[active] ? `${id}${active}` : undefined, value: query, onChange: (e) => { setQuery(e.target.value); setActive(0); }, onKeyDown: keys }), _jsx("ul", { id: id, role: "listbox", "aria-label": label, className: "vl-command", children: found.map((c, i) => (_jsxs("li", { id: `${id}${i}`, role: "option", "aria-selected": i === active, onPointerMove: () => setActive(i), onClick: () => run(c), children: [c.icon && _jsx(Icon, { name: c.icon }), _jsx("span", { children: c.label }), c.hint && _jsx(Kbd, { children: c.hint })] }, c.label))) }), !found.length && _jsx("p", { children: emptyText })] }));
}
export function Divider({ label, variant = "solid", size }) {
    return _jsx("div", { role: "separator", "aria-label": label, className: cx("vl-divider", `vl-${variant}`, zoom(size)), children: label && _jsx("span", { children: label }) });
}
export function Kbd({ children, size }) {
    return _jsx("kbd", { className: cx("vl-glass vl-kbd", zoom(size)), children: children });
}
export function Rating({ label, value, defaultValue = 0, max = 5, readOnly, onChange, size }) {
    const [inner, setInner] = useState(defaultValue);
    const now = value ?? inner;
    const name = useId();
    return (_jsxs("fieldset", { className: cx("vl-rating", zoom(size)), disabled: readOnly, children: [_jsx("legend", { className: "vl-sr", children: label }), Array.from({ length: max }, (_, i) => (_jsxs("label", { className: cx(i < now && "vl-on"), children: [_jsx("input", { type: "radio", name: name, className: "vl-sr", checked: Math.round(now) === i + 1, onChange: () => { setInner(i + 1); onChange?.(i + 1); } }), _jsxs("span", { className: "vl-sr", children: [i + 1, " / ", max] }), _jsx(Icon, { name: "star", size: 24 })] }, i)))] }));
}
export function TagInput({ label, value, defaultValue = [], onChange, placeholder, removeLabel = "Remove", size }) {
    const [inner, setInner] = useState(defaultValue);
    const [text, setText] = useState("");
    const tags = value ?? inner;
    const set = (next) => { setInner(next); onChange?.(next); };
    const add = () => {
        const tag = text.trim();
        if (tag && !tags.includes(tag))
            set([...tags, tag]);
        setText("");
    };
    return (_jsxs("div", { className: cx("vl-glass vl-field vl-tags", zoom(size)), children: [_jsx("span", { children: label }), _jsxs("div", { children: [tags.map((t) => _jsx(Chip, { removeLabel: `${removeLabel} ${t}`, onRemove: () => set(tags.filter((x) => x !== t)), children: t }, t)), _jsx("input", { "aria-label": label, placeholder: placeholder, value: text, onChange: (e) => setText(e.target.value), onBlur: add, onKeyDown: (e) => {
                            if (e.nativeEvent.isComposing)
                                return;
                            if (e.key === "Enter" || e.key === ",") {
                                e.preventDefault();
                                add();
                            }
                            else if (e.key === "Backspace" && !text)
                                set(tags.slice(0, -1));
                        } })] })] }));
}
export function ColorPicker({ label, value, defaultValue = "#ffab91", swatches = ["#ffab91", "#7cc8ff", "#bba7ff", "#3fd0bd", "#ff8fab", "#ffcf8a"], onChange, size }) {
    const [inner, setInner] = useState(defaultValue);
    const now = value ?? inner;
    const set = (hex) => { setInner(hex); onChange?.(hex); };
    return (_jsxs("div", { className: cx("vl-colors", zoom(size)), role: "group", "aria-label": label, children: [_jsxs("span", { children: [label, " ", _jsx("code", { children: now })] }), _jsxs("div", { children: [swatches.map((c) => _jsx("button", { type: "button", "aria-label": c, "aria-pressed": c === now, style: { background: c }, onClick: () => set(c) }, c)), _jsx("input", { type: "color", "aria-label": `${label} +`, value: now, onChange: (e) => set(e.target.value) })] })] }));
}
/** `onChange` gets the dial code and number joined, for example "+628123456789". Validate on the server. */
export function PhoneInput({ label, codeLabel = "Code", codes = ["+62", "+60", "+65", "+1", "+44", "+61", "+81"], onChange, size }) {
    const [code, setCode] = useState(codes[0]);
    const [number, setNumber] = useState("");
    const send = (c, n) => onChange?.(n ? c + n.replace(/^0+/, "") : "");
    return (_jsxs("div", { className: cx("vl-phone", zoom(size)), children: [_jsx(Select, { label: codeLabel, value: code, options: codes.map((c) => ({ value: c, label: c })), onChange: (e) => { setCode(e.target.value); send(e.target.value, number); } }), _jsx(Input, { label: label, type: "tel", inputMode: "tel", autoComplete: "tel-national", value: number, onChange: (e) => { const n = e.target.value.replace(/\D/g, ""); setNumber(n); send(code, n); } })] }));
}
export function Timeline({ items, size }) {
    return (_jsx("ol", { className: cx("vl-timeline", zoom(size)), children: items.map((item, i) => (_jsxs("li", { className: `vl-tone-${item.tone ?? "neutral"}`, children: [_jsx("i", { children: item.icon && _jsx(Icon, { name: item.icon, size: 14 }) }), _jsxs("div", { children: [_jsx("strong", { children: item.title }), item.description && _jsx("p", { children: item.description }), item.time && _jsx("small", { children: item.time })] })] }, i))) }));
}
/** Folders are native <details>, so the keyboard and screen readers work without extra code. */
export function Tree({ nodes, onSelect, label, size }) {
    const branch = (list) => list.map((node) => (_jsx("li", { children: node.children
            ? _jsxs("details", { children: [_jsxs("summary", { children: [_jsx(Icon, { name: "right", size: 14 }), _jsx(Icon, { name: "folder" }), node.label] }), _jsx("ul", { children: branch(node.children) })] })
            : _jsxs("button", { type: "button", onClick: () => onSelect?.(node), children: [_jsx(Icon, { name: "file" }), node.label] }) }, node.id)));
    return _jsx("ul", { className: cx("vl-tree", zoom(size)), "aria-label": label, children: branch(nodes) });
}
// shortcut: charts draw values of zero and up; add a baseline when negative data is needed.
const positive = (p) => Math.max(0, p.value);
const shade = (i) => `color-mix(in srgb, var(--velune-accent) ${100 - (i % 5) * 17}%, transparent)`;
const data_table = ({ data, label, format = String }) => (_jsxs("table", { className: "vl-sr", children: [_jsx("caption", { children: label }), _jsx("tbody", { children: data.map((p) => _jsxs("tr", { children: [_jsx("th", { children: p.label }), _jsx("td", { children: format(p.value) })] }, p.label)) })] }));
export function BarChart({ data, label, format = String, size }) {
    const top = Math.max(1, ...data.map(positive));
    return (_jsxs("figure", { className: cx("vl-chart vl-bars", zoom(size)), children: [_jsx("div", { "aria-hidden": true, children: data.map((p) => _jsxs("span", { title: `${p.label}: ${format(p.value)}`, children: [_jsx("b", { children: _jsx("i", { style: { height: `${(positive(p) / top) * 100}%` } }) }), _jsx("small", { children: p.label })] }, p.label)) }), data_table({ data, label, format })] }));
}
export function LineChart({ data, label, format = String, variant = "area", size }) {
    const top = Math.max(1, ...data.map(positive));
    const points = data.map((p, i) => `${data.length > 1 ? (i / (data.length - 1)) * 100 : 50},${38 - (positive(p) / top) * 36}`).join(" ");
    return (_jsxs("figure", { className: cx("vl-chart vl-line", zoom(size)), children: [_jsxs("svg", { viewBox: "0 0 100 40", preserveAspectRatio: "none", "aria-hidden": true, children: [variant === "area" && _jsx("polygon", { points: `0,40 ${points} 100,40` }), _jsx("polyline", { points: points })] }), _jsx("div", { "aria-hidden": true, children: data.map((p) => _jsx("small", { children: p.label }, p.label)) }), data_table({ data, label, format })] }));
}
export function DonutChart({ data, label, format = String, size }) {
    const total = data.reduce((sum, p) => sum + positive(p), 0);
    let before = 0;
    return (_jsxs("figure", { className: cx("vl-chart vl-donut", zoom(size)), children: [_jsx("svg", { viewBox: "0 0 42 42", "aria-hidden": true, children: data.map((p, i) => {
                    const part = total ? (positive(p) / total) * 100 : 0;
                    const offset = 25 - before;
                    before += part;
                    return _jsx("circle", { cx: "21", cy: "21", r: "15.9155", style: { stroke: shade(i) }, strokeDasharray: `${part} ${100 - part}`, strokeDashoffset: offset }, p.label);
                }) }), _jsx("ul", { "aria-hidden": true, children: data.map((p, i) => _jsxs("li", { children: [_jsx("i", { style: { background: shade(i) } }), p.label, _jsx("b", { children: format(p.value) })] }, p.label)) }), data_table({ data, label, format })] }));
}
export function Lightbox({ images, prevLabel = "Previous image", nextLabel = "Next image", closeLabel = "Close", size }) {
    const [at, setAt] = useState(0);
    const [open, setOpen] = useState(false);
    const go = (step) => setAt((at + step + images.length) % images.length);
    const image = images[at];
    return (_jsxs("div", { className: cx("vl-gallery", zoom(size)), onKeyDown: (e) => { if (open && e.key === "ArrowRight")
            go(1); if (open && e.key === "ArrowLeft")
            go(-1); }, children: [images.map((img, i) => _jsx("button", { type: "button", "aria-haspopup": "dialog", onClick: () => { setAt(i); setOpen(true); }, children: _jsx("img", { src: img.src, alt: img.alt, loading: "lazy" }) }, img.src)), _jsxs(Modal, { open: open, onClose: () => setOpen(false), title: image?.alt ?? "", size: "lg", children: [image && _jsx("img", { src: image.src, alt: image.alt }, image.src), _jsxs("div", { className: "vl-actions", children: [_jsx(IconButton, { label: prevLabel, onClick: () => go(-1), children: _jsx(Icon, { name: "left" }) }), _jsx(IconButton, { label: nextLabel, onClick: () => go(1), children: _jsx(Icon, { name: "right" }) }), _jsx(Button, { onClick: () => setOpen(false), children: closeLabel })] })] })] }));
}
export function ChatBubble({ side = "in", author, time, children, size }) {
    return (_jsxs("div", { className: cx("vl-chat", side === "out" && "vl-mine", zoom(size)), children: [author && _jsx("small", { children: author }), _jsx("div", { className: side === "in" ? "vl-glass" : undefined, children: children }), time && _jsx("small", { children: time })] }));
}
export function UploadList({ files, onRemove, removeLabel = "Remove", size }) {
    return (_jsx("ul", { className: cx("vl-uploads", zoom(size)), children: files.map((f) => (_jsxs("li", { className: cx("vl-glass", !!f.error && "vl-invalid"), children: [_jsx(Icon, { name: f.error ? "error" : f.progress >= 100 ? "success" : "file" }), _jsxs("div", { children: [_jsx("span", { children: f.name }), f.error ? _jsx("small", { children: f.error }) : _jsx(Progress, { label: f.name, value: f.progress, size: "sm" })] }), onRemove && _jsx(IconButton, { size: "sm", variant: "ghost", label: `${removeLabel} ${f.name}`, onClick: () => onRemove(f.name), children: _jsx(Icon, { name: "x", size: 14 }) })] }, f.name))) }));
}
/**
 * Velune's signature: content behind frosted glass, with a small "moon" of clear glass that follows the pointer.
 * It guards against someone looking over your shoulder. The content is still in the page, so it is not a security control.
 * While peeking, `children` is rendered a second time inside the lens, so pass display content, not form fields.
 */
export function Veil({ children, showLabel = "Show", hideLabel = "Hide", radius = 44, size }) {
    const [open, setOpen] = useState(false);
    const [peek, setPeek] = useState(false);
    const content = useRef(null);
    // Screen readers and the Tab key skip the content until it is shown.
    useEffect(() => { if (content.current)
        content.current.inert = !open; }, [open]);
    // Cover again when the tab is left.
    useEffect(() => {
        const away = () => { if (document.hidden)
            setOpen(false); };
        document.addEventListener("visibilitychange", away);
        return () => document.removeEventListener("visibilitychange", away);
    }, []);
    const move = (e) => {
        const box = e.currentTarget.getBoundingClientRect();
        const stage = e.currentTarget.parentElement;
        stage.style.setProperty("--x", `${((e.clientX - box.left) / box.width) * 100}%`);
        stage.style.setProperty("--y", `${((e.clientY - box.top) / box.height) * 100}%`);
        setPeek(true);
    };
    const leave = () => setPeek(false);
    return (_jsxs("div", { className: cx("vl-veil", open && "vl-open", peek && !open && "vl-peek", zoom(size)), children: [_jsxs("div", { className: "vl-veil-stage", style: { "--r": `${radius}px` }, children: [_jsx("div", { ref: content, "aria-hidden": !open, children: children }), peek && !open && _jsx("div", { className: "vl-veil-lens", "aria-hidden": true, children: children }), _jsx("i", { "aria-hidden": true, onPointerDown: move, onPointerMove: move, onPointerLeave: leave, onPointerUp: (e) => { if (e.pointerType !== "mouse")
                            leave(); }, onPointerCancel: leave })] }), _jsxs(Button, { size: "sm", "aria-pressed": open, onClick: () => setOpen(!open), children: [_jsx(Icon, { name: open ? "eyeOff" : "eye" }), open ? hideLabel : showLabel] })] }));
}
