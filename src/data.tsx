"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cx, Icon, zoom, type Size } from "./utils.js";
import { useDismiss, usePresence } from "./overlay.js";

const day = (y: number, m: number, d: number) => new Date(y, m, d);
const same = (a?: Date | null, b?: Date | null) => !!a && !!b && a.toDateString() === b.toDateString();

export type CalendarProps = {
  size?: Size;
  value?: Date | null;
  onChange?: (d: Date) => void;
  /** Earliest selectable day. Defaults to today (1900 with `birthDate`). */
  min?: Date;
  /** Latest selectable day. No limit by default (today with `birthDate`). */
  max?: Date;
  /** Date of birth: past days only, with month and year lists. */
  birthDate?: boolean;
  locale?: string;
  prevLabel?: string;
  nextLabel?: string;
  monthLabel?: string;
  yearLabel?: string;
};

export function Calendar({ size, value, onChange, birthDate, min = birthDate ? day(1900, 0, 1) : new Date(), max = birthDate ? new Date() : undefined,
  monthLabel = "Month", yearLabel = "Year", locale = "id-ID", prevLabel = "Previous month", nextLabel = "Next month" }: CalendarProps) {
  const [inner, setInner] = useState<Date | null>(null);
  const selected = value === undefined ? inner : value;
  const [focus, setFocus] = useState(() => {
    const now = new Date();
    return selected ?? (min > now ? min : max && max < now ? max : now);
  });
  const grid = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const y = focus.getFullYear(), m = focus.getMonth();
  const days = day(y, m + 1, 0).getDate();
  const lead = day(y, m, 1).getDay();
  const first = day(min.getFullYear(), min.getMonth(), min.getDate());
  const off = (d: Date) => d < first || (!!max && d > max);
  const go = (yy: number, mm: number) => setFocus(day(yy, mm, Math.min(focus.getDate(), day(yy, mm + 1, 0).getDate())));
  const month = (n: number) => go(y, m + n);
  const lastYear = (max ?? day(y + 10, 0, 1)).getFullYear();
  useEffect(() => {
    if (moved.current) grid.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus();
    moved.current = false;
  }, [focus]);
  return (
    <div className={cx("lu-calendar", zoom(size))}>
      <header>
        {birthDate ? (
          <strong>
            <select aria-label={monthLabel} value={m} onChange={(e) => go(y, +e.target.value)}>
              {Array.from({ length: 12 }, (_, i) => <option key={i} value={i}>{day(2023, i, 1).toLocaleDateString(locale, { month: "short" })}</option>)}
            </select>
            <select aria-label={yearLabel} value={y} onChange={(e) => go(+e.target.value, m)}>
              {Array.from({ length: lastYear - min.getFullYear() + 1 }, (_, i) => <option key={i} value={lastYear - i}>{lastYear - i}</option>)}
            </select>
          </strong>
        ) : <strong aria-live="polite">{focus.toLocaleDateString(locale, { month: "long", year: "numeric" })}</strong>}
        <button type="button" aria-label={prevLabel} disabled={day(y, m, 0) < first} onClick={() => month(-1)}><Icon name="left" /></button>
        <button type="button" aria-label={nextLabel} disabled={!!max && day(y, m + 1, 1) > max} onClick={() => month(1)}><Icon name="right" /></button>
      </header>
      <div key={`${y}-${m}`} ref={grid} onKeyDown={(e) => {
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

export function DatePicker({ label, placeholder = "-", value, onChange, size, ...calendar }: CalendarProps & { label: string; placeholder?: string }) {
  const [inner, setInner] = useState<Date | null>(null);
  const selected = value === undefined ? inner : value;
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss(open, close);
  const pop = usePresence(open);
  return (
    <div className={cx("lu-datepicker", zoom(size))} ref={ref}>
      <button type="button" className="lu-glass lu-field lu-md" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{label}</span>
        <b>{selected ? selected.toLocaleDateString(calendar.locale ?? "id-ID", { dateStyle: "medium" }) : placeholder}<Icon name="calendar" /></b>
      </button>
      {pop.shown && (
        <div className={cx("lu-glass lu-pop", pop.leaving)} onAnimationEnd={pop.done}>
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

export function Table<T extends Record<string, unknown>>({ columns, rows, rowKey, caption, emptyText = "No data", size, variant = "lined" }:
  { size?: Size; variant?: "lined" | "striped"; columns: Column<T>[]; rows: T[]; rowKey: (row: T) => string | number; caption: string; emptyText?: string }) {
  const [sort, setSort] = useState<{ key: keyof T; dir: 1 | -1 }>();
  const body = useRef<HTMLTableSectionElement>(null);
  const tops = useRef(new WeakMap<Element, number>());
  useLayoutEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const row of Array.from(body.current?.children ?? []) as HTMLElement[]) {
      const was = tops.current.get(row), now = row.offsetTop;
      if (!still && was !== undefined && was !== now) row.animate([{ transform: `translateY(${was - now}px)` }, { transform: "none" }], { duration: 300, easing: "ease-out" });
      tops.current.set(row, now);
    }
  });
  // Empty values stay last in both directions.
  const sorted = !sort ? rows : [...rows].sort((a, b) => {
    const x = a[sort.key], y = b[sort.key];
    if (x == null || y == null) return x == null ? (y == null ? 0 : 1) : -1;
    return compare(x, y) * sort.dir;
  });
  return (
    <div className={cx("lu-glass lu-table", `lu-${variant}`, zoom(size))}>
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
        <tbody ref={body}>
          {sorted.map((row) => (
            <tr key={rowKey(row)}>{columns.map((c) => <td key={c.key}>{c.render ? c.render(row) : String(row[c.key] ?? "-")}</td>)}</tr>
          ))}
          {!rows.length && <tr><td colSpan={columns.length}>{emptyText}</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

export function Carousel({ size, slides, label, prevLabel = "Previous slide", nextLabel = "Next slide" }:
  { size?: Size; slides: ReactNode[]; label: string; prevLabel?: string; nextLabel?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const go = (i: number) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return (
    <section className={cx("lu-carousel", zoom(size))} aria-roledescription="carousel" aria-label={label}>
      <div ref={track} tabIndex={0} onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {slides.map((s, i) => <div key={i} role="group" aria-label={`${i + 1} / ${slides.length}`}>{s}</div>)}
      </div>
      <button type="button" className="lu-glass lu-prev" aria-label={prevLabel} disabled={index <= 0} onClick={() => go(index - 1)}><Icon name="left" /></button>
      <button type="button" className="lu-glass lu-next" aria-label={nextLabel} disabled={index >= slides.length - 1} onClick={() => go(index + 1)}><Icon name="right" /></button>
      <span aria-hidden>{slides.map((_, i) => <i key={i} className={cx(i === index && "lu-on")} />)}</span>
    </section>
  );
}

export function Countdown({ until, labels = ["days", "hours", "min", "sec"], onDone, size, variant = "boxes" }:
  { size?: Size; variant?: "boxes" | "plain"; until: Date; labels?: [string, string, string, string]; onDone?: () => void }) {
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
    <span className={cx("lu-countdown", zoom(size))} role="timer">
      {parts.map((n, i) => <span key={i}><b className={variant === "boxes" ? "lu-glass" : undefined}>{String(n).padStart(2, "0")}</b><small>{labels[i]}</small></span>)}
    </span>
  );
}
