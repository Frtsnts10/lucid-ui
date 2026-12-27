"use client";
import { cloneElement, createContext, useCallback, useContext, useEffect, useId, useRef, useState, useSyncExternalStore, type AnimationEvent, type ReactElement, type ReactNode } from "react";
import { createPortal } from "react-dom";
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

type DialogBase = {
  size?: Size; open: boolean; onClose: () => void; children?: ReactNode;
  /** Exact width cap (a number is px), for example 448 or "32rem". Wins over `size`. */
  maxWidth?: number | string;
  /** Keep the dialog within the screen and scroll its content. */
  scrollable?: boolean;
  hideClose?: boolean; closeLabel?: string;
  /** Stays at the top while the content scrolls (under `title`, when both are given). */
  header?: ReactNode;
  /** Stays at the bottom while the content scrolls, for buttons. */
  footer?: ReactNode;
  /** false: content touches the edges, for pictures and lists. */
  padded?: boolean;
  className?: string;
};
/** A dialog needs a name: a visible `title`, or `ariaLabel` when it brings its own header. */
type DialogProps = DialogBase & ({ title: string; ariaLabel?: string } | { title?: undefined; ariaLabel: string });

// Open dialogs, newest last. Toasts move into the newest, or the dialog would cover them and make them unclickable.
let openDialogs: HTMLElement[] = [];
const watchers = new Set<() => void>();
const setOpenDialogs = (next: HTMLElement[]) => { openDialogs = next; watchers.forEach((w) => w()); };
const watchDialogs = (w: () => void) => { watchers.add(w); return () => { watchers.delete(w); }; };

function Dialog({ kind, open, onClose, title, ariaLabel, children, size = "md", maxWidth, scrollable, hideClose, closeLabel = "Close", header, footer, padded = true, className, locked }:
  DialogProps & { kind: string; /** Cannot be closed by the user for now. */ locked?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    if (!open) return;
    setOpenDialogs([...openDialogs, d]);
    return () => setOpenDialogs(openDialogs.filter((x) => x !== d));
  }, [open]);
  const cap = typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth;
  const slots = !!(header || footer);
  const heading = title && <h2 id={id}>{title}</h2>;
  return (
    <dialog ref={ref} className={cx("vl-glass", kind, `vl-width-${size}`, scrollable && "vl-scrollable", !hideClose && "vl-has-close", !title && !header && "vl-untitled", !padded && "vl-flush", slots && "vl-slotted", className)}
      style={cap ? { width: `min(92vw, ${cap})` } : undefined}
      aria-label={ariaLabel} aria-labelledby={!ariaLabel && title ? id : undefined}
      onCancel={(e) => locked && e.preventDefault()}
      // a browser may close it despite onCancel, so put it back
      onClose={(e) => { if (locked && open) e.currentTarget.showModal(); else onClose(); }}
      onClick={(e) => e.target === ref.current && !locked && onClose()}>
      <div className="vl-dialog-body">
        {slots ? (
          <>
            {(title || header) && <div className="vl-dialog-head">{heading}{header}</div>}
            <div className="vl-dialog-content">{children}</div>
            {footer && <div className="vl-dialog-foot">{footer}</div>}
          </>
        ) : <>{heading}{children}</>}
      </div>
      {/* last in the DOM, so opening focuses the content first */}
      {!hideClose && <IconButton className="vl-close" variant="ghost" size="sm" label={closeLabel} disabled={locked} onClick={onClose}><Icon name="x" size={16} /></IconButton>}
    </dialog>
  );
}

export function Modal(props: DialogProps) {
  return <Dialog {...props} kind="vl-modal" />;
}

export function Sheet({ side = "bottom", ...props }: DialogProps & { side?: "bottom" | "left" | "right" }) {
  return <Dialog {...props} kind={`vl-sheet vl-sheet-${side}`} />;
}

export function ConfirmDialog({ size, open, onClose, onConfirm, onError, loading, title, description, confirmLabel = "Confirm", cancelLabel = "Cancel", danger }:
  { size?: Size; open: boolean; onClose: () => void; title: string; description?: string; confirmLabel?: string; cancelLabel?: string; danger?: boolean;
    /** Return a promise to show a spinner until it settles; the dialog stays open if it rejects. */
    onConfirm: () => unknown; onError?: (error: unknown) => void; loading?: boolean }) {
  const [pending, setPending] = useState(false);
  const busy = pending || !!loading;
  const fail = (error: unknown) => (onError ? onError(error) : console.error(error));
  const confirm = () => {
    let result: unknown;
    try { result = onConfirm(); } catch (error) { return fail(error); }
    if (typeof (result as PromiseLike<unknown>)?.then !== "function") return onClose();
    setPending(true);
    (result as PromiseLike<unknown>).then(() => { setPending(false); onClose(); }, (error) => { setPending(false); fail(error); });
  };
  return (
    <Dialog kind="vl-modal" open={open} onClose={onClose} title={title} size={size} hideClose locked={busy}>
      {description && <p>{description}</p>}
      <div className="vl-actions">
        <Button disabled={busy} onClick={onClose}>{cancelLabel}</Button>
        <Button variant={danger ? "danger" : "primary"} loading={busy} onClick={confirm}>{confirmLabel}</Button>
      </div>
    </Dialog>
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

export type Toast = { title: string; tone?: "neutral" | "success" | "warning" | "danger"; duration?: number; /** false: no close button, gone after 3 seconds. */ closable?: boolean };
const ToastContext = createContext<((t: Toast) => void) | null>(null);

export function ToastProvider({ children, closeLabel = "Close", size }: { children: ReactNode; closeLabel?: string; size?: Size }) {
  const [list, setList] = useState<(Toast & { id: number; out?: boolean })[]>([]);
  const next = useRef(0);
  const remove = useCallback((id: number) => setList((l) => l.map((t) => (t.id === id ? { ...t, out: true } : t))), []);
  const drop = (id: number) => setList((l) => l.filter((t) => t.id !== id));
  const show = useCallback((t: Toast) => {
    const id = ++next.current;
    setList((l) => [...l, { ...t, id }]);
    // A toast without a close button must always leave by itself.
    const after = t.closable === false ? t.duration || 3000 : t.duration ?? 4000;
    if (after) setTimeout(() => remove(id), after);
  }, [remove]);
  const host = useSyncExternalStore(watchDialogs, () => openDialogs[openDialogs.length - 1] ?? null, () => null);
  const box = useRef<HTMLDivElement>(null);
  // The top layer is the only thing above a modal dialog; showing again puts the toasts on top of it.
  useEffect(() => {
    const el = box.current;
    // showPopover throws on a removed element: the dialog can unmount in the same commit that adds a toast
    if (!el?.isConnected || !el.showPopover) return;
    if (el.matches(":popover-open")) el.hidePopover();
    el.showPopover();
  }, [host, list.length]);
  const toasts = (
      <div ref={box} popover="manual" className={cx("vl-toasts", zoom(size))} aria-live="polite">
        {list.map((t) => (
          <div key={t.id} className={cx("vl-glass vl-toast", `vl-tone-${t.tone ?? "neutral"}`, t.out && "vl-out")}
            onAnimationEnd={(e) => t.out && e.target === e.currentTarget && drop(t.id)}>
            <span>{t.title}</span>
            {t.closable !== false && <IconButton variant="ghost" size="sm" label={closeLabel} onClick={() => remove(t.id)}><Icon name="x" size={14} /></IconButton>}
          </div>
        ))}
      </div>
  );
  return (
    <ToastContext.Provider value={show}>
      {children}
      {host ? createPortal(toasts, host) : toasts}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const show = useContext(ToastContext);
  if (!show) throw new Error("useToast needs <ToastProvider>");
  return show;
}
