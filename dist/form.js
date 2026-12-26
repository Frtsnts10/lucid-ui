"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useRef, useState } from "react";
import { cx, Icon, zoom } from "./utils.js";
import { usePresence } from "./overlay.js";
function Field({ label, error, size = "md", id, className, children }) {
    return (_jsxs("div", { className: className, children: [_jsxs("label", { className: cx("lu-glass lu-field", `lu-${size}`, !!error && "lu-invalid"), children: [_jsx("span", { children: label }), children] }), error && _jsx("p", { className: "lu-error", id: id, children: error })] }));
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
    return (_jsxs("div", { className: className, children: [_jsxs("div", { className: cx("lu-glass lu-field lu-password", `lu-${size}`, !!message && "lu-invalid"), children: [_jsx("label", { htmlFor: props.id ?? `${id}i`, children: _jsx("span", { children: label }) }), input, _jsx("button", { type: "button", disabled: props.disabled, "aria-label": shown ? hidePasswordText : showPasswordText, onClick: () => setShown(!shown), children: _jsx(Icon, { name: shown ? "eyeOff" : "eye", size: 20 }) })] }), message && _jsx("p", { className: "lu-error", id: id, children: message })] }));
}
export function Textarea({ label, error, size, className, ...props }) {
    const id = useId();
    return _jsx(Field, { label, error, size, id, className, children: _jsx("textarea", { rows: 3, ...props, ...aria(error, id) }) });
}
export function Select({ label, error, size, className, options, placeholder, ...props }) {
    const id = useId();
    return (_jsx(Field, { label, error, size, id, className, children: _jsxs("select", { ...props, ...aria(error, id), children: [placeholder && _jsx("option", { value: "", children: placeholder }), options.map((o) => _jsx("option", { value: o.value, children: o.label }, o.value))] }) }));
}
export function Search({ size, label, className, ...props }) {
    return (_jsxs("label", { className: cx("lu-glass lu-search", zoom(size), className), children: [_jsx(Icon, { name: "search" }), _jsx("input", { placeholder: label, ...props, type: "search", "aria-label": label })] }));
}
export function Checkbox({ size, label, className, ...props }) {
    return (_jsxs("label", { className: cx("lu-check", zoom(size), className), children: [_jsx("input", { ...props, type: "checkbox" }), _jsx("i", { "aria-hidden": true, children: _jsx(Icon, { name: "check", size: 14 }) }), _jsx("span", { children: label })] }));
}
export function RadioGroup({ size, label, options, value, defaultValue, onChange }) {
    const name = useId();
    const [inner, setInner] = useState(defaultValue);
    const current = value ?? inner;
    return (_jsxs("fieldset", { className: cx("lu-radios", zoom(size)), children: [_jsx("legend", { children: label }), options.map((o) => (_jsxs("label", { className: "lu-check lu-radio", children: [_jsx("input", { type: "radio", name: name, value: o.value, checked: current === o.value, onChange: () => { setInner(o.value); onChange?.(o.value); } }), _jsx("i", { "aria-hidden": true }), _jsx("span", { children: o.label })] }, o.value)))] }));
}
export function Toggle({ size, label, className, ...props }) {
    return (_jsxs("label", { className: cx("lu-toggle", zoom(size), className), children: [_jsx("span", { children: label }), _jsx("input", { ...props, type: "checkbox", role: "switch" }), _jsx("i", { "aria-hidden": true })] }));
}
export function Slider({ size, label, value, defaultValue = 50, min = 0, max = 100, step = 1, onChange, format = String, disabled }) {
    const [inner, setInner] = useState(defaultValue);
    const current = value ?? inner;
    return (_jsxs("label", { className: cx("lu-slider", zoom(size)), children: [_jsxs("span", { children: [label, _jsx("output", { children: format(current) })] }), _jsx("input", { type: "range", "aria-label": label, min, max, step, disabled, value: current, style: { ["--lu-fill"]: `${max > min ? ((current - min) / (max - min)) * 100 : 0}%` }, onChange: (e) => { setInner(+e.target.value); onChange?.(+e.target.value); } })] }));
}
export function Stepper({ size, label, value, defaultValue = 0, min = 0, max = 99, onChange }) {
    const [inner, setInner] = useState(defaultValue);
    const current = value ?? inner;
    const set = (n) => { const v = Math.min(max, Math.max(min, n)); setInner(v); onChange?.(v); };
    return (_jsxs("span", { className: cx("lu-glass lu-stepper", zoom(size)), role: "group", "aria-label": label, children: [_jsx("button", { type: "button", "aria-label": `${label} -1`, disabled: current <= min, onClick: () => set(current - 1), children: _jsx(Icon, { name: "minus" }) }), _jsx("output", { "aria-live": "polite", children: current }), _jsx("button", { type: "button", "aria-label": `${label} +1`, disabled: current >= max, onClick: () => set(current + 1), children: _jsx(Icon, { name: "plus" }) })] }));
}
/** One real input behind the boxes, so paste and SMS autofill work. */
export function OtpInput({ size, label, length = 6, value, onChange }) {
    const [inner, setInner] = useState("");
    const current = value ?? inner;
    return (_jsxs("span", { className: cx("lu-otp", zoom(size)), children: [_jsx("input", { "aria-label": label, inputMode: "numeric", autoComplete: "one-time-code", value: current, onChange: (e) => { const v = e.target.value.replace(/\D/g, "").slice(0, length); setInner(v); onChange?.(v); } }), Array.from({ length }, (_, i) => (_jsx("span", { "aria-hidden": true, className: cx("lu-glass", i === Math.min(current.length, length - 1) && "lu-next"), children: current[i] ?? "" }, i)))] }));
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
    return (_jsxs("div", { className: cx("lu-combo", zoom(size)), onBlur: (e) => !e.currentTarget.contains(e.relatedTarget) && setQuery(null), children: [_jsxs("label", { className: "lu-glass lu-field lu-md", children: [_jsx("span", { children: label }), _jsx("input", { role: "combobox", "aria-expanded": open, "aria-controls": id, "aria-autocomplete": "list", autoComplete: "off", "aria-activedescendant": open && found[active] ? `${id}-${active}` : undefined, value: query ?? selected?.label ?? "", onClick: () => { if (!open) {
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
                        } })] }), pop.shown && (_jsxs("ul", { className: cx("lu-glass lu-pop", pop.leaving), onAnimationEnd: pop.done, role: "listbox", id: id, "aria-label": label, children: [found.map((o, i) => (_jsx("li", { id: `${id}-${i}`, role: "option", "aria-selected": o.value === selected?.value, className: cx(i === active && "lu-active"), onPointerDown: (e) => e.preventDefault(), onClick: () => pick(o), children: o.label }, o.value))), !found.length && _jsx("li", { className: "lu-none", children: emptyText })] }))] }));
}
function accepted(file, accept) {
    if (!accept)
        return true;
    return accept.split(",").map((a) => a.trim().toLowerCase()).some((a) => a.startsWith(".") ? file.name.toLowerCase().endsWith(a)
        : a.endsWith("/*") ? file.type.startsWith(a.slice(0, -1)) : file.type === a);
}
/** Checks type and size for convenience only. Validate again on the server. */
export function Upload({ size, label, hint, accept, multiple, maxSize, onFiles, onReject }) {
    const [over, setOver] = useState(false);
    const take = (list) => {
        const all = Array.from(list ?? []).slice(0, multiple ? undefined : 1);
        const ok = all.filter((f) => accepted(f, accept) && (!maxSize || f.size <= maxSize));
        if (ok.length)
            onFiles(ok);
        if (ok.length < all.length)
            onReject?.(all.filter((f) => !ok.includes(f)));
    };
    return (_jsxs("label", { className: cx("lu-glass lu-upload", over && "lu-over", zoom(size)), onDragOver: (e) => { e.preventDefault(); setOver(true); }, onDragLeave: () => setOver(false), onDrop: (e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files); }, children: [_jsx("input", { type: "file", accept, multiple, onChange: (e) => { take(e.target.files); e.target.value = ""; } }), _jsx(Icon, { name: "upload", size: 24 }), _jsx("strong", { children: label }), hint && _jsx("small", { children: hint })] }));
}
