"use client";
import { cloneElement, createContext, useCallback, useContext, useEffect, useId, useRef, useState, type AnimationEvent, type ReactElement, type ReactNode } from "react";
import { cx, Icon, zoom, type Size } from "./utils.js";
import { Button, IconButton } from "./basic.js";

/** Closes a popup on outside click or Escape. */
export function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) close(); };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      close();
      ref.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open, close]);
  return ref;
}

/** Keeps a popup mounted while its closing animation runs. */
export function usePresence(open: boolean) {
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);
  return {
    shown: open || mounted,
    leaving: !open && mounted ? "vl-out" : undefined,
    done: (e: AnimationEvent) => { if (!open && e.target === e.currentTarget) setMounted(false); },
  };
}

type DialogProps = { size?: Size; open: boolean; onClose: () => void; title: string; children?: ReactNode };

export function Modal({ open, onClose, title, children, size = "md", className = "vl-modal" }: DialogProps & { className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className={cx("vl-glass", className, `vl-width-${size}`)} aria-labelledby={id} onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}>
      <div>
        <h2 id={id}>{title}</h2>
        {children}
      </div>
    </dialog>
  );
}

export function Sheet({ side = "bottom", ...props }: DialogProps & { side?: "bottom" | "left" | "right" }) {
  return <Modal {...props} className={`vl-sheet vl-sheet-${side}`} />;
}

export function ConfirmDialog({ size, open, onClose, onConfirm, title, description, confirmLabel = "Confirm", cancelLabel = "Cancel", danger }:
  Omit<DialogProps, "children"> & { onConfirm: () => void; description?: string; confirmLabel?: string; cancelLabel?: string; danger?: boolean }) {
  return (
    <Modal open={open} onClose={onClose} title={title} size={size}>
      {description && <p>{description}</p>}
      <div className="vl-actions">
        <Button onClick={onClose}>{cancelLabel}</Button>
        <Button variant={danger ? "danger" : "primary"} onClick={() => { onConfirm(); onClose(); }}>{confirmLabel}</Button>
      </div>
    </Modal>
  );
}

export function Menu({ label, items, size }: { size?: Size; label: ReactNode; items: { label: string; onSelect: () => void; danger?: boolean }[] }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss(open, close);
  const pop = usePresence(open);
  return (
    <div ref={ref} className={cx("vl-menu", zoom(size))}>
      <Button aria-expanded={open} onClick={() => setOpen(!open)}>{label}</Button>
      {pop.shown && (
        <div className={cx("vl-glass vl-pop vl-menu-list", pop.leaving)} onAnimationEnd={pop.done}>
          {items.map((item) => (
            <button type="button" key={item.label} className={cx(item.danger && "vl-danger-text")}
              onClick={() => { close(); item.onSelect(); }}>
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Tooltip({ text, children, size }: { size?: Size; text: string; children: ReactElement<{ "aria-describedby"?: string }> }) {
  const id = useId();
  const [hidden, setHidden] = useState(false);
  const reset = () => setHidden(false);
  return (
    <span className={cx("vl-tip", hidden && "vl-tip-off", zoom(size))} onPointerLeave={reset} onBlur={reset} onKeyDown={(e) => e.key === "Escape" && setHidden(true)}>
      {cloneElement(children, { "aria-describedby": id })}
      <span role="tooltip" id={id}>{text}</span>
    </span>
  );
}

export type Toast = { title: string; tone?: "neutral" | "success" | "warning" | "danger"; duration?: number };
const ToastContext = createContext<((t: Toast) => void) | null>(null);

export function ToastProvider({ children, closeLabel = "Close", size }: { children: ReactNode; closeLabel?: string; size?: Size }) {
  const [list, setList] = useState<(Toast & { id: number; out?: boolean })[]>([]);
  const next = useRef(0);
  const remove = useCallback((id: number) => setList((l) => l.map((t) => (t.id === id ? { ...t, out: true } : t))), []);
  const drop = (id: number) => setList((l) => l.filter((t) => t.id !== id));
  const show = useCallback((t: Toast) => {
    const id = ++next.current;
    setList((l) => [...l, { ...t, id }]);
    if (t.duration !== 0) setTimeout(() => remove(id), t.duration ?? 4000);
  }, [remove]);
  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className={cx("vl-toasts", zoom(size))} aria-live="polite">
        {list.map((t) => (
          <div key={t.id} className={cx("vl-glass vl-toast", `vl-tone-${t.tone ?? "neutral"}`, t.out && "vl-out")}
            onAnimationEnd={(e) => t.out && e.target === e.currentTarget && drop(t.id)}>
            <span>{t.title}</span>
            <IconButton variant="ghost" size="sm" label={closeLabel} onClick={() => remove(t.id)}><Icon name="x" size={14} /></IconButton>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const show = useContext(ToastContext);
  if (!show) throw new Error("useToast needs <ToastProvider>");
  return show;
}
