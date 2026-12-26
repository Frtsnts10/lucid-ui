"use client";
import { useEffect, useId, useRef, useState, type ComponentPropsWithoutRef, type ReactNode } from "react";

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

export function Button({ variant = "glass", loading, className, children, disabled, type = "button", ...props }:
  ComponentPropsWithoutRef<"button"> & { variant?: "glass" | "primary"; loading?: boolean }) {
  return (
    <button {...props} type={type} disabled={disabled || loading} aria-busy={loading || undefined}
      className={cx("lu-glass lu-button", variant === "primary" && "lu-primary", className)}>
      {loading && <span className="lu-spinner" aria-hidden />}
      {children}
    </button>
  );
}

export function Card({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div {...props} className={cx("lu-glass lu-card", className)} />;
}

export function Input({ label, error, className, ...props }: ComponentPropsWithoutRef<"input"> & { label: string; error?: string }) {
  const id = useId();
  return (
    <div className={className}>
      <label className={cx("lu-glass lu-field", !!error && "lu-invalid")}>
        <span>{label}</span>
        <input {...props} aria-invalid={!!error || undefined} aria-describedby={error ? id : undefined} />
      </label>
      {error && <p className="lu-error" id={id}>{error}</p>}
    </div>
  );
}

export function Toggle({ label, className, ...props }: Omit<ComponentPropsWithoutRef<"input">, "type"> & { label: ReactNode }) {
  return (
    <label className={cx("lu-toggle", className)}>
      <span>{label}</span>
      <input {...props} type="checkbox" role="switch" />
      <i aria-hidden />
    </label>
  );
}

export function Tabs({ items, value, defaultValue, onChange, label }:
  { items: { value: string; label: ReactNode }[]; value?: string; defaultValue?: string; onChange?: (v: string) => void; label: string }) {
  const name = useId();
  const [inner, setInner] = useState(defaultValue ?? items[0]?.value);
  const current = value ?? inner;
  const index = items.findIndex((i) => i.value === current);
  return (
    <div className="lu-glass lu-tabs" role="radiogroup" aria-label={label} style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }}>
      {index >= 0 && <i aria-hidden style={{ width: `calc((100% - 8px) / ${items.length})`, transform: `translateX(${index * 100}%)` }} />}
      {items.map((item) => (
        <label key={item.value}>
          <input type="radio" name={name} checked={item.value === current}
            onChange={() => { setInner(item.value); onChange?.(item.value); }} />
          <span>{item.label}</span>
        </label>
      ))}
    </div>
  );
}

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className="lu-glass lu-modal" aria-labelledby={id} onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}>
      <div>
        <h2 id={id}>{title}</h2>
        {children}
      </div>
    </dialog>
  );
}

export function Menu({ label, items }: { label: ReactNode; items: { label: string; onSelect: () => void; danger?: boolean }[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      ref.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <div ref={ref} className="lu-menu">
      <Button aria-expanded={open} onClick={() => setOpen(!open)}>{label}</Button>
      {open && (
        <div className="lu-glass lu-menu-list">
          {items.map((item) => (
            <button type="button" key={item.label} className={cx(item.danger && "lu-danger")}
              onClick={() => { setOpen(false); item.onSelect(); }}>
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Chip({ children, onRemove, removeLabel = "Remove" }: { children: ReactNode; onRemove?: () => void; removeLabel?: string }) {
  return (
    <span className="lu-glass lu-chip">
      {children}
      {onRemove && <button type="button" aria-label={removeLabel} onClick={onRemove}>×</button>}
    </span>
  );
}

export function Progress({ value, label }: { value: number; label: string }) {
  const v = Math.min(100, Math.max(0, value));
  return (
    <div className="lu-progress" role="progressbar" aria-label={label} aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
      <i style={{ transform: `scaleX(${v / 100})` }} />
    </div>
  );
}
