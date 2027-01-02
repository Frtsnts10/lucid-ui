"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { cx, Icon, zoom, type IconName, type Size } from "./utils.js";
import { Button, IconButton, type ButtonProps } from "./basic.js";
import { Slider } from "./form.js";
import { useDismiss, usePresence } from "./overlay.js";
import { Calendar, Carousel, type CalendarProps } from "./data.js";
import { Pagination } from "./nav.js";
import { Logo } from "./sections.js";
import { pad, timeColumns } from "./time.js";

export type ImagePosition = { x: number; y: number; zoom: number };

/** Gives another image the crop chosen in ImagePositioner. Its box needs `overflow: hidden` and the same aspect ratio. */
export const positionStyle = ({ x, y, zoom: scale }: ImagePosition): CSSProperties =>
  ({ width: "100%", height: "100%", objectFit: "cover", objectPosition: `${x}% ${y}%`, transformOrigin: `${x}% ${y}%`, transform: `scale(${scale})` });

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export function ImagePositioner({ src, alt, value, defaultValue = { x: 50, y: 50, zoom: 1 }, onChange, aspect = 16 / 9, maxZoom = 3,
  label = "Photo position", zoomLabel = "Zoom", resetLabel = "Reset", size }:
  { src: string; alt: string; value?: ImagePosition; defaultValue?: ImagePosition; onChange?: (v: ImagePosition) => void; aspect?: number; maxZoom?: number;
    label?: string; zoomLabel?: string; resetLabel?: string; size?: Size }) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const image = useRef<HTMLImageElement>(null);
  const drag = useRef<{ px: number; py: number; from: ImagePosition } | null>(null);
  const set = (next: ImagePosition) => { setInner(next); onChange?.(next); };
  const move = (from: ImagePosition, dx: number, dy: number) => {
    const img = image.current;
    if (!img?.naturalWidth) return;
    const w = img.clientWidth, h = img.clientHeight, cover = Math.max(w / img.naturalWidth, h / img.naturalHeight) * from.zoom;
    // how many pixels of the picture hang outside the frame on each side of the axis
    const spareX = img.naturalWidth * cover - w, spareY = img.naturalHeight * cover - h;
    set({ zoom: from.zoom, x: spareX > 0.5 ? clamp(from.x - (dx / spareX) * 100, 0, 100) : from.x, y: spareY > 0.5 ? clamp(from.y - (dy / spareY) * 100, 0, 100) : from.y });
  };
  const end = () => { drag.current = null; };
  return (
    <div className={cx("vl-position", zoom(size))}>
      <div className="vl-position-frame" role="group" aria-label={label} tabIndex={0} style={{ aspectRatio: aspect }}
        onPointerDown={(e: PointerEvent<HTMLDivElement>) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { px: e.clientX, py: e.clientY, from: current }; }}
        onPointerMove={(e) => { const d = drag.current; if (d) move(d.from, e.clientX - d.px, e.clientY - d.py); }}
        onPointerUp={end} onPointerCancel={end}
        onKeyDown={(e: KeyboardEvent) => {
          const by = ({ ArrowLeft: [12, 0], ArrowRight: [-12, 0], ArrowUp: [0, 12], ArrowDown: [0, -12] } as Record<string, [number, number]>)[e.key];
          if (!by) return;
          e.preventDefault();
          move(current, by[0], by[1]);
        }}>
        <img ref={image} src={src} alt={alt} draggable={false} style={positionStyle(current)} />
      </div>
      <Slider label={zoomLabel} min={1} max={maxZoom} step={0.01} value={current.zoom} onChange={(z) => set({ ...current, zoom: z })} format={(z) => `${Math.round(z * 100)}%`} />
      <Button size="sm" leftIcon={<Icon name="refresh" />} onClick={() => set(defaultValue)}>{resetLabel}</Button>
    </div>
  );
}

/** "1–10 of 47", rows per page and page numbers. */
export function Pager({ page, pageSize, total, onPageChange, onPageSizeChange, pageSizes = [10, 25, 50], rowsLabel = "Rows per page",
  formatRange = (from, to, all) => `${from}–${to} of ${all}`, label, prevLabel, nextLabel, size }:
  { page: number; pageSize: number; total: number; onPageChange: (p: number) => void; onPageSizeChange?: (n: number) => void; pageSizes?: number[];
    rowsLabel?: string; formatRange?: (from: number, to: number, total: number) => ReactNode; label?: string; prevLabel?: string; nextLabel?: string; size?: Size }) {
  const count = Math.max(1, Math.ceil(total / pageSize));
  const at = clamp(page, 1, count);
  return (
    <div className={cx("vl-pager", zoom(size))}>
      <span aria-live="polite">{formatRange(total ? (at - 1) * pageSize + 1 : 0, Math.min(at * pageSize, total), total)}</span>
      {onPageSizeChange && (
        <label>{rowsLabel}
          <select className="vl-glass" value={pageSize} onChange={(e) => { onPageSizeChange(Number(e.target.value)); onPageChange(1); }}>
            {pageSizes.map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
      )}
      <Pagination page={at} count={count} onChange={onPageChange} label={label} prevLabel={prevLabel} nextLabel={nextLabel} />
    </div>
  );
}

export function CopyButton({ text, label = "Copy", copiedLabel = "Copied", failedLabel = "Copy failed", iconOnly, ...props }:
  Omit<ButtonProps, "children" | "onClick"> & { text: string; label?: string; copiedLabel?: string; failedLabel?: string; iconOnly?: boolean }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 1600);
    return () => clearTimeout(t);
  }, [state]);
  // navigator.clipboard is missing on plain http
  const copy = () => { try { navigator.clipboard.writeText(text).then(() => setState("done"), () => setState("failed")); } catch { setState("failed"); } };
  const shown = state === "done" ? copiedLabel : state === "failed" ? failedLabel : label;
  const icon = <Icon key={state} name={state === "done" ? "check" : state === "failed" ? "x" : "copy"} />;
  return (
    <>
      {iconOnly
        ? <IconButton {...props} label={shown} onClick={copy}>{icon}</IconButton>
        : <Button {...props} leftIcon={icon} onClick={copy}>{shown}</Button>}
      <span className="vl-sr" role="status">{state === "idle" ? "" : shown}</span>
    </>
  );
}

/** One field for a day and a time. Like the other date fields it cannot go back before `min`, which is now unless you say otherwise. */
export function DateTimePicker({ label, value, onChange, step = 5, placeholder = "-", hourLabel = "Hour", minuteLabel = "Minute", size, min, max, locale = "id-ID", ...calendar }:
  Omit<CalendarProps, "range" | "birthDate" | "value" | "onChange" | "size"> &
  { label: string; value?: Date | null; onChange?: (d: Date) => void; step?: number; placeholder?: string; hourLabel?: string; minuteLabel?: string; size?: Size }) {
  const [inner, setInner] = useState<Date | null>(null);
  const selected = value === undefined ? inner : value;
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss(open, close);
  const pop = usePresence(open);
  const by = Math.max(1, step) * 60e3;
  const floor = min ?? new Date();
  const set = (next: Date) => {
    // rounding in local time: the zone offset is not always a multiple of the step
    const zone = next.getTimezoneOffset() * 60e3;
    const up = (d: Date) => new Date(Math.ceil((d.getTime() - zone) / by) * by + zone);
    const fixed = next < floor ? up(floor) : max && next > max ? max : next;
    setInner(fixed);
    onChange?.(fixed);
  };
  const at = (h: number, m: number) => { const d = new Date(selected ?? floor); d.setHours(h, m, 0, 0); return d; };
  const off = (h: number, m?: number) => at(h, m ?? 59).getTime() < Math.floor(floor.getTime() / 60e3) * 60e3 || (!!max && at(h, m ?? 0) > max);
  return (
    <div className={cx("vl-datepicker", zoom(size))} ref={ref}>
      <button type="button" className="vl-glass vl-field vl-md" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{label}</span>
        <b><em>{selected ? selected.toLocaleString(locale, { dateStyle: "medium", timeStyle: "short" }) : placeholder}</em><Icon name="calendar" /></b>
      </button>
      {pop.shown && (
        <div className={cx("vl-glass vl-pop vl-datetime", pop.leaving)} onAnimationEnd={pop.done}>
          <Calendar {...calendar} locale={locale} min={floor} max={max} value={selected}
            onChange={(d) => { const time = selected ?? floor; d.setHours(time.getHours(), time.getMinutes(), 0, 0); set(d); }} />
          <div className="vl-time">
            {timeColumns({ step, hourLabel, minuteLabel, off, hour: selected ? pad(selected.getHours()) : undefined, minute: selected ? pad(selected.getMinutes()) : undefined,
              onHour: (h) => set(at(Number(h), selected?.getMinutes() ?? 0)), onMinute: (m) => set(at((selected ?? floor).getHours(), Number(m))) })}
          </div>
        </div>
      )}
    </div>
  );
}

export type Notice = { id: string; title: ReactNode; description?: ReactNode; time?: string; unread?: boolean; onSelect?: () => void };

export function NotificationBell({ items, label = "Notifications", emptyText = "Nothing new", markAllLabel = "Mark all read", onMarkAll, size }:
  { items: Notice[]; label?: string; emptyText?: string; markAllLabel?: string; onMarkAll?: () => void; size?: Size }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss(open, close);
  const pop = usePresence(open);
  const unread = items.filter((n) => n.unread).length;
  return (
    <div ref={ref} className={cx("vl-bell", zoom(size))}>
      <IconButton label={unread ? `${label} (${unread})` : label} aria-expanded={open} onClick={() => setOpen(!open)}><Icon name="bell" /></IconButton>
      {unread > 0 && <b key={unread} aria-hidden>{unread > 99 ? "99+" : unread}</b>}
      {pop.shown && (
        <div className={cx("vl-glass vl-pop vl-bell-list", pop.leaving)} onAnimationEnd={pop.done}>
          <header><strong>{label}</strong>{onMarkAll && unread > 0 && <button type="button" onClick={onMarkAll}>{markAllLabel}</button>}</header>
          {items.length === 0 && <p>{emptyText}</p>}
          <ul>
            {items.map((n) => (
              <li key={n.id} className={cx(n.unread && "vl-unread")}>
                <button type="button" onClick={() => { n.onSelect?.(); close(); }}>
                  <strong>{n.title}</strong>
                  {n.description && <span>{n.description}</span>}
                  {n.time && <small>{n.time}</small>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** A strip above the page. With `storageKey` it stays closed on the next visit. */
export function AnnouncementBar({ children, icon = "megaphone", variant = "accent", action, closeLabel = "Close", onClose, storageKey, size }:
  { children: ReactNode; icon?: IconName; variant?: "accent" | "glass"; action?: ReactNode; closeLabel?: string; onClose?: () => void; storageKey?: string; size?: Size }) {
  const [open, setOpen] = useState(true);
  const bar = usePresence(open);
  useEffect(() => {
    try { if (storageKey && localStorage.getItem(storageKey)) setOpen(false); } catch {}
  }, [storageKey]);
  if (!bar.shown) return null;
  const dismiss = () => {
    setOpen(false);
    try { if (storageKey) localStorage.setItem(storageKey, "closed"); } catch {}
    onClose?.();
  };
  return (
    <aside className={cx("vl-announcement", variant === "glass" ? "vl-glass" : "vl-accent", bar.leaving, zoom(size))} onAnimationEnd={bar.done}>
      <Icon name={icon} />
      <div>{children}</div>
      {action}
      <button type="button" aria-label={closeLabel} onClick={dismiss}><Icon name="x" size={18} /></button>
    </aside>
  );
}

export type HeroSlide = { title: ReactNode; text?: ReactNode; image?: string; action?: ReactNode };

export function HeroBanner({ slides, label, interval = 5000, prevLabel, nextLabel, pauseLabel, playLabel, size }:
  { slides: HeroSlide[]; label: string; interval?: number; prevLabel?: string; nextLabel?: string; pauseLabel?: string; playLabel?: string; size?: Size }) {
  return (
    <div className={cx("vl-hero", zoom(size))}>
      <Carousel {...{ label, prevLabel, nextLabel, pauseLabel, playLabel }} autoPlay={interval} slides={slides.map((s, i) => (
        <div key={i} className="vl-hero-slide" style={s.image ? { backgroundImage: `url("${s.image}")` } : undefined}>
          <h3>{s.title}</h3>
          {s.text && <p>{s.text}</p>}
          {s.action}
        </div>
      ))} />
    </div>
  );
}

export function LogoLoader({ src, darkSrc, label = "Loading", variant = "pulse", size = "md" }:
  { src: string; darkSrc?: string; label?: string; variant?: "pulse" | "ring" | "bounce"; size?: Size }) {
  return (
    <span className={cx("vl-logo-loader", `vl-${variant}`, `vl-load-${size}`)} role="status" aria-label={label}>
      <Logo src={src} darkSrc={darkSrc} alt="" size={size} />
    </span>
  );
}
