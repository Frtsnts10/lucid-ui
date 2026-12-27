"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { cx, Icon, zoom } from "./utils.js";
import { Badge, Button, Card, IconButton } from "./basic.js";
import { Upload } from "./form.js";
export function SectionHeader({ eyebrow, title, description, align = "left", badge, size, className }) {
    return (_jsxs("header", { className: cx("vl-section", align === "center" && "vl-centered", zoom(size), className), children: [badge && _jsx("div", { children: badge }), eyebrow && _jsx("span", { className: "vl-eyebrow", children: eyebrow }), _jsx("h2", { children: title }), description && _jsx("p", { children: description })] }));
}
/** Fades and slides its content in when it is scrolled into view. Without JavaScript, or with reduced motion, it is simply there. */
export function Reveal({ children, delay = 0, direction = "up", once = true, className }) {
    const ref = useRef(null);
    const [state, setState] = useState("idle");
    useLayoutEffect(() => {
        if (!ref.current || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
        setState("hidden");
        const watch = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setState("shown");
                if (once)
                    watch.disconnect();
            }
            else
                setState("hidden");
        });
        watch.observe(ref.current);
        return () => watch.disconnect();
    }, [once]);
    // The outer box is watched and never moves, so the animation cannot push itself in and out of view.
    return (_jsx("div", { ref: ref, className: cx("vl-reveal", `vl-from-${direction}`, `vl-reveal-${state}`, className), children: _jsx("div", { style: delay ? { animationDelay: `${delay}ms` } : undefined, children: children }) }));
}
/** Brand mark and name. It follows the device's light or dark mode unless `variant` fixes it. */
export function Logo({ src, darkSrc, text, alt = "Logo", variant, size = "md", className }) {
    const label = text ? "" : alt;
    return (_jsxs("span", { className: cx("vl-logo", `vl-logo-${size}`, variant && `vl-logo-on-${variant}`, darkSrc && "vl-logo-two", className), children: [_jsx("img", { className: "vl-logo-light", src: src, alt: label }), darkSrc && _jsx("img", { className: "vl-logo-dark", src: darkSrc, alt: label }), text && _jsx("span", { children: text })] }));
}
export function MetaBadge({ icon, children, tone, size }) {
    return _jsxs(Badge, { tone: tone, size: size, className: "vl-meta", children: [_jsx(Icon, { name: icon, size: 14 }), children] });
}
export const swapped = (list, i, by) => {
    const next = [...list];
    [next[i], next[i + by]] = [next[i + by], next[i]];
    return next;
};
/** After a move the focus follows the item, so it can be moved again from the keyboard. Rows are <li>, up then down. */
export function useFollowMove() {
    const root = useRef(null);
    const to = useRef(null);
    useEffect(() => {
        if (!to.current)
            return;
        const { row, up } = to.current;
        to.current = null;
        const buttons = root.current?.querySelectorAll("li")[row]?.querySelectorAll("button[data-move]");
        if (!buttons)
            return;
        const wanted = buttons[up ? 0 : 1];
        (wanted.disabled ? buttons[up ? 1 : 0] : wanted).focus();
    });
    return { root, follow: (row, by) => { to.current = { row, up: by < 0 }; } };
}
export function FeatureListInput({ label, value, defaultValue = [], onChange, placeholder, name, addLabel = "Add", removeLabel = "Remove", upLabel = "Move up", downLabel = "Move down", size }) {
    const [inner, setInner] = useState(defaultValue);
    const [text, setText] = useState("");
    const items = value ?? inner;
    const set = (next) => { setInner(next); onChange?.(next); };
    const { root, follow } = useFollowMove();
    const move = (i, by) => {
        follow(i + by, by);
        set(swapped(items, i, by));
    };
    const add = () => {
        if (!text.trim())
            return;
        set([...items, text.trim()]);
        setText("");
    };
    return (_jsxs("fieldset", { ref: root, className: cx("vl-glass vl-features", zoom(size)), children: [_jsx("legend", { className: "vl-sr", children: label }), _jsx("span", { "aria-hidden": true, children: label }), _jsx("ol", { children: items.map((item, i) => (_jsxs("li", { children: [_jsx("input", { name: name, "aria-label": `${label} ${i + 1}`, value: item, onChange: (e) => set(items.map((x, n) => (n === i ? e.target.value : x))) }), _jsx(IconButton, { "data-move": true, size: "sm", variant: "ghost", label: `${upLabel} ${i + 1}`, disabled: i === 0, onClick: () => move(i, -1), children: _jsx(Icon, { name: "up", size: 14 }) }), _jsx(IconButton, { "data-move": true, size: "sm", variant: "ghost", label: `${downLabel} ${i + 1}`, disabled: i === items.length - 1, onClick: () => move(i, 1), children: _jsx(Icon, { name: "down", size: 14 }) }), _jsx(IconButton, { size: "sm", variant: "ghost", label: `${removeLabel} ${i + 1}`, onClick: () => set(items.filter((_, n) => n !== i)), children: _jsx(Icon, { name: "x", size: 14 }) })] }, i))) }), _jsxs("div", { className: "vl-feature-add", children: [_jsx("input", { "aria-label": `${addLabel}: ${label}`, placeholder: placeholder, value: text, onChange: (e) => setText(e.target.value), onKeyDown: (e) => { if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                            e.preventDefault();
                            add();
                        } } }), _jsx(Button, { size: "sm", leftIcon: _jsx(Icon, { name: "plus", size: 14 }), onClick: add, children: addLabel })] })] }));
}
const webUrl = (text) => { try {
    return ["http:", "https:"].includes(new URL(text).protocol);
}
catch {
    return false;
} };
/** One picture: pick or drop a file, or paste a link. The checks here are for convenience; check again on the server. */
export function ImageField({ label, value, defaultValue = null, onChange, maxSize = 2 * 1024 * 1024, urlInput, hint, changeLabel = "Replace", removeLabel = "Remove", urlLabel = "Image URL", useUrlLabel = "Use link", tooBigText = "That file is too large or is not an image", badUrlText = "Use an http or https link", size, disabled, loading, actions }) {
    const off = disabled || loading;
    const [inner, setInner] = useState(defaultValue);
    const image = value === undefined ? inner : value;
    const [preview, setPreview] = useState();
    const [url, setUrl] = useState("");
    const [error, setError] = useState("");
    const id = useId();
    useEffect(() => {
        if (!image || typeof image === "string")
            return setPreview(image || undefined);
        const temporary = URL.createObjectURL(image);
        setPreview(temporary);
        return () => URL.revokeObjectURL(temporary);
    }, [image]);
    const set = (next) => { setError(""); setInner(next); onChange?.(next); };
    const link = () => {
        if (!webUrl(url.trim()))
            return setError(badUrlText);
        set(url.trim());
        setUrl("");
    };
    return (_jsxs("div", { className: cx("vl-image", zoom(size)), role: "group", "aria-labelledby": id, children: [_jsx("span", { id: id, children: label }), preview && _jsx("img", { className: "vl-glass", src: preview, alt: label }), _jsx(Upload, { label: preview ? changeLabel : label, hint: hint, accept: "image/*", maxSize: maxSize, disabled: disabled, loading: loading, onFiles: ([file]) => set(file), onReject: () => setError(tooBigText) }), urlInput && (_jsxs("div", { className: "vl-image-url", children: [_jsx("input", { className: "vl-glass", type: "url", "aria-label": urlLabel, placeholder: urlLabel, disabled: off, value: url, onChange: (e) => setUrl(e.target.value), onKeyDown: (e) => { if (e.key === "Enter") {
                            e.preventDefault();
                            link();
                        } } }), _jsx(Button, { size: "sm", disabled: off, onClick: link, children: useUrlLabel })] })), (preview || actions) && (_jsxs("div", { className: "vl-upload-actions", children: [preview && _jsx(Button, { size: "sm", variant: "ghost", disabled: off, leftIcon: _jsx(Icon, { name: "trash", size: 14 }), onClick: () => set(null), children: removeLabel }), actions] })), error && _jsx("p", { className: "vl-error", role: "alert", children: error })] }));
}
/** A setting: title and explanation on the left, switch on the right. Clicking anywhere in the row flips it. */
export function StatusToggleRow({ title, description, size, className, ...props }) {
    const id = useId();
    return (_jsxs("label", { className: cx("vl-glass vl-toggle vl-status", zoom(size), className), children: [_jsxs("span", { children: [_jsx("strong", { id: `${id}t`, children: title }), description && _jsx("small", { id: `${id}d`, children: description })] }), _jsx("input", { ...props, type: "checkbox", role: "switch", "aria-labelledby": `${id}t`, "aria-describedby": description ? `${id}d` : undefined }), _jsx("i", { "aria-hidden": true })] }));
}
export function FormSection({ number, title, description, action, columns = 1, size, className, children }) {
    const id = useId();
    return (_jsxs(Card, { size: size, className: cx("vl-form-section", className), role: "group", "aria-labelledby": id, children: [_jsxs("div", { className: "vl-form-head", children: [_jsxs("h3", { id: id, children: [number !== undefined && `${number}. `, title] }), action] }), description && _jsx("p", { children: description }), _jsx("div", { className: `vl-form-grid vl-cols-${columns}`, children: children })] }));
}
