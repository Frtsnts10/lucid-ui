"use client";
import { useId, useState, type ReactNode, type CSSProperties } from "react";
import { cx, Icon } from "./utils.js";

export type NavItem = { value: string; label: ReactNode; icon?: ReactNode };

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

export function Navbar({ brand, children }: { brand: ReactNode; children?: ReactNode }) {
  return <nav className="lu-glass lu-navbar"><strong>{brand}</strong><div>{children}</div></nav>;
}

type NavProps = { label: string; items: NavItem[]; value: string; onChange: (v: string) => void };

function NavList({ label, items, value, onChange, className }: NavProps & { className: string }) {
  const index = items.findIndex((i) => i.value === value);
  return (
    <nav className={cx("lu-glass", className)} aria-label={label}>
      {/* sliding highlight: the buttons are equally sized, so their index is enough */}
      {index >= 0 && <i aria-hidden style={{ "--lu-n": items.length, "--lu-i": index } as CSSProperties} />}
      {items.map((i) => (
        <button type="button" key={i.value} aria-current={i.value === value ? "page" : undefined} onClick={() => onChange(i.value)}>
          {i.icon}<span>{i.label}</span>
        </button>
      ))}
    </nav>
  );
}
export const BottomBar = (props: NavProps) => <NavList {...props} className="lu-bottombar" />;
export const Sidebar = (props: NavProps) => <NavList {...props} className="lu-sidebar" />;

export function Breadcrumb({ items, label = "Breadcrumb" }: { items: { label: string; href?: string }[]; label?: string }) {
  return (
    <nav aria-label={label}>
      <ol className="lu-crumbs">
        {items.map((item, i) => (
          <li key={i}>
            {i > 0 && <Icon name="right" size={14} />}
            {item.href && i < items.length - 1 ? <a href={item.href}>{item.label}</a>
              : <span aria-current={i === items.length - 1 ? "page" : undefined}>{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function pageList(page: number, count: number): (number | null)[] {
  const keep = [1, page - 1, page, page + 1, count].filter((n) => n >= 1 && n <= count);
  return [...new Set(keep)].sort((a, b) => a - b).flatMap((n, i, all) => (i && n - all[i - 1] > 1 ? [null, n] : [n]));
}

export function Pagination({ page, count, onChange, label = "Pagination", prevLabel = "Previous", nextLabel = "Next" }:
  { page: number; count: number; onChange: (p: number) => void; label?: string; prevLabel?: string; nextLabel?: string }) {
  return (
    <nav className="lu-pages" aria-label={label}>
      <button type="button" aria-label={prevLabel} disabled={page <= 1} onClick={() => onChange(page - 1)}><Icon name="left" /></button>
      {pageList(page, count).map((n, i) => n === null ? <span key={`gap${i}`}>…</span> : (
        <button type="button" key={n} className={cx(n === page && "lu-glass")} aria-current={n === page ? "page" : undefined} onClick={() => onChange(n)}>{n}</button>
      ))}
      <button type="button" aria-label={nextLabel} disabled={page >= count} onClick={() => onChange(page + 1)}><Icon name="right" /></button>
    </nav>
  );
}

export function Steps({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="lu-glass lu-steps">
      {steps.map((s, i) => (
        <li key={s} aria-current={i === current ? "step" : undefined} className={cx(i < current && "lu-done")}>
          <i>{i < current ? <Icon name="check" size={14} /> : i + 1}</i>{s}
        </li>
      ))}
    </ol>
  );
}

export function Accordion({ items }: { items: { title: string; content: ReactNode }[] }) {
  const id = useId();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="lu-glass lu-accordion">
      {items.map((item, i) => {
        const on = open === item.title;
        return (
          <div key={item.title} className={cx("lu-item", on && "lu-open")}>
            <button type="button" id={`${id}b${i}`} aria-expanded={on} aria-controls={`${id}p${i}`} onClick={() => setOpen(on ? null : item.title)}>
              {item.title}<Icon name="down" size={16} />
            </button>
            <div role="region" id={`${id}p${i}`} aria-labelledby={`${id}b${i}`}><div><div>{item.content}</div></div></div>
          </div>
        );
      })}
    </div>
  );
}
