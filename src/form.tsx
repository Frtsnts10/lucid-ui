"use client";
import { Children, Fragment, isValidElement, useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ComponentPropsWithRef, type ComponentPropsWithoutRef, type KeyboardEvent, type ReactNode } from "react";
import { cx, Icon, zoom, type Size } from "./utils.js";
import { Spinner } from "./basic.js";
import { useDismiss, usePresence } from "./overlay.js";

export type Option = { value: string; label: string; disabled?: boolean; group?: string };
type FieldProps = { label: string; error?: string; size?: Size };

function Field({ label, error, size = "md", id, className, children }: FieldProps & { id: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label className={cx("vl-glass vl-field", `vl-${size}`, !!error && "vl-invalid")}>
        <span>{label}</span>
        {children}
      </label>
      {error && <p className="vl-error" id={id}>{error}</p>}
    </div>
  );
}
const aria = (error: string | undefined, id: string) => ({ "aria-invalid": !!error || undefined, "aria-describedby": error ? id : undefined });

export type InputProps = Omit<ComponentPropsWithoutRef<"input">, "size"> & FieldProps & {
  /** Shown after leaving an email field with a malformed address. */
  invalidEmailText?: string;
  showPasswordText?: string;
  hidePasswordText?: string;
};

// Local date as yyyy-mm-dd (toISOString would give the UTC day).
const today = () => new Date().toLocaleDateString("en-CA");

export function Input({ label, error, size = "md", className, type, onBlur, onChange,
  invalidEmailText = "Enter a valid email address", showPasswordText = "Show password", hidePasswordText = "Hide password", ...props }: InputProps) {
  const id = useId();
  const [badEmail, setBadEmail] = useState(false);
  const [shown, setShown] = useState(false);
  const password = type === "password";
  const email = type === "email";
  const message = error || (email && badEmail ? invalidEmailText : undefined);
  // Keyboard and autofill hints. They come before {...props}, so any of them can be overridden.
  const hints = email ? { inputMode: "email" as const, autoComplete: "email", autoCapitalize: "none", spellCheck: false }
    : password ? { autoComplete: "current-password", autoCapitalize: "none", spellCheck: false }
    // Dates may not go back, except a date of birth (autoComplete="bday"), which may not go forward.
    : type === "date" ? (props.autoComplete === "bday" ? { max: today() } : { min: today() }) : {};
  const input = (
    <input {...hints} {...props} id={props.id ?? `${id}i`} type={password && shown ? "text" : type} {...aria(message, id)}
      onBlur={(e) => { setBadEmail(!e.target.validity.valid && e.target.validity.typeMismatch); onBlur?.(e); }}
      onChange={(e) => { if (badEmail && !e.target.validity.typeMismatch) setBadEmail(false); onChange?.(e); }} />
  );
  if (!password) return <Field {...{ label, error: message, size, id, className }}>{input}</Field>;
  // A button may not sit inside a <label>, so the password field links its label by id instead.
  return (
    <div className={className}>
      <div className={cx("vl-glass vl-field vl-password", `vl-${size}`, !!message && "vl-invalid")}>
        <label htmlFor={props.id ?? `${id}i`}><span>{label}</span></label>
        {input}
        <button type="button" disabled={props.disabled} aria-label={shown ? hidePasswordText : showPasswordText} onClick={() => setShown(!shown)}>
          <Icon name={shown ? "eyeOff" : "eye"} size={20} />
        </button>
      </div>
      {message && <p className="vl-error" id={id}>{message}</p>}
    </div>
  );
}

export function Textarea({ label, error, size, className, showCount, onChange, ...props }:
  ComponentPropsWithoutRef<"textarea"> & FieldProps & { /** "7/140" under the text; set `maxLength` for the limit. */ showCount?: boolean }) {
  const id = useId();
  const [typed, setTyped] = useState(String(props.defaultValue ?? "").length);
  const count = props.value === undefined ? typed : String(props.value).length;
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const form = ref.current?.form;
    const reset = () => setTimeout(() => setTyped(ref.current?.value.length ?? 0));
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, []);
  return (
    <Field {...{ label, error, size, id, className }}>
      <textarea ref={ref} rows={3} {...props} {...aria(error, id)} onChange={(e) => { setTyped(e.target.value.length); onChange?.(e); }} />
      {showCount && <small className="vl-count">{count}{props.maxLength !== undefined && `/${props.maxLength}`}</small>}
    </Field>
  );
}

const textOf = (node: ReactNode) => Children.toArray(node).join("");
/** Reads <option>, <optgroup> and fragments, so a native select's children can be moved over as they are. */
function optionsOf(nodes: ReactNode, group?: string, off?: boolean): Option[] {
  return Children.toArray(nodes).flatMap((node) => {
    if (!isValidElement(node)) return [];
    const p = node.props as { value?: unknown; label?: string; disabled?: boolean; children?: ReactNode };
    if (node.type !== "option") return optionsOf(p.children, node.type === "optgroup" ? p.label : group, off || p.disabled);
    const label = p.label ?? textOf(p.children);
    return [{ value: String(p.value ?? label), label, disabled: off || p.disabled, group }];
  });
}

/**
 * Velune's own dropdown. A hidden native <select> still holds the value, so `value`, `onChange(event)`,
 * `name`, `required` and form reset behave as with the platform control.
 */
export function Select({ label, error, size = "md", className, wrapperClassName, options: given_options, children, placeholder, id: given, ref: outer, onBlur, autoFocus, ...props }:
  Omit<ComponentPropsWithRef<"select">, "size" | "multiple"> & FieldProps & { options?: Option[]; placeholder?: string; wrapperClassName?: string }) {
  const options = given_options ?? optionsOf(children);
  const id = useId();
  const native = useRef<HTMLSelectElement | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [current, setCurrent] = useState(String(props.value ?? props.defaultValue ?? (placeholder ? "" : options.find((o) => !o.disabled)?.value ?? "")));
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss(open, close);
  const pop = usePresence(open);
  // The placeholder can be picked again unless a value is required.
  const list = placeholder && !props.required ? [{ value: "", label: placeholder }, ...options] : options;
  const selected = options.find((o) => o.value === current);
  const sync = () => { if (native.current) setCurrent(native.current.value); };
  useLayoutEffect(sync);
  useEffect(() => {
    const form = native.current?.form;
    const reset = () => setTimeout(sync);
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, []);
  useEffect(() => {
    if (open) document.getElementById(`${id}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [open, active, id]);
  // The next enabled option from `from` in direction `step`; stays put at either end.
  const step = (from: number, by: 1 | -1) => {
    for (let i = from + by; i >= 0 && i < list.length; i += by) if (!list[i].disabled) return i;
    return Math.min(list.length - 1, Math.max(0, from));
  };
  const show = () => {
    const at = list.findIndex((o) => o.value === current && !o.disabled);
    setActive(at >= 0 ? at : step(-1, 1));
    setOpen(true);
  };
  const pick = (o: Option) => {
    if (o.disabled) return;
    close();
    const el = native.current;
    if (!el || el.value === o.value) return;
    // The prototype setter plus a real event is what makes React call onChange.
    Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value")!.set!.call(el, o.value);
    el.dispatchEvent(new Event("change", { bubbles: true }));
    sync();
  };
  const setRef = (el: HTMLSelectElement | null) => {
    native.current = el;
    if (typeof outer === "function") outer(el);
    else if (outer) outer.current = el;
  };
  const key = (e: KeyboardEvent) => {
    const typed = e.key.length === 1 && e.key !== " " ? e.key.toLowerCase() : "";
    const move = e.key === "ArrowDown" ? step(active, 1) : e.key === "ArrowUp" ? step(active, -1)
      : e.key === "Home" ? step(-1, 1) : e.key === "End" ? step(list.length, -1) : null;
    if (e.key === "Tab") return close();
    if (e.key === "Escape") { if (open) { e.preventDefault(); e.stopPropagation(); close(); } return; }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!open) show();
      else if (list[active]) pick(list[active]);
    } else if (move !== null) {
      e.preventDefault();
      if (!open) show(); else setActive(move);
    } else if (typed) {
      // Jump to the next option starting with that letter.
      const from = open ? active : list.findIndex((o) => o.value === current);
      const hit = list.map((_, i) => (from + 1 + i) % list.length).find((i) => !list[i].disabled && list[i].label.toLowerCase().startsWith(typed));
      if (hit !== undefined) { setActive(hit); setOpen(true); }
    }
  };
  return (
    <div ref={ref} className={cx("vl-select", zoom(size === "md" ? undefined : size), wrapperClassName)}
      onBlur={(e) => {
        if (e.currentTarget.contains(e.relatedTarget)) return;
        close();
        onBlur?.({ ...e, target: native.current!, currentTarget: native.current! });
      }}>
      <button type="button" ref={trigger} id={given ?? `${id}b`} className={cx("vl-glass vl-field vl-md", !!error && "vl-invalid", className)}
        role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}l`} aria-labelledby={`${id}t`}
        aria-activedescendant={open ? `${id}-${active}` : undefined} disabled={props.disabled} autoFocus={autoFocus}
        {...aria(error, id)} onClick={() => (open ? close() : show())} onKeyDown={key}>
        <span id={`${id}t`}>{label}</span>
        <b className={selected ? undefined : "vl-empty-value"}><em>{selected?.label ?? placeholder ?? ""}</em><Icon name="down" /></b>
      </button>
      <select {...props} ref={setRef} className="vl-native" tabIndex={-1} aria-hidden
        onFocus={() => trigger.current?.focus()} onChange={(e) => { setCurrent(e.target.value); props.onChange?.(e); }}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>)}
      </select>
      {pop.shown && (
        <ul className={cx("vl-glass vl-pop", pop.leaving)} onAnimationEnd={pop.done} role="listbox" id={`${id}l`} aria-label={label}>
          {list.map((o, i) => (
            <Fragment key={o.value}>
              {o.group && o.group !== list[i - 1]?.group && <li role="presentation" className="vl-group">{o.group}</li>}
              <li id={`${id}-${i}`} role="option" aria-selected={o.value === current} aria-disabled={o.disabled || undefined} className={cx(i === active && "vl-active")}
                onPointerDown={(e) => e.preventDefault()} onPointerEnter={() => !o.disabled && setActive(i)} onClick={() => { pick(o); if (!o.disabled) trigger.current?.focus(); }}>
                {o.label}{o.value === current && <Icon name="check" size={16} />}
              </li>
            </Fragment>
          ))}
        </ul>
      )}
      {error && <p className="vl-error" id={id}>{error}</p>}
    </div>
  );
}

export function Search({ size, label, className, ...props }: { size?: Size } & Omit<ComponentPropsWithoutRef<"input">, "size" | "type"> & { label: string }) {
  return (
    <label className={cx("vl-glass vl-search", zoom(size), className)}>
      <Icon name="search" />
      <input placeholder={label} {...props} type="search" aria-label={label} />
    </label>
  );
}

type CheckProps = Omit<ComponentPropsWithoutRef<"input">, "type" | "size"> & { label: ReactNode };

export function Checkbox({ size, label, className, ...props }: { size?: Size } & CheckProps) {
  return (
    <label className={cx("vl-check", zoom(size), className)}>
      <input {...props} type="checkbox" />
      <i aria-hidden><Icon name="check" size={14} touch="none" /></i>
      <span>{label}</span>
    </label>
  );
}

export function RadioGroup({ size, label, options, value, defaultValue, onChange }:
  { size?: Size; label: string; options: Option[]; value?: string; defaultValue?: string; onChange?: (v: string) => void }) {
  const name = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  return (
    <fieldset className={cx("vl-radios", zoom(size))}>
      <legend>{label}</legend>
      {options.map((o) => (
        <label className="vl-check vl-radio" key={o.value}>
          <input type="radio" name={name} value={o.value} checked={current === o.value}
            onChange={() => { setInner(o.value); onChange?.(o.value); }} />
          <i aria-hidden />
          <span>{o.label}</span>
        </label>
      ))}
    </fieldset>
  );
}

export function Toggle({ size, label, className, ...props }: { size?: Size } & CheckProps) {
  return (
    <label className={cx("vl-toggle", zoom(size), className)}>
      <span>{label}</span>
      <input {...props} type="checkbox" role="switch" />
      <i aria-hidden />
    </label>
  );
}

export function Slider({ size, label, value, defaultValue = 50, min = 0, max = 100, step = 1, onChange, format = String, disabled }:
  { size?: Size; label: string; value?: number; defaultValue?: number; min?: number; max?: number; step?: number; onChange?: (v: number) => void; format?: (v: number) => string; disabled?: boolean }) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  return (
    <label className={cx("vl-slider", zoom(size))}>
      <span>{label}<output>{format(current)}</output></span>
      <input type="range" aria-label={label} {...{ min, max, step, disabled }} value={current}
        style={{ ["--vl-fill" as string]: `${max > min ? ((current - min) / (max - min)) * 100 : 0}%` }}
        onChange={(e) => { setInner(+e.target.value); onChange?.(+e.target.value); }} />
    </label>
  );
}

export function Stepper({ size, label, value, defaultValue = 0, min = 0, max = 99, onChange }:
  { size?: Size; label: string; value?: number; defaultValue?: number; min?: number; max?: number; onChange?: (v: number) => void }) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const set = (n: number) => { const v = Math.min(max, Math.max(min, n)); setInner(v); onChange?.(v); };
  return (
    <span className={cx("vl-glass vl-stepper", zoom(size))} role="group" aria-label={label}>
      <button type="button" aria-label={`${label} -1`} disabled={current <= min} onClick={() => set(current - 1)}><Icon name="minus" /></button>
      <output aria-live="polite">{current}</output>
      <button type="button" aria-label={`${label} +1`} disabled={current >= max} onClick={() => set(current + 1)}><Icon name="plus" /></button>
    </span>
  );
}

/** One real input behind the boxes, so paste and SMS autofill work. */
export function OtpInput({ size, label, length = 6, value, onChange }: { size?: Size; label: string; length?: number; value?: string; onChange?: (v: string) => void }) {
  const [inner, setInner] = useState("");
  const current = value ?? inner;
  return (
    <span className={cx("vl-otp", zoom(size))}>
      <input aria-label={label} inputMode="numeric" autoComplete="one-time-code" value={current}
        onChange={(e) => { const v = e.target.value.replace(/\D/g, "").slice(0, length); setInner(v); onChange?.(v); }} />
      {Array.from({ length }, (_, i) => (
        <span aria-hidden key={i} className={cx("vl-glass", i === Math.min(current.length, length - 1) && "vl-next")}>{current[i] ?? ""}</span>
      ))}
    </span>
  );
}

export function Combobox({ size, label, options, value, onChange, emptyText = "No results" }:
  { size?: Size; label: string; options: Option[]; value?: string; onChange?: (v: string) => void; emptyText?: string }) {
  const id = useId();
  const [inner, setInner] = useState("");
  const [query, setQuery] = useState<string | null>(null); // null = closed
  const [active, setActive] = useState(0);
  const selected = options.find((o) => o.value === (value ?? inner));
  const open = query !== null;
  const pop = usePresence(open);
  const typed = useRef(""); // keeps the list unchanged while it fades out
  if (query !== null) typed.current = query;
  const found = options.filter((o) => o.label.toLowerCase().includes(typed.current.toLowerCase()));
  const pick = (o: Option) => { setInner(o.value); onChange?.(o.value); setQuery(null); };
  return (
    <div className={cx("vl-combo", zoom(size))} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setQuery(null)}>
      <label className="vl-glass vl-field vl-md">
        <span>{label}</span>
        <input role="combobox" aria-expanded={open} aria-controls={id} aria-autocomplete="list" autoComplete="off"
          aria-activedescendant={open && found[active] ? `${id}-${active}` : undefined}
          value={query ?? selected?.label ?? ""}
          onClick={() => { if (!open) { setQuery(""); setActive(0); } }}
          onChange={(e) => { setQuery(e.target.value); setActive(0); }}
          onKeyDown={(e) => {
            if (e.key === "Escape") setQuery(null);
            else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              if (!open) { setQuery(""); setActive(0); return; }
              const n = found.length || 1;
              setActive((active + (e.key === "ArrowDown" ? 1 : n - 1)) % n);
            } else if (e.key === "Enter" && open) {
              e.preventDefault();
              if (found[active]) pick(found[active]);
            }
          }} />
      </label>
      {pop.shown && (
        <ul className={cx("vl-glass vl-pop", pop.leaving)} onAnimationEnd={pop.done} role="listbox" id={id} aria-label={label}>
          {found.map((o, i) => (
            <li key={o.value} id={`${id}-${i}`} role="option" aria-selected={o.value === selected?.value}
              className={cx(i === active && "vl-active")} onPointerDown={(e) => e.preventDefault()} onClick={() => pick(o)}>
              {o.label}
            </li>
          ))}
          {!found.length && <li className="vl-none">{emptyText}</li>}
        </ul>
      )}
    </div>
  );
}

function accepted(file: File, accept?: string) {
  if (!accept) return true;
  return accept.split(",").map((a) => a.trim().toLowerCase()).some((a) =>
    a.startsWith(".") ? file.name.toLowerCase().endsWith(a)
      : a.endsWith("/*") ? file.type.startsWith(a.slice(0, -1)) : file.type === a);
}

/** Checks type and size for convenience only. Validate again on the server. */
export function Upload({ size, label, hint, accept, multiple, maxSize, onFiles, onReject, disabled, loading, actions }:
  { size?: Size; label: string; hint?: string; accept?: string; multiple?: boolean; maxSize?: number; onFiles: (f: File[]) => void; onReject?: (f: File[]) => void;
    disabled?: boolean; loading?: boolean; /** Extra buttons under the drop area. */ actions?: ReactNode }) {
  const off = disabled || loading;
  const [over, setOver] = useState(false);
  const take = (list: FileList | null) => {
    if (off) return;
    const all = Array.from(list ?? []).slice(0, multiple ? undefined : 1);
    const ok = all.filter((f) => accepted(f, accept) && (!maxSize || f.size <= maxSize));
    if (ok.length) onFiles(ok);
    if (ok.length < all.length) onReject?.(all.filter((f) => !ok.includes(f)));
  };
  const drop = (
    <label aria-busy={loading || undefined} className={cx("vl-glass vl-upload", over && !off && "vl-over", off && "vl-off", zoom(size))}
      onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files); }}>
      <input type="file" {...{ accept, multiple }} disabled={off} onChange={(e) => { take(e.target.files); e.target.value = ""; }} />
      {loading ? <Spinner /> : <Icon name="upload" size={24} />}
      <strong>{label}</strong>
      {hint && <small>{hint}</small>}
    </label>
  );
  return actions ? <div className="vl-upload-box">{drop}<div className="vl-upload-actions">{actions}</div></div> : drop;
}

// shortcut: whole, non-negative amounts only (Rupiah has no cents in daily use); add decimals when a currency needs them.
export function CurrencyInput({ label, value, defaultValue = null, onChange, prefix = "Rp", locale = "id-ID", name, error, size, className, ...props }:
  Omit<ComponentPropsWithoutRef<"input">, "size" | "type" | "value" | "defaultValue" | "onChange" | "prefix"> & FieldProps &
  { value?: number | null; defaultValue?: number | null; onChange?: (v: number | null) => void; prefix?: string; locale?: string }) {
  const id = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = value === undefined ? inner : value;
  const format = (n: number) => n.toLocaleString(locale);
  const text = current == null ? "" : format(current);
  const input = useRef<HTMLInputElement>(null);
  const after = useRef<number | null>(null); // digits right of the caret, kept across reformatting
  useLayoutEffect(() => {
    if (after.current === null) return;
    let at = text.length;
    for (let seen = 0; at > 0 && seen < after.current; at--) if (/\d/.test(text[at - 1])) seen++;
    input.current?.setSelectionRange(at, at);
    after.current = null;
  });
  return (
    <Field {...{ label, error, size, id, className }}>
      <span className="vl-money">
        {prefix && <b aria-hidden>{prefix}</b>}
        <input {...props} ref={input} inputMode="numeric" value={text} {...aria(error, id)}
          onChange={(e) => {
            const el = e.target;
            after.current = el.value.slice(el.selectionStart ?? el.value.length).replace(/\D/g, "").length;
            const digits = el.value.replace(/\D/g, "").slice(0, 15);
            const next = digits ? Number(digits) : null;
            setInner(next);
            onChange?.(next);
          }} />
      </span>
      {name && <input type="hidden" name={name} value={current ?? ""} />}
    </Field>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

/** 24-hour time as "HH:mm". */
export function TimePicker({ label, value, defaultValue = "", onChange, step = 5, placeholder = "--:--", hourLabel = "Hour", minuteLabel = "Minute", size }:
  { label: string; value?: string; defaultValue?: string; onChange?: (v: string) => void; step?: number; placeholder?: string; hourLabel?: string; minuteLabel?: string; size?: Size }) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const [hour, minute] = current.split(":");
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss(open, close);
  const pop = usePresence(open);
  const set = (v: string) => { setInner(v); onChange?.(v); };
  const column = (title: string, list: string[], chosen: string | undefined, pick: (v: string) => void) => (
    <div role="group" aria-label={title}>
      {list.map((v) => <button type="button" key={v} aria-pressed={v === chosen} onClick={() => pick(v)}>{v}</button>)}
    </div>
  );
  return (
    <div className={cx("vl-datepicker", zoom(size))} ref={ref}>
      <button type="button" className="vl-glass vl-field vl-md" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{label}</span>
        <b>{current || placeholder}<Icon name="clock" /></b>
      </button>
      {pop.shown && (
        <div className={cx("vl-glass vl-pop vl-time", pop.leaving)} onAnimationEnd={pop.done}>
          {column(hourLabel, Array.from({ length: 24 }, (_, i) => pad(i)), hour, (h) => set(`${h}:${minute ?? "00"}`))}
          {column(minuteLabel, Array.from({ length: Math.ceil(60 / Math.max(1, step)) }, (_, i) => pad(i * Math.max(1, step))), minute,
            (m) => { set(`${hour || "00"}:${m}`); close(); ref.current?.querySelector("button")?.focus(); })}
        </div>
      )}
    </div>
  );
}

export function MultiSelect({ label, options, value, defaultValue = [], onChange, placeholder = "-", searchLabel = "Search", emptyText = "No results", size }:
  { label: string; options: Option[]; value?: string[]; defaultValue?: string[]; onChange?: (v: string[]) => void; placeholder?: string; searchLabel?: string; emptyText?: string; size?: Size }) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss(open, close);
  const pop = usePresence(open);
  const found = options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()));
  const toggle = (v: string) => {
    const next = current.includes(v) ? current.filter((x) => x !== v) : [...current, v];
    setInner(next);
    onChange?.(next);
  };
  const chosen = options.filter((o) => current.includes(o.value)).map((o) => o.label);
  return (
    <div className={cx("vl-datepicker", zoom(size))} ref={ref}>
      <button type="button" className="vl-glass vl-field vl-md" aria-expanded={open} onClick={() => { setOpen(!open); setQuery(""); }}>
        <span>{label}</span>
        <b><em>{chosen.join(", ") || placeholder}</em><Icon name="down" /></b>
      </button>
      {pop.shown && (
        <div className={cx("vl-glass vl-pop vl-multi", pop.leaving)} onAnimationEnd={pop.done} role="group" aria-label={label}>
          <input type="search" aria-label={searchLabel} placeholder={searchLabel} value={query} onChange={(e) => setQuery(e.target.value)} />
          {found.map((o) => (
            <label className="vl-check" key={o.value}>
              <input type="checkbox" checked={current.includes(o.value)} onChange={() => toggle(o.value)} />
              <i aria-hidden><Icon name="check" size={14} touch="none" /></i>
              <span>{o.label}</span>
            </label>
          ))}
          {!found.length && <p>{emptyText}</p>}
        </div>
      )}
    </div>
  );
}
