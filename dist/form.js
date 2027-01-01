"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Children, Fragment, isValidElement, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { cx, Icon, zoom } from "./utils.js";
import { Spinner } from "./basic.js";
import { useDismiss, usePresence } from "./overlay.js";
function Field({ label, error, size = "md", id, className, children }) {
    return (_jsxs("div", { className: className, children: [_jsxs("label", { className: cx("vl-glass vl-field", `vl-${size}`, !!error && "vl-invalid"), children: [_jsx("span", { children: label }), children] }), error && _jsx("p", { className: "vl-error", id: id, children: error })] }));
}
const aria = (error, id) => ({ "aria-invalid": !!error || undefined, "aria-describedby": error ? id : undefined });
// Local date as yyyy-mm-dd (toISOString would give the UTC day).
const today = () => new Date().toLocaleDateString("en-CA");
export function Input({ label, error, size = "md", className, type, onBlur, onChange, invalidEmailText = "Enter a valid email address", showPasswordText = "Show password", hidePasswordText = "Hide password", ...props }) {
    const id = useId();
    const [badEmail, setBadEmail] = useState(false);
    const [shown, setShown] = useState(false);
    const password = type === "password";
    const email = type === "email";
    const message = error || (email && badEmail ? invalidEmailText : undefined);
    // Keyboard and autofill hints. They come before {...props}, so any of them can be overridden.
    const hints = email ? { inputMode: "email", autoComplete: "email", autoCapitalize: "none", spellCheck: false }
        : password ? { autoComplete: "current-password", autoCapitalize: "none", spellCheck: false }
            // Dates may not go back, except a date of birth (autoComplete="bday"), which may not go forward.
            : type === "date" ? (props.autoComplete === "bday" ? { max: today() } : { min: today() }) : {};
    const input = (_jsx("input", { ...hints, ...props, id: props.id ?? `${id}i`, type: password && shown ? "text" : type, ...aria(message, id), onBlur: (e) => { setBadEmail(!e.target.validity.valid && e.target.validity.typeMismatch); onBlur?.(e); }, onChange: (e) => { if (badEmail && !e.target.validity.typeMismatch)
            setBadEmail(false); onChange?.(e); } }));
    if (!password)
        return _jsx(Field, { label, error: message, size, id, className, children: input });
    // A button may not sit inside a <label>, so the password field links its label by id instead.
    return (_jsxs("div", { className: className, children: [_jsxs("div", { className: cx("vl-glass vl-field vl-password", `vl-${size}`, !!message && "vl-invalid"), children: [_jsx("label", { htmlFor: props.id ?? `${id}i`, children: _jsx("span", { children: label }) }), input, _jsx("button", { type: "button", disabled: props.disabled, "aria-label": shown ? hidePasswordText : showPasswordText, onClick: () => setShown(!shown), children: _jsx(Icon, { name: shown ? "eyeOff" : "eye", size: 20 }) })] }), message && _jsx("p", { className: "vl-error", id: id, children: message })] }));
}
export function Textarea({ label, error, size, className, showCount, onChange, ...props }) {
    const id = useId();
    const [typed, setTyped] = useState(String(props.defaultValue ?? "").length);
    const count = props.value === undefined ? typed : String(props.value).length;
    const ref = useRef(null);
    useEffect(() => {
        const form = ref.current?.form;
        const reset = () => setTimeout(() => setTyped(ref.current?.value.length ?? 0));
        form?.addEventListener("reset", reset);
        return () => form?.removeEventListener("reset", reset);
    }, []);
    return (_jsxs(Field, { label, error, size, id, className, children: [_jsx("textarea", { ref: ref, rows: 3, ...props, ...aria(error, id), onChange: (e) => { setTyped(e.target.value.length); onChange?.(e); } }), showCount && _jsxs("small", { className: "vl-count", children: [count, props.maxLength !== undefined && `/${props.maxLength}`] })] }));
}
const textOf = (node) => Children.toArray(node).join("");
/** Reads <option>, <optgroup> and fragments, so a native select's children can be moved over as they are. */
function optionsOf(nodes, group, off) {
    return Children.toArray(nodes).flatMap((node) => {
        if (!isValidElement(node))
            return [];
        const p = node.props;
        if (node.type !== "option")
            return optionsOf(p.children, node.type === "optgroup" ? p.label : group, off || p.disabled);
        const label = p.label ?? textOf(p.children);
        return [{ value: String(p.value ?? label), label, disabled: off || p.disabled, group }];
    });
}
/**
 * Velune's own dropdown. A hidden native <select> still holds the value, so `value`, `onChange(event)`,
 * `name`, `required` and form reset behave as with the platform control.
 */
export function Select({ label, error, size = "md", className, wrapperClassName, options: given_options, children, placeholder, id: given, ref: outer, onBlur, autoFocus, ...props }) {
    const options = given_options ?? optionsOf(children);
    const id = useId();
    const native = useRef(null);
    const trigger = useRef(null);
    const [current, setCurrent] = useState(String(props.value ?? props.defaultValue ?? (placeholder ? "" : options.find((o) => !o.disabled)?.value ?? "")));
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);
    const close = useCallback(() => setOpen(false), []);
    const ref = useDismiss(open, close);
    const pop = usePresence(open);
    // The placeholder can be picked again unless a value is required.
    const list = placeholder && !props.required ? [{ value: "", label: placeholder }, ...options] : options;
    const selected = options.find((o) => o.value === current);
    const sync = () => { if (native.current)
        setCurrent(native.current.value); };
    useLayoutEffect(sync);
    useEffect(() => {
        const form = native.current?.form;
        const reset = () => setTimeout(sync);
        form?.addEventListener("reset", reset);
        return () => form?.removeEventListener("reset", reset);
    }, []);
    useEffect(() => {
        if (open)
            document.getElementById(`${id}-${active}`)?.scrollIntoView({ block: "nearest" });
    }, [open, active, id]);
    // The next enabled option from `from` in direction `step`; stays put at either end.
    const step = (from, by) => {
        for (let i = from + by; i >= 0 && i < list.length; i += by)
            if (!list[i].disabled)
                return i;
        return Math.min(list.length - 1, Math.max(0, from));
    };
    const show = () => {
        const at = list.findIndex((o) => o.value === current && !o.disabled);
        setActive(at >= 0 ? at : step(-1, 1));
        setOpen(true);
    };
    const pick = (o) => {
        if (o.disabled)
            return;
        close();
        const el = native.current;
        if (!el || el.value === o.value)
            return;
        // The prototype setter plus a real event is what makes React call onChange.
        Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value").set.call(el, o.value);
        el.dispatchEvent(new Event("change", { bubbles: true }));
        sync();
    };
    const setRef = (el) => {
        native.current = el;
        if (typeof outer === "function")
            outer(el);
        else if (outer)
            outer.current = el;
    };
    const key = (e) => {
        const typed = e.key.length === 1 && e.key !== " " ? e.key.toLowerCase() : "";
        const move = e.key === "ArrowDown" ? step(active, 1) : e.key === "ArrowUp" ? step(active, -1)
            : e.key === "Home" ? step(-1, 1) : e.key === "End" ? step(list.length, -1) : null;
        if (e.key === "Tab")
            return close();
        if (e.key === "Escape") {
            if (open) {
                e.preventDefault();
                e.stopPropagation();
                close();
            }
            return;
        }
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (!open)
                show();
            else if (list[active])
                pick(list[active]);
        }
        else if (move !== null) {
            e.preventDefault();
            if (!open)
                show();
            else
                setActive(move);
        }
        else if (typed) {
            // Jump to the next option starting with that letter.
            const from = open ? active : list.findIndex((o) => o.value === current);
            const hit = list.map((_, i) => (from + 1 + i) % list.length).find((i) => !list[i].disabled && list[i].label.toLowerCase().startsWith(typed));
            if (hit !== undefined) {
                setActive(hit);
                setOpen(true);
            }
        }
    };
    return (_jsxs("div", { ref: ref, className: cx("vl-select", zoom(size === "md" ? undefined : size), wrapperClassName), onBlur: (e) => {
            if (e.currentTarget.contains(e.relatedTarget))
                return;
            close();
            onBlur?.({ ...e, target: native.current, currentTarget: native.current });
        }, children: [_jsxs("button", { type: "button", ref: trigger, id: given ?? `${id}b`, className: cx("vl-glass vl-field vl-md", !!error && "vl-invalid", className), role: "combobox", "aria-haspopup": "listbox", "aria-expanded": open, "aria-controls": `${id}l`, "aria-labelledby": `${id}t`, "aria-activedescendant": open ? `${id}-${active}` : undefined, disabled: props.disabled, autoFocus: autoFocus, ...aria(error, id), onClick: () => (open ? close() : show()), onKeyDown: key, children: [_jsx("span", { id: `${id}t`, children: label }), _jsxs("b", { className: selected ? undefined : "vl-empty-value", children: [_jsx("em", { children: selected?.label ?? placeholder ?? "" }), _jsx(Icon, { name: "down" })] })] }), _jsxs("select", { ...props, ref: setRef, className: "vl-native", tabIndex: -1, "aria-hidden": true, onFocus: () => trigger.current?.focus(), onChange: (e) => { setCurrent(e.target.value); props.onChange?.(e); }, children: [placeholder && _jsx("option", { value: "", children: placeholder }), options.map((o) => _jsx("option", { value: o.value, disabled: o.disabled, children: o.label }, o.value))] }), pop.shown && (_jsx("ul", { className: cx("vl-glass vl-pop", pop.leaving), onAnimationEnd: pop.done, role: "listbox", id: `${id}l`, "aria-label": label, children: list.map((o, i) => (_jsxs(Fragment, { children: [o.group && o.group !== list[i - 1]?.group && _jsx("li", { role: "presentation", className: "vl-group", children: o.group }), _jsxs("li", { id: `${id}-${i}`, role: "option", "aria-selected": o.value === current, "aria-disabled": o.disabled || undefined, className: cx(i === active && "vl-active"), onPointerDown: (e) => e.preventDefault(), onPointerEnter: () => !o.disabled && setActive(i), onClick: () => { pick(o); if (!o.disabled)
                                trigger.current?.focus(); }, children: [o.label, o.value === current && _jsx(Icon, { name: "check", size: 16 })] })] }, o.value))) })), error && _jsx("p", { className: "vl-error", id: id, children: error })] }));
}
export function Search({ size, label, className, ...props }) {
    return (_jsxs("label", { className: cx("vl-glass vl-search", zoom(size), className), children: [_jsx(Icon, { name: "search" }), _jsx("input", { placeholder: label, ...props, type: "search", "aria-label": label })] }));
}
export function Checkbox({ size, label, className, ...props }) {
    return (_jsxs("label", { className: cx("vl-check", zoom(size), className), children: [_jsx("input", { ...props, type: "checkbox" }), _jsx("i", { "aria-hidden": true, children: _jsx(Icon, { name: "check", size: 14, touch: "none" }) }), _jsx("span", { children: label })] }));
}
export function RadioGroup({ size, label, options, value, defaultValue, onChange }) {
    const name = useId();
    const [inner, setInner] = useState(defaultValue);
    const current = value ?? inner;
    return (_jsxs("fieldset", { className: cx("vl-radios", zoom(size)), children: [_jsx("legend", { children: label }), options.map((o) => (_jsxs("label", { className: "vl-check vl-radio", children: [_jsx("input", { type: "radio", name: name, value: o.value, checked: current === o.value, onChange: () => { setInner(o.value); onChange?.(o.value); } }), _jsx("i", { "aria-hidden": true }), _jsx("span", { children: o.label })] }, o.value)))] }));
}
export function Toggle({ size, label, className, ...props }) {
    return (_jsxs("label", { className: cx("vl-toggle", zoom(size), className), children: [_jsx("span", { children: label }), _jsx("input", { ...props, type: "checkbox", role: "switch" }), _jsx("i", { "aria-hidden": true })] }));
}
export function Slider({ size, label, value, defaultValue = 50, min = 0, max = 100, step = 1, onChange, format = String, disabled }) {
    const [inner, setInner] = useState(defaultValue);
    const current = value ?? inner;
    return (_jsxs("label", { className: cx("vl-slider", zoom(size)), children: [_jsxs("span", { children: [label, _jsx("output", { children: format(current) })] }), _jsx("input", { type: "range", "aria-label": label, min, max, step, disabled, value: current, style: { ["--vl-fill"]: `${max > min ? ((current - min) / (max - min)) * 100 : 0}%` }, onChange: (e) => { setInner(+e.target.value); onChange?.(+e.target.value); } })] }));
}
export function Stepper({ size, label, value, defaultValue = 0, min = 0, max = 99, onChange }) {
    const [inner, setInner] = useState(defaultValue);
    const current = value ?? inner;
    const set = (n) => { const v = Math.min(max, Math.max(min, n)); setInner(v); onChange?.(v); };
    return (_jsxs("span", { className: cx("vl-glass vl-stepper", zoom(size)), role: "group", "aria-label": label, children: [_jsx("button", { type: "button", "aria-label": `${label} -1`, disabled: current <= min, onClick: () => set(current - 1), children: _jsx(Icon, { name: "minus" }) }), _jsx("output", { "aria-live": "polite", children: current }), _jsx("button", { type: "button", "aria-label": `${label} +1`, disabled: current >= max, onClick: () => set(current + 1), children: _jsx(Icon, { name: "plus" }) })] }));
}
/** One real input behind the boxes, so paste and SMS autofill work. */
export function OtpInput({ size, label, length = 6, value, onChange }) {
    const [inner, setInner] = useState("");
    const current = value ?? inner;
    return (_jsxs("span", { className: cx("vl-otp", zoom(size)), children: [_jsx("input", { "aria-label": label, inputMode: "numeric", autoComplete: "one-time-code", value: current, onChange: (e) => { const v = e.target.value.replace(/\D/g, "").slice(0, length); setInner(v); onChange?.(v); } }), Array.from({ length }, (_, i) => (_jsx("span", { "aria-hidden": true, className: cx("vl-glass", i === Math.min(current.length, length - 1) && "vl-next"), children: current[i] ?? "" }, i)))] }));
}
export function Combobox({ size, label, options, value, onChange, emptyText = "No results" }) {
    const id = useId();
    const [inner, setInner] = useState("");
    const [query, setQuery] = useState(null); // null = closed
    const [active, setActive] = useState(0);
    const selected = options.find((o) => o.value === (value ?? inner));
    const open = query !== null;
    const pop = usePresence(open);
    const typed = useRef(""); // keeps the list unchanged while it fades out
    if (query !== null)
        typed.current = query;
    const found = options.filter((o) => o.label.toLowerCase().includes(typed.current.toLowerCase()));
    const pick = (o) => { setInner(o.value); onChange?.(o.value); setQuery(null); };
    return (_jsxs("div", { className: cx("vl-combo", zoom(size)), onBlur: (e) => !e.currentTarget.contains(e.relatedTarget) && setQuery(null), children: [_jsxs("label", { className: "vl-glass vl-field vl-md", children: [_jsx("span", { children: label }), _jsx("input", { role: "combobox", "aria-expanded": open, "aria-controls": id, "aria-autocomplete": "list", autoComplete: "off", "aria-activedescendant": open && found[active] ? `${id}-${active}` : undefined, value: query ?? selected?.label ?? "", onClick: () => { if (!open) {
                            setQuery("");
                            setActive(0);
                        } }, onChange: (e) => { setQuery(e.target.value); setActive(0); }, onKeyDown: (e) => {
                            if (e.key === "Escape")
                                setQuery(null);
                            else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                                e.preventDefault();
                                if (!open) {
                                    setQuery("");
                                    setActive(0);
                                    return;
                                }
                                const n = found.length || 1;
                                setActive((active + (e.key === "ArrowDown" ? 1 : n - 1)) % n);
                            }
                            else if (e.key === "Enter" && open) {
                                e.preventDefault();
                                if (found[active])
                                    pick(found[active]);
                            }
                        } })] }), pop.shown && (_jsxs("ul", { className: cx("vl-glass vl-pop", pop.leaving), onAnimationEnd: pop.done, role: "listbox", id: id, "aria-label": label, children: [found.map((o, i) => (_jsx("li", { id: `${id}-${i}`, role: "option", "aria-selected": o.value === selected?.value, className: cx(i === active && "vl-active"), onPointerDown: (e) => e.preventDefault(), onClick: () => pick(o), children: o.label }, o.value))), !found.length && _jsx("li", { className: "vl-none", children: emptyText })] }))] }));
}
function accepted(file, accept) {
    if (!accept)
        return true;
    return accept.split(",").map((a) => a.trim().toLowerCase()).some((a) => a.startsWith(".") ? file.name.toLowerCase().endsWith(a)
        : a.endsWith("/*") ? file.type.startsWith(a.slice(0, -1)) : file.type === a);
}
/** Checks type and size for convenience only. Validate again on the server. */
export function Upload({ size, label, hint, accept, multiple, maxSize, onFiles, onReject, disabled, loading, actions }) {
    const off = disabled || loading;
    const [over, setOver] = useState(false);
    const take = (list) => {
        if (off)
            return;
        const all = Array.from(list ?? []).slice(0, multiple ? undefined : 1);
        const ok = all.filter((f) => accepted(f, accept) && (!maxSize || f.size <= maxSize));
        if (ok.length)
            onFiles(ok);
        if (ok.length < all.length)
            onReject?.(all.filter((f) => !ok.includes(f)));
    };
    const drop = (_jsxs("label", { "aria-busy": loading || undefined, className: cx("vl-glass vl-upload", over && !off && "vl-over", off && "vl-off", zoom(size)), onDragOver: (e) => { e.preventDefault(); setOver(true); }, onDragLeave: () => setOver(false), onDrop: (e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files); }, children: [_jsx("input", { type: "file", accept, multiple, disabled: off, onChange: (e) => { take(e.target.files); e.target.value = ""; } }), loading ? _jsx(Spinner, {}) : _jsx(Icon, { name: "upload", size: 24 }), _jsx("strong", { children: label }), hint && _jsx("small", { children: hint })] }));
    return actions ? _jsxs("div", { className: "vl-upload-box", children: [drop, _jsx("div", { className: "vl-upload-actions", children: actions })] }) : drop;
}
// shortcut: whole, non-negative amounts only (Rupiah has no cents in daily use); add decimals when a currency needs them.
export function CurrencyInput({ label, value, defaultValue = null, onChange, prefix = "Rp", locale = "id-ID", name, error, size, className, ...props }) {
    const id = useId();
    const [inner, setInner] = useState(defaultValue);
    const current = value === undefined ? inner : value;
    const format = (n) => n.toLocaleString(locale);
    const text = current == null ? "" : format(current);
    const input = useRef(null);
    const after = useRef(null); // digits right of the caret, kept across reformatting
    useLayoutEffect(() => {
        if (after.current === null)
            return;
        let at = text.length;
        for (let seen = 0; at > 0 && seen < after.current; at--)
            if (/\d/.test(text[at - 1]))
                seen++;
        input.current?.setSelectionRange(at, at);
        after.current = null;
    });
    return (_jsxs(Field, { label, error, size, id, className, children: [_jsxs("span", { className: "vl-money", children: [prefix && _jsx("b", { "aria-hidden": true, children: prefix }), _jsx("input", { ...props, ref: input, inputMode: "numeric", value: text, ...aria(error, id), onChange: (e) => {
                            const el = e.target;
                            after.current = el.value.slice(el.selectionStart ?? el.value.length).replace(/\D/g, "").length;
                            const digits = el.value.replace(/\D/g, "").slice(0, 15);
                            const next = digits ? Number(digits) : null;
                            setInner(next);
                            onChange?.(next);
                        } })] }), name && _jsx("input", { type: "hidden", name: name, value: current ?? "" })] }));
}
const pad = (n) => String(n).padStart(2, "0");
/** 24-hour time as "HH:mm". */
export function TimePicker({ label, value, defaultValue = "", onChange, step = 5, placeholder = "--:--", hourLabel = "Hour", minuteLabel = "Minute", size }) {
    const [inner, setInner] = useState(defaultValue);
    const current = value ?? inner;
    const [hour, minute] = current.split(":");
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);
    const ref = useDismiss(open, close);
    const pop = usePresence(open);
    const set = (v) => { setInner(v); onChange?.(v); };
    const column = (title, list, chosen, pick) => (_jsx("div", { role: "group", "aria-label": title, children: list.map((v) => _jsx("button", { type: "button", "aria-pressed": v === chosen, onClick: () => pick(v), children: v }, v)) }));
    return (_jsxs("div", { className: cx("vl-datepicker", zoom(size)), ref: ref, children: [_jsxs("button", { type: "button", className: "vl-glass vl-field vl-md", "aria-expanded": open, onClick: () => setOpen(!open), children: [_jsx("span", { children: label }), _jsxs("b", { children: [current || placeholder, _jsx(Icon, { name: "clock" })] })] }), pop.shown && (_jsxs("div", { className: cx("vl-glass vl-pop vl-time", pop.leaving), onAnimationEnd: pop.done, children: [column(hourLabel, Array.from({ length: 24 }, (_, i) => pad(i)), hour, (h) => set(`${h}:${minute ?? "00"}`)), column(minuteLabel, Array.from({ length: Math.ceil(60 / Math.max(1, step)) }, (_, i) => pad(i * Math.max(1, step))), minute, (m) => { set(`${hour || "00"}:${m}`); close(); ref.current?.querySelector("button")?.focus(); })] }))] }));
}
export function MultiSelect({ label, options, value, defaultValue = [], onChange, placeholder = "-", searchLabel = "Search", emptyText = "No results", size }) {
    const [inner, setInner] = useState(defaultValue);
    const current = value ?? inner;
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const close = useCallback(() => setOpen(false), []);
    const ref = useDismiss(open, close);
    const pop = usePresence(open);
    const found = options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()));
    const toggle = (v) => {
        const next = current.includes(v) ? current.filter((x) => x !== v) : [...current, v];
        setInner(next);
        onChange?.(next);
    };
    const chosen = options.filter((o) => current.includes(o.value)).map((o) => o.label);
    return (_jsxs("div", { className: cx("vl-datepicker", zoom(size)), ref: ref, children: [_jsxs("button", { type: "button", className: "vl-glass vl-field vl-md", "aria-expanded": open, onClick: () => { setOpen(!open); setQuery(""); }, children: [_jsx("span", { children: label }), _jsxs("b", { children: [_jsx("em", { children: chosen.join(", ") || placeholder }), _jsx(Icon, { name: "down" })] })] }), pop.shown && (_jsxs("div", { className: cx("vl-glass vl-pop vl-multi", pop.leaving), onAnimationEnd: pop.done, role: "group", "aria-label": label, children: [_jsx("input", { type: "search", "aria-label": searchLabel, placeholder: searchLabel, value: query, onChange: (e) => setQuery(e.target.value) }), found.map((o) => (_jsxs("label", { className: "vl-check", children: [_jsx("input", { type: "checkbox", checked: current.includes(o.value), onChange: () => toggle(o.value) }), _jsx("i", { "aria-hidden": true, children: _jsx(Icon, { name: "check", size: 14, touch: "none" }) }), _jsx("span", { children: o.label })] }, o.value))), !found.length && _jsx("p", { children: emptyText })] }))] }));
}
