"use client";
import { useId, useRef, useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cx, Icon, zoom, type Size } from "./utils.js";
import { usePresence } from "./overlay.js";

export type Option = { value: string; label: string };
type FieldProps = { label: string; error?: string; size?: Size };

function Field({ label, error, size = "md", id, className, children }: FieldProps & { id: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label className={cx("lu-glass lu-field", `lu-${size}`, !!error && "lu-invalid")}>
        <span>{label}</span>
        {children}
      </label>
      {error && <p className="lu-error" id={id}>{error}</p>}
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
      <div className={cx("lu-glass lu-field lu-password", `lu-${size}`, !!message && "lu-invalid")}>
        <label htmlFor={props.id ?? `${id}i`}><span>{label}</span></label>
        {input}
        <button type="button" disabled={props.disabled} aria-label={shown ? hidePasswordText : showPasswordText} onClick={() => setShown(!shown)}>
          <Icon name={shown ? "eyeOff" : "eye"} size={20} />
        </button>
      </div>
      {message && <p className="lu-error" id={id}>{message}</p>}
    </div>
  );
}

export function Textarea({ label, error, size, className, ...props }: ComponentPropsWithoutRef<"textarea"> & FieldProps) {
  const id = useId();
  return <Field {...{ label, error, size, id, className }}><textarea rows={3} {...props} {...aria(error, id)} /></Field>;
}

export function Select({ label, error, size, className, options, placeholder, ...props }:
  Omit<ComponentPropsWithoutRef<"select">, "size"> & FieldProps & { options: Option[]; placeholder?: string }) {
  const id = useId();
  return (
    <Field {...{ label, error, size, id, className }}>
      <select {...props} {...aria(error, id)}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </Field>
  );
}

export function Search({ size, label, className, ...props }: { size?: Size } & Omit<ComponentPropsWithoutRef<"input">, "size" | "type"> & { label: string }) {
  return (
    <label className={cx("lu-glass lu-search", zoom(size), className)}>
      <Icon name="search" />
      <input placeholder={label} {...props} type="search" aria-label={label} />
    </label>
  );
}

type CheckProps = Omit<ComponentPropsWithoutRef<"input">, "type" | "size"> & { label: ReactNode };

export function Checkbox({ size, label, className, ...props }: { size?: Size } & CheckProps) {
  return (
    <label className={cx("lu-check", zoom(size), className)}>
      <input {...props} type="checkbox" />
      <i aria-hidden><Icon name="check" size={14} /></i>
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
    <fieldset className={cx("lu-radios", zoom(size))}>
      <legend>{label}</legend>
      {options.map((o) => (
        <label className="lu-check lu-radio" key={o.value}>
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
    <label className={cx("lu-toggle", zoom(size), className)}>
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
    <label className={cx("lu-slider", zoom(size))}>
      <span>{label}<output>{format(current)}</output></span>
      <input type="range" aria-label={label} {...{ min, max, step, disabled }} value={current}
        style={{ ["--lu-fill" as string]: `${max > min ? ((current - min) / (max - min)) * 100 : 0}%` }}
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
    <span className={cx("lu-glass lu-stepper", zoom(size))} role="group" aria-label={label}>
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
    <span className={cx("lu-otp", zoom(size))}>
      <input aria-label={label} inputMode="numeric" autoComplete="one-time-code" value={current}
        onChange={(e) => { const v = e.target.value.replace(/\D/g, "").slice(0, length); setInner(v); onChange?.(v); }} />
      {Array.from({ length }, (_, i) => (
        <span aria-hidden key={i} className={cx("lu-glass", i === Math.min(current.length, length - 1) && "lu-next")}>{current[i] ?? ""}</span>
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
    <div className={cx("lu-combo", zoom(size))} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setQuery(null)}>
      <label className="lu-glass lu-field lu-md">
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
        <ul className={cx("lu-glass lu-pop", pop.leaving)} onAnimationEnd={pop.done} role="listbox" id={id} aria-label={label}>
          {found.map((o, i) => (
            <li key={o.value} id={`${id}-${i}`} role="option" aria-selected={o.value === selected?.value}
              className={cx(i === active && "lu-active")} onPointerDown={(e) => e.preventDefault()} onClick={() => pick(o)}>
              {o.label}
            </li>
          ))}
          {!found.length && <li className="lu-none">{emptyText}</li>}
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
export function Upload({ size, label, hint, accept, multiple, maxSize, onFiles, onReject }:
  { size?: Size; label: string; hint?: string; accept?: string; multiple?: boolean; maxSize?: number; onFiles: (f: File[]) => void; onReject?: (f: File[]) => void }) {
  const [over, setOver] = useState(false);
  const take = (list: FileList | null) => {
    const all = Array.from(list ?? []).slice(0, multiple ? undefined : 1);
    const ok = all.filter((f) => accepted(f, accept) && (!maxSize || f.size <= maxSize));
    if (ok.length) onFiles(ok);
    if (ok.length < all.length) onReject?.(all.filter((f) => !ok.includes(f)));
  };
  return (
    <label className={cx("lu-glass lu-upload", over && "lu-over", zoom(size))}
      onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files); }}>
      <input type="file" {...{ accept, multiple }} onChange={(e) => { take(e.target.files); e.target.value = ""; }} />
      <Icon name="upload" size={24} />
      <strong>{label}</strong>
      {hint && <small>{hint}</small>}
    </label>
  );
}
