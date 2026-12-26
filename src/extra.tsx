"use client";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import { cx, Icon, zoom, type IconName, type Size } from "./utils.js";
import { Button, Chip, IconButton, Progress } from "./basic.js";
import { Input, Select } from "./form.js";
import { Modal, useDismiss, usePresence } from "./overlay.js";

export function Popover({ label, children, size }: { label: ReactNode; children: ReactNode; size?: Size }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss(open, close);
  const pop = usePresence(open);
  return (
    <div ref={ref} className={cx("vl-popover", zoom(size))}>
      <Button aria-expanded={open} onClick={() => setOpen(!open)}>{label}</Button>
      {pop.shown && <div className={cx("vl-glass vl-pop vl-popover-body", pop.leaving)} onAnimationEnd={pop.done}>{children}</div>}
    </div>
  );
}

/** Right click, long press or the keyboard menu key opens the actions at that spot. */
export function ContextMenu({ items, children, size }: { items: { label: string; onSelect: () => void; danger?: boolean }[]; children: ReactNode; size?: Size }) {
  const [at, setAt] = useState({ x: 0, y: 0 });
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss(open, close);
  const pop = usePresence(open);
  const show = (e: MouseEvent) => {
    e.preventDefault();
    const box = ref.current!.getBoundingClientRect();
    setAt({ x: Math.max(0, Math.min(e.clientX - box.left, box.width - 200)), y: Math.max(0, e.clientY - box.top) });
    setOpen(true);
  };
  useEffect(() => { if (open) ref.current?.querySelector<HTMLButtonElement>(".vl-menu-list button")?.focus(); }, [open, ref]);
  return (
    <div ref={ref} className={cx("vl-context", zoom(size))} onContextMenu={show}>
      {children}
      {pop.shown && (
        <div className={cx("vl-glass vl-pop vl-menu-list", pop.leaving)} style={{ left: at.x, top: at.y }} onAnimationEnd={pop.done}>
          {items.map((item) => (
            <button type="button" key={item.label} className={cx(item.danger && "vl-danger-text")} onClick={() => { close(); item.onSelect(); }}>{item.label}</button>
          ))}
        </div>
      )}
    </div>
  );
}

export type Command = { label: string; onSelect: () => void; icon?: IconName; hint?: string };

/** Searchable list of actions. Ctrl+K (Cmd+K on Mac) calls `onOpen`. */
export function CommandPalette({ open, onOpen, onClose, items, label = "Commands", placeholder = "Type a command", emptyText = "No results", size }:
  { open: boolean; onOpen: () => void; onClose: () => void; items: Command[]; label?: string; placeholder?: string; emptyText?: string; size?: Size }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const id = useId();
  const found = items.filter((c) => c.label.toLowerCase().includes(query.trim().toLowerCase()));
  useEffect(() => {
    const key = (e: globalThis.KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); onOpen(); } };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [onOpen]);
  useEffect(() => { if (open) { setQuery(""); setActive(0); } }, [open]);
  const run = (c?: Command) => { if (!c) return; onClose(); c.onSelect(); };
  const keys = (e: KeyboardEvent) => {
    if (e.key === "Enter") { e.preventDefault(); run(found[active]); return; }
    const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!step || !found.length) return;
    e.preventDefault();
    setActive((active + step + found.length) % found.length);
  };
  return (
    <Modal open={open} onClose={onClose} title={label} size={size} hideClose>
      <input className="vl-command-input" autoFocus role="combobox" aria-expanded aria-controls={id} aria-label={placeholder} placeholder={placeholder}
        aria-activedescendant={found[active] ? `${id}${active}` : undefined} value={query} onChange={(e) => { setQuery(e.target.value); setActive(0); }} onKeyDown={keys} />
      <ul id={id} role="listbox" aria-label={label} className="vl-command">
        {found.map((c, i) => (
          <li key={c.label} id={`${id}${i}`} role="option" aria-selected={i === active} onPointerMove={() => setActive(i)} onClick={() => run(c)}>
            {c.icon && <Icon name={c.icon} />}<span>{c.label}</span>{c.hint && <Kbd>{c.hint}</Kbd>}
          </li>
        ))}
      </ul>
      {!found.length && <p>{emptyText}</p>}
    </Modal>
  );
}

export function Divider({ label, variant = "solid", size }: { label?: string; variant?: "solid" | "dashed"; size?: Size }) {
  return <div role="separator" aria-label={label} className={cx("vl-divider", `vl-${variant}`, zoom(size))}>{label && <span>{label}</span>}</div>;
}

export function Kbd({ children, size }: { children: ReactNode; size?: Size }) {
  return <kbd className={cx("vl-glass vl-kbd", zoom(size))}>{children}</kbd>;
}

export function Rating({ label, value, defaultValue = 0, max = 5, readOnly, onChange, size }:
  { label: string; value?: number; defaultValue?: number; max?: number; readOnly?: boolean; onChange?: (v: number) => void; size?: Size }) {
  const [inner, setInner] = useState(defaultValue);
  const now = value ?? inner;
  const name = useId();
  return (
    <fieldset className={cx("vl-rating", zoom(size))} disabled={readOnly}>
      <legend className="vl-sr">{label}</legend>
      {Array.from({ length: max }, (_, i) => (
        <label key={i} className={cx(i < now && "vl-on")}>
          <input type="radio" name={name} className="vl-sr" checked={Math.round(now) === i + 1} onChange={() => { setInner(i + 1); onChange?.(i + 1); }} />
          <span className="vl-sr">{i + 1} / {max}</span>
          <Icon name="star" size={24} />
        </label>
      ))}
    </fieldset>
  );
}

export function TagInput({ label, value, defaultValue = [], onChange, placeholder, removeLabel = "Remove", size }:
  { label: string; value?: string[]; defaultValue?: string[]; onChange?: (tags: string[]) => void; placeholder?: string; removeLabel?: string; size?: Size }) {
  const [inner, setInner] = useState(defaultValue);
  const [text, setText] = useState("");
  const tags = value ?? inner;
  const set = (next: string[]) => { setInner(next); onChange?.(next); };
  const add = () => {
    const tag = text.trim();
    if (tag && !tags.includes(tag)) set([...tags, tag]);
    setText("");
  };
  return (
    <div className={cx("vl-glass vl-field vl-tags", zoom(size))}>
      <span>{label}</span>
      <div>
        {tags.map((t) => <Chip key={t} removeLabel={`${removeLabel} ${t}`} onRemove={() => set(tags.filter((x) => x !== t))}>{t}</Chip>)}
        <input aria-label={label} placeholder={placeholder} value={text} onChange={(e) => setText(e.target.value)} onBlur={add}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            if (e.key === "Enter" || e.key === ",") { e.preventDefault(); add(); }
            else if (e.key === "Backspace" && !text) set(tags.slice(0, -1));
          }} />
      </div>
    </div>
  );
}

export function ColorPicker({ label, value, defaultValue = "#ffab91", swatches = ["#ffab91", "#7cc8ff", "#bba7ff", "#3fd0bd", "#ff8fab", "#ffcf8a"], onChange, size }:
  { label: string; value?: string; defaultValue?: string; swatches?: string[]; onChange?: (hex: string) => void; size?: Size }) {
  const [inner, setInner] = useState(defaultValue);
  const now = value ?? inner;
  const set = (hex: string) => { setInner(hex); onChange?.(hex); };
  return (
    <div className={cx("vl-colors", zoom(size))} role="group" aria-label={label}>
      <span>{label} <code>{now}</code></span>
      <div>
        {swatches.map((c) => <button type="button" key={c} aria-label={c} aria-pressed={c === now} style={{ background: c }} onClick={() => set(c)} />)}
        <input type="color" aria-label={`${label} +`} value={now} onChange={(e) => set(e.target.value)} />
      </div>
    </div>
  );
}

/** `onChange` gets the dial code and number joined, for example "+628123456789". Validate on the server. */
export function PhoneInput({ label, codeLabel = "Code", codes = ["+62", "+60", "+65", "+1", "+44", "+61", "+81"], onChange, size }:
  { label: string; codeLabel?: string; codes?: string[]; onChange?: (phone: string) => void; size?: Size }) {
  const [code, setCode] = useState(codes[0]!);
  const [number, setNumber] = useState("");
  const send = (c: string, n: string) => onChange?.(n ? c + n.replace(/^0+/, "") : "");
  return (
    <div className={cx("vl-phone", zoom(size))}>
      <Select label={codeLabel} value={code} options={codes.map((c) => ({ value: c, label: c }))} onChange={(e) => { setCode(e.target.value); send(e.target.value, number); }} />
      <Input label={label} type="tel" inputMode="tel" autoComplete="tel-national" value={number}
        onChange={(e) => { const n = e.target.value.replace(/\D/g, ""); setNumber(n); send(code, n); }} />
    </div>
  );
}

export function Timeline({ items, size }: { size?: Size; items: { title: ReactNode; description?: ReactNode; time?: string; icon?: IconName; tone?: "neutral" | "success" | "warning" | "danger" }[] }) {
  return (
    <ol className={cx("vl-timeline", zoom(size))}>
      {items.map((item, i) => (
        <li key={i} className={`vl-tone-${item.tone ?? "neutral"}`}>
          <i>{item.icon && <Icon name={item.icon} size={14} />}</i>
          <div><strong>{item.title}</strong>{item.description && <p>{item.description}</p>}{item.time && <small>{item.time}</small>}</div>
        </li>
      ))}
    </ol>
  );
}

export type TreeNode = { id: string; label: string; children?: TreeNode[] };

/** Folders are native <details>, so the keyboard and screen readers work without extra code. */
export function Tree({ nodes, onSelect, label, size }: { nodes: TreeNode[]; onSelect?: (node: TreeNode) => void; label?: string; size?: Size }) {
  const branch = (list: TreeNode[]) => list.map((node) => (
    <li key={node.id}>
      {node.children
        ? <details><summary><Icon name="right" size={14} /><Icon name="folder" />{node.label}</summary><ul>{branch(node.children)}</ul></details>
        : <button type="button" onClick={() => onSelect?.(node)}><Icon name="file" />{node.label}</button>}
    </li>
  ));
  return <ul className={cx("vl-tree", zoom(size))} aria-label={label}>{branch(nodes)}</ul>;
}

export type Point = { label: string; value: number };
type ChartProps = { data: Point[]; label: string; format?: (v: number) => string; size?: Size };
// shortcut: charts draw values of zero and up; add a baseline when negative data is needed.
const positive = (p: Point) => Math.max(0, p.value);
const shade = (i: number) => `color-mix(in srgb, var(--velune-accent) ${100 - (i % 5) * 17}%, transparent)`;
const data_table = ({ data, label, format = String }: ChartProps) => (
  <table className="vl-sr"><caption>{label}</caption><tbody>{data.map((p) => <tr key={p.label}><th>{p.label}</th><td>{format(p.value)}</td></tr>)}</tbody></table>
);

export function BarChart({ data, label, format = String, size }: ChartProps) {
  const top = Math.max(1, ...data.map(positive));
  return (
    <figure className={cx("vl-chart vl-bars", zoom(size))}>
      <div aria-hidden>
        {data.map((p) => <span key={p.label} title={`${p.label}: ${format(p.value)}`}><b><i style={{ height: `${(positive(p) / top) * 100}%` }} /></b><small>{p.label}</small></span>)}
      </div>
      {data_table({ data, label, format })}
    </figure>
  );
}

export function LineChart({ data, label, format = String, variant = "area", size }: ChartProps & { variant?: "line" | "area" }) {
  const top = Math.max(1, ...data.map(positive));
  const points = data.map((p, i) => `${data.length > 1 ? (i / (data.length - 1)) * 100 : 50},${38 - (positive(p) / top) * 36}`).join(" ");
  return (
    <figure className={cx("vl-chart vl-line", zoom(size))}>
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden>
        {variant === "area" && <polygon points={`0,40 ${points} 100,40`} />}
        <polyline points={points} />
      </svg>
      <div aria-hidden>{data.map((p) => <small key={p.label}>{p.label}</small>)}</div>
      {data_table({ data, label, format })}
    </figure>
  );
}

export function DonutChart({ data, label, format = String, size }: ChartProps) {
  const total = data.reduce((sum, p) => sum + positive(p), 0);
  let before = 0;
  return (
    <figure className={cx("vl-chart vl-donut", zoom(size))}>
      <svg viewBox="0 0 42 42" aria-hidden>
        {data.map((p, i) => {
          const part = total ? (positive(p) / total) * 100 : 0;
          const offset = 25 - before;
          before += part;
          return <circle key={p.label} cx="21" cy="21" r="15.9155" style={{ stroke: shade(i) }} strokeDasharray={`${part} ${100 - part}`} strokeDashoffset={offset} />;
        })}
      </svg>
      <ul aria-hidden>{data.map((p, i) => <li key={p.label}><i style={{ background: shade(i) }} />{p.label}<b>{format(p.value)}</b></li>)}</ul>
      {data_table({ data, label, format })}
    </figure>
  );
}

export function Lightbox({ images, prevLabel = "Previous image", nextLabel = "Next image", closeLabel = "Close", size }:
  { images: { src: string; alt: string }[]; prevLabel?: string; nextLabel?: string; closeLabel?: string; size?: Size }) {
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false);
  const go = (step: number) => setAt((at + step + images.length) % images.length);
  const image = images[at];
  return (
    <div className={cx("vl-gallery", zoom(size))} onKeyDown={(e) => { if (open && e.key === "ArrowRight") go(1); if (open && e.key === "ArrowLeft") go(-1); }}>
      {images.map((img, i) => <button type="button" key={img.src} aria-haspopup="dialog" onClick={() => { setAt(i); setOpen(true); }}><img src={img.src} alt={img.alt} loading="lazy" /></button>)}
      <Modal open={open} onClose={() => setOpen(false)} title={image?.alt ?? ""} size="lg">
        {image && <img key={image.src} src={image.src} alt={image.alt} />}
        <div className="vl-actions">
          <IconButton label={prevLabel} onClick={() => go(-1)}><Icon name="left" /></IconButton>
          <IconButton label={nextLabel} onClick={() => go(1)}><Icon name="right" /></IconButton>
          <Button onClick={() => setOpen(false)}>{closeLabel}</Button>
        </div>
      </Modal>
    </div>
  );
}

export function ChatBubble({ side = "in", author, time, children, size }: { side?: "in" | "out"; author?: string; time?: string; children: ReactNode; size?: Size }) {
  return (
    <div className={cx("vl-chat", side === "out" && "vl-mine", zoom(size))}>
      {author && <small>{author}</small>}
      <div className={side === "in" ? "vl-glass" : undefined}>{children}</div>
      {time && <small>{time}</small>}
    </div>
  );
}

export function UploadList({ files, onRemove, removeLabel = "Remove", size }:
  { files: { name: string; progress: number; error?: string }[]; onRemove?: (name: string) => void; removeLabel?: string; size?: Size }) {
  return (
    <ul className={cx("vl-uploads", zoom(size))}>
      {files.map((f) => (
        <li key={f.name} className={cx("vl-glass", !!f.error && "vl-invalid")}>
          <Icon name={f.error ? "error" : f.progress >= 100 ? "success" : "file"} />
          <div>
            <span>{f.name}</span>
            {f.error ? <small>{f.error}</small> : <Progress label={f.name} value={f.progress} size="sm" />}
          </div>
          {onRemove && <IconButton size="sm" variant="ghost" label={`${removeLabel} ${f.name}`} onClick={() => onRemove(f.name)}><Icon name="x" size={14} /></IconButton>}
        </li>
      ))}
    </ul>
  );
}

/**
 * Velune's signature: content behind frosted glass, with a small "moon" of clear glass that follows the pointer.
 * It guards against someone looking over your shoulder. The content is still in the page, so it is not a security control.
 * While peeking, `children` is rendered a second time inside the lens, so pass display content, not form fields.
 */
export function Veil({ children, showLabel = "Show", hideLabel = "Hide", radius = 44, size }:
  { children: ReactNode; showLabel?: string; hideLabel?: string; radius?: number; size?: Size }) {
  const [open, setOpen] = useState(false);
  const [peek, setPeek] = useState(false);
  const content = useRef<HTMLDivElement>(null);
  // Screen readers and the Tab key skip the content until it is shown.
  useEffect(() => { if (content.current) content.current.inert = !open; }, [open]);
  // Cover again when the tab is left.
  useEffect(() => {
    const away = () => { if (document.hidden) setOpen(false); };
    document.addEventListener("visibilitychange", away);
    return () => document.removeEventListener("visibilitychange", away);
  }, []);
  const move = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const stage = e.currentTarget.parentElement!;
    stage.style.setProperty("--x", `${((e.clientX - box.left) / box.width) * 100}%`);
    stage.style.setProperty("--y", `${((e.clientY - box.top) / box.height) * 100}%`);
    setPeek(true);
  };
  const leave = () => setPeek(false);
  return (
    <div className={cx("vl-veil", open && "vl-open", peek && !open && "vl-peek", zoom(size))}>
      <div className="vl-veil-stage" style={{ "--r": `${radius}px` } as CSSProperties}>
        <div ref={content} aria-hidden={!open}>{children}</div>
        {peek && !open && <div className="vl-veil-lens" aria-hidden>{children}</div>}
        <i aria-hidden onPointerDown={move} onPointerMove={move} onPointerLeave={leave} onPointerUp={(e) => { if (e.pointerType !== "mouse") leave(); }} onPointerCancel={leave} />
      </div>
      <Button size="sm" aria-pressed={open} onClick={() => setOpen(!open)}><Icon name={open ? "eyeOff" : "eye"} />{open ? hideLabel : showLabel}</Button>
    </div>
  );
}
