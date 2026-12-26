"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { cx, Icon } from "./utils.js";
import { useDismiss } from "./overlay.js";

const day = (y: number, m: number, d: number) => new Date(y, m, d);
const same = (a?: Date | null, b?: Date | null) => !!a && !!b && a.toDateString() === b.toDateString();

export type CalendarProps = {
  value?: Date | null;
  onChange?: (d: Date) => void;
  min?: Date;
  max?: Date;
  locale?: string;
  prevLabel?: string;
  nextLabel?: string;
};

export function Calendar({ value, onChange, min, max, locale = "id-ID", prevLabel = "Previous month", nextLabel = "Next month" }: CalendarProps) {
  const [inner, setInner] = useState<Date | null>(null);
  const selected = value === undefined ? inner : value;
  const [focus, setFocus] = useState(() => selected ?? new Date());
  const grid = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const y = focus.getFullYear(), m = focus.getMonth();
  const days = day(y, m + 1, 0).getDate();
  const lead = day(y, m, 1).getDay();
  const off = (d: Date) => (min && d < day(min.getFullYear(), min.getMonth(), min.getDate())) || (max && d > max);
  const month = (n: number) => setFocus(day(y, m + n, Math.min(focus.getDate(), day(y, m + n + 1, 0).getDate())));
  useEffect(() => {
    if (moved.current) grid.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus();
    moved.current = false;
  }, [focus]);
  return (
    <div className="lu-calendar">
      <header>
        <strong aria-live="polite">{focus.toLocaleDateString(locale, { month: "long", year: "numeric" })}</strong>
        <button type="button" aria-label={prevLabel} onClick={() => month(-1)}><Icon name="left" /></button>
        <button type="button" aria-label={nextLabel} onClick={() => month(1)}><Icon name="right" /></button>
      </header>
      <div ref={grid} onKeyDown={(e) => {
        const step = ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 } as Record<string, number>)[e.key];
        if (!step) return;
        e.preventDefault();
        moved.current = true;
        setFocus(day(y, m, focus.getDate() + step));
      }}>
        {Array.from({ length: 7 }, (_, i) => <small key={i} aria-hidden>{day(2023, 0, 1 + i).toLocaleDateString(locale, { weekday: "narrow" })}</small>)}
        {Array.from({ length: lead }, (_, i) => <span key={`b${i}`} />)}
        {Array.from({ length: days }, (_, i) => {
          const d = day(y, m, i + 1);
          return (
            <button type="button" key={i} tabIndex={i + 1 === focus.getDate() ? 0 : -1} aria-disabled={off(d) || undefined}
              aria-label={d.toLocaleDateString(locale, { dateStyle: "long" })} aria-pressed={same(d, selected)}
              aria-current={same(d, new Date()) ? "date" : undefined}
              onClick={() => { if (off(d)) return; setFocus(d); setInner(d); onChange?.(d); }}>
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function DatePicker({ label, placeholder = "-", value, onChange, ...calendar }: CalendarProps & { label: string; placeholder?: string }) {
  const [inner, setInner] = useState<Date | null>(null);
  const selected = value === undefined ? inner : value;
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss(open, close);
  return (
    <div className="lu-datepicker" ref={ref}>
      <button type="button" className="lu-glass lu-field lu-md" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{label}</span>
        <b>{selected ? selected.toLocaleDateString(calendar.locale ?? "id-ID", { dateStyle: "medium" }) : placeholder}<Icon name="calendar" /></b>
      </button>
      {open && (
        <div className="lu-glass lu-pop">
          <Calendar {...calendar} value={selected} onChange={(d) => { setInner(d); onChange?.(d); close(); ref.current?.querySelector("button")?.focus(); }} />
        </div>
      )}
    </div>
  );
}

export type Column<T> = { key: keyof T & string; label: string; sortable?: boolean; render?: (row: T) => ReactNode };

export function compare(a: unknown, b: unknown) {
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: "base" });
}

export function Table<T extends Record<string, unknown>>({ columns, rows, rowKey, caption, emptyText = "No data" }:
  { columns: Column<T>[]; rows: T[]; rowKey: (row: T) => string | number; caption: string; emptyText?: string }) {
  const [sort, setSort] = useState<{ key: keyof T; dir: 1 | -1 }>();
  // Empty values stay last in both directions.
  const sorted = !sort ? rows : [...rows].sort((a, b) => {
    const x = a[sort.key], y = b[sort.key];
    if (x == null || y == null) return x == null ? (y == null ? 0 : 1) : -1;
    return compare(x, y) * sort.dir;
  });
  return (
    <div className="lu-glass lu-table">
      <table aria-label={caption}>
        <thead>
          <tr>
            {columns.map((c) => {
              const on = sort?.key === c.key ? sort.dir : 0;
              return (
                <th key={c.key} scope="col" aria-sort={on ? (on === 1 ? "ascending" : "descending") : undefined}>
                  {c.sortable ? (
                    <button type="button" onClick={() => setSort({ key: c.key, dir: on === 1 ? -1 : 1 })}>
                      {c.label}<Icon name={on ? (on === 1 ? "up" : "down") : "sort"} size={14} />
                    </button>
                  ) : c.label}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <tr key={rowKey(row)}>{columns.map((c) => <td key={c.key}>{c.render ? c.render(row) : String(row[c.key] ?? "-")}</td>)}</tr>
          ))}
          {!rows.length && <tr><td colSpan={columns.length}>{emptyText}</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

export function Carousel({ slides, label, prevLabel = "Previous slide", nextLabel = "Next slide" }:
  { slides: ReactNode[]; label: string; prevLabel?: string; nextLabel?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const go = (i: number) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return (
    <section className="lu-carousel" aria-roledescription="carousel" aria-label={label}>
      <div ref={track} tabIndex={0} onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {slides.map((s, i) => <div key={i} role="group" aria-label={`${i + 1} / ${slides.length}`}>{s}</div>)}
      </div>
      <button type="button" className="lu-glass lu-prev" aria-label={prevLabel} disabled={index <= 0} onClick={() => go(index - 1)}><Icon name="left" /></button>
      <button type="button" className="lu-glass lu-next" aria-label={nextLabel} disabled={index >= slides.length - 1} onClick={() => go(index + 1)}><Icon name="right" /></button>
      <span aria-hidden>{slides.map((_, i) => <i key={i} className={cx(i === index && "lu-on")} />)}</span>
    </section>
  );
}

export function Countdown({ until, labels = ["days", "hours", "min", "sec"], onDone }:
  { until: Date; labels?: [string, string, string, string]; onDone?: () => void }) {
  const [left, setLeft] = useState<number | null>(null); // null on the server, avoids hydration mismatch
  const done = useRef(onDone);
  done.current = onDone;
  const end = until.getTime();
  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    const tick = () => {
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(s);
      if (!s) { clearInterval(timer); done.current?.(); }
    };
    if (end > Date.now()) timer = setInterval(tick, 1000);
    tick();
    return () => clearInterval(timer);
  }, [end]);
  const s = left ?? 0;
  const parts = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
  return (
    <span className="lu-countdown" role="timer">
      {parts.map((n, i) => <span key={i}><b className="lu-glass">{String(n).padStart(2, "0")}</b><small>{labels[i]}</small></span>)}
    </span>
  );
}
