"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cx, Icon, zoom, type IconName, type Size } from "./utils.js";
import { useDismiss, usePresence } from "./overlay.js";
import { Card, Skeleton } from "./basic.js";
import { Checkbox, Search, Select } from "./form.js";
import { Pagination } from "./nav.js";

const day = (y: number, m: number, d: number) => new Date(y, m, d);
const same = (a?: Date | null, b?: Date | null) => !!a && !!b && a.toDateString() === b.toDateString();

export type DateRange = { from: Date | null; to: Date | null };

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
  /** Highlights a start and end day; `onChange` still reports the clicked day. */
  range?: DateRange;
  monthLabel?: string;
  yearLabel?: string;
};

export function Calendar({ range, size, value, onChange, birthDate, min = birthDate ? day(1900, 0, 1) : new Date(), max = birthDate ? new Date() : undefined,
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
    <div className={cx("vl-calendar", zoom(size))}>
      <header>
        {birthDate ? (
          <strong>
            <Select label={monthLabel} value={String(m)} onChange={(e) => go(y, +e.target.value)}
              options={Array.from({ length: 12 }, (_, i) => ({ value: String(i), label: day(2023, i, 1).toLocaleDateString(locale, { month: "short" }) }))} />
            <Select label={yearLabel} value={String(y)} onChange={(e) => go(+e.target.value, m)}
              options={Array.from({ length: lastYear - min.getFullYear() + 1 }, (_, i) => ({ value: String(lastYear - i), label: String(lastYear - i) }))} />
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
              aria-label={d.toLocaleDateString(locale, { dateStyle: "long" })} aria-pressed={range ? same(d, range.from) || same(d, range.to) : same(d, selected)}
              data-in={(range?.from && range.to && d > range.from && d < range.to) || undefined}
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
    <div className={cx("vl-datepicker", zoom(size))} ref={ref}>
      <button type="button" className="vl-glass vl-field vl-md" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{label}</span>
        <b>{selected ? selected.toLocaleDateString(calendar.locale ?? "id-ID", { dateStyle: "medium" }) : placeholder}<Icon name="calendar" /></b>
      </button>
      {pop.shown && (
        <div className={cx("vl-glass vl-pop", pop.leaving)} onAnimationEnd={pop.done}>
          <Calendar {...calendar} value={selected} onChange={(d) => { setInner(d); onChange?.(d); close(); ref.current?.querySelector("button")?.focus(); }} />
        </div>
      )}
    </div>
  );
}

export function DateRangePicker({ label, placeholder = "-", value, onChange, size, ...calendar }:
  Omit<CalendarProps, "value" | "onChange" | "range" | "birthDate"> & { label: string; placeholder?: string; value?: DateRange; onChange?: (r: DateRange) => void }) {
  const [inner, setInner] = useState<DateRange>({ from: null, to: null });
  const range = value ?? inner;
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss(open, close);
  const pop = usePresence(open);
  const show = (d: Date) => d.toLocaleDateString(calendar.locale ?? "id-ID", { dateStyle: "medium" });
  // First click starts a range, the second ends it. An earlier second click starts over.
  const pick = (d: Date) => {
    const ends = !!range.from && !range.to && d >= range.from;
    const next = ends ? { from: range.from, to: d } : { from: d, to: null };
    setInner(next);
    onChange?.(next);
    if (ends) { close(); ref.current?.querySelector("button")?.focus(); }
  };
  return (
    <div className={cx("vl-datepicker", zoom(size))} ref={ref}>
      <button type="button" className="vl-glass vl-field vl-md" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{label}</span>
        <b>{range.from ? `${show(range.from)} – ${range.to ? show(range.to) : "…"}` : placeholder}<Icon name="calendar" /></b>
      </button>
      {pop.shown && (
        <div className={cx("vl-glass vl-pop", pop.leaving)} onAnimationEnd={pop.done}>
          <Calendar {...calendar} value={range.from} range={range} onChange={pick} />
        </div>
      )}
    </div>
  );
}

export function StatCard({ label, value, change, hint, icon, size }:
  { label: string; value: ReactNode; /** Percent change; the sign picks arrow and colour. */ change?: number; hint?: string; icon?: IconName; size?: Size }) {
  return (
    <Card className={cx("vl-stat", zoom(size))}>
      <span>{label}{icon && <Icon name={icon} />}</span>
      <strong>{value}</strong>
      {(change !== undefined || hint) && (
        <small>
          {change !== undefined && (
            <b className={change < 0 ? "vl-tone-danger" : "vl-tone-success"}><Icon name={change < 0 ? "arrowDown" : "arrowUp"} size={14} />{change > 0 && "+"}{change}%</b>
          )}
          {hint}
        </small>
      )}
    </Card>
  );
}

export type ListItem = { key?: string; title: ReactNode; description?: ReactNode; leading?: ReactNode; trailing?: ReactNode; onClick?: () => void; href?: string };

export function List({ items, label, size }: { items: ListItem[]; label?: string; size?: Size }) {
  return (
    <ul className={cx("vl-glass vl-list", zoom(size))} aria-label={label}>
      {items.map((item, i) => {
        const body = (
          <>
            {item.leading}
            <span><strong>{item.title}</strong>{item.description && <small>{item.description}</small>}</span>
            {item.trailing}
          </>
        );
        return (
          <li key={item.key ?? i}>
            {item.href ? <a href={item.href} onClick={item.onClick}>{body}</a>
              : item.onClick ? <button type="button" onClick={item.onClick}>{body}</button> : <div>{body}</div>}
          </li>
        );
      })}
    </ul>
  );
}

export type Column<T> = { key: keyof T & string; label: string; sortable?: boolean; render?: (row: T) => ReactNode };

export function compare(a: unknown, b: unknown) {
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: "base" });
}

export function Table<T extends object>({ columns, rows, rowKey, caption, emptyText = "No data", size, variant = "lined",
  searchable, searchLabel = "Search", pageSize, selectable, selected, onSelect, selectLabel = "Select row", selectAllLabel = "Select all",
  actions, actionsLabel = "Actions", onRowClick, rowClassName, loading, empty }:
  { size?: Size; variant?: "lined" | "striped"; searchable?: boolean; searchLabel?: string; pageSize?: number;
    selectable?: boolean; selected?: (string | number)[]; onSelect?: (keys: (string | number)[]) => void; selectLabel?: string; selectAllLabel?: string; columns: Column<T>[]; rows: T[]; rowKey: (row: T) => string | number; caption: string; emptyText?: string;
    /** Buttons for one row, shown in a last column. */ actions?: (row: T) => ReactNode; actionsLabel?: string;
    onRowClick?: (row: T) => void; rowClassName?: string | ((row: T) => string | undefined);
    loading?: boolean; /** Shown when there are no rows; wins over `emptyText`. */ empty?: ReactNode }) {
  const width = columns.length + (selectable ? 1 : 0) + (actions ? 1 : 0);
  // A click or key on a control inside the row belongs to that control.
  const fromControl = (target: EventTarget, row: Element) => {
    const hit = (target as Element).closest("button, a, input, label, select, textarea, [role=button]");
    return !!hit && row.contains(hit);
  };
  const [sort, setSort] = useState<{ key: keyof T; dir: 1 | -1 }>();
  // Empty values stay last in both directions.
  const sorted = !sort ? rows : [...rows].sort((a, b) => {
    const x = a[sort.key], y = b[sort.key];
    if (x == null || y == null) return x == null ? (y == null ? 0 : 1) : -1;
    return compare(x, y) * sort.dir;
  });
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [inner, setInner] = useState<(string | number)[]>([]);
  const picked = selected ?? inner;
  const pick = (keys: (string | number)[]) => { setInner(keys); onSelect?.(keys); };
  const q = query.trim().toLowerCase();
  const found = q ? sorted.filter((row) => columns.some((c) => String(row[c.key] ?? "").toLowerCase().includes(q))) : sorted;
  const pages = pageSize ? Math.max(1, Math.ceil(found.length / pageSize)) : 1;
  const at = Math.min(page, pages);
  const shown = pageSize ? found.slice((at - 1) * pageSize, at * pageSize) : found;
  // "Select all" covers every row that matches the search, on all pages.
  const keys = found.map(rowKey);
  const all = keys.length > 0 && keys.every((k) => picked.includes(k));
  // Motion: sorted rows glide, a new page slides in, and the height eases when the row count changes.
  const body = useRef<HTMLTableSectionElement>(null);
  const tops = useRef(new WeakMap<Element, number>());
  const before = useRef({ page: at, height: 0 });
  useLayoutEffect(() => {
    const tbody = body.current;
    if (!tbody) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const box = tbody.closest<HTMLElement>(".vl-table")!;
    const was = before.current, height = box.offsetHeight;
    const turn = Math.sign(at - was.page);
    before.current = { page: at, height };
    for (const row of Array.from(tbody.children) as HTMLElement[]) {
      const top = tops.current.get(row), now = row.offsetTop;
      tops.current.set(row, now);
      if (still) continue;
      if (turn) row.animate([{ opacity: 0, transform: `translateX(${turn * 24}px)` }, { opacity: 1, transform: "none" }], { duration: 300, easing: "ease-out" });
      else if (top !== undefined && top !== now) row.animate([{ transform: `translateY(${top - now}px)` }, { transform: "none" }], { duration: 300, easing: "ease-out" });
    }
    if (!still && was.height && was.height !== height) box.animate([{ height: `${was.height}px`, overflowY: "hidden" }, { height: `${height}px`, overflowY: "hidden" }], { duration: 300, easing: "ease-out" });
  });
  const table = (
    <div className={cx("vl-glass vl-table", `vl-${variant}`, zoom(size))}>
      <table aria-label={caption}>
        <thead>
          <tr>
            {selectable && (
              <th scope="col">
                <Checkbox label={<span className="vl-sr">{selectAllLabel}</span>} checked={all}
                  onChange={() => pick(all ? picked.filter((k) => !keys.includes(k)) : [...new Set([...picked, ...keys])])} />
              </th>
            )}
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
            {actions && <th scope="col" className="vl-actions-cell"><span className="vl-sr">{actionsLabel}</span></th>}
          </tr>
        </thead>
        <tbody ref={body} aria-busy={loading || undefined}>
          {loading && Array.from({ length: pageSize || 3 }, (_, i) => (
            <tr key={`loading-${i}`}>{Array.from({ length: width }, (_, c) => <td key={c}><Skeleton /></td>)}</tr>
          ))}
          {!loading && shown.map((row) => {
            const key = rowKey(row);
            return (
              <tr key={key} className={cx(picked.includes(key) && "vl-picked", onRowClick && "vl-clickable", typeof rowClassName === "function" ? rowClassName(row) : rowClassName)}
                tabIndex={onRowClick ? 0 : undefined}
                onClick={onRowClick && ((e) => { if (!fromControl(e.target, e.currentTarget)) onRowClick(row); })}
                onKeyDown={onRowClick && ((e) => { if (e.key === "Enter" && e.target === e.currentTarget) onRowClick(row); })}>
                {selectable && (
                  <td>
                    <Checkbox label={<span className="vl-sr">{selectLabel} {key}</span>} checked={picked.includes(key)}
                      onChange={() => pick(picked.includes(key) ? picked.filter((k) => k !== key) : [...picked, key])} />
                  </td>
                )}
                {columns.map((c) => <td key={c.key}>{c.render ? c.render(row) : String(row[c.key] ?? "-")}</td>)}
                {actions && <td className="vl-actions-cell">{actions(row)}</td>}
              </tr>
            );
          })}
          {!loading && !found.length && <tr><td colSpan={width}>{empty ?? emptyText}</td></tr>}
        </tbody>
      </table>
    </div>
  );
  if (!searchable && !pageSize) return table;
  return (
    <div className="vl-datatable">
      {searchable && <Search label={searchLabel} value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} />}
      {table}
      {pages > 1 && <Pagination page={at} count={pages} onChange={setPage} />}
    </div>
  );
}

export function Carousel({ size, slides, label, prevLabel = "Previous slide", nextLabel = "Next slide", autoPlay, pauseLabel = "Pause", playLabel = "Play" }:
  { size?: Size; slides: ReactNode[]; label: string; prevLabel?: string; nextLabel?: string; /** milliseconds per slide */ autoPlay?: number; pauseLabel?: string; playLabel?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const go = (i: number) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false); // pointer or keyboard is on the carousel
  useEffect(() => setPaused(matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  useEffect(() => {
    if (!autoPlay || paused || held || slides.length < 2) return;
    const t = setTimeout(() => { if (!document.hidden) go((index + 1) % slides.length); }, autoPlay);
    return () => clearTimeout(t);
  }, [autoPlay, paused, held, index, slides.length]);
  return (
    <section className={cx("vl-carousel", zoom(size))} aria-roledescription="carousel" aria-label={label}
      onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={(e) => setHeld(e.target.matches(":focus-visible"))} onBlur={() => setHeld(false)}>
      <div ref={track} tabIndex={0} onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {slides.map((s, i) => <div key={i} role="group" aria-label={`${i + 1} / ${slides.length}`}>{s}</div>)}
      </div>
      <button type="button" className="vl-glass vl-prev" aria-label={prevLabel} disabled={index <= 0} onClick={() => go(index - 1)}><Icon name="left" /></button>
      <button type="button" className="vl-glass vl-next" aria-label={nextLabel} disabled={index >= slides.length - 1} onClick={() => go(index + 1)}><Icon name="right" /></button>
      {!!autoPlay && <button type="button" className="vl-glass vl-play" aria-label={paused ? playLabel : pauseLabel} onClick={() => setPaused(!paused)}><Icon name={paused ? "play" : "pause"} size={16} /></button>}
      <span aria-hidden>{slides.map((_, i) => <i key={i} className={cx(i === index && "vl-on")} />)}</span>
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
    <span className={cx("vl-countdown", zoom(size))} role="timer">
      {parts.map((n, i) => <span key={i}><b className={variant === "boxes" ? "vl-glass" : undefined}>{String(n).padStart(2, "0")}</b><small>{labels[i]}</small></span>)}
    </span>
  );
}
