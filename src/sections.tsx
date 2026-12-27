"use client";
import { useEffect, useId, useLayoutEffect, useRef, useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cx, Icon, zoom, type IconName, type Size } from "./utils.js";
import { Badge, Button, Card, IconButton, type BadgeTone } from "./basic.js";
import { Upload } from "./form.js";

export function SectionHeader({ eyebrow, title, description, align = "left", badge, size, className }:
  { eyebrow?: ReactNode; title: ReactNode; description?: ReactNode; align?: "left" | "center"; badge?: ReactNode; size?: Size; className?: string }) {
  return (
    <header className={cx("vl-section", align === "center" && "vl-centered", zoom(size), className)}>
      {badge && <div>{badge}</div>}
      {eyebrow && <span className="vl-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </header>
  );
}

/** Fades and slides its content in when it is scrolled into view. Without JavaScript, or with reduced motion, it is simply there. */
export function Reveal({ children, delay = 0, direction = "up", once = true, className }:
  { children: ReactNode; /** Milliseconds. */ delay?: number; direction?: "up" | "down" | "left" | "right" | "none"; once?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");
  useLayoutEffect(() => {
    if (!ref.current || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setState("hidden");
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setState("shown"); if (once) watch.disconnect(); }
      else setState("hidden");
    });
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, [once]);
  // The outer box is watched and never moves, so the animation cannot push itself in and out of view.
  return (
    <div ref={ref} className={cx("vl-reveal", `vl-from-${direction}`, `vl-reveal-${state}`, className)}>
      <div style={delay ? { animationDelay: `${delay}ms` } : undefined}>{children}</div>
    </div>
  );
}

/** Brand mark and name. It follows the device's light or dark mode unless `variant` fixes it. */
export function Logo({ src, darkSrc, text, alt = "Logo", variant, size = "md", className }:
  { src: string; darkSrc?: string; text?: ReactNode; alt?: string; /** "light" is for light backgrounds, "dark" for dark ones. */ variant?: "light" | "dark"; size?: Size; className?: string }) {
  const label = text ? "" : alt;
  return (
    <span className={cx("vl-logo", `vl-logo-${size}`, variant && `vl-logo-on-${variant}`, darkSrc && "vl-logo-two", className)}>
      <img className="vl-logo-light" src={src} alt={label} />
      {darkSrc && <img className="vl-logo-dark" src={darkSrc} alt={label} />}
      {text && <span>{text}</span>}
    </span>
  );
}

export function MetaBadge({ icon, children, tone, size }: { icon: IconName; children: ReactNode; tone?: BadgeTone; size?: Size }) {
  return <Badge tone={tone} size={size} className="vl-meta"><Icon name={icon} size={14} />{children}</Badge>;
}

export const swapped = <T,>(list: T[], i: number, by: 1 | -1) => {
  const next = [...list];
  [next[i], next[i + by]] = [next[i + by], next[i]];
  return next;
};

/** After a move the focus follows the item, so it can be moved again from the keyboard. Rows are <li>, up then down. */
export function useFollowMove<E extends HTMLElement>() {
  const root = useRef<E>(null);
  const to = useRef<{ row: number; up: boolean } | null>(null);
  useEffect(() => {
    if (!to.current) return;
    const { row, up } = to.current;
    to.current = null;
    const buttons = root.current?.querySelectorAll("li")[row]?.querySelectorAll<HTMLButtonElement>("button[data-move]");
    if (!buttons) return;
    const wanted = buttons[up ? 0 : 1];
    (wanted.disabled ? buttons[up ? 1 : 0] : wanted).focus();
  });
  return { root, follow: (row: number, by: 1 | -1) => { to.current = { row, up: by < 0 }; } };
}

export function FeatureListInput({ label, value, defaultValue = [], onChange, placeholder, name, addLabel = "Add", removeLabel = "Remove", upLabel = "Move up", downLabel = "Move down", size }:
  { label: string; value?: string[]; defaultValue?: string[]; onChange?: (items: string[]) => void; placeholder?: string; /** Also submits each item with a form. */ name?: string;
    addLabel?: string; removeLabel?: string; upLabel?: string; downLabel?: string; size?: Size }) {
  const [inner, setInner] = useState(defaultValue);
  const [text, setText] = useState("");
  const items = value ?? inner;
  const set = (next: string[]) => { setInner(next); onChange?.(next); };
  const { root, follow } = useFollowMove<HTMLFieldSetElement>();
  const move = (i: number, by: 1 | -1) => {
    follow(i + by, by);
    set(swapped(items, i, by));
  };
  const add = () => {
    if (!text.trim()) return;
    set([...items, text.trim()]);
    setText("");
  };
  return (
    <fieldset ref={root} className={cx("vl-glass vl-features", zoom(size))}>
      <legend className="vl-sr">{label}</legend>
      <span aria-hidden>{label}</span>
      <ol>
        {items.map((item, i) => (
          <li key={i}>
            <input name={name} aria-label={`${label} ${i + 1}`} value={item} onChange={(e) => set(items.map((x, n) => (n === i ? e.target.value : x)))} />
            <IconButton data-move size="sm" variant="ghost" label={`${upLabel} ${i + 1}`} disabled={i === 0} onClick={() => move(i, -1)}><Icon name="up" size={14} /></IconButton>
            <IconButton data-move size="sm" variant="ghost" label={`${downLabel} ${i + 1}`} disabled={i === items.length - 1} onClick={() => move(i, 1)}><Icon name="down" size={14} /></IconButton>
            <IconButton size="sm" variant="ghost" label={`${removeLabel} ${i + 1}`} onClick={() => set(items.filter((_, n) => n !== i))}><Icon name="x" size={14} /></IconButton>
          </li>
        ))}
      </ol>
      <div className="vl-feature-add">
        <input aria-label={`${addLabel}: ${label}`} placeholder={placeholder} value={text} onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.nativeEvent.isComposing) { e.preventDefault(); add(); } }} />
        <Button size="sm" leftIcon={<Icon name="plus" size={14} />} onClick={add}>{addLabel}</Button>
      </div>
    </fieldset>
  );
}

const webUrl = (text: string) => { try { return ["http:", "https:"].includes(new URL(text).protocol); } catch { return false; } };

/** One picture: pick or drop a file, or paste a link. The checks here are for convenience; check again on the server. */
export function ImageField({ label, value, defaultValue = null, onChange, maxSize = 2 * 1024 * 1024, urlInput, hint, changeLabel = "Replace", removeLabel = "Remove",
  urlLabel = "Image URL", useUrlLabel = "Use link", tooBigText = "That file is too large or is not an image", badUrlText = "Use an http or https link", size, disabled, loading, actions }:
  { label: string; value?: File | string | null; defaultValue?: File | string | null; onChange?: (image: File | string | null) => void; maxSize?: number; urlInput?: boolean; hint?: string;
    changeLabel?: string; removeLabel?: string; urlLabel?: string; useUrlLabel?: string; tooBigText?: string; badUrlText?: string; size?: Size;
    disabled?: boolean; loading?: boolean; /** Extra buttons beside Remove. */ actions?: ReactNode }) {
  const off = disabled || loading;
  const [inner, setInner] = useState(defaultValue);
  const image = value === undefined ? inner : value;
  const [preview, setPreview] = useState<string>();
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const id = useId();
  useEffect(() => {
    if (!image || typeof image === "string") return setPreview(image || undefined);
    const temporary = URL.createObjectURL(image);
    setPreview(temporary);
    return () => URL.revokeObjectURL(temporary);
  }, [image]);
  const set = (next: File | string | null) => { setError(""); setInner(next); onChange?.(next); };
  const link = () => {
    if (!webUrl(url.trim())) return setError(badUrlText);
    set(url.trim());
    setUrl("");
  };
  return (
    <div className={cx("vl-image", zoom(size))} role="group" aria-labelledby={id}>
      <span id={id}>{label}</span>
      {preview && <img className="vl-glass" src={preview} alt={label} />}
      <Upload label={preview ? changeLabel : label} hint={hint} accept="image/*" maxSize={maxSize} disabled={disabled} loading={loading} onFiles={([file]) => set(file)} onReject={() => setError(tooBigText)} />
      {urlInput && (
        <div className="vl-image-url">
          <input className="vl-glass" type="url" aria-label={urlLabel} placeholder={urlLabel} disabled={off} value={url} onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); link(); } }} />
          <Button size="sm" disabled={off} onClick={link}>{useUrlLabel}</Button>
        </div>
      )}
      {(preview || actions) && (
        <div className="vl-upload-actions">
          {preview && <Button size="sm" variant="ghost" disabled={off} leftIcon={<Icon name="trash" size={14} />} onClick={() => set(null)}>{removeLabel}</Button>}
          {actions}
        </div>
      )}
      {error && <p className="vl-error" role="alert">{error}</p>}
    </div>
  );
}

/** A setting: title and explanation on the left, switch on the right. Clicking anywhere in the row flips it. */
export function StatusToggleRow({ title, description, size, className, ...props }:
  Omit<ComponentPropsWithoutRef<"input">, "type" | "size" | "title"> & { title: ReactNode; description?: ReactNode; size?: Size }) {
  const id = useId();
  return (
    <label className={cx("vl-glass vl-toggle vl-status", zoom(size), className)}>
      <span>
        <strong id={`${id}t`}>{title}</strong>
        {description && <small id={`${id}d`}>{description}</small>}
      </span>
      <input {...props} type="checkbox" role="switch" aria-labelledby={`${id}t`} aria-describedby={description ? `${id}d` : undefined} />
      <i aria-hidden />
    </label>
  );
}

export function FormSection({ number, title, description, action, columns = 1, size, className, children }:
  { number?: number; title: ReactNode; description?: ReactNode; /** Shown right of the title. */ action?: ReactNode; columns?: 1 | 2 | 3; size?: Size; className?: string; children: ReactNode }) {
  const id = useId();
  return (
    <Card size={size} className={cx("vl-form-section", className)} role="group" aria-labelledby={id}>
      <div className="vl-form-head">
        <h3 id={id}>{number !== undefined && `${number}. `}{title}</h3>
        {action}
      </div>
      {description && <p>{description}</p>}
      <div className={`vl-form-grid vl-cols-${columns}`}>{children}</div>
    </Card>
  );
}
